# FFmpeg release materials

This directory exists to keep technical and licensing information for the FFmpeg binaries bundled with the application.

- `ffmpeg.exe` comes from `ffmpeg-static` and is copied to `resources/bin/ffmpeg.exe`.
- `ffprobe.exe` comes from `ffmpeg-ffprobe-static` and is copied to `resources/bin/ffprobe.exe`.
- The directory does not contain the binaries themselves.

The GPL text, build information, source information, and checksums must be included in the distribution through electron-builder. For each public release, publish corresponding FFmpeg source material as a separate release asset rather than committing it to the main repository.
