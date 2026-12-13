# 📱💻 ScholarSync — Cross-Platform Setup & Run Guide (Desktop & Mobile)

ScholarSync runs across **Web**, **Windows Desktop (Electron)**, and **Mobile Phones (Installable PWA + Capacitor Native Android)**.

---

## 💻 1. Desktop App (Electron)

### Run Desktop App Directly (Development / Demo)
```bash
npm run desktop
```
The Electron launcher (`desktop/main.js`) automatically checks if Backend (`:5000`) and Frontend (`:3000`) are running, starts any missing service cleanly, displays the ScholarSync Desktop splash screen, and opens the full native window.

### Build Standalone Windows Desktop `.exe`
```bash
npm run build:desktop
```
The built Windows application (`ScholarSync.exe`) is generated at `desktop/dist/win-unpacked/ScholarSync.exe`. You can double-click it directly or use the `ScholarSync` shortcut on your Desktop.

---

## 📱 2. Phone App — Option A: Installable Mobile App on Your Phone Today (PWA)

Because ScholarSync includes a Next.js Web App Manifest (`frontend/app/manifest.ts`), Service Worker (`frontend/public/sw.js`), unified `/backend/*` proxy (`frontend/next.config.ts`), and responsive `< 768px` UI:

### Easiest Method (HTTPS Tunnel — Enables PWA Install, Mic & Auth)
```powershell
npm run mobile:live
```
1. Wait for the `https://*.lhr.life` URL printed in your terminal.
2. Open that HTTPS link in **Chrome (Android)** or **Safari (iPhone)**.
3. Tap **Menu → Install App / Add to Home Screen** — ScholarSync installs with its own app icon and runs full-screen standalone (`display: "standalone"`).

### Local Wi-Fi Method (`http://<YOUR-WIFI-IP>:3000`)
```powershell
npm run dev:backend
npm run dev:lan
```
Open `http://<YOUR-WIFI-IP>:3000` in **Chrome (Android)** or **Safari (iPhone)** and tap **Add to Home Screen**.

---

## 🤖 3. Phone App — Option B: Native Android Project (Capacitor)

The native Android project lives in `frontend/android/` (`com.scholarsync.app`).

1. Point Capacitor to your PC's Wi-Fi IP or HTTPS URL:
   ```powershell
   $env:CAPACITOR_SERVER_URL="http://<YOUR-WIFI-IP>:3000"
   npm run mobile:sync
   ```
2. Open in **Android Studio** (requires Android SDK installed) to run on a connected phone or build a signed `.apk`:
   ```bash
   npx --prefix frontend cap open android
   ```
