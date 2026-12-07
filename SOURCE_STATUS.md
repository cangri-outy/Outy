# Source status and known limitations

## What the repository contains
- `app/` is an **apktool project** (smali, resources, manifest, assets). `./build.sh` rebuilds the APK from it
- There is **no original Java/Kotlin source**. The app's native part exists in this repository only as smali.

## Where the code comes
- **OBD part:** written from scratch for this project directly in the files of this repository (smali, JavaScript, HTML).
 No separate original Java/Kotlin or Gradle project exists for it; these repository files are the form it is edited in.

- **WiFi / Remote part:** derived from phev2mqtt by buxtronix (GPL-3.0). The original upstream source is at https://github.com/buxtronix/phev2mqtt. See `THIRD_PARTY_NOTICES.md` for which files are derived from it.

## Remote tab
Remote heating/cooling commands were attempted on a real 2016 vehicle and did not work successfully.

## Tags
Tag status (checked 2026-11-28): `v.1.95` contains only the readme files, so `OutyDS_1.95.apk` has no matching source. `v.1.96` and `v.1.97` contain the Apktool project of their APKs. `v.1.98` points at commit `b188ebb`, which holds the 1.97 source, so the published `OutyDS_1.98.apk` does not match the source at that tag; the 1.98 source is on `main` (checked 2026-12-07: the payload built from `main` equals the published APK in all 29 entries outside `META-INF/`).

Project version: **1.98** (`app/apktool.yml`). The current release is the one shown on the [Releases page](https://github.com/cangri-outy/Outy/releases).
