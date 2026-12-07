# Building OutyDS

OutyDS is free and open-source software distributed under GNU GPL-3.0. Donations are voluntary and help support continued development. Support is provided on a best-effort basis, without guaranteed response times, fixes, updates or compatibility.

## What this repository is
An **Apktool project** (`app/`): `AndroidManifest.xml`, `apktool.yml`, decompiled **Smali** (`app/smali/`), WebView application files (`app/assets/`) and Android resources (`app/res/`). There is **no original Java/Kotlin source tree**. See [SOURCE_STATUS.md](SOURCE_STATUS.md).

## Project facts
- Package name: `ro.outyds.app`
- Project version: **1.98**, versionCode 102 (`app/apktool.yml`). The current release is the one shown on the [Releases page](https://github.com/cangri-outy/Outy/releases); the tags `v.1.96` and `v.1.97` point at commits that contain the Apktool project of the corresponding APK (checked 2026-11-28), but the tag `v.1.95` does **not** contain the source of its APK (documented source-availability gap, see [SOURCE_STATUS.md](SOURCE_STATUS.md)). Release status is not otherwise repeated in this file so that it cannot become outdated.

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
Output: `dist/OutyDS_<version>.apk` (e.g. `dist/OutyDS_1.98.apk`). The script also writes **`dist/SHA256SUMS`** locally (`sha256sum` of the APK). It is generated on your machine and is not stored in the repository.

## In-app updates
OutyDS checks `https://api.github.com/repos/<owner>/<repo>/releases/latest` (Settings > Updates; default repository `cangri-outy/Outy`).

## Notes
- License: GPL-3.0 (`LICENSE`). Third-party notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Unofficial, not affiliated with Mitsubishi Motors.
