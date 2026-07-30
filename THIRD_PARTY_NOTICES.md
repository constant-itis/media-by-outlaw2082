# Third-party notices

External components retain their own licenses. This is a notice for direct dependencies and development dependencies only; it is not a complete audit of transitive dependencies.

| Package | Locked version | Declared license | Role |
|---|---:|---|---|
| `cropperjs` | 1.6.2 | MIT | Image cropping interface. |
| `ffmpeg-static` | 5.3.0 | GPL-3.0-or-later | Source of the bundled `ffmpeg.exe`. |
| `ffmpeg-ffprobe-static` | 6.1.1 | GPL-3.0-or-later | Source of the bundled `ffprobe.exe`; also installs an unused duplicate `ffmpeg.exe`. |
| `@eslint/js` | 9.39.1 | MIT | ESLint configuration. |
| `electron` | 41.2.0 | MIT | Desktop runtime. |
| `electron-builder` | 26.8.1 | MIT | Windows portable packaging. |
| `eslint` | 9.39.4 | MIT | Static analysis. |
| `globals` | 16.4.0 | MIT | ESLint globals. |

## Electron

Electron is used as the desktop runtime and declares the MIT license in its installed package metadata.

## Cropper.js

Cropper.js provides image-cropping UI functionality and declares the MIT license.

## electron-builder

electron-builder packages the portable Windows application and declares the MIT license.

## FFmpeg packages and binaries

The application bundles binaries described in [third_party/ffmpeg/README.md](third_party/ffmpeg/README.md). See [docs/FFMPEG.md](docs/FFMPEG.md) for technical and distribution information.
