package com.sosyalhub.app;

import android.app.AppOpsManager;
import android.app.usage.UsageEvents;
import android.app.usage.UsageStats;
import android.app.usage.UsageStatsManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.Process;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.Executors;
import android.provider.Settings;
import android.util.Base64;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.util.Arrays;
import java.util.Calendar;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@CapacitorPlugin(name = "SocialBridge")
public class SocialBridgePlugin extends Plugin {

    private static final Set<String> KNOWN_SOCIAL_PACKAGES = new HashSet<>(Arrays.asList(
        "com.instagram.android",
        "com.whatsapp",
        "com.whatsapp.w4b",
        "com.google.android.youtube",
        "com.google.android.apps.youtube.music",
        "com.zhiliaoapp.musically",
        "com.ss.android.ugc.trill",
        "com.twitter.android",
        "com.facebook.katana",
        "com.facebook.lite",
        "com.facebook.orca",
        "org.telegram.messenger",
        "org.thunderdog.challegram",
        "com.snapchat.android",
        "com.linkedin.android",
        "com.pinterest",
        "com.reddit.frontpage",
        "com.instagram.barcelona",
        "com.discord",
        "tv.twitch.android.app",
        "com.spotify.music",
        "org.thoughtcrime.securesms",
        "com.viber.voip",
        "xyz.blueskyweb.app",
        "com.tumblr",
        "com.kick.mobile",
        "com.turkcell.bip",
        "com.baykar.nsosyal",
        "com.nsosyal.app"
    ));

    private String drawableToBase64(Drawable drawable, int sizePx) {
        if (drawable == null) return "";
        try {
            Bitmap bmp = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888);
            Canvas canvas = new Canvas(bmp);
            drawable.setBounds(0, 0, canvas.getWidth(), canvas.getHeight());
            drawable.draw(canvas);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            bmp.compress(Bitmap.CompressFormat.PNG, 85, out);
            bmp.recycle();
            byte[] bytes = out.toByteArray();
            return "data:image/png;base64," + Base64.encodeToString(bytes, Base64.NO_WRAP);
        } catch (Exception e) {
            return "";
        }
    }

    private boolean hasUsagePermissionInternal() {
        try {
            Context ctx = getContext();
            AppOpsManager appOps = (AppOpsManager) ctx.getSystemService(Context.APP_OPS_SERVICE);
            if (appOps == null) return false;
            int mode;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                mode = appOps.unsafeCheckOpNoThrow(
                    AppOpsManager.OPSTR_GET_USAGE_STATS,
                    Process.myUid(),
                    ctx.getPackageName()
                );
            } else {
                mode = appOps.checkOpNoThrow(
                    AppOpsManager.OPSTR_GET_USAGE_STATS,
                    Process.myUid(),
                    ctx.getPackageName()
                );
            }
            return mode == AppOpsManager.MODE_ALLOWED;
        } catch (Exception e) {
            return false;
        }
    }

    @PluginMethod
    public void getPlatformInfo(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("isNative", true);
        ret.put("sdkInt", Build.VERSION.SDK_INT);
        ret.put("hasUsageAccess", hasUsagePermissionInternal());
        call.resolve(ret);
    }

    @PluginMethod
    public void getInstalledApps(PluginCall call) {
        String scope = call.getString("scope", "social");
        Boolean includeIcons = call.getBoolean("includeIcons", true);
        int iconSize = "all".equals(scope) ? 56 : 84;

        Context ctx = getContext();
        PackageManager pm = ctx.getPackageManager();
        String selfPkg = ctx.getPackageName();

        JSArray apps = new JSArray();
        Set<String> seen = new HashSet<>();

        try {
            if ("all".equals(scope)) {
                Intent mainIntent = new Intent(Intent.ACTION_MAIN, null);
                mainIntent.addCategory(Intent.CATEGORY_LAUNCHER);
                List<ResolveInfo> list = pm.queryIntentActivities(mainIntent, 0);
                int count = 0;
                for (ResolveInfo ri : list) {
                    if (ri.activityInfo == null) continue;
                    String pkg = ri.activityInfo.packageName;
                    if (pkg == null || pkg.equals(selfPkg) || seen.contains(pkg)) continue;
                    seen.add(pkg);

                    JSObject obj = new JSObject();
                    obj.put("packageName", pkg);
                    CharSequence label = ri.loadLabel(pm);
                    obj.put("name", label != null ? label.toString() : pkg);
                    obj.put("isSocial", KNOWN_SOCIAL_PACKAGES.contains(pkg));
                    if (Boolean.TRUE.equals(includeIcons) && count < 140) {
                        obj.put("icon", drawableToBase64(ri.loadIcon(pm), iconSize));
                    } else {
                        obj.put("icon", "");
                    }
                    apps.put(obj);
                    count++;
                }
            } else {
                JSArray extra = call.getArray("extraPackages");
                Set<String> targets = new HashSet<>(KNOWN_SOCIAL_PACKAGES);
                if (extra != null) {
                    for (int i = 0; i < extra.length(); i++) {
                        try {
                            String ep = extra.getString(i);
                            if (ep != null && !ep.trim().isEmpty()) targets.add(ep.trim());
                        } catch (Exception ignore) {}
                    }
                }
                for (String pkg : targets) {
                    if (pkg.equals(selfPkg) || seen.contains(pkg)) continue;
                    try {
                        ApplicationInfo ai = pm.getApplicationInfo(pkg, 0);
                        Intent launch = pm.getLaunchIntentForPackage(pkg);
                        if (launch == null) continue;
                        seen.add(pkg);

                        JSObject obj = new JSObject();
                        obj.put("packageName", pkg);
                        CharSequence label = pm.getApplicationLabel(ai);
                        obj.put("name", label != null ? label.toString() : pkg);
                        obj.put("isSocial", KNOWN_SOCIAL_PACKAGES.contains(pkg));
                        if (Boolean.TRUE.equals(includeIcons)) {
                            obj.put("icon", drawableToBase64(pm.getApplicationIcon(ai), iconSize));
                        } else {
                            obj.put("icon", "");
                        }
                        apps.put(obj);
                    } catch (PackageManager.NameNotFoundException ignore) {
                        // Yuklu degilse sessizce atla
                    }
                }
            }
            JSObject ret = new JSObject();
            ret.put("apps", apps);
            ret.put("hasUsageAccess", hasUsagePermissionInternal());
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Uygulamalar okunamadi: " + e.getMessage());
        }
    }

    @PluginMethod
    public void launchApp(PluginCall call) {
        String pkg = call.getString("packageName", "").trim();
        String fallbackUrl = call.getString("fallbackUrl", "").trim();
        Context ctx = getContext();
        PackageManager pm = ctx.getPackageManager();

        if (!pkg.isEmpty()) {
            try {
                Intent launchIntent = pm.getLaunchIntentForPackage(pkg);
                if (launchIntent != null) {
                    launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    ctx.startActivity(launchIntent);
                    JSObject ret = new JSObject();
                    ret.put("launched", true);
                    ret.put("method", "app");
                    call.resolve(ret);
                    return;
                }
            } catch (Exception ignore) {}
        }

        if (!fallbackUrl.isEmpty()) {
            try {
                Intent viewIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(fallbackUrl));
                viewIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(viewIntent);
                JSObject ret = new JSObject();
                ret.put("launched", true);
                ret.put("method", "web");
                call.resolve(ret);
                return;
            } catch (Exception e) {
                call.reject("Web baglantisi acilamadi: " + e.getMessage());
                return;
            }
        }

        JSObject ret = new JSObject();
        ret.put("launched", false);
        ret.put("method", "none");
        call.resolve(ret);
    }

    @PluginMethod
    public void openPlayStore(PluginCall call) {
        String pkg = call.getString("packageName", "").trim();
        if (pkg.isEmpty()) {
            call.reject("Paket adi bos");
            return;
        }
        Context ctx = getContext();
        try {
            Intent m = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg));
            m.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(m);
            call.resolve(new JSObject().put("opened", true));
        } catch (Exception e) {
            try {
                Intent w = new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg));
                w.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(w);
                call.resolve(new JSObject().put("opened", true));
            } catch (Exception ex) {
                call.reject("Magaza acilamadi: " + ex.getMessage());
            }
        }
    }

    @PluginMethod
    public void openAppInfo(PluginCall call) {
        String pkg = call.getString("packageName", "").trim();
        if (pkg.isEmpty()) {
            call.reject("Paket adi bos");
            return;
        }
        try {
            Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            intent.setData(Uri.parse("package:" + pkg));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve(new JSObject().put("opened", true));
        } catch (Exception e) {
            call.reject("Uygulama ayarlari acilamadi: " + e.getMessage());
        }
    }

    @PluginMethod
    public void hasUsageAccess(PluginCall call) {
        call.resolve(new JSObject().put("granted", hasUsagePermissionInternal()));
    }

    @PluginMethod
    public void openUsageAccessSettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve(new JSObject().put("opened", true));
        } catch (Exception e) {
            call.reject("Kullanim erisimi ayarlari acilamadi: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getUsageStats(PluginCall call) {
        int days = call.getInt("days", 7);
        if (days < 1) days = 1;
        if (days > 30) days = 30;

        JSObject ret = new JSObject();
        if (!hasUsagePermissionInternal()) {
            ret.put("granted", false);
            ret.put("stats", new JSArray());
            ret.put("daily", new JSArray());
            call.resolve(ret);
            return;
        }

        try {
            Context ctx = getContext();
            UsageStatsManager usm = (UsageStatsManager) ctx.getSystemService(Context.USAGE_STATS_SERVICE);
            if (usm == null) {
                ret.put("granted", false);
                ret.put("stats", new JSArray());
                ret.put("daily", new JSArray());
                call.resolve(ret);
                return;
            }

            JSArray filterArr = call.getArray("packages");
            Set<String> filterPkgs = new HashSet<>(KNOWN_SOCIAL_PACKAGES);
            if (filterArr != null) {
                for (int i = 0; i < filterArr.length(); i++) {
                    try {
                        String p = filterArr.getString(i);
                        if (p != null && !p.trim().isEmpty()) filterPkgs.add(p.trim());
                    } catch (Exception ignore) {}
                }
            }

            long endTime = System.currentTimeMillis();
            Calendar cal = Calendar.getInstance();
            cal.set(Calendar.HOUR_OF_DAY, 0);
            cal.set(Calendar.MINUTE, 0);
            cal.set(Calendar.SECOND, 0);
            cal.set(Calendar.MILLISECOND, 0);
            cal.add(Calendar.DAY_OF_YEAR, -(days - 1));
            long startTime = cal.getTimeInMillis();

            Map<String, UsageStats> agg = usm.queryAndAggregateUsageStats(startTime, endTime);
            Map<String, Integer> launchCounts = new HashMap<>();

            try {
                UsageEvents events = usm.queryEvents(startTime, endTime);
                if (events != null) {
                    UsageEvents.Event ev = new UsageEvents.Event();
                    while (events.hasNextEvent()) {
                        events.getNextEvent(ev);
                        // 1 == ACTIVITY_RESUMED / MOVE_TO_FOREGROUND
                        if (ev.getEventType() == 1) {
                            String ep = ev.getPackageName();
                            if (ep != null && filterPkgs.contains(ep)) {
                                Integer prev = launchCounts.get(ep);
                                launchCounts.put(ep, prev == null ? 1 : prev + 1);
                            }
                        }
                    }
                }
            } catch (Exception ignore) {}

            JSArray statsArr = new JSArray();
            if (agg != null) {
                for (Map.Entry<String, UsageStats> entry : agg.entrySet()) {
                    String pkg = entry.getKey();
                    if (!filterPkgs.contains(pkg)) continue;
                    UsageStats us = entry.getValue();
                    long fgMs = us.getTotalTimeInForeground();
                    Integer lCnt = launchCounts.get(pkg);
                    int launches = lCnt == null ? 0 : lCnt;
                    if (fgMs <= 0 && launches <= 0) continue;

                    JSObject item = new JSObject();
                    item.put("packageName", pkg);
                    item.put("totalMs", fgMs);
                    item.put("launches", launches);
                    item.put("lastUsed", us.getLastTimeUsed());
                    statsArr.put(item);
                }
            }

            // Son 7 gunluk toplam sure grafigi
            JSArray dailyArr = new JSArray();
            Calendar dayCal = Calendar.getInstance();
            dayCal.set(Calendar.HOUR_OF_DAY, 0);
            dayCal.set(Calendar.MINUTE, 0);
            dayCal.set(Calendar.SECOND, 0);
            dayCal.set(Calendar.MILLISECOND, 0);
            dayCal.add(Calendar.DAY_OF_YEAR, -6);

            for (int d = 0; d < 7; d++) {
                long dStart = dayCal.getTimeInMillis();
                long dEnd = Math.min(endTime, dStart + 86400000L - 1L);
                long dayTotalMs = 0L;
                if (dStart <= endTime) {
                    Map<String, UsageStats> dAgg = usm.queryAndAggregateUsageStats(dStart, dEnd);
                    if (dAgg != null) {
                        for (Map.Entry<String, UsageStats> e : dAgg.entrySet()) {
                            if (filterPkgs.contains(e.getKey())) {
                                dayTotalMs += Math.max(0L, e.getValue().getTotalTimeInForeground());
                            }
                        }
                    }
                }
                String label = String.format(Locale.US, "%04d-%02d-%02d",
                    dayCal.get(Calendar.YEAR),
                    dayCal.get(Calendar.MONTH) + 1,
                    dayCal.get(Calendar.DAY_OF_MONTH));
                JSObject dObj = new JSObject();
                dObj.put("date", label);
                dObj.put("totalMs", dayTotalMs);
                dailyArr.put(dObj);
                dayCal.add(Calendar.DAY_OF_YEAR, 1);
            }

            ret.put("granted", true);
            ret.put("stats", statsArr);
            ret.put("daily", dailyArr);
            call.resolve(ret);
        } catch (Exception e) {
            ret.put("granted", false);
            ret.put("error", e.getMessage());
            ret.put("stats", new JSArray());
            ret.put("daily", new JSArray());
            call.resolve(ret);
        }
    }

        @PluginMethod
    public void downloadAndInstallApk(PluginCall call) {
        String urlStr = call.getString("url", "").trim();
        if (urlStr.isEmpty()) {
            call.reject("APK URL bos");
            return;
        }
        Context ctx = getContext();
        android.app.Activity act = getActivity();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !ctx.getPackageManager().canRequestPackageInstalls()) {
            try {
                Intent intent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.getPackageName()));
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                if (act != null) act.startActivity(intent);
                else ctx.startActivity(intent);
            } catch (Exception ignore) {}
            JSObject r = new JSObject();
            r.put("needsPermission", true);
            call.resolve(r);
            return;
        }

        Executors.newSingleThreadExecutor().execute(() -> {
            try {
                File dir = new File(ctx.getCacheDir(), "updates");
                if (!dir.exists()) dir.mkdirs();
                File apkFile = new File(dir, "sosyalhub-update.apk");

                HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
                conn.setInstanceFollowRedirects(true);
                conn.setRequestProperty("User-Agent", "SosyalHub-Updater");
                conn.setRequestProperty("Accept", "application/octet-stream");
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(90000);
                conn.connect();

                int code = conn.getResponseCode();
                if (code >= 400) {
                    final String errMsg = "Indirme hatasi: HTTP " + code;
                    new Handler(Looper.getMainLooper()).post(() -> call.reject(errMsg));
                    return;
                }

                long totalBytes = 0L;
                byte[] header = new byte[2];
                try (InputStream in = conn.getInputStream(); FileOutputStream out = new FileOutputStream(apkFile)) {
                    byte[] buf = new byte[16384];
                    int n;
                    boolean headerChecked = false;
                    while ((n = in.read(buf)) != -1) {
                        if (!headerChecked && n >= 2) {
                            header[0] = buf[0];
                            header[1] = buf[1];
                            headerChecked = true;
                        }
                        out.write(buf, 0, n);
                        totalBytes += n;
                    }
                    out.flush();
                }

                final long finalBytes = totalBytes;
                if (finalBytes < 1024 * 100 || header[0] != 'P' || header[1] != 'K') {
                    new Handler(Looper.getMainLooper()).post(() -> call.reject("Gecersiz APK dosyasi indirildi (" + finalBytes + " bayt)."));
                    return;
                }

                Uri apkUri = FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", apkFile);
                Intent install = new Intent(Intent.ACTION_VIEW);
                install.setDataAndType(apkUri, "application/vnd.android.package-archive");
                install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);

                new Handler(Looper.getMainLooper()).post(() -> {
                    try {
                        if (act != null && !act.isFinishing()) act.startActivity(install);
                        else ctx.startActivity(install);
                        JSObject ret = new JSObject();
                        ret.put("started", true);
                        ret.put("bytes", finalBytes);
                        call.resolve(ret);
                    } catch (Exception ex) {
                        call.reject("Kurulum ekranı acilamadi: " + ex.getMessage());
                    }
                });
            } catch (Exception e) {
                new Handler(Looper.getMainLooper()).post(() -> call.reject("APK indirilemedi: " + e.getMessage()));
            }
        });
    }
}