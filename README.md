# Media by Outlaw 2082

Media by Outlaw 2082 is a Windows desktop application for local media processing. It uses Electron for the interface and FFmpeg/FFprobe for video, audio, and image operations.

## Language

The primary technical documentation is in English. A complete Polish version is available in [README.pl.md](README.pl.md).

## Features

### Video

- Convert video formats and codecs, resize, trim, rotate/flip, change speed, create GIF/WebP, remove or extract audio, add a watermark, adjust colour/black-and-white appearance, and burn SRT/VTT/ASS subtitles.

### Audio

- Convert audio, trim recordings, change speed, adjust channels/fades, extract audio tracks, and edit supported audio metadata and cover art.

### Images

- Resize and convert images, crop to an aspect ratio, rotate/flip, apply black-and-white effects, and adjust sharpness or blur.

## Screenshot

![Media by Outlaw 2082 main window](docs/images/media-by-outlaw2082-main-window.png)

## Requirements

- Windows is the supported target platform.
- Development requires Node.js and npm. No minimum Node.js version is declared yet.
- A portable release bundles FFmpeg and FFprobe, so users should not need a system-wide FFmpeg installation.

## Development setup

```powershell
git clone <repository-url>
cd media-by-outlaw2082
npm ci
npm start
```

## Building

Available scripts include `npm start`, `npm run lint`, `npm run test:layout`, `npm run verify:release`, `npm run clean:portable`, `npm run build:portable`, `npm run pack`, and `npm run dist`.

`BUDUJ_PORTABLE.bat` runs dependency installation followed by `npm run build:portable`. For reproducible development environments, prefer `npm ci` before building. The portable artifact is produced in `dist/` and copied to `release-portable/`. Build artifacts must not be committed.

## Portable release

The intended release is one portable EXE. The current configuration does not sign the executable, so Windows SmartScreen may show a warning. Releases must be published as release assets, never committed to Git history.

## FFmpeg and licensing

The application uses `ffmpeg-static` 5.3.0 for `ffmpeg.exe` and `ffmpeg-ffprobe-static` 6.1.1 for `ffprobe.exe`. The installed binaries report FFmpeg/FFprobe 6.1.1 essentials builds from [www.gyan.dev](https://www.gyan.dev/ffmpeg/builds/) and GPLv3 configuration. See [docs/FFMPEG.md](docs/FFMPEG.md).

The application code is GPL-3.0-or-later; third-party components keep their own licenses. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Security

See [SECURITY.md](SECURITY.md) for the vulnerability-reporting policy.

## Contributing

Bug reports and feature proposals are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under GPL-3.0-or-later. Dependencies and bundled binaries retain their own licenses.

## Project status

Media by Outlaw 2082 v1.0.0 is a complete and working Windows application. The portable build has been tested and is regularly used by its author.

Bug reports and feature suggestions are welcome through GitHub Issues. The project currently has no fixed public roadmap, and submitting a suggestion does not guarantee its implementation.

## Icon assets

The files ico.png, favicon.svg, and build-resources/app-icon.ico are exclusive copyrighted works of Outlaw2082. All rights are reserved; they are excluded from the GPL-covered source code. Forks must replace these icons or obtain separate permission from Outlaw2082 before use or redistribution.
