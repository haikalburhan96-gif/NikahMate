<p align="center">
  <img src="branding/NikahMate_icon_512.png" width="112" alt="NikahMate logo">
</p>

<h1 align="center">NikahMate</h1>

<p align="center">
  <b>Rancang hari bahagia, tanpa pening kepala.</b><br>
  A free wedding planner for brides and grooms in Malaysia.<br>
  <b>Android sahaja · Android only</b>
</p>

<p align="center">
  <a href="../../releases/latest"><img alt="Download the latest APK" src="https://img.shields.io/badge/Download-APK-2f5a46?style=for-the-badge&logo=android&logoColor=white"></a>
  <img alt="Free, no ads" src="https://img.shields.io/badge/Free-No%20ads-c9a668?style=for-the-badge">
  <img alt="No permissions" src="https://img.shields.io/badge/Permissions-None-7a3f52?style=for-the-badge">
  <img alt="Android only" src="https://img.shields.io/badge/Android%206.0%2B-only-3ddc84?style=for-the-badge&logo=android&logoColor=white">
</p>

<p align="center">
  <img src="docs/banner.jpg" width="720" alt="NikahMate">
</p>

---

## Apa itu NikahMate?

NikahMate ialah aplikasi **Android** **percuma** untuk bakal pengantin merancang majlis: bajet, persiapan, e-Kad dan kiraan detik, semua dalam satu tempat. Tiada iklan, tiada akaun, dan semua data kekal dalam telefon anda.

*NikahMate is a **free** Android app that helps couples in Malaysia plan their wedding: budget, preparation checklist, digital e-Kad and countdown, all in one place. No ads, no account, and your data stays on your phone.*

## Ciri-ciri · Features

| | |
|---|---|
| 💰 **Bajet** | Planned budget vs actual spending, with a warning when a category goes over |
| ✅ **Persiapan** | 105 preparation tasks in 9 Malaysian wedding categories, plus your own |
| 💌 **e-Kad digital** | 10 templates, 9 colours, 5 styles; share as an image to WhatsApp with Google Maps & Waze links |
| ⏳ **Kiraan detik** | Live countdown, 7 shareable designs and daily love notes for the bride and groom |
| 💞 **Pautan pasangan** | Bride and groom each use their own phone and share updates via WhatsApp, Telegram or Nearby Share |
| 📝 **Log perubahan** | See who changed what, and when, on either phone |
| 🗓️ **Perancang hari majlis** | Event-day timeline with tasks for each family |
| 🌙 **BM / English, light / dark** | Switch language and theme any time |

## Screenshots

<p align="center">
  <img src="docs/screenshots/home.jpg" width="200" alt="Home">
  <img src="docs/screenshots/budget.jpg" width="200" alt="Budget">
  <img src="docs/screenshots/finance.jpg" width="200" alt="Finance">
</p>
<p align="center">
  <img src="docs/screenshots/ekad.jpg" width="200" alt="e-Kad">
  <img src="docs/screenshots/couple-link.jpg" width="200" alt="Couple link">
  <img src="docs/screenshots/toolkit.jpg" width="200" alt="Toolkit">
</p>

## Muat turun & pasang · Download & install

1. Open the **[latest release](../../releases/latest)** on your Android phone.
2. Under **Assets**, tap **`NikahMate-v….apk`** to download it.
3. Open the file. If Android asks, allow **Install unknown apps** for your browser.
4. Tap **Install**. Future versions install over the old one and keep your data.

> 📱 **Android sahaja.** NikahMate belum ada untuk iPhone/iPad. Fail APK tidak boleh dipasang pada iPhone.
>
> **Android only.** NikahMate isn't available for iPhone or iPad yet, and the APK can't be installed on an iPhone. Requires Android 6.0 or newer.

## Keselamatan · Safety

- NikahMate asks for **no permissions at all**: no SMS, contacts, location, camera or internet access.
- All your data is stored **only on your phone**. Nothing is sent to any server.
- Every release is signed with the same key and comes with a `SHA256SUMS.txt` file so you can check the download.

> ⚠️ **Only download NikahMate from this page.** In Malaysia, scammers send fake wedding invitations as APK files over WhatsApp. If someone you don't know sends you a "NikahMate" APK, don't install it.

## Privasi · Privacy

Your budget, checklist, e-Kad and plans are saved on your device. They're shared with your partner only when you send an update file yourself. Uninstalling the app or clearing its storage deletes this data, so export a CSV report from the app first if you want a copy.

## Sokong NikahMate · Support

NikahMate is free and will stay free. If it has helped you, you can send a small gift through the app (**Settings › Donate via GXBank**) or directly:

**GXBank · 8888 0150 3165 1**

Sharing NikahMate with friends who are getting married helps just as much. Terima kasih 🤍

## Untuk pembangun · For developers

- **Build:** open this folder in Android Studio (JDK 17, Android SDK 35), or let GitHub Actions build it. Every push to `main` makes a test APK under the workflow's Artifacts.
- **Release:** see [docs/RELEASING.md](docs/RELEASING.md). Pushing a tag such as `v1.0.2` publishes a signed APK here.
- **What changed:** see [CHANGELOG.md](CHANGELOG.md).
- The app is a single offline WebView page (`app/src/main/assets/index.html`) with a small Kotlin wrapper for sharing and file access.
- Fonts: Great Vibes and Cormorant Garamond, under the SIL Open Font License (see `app/src/main/assets/fonts/`).

---

<p align="center"><sub>Made with love for Nayla Elena ♡</sub></p>
