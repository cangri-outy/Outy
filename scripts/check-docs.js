#!/usr/bin/env node
// Documentation / text consistency checks. No dependencies.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const rd = (p) => fs.readFileSync(path.join(root, p), "utf8");
let errors = 0;
const err = (m) => { console.log("ERROR: " + m); errors++; };

// 1. single source of truth for the version: app/apktool.yml
const ver = (rd("app/apktool.yml").match(/^\s*versionName:\s*['"]?([\d.]+)/m) || [])[1];
if (!ver) err("versionName not found in app/apktool.yml");

// 2. version in update.js and in the About text (i18n.js + index.html fallback)
if (!rd("app/assets/update.js").includes('VERSION = "' + ver + '"')) err("update.js VERSION differs from " + ver);
const i18n = rd("app/assets/i18n.js");
const about = i18n.match(/about:\["OutyDS ([\d.]+)/);
if (!about || about[1] !== ver) err("About text (i18n.js) version differs from " + ver);
if (!rd("app/assets/index.html").includes(">OutyDS " + ver + " ")) err("About fallback text (index.html) version differs from " + ver);

// 3. translations: every entry has non-empty RO and EN, every data-i18n key exists
const body = i18n.slice(i18n.indexOf("const o={") + 8);
let depth = 0, end = 0;
for (let i = 0; i < body.length; i++) { if (body[i] === "{") depth++; else if (body[i] === "}" && --depth === 0) { end = i; break; } }
let table;
try { table = new Function("return " + body.slice(0, end + 1))(); } catch (e) { err("cannot parse i18n table: " + e.message); table = {}; }
for (const [k, v] of Object.entries(table)) {
  if (!Array.isArray(v) || v.length !== 2 || !v[0] || !v[1]) err("i18n key '" + k + "' needs a non-empty [RO, EN] pair");
  else if (/[şţŞŢ]/.test(v[0])) err("i18n key '" + k + "' uses cedilla letters; use comma-below ș/ț");
}
const html = rd("app/assets/index.html");
for (const m of html.matchAll(/data-i18n(?:-[a-z]+)?="([^"]+)"/g)) if (!table[m[1]]) err("index.html uses missing i18n key '" + m[1] + "'");

// 4. documentation must not contain release-status statements that go stale
const docs = fs.readdirSync(root).filter((f) => f.endsWith(".md"));
const stale = /not yet (been )?(released|published)|(has|have) not (yet )?been (released|published)|(1\.9\d|release|tag)[^.]{0,40}unreleased|the unreleased \d|latest published (github )?release (is|at)|still needs to be (created|published)/i;
for (const f of docs) {
  if (f === "CHANGELOG.md") continue; // history
  rd(f).split("\n").forEach((l, i) => { if (stale.test(l)) err(f + ":" + (i + 1) + " release-status wording that can go stale: " + l.trim().slice(0, 80)); });
}

// 5. spelling used consistently in the docs
for (const f of docs) if (/Wi-Fi/.test(rd(f))) err(f + " uses 'Wi-Fi'; the project writes 'WiFi'");

// 6. relative Markdown links must point to existing files
for (const f of docs) {
  for (const m of rd(f).matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)(#[^)]*)?\)/g)) {
    if (!fs.existsSync(path.join(root, m[1]))) err(f + " links to missing file " + m[1]);
  }
}
// 7. source-availability wording: v.1.95 has no application source at its tag, so no document may say
//    that every / each release tag contains the source of its APK.
const sourceClaim = /(every|each) (release )?tag[^.]{0,80}(contains?|points at)[^.]{0,80}source/i;
for (const f of docs) {
  if (f === "CHANGELOG.md") continue;
  rd(f).split("\n").forEach((l, i) => {
    if (sourceClaim.test(l) && !/v\.1\.95/.test(l)) err(f + ":" + (i + 1) + " generic claim that release tags contain the APK source (not true for v.1.95)");
  });
}

// 8. the CHANGELOG marks a release as published with its tag; SOURCE_STATUS.md must then list that tag
const published = [...rd("CHANGELOG.md").matchAll(/^## [\d.]+ \(published as (v\.[\d.]+)/gm)].map((m) => m[1]);
for (const t of published) if (!rd("SOURCE_STATUS.md").includes("`" + t + "`")) err("SOURCE_STATUS.md does not list the tag " + t + " that CHANGELOG.md marks as published");
const tagDate = rd("SOURCE_STATUS.md").match(/Tag status \(checked (\d{4}-\d\d-\d\d)/);
if (!tagDate) err("SOURCE_STATUS.md has no 'Tag status (checked YYYY-MM-DD' line");
else if (new Date(tagDate[1] + "T00:00:00Z") > new Date()) err("SOURCE_STATUS.md tag-status date " + tagDate[1] + " is in the future");

// 9. version statements in the documents must equal the project version
for (const f of docs) {
  if (f === "CHANGELOG.md") continue;
  rd(f).split("\n").forEach((l, i) => {
    for (const m of l.matchAll(/(?:Project version: \*\*|(?:repository|project) files (?:in the repository )?are version |versionName )`?(\d+(?:\.\d+)*)/g)) {
      if (m[1] !== ver) err(f + ":" + (i + 1) + " states version " + m[1] + " but app/apktool.yml has " + ver);
    }
  });
}

// 10. release asset naming must agree between build.sh, BUILDING.md, the release report and the updater
if (!rd("build.sh").includes('OutyDS_${V1}.apk')) err("build.sh no longer names the output OutyDS_<version>.apk");
for (const f of ["build.sh", "BUILDING.md", "app/assets/update.js", ".github/workflows/release-report.yml"]) {
  if (!rd(f).includes("SHA256SUMS")) err(f + " does not mention the SHA256SUMS release asset");
}
for (const m of rd("BUILDING.md").matchAll(/dist\/OutyDS_([\d.]+)\.apk/g)) if (m[1] !== ver) err("BUILDING.md example APK name has version " + m[1] + " but the project is " + ver);

// 11. release tags are written v.X.YY in the documents (not vX.YY)
for (const f of docs) {
  if (f === "CHANGELOG.md") continue;
  rd(f).split("\n").forEach((l, i) => { if (/\bv\d+\.\d+/.test(l.replace(/https?:\/\/\S+/g, ""))) err(f + ":" + (i + 1) + " tag written as vX.YY; the project's tags are v.X.YY"); });
}

// 12. files referenced in backticks must exist: paths containing "/" (relative to the repository root, app/ or
//     .github/workflows) and documentation file names (*.md) outside lines that talk about tags
const exists = (r) => [".", "app", "app/assets", ".github/workflows"].some((b) => fs.existsSync(path.join(root, b, r)));
for (const f of docs) {
  if (f === "CHANGELOG.md") continue; // history
  rd(f).split("\n").forEach((l, i) => {
    for (const m of l.matchAll(/`([A-Za-z0-9_.\/-]+)`/g)) {
      const ref = m[1];
      const isPath = ref.includes("/") && /^(app|scripts|tests|data|\.github)\//.test(ref);
      const isDoc = /^[A-Z][A-Z_]*\.md$/.test(ref) && !/tag/i.test(l);
      if ((isPath || isDoc) && !exists(ref)) err(f + ":" + (i + 1) + " mentions `" + ref + "` which does not exist in the repository");
    }
  });
}

// 13. compatibility claim: model-year range must be the same everywhere it is stated
const yearSrc = { "readme.md": rd("readme.md"), "FAQ.md": rd("FAQ.md"), "i18n.js (About)": (i18n.match(/about:\[[^\]]*\]/) || [""])[0] };
for (const [f, t] of Object.entries(yearSrc)) {
  for (const m of t.matchAll(/(20\d\d)(?:–|\\u2013|-)(20\d\d)/g)) if (m[1] !== "2013" || m[2] !== "2018") err(f + " states model years " + m[0] + "; the targeted range is 2013–2018");
}

// 14. naming: OutyDS is the application, Outy the repository
for (const f of docs) {
  rd(f).split("\n").forEach((l, i) => { if (/OutyDS (repository|repo)\b|\bOuty (app|application)\b/i.test(l)) err(f + ":" + (i + 1) + " naming: use 'OutyDS' for the application and 'Outy' for the repository"); });
}

// 15. Wiki links: the Wiki exists (checked 2026-11-29), but only these pages were seen there. A link to any other
//     page must be added here on purpose after checking that the page exists. No network access is used.
const wikiPages = new Set(["wiki", "wiki/Installation", "wiki/Automatic-Updates"]);
for (const f of docs) {
  rd(f).split("\n").forEach((l, i) => {
    for (const m of l.matchAll(/github\.com\/cangri-outy\/Outy\/(wiki(?:\/[^\s)\]]*)?)/g)) {
      if (!wikiPages.has(m[1].replace(/\/$/, ""))) err(f + ":" + (i + 1) + " links to Wiki page '" + m[1] + "' that is not in the list of known pages (scripts/check-docs.js)");
    }
  });
}

// 16. real-vehicle testing claims: the Remote tab's heating/cooling commands were attempted on a real car and did not
//     work successfully; no document may say that nothing else was tested, and the main documents must say so.
for (const f of docs) {
  if (f === "CHANGELOG.md") continue;
  if (/nothing else has been tested on a real vehicle/i.test(rd(f))) err(f + " says nothing else was tested on a real vehicle; the Remote tab commands were attempted and did not work");
}
for (const f of ["readme.md", "FAQ.md", "SOURCE_STATUS.md"]) {
  if (!/attempted on[^.]{0,80}did \**not\**\s+work successfully/i.test(rd(f))) err(f + " must state that the Remote tab heating/cooling commands were attempted on a real vehicle and did not work successfully");
}

// 17. translation claims in the CHANGELOG: the "completed" list must not call native messages translated and
//     English-only in the same sentence
for (const l of rd("CHANGELOG.md").split("\n")) {
  if (/^- Translations completed/.test(l) && /English-only native/i.test(l)) err("CHANGELOG.md: translation entry lists 'English-only native' messages inside the completed list; state them separately as not translated");
}

// 18. verification dates: no "checked/verified/reviewed YYYY-MM-DD" in the future, and no certificate statement that
//     names v.1.97 with a date before its publication on 2026-11-28 (Releases page)
const v197 = new Date("2026-11-28T00:00:00Z");
for (const f of docs) {
  rd(f).split("\n").forEach((l, i) => {
    for (const sent of l.split(/(?<=[.;])\s+/)) {
      for (const m of sent.matchAll(/(?:checked|verified|reviewed|run)[^.()]{0,40}?(\d{4}-\d\d-\d\d)/gi)) {
        const d = new Date(m[1] + "T00:00:00Z");
        if (d > new Date()) err(f + ":" + (i + 1) + " date " + m[1] + " is in the future");
        if (f !== "CHANGELOG.md" && /v\.1\.97/.test(sent) && /certificate/i.test(sent) && d < v197) err(f + ":" + (i + 1) + " certificate check of v.1.97 dated " + m[1] + ", before its publication on 2026-11-28");
      }
    }
  });
}

// 19. release-report workflow: the metadata step must not be described as a check "against the tagged source",
//     and the separate payload comparison step must exist and exclude only the signature directory
const rr = rd(".github/workflows/release-report.yml");
if (/Verify release assets against the tagged source/.test(rr)) err("release-report.yml: step name implies source/binary equivalence that the step does not check");
if (!/Verify release metadata, checksum and tagged repository checks/.test(rr)) err("release-report.yml: metadata step name changed or missing");
if (!/Pre-tag comparison - rebuild from current main and compare the APK payload/.test(rr) || !/META-INF\//.test(rr)) err("release-report.yml: payload comparison step missing");

// 20. CI artifacts: the artifact name must match what is uploaded (only dist/SHA256SUMS = checksum only, no APK)
const ci = rd(".github/workflows/ci.yml");
for (const m of ci.matchAll(/upload-artifact@[^\n]*\n\s*(?:with:\s*\n)?\s*name:\s*(\S+)\s*\n\s*path:\s*([^\n]+)/g)) {
  const [, name, p] = m, hasApk = /\.apk/i.test(p);
  if (!hasApk && !/checksum/i.test(name)) err("ci.yml: artifact '" + name + "' uploads only '" + p.trim() + "' but its name does not say so");
  if (!hasApk && /apk|signed|test-build/i.test(name.replace(/no-apk/i, ""))) err("ci.yml: artifact '" + name + "' suggests an APK but uploads only '" + p.trim() + "'");
  if (hasApk && !/not-official|throwaway|test-key/i.test(name)) err("ci.yml: artifact '" + name + "' contains an APK signed with a CI key; its name must say it is not official");
}

// 21. third-party notices: Android platform and WebView must not be grouped under one licence
for (const l of rd("THIRD_PARTY_NOTICES.md").split("\n")) {
  if (/^\|\s*Android/.test(l) && (/Apache-2\.0/.test(l) || !/not bundled/i.test(l))) err("THIRD_PARTY_NOTICES.md: Android/WebView row must not assign one licence and must say it is not bundled: " + l.slice(0, 60));
}

if (errors) { console.log(errors + " problem(s)"); process.exit(1); }
console.log("docs/text checks passed (version " + ver + ", " + Object.keys(table).length + " translations)");
