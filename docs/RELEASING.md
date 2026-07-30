# Releasing

Do not publish a release if any mandatory licensing or security-testing step is incomplete.

1. Confirm a clean Git status.
2. Run `npm ci`.
3. Run `npm run verify:release`.
4. Start the development application.
5. Test basic operations.
6. Build the portable target.
7. Test the EXE on clean Windows.
8. Test without system FFmpeg.
9. Test paths with Polish characters and spaces.
10. Calculate the EXE SHA-256.
11. Check FFmpeg and FFprobe versions.
12. Check FFmpeg and FFprobe checksums.
13. Include licensing information.
14. Prepare exactly corresponding FFmpeg source material.
15. Create the GitHub Release.
16. Attach the EXE as a Release Asset.
17. Attach checksums.
18. Attach FFmpeg sources or the required source package.
19. Write release notes.
20. Do not push build directories to the repository.
