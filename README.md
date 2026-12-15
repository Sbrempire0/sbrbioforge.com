# SBR BioForge

A static, global-first weather and air-quality PWA with a small Android WebView wrapper. The website uses plain HTML, CSS, and native ES modules: there is no package install, build step, paid backend, or API key.

## Run and publish

Open `index.html` from a local HTTP server or publish the repository root with GitHub Pages. The `CNAME` file is retained for `sbrbioforge.com`. The Pages workflow stages only the site files and deploys them on pushes to `main`; in repository Settings → Pages, select **GitHub Actions** as the source.

The Home screen immediately requests live conditions for New Delhi on first use and remembers the last selected place on later visits. One-tap global hubs switch between Delhi, London, New York, Tokyo, and Dubai; **Use my location** remains optional. City search works without location permission. Forecast and air-quality data use the public Open-Meteo Geocoding, Forecast, and Air Quality APIs. Public API availability and Open-Meteo terms apply.

## App features

- Global place autocomplete, GPS, local timezone-aware clock, and metric/imperial units.
- Scrollable Home dashboard with quick metric links, current conditions, US and European AQI, pollutant readings, rain/snow, humidity, dew point, UV, soil moisture, hydration prompts, hourly/daily charts, and a Save to Vault action.
- Explore hub for the active Live Earth Monitor, Bio-Health Advisor, and weather-based hydration context, plus interactive previews of Phase-2 modules. Drinking-water purity measurements are not currently available.
- English, Hindi, Arabic (RTL), and Spanish; dark, daylight, and system themes.
- Advisor, saved places, daily field notes, JSON import/export, and an installable offline app shell. Live conditions require a network.
- Privacy policy at `/privacy.html`; the app stores preferences and saved data in browser local storage.
- Reserved, inactive ad slots and a BioForge AI BYOK placeholder.

## Android builds

The Android project is a minimal native WebView wrapper for `https://sbrbioforge.com/`; it requests internet access and asks Android for location permission only when the user invokes location. On each push to `main`, `.github/workflows/android-release.yml` builds and uploads `app-debug.apk` and `app-release-unsigned.aab` without repository secrets.

The debug APK is signed with the standard debug key for testing. The AAB is deliberately unsigned; sign it with your Play upload key and complete Play Console review before distribution. The domain must be deployed and reachable for the remote Android wrapper to load the app.

## Project layout

- `modules/api.js`: Open-Meteo endpoints and data fetching.
- `modules/app.js`, `advisor.js`, `charts.js`, `i18n.js`, `storage.js`: UI orchestration and focused app modules.
- `manifest.json`, `sw.js`, `assets/`: install metadata, offline shell, and app icon.
- `android/`: Android Studio/Gradle WebView project.
- `.github/workflows/`: static Pages deployment and Android artifact automation.