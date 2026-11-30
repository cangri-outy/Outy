# OutyDS User Guide

This guide describes how to install, update and use OutyDS **1.97** (package `ro.outyds.app`) for the Mitsubishi Outlander PHEV. It replaces the separate project Wiki, so that the project documentation lives in one repository.

**How accurate is this guide?**

- Names of screens, buttons and settings were checked against the text of the 1.97 app source (`app/assets/`) on 2026-11-29. The app was **not** run on a phone or a car for this check.
- Which functions work on a real car is **not** shown here. See "Vehicle compatibility" in [readme.md](readme.md): one 2016 Outlander PHEV was used, and the Remote tab's heating/cooling commands were attempted on it and did **not** work successfully.
- Statements that come from outside sources (Mitsubishi pages, a third-party FAQ) or from the former Wiki and could not be checked are marked **Not verified**.
- Terms such as BMU, CMU and DBCAM are used as the app uses them. The app does not define them, and this guide does not expand them.

## Contents

1. [Install OutyDS](#1-install-outyds)
2. [Update OutyDS](#2-update-outyds)
3. [Connect to the car](#3-connect-to-the-car)
4. [The main screens](#4-the-main-screens)
5. [Battery](#5-battery)
6. [Engine, motors and climate](#6-engine-motors-and-climate)
7. [Trips, charges, reports and backup](#7-trips-charges-reports-and-backup)
8. [Diagnostics](#8-diagnostics)
9. [Advanced settings](#9-advanced-settings)
10. [Other settings](#10-other-settings)
11. [Remote tab and Car WiFi](#11-remote-tab-and-car-wifi)
12. [Registering a phone with the car's WiFi system (Mitsubishi app)](#12-registering-a-phone-with-the-cars-wifi-system-mitsubishi-app)
13. [Glossary](#13-glossary)
14. [Where to find more](#14-where-to-find-more)
15. [Changes made when the Wiki was merged](#15-changes-made-when-the-wiki-was-merged)

## 1. Install OutyDS

OutyDS is distributed only through GitHub Releases. Google Play is not used. Always download the APK from the official repository.

1. Open the [latest release page](https://github.com/cangri-outy/Outy/releases/latest).
2. In **Assets**, tap the `OutyDS_<version>.apk` file (for example `OutyDS_1.97.apk`). The release also contains a `SHA256SUMS` file.
3. Wait for the download to finish.
4. Open the downloaded APK from your Files or Downloads application.
5. If Android shows a security warning, open **Settings** from the warning and allow your browser or file manager to install unknown apps. The wording of these prompts depends on the phone and the Android version.
6. Return to the installer, tap **Install**, wait, then tap **Open**.

To check the download yourself, compare its SHA-256 with the line for that file in `SHA256SUMS`.

**First launch**

1. Allow the permissions the app requests. The permissions and what they are used for are listed in [PRIVACY.md](PRIVACY.md). Some features need an extra permission; for example, without location permission GPS speed and weather do not work.
2. To use Bluetooth, make sure Bluetooth is on and pair the adapter in Android settings (see section 3).

**OBD-II adapter**

OutyDS reads vehicle data through an ELM327-compatible OBD-II adapter (Bluetooth, or WiFi since 1.96). Not every adapter sold as ELM327 is fully compatible, and connection quality and the data you get can differ between adapters. The former Wiki named a vGate Bluetooth adapter as an example of a compatible type; no adapter model is verified in this repository. A WiFi OBD adapter has not been tested with a real adapter.

## 2. Update OutyDS

OutyDS has its own update checker, which talks directly to GitHub. No separate updater application is needed.

**Settings → Updates** contains:

- **Installed version**.
- **GitHub repo (owner/repo)**, already set to `cangri-outy/Outy`.
- **Check at start**. It is on unless you switch it off.
- **Check now**.

**What happens**

1. The app asks GitHub for the latest release of the configured repository. The release must contain an `.apk` file and a file named exactly `SHA256SUMS`; otherwise the app reports a missing file.
2. If the release is newer than the installed version, a **New version available** dialog shows the release notes with **Update** and **Later**.
3. On **Update**, the app downloads `SHA256SUMS` and then the APK, with a progress bar.
4. Before it opens the Android installer, the app checks the APK against `SHA256SUMS` and checks its package name, version code and signing certificate. If a check fails, no installer is opened.
5. You confirm the installation in Android. Android may first ask you to allow OutyDS to install unknown apps. A normal app cannot install updates silently.

**Install an update over the existing installation. Do not uninstall OutyDS first**, because uninstalling deletes its local data (trips, charges, settings).

**Requirements for an update to install**

- The same package name.
- The same signing certificate as the installed version. If the certificate changes, Android normally refuses the update. The certificate of the published releases is documented in [BUILDING.md](BUILDING.md).
- A higher version code.
- An APK that the phone's Android version can run.

**If an update does not work**

| Problem | What to check |
|---|---|
| "You already have the latest version" | The repository field is `cangri-outy/Outy`. The newer release is published, not a draft. Its version is higher than the installed one. Try **Check now** again. |
| "Check failed (offline or wrong repo)" | The phone has internet access and the repository name is correct. |
| Download does not start or fails | The release has an APK and a `SHA256SUMS` asset. There is enough free storage. |
| Update is refused after the download | The APK did not match `SHA256SUMS`, or its package name, version code or signing certificate check failed. |
| Android refuses to install | The APK is signed with the same certificate as the installed version and has a higher version code. Allow installs from OutyDS if Android asks. Do not uninstall the app as a workaround. |
| The app crashes when it opens, or something looks wrong after an update | Clear the app's cache and data: in Android, open Settings → Apps → OutyDS → **Storage** (or **Storage & cache**), tap **Clear cache**, then **Clear storage** (**Clear data** on some Android versions). Menu names vary by device. Clearing data deletes OutyDS's local data (trips, charges and settings). |

All releases and their notes are on the [Releases page](https://github.com/cangri-outy/Outy/releases). How a release is prepared and published is described in [BUILDING.md](BUILDING.md).

## 3. Connect to the car

Park safely. Never connect or disconnect diagnostic equipment while driving.

**Settings → Connection** contains:

- **Adapter**, **Choose adapter** and **Disconnect**.
- **Demo mode**. The data is simulated, not from the car. Use it to explore the interface; do not treat demo values as vehicle readings.
- **WiFi adapter (ELM327)**.
- **Reconnect automatically**.
- **Stay connected in the background** (notification, and trip data every 2 s).
- **Keep the screen on while connected** and **Dim the screen (with screen on)**.
- **Speed source**: **Auto (car + GPS)**, **Car only** or **GPS only**.

### 3.1 Bluetooth adapter

1. Plug the adapter into the car's OBD diagnostic connector and switch it on if it has a switch.
2. Turn Bluetooth on and pair the adapter in Android settings, following the adapter maker's instructions (some adapters use a PIN from the maker).
3. In OutyDS, open the connection dialog and follow its three steps: turn Bluetooth on, pair the adapter (if not already), tap **Continue** and pick the adapter from the list.
4. Wait for the status to change from **Connecting…** and **Initializing…** to **Connected**.

Bluetooth only works in the Android app, not in a browser.

### 3.2 WiFi adapter

1. Join the adapter's own WiFi network in the phone's WiFi settings.
2. Open **Settings → Connection → WiFi adapter (ELM327)** and check the **IP address:port**. The default is `192.168.0.10:35000`.
3. Tap **Connect WiFi**. If Android warns that the network has no internet, stay connected. On Android versions before 10, join the network in system settings first, then press **Connect**.

An invalid address or port is rejected with a message.

### 3.3 Status messages

| Message | Meaning |
|---|---|
| The adapter responds, but the car sends no data | Ignition off or ECUs asleep. |
| The adapter is not responding. Check that the ignition is on. | No answer from the adapter. |
| The adapter is connected but the car is not answering. Switch the car on (READY). | The adapter works; the car does not answer. |
| Without location permission GPS speed and weather do not work | Enable the permission in Android Settings > Apps > OutyDS > Permissions. |

### 3.4 If the connection fails

- Check that the adapter has power and is plugged in firmly.
- Check that Bluetooth (or the adapter's WiFi) is on and, for Bluetooth, that the adapter is paired.
- Check that the correct adapter is selected in OutyDS.
- Close other applications that may be using the adapter.
- Switch the ignition on (READY), restart the adapter and try again.
- **Settings → Diagnostics → OBD connection** shows the state, how long the connection has been up, the last message from the adapter, the last data from the car, the number of disconnects and reconnects, and the last error event.

### 3.5 If the WiFi adapter does not connect

1. Switch the ignition on (READY) and check that the adapter has power.
2. Check that the phone or car unit is connected to the adapter's WiFi network. OutyDS does not join the network itself (see section 3.2).
3. Many ELM327 WiFi adapters accept only one connection at a time. Close other apps and disconnect other devices that may be connected to the adapter.
4. Test the adapter with another OBD app on the same device, using the same address and port. If that app cannot connect either, the cause is the adapter or the device's WiFi, not OutyDS.
5. Unplug the adapter for about 10 seconds, plug it in again, reconnect the device to the adapter's network and try again.
6. If the adapter's manual gives a different address or port, enter it in **IP address:port** (default `192.168.0.10:35000`).
7. Tap **Connect** once, wait 20–30 seconds, then check the log:
   - **Settings → Diagnostics → OBD connection** shows the state and the last error event.
   - **Settings → Advanced → OBD console** keeps the log. **Copy** copies all of it and **Export** saves it as a file; attach it when you report the problem.

What the log shows:

| Log | Meaning |
|---|---|
| `bt connecting: WiFi`, then `bt disconnected` followed by a message | The connection to the adapter failed. The message gives the reason. |
| `bt connected: WiFi`, but no replies to the `AT` commands | The adapter was reached but does not answer. |
| `AT` commands are answered, but there is no data from the car | The adapter works and the car does not answer. See the status messages in section 3.3. |

## 4. The main screens

The bottom tabs are **Dash**, **Battery**, **Engine**, **Remote** and **Settings**.

- **Dash**: battery and electric range, fuel and total range, trip information, gliding, regeneration, electric share, cell spread, engine and outside/inside temperatures, plus a drive-mode indicator (ELECTRIC, HYBRID, CHARGE, SAVE, REGEN, GLIDING, STANDSTILL, CHARGING). It can also show online weather (see section 10).
- **Battery**: see section 5.
- **Engine**: see section 6. The flow image can be shown as a top view (X-ray) or a 3D view (Settings → Display).
- **Remote**: see section 11.
- **Settings**: Connection, Vehicle, Display, Battery records, Diagnostics, Advanced, Car WiFi, Updates and Support OutyDS.

Values that the car does not send are shown as unavailable ("--") or are listed under **Unavailable (n) – show**. An unavailable value is not a reading of zero.

## 5. Battery

The Battery screen shows what the car reports about the high-voltage battery. What is available depends on the car's data and on the adapter.

### 5.1 Overview

State of charge, power, pack voltage, current, capacity (also as a share of the nominal capacity), remaining charge, maximum charge power and maximum discharge power, plus battery temperatures (**Battery temperatures**). **Battery details** adds, where the car provides them: average voltage, balance target, spread limit, resistance (max, min and difference), battery temperature (max and min), cooling fan, ignition supply, OR supply and the 100 V/200 V charging flags. The app notes that some of these come from community signals that are still being tested, and that "--" means the car does not send the value.

### 5.2 The 80 cells and the cell modules

- **All 80 cells**: lowest, highest and **Spread**, with a cell map shown by **Voltage** or **Temperature**. Cell temperatures are **estimated per cell** from the battery sensors, and are shown as not read when the car does not report them.
- The spread is rated **well balanced**, **acceptable** or **large imbalance**. The **Cell spread (mV)** alert limit is in Settings → Vehicle; it is used if the battery reports no limit of its own.
- **Cells (CMU, V)** shows the voltages by cell module when the car answers.
- A high spread should be investigated, not read as a failed cell. Compare readings under similar conditions.

### 5.3 Capacity, condition and history

- **Battery condition**: the capacity is **measured on a plug-in charge**: Ah into the battery divided by the SoC rise, with at least 15 SoC points. Without such a charge no measured number is shown. A record is created automatically after a qualifying charge. It also shows the BMU's own state of health and lifetime AC/DC and DC/DC charge figures.
- **Battery health (est.)** is an estimate and is not a laboratory measurement. A single reading proves nothing; trends over time are more informative. For comparisons use similar conditions and note the date and temperature.
- **Daily battery condition report**: created automatically the first day the app reads the battery from the car, and kept. It shows actual state of health and capacity, estimated distance as an electric vehicle, battery age, estimated full charges and BMU deterioration.
- **Battery capacity history (DBCAM)**: the app notes that it holds 10 measurements stored by the BMU and that the Ah scale and order are **not confirmed**. If the current capacity is near nominal but the history shows lower values, the app flags a possible BMU reset.
- **Battery snapshots (BMU)**: saved automatically on connect, every 30 minutes and at the end of a trip, or with **Save now**. They can be exported (Settings → Diagnostics → Performance & diagnostic tools).
- **Battery age** uses the **Battery manufacturing date (for age)** from Settings → Vehicle. **Nominal capacity (Ah)** is the 100 % reference for battery health (battery health = capacity reported by the BMU ÷ nominal capacity). After **Read VIN** the app sets it to 40 Ah or 46 Ah using the same VIN rules as PHEV Watchdog 1.9.1; if the VIN is not recognised, or you typed a value in Settings → Vehicle, that value is kept (default 40 Ah). Check it against your own battery: sources disagree on the usable capacity of the 2016 model (38 Ah or 40 Ah), and this is not verified on a car.

### 5.4 Alerts

Settings → Vehicle → **Alerts**: SoC below/above, cell below/above (V), cell spread (mV), 12 V battery minimum (V), minimum tyre pressure (psi) and engine temperature maximum (°C). A value of 0 switches the SoC and cell alerts off. A health estimate is no substitute for a professional battery test.

## 6. Engine, motors and climate

Readings depend on the operating state of the car and on which ECUs answer.

- **Engine** (Combustion engine): state (engine running/off), measurements (engine speed, engine temperature, fuel level and flow; fuel flow can be estimated from the MAF reading), engine temperatures, and **Engine – extra data** (for example load, throttle position, intake air temperature, oil temperature, fuel trims, fuel pressure, barometric pressure) when the car reports them.
- **Energy flow**: engine, generator, front and rear motors, battery, charger and wheels, with the current mode: idle, electric, gliding, regeneration, charging, series hybrid, hybrid, charge mode, save mode or parallel hybrid. The app explains each mode on screen.
- **Electric motors & generator**: front motor, rear motor and generator.
- **Climate & temperatures**: cabin temperatures on a common scale (driver/passenger set values, outside and inside), engine coolant, intake air, HV battery max and min; **A/C & heating** with the A/C compressor, electric heater, climate power, refrigerant pressure and evaporator temperature, where the car provides them.
- **Extra ECU signals**: for example selector and regen level, brake pressure, steering angle, engine fan, throttle servo and purge valve.
- **Advanced diagnostics (OBDb) – all signals**: a read-only list that is read only while it is open. Values come from the OBDb Outlander PHEV definitions. Untested community signals are marked and can be muted on your car (**mute** / **Re-enable muted signals**).

OutyDS shows information received from the vehicle. It does not replace the vehicle's service procedures for engine, motor or climate repairs.

## 7. Trips, charges, reports and backup

All of this is under **Settings → Battery records** (History, reports, export); the report, export and backup controls are under the heading **Data, reports & backup**.

- **Trips**: **Automatic trips** and **Trip ends after stopping (min)**. Trips are saved automatically after you stop.
- **History**: **Statistics** (per day, per week, per month), the trip list with details and charts (older trips have no chart), and **Charges** (charge sessions).
- **Automatic report**: **Automatically save the session report (CSV) and the battery condition (JSON)**, and **Save now**. The app's own labels disagree about the location: one says "saved in the app folder", another says "in Downloads". The location was **not verified**. Files are saved only in the Android app, not in a browser.
- **CSV export**: **Export trips (CSV)**, **Export charges (CSV)** and **Export battery condition (CSV)**. CSV files open in spreadsheet applications.
- **Backup**: **Export** copies trips, charges and settings as text; keep it in a note. **Restore** works by pasting that text. Restoring is under a **Danger zone – overwrites data** heading and asks **Replace current data with the backup?** first.

Good practice: export trips and charges regularly, keep copies outside the app, and create a backup before major changes, resets or a restore.

## 8. Diagnostics

**Settings → Diagnostics** (DTC, ECU tools). Some actions change data in the car or in the app. Read each confirmation before you continue, and do not use the tools while driving.

### 8.1 System diagnostics

**Scan systems** reads fault codes from every module that answers (the app lists Engine, HV battery (BMU), Body (BCM), Front motor, Rear motor, TPMS and Body). The app marks this as read-only and for a standing car. The result summarises active and stored faults and how many modules answered. Per module you can see ECU identification (part number, software and hardware version, serial), **Freeze frame + status**, readiness monitors and the MIL lamp state. **Quick ECU list**, **Copy report** and **Export report** are also there.

**Clear this module's codes** and **Clear all codes** are available as well. These write to the car and ask for confirmation. Real faults come back if the problem persists.

### 8.2 Fault codes (DTC)

**Read codes** reads the stored codes. **Clear codes** is under the **Danger zone – changes the car or data** heading and works only while the car is stopped: the app refuses to clear codes while moving or while the speed is unknown. The app warns that the check-engine light resets and real faults return.

Before clearing any code:

1. Connect, read the codes and save or export the report.
2. Investigate the cause and repair it.
3. Clear codes only when appropriate, then scan again to see whether the fault returns.

Clearing a code does not repair the problem. Never clear faults just to switch a warning light off. For safety-critical faults consult a qualified technician or Mitsubishi service documentation.

### 8.3 Performance and diagnostic tools

- **Battery snapshots (BMU)**: see section 5.3.
- **PID scan**: Mode 01 (current data) and Mode 02 (freeze frame), with **Copy** and **Export**. Not every PID is supported by every vehicle or ECU.
- **Outy Performance Monitor**, with **Reset**.
- **Compatibility diagnostics**: **Run diagnostics**, then **Copy** or **Export**. Use it to inspect what the connected car answers.
- **Wheel mapping (pressure test)**: the app finds which tyre sensor belongs to which wheel. Change the pressure of one wheel by about 0.2 bar (3 psi) when asked, up or down, and it sees which sensor moved. The mapping is saved per connected car. **Position by sensor ID** optionally takes each wheel's sensor ID (hex). **Clear mapping** is under a **Danger zone – overwrites data** heading. Use suitable equipment for this test.

## 9. Advanced settings

**Settings → Advanced** (calibration, OBD console). These are advanced functions; do not use them as routine troubleshooting.

- **Calibration** is the app's own calibration, not a change to the car: **Invert battery current sign** (use it if power shows negative while accelerating), **Slow-data polling rate** (**Automatic**, **Slow (fewer requests)** or **Fast (more often)**), the speed from which the engine drives the wheels (km/h), **Reset automatic calibration**, and the **PID profile** (the app learns which signals answer on your car and temporarily skips those that fail) with **Reset PID profile**.
- **Protocol & special models**: **Fast polling: do not resend unchanged AT commands** (it switches itself off if the adapter does not cope) and **Model 2021+ (experimental)**: 29-bit signals, only while standing still. See [CHANGELOG.md](CHANGELOG.md) for the status of these options.
- **OBD console**: a manual command line with a log. It accepts read-only commands (services 01, 09, 21 and 22) and AT commands. Blue is sent, green is a reply, red is an error or a blocked command. **Copy** and **Export** include the whole session log (up to 5000 lines), not only the 200 lines shown. Do not send commands you do not understand.

## 10. Other settings

- **Vehicle**: **Read VIN** (reads it from the car with service 09 02; it is shown only in the app), battery manufacturing date, nominal capacity (Ah), the alerts from section 5.4 and **Costs** (electricity price per kWh, fuel price per litre, currency).
- **Display**: units (metric or imperial), theme (Standard (navy), OLED (black), Light (day), Automatic (day/night)), flow image (Top (X-ray) or 3D view), language and the **online weather** option. Online weather sends rounded GPS coordinates to Open-Meteo; see [PRIVACY.md](PRIVACY.md).
- **Support OutyDS**: how to donate, see [DONATIONS.md](DONATIONS.md). The app is free software under the GNU GPL v3, see [SOURCE_STATUS.md](SOURCE_STATUS.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## 11. Remote tab and Car WiFi

> **Testing status:** the Remote tab's heating/cooling commands were attempted on a real 2016 Outlander PHEV and did **not** work successfully. They have **not** been successfully re-tested. The other Remote functions were not tested on a real vehicle. Do not rely on any Remote function.

The Remote tab talks to the car's own WiFi remote-control system, not through the OBD adapter. Your phone has to be on the car's WiFi network.

**Settings → Car WiFi** (Remote pairing and connect): **Connect car WiFi**, **Disconnect**, **Pairing (register this phone)** and **SSID, password and WiFi**. In the Remote tab, **Register this phone** shows the in-app hint: in the car, choose "Setup Your Vehicle", then press the button.

The Remote tab has four tabs:

- **Heating**: **Heat**, **Cool** or **Defrost** for a number of minutes, with **Start** and **Stop**, and the car's own climate timers. **Calendar preheat** can arm a preheat from a calendar event in the next 24 hours (**Save & arm**, **Disarm**). A scheduled preheat sends the command, waits for the car to confirm, retries every 30 seconds for up to 20 minutes and sends at most 3 times. The app reports **Confirmed by the car**, **Sent, but the car hasn't confirmed yet** or **Preheat terminated by the car**.
- **Charging**: charge status and **Cancel charge timer**.
- **Lights**: headlights and parking lights on or off, plus status of hazards, interior light, locked/unlocked and doors.
- **Settings**: connection and phone registration, and **Background reliability**: for a scheduled preheat the app recommends turning battery optimization off for OutyDS, because Android can suspend the connection while the app is in the background.

The default car address stored in the Remote settings is `192.168.8.46`, port `8080`. The background behaviour of a scheduled preheat was not verified on Android.

## 12. Registering a phone with the car's WiFi system (Mitsubishi app)

> **Not verified.** This section was carried over from the former Wiki. It cites the sources listed below. It has not been checked against those sources in this review, and the maintainer has not confirmed it on a car in this review. The key-fob procedures depend on exact timing; if in doubt, use the Mitsubishi pages listed in "Sources" instead.

Mitsubishi's own Remote Control application registers phones with the car. The car accepts at most **two** wireless devices.

### 12.1 Before starting

- Both vehicle keys, if needed, and the car's WiFi password.
- An Android phone and the Mitsubishi Remote Control application that matches the car's WiFi password type (see 12.5).
- Park safely and keep the driver's door closed during the key-fob procedure.

### 12.2 Enter registration mode

1. Get in and fully close the driver's door.
2. Switch the hazard lights on with the triangle button.
3. Without pressing the brake pedal, press the POWER button once to enter ACC mode. The button should light orange.
4. Within 10 seconds of entering ACC mode, alternately press and release **LOCK** and **UNLOCK** on the key fob five times each: 10 presses in total, starting with LOCK (LOCK, UNLOCK, LOCK, UNLOCK, … UNLOCK).
5. Listen for the buzzer in the meter. The number of beeps indicates how many devices are registered: 1 beep, none; 2 beeps, one device; 3 beeps, two devices.

Registration mode stays available for about five minutes after the buzzer. The car's WiFi network, whose name begins with `REMOTE`, may take several minutes to appear.

### 12.3 Register a new Android phone

1. Keep the car in registration mode.
2. Open the Mitsubishi Remote Control application and follow its registration instructions.
3. Enter the car's WiFi password when asked.

On Android, let the Mitsubishi application manage the connection to the car's WiFi network. According to the cited FAQ, connecting manually can interfere with the application.

### 12.4 Reset all registered phones

Use this when two phones are registered and you cannot add another, or to start over. It removes **all** registered wireless devices. It is not a reset of the car's electronics.

Steps 1 to 5 must be done within 30 seconds, and the first 10 key-fob presses within 10 seconds of entering ACC mode.

1. Get in, close the driver's door and have the key fob ready.
2. Switch the hazard lights on.
3. Without pressing the brake pedal, press POWER once to enter ACC mode (orange).
4. Within 10 seconds, alternately press and release LOCK and UNLOCK five times each (10 presses).
5. Listen for one beep followed by zero, one or two further beeps (the number of registered devices).
6. Alternate LOCK and UNLOCK again, 10 pairs (20 presses in total).
7. Listen for the confirmation. The expected result is **one beep and no further beeps**. If more beeps follow, repeat from the beginning, keeping to the timing.
8. Press POWER twice to switch the car off and switch the hazard lights off.

The registrations should now be cleared and up to two phones can be registered again.

### 12.5 After a reset, and WiFi password types

After a reset, in Android WiFi settings choose **Forget** for the car's old saved network, do not connect to it manually, and register again in the Mitsubishi application. If the application kept an old registration, use its Settings → Cancel VIN Registration, then register again.

- A car with an older **10-digit** WiFi passkey needs the original Remote application. Newer application versions do not support it.
- A newer **14-character** password comes with a Mitsubishi service campaign that updates the WiFi module firmware: `C0040112 EV Remote ECU Update`. Ask a Mitsubishi dealer if you want it.
- Do not assume a newer application works with an older 10-digit password.

### 12.6 If the car's network does not appear, or the app cannot communicate

- Turn on Android WiFi and grant the required permissions.
- Check that the car is in the right registration or communication state, and wait several minutes.
- Forget the saved network, let the Mitsubishi application manage the connection, check the password and repeat pairing.
- Some phones have WiFi assistant or automatic network-switching functions that can interfere.

Keep the car's WiFi password private and do not post it publicly.

### Sources

- Richi Jennings, Mitsubishi Outlander PHEV FAQ, Section E: <https://www.richi.uk/p/mitsubishi-outlander-phev-faq.html#phevfaqE>
- Mitsubishi Motors, Registration Initialization: <https://www.mitsubishi-motors.com/en/products/outlander_phev/app/remote/registrationinitialization.html>
- Mitsubishi Motors, Remote Control Preparation and Registration: <https://www.mitsubishi-motors.com/en/products/outlander_phev/app/remote/jizen.html>

## 13. Glossary

As used in the app and this guide:

| Term | Meaning |
|---|---|
| SoC | State of charge |
| ECU | Electronic control unit (a control module in the car) |
| DTC | Diagnostic trouble code (fault code) |
| PID | Parameter ID, a value that can be requested with an OBD service |
| MIL | Malfunction indicator lamp (check-engine light) |
| TPMS | Tyre pressure monitoring system |
| MAF / MAP | Mass airflow / intake manifold pressure |
| ELM327 | The command set most OBD-II adapters use |
| OBDb | The community signal definitions for the Outlander PHEV that the app uses (see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)) |
| BMU, CMU, DBCAM | Names the app uses for battery data sources; the app does not define them |

## 14. Where to find more

- Questions and answers: [FAQ.md](FAQ.md)
- Help and bug reports: [SUPPORT.md](SUPPORT.md)
- What the app stores and sends: [PRIVACY.md](PRIVACY.md)
- Security and reporting a vulnerability: [SECURITY.md](SECURITY.md)
- Changes per version: [CHANGELOG.md](CHANGELOG.md)
- Building, signing and publishing: [BUILDING.md](BUILDING.md)
- Source status, GPL and third-party notices: [SOURCE_STATUS.md](SOURCE_STATUS.md), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

## 15. Changes made when the Wiki was merged

The former Wiki pages (Installation, Automatic Updates, Bluetooth Setup, Battery Monitoring, Engine, Motors & Climate, Trip Recording & Data Backup, Diagnostics, Vehicle WiFi & Remote) were merged into this guide. Corrections made while merging:

- Screen and setting names were replaced by the names the app uses. For example, the Wiki's "Check for updates at startup" is **Check at start**, "Fast ECU list" is **Quick ECU list**, "System Diagnosis" is **System diagnostics**, "Records" is **Battery records**, and "Battery status (CSV)" and "battery status in JSON" are **battery condition** (CSV and JSON).
- Updates: the app shows a dialog (not a notification) and the repository field is preset.
- WiFi OBD adapters, the Remote tab's own pages, the Performance Monitor, wheel mapping and the OBD console limits were added or described as the app shows them.
- The Wiki's "Calibration" text was reworded: the app's Calibration section holds the app's own settings (current sign, polling rate, speed ratio, PID profile), not changes to the car. The Wiki's caution "Do not change BMU or calibration values" was not carried over, because no function that writes BMU values appears among the app's labels.
- The Wiki's links to a different repository and to a "Troubleshooting" page that does not exist were removed.
- The Wiki's Vehicle WiFi page contained a duplicated block of HTML; only one copy of the content is kept.
- The Wiki's Home page contained only a welcome line and was not carried over.
- The Mitsubishi registration and reset procedures are kept but marked **Not verified**.
