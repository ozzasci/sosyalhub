import fs from "node:fs";
import path from "node:path";

const capConfigPath = path.resolve("capacitor.config.json");
const capConfig = JSON.parse(fs.readFileSync(capConfigPath, "utf8"));
const appId = capConfig.appId || "com.sosyalhub.app";
const appName = capConfig.appName || "SosyalHub";
const pkgPath = appId.split(".").join(path.sep);

const javaTargetDir = path.resolve("android/app/src/main/java", pkgPath);
fs.mkdirSync(javaTargetDir, { recursive: true });

// 1. Java dosyalarini kopyala
const javaFiles = ["MainActivity.java", "SocialBridgePlugin.java"];
for (const jf of javaFiles) {
  const src = path.resolve("native", jf);
  const dst = path.join(javaTargetDir, jf);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log("Kopyalandi:", dst);
  }
}

// 2. AndroidManifest.xml izinleri ve <queries> ekle
const manifestPath = path.resolve("android/app/src/main/AndroidManifest.xml");
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, "utf8");

  if (!xml.includes("xmlns:tools=")) {
    xml = xml.replace(
      "<manifest ",
      '<manifest xmlns:tools="http://schemas.android.com/tools" '
    );
  }

  const permissions = [
    '<uses-permission android:name="android.permission.INTERNET" />',
    '<uses-permission android:name="android.permission.PACKAGE_USAGE_STATS" tools:ignore="ProtectedPermissions" />',
    '<uses-permission android:name="android.permission.QUERY_ALL_PACKAGES" tools:ignore="QueryAllPackagesPermission" />'
  ];

  for (const perm of permissions) {
    const matchName = perm.match(/android:name="([^"]+)"/);
    if (matchName && !xml.includes(`android:name="${matchName[1]}"`)) {
      xml = xml.replace("</manifest>", `    ${perm}\n</manifest>`);
    }
  }

  if (!xml.includes("<queries>")) {
    const queriesBlock = `    <queries>
        <intent>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LAUNCHER" />
        </intent>
        <package android:name="com.instagram.android" />
        <package android:name="com.whatsapp" />
        <package android:name="com.whatsapp.w4b" />
        <package android:name="com.google.android.youtube" />
        <package android:name="com.google.android.apps.youtube.music" />
        <package android:name="com.zhiliaoapp.musically" />
        <package android:name="com.ss.android.ugc.trill" />
        <package android:name="com.twitter.android" />
        <package android:name="com.facebook.katana" />
        <package android:name="com.facebook.lite" />
        <package android:name="com.facebook.orca" />
        <package android:name="org.telegram.messenger" />
        <package android:name="org.thunderdog.challegram" />
        <package android:name="com.snapchat.android" />
        <package android:name="com.linkedin.android" />
        <package android:name="com.pinterest" />
        <package android:name="com.reddit.frontpage" />
        <package android:name="com.instagram.barcelona" />
        <package android:name="com.discord" />
        <package android:name="tv.twitch.android.app" />
        <package android:name="com.spotify.music" />
        <package android:name="org.thoughtcrime.securesms" />
        <package android:name="com.viber.voip" />
        <package android:name="xyz.blueskyweb.app" />
        <package android:name="com.tumblr" />
        <package android:name="com.kick.mobile" />
        <package android:name="com.turkcell.bip" />
        <package android:name="com.baykar.nsosyal" />
        <package android:name="com.nsosyal.app" />
    </queries>
`;
    xml = xml.replace("</manifest>", `${queriesBlock}</manifest>`);
  }

  fs.writeFileSync(manifestPath, xml, "utf8");
  console.log("Guncellendi: AndroidManifest.xml");
}

// 3. strings.xml uygulama adi
const stringsPath = path.resolve("android/app/src/main/res/values/strings.xml");
if (fs.existsSync(stringsPath)) {
  let sXml = fs.readFileSync(stringsPath, "utf8");
  sXml = sXml.replace(/<string name="app_name">[^<]*<\/string>/, `<string name="app_name">${appName}</string>`);
  sXml = sXml.replace(/<string name="title_activity_main">[^<]*<\/string>/, `<string name="title_activity_main">${appName}</string>`);
  fs.writeFileSync(stringsPath, sXml, "utf8");
  console.log("Guncellendi: strings.xml ->", appName);
}

// 4. Launcher ikon arka plan rengi + ikonlar
const resRoot = path.resolve("android/app/src/main/res");
const bgPath = path.join(resRoot, "values/ic_launcher_background.xml");
if (fs.existsSync(bgPath)) {
  let bgXml = fs.readFileSync(bgPath, "utf8");
  bgXml = bgXml.replace(/#[0-9a-fA-F]{6,8}/, "#0b1120");
  fs.writeFileSync(bgPath, bgXml, "utf8");
}

const iconSrcDir = path.resolve("native/icon");
const mipmapDensities = ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"];
for (const d of mipmapDensities) {
  const dir = path.join(resRoot, `mipmap-${d}`);
  if (!fs.existsSync(dir)) continue;
  const legacySrc = path.join(iconSrcDir, `ic_launcher-${d}.png`);
  const fgSrc = path.join(iconSrcDir, `ic_launcher_foreground-${d}.png`);
  if (fs.existsSync(legacySrc)) {
    fs.copyFileSync(legacySrc, path.join(dir, "ic_launcher.png"));
    fs.copyFileSync(legacySrc, path.join(dir, "ic_launcher_round.png"));
  }
  if (fs.existsSync(fgSrc)) {
    fs.copyFileSync(fgSrc, path.join(dir, "ic_launcher_foreground.png"));
  }
}

// 5. Splash ekranlari
const splashSrcDir = path.resolve("native/splash");
if (fs.existsSync(resRoot) && fs.existsSync(splashSrcDir)) {
  const entries = fs.readdirSync(resRoot, { withFileTypes: true });
  const drawableDirs = entries.filter(e => e.isDirectory() && e.name.startsWith("drawable"));
  const hasNight = drawableDirs.some(d => d.name.includes("night"));
  for (const d of drawableDirs) {
    const targetSplash = path.join(resRoot, d.name, "splash.png");
    if (!fs.existsSync(targetSplash)) continue;
    const useDark = d.name.includes("night") || !hasNight;
    const variant = d.name.includes("land") ? "-land" : (d.name.includes("port") ? "-port" : "");
    const srcFile = path.join(splashSrcDir, `splash-${useDark ? "dark" : "light"}${variant}.png`);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, targetSplash);
    }
  }
  console.log("Guncellendi: Splash ve ikon dosyalari");
}
// FileProvider (APK kurulumu icin)
const xmlDir = path.resolve("android/app/src/main/res/xml");
fs.mkdirSync(xmlDir, { recursive: true });
const fpXmlPath = path.join(xmlDir, "file_paths.xml");
if (!fs.existsSync(fpXmlPath)) {
  fs.writeFileSync(fpXmlPath, `<?xml version="1.0" encoding="utf-8"?>
<paths>
    <cache-path name="apk_cache" path="updates/" />
    <external-cache-path name="ext_apk_cache" path="updates/" />
</paths>
`, "utf8");
}
const manifestPathFp = path.resolve("android/app/src/main/AndroidManifest.xml");
if (fs.existsSync(manifestPathFp)) {
  let mXml = fs.readFileSync(manifestPathFp, "utf8");
  if (!mXml.includes("androidx.core.content.FileProvider")) {
    const prov = `        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths" />
        </provider>
`;
    mXml = mXml.replace("</application>", prov + "</application>");
    fs.writeFileSync(manifestPathFp, mXml, "utf8");
  }
}