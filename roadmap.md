# Repository app import

## Sharebility remaining-post sweep
- [ ] Reconcile every download sitemap URL against all source URL fields in the merged JSON.
- [ ] Extract missing posts with rate limiting and checkpoints; distinguish verified files, external links and unresolved records.
- [ ] Save a versioned merged JSON and confirm coverage without claiming every post has a working attachment.

## Playback improvements
- [ ] Pause any playing movie or TV channel when radio or music starts.
- [ ] Remove the station website link and keep the compact audio panel above bottom navigation.
- [ ] Add native Picture-in-Picture and lock-screen controls to persistent video.
- [ ] Test media switching, phone sizing, Picture-in-Picture wiring and focused regressions.
- [x] Keep the floating video header opaque across modules and restore audio control styling in the Library.
- [x] Verify both styling fixes through real cross-page playback on phone and desktop, audio menus, and four focused player tests.
- [x] Keep the compact video in the native top layer above navigation, ads and document viewers.
- [x] Preserve one movie/live-TV instance during minimisation and expansion.
- [x] Make Back minimise the audio dialog without navigating or stopping playback.
- [x] Verify real movie minimisation/expansion and 20 focused regression tests; live-TV continuity and audio Back covered by tests.

- [x] Copy the complete application, catalogs, files, styles and tests.
- [x] Install missing packages.
- [x] Run the migrated tests and confirm the build.
- [x] Verify the library, documents and search on desktop and phone.
- [x] Verify radio, movie and live-TV playback.
- [x] Verify the sitemap and movie-data endpoint behavior.
- [ ] Optional online movie details — waiting on the existing TMDB API key, which the user skipped.
- [ ] Publish and choose the final domain — waiting on the user.
