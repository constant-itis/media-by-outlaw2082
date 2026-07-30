# Changelog

## Unreleased

### Added

### Changed

### Fixed

### Security

- Enabled renderer sandboxing and explicit secure web preferences.
- Added a restrictive Content Security Policy.
- Added IPC validation and security regression tests.
- Denied unexpected navigation, new windows, and Chromium permission requests.
- Audited npm dependencies on 30 July 2026. Findings were concentrated in build and installation tooling; no vulnerability was confirmed as reachable during normal application runtime. Build-tool updates remain a separate follow-up task.
