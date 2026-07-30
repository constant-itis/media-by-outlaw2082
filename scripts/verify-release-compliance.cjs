const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
let failures = 0;
let warnings = 0;
const requiredFiles = [
  "LICENSE", "COPYRIGHT.md", "README.md", "README.pl.md", "CONTRIBUTING.md",
  "CODE_OF_CONDUCT.md", "SECURITY.md", "CHANGELOG.md", "THIRD_PARTY_NOTICES.md", "ASSETS.md",
  "docs/ARCHITECTURE.md", "docs/BUILDING.md", "docs/FFMPEG.md", "docs/RELEASING.md",
  "third_party/ffmpeg/LICENSE-GPL-3.0.txt", "third_party/ffmpeg/BUILD_INFO.txt",
  "third_party/ffmpeg/SOURCE.md", "third_party/ffmpeg/BINARIES.sha256", "third_party/ffmpeg/README.md"
];

function report(kind, message) {
  console.log(`[${kind}] ${message}`);
  if (kind === "FAIL") failures += 1;
  if (kind === "WARN") warnings += 1;
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function sha256(relativePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(path.join(root, relativePath))).digest("hex").toUpperCase();
}

for (const relativePath of requiredFiles) {
  if (fs.existsSync(path.join(root, relativePath))) report("PASS", `Required file exists: ${relativePath}`);
  else report("FAIL", `Missing required file: ${relativePath}`);
}

let packageJson;
try {
  packageJson = JSON.parse(read("package.json"));
  report(packageJson.license === "GPL-3.0-or-later" ? "PASS" : "FAIL", "package.json license is GPL-3.0-or-later");
  const resources = packageJson.build?.extraResources || [];
  const hasFfmpegDocs = resources.some((entry) => entry.from === "third_party/ffmpeg" && entry.to === "licenses/ffmpeg");
  const hasNotices = resources.some((entry) => entry.from === "THIRD_PARTY_NOTICES.md" && entry.to === "licenses/THIRD_PARTY_NOTICES.md");
  report(hasFfmpegDocs && hasNotices ? "PASS" : "FAIL", "electron-builder copies required license resources");
} catch (error) {
  report("FAIL", `Cannot read package.json: ${error.message}`);
}

const binaries = {
  "ffmpeg.exe": "node_modules/ffmpeg-static/ffmpeg.exe",
  "ffprobe.exe": "node_modules/ffmpeg-ffprobe-static/ffprobe.exe"
};
let expectedHashes = {};
try {
  for (const line of read("third_party/ffmpeg/BINARIES.sha256").split(/\r?\n/)) {
    const match = line.match(/^([A-Fa-f0-9]{64})\s{2}(.+)$/);
    if (match) expectedHashes[match[2]] = match[1].toUpperCase();
  }
} catch (error) {
  report("FAIL", `Cannot read checksum file: ${error.message}`);
}

for (const [name, relativePath] of Object.entries(binaries)) {
  if (!fs.existsSync(path.join(root, relativePath))) {
    report("FAIL", `Missing binary: ${relativePath}`);
    continue;
  }
  const actual = sha256(relativePath);
  report(actual === expectedHashes[name] ? "PASS" : "FAIL", `${name} checksum matches BINARIES.sha256`);
}

const git = spawnSync("git", ["ls-files"], { cwd: root, encoding: "utf8", shell: false });
if (git.error || git.status !== 0) {
  report("FAIL", "Unable to read tracked files with git ls-files");
} else {
  const tracked = git.stdout.split(/\r?\n/).filter(Boolean);
  const forbidden = tracked.filter((file) => (
    /^(node_modules|release-portable|dist|win-unpacked|\.playwright-mcp|tmp_test)\//.test(file) ||
    /(^|\/)\.env(?:\.|$)/.test(file) || /\.log$/i.test(file) ||
    (/\.exe$/i.test(file) && !/^approved-assets\//.test(file))
  ));
  report(forbidden.length ? "FAIL" : "PASS", forbidden.length ? `Forbidden tracked files: ${forbidden.join(", ")}` : "No forbidden tracked files");

  for (const file of tracked) {
    const absolute = path.join(root, file);
    if (!fs.existsSync(absolute) || fs.statSync(absolute).size > 1024 * 1024) continue;
    if (/\.(exe|png|jpg|jpeg|gif|webp|ico|mp4|mp3|wav)$/i.test(file)) continue;
    try {
      if (fs.readFileSync(absolute, "utf8").includes("C:\\Users\\")) report("FAIL", `Windows author path found in: ${file}`);
    } catch {
      report("WARN", `Skipped unreadable text candidate: ${file}`);
    }
  }
}

if (warnings) console.log(`[WARN] ${warnings} warning(s) require review.`);
console.log(failures ? `[FAIL] ${failures} compliance check(s) failed.` : "[PASS] Release compliance checks passed.");
process.exitCode = failures ? 1 : 0;
