(() => {
  "use strict";

  const STORE_KEY = "sosyalhub_v1_data";
  const AVATARS = ["🚀", "🎯", "🔥", "⚡", "👑", "🌙", "🎧", "💻"];
  const DAY_NAMES = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

  const DEFAULT_APPS = [
    { id: "instagram", name: "Instagram", packageName: "com.instagram.android", url: "https://www.instagram.com/", cat: "sosyal", color: "linear-gradient(135deg,#f58529,#dd2a7b,#8134af)", fav: true, svg: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>' },
    { id: "whatsapp", name: "WhatsApp", packageName: "com.whatsapp", url: "https://web.whatsapp.com/", cat: "mesaj", color: "#22c55e", fav: true, svg: '<path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.5 8.8c.2 1.8 1.6 3.7 3.7 4.7.6.3 1.4.2 1.9-.2l.7-.7a.6.6 0 0 0-.1-.9l-1.5-.9a.6.6 0 0 0-.8.2l-.4.4a6 6 0 0 1-2.3-2.3l.4-.4a.6.6 0 0 0 .2-.8l-.9-1.5a.6.6 0 0 0-.9-.1l-.6.6c-.4.4-.5 1.1-.4 1.9z" fill="currentColor"/>' },
    { id: "youtube", name: "YouTube", packageName: "com.google.android.youtube", url: "https://m.youtube.com/", cat: "video", color: "#ef4444", fav: true, svg: '<rect x="2.5" y="5" width="19" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="10,9 16,12 10,15" fill="currentColor"/>' },
    { id: "tiktok", name: "TikTok", packageName: "com.zhiliaoapp.musically", url: "https://www.tiktok.com/", cat: "video", color: "#111827", fav: false, svg: '<path d="M14 4v9.5a3.5 3.5 0 1 1-2.8-3.4M14 4c.6 2.3 2.3 3.7 4.5 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: "x", name: "X", packageName: "com.twitter.android", url: "https://x.com/", cat: "sosyal", color: "#0f172a", fav: false, svg: '<path d="M5 4l14 16M19 4L5 20" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' },
    { id: "facebook", name: "Facebook", packageName: "com.facebook.katana", url: "https://m.facebook.com/", cat: "sosyal", color: "#1877f2", fav: false, svg: '<path d="M14 8h3V4.5h-3c-2.5 0-4 1.5-4 4V11H7.5v3.5H10V20h3.5v-5.5H16l.5-3.5h-3V9c0-.7.3-1 .5-1z" fill="currentColor"/>' },
    { id: "telegram", name: "Telegram", packageName: "org.telegram.messenger", url: "https://web.telegram.org/", cat: "mesaj", color: "#0ea5e9", fav: false, svg: '<path d="M21 4L3 11l6.5 2.5L18 7l-6 8.5L17 19l4-15z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
    { id: "messenger", name: "Messenger", packageName: "com.facebook.orca", url: "https://www.messenger.com/", cat: "mesaj", color: "linear-gradient(135deg,#00b2ff,#a033ff)", fav: false, svg: '<path d="M12 3C7 3 3 6.7 3 11.3c0 2.5 1.2 4.8 3.2 6.3V21l3-1.6c.9.2 1.8.4 2.8.4 5 0 9-3.7 9-8.5S17 3 12 3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 13.5l3.2-3.4 2.4 2.2 3.4-2.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: "threads", name: "Threads", packageName: "com.instagram.barcelona", url: "https://www.threads.net/", cat: "sosyal", color: "#1e293b", fav: false, svg: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 12c0 2-1.2 3-2.8 3-1.5 0-2.5-.9-2.5-2.1 0-1.3 1-2.1 2.6-2.1 1.1 0 2 .3 2.7.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    { id: "linkedin", name: "LinkedIn", packageName: "com.linkedin.android", url: "https://www.linkedin.com/", cat: "sosyal", color: "#0a66c2", fav: false, svg: '<rect x="4" y="9" width="3.5" height="11" fill="currentColor"/><circle cx="5.75" cy="5.75" r="1.9" fill="currentColor"/><path d="M11 9h3.4v1.6c.6-.9 1.7-1.9 3.4-1.9 2.6 0 3.7 1.7 3.7 4.4V20H18v-6c0-1.4-.5-2.3-1.8-2.3-1.2 0-1.9.8-1.9 2.3V20H11V9z" fill="currentColor"/>' },
    { id: "snapchat", name: "Snapchat", packageName: "com.snapchat.android", url: "https://web.snapchat.com/", cat: "sosyal", color: "#ca8a04", fav: false, svg: '<path d="M12 4c-2.8 0-4.8 2-4.8 4.8v2.5L5.4 13l1.8.8c-.4 1.3-1.3 2.2-2.7 2.8.8.7 2.2 1 3.3 1.2.6.8 1.9 1.7 4.2 1.7s3.6-.9 4.2-1.7c1.1-.2 2.5-.5 3.3-1.2-1.4-.6-2.3-1.5-2.7-2.8l1.8-.8-1.8-1.7V8.8C16.8 6 14.8 4 12 4z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>' },
    { id: "pinterest", name: "Pinterest", packageName: "com.pinterest", url: "https://www.pinterest.com/", cat: "sosyal", color: "#dc2626", fav: false, svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 18l1.5-6M9.5 12.5c-.5-2.2 1-4.5 3.5-4.5 2 0 3.3 1.3 3.3 3 0 2-1.2 3.5-2.8 3.5-.7 0-1.3-.4-1.5-.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    { id: "reddit", name: "Reddit", packageName: "com.reddit.frontpage", url: "https://www.reddit.com/", cat: "topluluk", color: "#f97316", fav: false, svg: '<circle cx="12" cy="13.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9.8" cy="12.8" r="1" fill="currentColor"/><circle cx="14.2" cy="12.8" r="1" fill="currentColor"/><path d="M9.8 15.8c1.2.8 3.2.8 4.4 0M12 7.5l1.5-3 3 .8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: "discord", name: "Discord", packageName: "com.discord", url: "https://discord.com/app", cat: "topluluk", color: "#5865f2", fav: false, svg: '<path d="M6.5 7.5C8.5 6.4 10.5 6 12 6s3.5.4 5.5 1.5l1.8 7.5c-1.8 1.5-3.6 2.3-5.3 2.7l-1-1.7M6.5 7.5L4.7 15c1.8 1.5 3.6 2.3 5.3 2.7l1-1.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="9.5" cy="12.2" r="1.1" fill="currentColor"/><circle cx="14.5" cy="12.2" r="1.1" fill="currentColor"/>' },
    { id: "twitch", name: "Twitch", packageName: "tv.twitch.android.app", url: "https://m.twitch.tv/", cat: "video", color: "#9333ea", fav: false, svg: '<path d="M5 4h14v9l-4 4h-3l-2.5 2.5V17H5V4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10.5 8v4M14.5 8v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
    { id: "spotify", name: "Spotify", packageName: "com.spotify.music", url: "https://open.spotify.com/", cat: "topluluk", color: "#16a34a", fav: false, svg: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 10c3-1 6.5-.7 9.2.8M8.3 13c2.4-.7 5.2-.5 7.4.7M9 15.8c1.8-.5 3.8-.3 5.4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: "signal", name: "Signal", packageName: "org.thoughtcrime.securesms", url: "https://signal.org/", cat: "mesaj", color: "#2563eb", fav: false, svg: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { id: "bluesky", name: "Bluesky", packageName: "xyz.blueskyweb.app", url: "https://bsky.app/", cat: "sosyal", color: "#0284c7", fav: false, svg: '<path d="M12 12c-2-3.5-6-6.5-7.5-5s1 6.5 3.5 7.5c-1.5 1.2-2.2 3.5-.5 4.2 1.8.7 3.8-1.2 4.5-2.7.7 1.5 2.7 3.4 4.5 2.7 1.7-.7 1-3-.5-4.2 2.5-1 5-6 3.5-7.5S14 8.5 12 12z" fill="currentColor"/>' }
  ];

  const DEFAULT_SETTINGS = {
    theme: "dark",
    accent: "emerald",
    gridCols: 4,
    showLabels: true,
    showCountBadge: true,
    confirmLaunch: false,
    fallbackWeb: true,
    goalMinutes: 90,
    goalLaunches: 20,
    limitAlert: true
  };

  function emptyState() {
    return {
      accounts: [],
      activeUserId: null,
      apps: DEFAULT_APPS.map(a => ({ ...a, installed: false, realIcon: "", hidden: false, custom: false })),
      settings: { ...DEFAULT_SETTINGS },
      logs: [],
      activeDays: []
    };
  }

  let state = emptyState();
  let bridge = null;
  let isNative = false;
  let hasUsageAccess = false;
  let nativeUsageData = { granted: false, stats: [], daily: [] };
  let activeCategory = "all";
  let statsRangeDays = 1;
  let selectedAppForAction = null;
  let pickerAppsCache = [];
  let pinEntered = "";
  let pinUnlocked = false;
  let regAvatar = AVATARS[0];
  let editAvatar = AVATARS[0];
  let toastTimer = null;
  let confirmCallback = null;
  let longPressTimer = null;
  let longPressFired = false;

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  async function hashPin(pin) {
    const clean = String(pin || "").trim();
    if (!clean) return "";
    if (window.crypto && window.crypto.subtle) {
      try {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode("sh_salt_" + clean));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      } catch {}
    }
    let h = 2166136261;
    for (let i = 0; i < clean.length; i++) {
      h ^= clean.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "fb_" + (h >>> 0).toString(36);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        state = {
          ...emptyState(),
          ...p,
          settings: { ...DEFAULT_SETTINGS, ...(p.settings || {}) }
        };
      }
    } catch {
      state = emptyState();
    }
    const existingIds = new Set(state.apps.map(a => a.id));
    for (const def of DEFAULT_APPS) {
      if (!existingIds.has(def.id)) {
        state.apps.push({ ...def, installed: false, realIcon: "", hidden: false, custom: false });
      }
    }
  }

  function saveState() {
    try {
      if (state.logs.length > 2000) state.logs = state.logs.slice(-2000);
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      showToast("Uyarı: Depolama alanı dolu olabilir.");
    }
  }

  function getActiveUser() {
    return state.accounts.find(u => u.id === state.activeUserId) || null;
  }

  function applyVisualSettings() {
    const s = state.settings;
    document.documentElement.setAttribute("data-theme", s.theme === "light" ? "light" : "dark");
    document.documentElement.setAttribute("data-accent", s.accent || "emerald");
    document.getElementById("metaThemeColor").content = s.theme === "light" ? "#f1f5f9" : "#0b1120";
    document.getElementById("toggleThemeBtn").textContent = s.theme === "light" ? "Açık" : "Koyu";
    document.querySelectorAll("#accentPicker .accent-dot").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.accent === s.accent);
    });

    const grid = document.getElementById("appGrid");
    grid.className = `app-grid cols-${s.gridCols || 4}${s.showLabels ? "" : " hide-labels"}`;
    document.getElementById("gridColsSelect").value = String(s.gridCols || 4);
    document.getElementById("showLabelsToggle").checked = Boolean(s.showLabels);
    document.getElementById("showCountBadgeToggle").checked = Boolean(s.showCountBadge);
    document.getElementById("confirmLaunchToggle").checked = Boolean(s.confirmLaunch);
    document.getElementById("fallbackWebToggle").checked = Boolean(s.fallbackWeb);
    document.getElementById("goalMinutesInput").value = String(s.goalMinutes || 90);
    document.getElementById("goalLaunchesInput").value = String(s.goalLaunches || 20);
    document.getElementById("limitAlertToggle").checked = Boolean(s.limitAlert);
  }

  function openConfirm(title, text, onOk) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmText").textContent = text;
    confirmCallback = onOk;
    document.getElementById("confirmModal").classList.remove("hidden");
  }

  function formatMinutes(ms) {
    const totalMin = Math.round(ms / 60000);
    if (totalMin < 60) return `${totalMin} dk`;
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m > 0 ? `${h} sa ${m} dk` : `${h} sa`;
  }

  function renderAvatarHtml(userOrEmoji) {
    const val = typeof userOrEmoji === "string"
      ? userOrEmoji
      : (userOrEmoji && (userOrEmoji.photo || userOrEmoji.avatar)) || "🚀";
    if (val.startsWith("data:image/")) {
      return `<img src="${val}" alt="Profil" />`;
    }
    return esc(val);
  }

  function getAppIconInner(app) {
    if (app.realIcon && app.realIcon.startsWith("data:image/")) {
      return `<img src="${app.realIcon}" class="real-icon" alt="${esc(app.name)}" />`;
    }
    if (app.svg) {
      return `<svg viewBox="0 0 24 24" aria-hidden="true">${app.svg}</svg>`;
    }
    const letter = (app.name || "?").charAt(0).toLocaleUpperCase("tr-TR");
    return `<span style="font-size:1.35rem;font-weight:900;">${esc(letter)}</span>`;
  }

  function computeStreak() {
    const set = new Set(state.activeDays || []);
    set.add(todayStr());
    let streak = 0;
    const cur = new Date();
    while (true) {
      const ds = todayStr(cur);
      if (set.has(ds)) {
        streak++;
        cur.setDate(cur.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function recordActiveDay() {
    const ds = todayStr();
    if (!state.activeDays.includes(ds)) {
      state.activeDays.push(ds);
      saveState();
    }
  }

  function initBridge() {
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SocialBridge) {
      bridge = window.Capacitor.Plugins.SocialBridge;
    } else if (window.Capacitor && typeof window.Capacitor.registerPlugin === "function") {
      try { bridge = window.Capacitor.registerPlugin("SocialBridge"); } catch {}
    }

    if (bridge && window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) {
      isNative = true;
      scanSocialApps(true);
      refreshNativeUsage(statsRangeDays);
    }
  }

  async function scanSocialApps(silent = false) {
    if (!bridge || !isNative) {
      if (!silent) showToast("Gerçek cihaz taraması APK sürümünde aktiftir.");
      return;
    }
    try {
      const extras = state.apps.filter(a => a.custom && a.packageName).map(a => a.packageName);
      const res = await bridge.getInstalledApps({ scope: "social", includeIcons: true, extraPackages: extras });
      hasUsageAccess = Boolean(res.hasUsageAccess);
      const found = Array.isArray(res.apps) ? res.apps : [];
      const byPkg = new Map(found.map(f => [f.packageName, f]));

      state.apps.forEach(a => {
        if (a.packageName && byPkg.has(a.packageName)) {
          const info = byPkg.get(a.packageName);
          a.installed = true;
          if (info.icon) a.realIcon = info.icon;
          if (!a.custom && info.name) a.name = info.name;
          byPkg.delete(a.packageName);
        } else if (a.packageName) {
          a.installed = false;
        }
      });

      byPkg.forEach(info => {
        state.apps.push({
          id: "pkg_" + info.packageName.replace(/[^a-zA-Z0-9]/g, "_"),
          name: info.name,
          packageName: info.packageName,
          url: `https://play.google.com/store/apps/details?id=${info.packageName}`,
          cat: "sosyal",
          color: "#334155",
          fav: false,
          installed: true,
          realIcon: info.icon || "",
          hidden: false,
          custom: false
        });
      });

      saveState();
      renderHome();
      renderStats();
      if (!silent) showToast(`${found.length} yüklü sosyal uygulama eşleştirildi.`);
    } catch (e) {
      if (!silent) showToast("Tarama başarısız: " + (e.message || e));
    }
  }

  async function refreshNativeUsage(days) {
    if (!bridge || !isNative) return;
    try {
      const pkgs = state.apps.filter(a => a.packageName).map(a => a.packageName);
      const res = await bridge.getUsageStats({ days, packages: pkgs });
      hasUsageAccess = Boolean(res.granted);
      nativeUsageData = res;
      renderHome();
      renderStats();
    } catch {}
  }

  async function openInstalledPicker() {
    if (!bridge || !isNative) {
      showToast("Tüm yüklü uygulamaları seçmek için APK sürümünü kullanın.");
      return;
    }
    showToast("Yüklü uygulamalar okunuyor...");
    try {
      const res = await bridge.getInstalledApps({ scope: "all", includeIcons: true });
      pickerAppsCache = (res.apps || []).sort((a, b) => a.name.localeCompare(b.name, "tr-TR"));
      renderPickerList("");
      document.getElementById("pickerModal").classList.remove("hidden");
    } catch {
      showToast("Uygulama listesi alınamadı.");
    }
  }

  function renderPickerList(filter) {
    const f = filter.toLocaleLowerCase("tr-TR");
    const existing = new Set(state.apps.filter(a => !a.hidden && a.packageName).map(a => a.packageName));
    const list = pickerAppsCache.filter(a =>
      a.name.toLocaleLowerCase("tr-TR").includes(f) || a.packageName.toLocaleLowerCase("tr-TR").includes(f)
    );
    document.getElementById("pickerList").innerHTML = list.length
      ? list.map(a => {
          const added = existing.has(a.packageName);
          return `
            <div class="picker-row">
              <div class="picker-row-left">
                ${a.icon ? `<img src="${a.icon}" alt="" />` : `<div class="mini-avatar" style="width:34px;height:34px;font-size:0.9rem;">${esc(a.name.charAt(0))}</div>`}
                <div style="min-width:0;">
                  <div style="font-size:0.84rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.name)}</div>
                  <div class="muted-small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.packageName)}</div>
                </div>
              </div>
              <button type="button" class="${added ? "secondary-btn" : "primary-btn"} compact" data-pick-pkg="${esc(a.packageName)}">${added ? "Eklendi" : "Ekle"}</button>
            </div>
          `;
        }).join("")
      : `<div class="muted-text" style="text-align:center;padding:12px;">Eşleşen uygulama bulunamadı.</div>`;

    document.querySelectorAll("[data-pick-pkg]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pkg = btn.dataset.pickPkg;
        const found = pickerAppsCache.find(x => x.packageName === pkg);
        if (!found) return;
        const ex = state.apps.find(a => a.packageName === pkg);
        if (ex) {
          ex.hidden = false;
          ex.installed = true;
          if (found.icon) ex.realIcon = found.icon;
        } else {
          state.apps.push({
            id: "pkg_" + pkg.replace(/[^a-zA-Z0-9]/g, "_"),
            name: found.name,
            packageName: pkg,
            url: `https://play.google.com/store/apps/details?id=${pkg}`,
            cat: found.isSocial ? "sosyal" : "topluluk",
            color: "#334155",
            fav: false,
            installed: true,
            realIcon: found.icon || "",
            hidden: false,
            custom: true
          });
        }
        saveState();
        renderHome();
        renderPickerList(document.getElementById("pickerSearchInput").value);
        showToast(`${found.name} ana ekrana eklendi.`);
      });
    });
  }

  async function launchSocialApp(app, forceWeb = false) {
    const doLaunch = async () => {
      state.logs.push({
        ts: Date.now(),
        date: todayStr(),
        appId: app.id,
        packageName: app.packageName || "",
        appName: app.name
      });
      recordActiveDay();
      saveState();

      const todayCount = state.logs.filter(l => l.date === todayStr()).length;
      if (state.settings.limitAlert && todayCount === Number(state.settings.goalLaunches || 20)) {
        showToast(`⚠ Günlük ${todayCount} açılış hedefine ulaştın.`);
      }

      if (!forceWeb && bridge && isNative) {
        try {
          const res = await bridge.launchApp({
            packageName: app.packageName || "",
            fallbackUrl: state.settings.fallbackWeb ? (app.url || "") : ""
          });
          if (res.launched) {
            showToast(res.method === "app" ? `${app.name} açılıyor...` : `${app.name} web'de açılıyor...`);
          } else {
            showToast(`${app.name} telefonda yüklü değil.`);
          }
        } catch {
          showToast(`${app.name} açılamadı.`);
        }
      } else {
        if (app.url) {
          window.open(app.url, "_blank", "noopener,noreferrer");
          showToast(`${app.name} tarayıcıda açıldı.`);
        } else {
          showToast("Bu uygulama için web bağlantısı tanımlı değil.");
        }
      }
      renderHome();
      renderStats();
    };

    if (state.settings.confirmLaunch && !forceWeb) {
      openConfirm(`${app.name} Açılsın mı?`, "Bu uygulama başlatılacak ve istatistiklere eklenecek.", doLaunch);
    } else {
      await doLaunch();
    }
  }

  function getTodayAppCounts() {
    const ds = todayStr();
    const map = {};
    for (const l of state.logs) {
      if (l.date === ds) map[l.appId] = (map[l.appId] || 0) + 1;
    }
    return map;
  }

  function renderHome() {
    const user = getActiveUser();
    if (!user) return;
    document.getElementById("headerAvatar").innerHTML = renderAvatarHtml(user);
    document.getElementById("headerGreeting").textContent = `Merhaba, ${user.name.split(" ")[0]}`;
    document.getElementById("headerStreak").textContent = `🔥 ${computeStreak()}g`;

    const ds = todayStr();
    const todayInApp = state.logs.filter(l => l.date === ds).length;
    const goalL = Number(state.settings.goalLaunches || 20);
    const goalM = Number(state.settings.goalMinutes || 90);

    let totalMsToday = 0;
    if (hasUsageAccess && statsRangeDays === 1 && Array.isArray(nativeUsageData.stats)) {
      totalMsToday = nativeUsageData.stats.reduce((s, x) => s + (x.totalMs || 0), 0);
    } else if (hasUsageAccess && Array.isArray(nativeUsageData.daily)) {
      const tObj = nativeUsageData.daily.find(d => d.date === ds);
      if (tObj) totalMsToday = tObj.totalMs || 0;
    }

    if (hasUsageAccess) {
      document.getElementById("homeTodayLabel").textContent = `Bugün: ${formatMinutes(totalMsToday)} • ${todayInApp} başlatma`;
      document.getElementById("homeUsageSub").textContent = `Hedef: ${goalM} dk / ${goalL} açılış`;
      document.getElementById("homeSourceBadge").textContent = "Android Kullanımı";
      const pct = Math.min(100, Math.round((totalMsToday / (goalM * 60000)) * 100));
      const fill = document.getElementById("homeGoalFill");
      fill.style.width = `${pct}%`;
      fill.style.background = totalMsToday > goalM * 60000 ? "var(--danger)" : "";
    } else {
      document.getElementById("homeTodayLabel").textContent = `Bugün: ${todayInApp} açılış`;
      document.getElementById("homeUsageSub").textContent = `Hedef: ${goalL} açılış • ${goalM} dk`;
      document.getElementById("homeSourceBadge").textContent = isNative ? "Uygulama İçi" : "Web Önizleme";
      const pct = Math.min(100, Math.round((todayInApp / goalL) * 100));
      const fill = document.getElementById("homeGoalFill");
      fill.style.width = `${pct}%`;
      fill.style.background = todayInApp > goalL ? "var(--danger)" : "";
    }

    const q = document.getElementById("appSearchInput").value.trim().toLocaleLowerCase("tr-TR");
    const todayCounts = getTodayAppCounts();
    let list = state.apps.filter(a => !a.hidden);
    if (activeCategory === "fav") list = list.filter(a => a.fav);
    else if (activeCategory !== "all") list = list.filter(a => a.cat === activeCategory);
    if (q) list = list.filter(a => a.name.toLocaleLowerCase("tr-TR").includes(q));

    list.sort((a, b) => {
      if (Boolean(a.fav) !== Boolean(b.fav)) return a.fav ? -1 : 1;
      if (Boolean(a.installed) !== Boolean(b.installed)) return a.installed ? -1 : 1;
      return (todayCounts[b.id] || 0) - (todayCounts[a.id] || 0);
    });

    const grid = document.getElementById("appGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div class="muted-text" style="grid-column:1/-1;text-align:center;padding:24px 10px;">Bu filtrede uygulama bulunamadı. Sağ üstten <strong>＋</strong> ile ekleyebilirsiniz.</div>`;
    } else {
      grid.innerHTML = list.map(a => {
        const cnt = todayCounts[a.id] || 0;
        const bgStyle = a.realIcon ? "background:#1e293b;" : `background:${a.color};`;
        return `
          <div class="app-tile" data-app-id="${esc(a.id)}" role="button" tabindex="0">
            ${a.fav ? '<span class="tile-fav">⭐</span>' : ""}
            ${state.settings.showCountBadge && cnt > 0 ? `<span class="tile-badge">${cnt}</span>` : ""}
            <div class="app-icon-box" style="${bgStyle}">
              ${getAppIconInner(a)}
              ${a.installed ? '<span class="tile-dot-installed" title="Telefonda yüklü"></span>' : ""}
            </div>
            <span class="app-name">${esc(a.name)}</span>
            <button type="button" class="tile-menu-btn" data-menu-app="${esc(a.id)}" aria-label="${esc(a.name)} seçenekleri">⋮</button>
          </div>
        `;
      }).join("");
    }

    document.getElementById("homeScanBanner").classList.toggle("hidden", !isNative || state.apps.some(a => a.installed));
  }

  function renderStats() {
    const permCard = document.getElementById("usagePermCard");
    if (isNative) {
      permCard.classList.remove("hidden");
      permCard.classList.toggle("granted", hasUsageAccess);
      document.getElementById("usagePermTitle").textContent = hasUsageAccess
        ? "Gerçek Android Kullanım Erişimi Açık"
        : "Kullanım Erişimi Kapalı";
      document.getElementById("usagePermDesc").textContent = hasUsageAccess
        ? "Ekran süreleri ve açılış sayıları Android UsageStatsManager üzerinden alınıyor."
        : "Gerçek ekran süresini görmek için Android Kullanım Erişimi iznini verin.";
      document.getElementById("grantUsageBtn").textContent = hasUsageAccess ? "Yenile" : "İzni Aç";
    } else {
      permCard.classList.add("hidden");
    }

    const cutoff = Date.now() - statsRangeDays * 86400000;
    const rangeLogs = state.logs.filter(l => {
      if (statsRangeDays === 1) return l.date === todayStr();
      return l.ts >= cutoff;
    });

    const rankMap = new Map();
    if (hasUsageAccess && Array.isArray(nativeUsageData.stats) && nativeUsageData.stats.length > 0) {
      for (const s of nativeUsageData.stats) {
        const app = state.apps.find(a => a.packageName === s.packageName) || {
          id: s.packageName, name: s.packageName.split(".").pop(), color: "#334155", svg: ""
        };
        rankMap.set(app.id, { app, ms: s.totalMs || 0, launches: s.launches || 0 });
      }
      document.getElementById("chartUnitLabel").textContent = "Dakika (Gerçek)";
    } else {
      for (const l of rangeLogs) {
        const app = state.apps.find(a => a.id === l.appId) || {
          id: l.appId, name: l.appName || l.appId, color: "#334155", svg: ""
        };
        const cur = rankMap.get(app.id) || { app, ms: 0, launches: 0 };
        cur.launches += 1;
        rankMap.set(app.id, cur);
      }
      document.getElementById("chartUnitLabel").textContent = "Açılış (Uygulama İçi)";
    }

    const ranked = Array.from(rankMap.values()).sort((a, b) => (b.ms - a.ms) || (b.launches - a.launches));
    const totalLaunches = ranked.reduce((s, r) => s + r.launches, 0);
    const totalMs = ranked.reduce((s, r) => s + r.ms, 0);
    const topName = ranked[0] ? ranked[0].app.name : "—";

    document.getElementById("statsKpiGrid").innerHTML = `
      <div class="kpi-card"><strong>${totalLaunches}</strong><small>Toplam Açılış</small></div>
      <div class="kpi-card"><strong>${hasUsageAccess ? formatMinutes(totalMs) : "—"}</strong><small>${hasUsageAccess ? "Ekran Süresi" : "Süre (APK İzni)"}</small></div>
      <div class="kpi-card"><strong>${esc(topName)}</strong><small>En Çok Kullanılan</small></div>
      <div class="kpi-card"><strong>${computeStreak()} gün</strong><small>Aktif Seri</small></div>
    `;

    const chartBars = [];
    if (hasUsageAccess && Array.isArray(nativeUsageData.daily) && nativeUsageData.daily.length === 7) {
      const maxVal = Math.max(1, ...nativeUsageData.daily.map(d => Math.round((d.totalMs || 0) / 60000)));
      for (const d of nativeUsageData.daily) {
        const dt = new Date(d.date + "T12:00:00");
        const min = Math.round((d.totalMs || 0) / 60000);
        const hPct = Math.max(4, Math.round((min / maxVal) * 100));
        chartBars.push(`<div class="bar-col"><span class="bar-val">${min}</span><div class="bar-fill" style="height:${hPct}%"></div><span class="bar-day">${DAY_NAMES[dt.getDay()]}</span></div>`);
      }
    } else {
      const dayBuckets = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const ds = todayStr(d);
        const cnt = state.logs.filter(l => l.date === ds).length;
        dayBuckets.push({ label: DAY_NAMES[d.getDay()], val: cnt });
      }
      const maxVal = Math.max(1, ...dayBuckets.map(b => b.val));
      for (const b of dayBuckets) {
        const hPct = Math.max(4, Math.round((b.val / maxVal) * 100));
        chartBars.push(`<div class="bar-col"><span class="bar-val">${b.val}</span><div class="bar-fill" style="height:${hPct}%"></div><span class="bar-day">${b.label}</span></div>`);
      }
    }
    document.getElementById("weeklyBarChart").innerHTML = chartBars.join("");

    const rankEl = document.getElementById("statsRankList");
    if (ranked.length === 0) {
      rankEl.innerHTML = `<div class="muted-text" style="text-align:center;padding:12px;">Henüz kayıt yok. Ana ekrandan bir uygulama açtığında burada görünecek.</div>`;
    } else {
      const maxMetric = Math.max(1, hasUsageAccess ? ranked[0].ms : ranked[0].launches);
      rankEl.innerHTML = ranked.slice(0, 12).map(r => {
        const metric = hasUsageAccess ? r.ms : r.launches;
        const pct = Math.max(6, Math.round((metric / maxMetric) * 100));
        const rightTxt = hasUsageAccess ? `${formatMinutes(r.ms)} (${r.launches} açılış)` : `${r.launches} açılış`;
        const bg = r.app.realIcon ? "background:#1e293b;" : `background:${r.app.color || "#334155"};`;
        return `
          <div class="rank-item">
            <div class="rank-icon" style="${bg}">${getAppIconInner(r.app)}</div>
            <div class="rank-body">
              <div class="rank-top"><span>${esc(r.app.name)}</span><span class="muted-small">${rightTxt}</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  function renderProfile() {
    const user = getActiveUser();
    if (!user) return;
    document.getElementById("profileAvatar").innerHTML = renderAvatarHtml(user);
    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileHandle").textContent = `@${user.handle}`;
    document.getElementById("profileBio").textContent = user.bio || "Sosyal medya alışkanlıklarını düzenli takip ediyorum.";
    const join = user.createdAt ? new Date(user.createdAt).toLocaleDateString("tr-TR") : "—";
    document.getElementById("profileMeta").textContent = `Katılım: ${join}${user.email ? " • " + user.email : ""}`;

    const totalLaunches = state.logs.length;
    const favCount = state.apps.filter(a => a.fav && !a.hidden).length;
    const visibleApps = state.apps.filter(a => !a.hidden).length;
    const streak = computeStreak();

    document.getElementById("profileStatsGrid").innerHTML = `
      <div class="kpi-card"><strong>${totalLaunches}</strong><small>Toplam Başlatma</small></div>
      <div class="kpi-card"><strong>${visibleApps}</strong><small>Ana Ekran İkonu</small></div>
      <div class="kpi-card"><strong>${favCount}</strong><small>Favori Uygulama</small></div>
      <div class="kpi-card"><strong>${streak} gün</strong><small>Kesintisiz Seri</small></div>
    `;

    const badgeDefs = [
      { ico: "🌟", title: "İlk Adım", desc: "Profil oluşturuldu", ok: true },
      { ico: "🚀", title: "Başlatıcı", desc: "5+ uygulama aç", ok: totalLaunches >= 5 },
      { ico: "⭐", title: "Favori Ustası", desc: "3+ favori ekle", ok: favCount >= 3 },
      { ico: "🔒", title: "Güvenli", desc: "PIN kilidi aktif", ok: Boolean(user.pinHash) },
      { ico: "🔥", title: "Düzenli", desc: "3 gün seri yap", ok: streak >= 3 },
      { ico: "📊", title: "İzleyici", desc: "Android izni açık", ok: hasUsageAccess }
    ];
    const unlocked = badgeDefs.filter(b => b.ok).length;
    document.getElementById("badgeProgressLabel").textContent = `${unlocked} / ${badgeDefs.length}`;
    document.getElementById("badgesGrid").innerHTML = badgeDefs.map(b => `
      <div class="badge-tile ${b.ok ? "unlocked" : ""}">
        <span>${b.ico}</span>
        <strong>${b.title}</strong>
        <small>${b.desc}</small>
      </div>
    `).join("");
  }

  function renderSettings() {
    const user = getActiveUser();
    document.getElementById("pinStatusLabel").textContent = user && user.pinHash ? "Aktif (4 haneli PIN)" : "Kapalı";
    document.getElementById("settingsUsageLabel").textContent = !isNative
      ? "Web modunda devre dışı (APK gerektirir)"
      : (hasUsageAccess ? "İzin verildi ✓" : "İzin verilmedi");
    document.getElementById("settingsUsageBtn").disabled = !isNative;
    document.getElementById("pickInstalledAppsBtn").disabled = !isNative;
    const hCount = state.apps.filter(a => a.hidden).length;
    document.getElementById("hiddenAppsLabel").textContent = `${hCount} gizli uygulama`;
  }

  function renderAllTabs() {
    applyVisualSettings();
    renderHome();
    renderStats();
    renderProfile();
    renderSettings();
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-pane").forEach(el => el.classList.add("hidden"));
    document.getElementById(`tab${tabName}`).classList.remove("hidden");
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    const titles = { Home: "SosyalHub", Stats: "İstatistikler", Profile: "Profilim", Settings: "Ayarlar" };
    document.getElementById("pageTitle").textContent = titles[tabName] || "SosyalHub";
    if (tabName === "Stats" && isNative) refreshNativeUsage(statsRangeDays);
    if (tabName === "Profile") renderProfile();
    if (tabName === "Settings") renderSettings();
  }

  function renderAvatarChoices(containerId, current, onPick) {
    const el = document.getElementById(containerId);
    el.innerHTML = AVATARS.map(av =>
      `<button type="button" class="av-opt ${av === current ? "active" : ""}" data-av="${av}">${av}</button>`
    ).join("");
    el.querySelectorAll("[data-av]").forEach(btn => {
      btn.addEventListener("click", () => {
        onPick(btn.dataset.av);
        renderAvatarChoices(containerId, btn.dataset.av, onPick);
      });
    });
  }

  function renderSavedAccounts() {
    const el = document.getElementById("savedAccountsList");
    if (state.accounts.length === 0) {
      el.innerHTML = `<div class="muted-small" style="text-align:center;">Kayıtlı hesap bulunmuyor. Önce hesap oluşturun.</div>`;
      return;
    }
    el.innerHTML = state.accounts.map(u => `
      <button type="button" class="saved-acc-btn" data-login-id="${esc(u.id)}">
        <div class="mini-avatar" style="width:36px;height:36px;font-size:1.1rem;">${renderAvatarHtml(u)}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:0.88rem;">${esc(u.name)}</div>
          <div class="muted-small">@${esc(u.handle)} ${u.pinHash ? "🔒" : ""}</div>
        </div>
        <span style="color:var(--accent);font-weight:700;">→</span>
      </button>
    `).join("");
    el.querySelectorAll("[data-login-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const acc = state.accounts.find(x => x.id === btn.dataset.loginId);
        if (!acc) return;
        state.activeUserId = acc.id;
        saveState();
        pinUnlocked = false;
        enterAppFlow();
      });
    });
  }

  function showAuthScreen(tab = "register") {
    document.getElementById("mainApp").classList.add("hidden");
    document.getElementById("pinLockOverlay").classList.add("hidden");
    document.getElementById("authView").classList.remove("hidden");
    renderAvatarChoices("regAvatarChoices", regAvatar, v => {
      regAvatar = v;
      document.getElementById("regAvatarPreview").textContent = v;
    });
    renderSavedAccounts();
    document.querySelectorAll("#authTabs .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.authTab === tab));
    document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
    document.getElementById("loginPanel").classList.toggle("hidden", tab !== "login");
  }

  function updatePinDots() {
    document.querySelectorAll("#pinLockDots span").forEach((sp, i) => {
      sp.classList.toggle("filled", i < pinEntered.length);
    });
  }

  function enterAppFlow() {
    const user = getActiveUser();
    if (!user) {
      showAuthScreen(state.accounts.length > 0 ? "login" : "register");
      return;
    }
    if (user.pinHash && !pinUnlocked) {
      pinEntered = "";
      updatePinDots();
      document.getElementById("pinLockError").textContent = "";
      document.getElementById("pinLockUserLabel").textContent = `${user.name} (@${user.handle}) — PIN kodunu girin.`;
      document.getElementById("authView").classList.add("hidden");
      document.getElementById("mainApp").classList.add("hidden");
      document.getElementById("pinLockOverlay").classList.remove("hidden");
      return;
    }
    recordActiveDay();
    document.getElementById("authView").classList.add("hidden");
    document.getElementById("pinLockOverlay").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
    renderAllTabs();
  }

  async function loadBuildInfoAndCheckUpdate(userAction = false) {
    try {
      const r = await fetch("./build-info.json?t=" + Date.now());
      if (!r.ok) throw new Error("build-info yok");
      const info = await r.json();
      document.getElementById("appVersionLabel").textContent = `v${info.version} (#${info.buildNumber})`;
      if (!userAction) return;
      if (!info.repo) {
        showToast(`Kurulu sürüm: v${info.version} (GitHub depo bağlantısı derlemede eklenir).`);
        return;
      }
      showToast("Güncelleme kontrol ediliyor...");
      const gh = await fetch(`https://api.github.com/repos/${info.repo}/releases/latest`);
      if (!gh.ok) {
        showToast("Sürüm bilgisi alınamadı (depo gizli veya çevrimdışı olabilir).");
        return;
      }
      const rel = await gh.json();
      const body = String(rel.body || "");
      const m = body.match(/#(\d+)/);
      const latestBuild = m ? Number(m[1]) : 0;
      if (latestBuild > Number(info.buildNumber || 0)) {
        openConfirm("Yeni Güncelleme Var", `Mevcut: #${info.buildNumber} • Yeni: #${latestBuild}. İndirme sayfası açılsın mı?`, () => {
          window.open(rel.html_url, "_blank", "noopener");
        });
      } else {
        showToast("Uygulamanız güncel!");
      }
    } catch {
      if (userAction) showToast("Güncelleme kontrolü şu an yapılamadı.");
    }
  }

  function bindEvents() {
    document.querySelectorAll("#authTabs .seg-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const t = btn.dataset.authTab;
        document.querySelectorAll("#authTabs .seg-btn").forEach(b => b.classList.toggle("active", b === btn));
        document.getElementById("registerForm").classList.toggle("hidden", t !== "register");
        document.getElementById("loginPanel").classList.toggle("hidden", t !== "login");
      });
    });

    document.getElementById("registerForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const handle = document.getElementById("regHandle").value.trim().replace(/^@/, "").toLowerCase();
      const email = document.getElementById("regEmail").value.trim();
      const rawPin = document.getElementById("regPin").value.trim();
      const goalMin = Math.max(10, Math.min(600, Number(document.getElementById("regGoalMin").value) || 90));
      if (!name || !handle) { showToast("Ad ve kullanıcı adı zorunludur."); return; }
      if (rawPin && !/^\d{4}$/.test(rawPin)) { showToast("PIN tam 4 rakam olmalıdır."); return; }
      if (state.accounts.some(u => u.handle === handle)) { showToast("Bu kullanıcı adı zaten kayıtlı."); return; }

      const newUser = {
        id: "u_" + Date.now().toString(36),
        name, handle, email,
        avatar: regAvatar, photo: "", bio: "",
        pinHash: rawPin ? await hashPin(rawPin) : "",
        createdAt: new Date().toISOString()
      };
      state.accounts.push(newUser);
      state.activeUserId = newUser.id;
      state.settings.goalMinutes = goalMin;
      saveState();
      pinUnlocked = true;
      enterAppFlow();
      showToast(`Hoş geldin, ${name}!`);
    });

    document.getElementById("loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const handle = document.getElementById("loginHandle").value.trim().replace(/^@/, "").toLowerCase();
      const rawPin = document.getElementById("loginPin").value.trim();
      const acc = state.accounts.find(u => u.handle === handle);
      if (!acc) { showToast("Bu kullanıcı adıyla hesap bulunamadı."); return; }
      if (acc.pinHash) {
        const h = await hashPin(rawPin);
        if (h !== acc.pinHash) { showToast("PIN hatalı!"); return; }
      }
      state.activeUserId = acc.id;
      saveState();
      pinUnlocked = true;
      enterAppFlow();
    });

    document.getElementById("pinPad").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-pin-key]");
      if (!btn) return;
      const k = btn.dataset.pinKey;
      if (k === "clear") pinEntered = "";
      else if (k === "back") pinEntered = pinEntered.slice(0, -1);
      else if (pinEntered.length < 4) pinEntered += k;
      updatePinDots();
      if (pinEntered.length === 4) {
        const user = getActiveUser();
        const h = await hashPin(pinEntered);
        if (user && h === user.pinHash) {
          pinUnlocked = true;
          enterAppFlow();
        } else {
          document.getElementById("pinLockError").textContent = "Hatalı PIN, tekrar deneyin.";
          pinEntered = "";
          updatePinDots();
        }
      }
    });
    document.getElementById("pinLogoutBtn").addEventListener("click", () => {
      state.activeUserId = null;
      saveState();
      showAuthScreen("login");
    });

    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("topbarProfileTrigger").addEventListener("click", () => switchTab("Profile"));
    document.getElementById("quickScanBtn").addEventListener("click", () => scanSocialApps(false));
    document.getElementById("bannerScanBtn").addEventListener("click", () => scanSocialApps(false));
    document.getElementById("quickAddAppBtn").addEventListener("click", () => {
      document.getElementById("addAppModal").classList.remove("hidden");
    });

    document.getElementById("appSearchInput").addEventListener("input", renderHome);
    document.getElementById("homeCategoryBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      document.querySelectorAll("#homeCategoryBar .chip").forEach(c => c.classList.toggle("active", c === btn));
      renderHome();
    });

    const appGrid = document.getElementById("appGrid");
    appGrid.addEventListener("touchstart", (e) => {
      const tile = e.target.closest("[data-app-id]");
      if (!tile || e.target.closest("[data-menu-app]")) return;
      longPressFired = false;
      const appId = tile.dataset.appId;
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        longPressFired = true;
        if (navigator.vibrate) try { navigator.vibrate(25); } catch {}
        openAppActionMenu(appId);
      }, 520);
    }, { passive: true });
    ["touchend", "touchmove", "touchcancel"].forEach(evName => {
      appGrid.addEventListener(evName, () => clearTimeout(longPressTimer), { passive: true });
    });

    appGrid.addEventListener("click", (e) => {
      if (longPressFired) { longPressFired = false; return; }
      const menuBtn = e.target.closest("[data-menu-app]");
      if (menuBtn) {
        e.stopPropagation();
        openAppActionMenu(menuBtn.dataset.menuApp);
        return;
      }
      const tile = e.target.closest("[data-app-id]");
      if (!tile) return;
      const app = state.apps.find(a => a.id === tile.dataset.appId);
      if (app) launchSocialApp(app);
    });

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
      btn.addEventListener("click", () => document.getElementById(btn.dataset.closeModal).classList.add("hidden"));
    });

    function openAppActionMenu(appId) {
      const app = state.apps.find(a => a.id === appId);
      if (!app) return;
      selectedAppForAction = app;
      document.getElementById("aaTitle").textContent = app.name;
      document.getElementById("aaFavBtn").textContent = app.fav ? "★ Favorilerden Çıkar" : "⭐ Favorilere Ekle";
      document.getElementById("aaStoreBtn").classList.toggle("hidden", !app.packageName);
      document.getElementById("aaInfoBtn").classList.toggle("hidden", !isNative || !app.packageName);
      document.getElementById("appActionModal").classList.remove("hidden");
    }

    document.getElementById("aaLaunchBtn").addEventListener("click", () => {
      document.getElementById("appActionModal").classList.add("hidden");
      if (selectedAppForAction) launchSocialApp(selectedAppForAction);
    });
    document.getElementById("aaFavBtn").addEventListener("click", () => {
      if (!selectedAppForAction) return;
      selectedAppForAction.fav = !selectedAppForAction.fav;
      saveState();
      renderHome();
      document.getElementById("appActionModal").classList.add("hidden");
      showToast(selectedAppForAction.fav ? "Favorilere eklendi." : "Favorilerden çıkarıldı.");
    });
    document.getElementById("aaWebBtn").addEventListener("click", () => {
      document.getElementById("appActionModal").classList.add("hidden");
      if (selectedAppForAction) launchSocialApp(selectedAppForAction, true);
    });
    document.getElementById("aaStoreBtn").addEventListener("click", async () => {
      document.getElementById("appActionModal").classList.add("hidden");
      const pkg = selectedAppForAction && selectedAppForAction.packageName;
      if (!pkg) return;
      if (bridge && isNative) try { await bridge.openPlayStore({ packageName: pkg }); } catch {}
      else window.open(`https://play.google.com/store/apps/details?id=${pkg}`, "_blank", "noopener");
    });
    document.getElementById("aaInfoBtn").addEventListener("click", async () => {
      document.getElementById("appActionModal").classList.add("hidden");
      const pkg = selectedAppForAction && selectedAppForAction.packageName;
      if (pkg && bridge && isNative) try { await bridge.openAppInfo({ packageName: pkg }); } catch {}
    });
    document.getElementById("aaHideBtn").addEventListener("click", () => {
      if (!selectedAppForAction) return;
      selectedAppForAction.hidden = true;
      saveState();
      renderHome();
      renderSettings();
      document.getElementById("appActionModal").classList.add("hidden");
      showToast(`${selectedAppForAction.name} gizlendi (Ayarlar'dan geri getirilebilir).`);
    });

    document.getElementById("addAppForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("caName").value.trim();
      const pkg = document.getElementById("caPkg").value.trim();
      const url = document.getElementById("caUrl").value.trim();
      const cat = document.getElementById("caCat").value;
      const color = document.getElementById("caColor").value || "#10b981";
      state.apps.push({
        id: "cust_" + Date.now().toString(36),
        name, packageName: pkg, url, cat, color,
        fav: true, installed: false, realIcon: "", hidden: false, custom: true
      });
      saveState();
      document.getElementById("addAppForm").reset();
      document.getElementById("addAppModal").classList.add("hidden");
      renderHome();
      if (isNative && pkg) scanSocialApps(true);
      showToast(`${name} ana ekrana eklendi.`);
    });

    document.querySelectorAll("#statsRangeTabs .seg-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        statsRangeDays = Number(btn.dataset.range) || 1;
        document.querySelectorAll("#statsRangeTabs .seg-btn").forEach(b => b.classList.toggle("active", b === btn));
        if (isNative) refreshNativeUsage(statsRangeDays);
        else renderStats();
      });
    });
    document.getElementById("grantUsageBtn").addEventListener("click", async () => {
      if (hasUsageAccess) { await refreshNativeUsage(statsRangeDays); showToast("Veriler yenilendi."); return; }
      if (bridge && isNative) try { await bridge.openUsageAccessSettings(); } catch {}
    });
    document.getElementById("refreshStatsBtn").addEventListener("click", () => {
      if (isNative) refreshNativeUsage(statsRangeDays);
      renderStats();
      showToast("İstatistikler güncellendi.");
    });

    document.getElementById("profilePhotoInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = 160;
          canvas.width = size; canvas.height = size;
          const ctx = canvas.getContext("2d");
          const side = Math.min(img.width, img.height);
          const sx = (img.width - side) / 2;
          const sy = (img.height - side) / 2;
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          const user = getActiveUser();
          if (user) {
            user.photo = canvas.toDataURL("image/jpeg", 0.75);
            saveState();
            renderHome();
            renderProfile();
            showToast("Profil fotoğrafı güncellendi.");
          }
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("editProfileBtn").addEventListener("click", () => {
      const user = getActiveUser();
      if (!user) return;
      editAvatar = user.avatar || AVATARS[0];
      renderAvatarChoices("editAvatarChoices", editAvatar, v => { editAvatar = v; });
      document.getElementById("epName").value = user.name || "";
      document.getElementById("epEmail").value = user.email || "";
      document.getElementById("epBio").value = user.bio || "";
      document.getElementById("editProfileModal").classList.remove("hidden");
    });

    document.getElementById("editProfileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const user = getActiveUser();
      if (!user) return;
      user.name = document.getElementById("epName").value.trim() || user.name;
      user.email = document.getElementById("epEmail").value.trim();
      user.bio = document.getElementById("epBio").value.trim();
      if (user.avatar !== editAvatar) {
        user.avatar = editAvatar;
        user.photo = "";
      }
      saveState();
      document.getElementById("editProfileModal").classList.add("hidden");
      renderAllTabs();
      showToast("Profil kaydedildi.");
    });

    document.getElementById("switchAccountBtn").addEventListener("click", () => showAuthScreen("login"));
    document.getElementById("logoutBtn").addEventListener("click", () => {
      openConfirm("Çıkış Yap", "Bu hesaptan çıkış yapmak istiyor musunuz?", () => {
        state.activeUserId = null;
        pinUnlocked = false;
        saveState();
        showAuthScreen("login");
      });
    });

    document.getElementById("toggleThemeBtn").addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      saveState();
      applyVisualSettings();
    });
    document.getElementById("accentPicker").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-accent]");
      if (!btn) return;
      state.settings.accent = btn.dataset.accent;
      saveState();
      applyVisualSettings();
    });
    document.getElementById("gridColsSelect").addEventListener("change", (e) => {
      state.settings.gridCols = Number(e.target.value) || 4;
      saveState();
      applyVisualSettings();
    });
    ["showLabelsToggle", "showCountBadgeToggle", "confirmLaunchToggle", "fallbackWebToggle", "limitAlertToggle"].forEach(id => {
      document.getElementById(id).addEventListener("change", (e) => {
        const map = {
          showLabelsToggle: "showLabels",
          showCountBadgeToggle: "showCountBadge",
          confirmLaunchToggle: "confirmLaunch",
          fallbackWebToggle: "fallbackWeb",
          limitAlertToggle: "limitAlert"
        };
        state.settings[map[id]] = e.target.checked;
        saveState();
        applyVisualSettings();
        renderHome();
      });
    });
    document.getElementById("goalMinutesInput").addEventListener("change", (e) => {
      state.settings.goalMinutes = Math.max(10, Math.min(600, Number(e.target.value) || 90));
      saveState();
      renderHome();
    });
    document.getElementById("goalLaunchesInput").addEventListener("change", (e) => {
      state.settings.goalLaunches = Math.max(3, Math.min(200, Number(e.target.value) || 20));
      saveState();
      renderHome();
    });

    document.getElementById("managePinBtn").addEventListener("click", () => {
      document.getElementById("newPinInput").value = "";
      document.getElementById("pinSetModal").classList.remove("hidden");
    });
    document.getElementById("pinSetForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = document.getElementById("newPinInput").value.trim();
      const user = getActiveUser();
      if (!user) return;
      if (val && !/^\d{4}$/.test(val)) { showToast("PIN tam 4 rakam olmalıdır."); return; }
      user.pinHash = val ? await hashPin(val) : "";
      pinUnlocked = true;
      saveState();
      renderSettings();
      renderProfile();
      document.getElementById("pinSetModal").classList.add("hidden");
      showToast(val ? "PIN kilidi aktif edildi." : "PIN kilidi kapatıldı.");
    });
    document.getElementById("removePinBtn").addEventListener("click", () => {
      const user = getActiveUser();
      if (!user) return;
      user.pinHash = "";
      saveState();
      renderSettings();
      renderProfile();
      document.getElementById("pinSetModal").classList.add("hidden");
      showToast("PIN kilidi kaldırıldı.");
    });

    document.getElementById("settingsUsageBtn").addEventListener("click", async () => {
      if (bridge && isNative) try { await bridge.openUsageAccessSettings(); } catch {}
    });
    document.getElementById("pickInstalledAppsBtn").addEventListener("click", openInstalledPicker);
    document.getElementById("pickerSearchInput").addEventListener("input", (e) => renderPickerList(e.target.value));
    document.getElementById("unhideAllBtn").addEventListener("click", () => {
      state.apps.forEach(a => { a.hidden = false; });
      saveState();
      renderHome();
      renderSettings();
      showToast("Tüm gizli uygulamalar geri getirildi.");
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sosyalhub_yedek_${todayStr()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JSON yedeği indirildi.");
    });
    document.getElementById("importJsonBtn").addEventListener("click", () => document.getElementById("importJsonInput").click());
    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.apps) || !Array.isArray(parsed.accounts)) {
            showToast("Geçersiz SosyalHub yedek dosyası.");
            return;
          }
          state = { ...emptyState(), ...parsed, settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) } };
          saveState();
          pinUnlocked = true;
          enterAppFlow();
          showToast("Yedek başarıyla geri yüklendi!");
        } catch {
          showToast("JSON okunamadı.");
        }
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    });
    document.getElementById("checkUpdateBtn").addEventListener("click", () => loadBuildInfoAndCheckUpdate(true));
    document.getElementById("resetStatsBtn").addEventListener("click", () => {
      openConfirm("İstatistikleri Sıfırla", "Uygulama içi tüm başlatma geçmişi silinecek. Emin misiniz?", () => {
        state.logs = [];
        saveState();
        renderHome();
        renderStats();
        renderProfile();
        showToast("İstatistikler sıfırlandı.");
      });
    });

    document.getElementById("confirmCancelBtn").addEventListener("click", () => {
      document.getElementById("confirmModal").classList.add("hidden");
      confirmCallback = null;
    });
    document.getElementById("confirmOkBtn").addEventListener("click", () => {
      document.getElementById("confirmModal").classList.add("hidden");
      const fn = confirmCallback;
      confirmCallback = null;
      if (fn) fn();
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isNative) {
        refreshNativeUsage(statsRangeDays);
      }
    });
  }

  loadState();
  bindEvents();
  initBridge();
  loadBuildInfoAndCheckUpdate(false);
  enterAppFlow();
})();

// SH_V2_HOOKS: Silinebilir klasorler (kalici silme), siralanabilir kategori sekmeleri, Odak Modu ve Kota
(() => {
  const storeKey = "sosyalhub_v1_data";
  let activeFolder = "all";
  let reorderMode = false;
  let catReorderMode = false;
  let pendingApp = null;
  let mpTimer = null;

  function readStore() {
    try { return JSON.parse(localStorage.getItem(storeKey) || "{}"); } catch { return {}; }
  }
  function writeStore(st) {
    try { localStorage.setItem(storeKey, JSON.stringify(st)); } catch {}
  }
  function todayKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  }
  function defaultCats() {
    return [
      { id: "all", label: "Tümü" },
      { id: "fav", label: "⭐ Favoriler" },
      { id: "mesaj", label: "Mesajlaşma" },
      { id: "video", label: "Video" },
      { id: "sosyal", label: "Sosyal Ağ" },
      { id: "topluluk", label: "Müzik / Topluluk" }
    ];
  }

  function ensureDefaults(st) {
    st.settings = Object.assign({ mindfulPause: true, mindfulSeconds: 4, limitAlert: true, goalLaunches: 20 }, st.settings || {});
    if (!Array.isArray(st.deletedFolders)) st.deletedFolders = [];
    const deletedSet = new Set(st.deletedFolders);
    if (!Array.isArray(st.folders)) {
      st.folders = ["Genel", "ş", "Eğlence"].filter(f => !deletedSet.has(f));
    } else {
      st.folders = st.folders.filter(f => !deletedSet.has(f));
    }
    if (!Array.isArray(st.categoryOrder) || !st.categoryOrder.length) {
      st.categoryOrder = defaultCats().map(c => c.id);
    }
    if (!Array.isArray(st.focusPackages)) {
      st.focusPackages = ["com.instagram.android", "com.zhiliaoapp.musically", "com.twitter.android"];
    }
    if (typeof st.focusEndTs !== "number") st.focusEndTs = 0;
    return st;
  }

  function renderCategoryBar(st) {
    const bar = document.getElementById("homeCategoryBar");
    if (!bar) return;
    const baseMap = new Map(defaultCats().map(c => [c.id, c]));
    const order = [...new Set([...(st.categoryOrder || []), ...baseMap.keys()])];
    const activeCat = bar.querySelector(".chip.active")?.dataset?.cat || "all";

    bar.innerHTML = order.map(id => {
      const c = baseMap.get(id);
      if (!c) return "";
      const isAct = activeCat === id ? "active" : "";
      if (!catReorderMode) {
        return `<button type="button" class="chip ${isAct}" data-cat="${c.id}">${c.label}</button>`;
      }
      return `<span class="chip ${isAct}" style="display:inline-flex;align-items:center;gap:4px;">` +
        `<button type="button" data-cat-move="-1" data-cat-id="${c.id}" style="border:none;background:none;color:inherit;cursor:pointer;padding:0 2px;">◀</button>` +
        `<span data-cat="${c.id}">${c.label}</span>` +
        `<button type="button" data-cat-move="1" data-cat-id="${c.id}" style="border:none;background:none;color:inherit;cursor:pointer;padding:0 2px;">▶</button>` +
        `</span>`;
    }).join("");
  }

  function renderFolderManagerBox(st) {
    const box = document.getElementById("folderListBox");
    if (!box) return;
    const folders = st.folders || [];
    if (!folders.length) {
      box.innerHTML = `<div class="muted-small" style="text-align:center;padding:8px;">Aktif klasör yok. Yukarıdan yeni klasör ekleyebilirsin.</div>`;
      return;
    }
    box.innerHTML = folders.map(f =>
      `<div class="list-btn"><span>📁 ${f}</span><button type="button" class="link-btn danger-text" data-del-f="${f}">Sil</button></div>`
    ).join("");
    box.querySelectorAll("[data-del-f]").forEach(b => {
      b.addEventListener("click", () => {
        const fname = b.dataset.delF;
        const s2 = ensureDefaults(readStore());
        if (!s2.deletedFolders.includes(fname)) s2.deletedFolders.push(fname);
        s2.folders = s2.folders.filter(x => x !== fname);
        const fallback = s2.folders[0] || "";
        (s2.apps || []).forEach(a => { if (a.folder === fname) a.folder = fallback; });
        if (activeFolder === fname) activeFolder = "all";
        writeStore(s2);
        renderFolderManagerBox(s2);
        renderFoldersAndFocus();
      });
    });
  }

  function renderFoldersAndFocus() {
    const st = ensureDefaults(readStore());
    renderCategoryBar(st);

    const fBar = document.getElementById("folderChipBar");
    if (fBar) {
      const chips = [
        `<button type="button" class="chip ${activeFolder === "all" ? "active" : ""}" data-sh-folder="all">Tüm Klasörler</button>`,
        ...st.folders.map(f => `<button type="button" class="chip ${activeFolder === f ? "active" : ""}" data-sh-folder="${f}">${f}</button>`)
      ];
      fBar.innerHTML = chips.join("");
    }

    const sortWrap = document.querySelector(".sort-actions");
    if (sortWrap && !document.getElementById("toggleCatReorderBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "toggleCatReorderBtn";
      btn.className = "mini-pill-btn";
      btn.textContent = "⇄ Sekme Sırala";
      sortWrap.prepend(btn);
    }
    document.getElementById("toggleCatReorderBtn")?.classList.toggle("active", catReorderMode);

    const now = Date.now();
    const isAct = st.focusEndTs > now;
    const bar = document.getElementById("focusBar");
    const lbl = document.getElementById("focusStatusLabel");
    const sub = document.getElementById("focusSubLabel");
    const btn = document.getElementById("openFocusModalBtn");
    if (bar && lbl && sub && btn) {
      if (isAct) {
        const rem = Math.max(0, Math.ceil((st.focusEndTs - now) / 1000));
        bar.classList.add("active");
        lbl.textContent = `Odak Modu Aktif (${String(Math.floor(rem/60)).padStart(2,"0")}:${String(rem%60).padStart(2,"0")})`;
        sub.textContent = `${st.focusPackages.length} uygulama kilitli`;
        btn.textContent = "Yönet";
      } else {
        bar.classList.remove("active");
        lbl.textContent = "Odak Modu Kapalı";
        sub.textContent = "Seçili uygulamaları geçici kilitle";
        btn.textContent = "Odak Başlat";
      }
    }

    const logs = Array.isArray(st.logs) ? st.logs : [];
    const cur7 = logs.filter(l => l.ts >= now - 7*86400000).length;
    const prev7 = logs.filter(l => l.ts >= now - 14*86400000 && l.ts < now - 7*86400000).length;
    const pct = prev7 > 0 ? Math.round(((cur7 - prev7) / prev7) * 100) : (cur7 > 0 ? 100 : 0);
    const bEl = document.getElementById("compareDeltaBadge");
    const cEl = document.getElementById("weeklyCompareBody");
    if (bEl) bEl.textContent = (pct > 0 ? `+${pct}%` : `${pct}%`);
    if (cEl) cEl.innerHTML = `<div class="compare-box"><strong>${cur7}</strong><small>Bu Hafta</small></div><div class="compare-box"><strong>${prev7}</strong><small>Geçen Hafta</small></div><div class="compare-box"><strong>${pct <= 0 ? "Azaldı" : "Arttı"}</strong><small>Trend</small></div>`;

    const grid = document.getElementById("appGrid");
    if (!grid) return;
    const tk = todayKey();
    const apps = Array.isArray(st.apps) ? st.apps : [];
    const appMap = new Map(apps.map(a => [a.id, a]));
    const lockedSet = new Set(isAct ? st.focusPackages : []);

    grid.querySelectorAll(".app-tile").forEach(tile => {
      const app = appMap.get(tile.dataset.appId);
      if (!app) return;
      const folderOk = activeFolder === "all" || (app.folder || "") === activeFolder;
      tile.style.display = folderOk ? "" : "none";
      const isLocked = Boolean(app.packageName && lockedSet.has(app.packageName));
      tile.classList.toggle("locked", isLocked);
      tile.setAttribute("draggable", reorderMode ? "true" : "false");
      const cnt = logs.filter(l => l.date === tk && l.appId === app.id).length;
      const quota = Number(app.quota || 0);
      const badge = tile.querySelector(".tile-badge");
      if (badge && quota > 0 && cnt >= quota) badge.style.background = "var(--danger)";
      let ctrl = tile.querySelector(".reorder-controls");
      const menuBtn = tile.querySelector(".tile-menu-btn");
      if (reorderMode) {
        if (menuBtn) menuBtn.style.display = "none";
        if (!ctrl) {
          ctrl = document.createElement("div");
          ctrl.className = "reorder-controls";
          ctrl.innerHTML = `<button type="button" data-sh-dir="-1" data-sh-id="${app.id}">◀</button><button type="button" data-sh-dir="1" data-sh-id="${app.id}">▶</button>`;
          tile.appendChild(ctrl);
        }
      } else {
        if (ctrl) ctrl.remove();
        if (menuBtn) menuBtn.style.display = "";
      }
    });
  }

  document.addEventListener("click", (e) => {
    const catMoveBtn = e.target.closest("[data-cat-move]");
    if (catMoveBtn) {
      e.stopPropagation();
      const st = ensureDefaults(readStore());
      const ord = st.categoryOrder;
      const i = ord.indexOf(catMoveBtn.dataset.catId);
      const j = i + Number(catMoveBtn.dataset.catMove || 0);
      if (i >= 0 && j >= 0 && j < ord.length) {
        const tmp = ord[i]; ord[i] = ord[j]; ord[j] = tmp;
        writeStore(st);
        renderCategoryBar(st);
      }
      return;
    }

    if (e.target.closest("#toggleCatReorderBtn")) {
      catReorderMode = !catReorderMode;
      renderFoldersAndFocus();
      return;
    }

    const fChip = e.target.closest("[data-sh-folder]");
    if (fChip) { activeFolder = fChip.dataset.shFolder; renderFoldersAndFocus(); return; }

    const dirBtn = e.target.closest("[data-sh-dir]");
    if (dirBtn) {
      e.stopPropagation();
      const st = ensureDefaults(readStore());
      const i = st.apps.findIndex(a => a.id === dirBtn.dataset.shId);
      const j = i + Number(dirBtn.dataset.shDir || 0);
      if (i >= 0 && j >= 0 && j < st.apps.length) {
        const tmp = st.apps[i]; st.apps[i] = st.apps[j]; st.apps[j] = tmp;
        writeStore(st); renderFoldersAndFocus();
      }
      return;
    }

    if (e.target.closest("#toggleReorderBtn")) {
      reorderMode = !reorderMode;
      e.target.closest("#toggleReorderBtn").classList.toggle("active", reorderMode);
      renderFoldersAndFocus();
      return;
    }

    if (e.target.closest("#manageFoldersBtn")) {
      const st = ensureDefaults(readStore());
      renderFolderManagerBox(st);
      document.getElementById("folderModal").classList.remove("hidden");
      return;
    }

    if (e.target.closest("#openFocusModalBtn")) {
      const st = ensureDefaults(readStore());
      const isAct = st.focusEndTs > Date.now();
      document.getElementById("focusActiveBox").classList.toggle("hidden", !isAct);
      document.getElementById("focusSetupBox").classList.toggle("hidden", isAct);
      const set = new Set(st.focusPackages);
      document.getElementById("focusAppChecklist").innerHTML = (st.apps || []).filter(a => !a.hidden && a.packageName)
        .map(a => `<label class="check-pill"><input type="checkbox" value="${a.packageName}" ${set.has(a.packageName) ? "checked" : ""} /><span>${a.name}</span></label>`).join("");
      document.getElementById("focusModal").classList.remove("hidden");
      return;
    }

    if (e.target.closest("#startFocusBtn")) {
      const st = ensureDefaults(readStore());
      const mins = Number(document.getElementById("focusDurationSelect").value) || 25;
      st.focusPackages = Array.from(document.querySelectorAll("#focusAppChecklist input:checked")).map(i => i.value);
      st.focusEndTs = Date.now() + mins * 60000;
      writeStore(st); document.getElementById("focusModal").classList.add("hidden"); renderFoldersAndFocus();
      return;
    }

    if (e.target.closest("#stopFocusBtn")) {
      const st = ensureDefaults(readStore());
      st.focusEndTs = 0; writeStore(st); document.getElementById("focusModal").classList.add("hidden"); renderFoldersAndFocus();
      return;
    }

    if (e.target.closest("#aaQuotaBtn") || e.target.closest("#aaFolderBtn")) {
      const title = document.getElementById("aaTitle").textContent;
      const st = ensureDefaults(readStore());
      const app = (st.apps || []).find(a => a.name === title);
      if (!app) return;
      document.getElementById("appActionModal").classList.add("hidden");
      document.getElementById("quotaModalTitle").textContent = `${app.name} — Kota & Klasör`;
      document.getElementById("quotaLimitInput").value = String(Number(app.quota || 0));
      const opts = [`<option value="">Klasörsüz</option>`, ...st.folders.map(f => `<option value="${f}" ${(app.folder||"")===f?"selected":""}>${f}</option>`)];
      document.getElementById("quotaFolderSelect").innerHTML = opts.join("");
      document.getElementById("quotaForm").dataset.appId = app.id;
      document.getElementById("quotaModal").classList.remove("hidden");
      return;
    }

    const tile = e.target.closest(".app-tile");
    if (tile && !reorderMode && !e.target.closest(".tile-menu-btn")) {
      const st = ensureDefaults(readStore());
      const app = (st.apps || []).find(a => a.id === tile.dataset.appId);
      if (!app) return;
      if (app.packageName && st.focusEndTs > Date.now() && st.focusPackages.includes(app.packageName)) {
        e.stopImmediatePropagation();
        alert(`🔒 ${app.name} şu an Odak Modu ile kilitli.`);
        return;
      }
      if (st.settings.mindfulPause && !tile.dataset.mpBypass) {
        e.stopImmediatePropagation();
        pendingApp = app;
        const cnt = (st.logs || []).filter(l => l.date === todayKey() && l.appId === app.id).length;
        const q = Number(app.quota || 0);
        document.getElementById("mpTitle").textContent = `${app.name} — Nefes Molası`;
        document.getElementById("mpContext").textContent = cnt > 0 ? `Bugün ${cnt} kez açtın. Gerçekten açmak istiyor musun?` : "Kısa bir mola: Devam etmek istiyor musun?";
        const qw = document.getElementById("mpQuotaWarn");
        if (q > 0) { qw.textContent = cnt >= q ? `⚠ Kota aşıldı (${cnt}/${q})` : `Kota: ${cnt}/${q}`; qw.classList.remove("hidden"); } else qw.classList.add("hidden");
        let left = Math.max(3, Math.min(10, Number(st.settings.mindfulSeconds || 4)));
        const cd = document.getElementById("mpCountdown");
        const pb = document.getElementById("mpProceedBtn");
        cd.textContent = String(left); pb.disabled = true;
        document.getElementById("mindfulModal").classList.remove("hidden");
        clearInterval(mpTimer);
        mpTimer = setInterval(() => { left--; if (left <= 0) { clearInterval(mpTimer); cd.textContent = "✓"; pb.disabled = false; } else cd.textContent = String(left); }, 1000);
      }
    }
  }, true);

  document.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "addFolderForm") {
      e.preventDefault();
      const inp = document.getElementById("newFolderInput");
      const name = inp.value.trim();
      if (!name) return;
      const st = ensureDefaults(readStore());
      st.deletedFolders = st.deletedFolders.filter(x => x !== name);
      if (!st.folders.includes(name)) { st.folders.push(name); writeStore(st); }
      inp.value = "";
      renderFolderManagerBox(st);
      renderFoldersAndFocus();
    }
    if (e.target && e.target.id === "quotaForm") {
      e.preventDefault();
      const id = e.target.dataset.appId;
      const st = ensureDefaults(readStore());
      const app = (st.apps || []).find(a => a.id === id);
      if (app) {
        app.quota = Math.max(0, Number(document.getElementById("quotaLimitInput").value) || 0);
        app.folder = document.getElementById("quotaFolderSelect").value || "";
        writeStore(st); renderFoldersAndFocus();
      }
      document.getElementById("quotaModal").classList.add("hidden");
    }
  });

  document.getElementById("mpCancelBtn")?.addEventListener("click", () => {
    clearInterval(mpTimer); pendingApp = null; document.getElementById("mindfulModal").classList.add("hidden");
  });
  document.getElementById("mpProceedBtn")?.addEventListener("click", () => {
    const app = pendingApp; pendingApp = null;
    document.getElementById("mindfulModal").classList.add("hidden");
    if (!app) return;
    const tile = document.querySelector(`.app-tile[data-app-id="${app.id}"]`);
    if (tile) { tile.dataset.mpBypass = "1"; tile.click(); delete tile.dataset.mpBypass; }
  });
  document.getElementById("mindfulPauseToggle")?.addEventListener("change", (e) => {
    const st = ensureDefaults(readStore()); st.settings.mindfulPause = e.target.checked; writeStore(st);
  });
  document.getElementById("mindfulSecondsInput")?.addEventListener("change", (e) => {
    const st = ensureDefaults(readStore()); st.settings.mindfulSeconds = Math.max(3, Math.min(10, Number(e.target.value) || 4)); writeStore(st);
  });

  setInterval(renderFoldersAndFocus, 1000);
  setTimeout(renderFoldersAndFocus, 250);
})();