# Contributing

## Environment

Use Windows, Node.js, npm, and the lockfile-managed dependency set. Create a reproducible environment with `npm ci`, not `npm install`.

## Workflow

1. Create a focused branch from the current development branch.
2. Make a small, single-purpose change.
3. Run relevant checks: `npm run lint`, `npm run test:layout` when UI layout is affected, and `npm run verify:release` when release files change.
4. Build with `npm run build:portable` only when a build is needed; do not commit its output.
5. Open a pull request using the repository template and describe tests actually performed.

Use descriptive commit messages and keep commits focused. Do not commit `node_modules`, EXE files, build output, logs, private data, or local test artifacts.

Do not add a binary without documented source and license. Changes to FFmpeg versions, binaries, packaging, arguments, or licensing must update the relevant notices, hashes, source information, and release documentation.

By contributing, you agree that your contribution is provided under GPL-3.0-or-later.

## Icon assets

Do not reuse ico.png, favicon.svg, or build-resources/app-icon.ico in a fork unless you have separate permission from Outlaw2082. These are exclusive copyrighted assets with all rights reserved and are excluded from the GPL-covered source code; replace them in forks by default.

New icons, logos, graphics, and branding materials require a clear author and license declaration. A pull request must not replace project branding with third-party materials without explicit authorization.
