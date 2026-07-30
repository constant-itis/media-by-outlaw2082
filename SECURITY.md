# Security policy

Do not publish vulnerability details in a normal public issue. After the repository enables GitHub Private Vulnerability Reporting, use that channel for security reports.

Include a clear description, affected version or commit, reproduction steps, impact, and any safe proof of concept. Do not attach real private media or personal user files. No response-time commitment is made.

This policy takes effect when private reporting is enabled in the public repository.

## Security architecture

The Electron renderer uses sandboxing, context isolation, disabled Node integration, enabled web security, a restrictive Content Security Policy, and a narrow preload bridge. Main-process IPC handlers validate incoming payloads before filesystem work. Navigation, new windows, and unneeded permission requests are denied. These are defence-in-depth measures, not a guarantee of complete security.

## Dependency audit

An npm dependency audit was performed on 30 July 2026. Reported vulnerabilities were concentrated in build and installation tooling; none was confirmed to be reachable during normal application runtime. This does not mean that the project is free from vulnerabilities. Build dependencies should be updated in a separate, tested task, and builds must not be run from an untrusted modified repository or with untrusted archives. The full raw audit report is not committed because it becomes outdated quickly.
