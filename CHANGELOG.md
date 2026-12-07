# Changelog

## 1.98
- Heating schedule in the Remote tab: daily or weekly schedule inside the app, and editing the car's own climate timers (read from the car, send to the car).
- Settings: keep the screen always on while the app is open.
- The Connect button shows its state: Connect, Connecting, Connected.
- Dash (Tablou): GPS heading with cardinal points, in front of the car.
- Logs: `OutyDS-log-*` and `OutyDS-capture-*` files in Downloads older than 7 days are deleted.
- Polling: the screen in view gets polling priority (advanced list on the Engine tab, cells view on the Battery tab, Flow page, Dash). On the Dash the timers for tyres, climate, coolant, fuel and the 12 V battery are not stretched while parked or charging.
- Advanced list: polled in the same component order as on screen. Marked "no response" after 2 misses and retried after 3 s. Shows "X of N read, N no answer". Commands that never answer are remembered for 3 days and get one retry at the next start.
- Cell temperatures (`761 2103`) alternate with the cell voltages.
- Extra ECU data is polled at different rates: fast for quick signals, slower for the rest.
- Faster data: the app stops asking `015E` after 3 timeouts, uses a 2 s timeout for `7E0` `01xx` requests, and stops polling the generator after 6 empty answers while the engine runs.
- Generator (ECU 73C): the answer is read from 73D, with 744 as fallback.
- Fuel level: readings above 100 % are ignored and the last good value is kept.
- Extra ECU data (selector, regen, brake pressure, A/C compressor, fans, steering angle, AWC) is read on the Flow page and in the Dash. While a CSV is recording it is also read every 5 s on other pages. A value not refreshed for 15 s is hidden.
- CSV report: a value not refreshed in the last 30 s is left empty.
- Settings > Diagnostics: CAN bus monitor. It listens for 6 s (`ATMA`) and shows which frames the car sends (287, 288, 289, 28B and others). It sends nothing to the car.
- Settings > Diagnostics > OBD connection: the adapter version (`ATI`) is shown.
- Advanced diagnostics: signals grouped by component (HV battery, electric motors, climate, engine, dash and body, tyres, chassis and safety).
- Flow: the app no longer labels "Save mode" from battery power near zero (the car does not report that mode over OBD).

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
