# Changelog

## 1.97 (`OutyDS_1.97.apk`)
- ELM327 start-up: a space before `ATZ`, a 500 ms pause after it, `ATCAF1` no longer required, `ATST C8` for slow adapters.
- Tyre position by sensor ID: optional hex ID per wheel in Settings.
- Polling watchdog: refreshed after each extended `7E0` query; a timeout ends that round of queries. A stall re-initialises the adapter before the link is dropped.
- VIN is read once per app start. The manual "Read VIN" button is unchanged.
- Adapter set-up commands (`ATSH`, `ATFCSH`, `ATCRA`) are sent in the same write as the request that follows.
- Romanian and English translations completed (signal names, PID names, report labels, Remote tab, notification channel).
- Dash: tapping a tyre value switches psi/bar.
- Settings: "Keep the screen on while connected" and "Dim the screen".
- Battery condition: BMU lifetime counters for AC/DC and DC/DC charge (Ah).
- Battery health (SOH): nominal capacity (40 or 46 Ah) chosen from the VIN after **Read VIN**. A value typed in Settings always wins.
- Range estimate uses 12 % higher consumption.
- The notification service stops when the app is closed.
- In-app updater: downloads `SHA256SUMS`, checks SHA-256, package name, versionCode and signing certificate before installing.
- Privacy: the serial part of the VIN (last 6 characters) is hidden in reports, the console export and the Remote log. The Remote log is capped at about 2 MB per session. WebView content access is off.
- Settings > Diagnostics: "OBD connection" card (state, time connected, last adapter message, last vehicle data, disconnect and reconnect counters).
- Content-Security-Policy in `index.html` and `remote.html`.
- Reconnect after a Bluetooth drop uses the background timer.
- The OBD console cannot send clear-fault commands. Clearing is refused when the speed is unknown or older than 5 s.
- The native bridge rejects empty or over-long text, characters outside the ELM command set, adapter programming commands and diagnostic write services.
- The scheduled pre-heat service holds a timed wake lock (about 21 min at most).
- `scripts/check-docs.js` checks versions, translations, spelling and links.

## 1.96 (`OutyDS_1.96.apk`)
- Bluetooth or WiFi OBD adapter, chosen from the Conectare button (WiFi: TCP, default port 35000).
- Data regrouped: Baterie page (energy, charging, trip energy, cells, temperatures) and Motor page (trip, engine, ECU signals, electric motors, climate).
- Charge statistics and cost, altitude climb and descent, motor share, SoC and cell alerts.
- TPMS: dead sources are skipped, ECU 600 layout decoded, values expire after 3 minutes, the last working route is tried first.
- Trip duration counts real elapsed time.
- Fix: location permission check.
- Fix: scheduled pre-heating reads partial and multiple frames correctly.
- In-app updater repository: `cangri-outy/Outy`.
- About screen: GPL-3.0 notice and third-party attributions.
- Release workflows and security hardening.

## 1.95 (`OutyDS_1.95.apk`)
- Published release. No changelog was kept.

The current release is shown on the GitHub Releases page.
