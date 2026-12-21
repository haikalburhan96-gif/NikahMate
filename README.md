# NikahMate

## Version 1.0.28
- Fix: tick boxes inside `.field` (e-Kad form) stretched to full width and sat above their labels; `.field label.done-label` is now a flex row with a 20px checkbox.

## Version 1.0.27
- The e-Kad page has a two-option switch at the top (#ekMode): Animated e-Kad (studio) or Picture card (#ekPicSec, moved up from the bottom and no longer collapsible). The choice is kept in localStorage `nmEkMode`. Back was checked on every screen (menu pages, toolkit tools, e-Kad gallery, previews, picture card full view, drawer).
- Fix: the Android app closed after previewing e-Kad designs. MainActivity now handles `onRenderProcessGone` by rebuilding the WebView and loading `index.html?recover=1`, which reopens the last toolkit screen (`nmLastTool`). The page under the full-screen preview is hidden and off-screen gallery cards use `content-visibility:auto` to use less memory.

## Version 1.0.26
- New e-Kad design "Kampung Senja" from kal's painted template (14 designs in the gallery, shown first): a watercolour kampung at sunset under a carved gold arch, with all wording as live text. The sun and house lamps glow, petals drift down and light motes float up. Padi green, Teak brown and Sunset rose text colours. The painting is `ekad/templates/kampung-senja/scene.jpg`.

## Version 1.0.25
- New e-Kad design "Classic Arch" (13 designs in the gallery), with Botanical cream, Royal songket and Kampung sand colour styles.

## Version 1.0.24
- Animated digital e-Kad studio: a gallery of 12 designs (each with its own illustrations, fonts and opening animation), search and category filters, full-screen preview, style controls (colours, fonts, decorations, music, couple photo), and one shareable invitation link (`kad/`) with RSVP, Maps, WhatsApp, countdown and music.
- Templates live in `app/src/main/assets/ekad/templates/<id>/` (template.js + template.css), run by `ekad/engine.js`. To add one, add a folder and its id to `TEMPLATE_IDS`.
- The old picture e-Kad is kept under "Picture card".

## Version 1.0.23
- The Nikah guide is now one numbered, interactive path of 19 steps that follows the SPPIM process (together, groom, bride, then the akad), with a who-does-it label on each step, a progress line that fills as you tick steps, and a slide-up details card.
- Fixed: the Hantaran trays list had lost its styling in 1.0.20.
- Wedding checklist removed from Toolkit (it is on the main page).
- The e-Kad Design section is collapsed by default.

## Version 1.0.20
- The Nikah guide is redesigned to be easier to follow: a "Your next step" card, 4 stages, real dates on each step from the akad date, steps open in place, and a list of terms explained.
- The wedding countdown card has more space inside and around it.

## Version 1.0.19
- The app icon and NikahMate logo are now blush pink to match the theme.

## Version 1.0.18
- New blush pink colour theme across the whole app, in light and dark mode. e-Kad and countdown card designs keep their own colours.

## Version 1.0.17
- First launch: a welcome popup asks for the wedding date (with an English / Bahasa Melayu switch), then a short app tour highlights the countdown, the checklist, the ☰ menu and each section. Both can be skipped. People who already set a date don't see it. Settings > About has "Show app tour again", and Reset all data shows the welcome again.

## Version 1.0.16
- New "Share NikahMate" button at the bottom of the side panel (☰). It opens the phone's share sheet (WhatsApp, Telegram and others) with a short message and the web app link. Where sharing isn't available, the message is copied instead.

## Version 1.0.15
- Web app (iPhone and Android browsers): back no longer leaves the app after one step. The app now adds one history entry for each back step while you tap, because browsers skip entries added without a tap.
- Releases: a tag starting with a capital V (for example V1.0.15) now also builds the signed APK.

## Version 1.0.14
- Back now goes one screen at a time, in the order you opened them, on iPhone (swipe back) and Android (back button or gesture). Pop-ups and the side panel close first. Going to Preparation from the menu starts a fresh trail.
- Android: on the Preparation (home) screen, the first back shows "Press back again to exit", and a second back within 2 seconds closes the app. The app no longer closes if something goes wrong while handling back.

## Version 1.0.13
- Removed swipe-to-open for the side panel, because it still clashed with the phone's swipe-back gesture on iPhone and Android. Open the panel with the ☰ button at the top left. Tap outside the panel or press back to close it. Swipe-back now always goes back.

## Version 1.0.12
- Fixed: swiping to open the side panel clashed with Android's swipe-back gesture. The left edge strip now belongs only to Android's back gesture. To open the panel, start the swipe a little further in. If both still register at once, only the panel opens and the app does not go back.

## Version 1.0.11
- Swipe right to open the side panel, and swipe left to close it. Start the swipe in the left part of the screen, not at the very edge, because Android uses the edge for its own back gesture. Swipes on rows that swipe to delete and on sideways-scrolling strips still work as before.
- Settings › About no longer shows "Malaysia-first wedding planning app".

## Version 1.0.10
- The bottom menu is now a side panel. Tap the ☰ button at the top left to open it. The bar at the top shows the section you are in. The Android back button closes the panel first.
- Hantaran trays can now have a photo each. Tap a tray, then "Add a photo of the tray" to pick one from the gallery. Tap the photo in the list to see it full size. Photos are shrunk to 900 px so they take little space.
- Photos stay on the phone they were added on. They are not sent through Couple link and are not in backups. "Reset all data" deletes them too.
- Android: the app now opens the gallery for photo fields. This uses the system picker and needs no new permission.

## Version 1.0.9
- New in Toolkit: **Hantaran trays** (Dulang hantaran). Plan the trays from the groom's side and the bride's side (balasan) on two tabs. Each tray has its item, cost, who decorates it and notes, and a progress tag you tap to move from Planned to Bought to Decorated. Each side shows its total cost and how many trays are ready.
- "Use suggested trays" fills in 7 trays for the groom's side and 9 for the bride's side, which you can then edit. A tip checks the custom of odd numbers with the bride's side returning two more.
- Trays marked Bought or Decorated count as actual spending on the budget item "Dulang hantaran" (Budget › Cincin dan hantaran), for both sides together. Planned trays do not count until they are bought. Expenses you record on that item yourself are kept and added on top.
- "Share tray list" sends both lists (without prices) to family or the gubahan maker on WhatsApp.
- Trays sync between both phones with Couple link and appear in the Change log. Partners on 1.0.8 or older ignore tray changes until they update.

## Version 1.0.7
- The countdown card now shows only the countdown numbers. The design picture picker opens in a small popup when you tap "Share as image".
- Bottom menu order is now Home, Finance, Budget, Toolkit, Reports, Settings.
- The keyboard no longer covers the field you are typing in (for example in Quick update). After you pick an item in Quick update, the list hides and the input fields move to the top; tap "‹ Change item" to pick another.
- Settings › About now shows the creator: Alif Haikal Burhan (a.hklbhn).
- New iPhone version: the same app now also runs as a free web app that iPhone users add to their Home Screen (see "iPhone version" below).

## iPhone version (free, no Apple subscription)
Apple only lets you put an app on the App Store or share an installable iPhone app with the 99 USD/year Apple Developer Program. NikahMate avoids this by also running as a web app that iPhone users install from Safari. It opens full screen with its own icon, works offline, and keeps its data on the phone, like the Android app.

**One-time setup on GitHub**
1. Push this source to `main`.
2. In the repository, open Settings › Pages and set **Source** to **GitHub Actions**.
3. Open the Actions tab and run **Publish NikahMate web app (iPhone)** once (or push any change in `app/src/main/assets`).
4. The app is then live at `https://haikalburhan96-gif.github.io/NikahMate/`.

After that, each push that changes `app/src/main/assets` updates the iPhone version within a few minutes. Raise `CACHE` in `app/src/main/assets/sw.js` with each release so phones fetch the new version.

**How iPhone users install it**
Open the link in **Safari**, tap **Share**, then **Add to Home Screen**. The app shows a reminder about this the first time it opens in Safari.

Notes: data stays on each phone (separate from Android), so a couple with one Android and one iPhone stays in step with Couple link update files, as before. Remind users to export a backup before deleting the Home Screen icon, because that removes its data.

## Version 1.0.5
- The Donate button now reads "Donate via GXBank" ("Derma melalui GXBank"), with the account number shown underneath in small text. Tapping still copies the number. On Android 13 and newer only the system "Copied" message appears, so two messages no longer overlap.

## Version 1.0.0 – first public release
- First public release of NikahMate. The APK is named `NikahMate-v1.0.0.apk`, and Settings › About shows "NikahMate 1.0.0".
- The public version number starts again at 1.0.0. The 1.x–2.x notes below are development history before release.
- The internal versionCode carries on at 19, so it still installs as an update over the test builds already on your phones.

## Publishing on GitHub Releases
Release builds are signed with your own permanent key. Keep the same key forever: Android only installs an update if it is signed with the same key, so losing it means users must uninstall (and lose their data) to get new versions.

**One-time setup**
1. Create the key (Android Studio includes `keytool`). Run this and choose a strong password:
   `keytool -genkeypair -v -keystore nikahmate-release.jks -alias nikahmate -keyalg RSA -keysize 4096 -validity 10000`
2. Back up `nikahmate-release.jks` and its password somewhere safe (for example a password manager and a USB drive). Never put it in the repository.
3. Turn the key into text:
   - Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("nikahmate-release.jks")) | Set-Clipboard`
   - macOS: `base64 -i nikahmate-release.jks | pbcopy`
   - Linux: `base64 -w0 nikahmate-release.jks`
4. In the GitHub repository, open Settings › Secrets and variables › Actions and add 4 repository secrets:
   `NM_KEYSTORE_BASE64` (the text from step 3), `NM_KEYSTORE_PASSWORD`, `NM_KEY_ALIAS` (`nikahmate`), `NM_KEY_PASSWORD` (same as the keystore password unless you chose a different one).
5. Make the repository **public**, so anyone can download releases without a GitHub account.

**Each release**
1. Raise `versionCode` by 1 and set `versionName` (for example `1.0.1`) in `app/build.gradle.kts`, and update `RELEASE_NOTES.md`.
2. Commit and push, then push a tag that matches the version: `git tag v1.0.1` then `git push origin v1.0.1`.
3. GitHub Actions builds `NikahMate-v1.0.1.apk`, checks its signature, and publishes it with `SHA256SUMS.txt` on the Releases page. The download link for your posts is `https://github.com/<your-username>/<repo>/releases/latest`.

Normal pushes to `main` still build a test APK (`NikahMate-v…-debug.apk`) under the workflow run's Artifacts. That one is for your own testing only, so don't share it.

## What's new in v1.5.2
- Fixed Android 15 edge-to-edge layout so the app header clears the status bar and notification icons.
- Applied safe-area insets for status bar, navigation bar and display cutouts.
- Preserved the existing WebView app, offline storage and preferences.

## Previous release notes (v1.5.0)

A Malaysia-first wedding planner for Android, free for every bride and groom.

## What's new in v1.5.0
- Dashboard dynamically shows Budget Remaining or Budget Exceeded and lists categories whose actual spending is above their planned allocation.
- Budget usage progress is measured against the total funds entered and turns red only when actual spending exceeds those funds.
- Renamed Budget navigation and management labels to Planned Budget.
- All categories start collapsed; expanded/collapsed choices are saved locally.
- Added a wedding-preparation tree view with per-item completion checkboxes and category/overall completion progress.
- Preserved existing local data and added default completion states for existing items.

## Previous release notes (v1.4.0)
- Reorganised the single long screen into five sections: Dashboard, Budget, Explore, Reports and Settings.
- Added a mobile bottom navigation bar.
- Added a report summary with planned budget, actual spending, remaining amount, transaction count and category count.
- Moved language preference and data reset into Settings. English remains the default; Bahasa Melayu is available.
- Added roadmap cards for digital e-Kad, WhatsApp sharing, guest RSVP, wedding checklist, wedding-day planner and vendor directory. These are labelled as coming soon and are not active features yet.
- Preserved the existing local budget data key (`nmBudget`) and language key (`nmLanguage`).

## Existing budget features
- Nine preset Malaysian wedding-preparation categories.
- Add custom categories and expense items.
- Swipe left on categories/items to reveal Delete, with confirmation.
- Planned and actual amounts, budget remaining and expense records.
- Export budget data to CSV.

## Build
- Open this folder in Android Studio with JDK 17 and Android SDK 35.
- Or use the included GitHub Actions workflow to build a debug APK.
- APK output: `app/build/outputs/apk/debug/NikahMate-v<version>.apk` (release: `NikahMate-v1.0.0.apk`, test build: `NikahMate-v1.0.0-debug.apk`).

## Important
NikahMate stores all data on the phone using WebView localStorage; there is no account or cloud server. Partners stay in step by sending update files. Export your CSV before uninstalling, clearing app storage or installing a build signed with a different key.


## Version 1.5.3 UI updates
- Increased header height, logo and title sizing, with extra top spacing.
- Applied Android system-bar insets to the native root container so the WebView viewport is not drawn under the status bar.
- Wedding preparation progress checklist can expand/collapse and remembers its state.
- Replaced the separate add-item panel with a per-category + button for adding custom items directly under each category.


## Version 1.5.5 UI update
- Added a Cancel button beside the Save checkmark in each category inline Add Item row.
- Cancel clears the unsaved item name and closes the inline add form without changing budget data.


## Version 1.5.6 updates
- Dashboard exceeded-budget panel now identifies each overspending subcategory/item and its individual excess amount. Selecting an item opens Planned Budget, expands its parent category, scrolls to the exact item, and highlights it.
- Added category and subcategory search at the top of Planned Budget.
- Added a Dashboard Quick Update dialog with item search and editable planned budget, actual spending, and task-completion status.
- Quick Update changes the selected item's actual total directly; it does not create a separate expense transaction.


Version 1.5.8: Expense entry supports user-created categories and custom items. New entries are stored in the same local budget data model and included in planned budget totals and CSV reports.


Version 1.5.9: Wedding Preparation checklist redesigned as collapsible category cards with progress bars, status chips, category icons, and Expand all / Collapse all controls.


Version 1.6.0: Added an animated wedding countdown to the Wedding Preparation page. Users can set and save their wedding date; the countdown updates every second and includes reduced-motion support.
\n\nVersion 1.6.1: Added native Android share-sheet integration for sharing wedding date and preparation progress as text. Available share targets depend on installed apps and OS support.\n
## Version 1.7.0 – Daily Bride & Groom Love Notes
- Added a dedicated daily inspiration card to Wedding Preparation, styled to complement the wedding countdown.
- Displays a separate daily message for the bride and groom. The messages rotate automatically by calendar day.
- Includes English and Bahasa Melayu quote sets and follows the app's selected language.
- Added a share action for today's two quotes using the Android share sheet, with browser share/clipboard fallback.


## Version 1.8.1 – Countdown encouragement layout
Removed the separate Daily Love Notes card below the wedding countdown. Bride and groom encouragement remains inside the countdown card.


## Version 1.9.0 updates
- Removed the language selector from the global header; language is changed only from Settings.
- Added persistent Light, Dark, and System default appearance settings, including Android system-bar colors.
- Replaced text-only wedding progress sharing with a generated looping portrait GIF containing wedding date, completion percentage, task progress, hearts, and sparkles. The Android share sheet sends the GIF as `image/gif`.
- Language and theme preferences are stored locally on the device.


## Version 1.9.1 – Language fixes
- Fixed a JavaScript error (`prepIcons is not defined`) that stopped the Wedding Preparation page and parts of the app from rendering.
- Rebuilt the Bahasa Melayu dictionary: removed English entries that overrode Malay ones, added missing translations (roadmap page, About, accessibility labels, toasts, Date/Tarikh) and fixed `Date perkahwinan`.
- Translation is now repeatable in both directions, so switching English <-> Bahasa Melayu no longer leaves stale text from the other language.
- Delete-confirmation dialogs are fully in the selected language.

## Version 1.9.2
- Fixed Wedding Countdown: the date picker was reset to blank every second before Save was pressed, causing "Please select your wedding date". The picker now only syncs when the saved date changes.

## Version 1.9.3
- Dark theme now covers the Wedding Preparation checklist cards, status pills, tasks and buttons.
- "System default" theme follows the phone setting (read natively, because the WebView does not report it) and updates live.
- Tapping a number box showing 0 clears it; leaving it empty restores 0. Other values are selected for quick overwrite.
- Bottom navigation uses consistent SVG icons.
- Native area behind the status/navigation bars now follows the theme (fixes the light status bar over a dark header on Android 15).
- Compact header keeps the app title on one line.


## Version 2.2.0 – Couple link, change log and wedding-day planner
- **Compact bottom navigation.** The bar is about a third shorter. The Android root view now consumes the system-bar insets, so newer WebViews no longer add the gesture-bar space a second time as CSS padding.
- **Bride and groom users.** Toolkit › Couple link stores both names (and optional phone numbers), and each phone records whether the bride or the groom is using it.
- **Linking two phones.** There is no server, so phones exchange an update file (`NikahMate_Update_<name>_<date>.json`). *Send update* saves the file to Downloads and opens the share sheet (WhatsApp, Telegram, email, Nearby Share). The partner opens the file with NikahMate, or uses *Receive update* or *Paste update code*. The first file received on an unlinked phone offers to join the shared plan, and that phone takes the opposite role.
- **Change log for both parties.** Every change (budget, expenses, checklist ticks, categories/items, wedding date, planner, profile) is stored as an entry with who made it, which phone, and when. Both phones merge entries in time order, so they end up identical and show the same history. You can filter the log by bride or groom, and changes not yet sent are flagged.
- **Wedding day planner (Toolkit).** Multiple events (for example akad nikah, reception, bertandang) with date and venue. Each event has a timeline of slots with time, activity, location, person in charge (PIC), side (bride / groom / both), notes and a done tick. Views: Timeline and By person in charge. *Now* and *Next* markers appear on the event day. Includes a ready-made Malay wedding template and *Share run sheet* as text for family WhatsApp groups.
- **"Value added" renamed to "Wedding toolkit"** (nav: Toolkit / Alatan). It lists the tools you can open now (Wedding checklist, Wedding day planner, Couple link, Change log) and the ones coming soon.
- Wedding checklist is now marked as available and opens the Prepare page.
- The Android back button closes dialogs and returns from Toolkit screens before it leaves the app.
- Existing data is kept. On first launch the current budget becomes the starting point of the change log.

Storage keys: `nmBudget` (current plan, as before), `nmSync` (starting snapshot and change entries), `nmDevice` (this phone's role and link status, never shared).


## Version 2.3.0 – NikahMate brand, keepsake countdown and fixes
- **New name and logo.** The app is now called **NikahMate** (home screen and in-app). The logo (replaced in 2.4.0) is in `branding/`. It includes Android adaptive icons (with a themed/monochrome layer for Android 13+), round and classic icons for every screen density, and a 512 px Play Store icon. Source files are in `branding/`.
- **Keepsake countdown card.** Shows the bride's and groom's names (from Couple link) in serif type, the full wedding date and the live countdown, in a framed card that's nice to screenshot. *Share as image* creates a 1080×1350 portrait image (names, date, days to go, "Mohon doa restu"), saves it to Pictures/NikahMate and opens the share sheet.
- **Wedding date moved to Settings › Wedding details.** The countdown shows a *Set wedding date* button until a date is saved.
- **Category icons.** Choose an emoji when you create a custom category, or tap a category's icon in Planned Budget to change it. Icons are saved with each category, so they no longer shift when another category is deleted. Changes appear in the change log.
- **Delete fixes.** After you deleted an event in the Wedding day planner, *Edit* on the remaining event opened a blank "new event" form, so that event couldn't be deleted. This is fixed. All delete and reset prompts now use an in-app dialog (English/Malay, dark-mode aware) instead of the Android system pop-up, which showed a "file://" title.
- Partners still link by sending an update file (WhatsApp, Telegram, email, Nearby Share), with no server and no running cost.


## Version 2.4.0 – NM logo, lovelier share image
- **New "NM" logo.** Gold serif "NM" with a blush heart set where the N and M meet, on deep green. All launcher sizes, round icons, adaptive layers, the themed (monochrome) icon, the Play Store icon and the in-app header logo are updated.
- **Bundled fonts (free SIL Open Font License, work offline):** Great Vibes (script) for the couple's names and Cormorant Garamond (serif) for the title, dates and logo. They're in `assets/fonts/` with their licences.
- **Tap-to-refresh love notes.** Tapping the bride's or groom's note on the countdown shows another message (with a small ↻ hint). When names are set, the labels read "For Nur Aisyah 🌷" and "For Muhammad Amir 🤵".
- **Redesigned share image.** Soft watercolour background, hand-drawn roses and leaves in two corners, a gold frame, the names in script, the date and days to go, and "Mohon doa restu" / "Please keep us in your prayers". The logo is no longer at the top; it now sits small beside the NikahMate name at the bottom.


## Version 2.5.0 – Digital e-Kad and a year of love notes
- **Digital e-Kad (Toolkit › Digital e-Kad, also opened from WhatsApp sharing).**
  - Four themes: Sage Garden, Royal Emerald, Blush Rose, Classic Ivory.
  - The card can be in Bahasa Melayu or English, separately from the app language. Bismillah at the top is optional.
  - Fields: card title (default Walimatul Urus), hosts (parents), invitation wording, the couple's full names, date, start and end time (shown as pagi / tengah hari / petang / malam), venue and address, aturcara (programme), RSVP date, up to 3 contacts, and a closing doa. Empty wording uses refined default text.
  - *Copy from planner* fills the aturcara from the Wedding day planner, using only slots between the start and end time.
  - A live preview matches the shared image exactly.
  - *Share e-Kad* saves a tall portrait image to Pictures/NikahMate and shares it with the invitation message as the caption. The message has the date, time, venue, Google Maps and Waze links, aturcara, and RSVP contacts with wa.me WhatsApp links (Malaysian 0-prefixed numbers are converted to 60). *Share message only* sends just the text.
  - e-Kad details are part of the shared plan and the change log. Quick successive edits are merged into one log entry until they're sent to the partner.
- **368 pairs of bride and groom notes** (English and Malay), so there's no repeat within a year and no reset on 1 January. The daily order is shuffled by the wedding date: linked partners see the same notes, other couples see a different order. A tapped note is remembered until the next day.


## Version 2.6.0 – More e-Kad designs, swipeable countdown
- **e-Kad design options:** 10 ready-made templates (Garden Romance, Blush Romance, Royal Emerald, Songket Heritage, Moorish Arch, Lavender Dream, Ocean Breeze, Midnight Gold, Timeless Ivory, Modern Minimal), or choose Colour and Style separately.
  - 9 colours: Sage Garden, Royal Emerald, Blush Rose, Classic Ivory, Dusty Blue, Maroon & Gold, Lavender, Terracotta, Midnight Navy.
  - 5 styles: Floral, Classic frame, Arch, Songket (geometric border), Minimal.
  - That gives 45 combinations. Existing cards keep their look (Classic Ivory opens with the Classic frame style).
- **"Contact on the wedding day"** replaces RSVP and contacts. There are up to 4 people (for example for directions or parking), shown on the card and in the WhatsApp message with wa.me links. The reply-by date has been removed.
- **Toolkit:** the WhatsApp sharing card (it duplicated the e-Kad), Guest & RSVP, and Vendor directory have been removed. The Toolkit now has 5 tools: Wedding checklist, Wedding day planner, Couple link, Change log, Digital e-Kad.
- **Swipeable countdown designs:** 7 designs (Garden Keepsake, Emerald Night with crescent moon, Calendar Page, Modern Minimal, Blush Arch, Songket Gold, Lavender Frame). Swipe left or right, or use the arrows or dots. The chosen design is remembered and is the one shared with *Share as image*. The live timer and love notes stay below.


## Version 2.7.0 – Watercolour flowers
- **New painted flowers** on the e-Kad (Floral and Arch styles) and on the Garden Keepsake and Blush Arch countdown designs. The flat round roses have been replaced with layered garden roses: overlapping petals with soft shading, a cupped centre, shaded leaves with veins, eucalyptus sprigs, rosebuds and small filler flowers, with a light watercolour wash behind them.
- The flowers take their colours from the chosen e-Kad colour, so all 9 colours and 45 combinations get matching flowers. Everything is still drawn on the phone, with no extra image files, and works offline.
- In the Floral style, the e-Kad text starts slightly lower so the corner roses don't crowd the title. On the countdown card the corner flowers are a little smaller so they stay clear of the text.

- **Header on Settings only.** The NikahMate logo header now appears only at the top of Settings, so every other page starts with its own title and shows more content on the phone screen. Page spacing is tightened for Android phones.
- **Last sync date.** The header pill now shows the date of the last sync with your partner (the most recent update sent or received), or "Not yet". This replaces "Offline ready".
- **Production wording.** "Prototype" has been removed from About. It now reads "NikahMate 2.7.0 · Free for every bride and groom".
- **Couple link removed from Settings.** It is still available in Toolkit.
- **Dedication and Donate.** Settings has a small card: "Inspired by people’s hardships ♡", one short plain line, and a Donate button with a bank icon. The account number is hidden; the button copies it and the message only says it was copied. It follows the app language and dark mode.
- **Phone layout fixes.** Planned Budget category rows show the name across the full width with the totals on the line below, instead of wrapping onto four lines. Toolkit cards line up their Open buttons. Leftover "RSVP" wording on the e-Kad has been updated to "contacts for the day".


## Version 2.7.1
- Same as the final 2.7.0 build (compact "Made with love for Nayla Elena" card with a Donate button), re-issued with a new version number so it installs as an update over earlier 2.7.0 builds.
- The APK is now named `NikahMate-v2.7.1.apk` instead of `app-debug.apk`, and the GitHub Actions download is named `NikahMate-v2.7.1`. The project name in Android Studio is now NikahMate.
