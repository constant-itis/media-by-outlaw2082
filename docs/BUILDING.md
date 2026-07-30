# Building

## Requirements

Development and packaging target Windows. Use the Node.js and npm versions available in the project environment; no project-level minimum Node.js version is declared yet.

## Install and run

```powershell
npm ci
npm start
```

## Scripts

- `npm start` — starts Electron in development mode.
- `npm run lint` — runs ESLint.
- `npm run test:layout` — runs the Electron layout smoke test.
- `npm run verify:release` — checks release documentation, checksums, and tracked-file policy.
- `npm run clean:portable` — removes configured build artifact directories.
- `npm run build:portable` — cleans artifacts, runs electron-builder for the Windows portable target, then copies the EXE to `release-portable/`.
- `npm run pack` — creates an unpacked electron-builder output.
- `npm run dist` — aliases `npm run build:portable`.

`BUDUJ_PORTABLE.bat` invokes dependency installation and then `npm run build:portable`; contributors should use `npm ci` for reproducible setup.

## Packaging

electron-builder is configured for the `portable` Windows target. It packages FFmpeg and FFprobe into `resources/bin/`, copies FFmpeg compliance files to `resources/licenses/ffmpeg/`, and copies third-party notices to `resources/licenses/THIRD_PARTY_NOTICES.md`.

The portable EXE is not code-signed (`signAndEditExecutable: false`), so SmartScreen may warn users. Do not commit `dist/`, `release-portable/`, unpacked directories, or EXE files.

## Verification

Before a release, run `npm run verify:release`, calculate the EXE SHA-256, inspect the bundled license files, and test the output on a clean Windows system without a system FFmpeg installation. Test file paths containing spaces and Polish characters.

## Dependency audit

The npm dependency audit performed on 30 July 2026 reported vulnerabilities mainly in build and installation tooling. None was confirmed to be reachable during normal application runtime, but this is not a guarantee that the project is vulnerability-free. Update build dependencies in a separate, fully tested task. Do not build from an untrusted modified repository or with untrusted archives. Raw audit output is intentionally not committed because it becomes outdated quickly.
