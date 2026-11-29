# Building OutyDS

OutyDS is free and open-source software distributed under GNU GPL-3.0. Donations are voluntary and help support continued development. Support is provided on a best-effort basis, without guaranteed response times, fixes, updates or compatibility.

## What this repository is
An **Apktool project** (`app/`): `AndroidManifest.xml`, `apktool.yml`, decompiled **Smali** (`app/smali/`), WebView application files (`app/assets/`) and Android resources (`app/res/`). There is **no original Java/Kotlin source tree**. See [SOURCE_STATUS.md](SOURCE_STATUS.md).

## Project facts
- Package name: `ro.outyds.app`
- Project version: **1.97**, versionCode 101 (`app/apktool.yml`). The current release is the one shown on the [Releases page](https://github.com/cangri-outy/Outy/releases); the tags `v.1.96` and `v.1.97` point at commits that contain the Apktool project of the corresponding APK (checked 2026-11-28), but the tag `v.1.95` does **not** contain the source of its APK (documented source-availability gap, see [SOURCE_STATUS.md](SOURCE_STATUS.md)). Release status is not otherwise repeated in this file so that it cannot become outdated.

## Requirements
Java 11+ and `curl`. `build.sh` downloads and checks the tools:

| Tool | Version | SHA-256 |
|---|---|---|
| Apktool | 2.10.0 | `c0350abbab5314248dfe2ee0c907def4edd14f6faef1f5d372d3d4abd28f0431` |
| uber-apk-signer | 1.3.0 | `e1299fd6fcf4da527dd53735b56127e8ea922a321128123b9c32d619bba1d835` |

The script stops if a checksum does not match. It also stops if the version in `app/apktool.yml` and `app/assets/update.js` differ, or if `versionCode` in `app/apktool.yml` is not a number.

## Build
```
KS=/path/outyds.jks KS_ALIAS=outyds KS_PASS=... ./build.sh
```
Output: `dist/OutyDS_<version>.apk` (e.g. `dist/OutyDS_1.97.apk`). The script also writes **`dist/SHA256SUMS`** locally (`sha256sum` of the APK). It is generated on your machine and is not stored in the repository.

## Release checksum
When a release is published, attach `SHA256SUMS` to the **GitHub Release** next to the APK. The file refers to the APK by its file name, so the checksum is only valid if the APK keeps the name it had when the file was generated (rename before generating, or regenerate).

## Signing key and updates
- **Never commit the keystore.**
- Android only installs an update over an existing installation if the APK has the same package name and is signed with the **same original signing key**.
- **A newly generated signing key cannot update an existing installation.** Users would have to uninstall first, which deletes the app's data.
- The signing certificate of the APKs attached to the releases v.1.95, v.1.96 and v.1.97 has SHA-256 `b78b45c953b03302d941797170215f6a9f45b1c46c5a923cc2c28de0a241c372`. Evidence: on 2026-11-29 the three APKs were downloaded from the Releases page and their signatures verified with uber-apk-signer 1.3.0 (all three show this certificate); for v.1.97 the release-report workflow run of 2026-11-28 reported the same certificate. The keystore that the maintainer builds with shows the same certificate (checked 2026-11-29).
- Android installs an update over an existing installation only if the package name and the signing certificate are the same (the in-app updater also requires a higher versionCode). An APK signed with that keystore therefore meets the certificate condition for all three versions. No update installation over any of them was tested as part of this check.
- If that key is ever lost, no update can be installed over existing installations. The release-report workflow compares the APK's certificate with this fingerprint, which is pinned in the workflow.
- Signed APK files are not bit-for-bit reproducible (the signature differs between builds), so the APK checksum cannot be reproduced by rebuilding. The payload can be compared instead: on 2026-11-29 an unsigned APK was built with Apktool 2.10.0 from the tags `v.1.96` and `v.1.97` and every ZIP entry outside `META-INF/` had the same content as in the published APK (ZIP metadata and signatures were not compared). The release-report workflow runs the same comparison for the verified tag.

## In-app updates
OutyDS checks `https://api.github.com/repos/<owner>/<repo>/releases/latest` (Settings > Updates; default repository `cangri-outy/Outy`). To publish an update: bump `versionCode`/`versionName` in `app/apktool.yml` and `VERSION` in `app/assets/update.js`, build, sign with the same keystore, then create a GitHub Release tagged like `v.X.YY` with the signed `.apk` and `SHA256SUMS` attached. Public repositories only. Releases must therefore include a `SHA256SUMS` asset next to the APK. Before the installer is opened, the app checks the downloaded APK: its SHA-256 against `SHA256SUMS`, same package name, higher `versionCode` and the same signing certificate as the installed app (the file is downloaded to the app's private folder and deleted if the check fails). Because of the certificate check, updates must be signed with the same keystore as the installed version.

## Notes
- Internal storage keys stay `outy.*` for compatibility with existing exports.
- License: GPL-3.0 (`LICENSE`). Third-party notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Unofficial, not affiliated with Mitsubishi Motors.
