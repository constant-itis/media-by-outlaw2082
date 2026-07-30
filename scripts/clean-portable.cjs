const fs = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const artifactDirs = [
  "dist",
  "release",
  "release-portable",
  "portable-build",
  "portable-final"
];

function isInsideRoot(targetPath) {
  const relative = path.relative(root, targetPath);
  return relative && !relative.startsWith("..") && !path.isAbsolute(relative);
}

async function removeArtifactDir(dirName) {
  const targetPath = path.resolve(root, dirName);
  if (!isInsideRoot(targetPath)) {
    throw new Error(`Refusing to remove a path outside project root: ${targetPath}`);
  }

  await fs.rm(targetPath, { recursive: true, force: true });
  console.log(`removed ${dirName}/`);
}

(async () => {
  for (const dirName of artifactDirs) {
    await removeArtifactDir(dirName);
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
