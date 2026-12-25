# SosyalHub

> **Sosyal Medya Başlatıcı, Kullanıcı Profili, Ayarlar ve İstatistik Uygulaması (Web + Android APK)**

**SosyalHub**, telefonundaki sosyal medya uygulamalarını tek bir ikon ızgarasında toplar; yerel kullanıcı hesabı/profili, PIN kilidi, özelleştirilebilir görünüm ayarları ve günlük/haftalık kullanım istatistikleri sunar.

* **Paket Kimliği:** `com.sosyalhub.app`
* **Altyapı:** HTML/CSS/JS + Capacitor 6 + Native Android Köprüsü (`SocialBridgePlugin.java`)
* **Otomasyon:** GitHub Pages (Web) & GitHub Actions (`sosyalhub.apk` Release)

## Özellikler

* **Ana Ekran (İkon Izgarası):** Instagram, WhatsApp, YouTube, TikTok, X, Facebook, Telegram, Messenger, Snapchat, LinkedIn, Pinterest, Reddit, Threads, Discord, Twitch, Spotify, Signal, Bluesky ve özel uygulamalar tek ekranda şık ikonlarla yer alır.
* **Gerçek Uygulama Erişimi (Android):** Native köprü (`SocialBridgePlugin.java`) ile yüklü sosyal medya uygulamalarını gerçek adları ve ikonlarıyla tarar; dokununca doğrudan yerel uygulamayı açar (yüklü değilse web bağlantısına veya mağazaya yönlendirir).
* **Kullanıcı Hesabı & Profili:** Yerel çoklu hesap desteği (kayıt ol, giriş yap, hesap değiştir, çıkış yap), avatar veya galeriden fotoğraf yükleme, `@kullanıcıadı`, biyografi, günlük hedef ve dinamik rozetler.
* **İstatistikler:**
  * Android'de **Kullanım Erişimi (`UsageStatsManager`)** izni verilirse gerçek ön plan süresi ve açılış sayıları çekilir.
  * İzin verilmediğinde veya web'de uygulama içi başlatma sayacı otomatik olarak çalışır.
  * Bugün / 7 Gün / 30 Gün özetleri, haftalık sütun grafiği ve uygulama bazlı sıralama.
* **Ayarlar:** Koyu/Açık tema, 4 vurgu rengi, 3/4/5 sütunlu ikon ızgarası, açılış onayı, günlük limit uyarısı, 4 haneli PIN kilidi, JSON yedekleme/geri yükleme ve uygulama içi güncelleme kontrolü.

## Kurulum ve Yayınlama

1. **GitHub'a Yükle:** Bu klasörü GitHub Desktop ile yeni bir depoya (`sosyalhub`) gönderin.
2. **Web Yayını (GitHub Pages):** Depoda **Settings → Pages → Source: GitHub Actions** seçin. `deploy-web.yml` çalıştığında uygulama web'de yayına girer.
3. **Android APK:** `build-apk.yml` çalıştığında **Releases → SosyalHub (Guncel APK)** altından `sosyalhub.apk` dosyasını indirip telefonunuza kurun.

## Notlar

* `QUERY_ALL_PACKAGES` izni kişisel APK kurulumunda tüm yüklü uygulamaları taramayı sağlar. Google Play Store'a yükleme planlanırsa politika kısıtları nedeniyle yalnızca `<queries>` listesiyle sınırlandırılması önerilir.
* Kullanıcı hesapları, profil fotoğrafı ve PIN verileri yalnızca cihazda (`localStorage`) tutulur; PIN kilidi hafif bir arayüz korumasıdır, sunucu tabanlı şifreleme değildir.