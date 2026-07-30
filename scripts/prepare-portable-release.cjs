const fs = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const distExe = path.join(root, "dist", "Media by Outlaw2082.exe");
const releaseDir = path.join(root, "release-portable");
const releaseExe = path.join(releaseDir, "Media by Outlaw2082.exe");
const readmePath = path.join(releaseDir, "README.txt");

const readme = [
  "Media by Outlaw 2082",
  "",
  "Wersja portable dla Windows.",
  "Uruchom przez plik:",
  "Media by Outlaw2082.exe",
  ""
].join("\r\n");

(async () => {
  await fs.mkdir(releaseDir, { recursive: true });
  await fs.copyFile(distExe, releaseExe);
  await fs.writeFile(readmePath, readme, "utf8");

  const stats = await fs.stat(releaseExe);
  console.log(`portable exe: ${releaseExe}`);
  console.log(`size: ${stats.size} bytes`);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
