# FFmpeg and FFprobe

> This document records technical facts and is not legal advice.

## Application code

The application code is GPL-3.0-or-later.

## npm packages

- `ffmpeg-static` 5.3.0 supplies the `ffmpeg.exe` selected by the build.
- `ffmpeg-ffprobe-static` 6.1.1 supplies the `ffprobe.exe` selected by the build. It also contains an unused duplicate `ffmpeg.exe`.

## Actual binaries

The selected FFmpeg and FFprobe binaries report version `6.1.1-essentials_build-www.gyan.dev`. The FFmpeg package's included binary README identifies www.gyan.dev as the Windows build provider, GPL v3, and FFmpeg source commit `e38092ef93`.

The configuration includes `--enable-gpl`, `--enable-version3`, `--enable-libx264`, and `--enable-libx265`; it does not include `--enable-nonfree`. The build is static and declares GPLv3.

## Process invocation

The application starts FFmpeg and FFprobe in separate processes through Node.js `spawn`, passing arguments as an array without a shell. This is an implementation detail, not a legal interpretation.

## Release requirements

Every portable release must include the GPL text, provider information, binary version/configuration, SHA-256 checksums, and source information in `third_party/ffmpeg/`. Provide corresponding FFmpeg source code with the release, or another method that satisfies applicable GPL distribution obligations, and preserve notices for other included libraries. See [RELEASING.md](RELEASING.md).
