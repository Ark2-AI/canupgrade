# Immich upstream notes

Fetched 2026-12-12T20:26:32.863Z. Cite the Source URL of the section you used, never this file.

## https://github.com/immich-app/immich

### v4.0.0-rc.1 (pre-release) - 2026-12-07
Source: https://github.com/immich-app/immich/releases/tag/v4.0.0-rc.1

# v4.0.0-rc.1

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the second release candidate of our next major version; `v4.0.0-rc.1`! Notably, this RC fixes multiple issues around Postgres 19, as well as some additional breaking API changes. Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

https://pr-1048.dev.immich.app/blog/v4.0.0-release

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v4.0.0-rc.1
```

or

```
IMMICH_VERSION=v4-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed
### 🚨 Breaking Changes
* chore!: remove "me" album user shortcut by @timonrieger in https://github.com/immich-app/immich/pull/33874
* chore!: remove deprecated deviceId and deviceAssetId by @timonrieger in https://github.com/immich-app/immich/pull/33871
* fix(server)!: reject empty passwords by @timonrieger in https://github.com/immich-app/immich/pull/33870
### 🌟 Enhancements
* feat(server): setup complete flag by @danieldietzler in https://github.com/immich-app/immich/pull/33923
### 🐛 Bug fixes
* fix: enum schema check by @danieldietzler in https://github.com/immich-app/immich/pull/33917

**Full Changelog**: https://github.com/immich-app/immich/compare/v4.0.0-rc.0...v4.0.0-rc.1

### v4.0.0-rc.0 (pre-release) - 2026-12-04
Source: https://github.com/immich-app/immich/releases/tag/v4.0.0-rc.0

# v4.0.0-rc.0

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the first release candidate of our next major version; `v4.0.0-rc.0`! Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

https://pr-1048.dev.immich.app/blog/v4.0.0-release

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v4.0.0-rc.0
```

or

```
IMMICH_VERSION=v4-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed
### 🚨 Breaking Changes
* fix!: strict birthdate validation by @danieldietzler in https://github.com/immich-app/immich/pull/33250
* fix(server): default shared links to not allow uploads by @bo0tzz in https://github.com/immich-app/immich/pull/32622
* fix(server): mark jobs as failed when handler throws (#32815) by @tech00exploere in https://github.com/immich-app/immich/pull/32860
* feat!: nullable empty string fields by @jrasm91 in https://github.com/immich-app/immich/pull/33520
* chore(server)!: remove deprecated items by @danieldietzler in https://github.com/immich-app/immich/pull/33591
* fix(server)!: only accept form bodies on endpoints that need them by @bo0tzz in https://github.com/immich-app/immich/pull/33705
* feat(server)!: layered config sources by @jrasm91 in https://github.com/immich-app/immich/pull/33633
* chore!: make PATCH the default in the sdk for updateAdminConfig by @danieldietzler in https://github.com/immich-app/immich/pull/33780
* feat(server)!: enable helmet by default by @bo0tzz in https://github.com/immich-app/immich/pull/33837
### 🔒 Security
* fix(server): reject cross-origin requests that use the session cookie by @bo0tzz in https://github.com/immich-app/immich/pull/33288
* fix(server): redact credentials in request logs by @bo0tzz in https://github.com/immich-app/immich/pull/33682
### 🚀 Features
* feat(mobile): login with passkey by @santoshakil in https://github.com/immich-app/immich/pull/32782
* feat(mobile): avif decoder by @santoshakil in https://github.com/immich-app/immich/pull/32809
* feat: filter by GPS coordinates in geolocation utility by @yoshovski in https://github.com/immich-app/immich/pull/22227
* feat(server): use libvips directly for HDR previews by @mertalev in https://github.com/immich-app/immich/pull/33735
* feat(server): ultra hdr images by @mertalev in https://github.com/immich-app/immich/pull/33757
* feat(server): config environment variables by @jrasm91 in https://github.com/immich-app/immich/pull/33636
* feat: per-setting config locks by @jrasm91 in https://github.com/immich-app/immich/pull/33640
* feat(web): tag bulk update by @jorbrock in https://github.com/immich-app/immich/pull/28570
* feat(server): run futo backups across multiple api workers by @nutgood in https://github.com/immich-app/immich/pull/33820
* feat: hdr previews for camera raws by @mertalev in https://github.com/immich-app/immich/pull/33810
* feat: support pinning albums to top of list by @aweeri in https://github.com/immich-app/immich/pull/30893
* feat: Apprise notifications by @caronc in https://github.com/immich-app/immich/pull/32605
* feat: unhide FUTO Backups by @nutgood in https://github.com/immich-app/immich/pull/33864
### 🌟 Enhancements
* feat(mobile): passkeys page with new passkey by @santoshakil in https://github.com/immich-app/immich/pull/32781
* feat(mobile): list passkeys by @santoshakil in https://github.com/immich-app/immich/pull/32783
* feat(mobile): rename passkeys by @santoshakil in https://github.com/immich-app/immich/pull/32784
* feat(mobile): delete passkeys by @santoshakil in https://github.com/immich-app/immich/pull/32785
* feat(server): count finished jobs per queue in telemetry by @kevinpark1217 in https://github.com/immich-app/immich/pull/33025
* feat(server): thumbnail effort by @mertalev in https://github.com/immich-app/immich/pull/33335
* feat: workflow tag filter children matching by @danieldietzler in https://github.com/immich-app/immich/pull/33213
* perf(mobile): leaner thumbnail tiles by @mertalev in https://github.com/immich-app/immich/pull/33378
* feat: add 360p thumbnail resolution by @mertalev in https://github.com/immich-app/immich/pull/33376
* fix(server): preserve library filenames in downloads by @dkleber89 in https://github.com/immich-app/immich/pull/32853
* chore(mobile): remove swipe to delete album by @alextran1502 in https://github.com/immich-app/immich/pull/33581
* perf(server): scan libraries with walkrs by @jrasm91 in https://github.com/immich-app/immich/pull/33527
* feat(web): add none rating search by @dschodits in https://github.com/immich-app/immich/pull/33594
* feat(mobile): passkeys through the server's web page by @santoshakil in https://github.com/immich-app/immich/pull/33453
* feat(server): per-property config locks by @jrasm91 in https://github.com/immich-app/immich/pull/33634
* feat(ui): show personal storage usage for unlimited quotas by @0xshuzo in https://github.com/immich-app/immich/pull/31888
* feat(server): keyset cursor pagination by @timonrieger in https://github.com/immich-app/immich/pull/32458
* feat(server): change default to `ViT-B-16-SigLIP2__webli` for new instances by @mertalev in https://github.com/immich-app/immich/pull/33842
* feat(server): memory-efficient vector indexing by @mertalev in https://github.com/immich-app/immich/pull/33836
### 🐛 Bug fixes
* fix(server): convert to nv12 before hwupload for VAAPI with software decoding by @arno0392 in https://github.com/immich-app/immich/pull/32474
* fix(mobile): use the same album sort labels as web by @santoshakil in https://github.com/immich-app/immich/pull/32822
* fix(mobile): show view in timeline for photos opened from a deep link by @santoshakil in https://github.com/immich-app/immich/pull/33001
* fix(mobile): clear the app's cookies on logout by @santoshakil in https://github.com/immich-app/immich/pull/32965
* fix(mobile): delete leftover share files when the app starts by @santoshakil in https://github.com/immich-app/immich/pull/32989
* fix(mobile): prevent spam taps in memories viewer by @moepanda in https://github.com/immich-app/immich/pull/32869
* fix(mobile): show memories right after the first login by @santoshakil in https://github.com/immich-app/immich/pull/33030
* fix(web): search for unknown city by @jrasm91 in https://github.com/immich-app/immich/pull/33047
* fix(web): tag navigation from a missing path by @jrasm91 in https://github.com/immich-app/immich/pull/33052
* fix(mobile): ignore taps on a button while its action runs by @santoshakil in https://github.com/immich-app/immich/pull/33029
* fix(mobile): handle links to locked and trashed photos by @santoshakil in https://github.com/immich-app/immich/pull/33034
* fix(mobile): keep the store cache in sync with the db by @santoshakil in https://github.com/immich-app/immich/pull/32966
* fix(mobile): align memory ordering with server by @CodeByArnob in https://github.com/immich-app/immich/pull/33060
* fix(mobile): don't cache error and redirect answers on android by @santoshakil in https://github.com/immich-app/immich/pull/33107
* fix(mobile): don't crash on relative redirects on android by @santoshakil in https://github.com/immich-app/immich/pull/33196
* fix(mobile): scroll timeline to the closed photo by @santoshakil in https://github.com/immich-app/immich/pull/33158
* fix(server): sync transaction isolation by @mertalev in https://github.com/immich-app/immich/pull/32820
* fix(server): respect thumbnail settings for face thumbnails by @mertalev in https://github.com/immich-app/immich/pull/33333
* fix(web): setting input label by @jrasm91 in https://github.com/immich-app/immich/pull/33365
* fix(server): remove upgrade-insecure-requests from csp by @bo0tzz in https://github.com/immich-app/immich/pull/33276
* fix(web): load email template preview from the server by @bo0tzz in https://github.com/immich-app/immich/pull/33344
* fix: render storage template previews on the server by @bo0tzz and @danishjoseph in https://github.com/immich-app/immich/pull/33282
* fix(web): people thumbnail refresh by @jrasm91 in https://github.com/immich-app/immich/pull/33361
* fix(web): person merge suggestion name by @jrasm91 in https://github.com/immich-app/immich/pull/33368
* fix(mobile): add background uploads to synced albums by @santoshakil in https://github.com/immich-app/immich/pull/33162
* fix(server): remove includeSubDomains from hsts by @bo0tzz in https://github.com/immich-app/immich/pull/33279
* fix(mobile): keep assets selected after upload by @santoshakil in https://github.com/immich-app/immich/pull/33242
* fix: prometheus exporter listening by @danieldietzler in https://github.com/immich-app/immich/pull/33480
* fix(web): pass locale to heatmap start date for weekday alignment by @abdul-karim-mia in https://github.com/immich-app/immich/pull/33324
* fix(mobile): keep the newest logs when trimming the app log by @santoshakil in https://github.com/immich-app/immich/pull/33489
* fix(mobile): handle server url redirects on login by @santoshakil in https://github.com/immich-app/immich/pull/33477
* fix(server): remux fragmented mp4 by @jrasm91 in https://github.com/immich-app/immich/pull/33502
* fix(server): keep source timestamps when transcoding VFR video by @alexzeitgeist in https://github.com/immich-app/immich/pull/31407
* fix(mobile): skip files the server doesn't accept in backup by @santoshakil in https://github.com/immich-app/immich/pull/33320
* fix(mobile): preload only the preview of big neighbor photos by @santoshakil in https://github.com/immich-app/immich/pull/33481
* fix(mobile): skip original load when local preview is already full size by @LeLunZ in https://github.com/immich-app/immich/pull/33513
* fix(web): keep video settings menu above the controls by @nornewman in https://github.com/immich-app/immich/pull/33544
* fix(web): reveal the timeline before focusing the jumped-to asset by @bo0tzz in https://github.com/immich-app/immich/pull/33543
* fix(web): ignore timeline top section height while the viewer is open by @bo0tzz in https://github.com/immich-app/immich/pull/33542
* fix(web): force focus-visible when jumping to a timeline asset by @bo0tzz in https://github.com/immich-app/immich/pull/33541
* fix(mobile): dispose image frames in the photo view by @santoshakil in https://github.com/immich-app/immich/pull/33584
* fix(mobile): birthday memory lane order by @alextran1502 in https://github.com/immich-app/immich/pull/33580
* fix: add reset sync for mobile OCR reset by @F-Ethan in https://github.com/immich-app/immich/pull/32812
* fix(mobile): better scrubber position on iPhone Duo by @alextran1502 in https://github.com/immich-app/immich/pull/33598
* fix(server): don't use raw sensor data as embedded preview by @bo0tzz in https://github.com/immich-app/immich/pull/31831
* fix(web): allow decimals in workflow number fields without a precision by @m86hussein in https://github.com/immich-app/immich/pull/33588
* fix(web): Show the confirmation dialog when closing the editor with the Escape key if there are unsaved changes by @tvangemert in https://github.com/immich-app/immich/pull/33299
* fix(server): cross-origin media embeds with helmet enabled by @bo0tzz in https://github.com/immich-app/immich/pull/33718
* fix(mobile): use the picked date for time zone offsets by @santoshakil in https://github.com/immich-app/immich/pull/33596
* fix(web): remove the Chrome HDR seam workaround by @mertalev in https://github.com/immich-app/immich/pull/33736
* fix(server): apply editor rotate/mirror edits to person thumbnails by @Nardann in https://github.com/immich-app/immich/pull/33270
* fix(web): crop favicon to match the old behavior by @cevdetch in https://github.com/immich-app/immich/pull/33467
* fix(mobile): keep the glide after a pan when animations are disabled by @santoshakil in https://github.com/immich-app/immich/pull/33768
* fix(server): face detection on edited previews by @danieldietzler in https://github.com/immich-app/immich/pull/33778
* fix(server): order edits by sequence by @danieldietzler in https://github.com/immich-app/immich/pull/33776
* fix(mobile): bool selects in generated translations by @santoshakil in https://github.com/immich-app/immich/pull/33770
* fix(mobile): decode big originals one at a time on iOS by @santoshakil in https://github.com/immich-app/immich/pull/33775
* fix(mobile): memory card image decode size by @LeLunZ in https://github.com/immich-app/immich/pull/33506
* fix(web): Fix trackpad zoom/pinch speed by @medienbaecker in https://github.com/immich-app/immich/pull/33456
* fix(ml): fetch onnxruntime source from intel's fork by @bo0tzz in https://github.com/immich-app/immich/pull/33832
* fix(web): allow selecting OCR text under toolbar by @LauraKotalczyk in https://github.com/immich-app/immich/pull/33468
* fix(web): show video control tooltips above the activity buttons by @nornewman in https://github.com/immich-app/immich/pull/33545
* fix(web): workflow layout on small screens  by @YarosMallorca in https://github.com/immich-app/immich/pull/33564
* fix(web): workflow json editor styles with csp by @bo0tzz in https://github.com/immich-app/immich/pull/33353
* fix(server): widen video timestamps and bitrates to bigint by @sifferman in https://github.com/immich-app/immich/pull/33786
* fix(server): add onConflict method to embeddings insertion by @gregorgombac in https://github.com/immich-app/immich/pull/33834
* fix(mobile): wait for the frame before the next big decode by @santoshakil in https://github.com/immich-app/immich/pull/33830
* fix(server): use decoder for raw image dimensions by @mertalev in https://github.com/immich-app/immich/pull/33839
* fix(web): hide the progress bar stop dot by @nutgood in https://github.com/immich-app/immich/pull/33866
### 📚 Documentation
* docs: render the README logo as a non-clickable image by @Master3307 in https://github.com/immich-app/immich/pull/33547
* fix(docs): various fixes by @mmomjian in https://github.com/immich-app/immich/pull/33312
* fix(docs): sentence case headings, typos and name capitalization by @bo0tzz in https://github.com/immich-app/immich/pull/33700
* docs: csp note for custom map styles by @bo0tzz in https://github.com/immich-app/immich/pull/33413
* docs: note on restricting the published port behind a reverse proxy by @anupamck in https://github.com/immich-app/immich/pull/33540
* docs: layered config by @jrasm91 in https://github.com/immich-app/immich/pull/33645
### 🌐 Translations
* chore(web): update translations by @hosted-weblate[bot] in https://github.com/immich-app/immich/pull/33351
* chore(web): update translations by @hosted-weblate[bot] in https://github.com/immich-app/immich/pull/33357

## New Contributors
* @arno0392 made their first contribution in https://github.com/immich-app/immich/pull/32474
* @moepanda made their first contribution in https://github.com/immich-app/immich/pull/32869
* @kevinpark1217 made their first contribution in https://github.com/immich-app/immich/pull/33025
* @CodeByArnob made their first contribution in https://github.com/immich-app/immich/pull/33060
* @Master3307 made their first contribution in https://github.com/immich-app/immich/pull/33135
* @danishjoseph made their first contribution in https://github.com/immich-app/immich/pull/33282
* @dkleber89 made their first contribution in https://github.com/immich-app/immich/pull/32853
* @alextyhwang made their first contribution in https://github.com/immich-app/immich/pull/33232
* @alexzeitgeist made their first contribution in https://github.com/immich-app/immich/pull/31407
* @dschodits made their first contribution in https://github.com/immich-app/immich/pull/33594
* @m86hussein made their first contribution in https://github.com/immich-app/immich/pull/33588
* @anupamck made their first contribution in https://github.com/immich-app/immich/pull/33540
* @Nardann made their first contribution in https://github.com/immich-app/immich/pull/33270
* @0xshuzo made their first contribution in https://github.com/immich-app/immich/pull/31888
* @LauraKotalczyk made their first contribution in https://github.com/immich-app/immich/pull/33468
* @sifferman made their first contribution in https://github.com/immich-app/immich/pull/33786
* @gregorgombac made their first contribution in https://github.com/immich-app/immich/pull/33834
* @aweeri made their first contribution in https://github.com/immich-app/immich/pull/30893
* @caronc made their first contribution in https://github.com/immich-app/immich/pull/32605

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.4.2...v4.0.0-rc.0

### v3.4.2 - 2026-11-18
Source: https://github.com/immich-app/immich/releases/tag/v3.4.2

Some more bug fixes and a new FUTO Backups version in this one!

## What's Changed
### 🐛 Bug fixes
* fix(web): prevent duplicate combobox keys on unknown camera make by @abdul-karim-mia in https://github.com/immich-app/immich/pull/33189
* fix(web): hide slideshow play/pause without autoplay by @jrasm91 in https://github.com/immich-app/immich/pull/33219
* fix: filename alignment detail panel by @danieldietzler in https://github.com/immich-app/immich/pull/33240
* fix(web): hash external styles for csp by @bo0tzz in https://github.com/immich-app/immich/pull/33275
* fix: integrity report downloads by @danieldietzler in https://github.com/immich-app/immich/pull/33239
* fix: prometheus exporter listening by @danieldietzler in https://github.com/immich-app/immich/pull/33450
* fix(server): drop range=pc on vaapi by @mertalev in https://github.com/immich-app/immich/pull/33262

## New Contributors
* @abdul-karim-mia made their first contribution in https://github.com/immich-app/immich/pull/33189

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.4.1...v3.4.2

### v3.4.1 - 2026-11-11
Source: https://github.com/immich-app/immich/releases/tag/v3.4.1

This patch release fixes various bugs. Notably, it also fixes the performance issues with shared links. 

## What's Changed
### 🌟 Enhancements
* feat: futo backups 1.16.0 by @nutgood in https://github.com/immich-app/immich/pull/33216
### 🐛 Bug fixes
* fix(server): map .hif to image/heif by @nornewman in https://github.com/immich-app/immich/pull/33167
* fix(server): queue job status query by @jrasm91 in https://github.com/immich-app/immich/pull/33182
* perf(server): shared links cover query by @jrasm91 in https://github.com/immich-app/immich/pull/33179
* fix(web): info panel filename alignment by @Snowknight26 in https://github.com/immich-app/immich/pull/33175
* fix(web): highlight advanced search filters with camera filters set by @Snowknight26 in https://github.com/immich-app/immich/pull/33193
* fix: filename element on detail panel by @danieldietzler in https://github.com/immich-app/immich/pull/33199
* fix: prometheus exporter should listen on all interfaces by @danieldietzler in https://github.com/immich-app/immich/pull/33203
* fix: workflow step fields default values by @danieldietzler in https://github.com/immich-app/immich/pull/33211

## New Contributors
* @nornewman made their first contribution in https://github.com/immich-app/immich/pull/33167
* @nutgood made their first contribution in https://github.com/immich-app/immich/pull/33216

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.4.0...v3.4.1

### v3.4.0 - 2026-11-10
Source: https://github.com/immich-app/immich/releases/tag/v3.4.0

# v3.4.0



Welcome to Immich `v3.4.0`!

This release adds workflow improvements, JPEG XL support, tags on mobile (finally?!), a plethora of security fixes and other improvements and bug fixes.

## Highlights

* Make/model display changes 
* Workflow improvements
* Security fixes
* Performance improvements

### Make/model display changes

Manufacturer names are sometimes duplicated in the camera make, but many of these have now been fixed.

![Camera make & model values before and after the change.](https://github.com/user-attachments/assets/e7b17987-953e-433b-b679-fdc4d4484edd " =1120x186")

### Workflows improvements

There are two new match types for the EXIF metadata filter, `missing` and `present`. Use these properties instead of a pattern when you only need to know if the property is present or not.

 ![Workflows "Add step" modal showing the EXIF metadata filter with the match type dropdown open](https://github.com/user-attachments/assets/e61301b4-c5ab-4068-84e0-f40a37aa4d85 " =655x810")


Further, there is a new trigger to run a workflow once OCR processing has finished. 

![Workflows select trigger modal showing the new "Asset OCR Extraction" trigger](https://github.com/user-attachments/assets/cc9e15ea-a4bf-4211-b95a-6e1258da783b " =619x432")

This is particularly useful in combination with the new OCR text filter. 

![Workflows "Add step" modal showing the OCR text filter](https://github.com/user-attachments/assets/0bef018a-fff0-458d-97b4-8505dee0873e " =620x788")
In combination, you can for instance build a workflow that automatically adds receipts to an album, based on typical keywords one would find on a receipt.

### Security fixes

Thanks to @bo0tzz for a whole batch of security fixes and improvements, including a CSP change which now no longer ships with `unsafe-inline`.


As always, please consider supporting the project.

🎉 Cheers! 🎉

## Support Immich

<p align="center">

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjY2eWc5Y2F0ZW56MmR4aWE0dDhzZXlidXRmYWZyajl1bWZidXZpcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/87CKDqErVfMqY/giphy.gif" width="450" title="SUPPORT THE PROJECT!">

</p>


If you find the project helpful, you can support Immich by purchasing a product key at <https://buy.immich.app> or our merchandise at <https://immich.store>

----

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed

### 🔒 Security

* fix(server): apply shared link metadata visibility in asset mapper by @bo0tzz in <https://github.com/immich-app/immich/pull/32561>
* fix(server): anchor plugin allowedHosts matching by @bo0tzz in <https://github.com/immich-app/immich/pull/32560>
* fix(server): require upload access for checksum duplicate check by @bo0tzz in <https://github.com/immich-app/immich/pull/32559>
* fix(server): escape template variables in custom email templates by @bo0tzz in <https://github.com/immich-app/immich/pull/32563>
* fix(cli): only act on files that were sent in the bulk upload check by @bo0tzz in <https://github.com/immich-app/immich/pull/32564>
* fix(server): restrict partner timeline requests to timeline assets by @bo0tzz in <https://github.com/immich-app/immich/pull/32565>
* fix(server): sanitize EXIF template variables and tighten storage path check by @bo0tzz in <https://github.com/immich-app/immich/pull/32566>
* fix(server): only serve edited assets to shared links in archive downloads by @bo0tzz in <https://github.com/immich-app/immich/pull/32562>
* fix(server): only set OAuth cookies for server-generated state by @bo0tzz in <https://github.com/immich-app/immich/pull/32600>
* fix(server): do not expose album members to shared link viewers by @bo0tzz in <https://github.com/immich-app/immich/pull/32607>
* fix(server): dont follow symlinks by @etnoy in <https://github.com/immich-app/immich/pull/32614>
* fix(server): exclude partners' locked assets from legacy search by @bo0tzz in <https://github.com/immich-app/immich/pull/32604>
* feat(server): remove deprecated password field from update-me by @bo0tzz in <https://github.com/immich-app/immich/pull/32623>
* fix(server): require update access on the motion video when linking a live photo by @bo0tzz in <https://github.com/immich-app/immich/pull/32606>
* feat: inline hashes in helmet CSP by @bo0tzz in <https://github.com/immich-app/immich/pull/30529>
* fix(server): scope duplicate group resolution to the caller's assets by @bo0tzz in <https://github.com/immich-app/immich/pull/32603>

### 🚀 Features

* feat: option for mobile smooth timeline scrubbing by @TiDeane in <https://github.com/immich-app/immich/pull/32552>
* feat(mobile): jxl decoder by @mertalev in <https://github.com/immich-app/immich/pull/32592>
* feat(server): add jxl as target format by @mertalev in <https://github.com/immich-app/immich/pull/32732>
* feat: backups by @insertish in <https://github.com/immich-app/immich/pull/32268>

### 🌟 Enhancements

* feat(mobile): mobile tags by @staticdog in <https://github.com/immich-app/immich/pull/30753>
* feat(mobile): limit max zoom by image pixel size by @LeLunZ in <https://github.com/immich-app/immich/pull/32423>
* feat(mobile): share logs from the startup error screen by @santoshakil in <https://github.com/immich-app/immich/pull/32288>
* perf(web): reduce favicon assets by @cevdetch in <https://github.com/immich-app/immich/pull/32594>
* perf: RKNN half RAM model usage + no weight duplication in multi-core by @todorangrg in <https://github.com/immich-app/immich/pull/23958>
* feat: workflow filter by missing EXIF property by @austinmdillow in <https://github.com/immich-app/immich/pull/32713>
* feat(server): add OCR extraction workflow filter by @avaly in <https://github.com/immich-app/immich/pull/32464>
* fix: avoid duplicate manufacturer in camera name by @brent20 in <https://github.com/immich-app/immich/pull/32657>
* feat(web): enable the shortcut "f" to favorite/unfavorite in multiselection mode by @Bautrell12 in <https://github.com/immich-app/immich/pull/31411>
* feat(server): compress database backups with pigz when it is installed by @zackpollard in <https://github.com/immich-app/immich/pull/32806>
* feat: futo backups 1.12.1 with restic's parallel scan by @zackpollard in <https://github.com/immich-app/immich/pull/32830>
* feat: keyboard shortcuts for person page by @enVolt in <https://github.com/immich-app/immich/pull/31679>

### 🐛 Bug fixes

* fix(mobile): stop playing video when dismissing on iOS by @agg23 in <https://github.com/immich-app/immich/pull/31772>
* fix(mobile): sort timeline assets by the date their headers group on by @santoshakil in <https://github.com/immich-app/immich/pull/30262>
* fix(mobile): cancel the iOS background uploads when the foreground backup starts by @santoshakil in <https://github.com/immich-app/immich/pull/31944>
* fix(server): offline live photo motion deletion by @zackpollard in <https://github.com/immich-app/immich/pull/32077>
* fix(mobile): decouple delete action messages from context by @PeterOmbodi in <https://github.com/immich-app/immich/pull/31093>
* fix(mobile): start the session when a link opens the app by @santoshakil in <https://github.com/immich-app/immich/pull/32181>
* fix(mobile): prevent timeline bucket selection provider leak by @PeterOmbodi in <https://github.com/immich-app/immich/pull/32100>
* fix(mobile): format year filter chip without thousands separator by @devyourown in <https://github.com/immich-app/immich/pull/32159>
* fix(ml): move logging config to code by @bo0tzz in <https://github.com/immich-app/immich/pull/32220>
* fix(mobile): stop long images squishing on android by @santoshakil in <https://github.com/immich-app/immich/pull/32213>
* fix(logging): avoid multiline logging of feature flags in server service by @brandon1024 in <https://github.com/immich-app/immich/pull/32275>
* fix(ml): Round OCR max resolution up to a multiple of 32 by @murarustefaan in <https://github.com/immich-app/immich/pull/32263>
* fix(web): don't swallow Escape in sidebar by @ChocolateChipKookie in <https://github.com/immich-app/immich/pull/32364>
* fix(web): event manager forgetting subscribed callbacks by @meesfrensel in <https://github.com/immich-app/immich/pull/32217>
* fix(web): update album start date when the album changes by @DawidKrynski in <https://github.com/immich-app/immich/pull/32242>
* perf(server): check shared link asset access without scanning the album by @bo0tzz in <https://github.com/immich-app/immich/pull/32411>
* perf(server): stop loading every album asset to build album responses by @bo0tzz in <https://github.com/immich-app/immich/pull/32413>
* perf(server): stop aggregating every album asset when loading a shared link by @bo0tzz in <https://github.com/immich-app/immich/pull/32412>
* fix(mobile): show play instead of replay button for unplayed videos by @LeLunZ in <https://github.com/immich-app/immich/pull/32307>
* fix(mobile): render random widget images at the widget's display resolution by @devyourown in <https://github.com/immich-app/immich/pull/32215>
* fix(mobile): save typed coordinates in the location picker by @santoshakil in <https://github.com/immich-app/immich/pull/32460>
* fix(mobile): sort time zones by name within the same offset by @devyourown in <https://github.com/immich-app/immich/pull/32087>
* fix(mobile): Keep asset viewer controls hidden if they were hidden before zooming. by @dagstuan in <https://github.com/immich-app/immich/pull/31832>
* fix: user admin actions by @jrasm91 in <https://github.com/immich-app/immich/pull/32491>
* fix: smpt email visibility by @jrasm91 in <https://github.com/immich-app/immich/pull/32492>
* fix(web): update FaceEditor to handle HLS video elements correctly by @T-Zaid in <https://github.com/immich-app/immich/pull/32538>
* fix: unsupported locale for date format by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/32267>
* fix(mobile): fallback localizations for unsupported locales by @santoshakil in <https://github.com/immich-app/immich/pull/32452>
* fix(mobile): hide server addresses and tokens in shared logs by @santoshakil in <https://github.com/immich-app/immich/pull/32287>
* fix: locking around concurrency-1 jobs by @bo0tzz in <https://github.com/immich-app/immich/pull/28410>
* fix(mobile): hide server addresses in upload error logs by @santoshakil in <https://github.com/immich-app/immich/pull/32550>
* perf(server): index updateId on asset_face, stack and workflow by @bo0tzz in <https://github.com/immich-app/immich/pull/32432>
* fix(ml): preloaded model loaded twice by @YarosMallorca in <https://github.com/immich-app/immich/pull/32610>
* fix(mobile): keep header image when starting selection by @clementdelestre in <https://github.com/immich-app/immich/pull/32356>
* fix(mobile): bump sqlite3_connection_pool to 0.2.13 by @santoshakil in <https://github.com/immich-app/immich/pull/32662>
* fix(mobile): stop trashing assets after deletion cancellation by @DustinOnGithub in <https://github.com/immich-app/immich/pull/32522>
* fix(mobile): cancel cronet image requests only between reads by @santoshakil in <https://github.com/immich-app/immich/pull/32659>
* perf(server): use a createdAt range for "recently added" time buckets by @bo0tzz in <https://github.com/immich-app/immich/pull/32434>
* fix: watch asset delete/archive in search by @YarosMallorca in <https://github.com/immich-app/immich/pull/31343>
* fix(server): index edited assets in smart search by @MaxRink in <https://github.com/immich-app/immich/pull/32300>
* fix(web): show metadata field if it is missing for one duplicate asset by @meesfrensel in <https://github.com/immich-app/immich/pull/32601>
* fix(web): downloads aborted when switching assets in the viewer by @antoniosarro in <https://github.com/immich-app/immich/pull/32663>
* fix: preserve stack primary asset selection by @KairuiLiu in <https://github.com/immich-app/immich/pull/31380>
* fix: permission for admin notification endpoints by @YarosMallorca in <https://github.com/immich-app/immich/pull/32567>
* fix(server): add album-shared assets to albums by @YarosMallorca in <https://github.com/immich-app/immich/pull/32609>
* perf(server): index asset (ownerId, updateId) for sync by @bo0tzz in <https://github.com/immich-app/immich/pull/32624>
* fix(server): anchor the folder view path match by @bo0tzz in <https://github.com/immich-app/immich/pull/32612>
* feat: cluster group admin permission for regenerate people by @danieldietzler in <https://github.com/immich-app/immich/pull/32787>
* fix: include partner shared assets for people even without showInTimeline by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/32675>
* perf(server): only serialize exif for returned search rows by @bo0tzz in <https://github.com/immich-app/immich/pull/32620>
* fix(mobile): ocr delete by asset by @F-Ethan in <https://github.com/immich-app/immich/pull/32611>
* fix(mobile): use context search once server features are loaded by @DawidKrynski in <https://github.com/immich-app/immich/pull/31800>
* fix(server): normalize bounding boxes when matching detected faces to existing faces by @pauverblom in <https://github.com/immich-app/immich/pull/32486>
* fix(mobile): don't block startup when offline by @YarosMallorca in <https://github.com/immich-app/immich/pull/32652>
* fix(server): live photo match library by @zackpollard in <https://github.com/immich-app/immich/pull/32080>
* fix(server): keep user motion files on embedded motion replace by @zackpollard in <https://github.com/immich-app/immich/pull/32079>
* fix(server): single library exclusion matcher by @zackpollard in <https://github.com/immich-app/immich/pull/32081>
* fix(mobile): show 10-bit heic and avif originals on ios by @santoshakil in <https://github.com/immich-app/immich/pull/32821>
* fix(server): keep ocr search text after edits and thumbnail regeneration by @Shadi-Alrashoodi in <https://github.com/immich-app/immich/pull/32577>
* fix: font loading by @danieldietzler in <https://github.com/immich-app/immich/pull/32873>
* fix: remove asset from album doesn't resize the timeline by @alextran1502 in <https://github.com/immich-app/immich/pull/32856>
* fix: web worker import by @danieldietzler in <https://github.com/immich-app/immich/pull/32876>
* fix: oauth regressions by @danieldietzler in <https://github.com/immich-app/immich/pull/32934>
* fix: web error handler by @danieldietzler in <https://github.com/immich-app/immich/pull/32935>
* fix: people page websockets by @danieldietzler in <https://github.com/immich-app/immich/pull/32940>
* fix(server): read only valid ISO values by @Snowknight26 in <https://github.com/immich-app/immich/pull/32938>
* fix(server): validate motion photo video range before extraction by @bo0tzz in <https://github.com/immich-app/immich/pull/32931>
* fix(web): scroll memory by @danieldietzler in <https://github.com/immich-app/immich/pull/32964>
* fix(mobile): log out before resetting the local database by @santoshakil in <https://github.com/immich-app/immich/pull/32928>
* fix: asset viewer reactivity by @danieldietzler in <https://github.com/immich-app/immich/pull/32978>
* fix(mobile): update sqlite_async to 0.14.8 by @santoshakil in <https://github.com/immich-app/immich/pull/33099>
* fix(web): handle album users being empty for shared links by @danieldietzler in <https://github.com/immich-app/immich/pull/33105>
* fix: download archive filename handling for edited assets by @danieldietzler in <https://github.com/immich-app/immich/pull/33126>
* fix(web): more reactivity issues around `@const` by @danieldietzler in <https://github.com/immich-app/immich/pull/33106>
* fix: truncate filename in detail panel by @danieldietzler in <https://github.com/immich-app/immich/pull/33104>
* fix(web): stale caches by @danieldietzler in <https://github.com/immich-app/immich/pull/33131>

### 📚 Documentation

* fix: clarify PUT to PATCH migration by @danieldietzler in <https://github.com/immich-app/immich/pull/32010>
* docs: add Polish README translation by @jakksoft in <https://github.com/immich-app/immich/pull/32745>
* fix(docs): update README_ca_ES.md to match the English version by @Ereza in <https://github.com/immich-app/immich/pull/30300>

### 🌐 Translations

* fix(i18n): remove unused load preview translations by @LeLunZ in <https://github.com/immich-app/immich/pull/32343>
* fix(mobile): update share quality option text from "Thumbnail" to "Preview" by @LeLunZ in <https://github.com/immich-app/immich/pull/32340>
* chore(web): update translations by @weblate in <https://github.com/immich-app/immich/pull/32256>

## New Contributors

* @devyourown made their first contribution in <https://github.com/immich-app/immich/pull/32159>
* @brandon1024 made their first contribution in <https://github.com/immich-app/immich/pull/32275>
* @murarustefaan made their first contribution in <https://github.com/immich-app/immich/pull/32263>
* @staticdog made their first contribution in <https://github.com/immich-app/immich/pull/30753>
* @T-Zaid made their first contribution in <https://github.com/immich-app/immich/pull/32538>
* @MateusNavarro77 made their first contribution in <https://github.com/immich-app/immich/pull/32503>
* @TiDeane made their first contribution in <https://github.com/immich-app/immich/pull/32552>
* @DustinOnGithub made their first contribution in <https://github.com/immich-app/immich/pull/32522>
* @jakksoft made their first contribution in <https://github.com/immich-app/immich/pull/32745>
* @MaxRink made their first contribution in <https://github.com/immich-app/immich/pull/32300>
* @KairuiLiu made their first contribution in <https://github.com/immich-app/immich/pull/31380>
* @Ereza made their first contribution in <https://github.com/immich-app/immich/pull/30300>
* @todorangrg made their first contribution in <https://github.com/immich-app/immich/pull/23958>
* @austinmdillow made their first contribution in <https://github.com/immich-app/immich/pull/32713>
* @yuee3 made their first contribution in <https://github.com/immich-app/immich/pull/32549>
* @brent20 made their first contribution in <https://github.com/immich-app/immich/pull/32657>
* @F-Ethan made their first contribution in <https://github.com/immich-app/immich/pull/32611>
* @Bautrell12 made their first contribution in <https://github.com/immich-app/immich/pull/31411>
* @pauverblom made their first contribution in <https://github.com/immich-app/immich/pull/32486>
* @Shadi-Alrashoodi made their first contribution in <https://github.com/immich-app/immich/pull/32577>
* @medienbaecker made their first contribution in <https://github.com/immich-app/immich/pull/32946>
* @enVolt made their first contribution in <https://github.com/immich-app/immich/pull/31679>

**Full Changelog**: <https://github.com/immich-app/immich/compare/v3.3.6...v3.4.0>

### v3.4.0-rc.3 (pre-release) - 2026-11-06
Source: https://github.com/immich-app/immich/releases/tag/v3.4.0-rc.3

# v3.4.0-rc.3

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the third release candidate of `v3.4`; `v3.4.0-rc.3`! This release brings passkeys support to mobile and also improves the FUTO Backups integration for those of you already using it. Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

https://pr-934.dev.immich.app/blog/v3.4.0-release

### Machine Learning

Set `MACHINE_LEARNING_MODEL_REVISION=v2` to take full advantage of the memory usage and performance improvements in this release.

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.4.0-rc.3
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />

If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed
### 🚀 Features
* feat(mobile): passkeys by @santoshakil in https://github.com/immich-app/immich/pull/33005
### 🌟 Enhancements
* feat: keyboard shortcuts for person page by @enVolt in https://github.com/immich-app/immich/pull/31679

## New Contributors
* @enVolt made their first contribution in https://github.com/immich-app/immich/pull/31679

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.4.0-rc.2...v3.4.0-rc.3

### v3.4.0-rc.2 (pre-release) - 2026-11-04
Source: https://github.com/immich-app/immich/releases/tag/v3.4.0-rc.2

# v3.4.0-rc.2

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the second release candidate of `v3.4`; `v3.4.0-rc.2`! This release exclusively contains bug fixes. Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

https://pr-934.dev.immich.app/blog/v3.4.0-release

### Machine Learning

Set `MACHINE_LEARNING_MODEL_REVISION=v2` to take full advantage of the memory usage and performance improvements in this release.

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.4.0-rc.2
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />

If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed
### 🐛 Bug fixes
* fix(mobile): show 10-bit heic and avif originals on ios by @santoshakil in https://github.com/immich-app/immich/pull/32821
* fix(server): keep ocr search text after edits and thumbnail regeneration by @Shadi-Alrashoodi in https://github.com/immich-app/immich/pull/32577
* fix: font loading by @danieldietzler in https://github.com/immich-app/immich/pull/32873
* fix: remove asset from album doesn't resize the timeline by @alextran1502 in https://github.com/immich-app/immich/pull/32856
* fix: web worker import by @danieldietzler in https://github.com/immich-app/immich/pull/32876
* fix: oauth regressions by @danieldietzler in https://github.com/immich-app/immich/pull/32934
* fix: web error handler by @danieldietzler in https://github.com/immich-app/immich/pull/32935
* fix: people page websockets by @danieldietzler in https://github.com/immich-app/immich/pull/32940
* fix(ml): disable onnxruntime telemetry by @mjkent in https://github.com/immich-app/immich/pull/32956
* fix(server): read only valid ISO values by @Snowknight26 in https://github.com/immich-app/immich/pull/32938
* fix(server): validate motion photo video range before extraction by @bo0tzz in https://github.com/immich-app/immich/pull/32931
* fix(web): scroll memory by @danieldietzler in https://github.com/immich-app/immich/pull/32964
* fix(mobile): log out before resetting the local database by @santoshakil in https://github.com/immich-app/immich/pull/32928
* fix: asset viewer reactivity by @danieldietzler in https://github.com/immich-app/immich/pull/32978

## New Contributors
* @Shadi-Alrashoodi made their first contribution in https://github.com/immich-app/immich/pull/32577
* @mjkent made their first contribution in https://github.com/immich-app/immich/pull/32956
* @medienbaecker made their first contribution in https://github.com/immich-app/immich/pull/32946

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.4.0-rc.1...v3.4.0-rc.2

### v3.3.6 - 2026-11-04
Source: https://github.com/immich-app/immich/releases/tag/v3.3.6

Unfortunately we missed that onnxruntime enabled telemetry by default in a recent release, resulting in the ML container automatically sending anonymous metric data to Microsoft. We have now disabled it. Apologies to everyone that we did not catch this change immediately, and thanks to our community for flagging it!

## What's Changed
### 🐛 Bug fixes
* fix(ml): disable onnxruntime telemetry by @mjkent in https://github.com/immich-app/immich/pull/32956

## New Contributors
* @mjkent made their first contribution in https://github.com/immich-app/immich/pull/32956

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.5...v3.3.6

### v3.4.0-rc.1 (pre-release) - 2026-10-30
Source: https://github.com/immich-app/immich/releases/tag/v3.4.0-rc.1

# v3.4.0-rc.1

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the first release candidate of `v3.4`; `v3.4.0-rc.1` (yeah yeah, we had to sacrifice a release again)! Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

https://pr-934.dev.immich.app/blog/v3.4.0-release

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.4.0-rc.1
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

## What's Changed
### 🔒 Security

* fix(server): apply shared link metadata visibility in asset mapper by @bo0tzz in https://github.com/immich-app/immich/pull/32561
* fix(server): anchor plugin allowedHosts matching by @bo0tzz in https://github.com/immich-app/immich/pull/32560
* fix(server): require upload access for checksum duplicate check by @bo0tzz in https://github.com/immich-app/immich/pull/32559
* fix(server): escape template variables in custom email templates by @bo0tzz in https://github.com/immich-app/immich/pull/32563
* fix(cli): only act on files that were sent in the bulk upload check by @bo0tzz in https://github.com/immich-app/immich/pull/32564
* fix(server): restrict partner timeline requests to timeline assets by @bo0tzz in https://github.com/immich-app/immich/pull/32565
* fix(server): sanitize EXIF template variables and tighten storage path check by @bo0tzz in https://github.com/immich-app/immich/pull/32566
* fix(server): only serve edited assets to shared links in archive downloads by @bo0tzz in https://github.com/immich-app/immich/pull/32562
* fix(server): only set OAuth cookies for server-generated state by @bo0tzz in https://github.com/immich-app/immich/pull/32600
* fix(server): do not expose album members to shared link viewers by @bo0tzz in https://github.com/immich-app/immich/pull/32607
* fix(server): dont follow symlinks by @etnoy in https://github.com/immich-app/immich/pull/32614
* fix(server): exclude partners' locked assets from legacy search by @bo0tzz in https://github.com/immich-app/immich/pull/32604
* feat(server): remove deprecated password field from update-me by @bo0tzz in https://github.com/immich-app/immich/pull/32623
* fix(server): require update access on the motion video when linking a live photo by @bo0tzz in https://github.com/immich-app/immich/pull/32606
* feat: inline hashes in helmet CSP by @bo0tzz in https://github.com/immich-app/immich/pull/30529
* fix(server): scope duplicate group resolution to the caller's assets by @bo0tzz in https://github.com/immich-app/immich/pull/32603

### 🚀 Features

* feat: option for mobile smooth timeline scrubbing by @TiDeane in https://github.com/immich-app/immich/pull/32552
* feat: passkeys by @jrasm91 in https://github.com/immich-app/immich/pull/32194
* feat(mobile): jxl decoder by @mertalev in https://github.com/immich-app/immich/pull/32592
* feat(server): add jxl as target format by @mertalev in https://github.com/immich-app/immich/pull/32732
* feat: backups by @insertish in https://github.com/immich-app/immich/pull/32268

### 🌟 Enhancements

* feat(mobile): mobile tags by @staticdog in https://github.com/immich-app/immich/pull/30753
* feat(mobile): limit max zoom by image pixel size by @LeLunZ in https://github.com/immich-app/immich/pull/32423
* feat(mobile): share logs from the startup error screen by @santoshakil in https://github.com/immich-app/immich/pull/32288
* perf(web): reduce favicon assets by @cevdetch in https://github.com/immich-app/immich/pull/32594
* perf: RKNN half RAM model usage + no weight duplication in multi-core by @todorangrg in https://github.com/immich-app/immich/pull/23958
* feat: workflow filter by missing EXIF property by @austinmdillow in https://github.com/immich-app/immich/pull/32713
* feat(server): add OCR extraction workflow filter by @avaly in https://github.com/immich-app/immich/pull/32464
* fix: avoid duplicate manufacturer in camera name by @brent20 in https://github.com/immich-app/immich/pull/32657
* feat(web): enable the shortcut "f" to favorite/unfavorite in multiselection mode by @Bautrell12 in https://github.com/immich-app/immich/pull/31411
* feat(server): compress database backups with pigz when it is installed by @zackpollard in https://github.com/immich-app/immich/pull/32806
* feat: futo backups 1.12.1 with restic's parallel scan by @zackpollard in https://github.com/immich-app/immich/pull/32830

### 🐛 Bug fixes

* fix(mobile): stop playing video when dismissing on iOS by @agg23 in https://github.com/immich-app/immich/pull/31772
* fix(mobile): sort timeline assets by the date their headers group on by @santoshakil in https://github.com/immich-app/immich/pull/30262
* fix(mobile): cancel the iOS background uploads when the foreground backup starts by @santoshakil in https://github.com/immich-app/immich/pull/31944
* fix(server): offline live photo motion deletion by @zackpollard in https://github.com/immich-app/immich/pull/32077
* fix(mobile): decouple delete action messages from context by @PeterOmbodi in https://github.com/immich-app/immich/pull/31093
* fix(mobile): start the session when a link opens the app by @santoshakil in https://github.com/immich-app/immich/pull/32181
* fix(mobile): prevent timeline bucket selection provider leak by @PeterOmbodi in https://github.com/immich-app/immich/pull/32100
* fix(mobile): format year filter chip without thousands separator by @devyourown in https://github.com/immich-app/immich/pull/32159
* fix(ml): move logging config to code by @bo0tzz in https://github.com/immich-app/immich/pull/32220
* fix(mobile): stop long images squishing on android by @santoshakil in https://github.com/immich-app/immich/pull/32213
* fix(logging): avoid multiline logging of feature flags in server service by @brandon1024 in https://github.com/immich-app/immich/pull/32275
* fix(ml): Round OCR max resolution up to a multiple of 32 by @murarustefaan in https://github.com/immich-app/immich/pull/32263
* fix(web): don't swallow Escape in sidebar by @ChocolateChipKookie in https://github.com/immich-app/immich/pull/32364
* fix(web): event manager forgetting subscribed callbacks by @meesfrensel in https://github.com/immich-app/immich/pull/32217
* fix(web): update album start date when the album changes by @DawidKrynski in https://github.com/immich-app/immich/pull/32242
* perf(server): check shared link asset access without scanning the album by @bo0tzz in https://github.com/immich-app/immich/pull/32411
* perf(server): stop loading every album asset to build album responses by @bo0tzz in https://github.com/immich-app/immich/pull/32413
* perf(server): stop aggregating every album asset when loading a shared link by @bo0tzz in https://github.com/immich-app/immich/pull/32412
* fix(mobile): show play instead of replay button for unplayed videos by @LeLunZ in https://github.com/immich-app/immich/pull/32307
* fix(mobile): render random widget images at the widget's display resolution by @devyourown in https://github.com/immich-app/immich/pull/32215
* fix(mobile): save typed coordinates in the location picker by @santoshakil in https://github.com/immich-app/immich/pull/32460
* fix(mobile): sort time zones by name within the same offset by @devyourown in https://github.com/immich-app/immich/pull/32087
* fix(mobile): Keep asset viewer controls hidden if they were hidden before zooming. by @dagstuan in https://github.com/immich-app/immich/pull/31832
* fix: user admin actions by @jrasm91 in https://github.com/immich-app/immich/pull/32491
* fix: smtp email visibility by @jrasm91 in https://github.com/immich-app/immich/pull/32492
* fix(web): update FaceEditor to handle HLS video elements correctly by @T-Zaid in https://github.com/immich-app/immich/pull/32538
* fix: unsupported locale for date format by @shenlong-tanwen in https://github.com/immich-app/immich/pull/32267
* fix(mobile): fallback localizations for unsupported locales by @santoshakil in https://github.com/immich-app/immich/pull/32452
* fix(mobile): hide server addresses and tokens in shared logs by @santoshakil in https://github.com/immich-app/immich/pull/32287
* fix: locking around concurrency-1 jobs by @bo0tzz in https://github.com/immich-app/immich/pull/28410
* fix(mobile): hide server addresses in upload error logs by @santoshakil in https://github.com/immich-app/immich/pull/32550
* perf(server): index updateId on asset_face, stack and workflow by @bo0tzz in https://github.com/immich-app/immich/pull/32432
* fix(ml): preloaded model loaded twice by @YarosMallorca in https://github.com/immich-app/immich/pull/32610
* fix(mobile): keep header image when starting selection by @clementdelestre in https://github.com/immich-app/immich/pull/32356
* fix(mobile): bump sqlite3_connection_pool to 0.2.13 by @santoshakil in https://github.com/immich-app/immich/pull/32662
* fix(mobile): stop trashing assets after deletion cancellation by @DustinOnGithub in https://github.com/immich-app/immich/pull/32522
* fix(mobile): cancel cronet image requests only between reads by @santoshakil in https://github.com/immich-app/immich/pull/32659
* perf(server): use a createdAt range for "recently added" time buckets by @bo0tzz in https://github.com/immich-app/immich/pull/32434
* fix: watch asset delete/archive in search by @YarosMallorca in https://github.com/immich-app/immich/pull/31343
* fix(server): index edited assets in smart search by @MaxRink in https://github.com/immich-app/immich/pull/32300
* fix(web): show metadata field if it is missing for one duplicate asset by @meesfrensel in https://github.com/immich-app/immich/pull/32601
* fix(web): downloads aborted when switching assets in the viewer by @antoniosarro in https://github.com/immich-app/immich/pull/32663
* fix: preserve stack primary asset selection by @KairuiLiu in https://github.com/immich-app/immich/pull/31380
* fix: permission for admin notification endpoints by @YarosMallorca in https://github.com/immich-app/immich/pull/32567
* fix(server): add album-shared assets to albums by @YarosMallorca in https://github.com/immich-app/immich/pull/32609
* perf(server): index asset (ownerId, updateId) for sync by @bo0tzz in https://github.com/immich-app/immich/pull/32624
* fix(server): anchor the folder view path match by @bo0tzz in https://github.com/immich-app/immich/pull/32612
* feat: cluster group admin permission for regenerate people by @danieldietzler in https://github.com/immich-app/immich/pull/32787
* fix: include partner shared assets for people even without showInTimeline by @shenlong-tanwen in https://github.com/immich-app/immich/pull/32675
* perf(server): only serialize exif for returned search rows by @bo0tzz in https://github.com/immich-app/immich/pull/32620
* fix(mobile): ocr delete by asset by @F-Ethan in https://github.com/immich-app/immich/pull/32611
* fix(mobile): use context search once server features are loaded by @DawidKrynski in https://github.com/immich-app/immich/pull/31800
* fix(server): normalize bounding boxes when matching detected faces to existing faces by @pauverblom in https://github.com/immich-app/immich/pull/32486
* fix(server): live photo match library by @zackpollard in https://github.com/immich-app/immich/pull/32080
* fix(server): keep user motion files on embedded motion replace by @zackpollard in https://github.com/immich-app/immich/pull/32079
* fix(server): single library exclusion matcher by @zackpollard in https://github.com/immich-app/immich/pull/32081

### 📚 Documentation

* fix: clarify PUT to PATCH migration by @danieldietzler in https://github.com/immich-app/immich/pull/32010
* docs: add Polish README translation by @jakksoft in https://github.com/immich-app/immich/pull/32745
* fix(docs): update README_ca_ES.md to match the English version by @Ereza in https://github.com/immich-app/immich/pull/30300

### 🌐 Translations

* fix(i18n): remove unused load preview translations by @LeLunZ in https://github.com/immich-app/immich/pull/32343
* fix(mobile): update share quality option text from "Thumbnail" to "Preview" by @LeLunZ in https://github.com/immich-app/immich/pull/32340
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/32256

## New Contributors

* @devyourown made their first contribution in https://github.com/immich-app/immich/pull/32159
* @brandon1024 made their first contribution in https://github.com/immich-app/immich/pull/32275
* @murarustefaan made their first contribution in https://github.com/immich-app/immich/pull/32263
* @staticdog made their first contribution in https://github.com/immich-app/immich/pull/30753
* @T-Zaid made their first contribution in https://github.com/immich-app/immich/pull/32538
* @MateusNavarro77 made their first contribution in https://github.com/immich-app/immich/pull/32503
* @TiDeane made their first contribution in https://github.com/immich-app/immich/pull/32552
* @DustinOnGithub made their first contribution in https://github.com/immich-app/immich/pull/32522
* @jakksoft made their first contribution in https://github.com/immich-app/immich/pull/32745
* @MaxRink made their first contribution in https://github.com/immich-app/immich/pull/32300
* @KairuiLiu made their first contribution in https://github.com/immich-app/immich/pull/31380
* @Ereza made their first contribution in https://github.com/immich-app/immich/pull/30300
* @todorangrg made their first contribution in https://github.com/immich-app/immich/pull/23958
* @austinmdillow made their first contribution in https://github.com/immich-app/immich/pull/32713
* @yuee3 made their first contribution in https://github.com/immich-app/immich/pull/32549
* @brent20 made their first contribution in https://github.com/immich-app/immich/pull/32657
* @F-Ethan made their first contribution in https://github.com/immich-app/immich/pull/32611
* @Bautrell12 made their first contribution in https://github.com/immich-app/immich/pull/31411
* @pauverblom made their first contribution in https://github.com/immich-app/immich/pull/32486

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.5...v3.4.0-rc.1

### v3.3.5 - 2026-10-21
Source: https://github.com/immich-app/immich/releases/tag/v3.3.5

> [!CAUTION]
> This version contains a fix for today's CA compromise (https://emudhra.we-have-a-problem.com/) as well as some [nodejs security patches](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases). While we don't believe this compromise brings an immediate danger to Immich instances, we still recommend that you update as soon as possible.

https://xkcd.com/221/

## What's Changed
### 🔒 Security
* chore(deps): update python docker digests by @bo0tzz in https://github.com/immich-app/immich/pull/32635
* chore(deps): update dependency certifi to v2026.10.19 by @bo0tzz in https://github.com/immich-app/immich/pull/32636

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.4...v3.3.5

### v3.3.4 - 2026-10-20
Source: https://github.com/immich-app/immich/releases/tag/v3.3.4

Turns out the last people performance fix wasn't quite there for some people. We have now finally resolved that issue.

## What's Changed
### 🐛 Bug fixes
* fix: missing translation by @waclaw66 in https://github.com/immich-app/immich/pull/32485
* perf(server): more efficient person queries by @mertalev in https://github.com/immich-app/immich/pull/32523

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.3...v3.3.4

### v3.3.3 - 2026-10-14
Source: https://github.com/immich-app/immich/releases/tag/v3.3.3

Well, you know how it goes... Misclick once and a release is sacrificed 😅 The second patch release `v3.3.3` has some more bug fixes, notably a major performance improvement for the explore page. 

## What's Changed
### 🐛 Bug fixes
* fix(mobile): show the memories date in every app language by @santoshakil in https://github.com/immich-app/immich/pull/32259
* perf(server): improve people query performance by @zackpollard in https://github.com/immich-app/immich/pull/32405

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.1...v3.3.3

### v3.3.1 - 2026-10-08
Source: https://github.com/immich-app/immich/releases/tag/v3.3.1

This patch addresses various bugs around people sharing, as well as a scroll issue on mobile. Further, there is now an indicator showing which people are shared. 

## What's Changed
### 🌟 Enhancements
* feat: shared person indicator by @danieldietzler in https://github.com/immich-app/immich/pull/32223
### 🐛 Bug fixes
* fix(mobile): keep memories full screen while swiping by @santoshakil in https://github.com/immich-app/immich/pull/32171
* fix(server): read ISO values above 65535 by @bo0tzz in https://github.com/immich-app/immich/pull/32182
* fix: include partner shared assets for people even without showInTimeline by @danieldietzler in https://github.com/immich-app/immich/pull/32219
* fix: clarify people sharing does not share assets by @jrasm91 in https://github.com/immich-app/immich/pull/32231
* fix(mobile): prevent rapid toggling and rerendering of cells by @agg23 in https://github.com/immich-app/immich/pull/32200
* fix: include unamed people in otherPeople by @jrasm91 in https://github.com/immich-app/immich/pull/32237
* fix: run workflow steps in their configured order by @infocus13 in https://github.com/immich-app/immich/pull/32240
* fix: show date on memories page by @alextran1502 in https://github.com/immich-app/immich/pull/32206
### 📚 Documentation
* docs: document persistent QNAP database storage by @yuhuan417 in https://github.com/immich-app/immich/pull/32222
* docs: Add MACHINE_LEARNING_MODEL_REVISION variable to docs by @JPar99 in https://github.com/immich-app/immich/pull/32221
### 🌐 Translations
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/32029

## New Contributors
* @yuhuan417 made their first contribution in https://github.com/immich-app/immich/pull/32222
* @JPar99 made their first contribution in https://github.com/immich-app/immich/pull/32221
* @infocus13 made their first contribution in https://github.com/immich-app/immich/pull/32240

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.0...v3.3.1

### v3.3.0 - 2026-10-07
Source: https://github.com/immich-app/immich/releases/tag/v3.3.0

# v3.3.0

> [!NOTE]
> We're collecting feedback related to people sharing in this discussion: https://github.com/immich-app/immich/discussions/32196 


Welcome to Immich `v3.3.0`!

This release includes people sharing, birthday memories, auto-stacked mobile edits, and a variety of other enhancements and bug fixes. Keep reading below for the full list of highlights.

## Highlights

* Shared people management
* Birthday memories
* Auto-stacked mobile edits
* Sync OAuth claims on every login
* Higher quality thumbnails and previews
* Machine learning performance and accuracy improvements (opt-in)
* New OCR models
* Notable fix: correct storage size on MacOS

### Shared people management

We are very pleased to release the next big milestone towards better sharing: people can now be shared!

As a user you can share people with another user in your cluster group:

![](https://github.com/user-attachments/assets/b011c1a2-b81c-47a8-b3d8-159d829fcf82 " =428x659")


> [!NOTE]
> The “Manage access” modal can be opened from both the “People” (`/people`) and “Sharing settings” (`/user-settings`) pages in the web application. The modal is not available on mobile, yet.

![](https://github.com/user-attachments/assets/1d302bb6-71ca-481a-893b-9e54897cef5b)


When sharing a person with another user, the shared person:

* Shows up in both users’ list of people (on mobile and web)
* Shows up in the asset viewer / asset detail view on both owned and shared assets
* Can be edited by both users (only the name & birth date fields)



> [!NOTE]
> Person sharing is directional. This means that each user needs to share each person back for edits to automatically work in both directions.



By default, changes to the name & date of birth are reflected for both users. On the web, the “Edit person” modal has an option to change the name/date of birth for “Only me” instead of the whole group.

![](https://github.com/user-attachments/assets/f40f0358-27c0-42c2-86c3-0fb8487bfdc2 " =424x431")


Also, there is a preference for this behavior in the “Sharing settings”, which can be changed to make this the default behavior when editing a person. The setting can be changed here:[ https://my.immich.app/user-settings?isOpen=feature+peopl](https://my.immich.app/user-settings?isOpen=feature+people.)[e](https://my.immich.app/user-settings?isOpen=feature+people). 

![](https://github.com/user-attachments/assets/75cb4553-d59b-4a7b-b399-17136f2e6f3c " =604x113")


The setting has two options:

* “Everyone with shared access” — means an update will apply for everyone, covering the typical family use case where one or two users are supposed to be responsible for the entire family's people.  
* “Only me” — means the names and dates of births will remain unchanged for other users


Lastly, by allowing cross-user merging, you can now merge a face from your own assets with people shared with you from other users. This is especially helpful if you didn't want to re-run facial recognition after joining a cluster group before. Now, after setting up bi-directional sharing, users can manually link people together.


### Birthday memories

In an effort of making Immich more joyful to use, we are introducing memories for people's birthdays.

If it's the birthday of a person in your library, Immich will now celebrate that with a special memory featuring previous birthdays.  


![](https://github.com/user-attachments/assets/96c5e974-576e-4d65-b1e8-cdbfe890268b " =1200x534")


### Auto-stacked mobile edits

When using something other than Immich for editing images on your phone, Immich will now stack those edits on top of the original. This allows for Immich to show all edits in one place, without cluttering the timeline. 

This should provide a more organized timeline, especially when you heavily rely on editing assets on your phone.

| ![](https://github.com/user-attachments/assets/372e3770-369e-4fb4-8a4a-98d38225fecd " =259x394") |  ![](https://github.com/user-attachments/assets/235fb7fe-6565-4aef-9f68-8eac34eb6488 " =259x394") |
|-----|-----|



### Sync OAuth claims on every login

Immich supports OAuth claims for storage quota, the user role, and the preferred username. Up until now, those were only synced on registration. 

Now, they can be synced on every login, allowing you to do active user management through your IDP, updating quotas and roles as you go and as necessary, and Immich will adopt those changes.


### Higher quality thumbnails and previews

Immich now uses a more accurate image resampling method, improving detail preservation and brightness, especially for high contrast details. All image formats benefit from this change.

Before

![](https://github.com/user-attachments/assets/565b7033-3b44-4988-ad5f-565596b1aa0f " =375x250")

After

![](https://github.com/user-attachments/assets/2449a36d-8a9f-475c-8f70-f324234738ff " =375x250")

Thumbnails already generated before this release won’t be affected by this change. To make it apply to existing thumbnails, you can run thumbnail generation on all assets in the job panel.

### Machine learning performance and accuracy improvements (opt-in)


> [!NOTE]
> We have re-exported and published the *same* machine learning models in an optimized format. This means they can be used as-is and do not require re-running any jobs. Opt-in to the revised machine learning models by adding the following environment variable to the machine learning container: `MACHINE_LEARNING_MODEL_REVISION=v2`.


After a long list of optimizations, ML is both significantly faster and uses less memory. This affects every backend, including CPU inference. However, the level of improvement varies by model and backend. Cases where certain backends (such as OpenVINO) produced wrong outputs at times should be resolved.

RKNPU, used by Rockchip boards, now supports every model in the catalog including OCR for the first time, bringing it to parity with other backends. Additionally, TensorRT RTX is now used for Ampere (30xx) and newer NVIDIA GPUs, improving performance significantly.

To fully benefit, set `MACHINE_LEARNING_MODEL_REVISION=v2`to allow more optimized models to be downloaded and used. Many of the improvements rely on these optimized models and will not take effect when using the old ones. The outputs of the new and old models are numerically equivalent, so switching doesn’t require re-running any tasks. This setting will be the default in a later release.

As always, keep in mind that the very first time you load a model requires more preparation work, so don’t be surprised if it takes some time at first. This preparation is cached and reused, so loading the model will be much faster after the first time.

### New OCR models

The PP-OCRv6 family is now supported. These models are significantly more accurate than the previous PP-OCRv5 generation while all being multilingual. PP-OCRv6_tiny is efficient and suitable for modest hardware, PP-OCRv6_small is a notable jump in accuracy compared to PP-OCRv5_mobile, and PP-OCRv6_medium improves on PP-OCRv5_server as the highest quality and most demanding option.

### Notable fix: correct storage size on MacOS

The block size used to calculate the storage capacity and usage has some nuances to it. In some situations (*\**cough*\** Docker on MacOS \*cough\*), we didn’t have enough information to correctly compute accurate values. With this release, the reported storage usage and capacity should now be correct. 

#### Technical details

Recent NodeJS releases now expose the `frsize` property, which is sometimes different from `bsize` (“block size”). In those cases the calculate storage sizes could often be off by a factor of`4096` (or more). In fact, <https://github.com/immich-app/immich/issues/4318> has been our fourth oldest open issue (including the renovate dashboard), opened just over three years ago. Now, with accurate block sizes our storage calculation should be correct, even in Docker on MacOS.

We are very happy to finally see this issue resolved, even though it only meant a dependency bump and a tiny code change for us.


As always, please consider supporting the project.

🎉 Cheers! 🎉

## Support Immich

<p align="center">

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjY2eWc5Y2F0ZW56MmR4aWE0dDhzZXlidXRmYWZyajl1bWZidXZpcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/87CKDqErVfMqY/giphy.gif" width="450" title="SUPPORT THE PROJECT!">

</p>


If you find the project helpful, you can support Immich by purchasing a product key at <https://buy.immich.app> or our merchandise at <https://immich.store>

----


## What's Changed

### 🚀 Features

* feat(mobile): stack edited photos over the original on upload by @santoshakil in <https://github.com/immich-app/immich/pull/31082>
* feat: birthday memories by @alextran1502 in <https://github.com/immich-app/immich/pull/30831>
* feat: people management by @danieldietzler in <https://github.com/immich-app/immich/pull/31620>
* feat(ml): trt-rtx by @mertalev in <https://github.com/immich-app/immich/pull/31863>

### 🌟 Enhancements

* feat(web): improve non-Latin text rendering on the map by @meesfrensel in <https://github.com/immich-app/immich/pull/31611>
* feat: improved storage template onboarding by @bwees in <https://github.com/immich-app/immich/pull/31531>
* feat(web): default the activity log to show the latest by @nekorevend in <https://github.com/immich-app/immich/pull/28938>
* feat(server): linear-light resampling by @mertalev in <https://github.com/immich-app/immich/pull/31236>
* feat(web): add leave album action by @kojomba in <https://github.com/immich-app/immich/pull/31768>
* feat(ml): improve model loading by @mertalev in <https://github.com/immich-app/immich/pull/31742>
* feat(ml): optimized model inference by @mertalev in <https://github.com/immich-app/immich/pull/31750>
* feat: editors can update album title & description by @jrasm91 in <https://github.com/immich-app/immich/pull/31805>
* feat(server): add support for .jfif files by @Trithereon in <https://github.com/immich-app/immich/pull/31778>
* feat: memory UI for birthday by @alextran1502 in <https://github.com/immich-app/immich/pull/31798>
* fix(server): use GeoNames for reverse-geocoded country names by @rufusutt in <https://github.com/immich-app/immich/pull/30199>
* feat: extract manufacturer and device for samsung videos by @jonastahl in <https://github.com/immich-app/immich/pull/29375>
* feat(server): sync OAuth claims on login (#8073) by @thomasdelorge in <https://github.com/immich-app/immich/pull/29013>
* feat(mobile): editors can update album title & description by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31954>
* feat(web): add shortcut to remove assets from an album by @cratoo in <https://github.com/immich-app/immich/pull/31940>
* feat(ml): ppocr v6 by @mertalev in <https://github.com/immich-app/immich/pull/32147>

### 🐛 Bug fixes

* fix: Build SDK in dev container by @Pecacheu in <https://github.com/immich-app/immich/pull/31096>
* fix(ml): race when submitting to rknn execution queue by @swbchangle in <https://github.com/immich-app/immich/pull/31143>
* fix(mobile): use timeline scroll velocity to add placeholders by @agg23 in <https://github.com/immich-app/immich/pull/29443>
* fix(ml): openvino config has unnecessary devices and volumes by @mertalev in <https://github.com/immich-app/immich/pull/31253>
* fix(mobile): rewrite slideshow controller system by @agg23 in <https://github.com/immich-app/immich/pull/30771>
* fix: make local album provider reactive by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31582>
* fix(web): trim strings before searching/comparing by @meesfrensel in <https://github.com/immich-app/immich/pull/31614>
* fix(mobile): load more than one image on Android with Remove animations by @agg23 in <https://github.com/immich-app/immich/pull/31587>
* fix(mobile): make EXIF provider reactive by @agg23 in <https://github.com/immich-app/immich/pull/31552>
* fix: set limit maximum zoom in asset viewer by @TokenLimitExceeded in <https://github.com/immich-app/immich/pull/31609>
* feat: asset face v3 by @jrasm91 in <https://github.com/immich-app/immich/pull/31591>
* fix(mobile): fill video placeholder to prevent flicker on open by @LeLunZ in <https://github.com/immich-app/immich/pull/31621>
* fix(mobile): show the real date for android local photos with no exif by @santoshakil in <https://github.com/immich-app/immich/pull/29193>
* fix(mobile): prevent live photo from getting stuck during dismiss animation by @LeLunZ in <https://github.com/immich-app/immich/pull/28080>
* perf: faster server cold start by @holoskii in <https://github.com/immich-app/immich/pull/31630>
* fix(web): correct memory title date by @Dhruthiya in <https://github.com/immich-app/immich/pull/31643>
* fix(mobile): clamp out of range datetimes so timeline queries cannot crash by @santoshakil in <https://github.com/immich-app/immich/pull/30490>
* fix(web): scrollable search dropdown on mobile web by @meesfrensel in <https://github.com/immich-app/immich/pull/31634>
* fix(web): queue buttons focus outline by @meesfrensel in <https://github.com/immich-app/immich/pull/31657>
* fix(mobile): ios clear file cache feedback by @yranandika05 in <https://github.com/immich-app/immich/pull/31401>
* fix(mobile): prevent SurfaceLayer crashing on maps in Viewer on Android by @agg23 in <https://github.com/immich-app/immich/pull/31709>
* fix: preserve scroll position on memories page by @YarosMallorca in <https://github.com/immich-app/immich/pull/31588>
* fix(server): compare integrity paths independently of unicode normalization by @justadityaraj in <https://github.com/immich-app/immich/pull/31102>
* fix(mobile): retry the background backup when connectivity is restored by @santoshakil in <https://github.com/immich-app/immich/pull/30909>
* fix(web): refresh people after setting person thumbnail by @meesfrensel in <https://github.com/immich-app/immich/pull/31744>
* fix: save user_version in migration transaction by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31039>
* fix(mobile): play the server copy when the local video file cannot be read by @santoshakil in <https://github.com/immich-app/immich/pull/31606>
* fix(mobile): resume after the app was launched in the background by @santoshakil in <https://github.com/immich-app/immich/pull/31557>
* fix(web): prevent race when editing album description during upload by @dikshit-n in <https://github.com/immich-app/immich/pull/31758>
* fix(server): attach error handler to accepted sockets to prevent crash on connection reset by @aashish00021 in <https://github.com/immich-app/immich/pull/31079>
* fix(mobile): ask before deleting local only photos on android 10 and below by @santoshakil in <https://github.com/immich-app/immich/pull/31146>
* fix(web): remember selected search type by @DawidKrynski in <https://github.com/immich-app/immich/pull/31799>
* fix: face bounding box label alignment by @danieldietzler in <https://github.com/immich-app/immich/pull/31793>
* fix(server): incorrect scaling of rotated videos when transcoding by @fabxyz in <https://github.com/immich-app/immich/pull/31473>
* fix(web): keep other comments visible when deleting a comment by @DawidKrynski in <https://github.com/immich-app/immich/pull/31848>
* fix(server): write tag updates to exif table by @jorbrock in <https://github.com/immich-app/immich/pull/31425>
* fix(server): exclude hidden assets from large files search by @bo0tzz in <https://github.com/immich-app/immich/pull/31479>
* fix: favorite workflow step description by @xCJPECKOVERx in <https://github.com/immich-app/immich/pull/31840>
* fix(ml): stricter typing and request validation by @mertalev in <https://github.com/immich-app/immich/pull/31856>
* fix(server): emit sidecarwrites and assetupdates consequently by @meesfrensel in <https://github.com/immich-app/immich/pull/31777>
* fix: library watcher should respect ignore patterns by @etnoy in <https://github.com/immich-app/immich/pull/31418>
* fix: email template by @danieldietzler in <https://github.com/immich-app/immich/pull/31859>
* fix(web): cull offscreen thumbnails on individual shared links by @bo0tzz in <https://github.com/immich-app/immich/pull/31890>
* fix: person management ids validation and permissions by @danieldietzler in <https://github.com/immich-app/immich/pull/31898>
* fix(server): person birthdate timezone bug by @jrasm91 in <https://github.com/immich-app/immich/pull/31901>
* fix(mobile): face thumbnail stuck blank after renaming a person by @santoshakil in <https://github.com/immich-app/immich/pull/30769>
* fix(server): make "limit" paramter use z.coerce by @aviv926 in <https://github.com/immich-app/immich/pull/31899>
* fix(server): dont queue unneeded jobs when no xmp file exists by @etnoy in <https://github.com/immich-app/immich/pull/31927>
* fix(server): ignore Samsung Gallery rotation tag for HEIF orientation by @bo0tzz in <https://github.com/immich-app/immich/pull/31937>
* fix: restore folder view scroll position by @raahu1l in <https://github.com/immich-app/immich/pull/31860>
* fix(ml): widen empty half-precision arrays by @mertalev in <https://github.com/immich-app/immich/pull/31950>
* fix(ml): serialize trt-rtx sessions by @mertalev in <https://github.com/immich-app/immich/pull/31951>
* fix(server): make library exclusion matching consistently case-insensitive by @etnoy in <https://github.com/immich-app/immich/pull/31970>
* fix: stale memory thumbnail by @danieldietzler in <https://github.com/immich-app/immich/pull/31975>
* fix: storage usage display on virtiofs and alike by @danieldietzler in <https://github.com/immich-app/immich/pull/31982>
* fix(server): include album owner for album shared links by @meesfrensel in <https://github.com/immich-app/immich/pull/31837>
* fix(mobile): don't re-upload a photo the server already has by @santoshakil in <https://github.com/immich-app/immich/pull/31941>
* fix(mobile): make the iOS background batch wait for its remote sync by @santoshakil in <https://github.com/immich-app/immich/pull/31942>
* fix(mobile): don't start the foreground backup in iOS background launches by @santoshakil in <https://github.com/immich-app/immich/pull/31943>
* fix(mobile): image jumps when full-res image loads during pinch or zoom animation by @LeLunZ in <https://github.com/immich-app/immich/pull/31948>
* fix(ml): upgrade to openvino 2026.4.1 by @mertalev in <https://github.com/immich-app/immich/pull/31996>
* fix(cli): sidecar precedence by @etnoy in <https://github.com/immich-app/immich/pull/31929>
* fix: metadata extraction for media streams with unknown profile by @danieldietzler in <https://github.com/immich-app/immich/pull/32007>
* fix: assetTagFilter any matching by @danieldietzler in <https://github.com/immich-app/immich/pull/32008>
* fix: improper filename sanitizing by @danieldietzler in <https://github.com/immich-app/immich/pull/32009>
* fix(server): don't select an audio stream ffprobe could not identify by @RxChi1d in <https://github.com/immich-app/immich/pull/30901>
* fix: stale memory cover by @danieldietzler in <https://github.com/immich-app/immich/pull/32098>
* fix(web): no trash actions when trash is empty by @meesfrensel in <https://github.com/immich-app/immich/pull/32097>
* fix: bounding box label clipping due to reactivity issue by @danieldietzler in <https://github.com/immich-app/immich/pull/32090>
* fix: people page search by @danieldietzler in <https://github.com/immich-app/immich/pull/32094>
* fix(web): album reactivity by @meesfrensel in <https://github.com/immich-app/immich/pull/32095>
* fix(ml): incorrect outputs on alchemist and battlemage by @mertalev in <https://github.com/immich-app/immich/pull/32110>
* fix: memory upcoming query by @jrasm91 in <https://github.com/immich-app/immich/pull/32164>
* fix(web): show face name label above box when it would be hidden by @joepadmiraal in <https://github.com/immich-app/immich/pull/32088>

### 📚 Documentation

* chore(docs): deprecate outlook SMTP by @mmomjian in <https://github.com/immich-app/immich/pull/31139>
* feat: new FAQ entries by @bo0tzz in <https://github.com/immich-app/immich/pull/31227>
* fix(docs): add needed mobile app developer setup step by @arth3mis in <https://github.com/immich-app/immich/pull/31263>
* docs(server): document the UTC timestamp format for timeBucket by @alangrainger in <https://github.com/immich-app/immich/pull/31421>
* chore(docs): add note about opening issues to contributing by @meesfrensel in <https://github.com/immich-app/immich/pull/31607>
* docs: link to the docker compose builder by @bo0tzz in <https://github.com/immich-app/immich/pull/31610>
* fix: page path in better face clusters guide by @bo0tzz in <https://github.com/immich-app/immich/pull/31671>
* docs: document locked folder session behaviour by @howroyd in <https://github.com/immich-app/immich/pull/31735>
* docs: update backup settings menu path to Database Dump Settings by @MalibThalion in <https://github.com/immich-app/immich/pull/31270>
* docs: add QNAP install guide by @hraabis in <https://github.com/immich-app/immich/pull/30695>

### 🌐 Translations

* chore(web): update translations by @weblate in <https://github.com/immich-app/immich/pull/31376>
* chore(web): update translations by @weblate in <https://github.com/immich-app/immich/pull/31864>

## New Contributors

* @Pecacheu made their first contribution in <https://github.com/immich-app/immich/pull/31096>
* @swbchangle made their first contribution in <https://github.com/immich-app/immich/pull/31143>
* @maximal made their first contribution in <https://github.com/immich-app/immich/pull/31304>
* @TokenLimitExceeded made their first contribution in <https://github.com/immich-app/immich/pull/31609>
* @holoskii made their first contribution in <https://github.com/immich-app/immich/pull/31630>
* @lg114 made their first contribution in <https://github.com/immich-app/immich/pull/31654>
* @Dhruthiya made their first contribution in <https://github.com/immich-app/immich/pull/31643>
* @howroyd made their first contribution in <https://github.com/immich-app/immich/pull/31735>
* @dikshit-n made their first contribution in <https://github.com/immich-app/immich/pull/31758>
* @aashish00021 made their first contribution in <https://github.com/immich-app/immich/pull/31079>
* @nekorevend made their first contribution in <https://github.com/immich-app/immich/pull/28938>
* @kojomba made their first contribution in <https://github.com/immich-app/immich/pull/31768>
* @DawidKrynski made their first contribution in <https://github.com/immich-app/immich/pull/31799>
* @Trithereon made their first contribution in <https://github.com/immich-app/immich/pull/31778>
* @fabxyz made their first contribution in <https://github.com/immich-app/immich/pull/31473>
* @rufusutt made their first contribution in <https://github.com/immich-app/immich/pull/30199>
* @avaly made their first contribution in <https://github.com/immich-app/immich/pull/31770>
* @MalibThalion made their first contribution in <https://github.com/immich-app/immich/pull/31270>
* @jonastahl made their first contribution in <https://github.com/immich-app/immich/pull/29375>
* @thomasdelorge made their first contribution in <https://github.com/immich-app/immich/pull/29013>
* @raahu1l made their first contribution in <https://github.com/immich-app/immich/pull/31860>
* @hraabis made their first contribution in <https://github.com/immich-app/immich/pull/30695>
* @ChocolateChipKookie made their first contribution in <https://github.com/immich-app/immich/pull/32123>
* @joepadmiraal made their first contribution in <https://github.com/immich-app/immich/pull/32088>

**Full Changelog**: <https://github.com/immich-app/immich/compare/v3.2.4...v3.3.0>

### v3.3.0-rc.2 (pre-release) - 2026-10-02
Source: https://github.com/immich-app/immich/releases/tag/v3.3.0-rc.2

# v3.3.0-rc.2

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the third release candidate of `v3.3`; `v3.3.0-rc.2`! Some more features, person sharing improvements, and bug fixes. This will likely be the last RC before the `v3.3` release. Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-846.dev.immich.app/blog/v3.3.0-release>

### Machine Learning

Set `MACHINE_LEARNING_MODEL_REVISION=v2` to take full advantage of the memory usage and performance improvements in this release.

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.3.0-rc.2
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />

If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

<!-- Release notes generated using configuration in .github/release.yml at v3.3.0-rc.2 -->

## What's Changed
### 🌟 Enhancements
* feat(web): add shortcut to remove assets from an album by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32015
### 🐛 Bug fixes
* fix(ml): serialize trt-rtx sessions by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31963
* fix(ml): widen empty half-precision arrays by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31962
* fix(server): make library exclusion matching consistently case-insensitive by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31973
* fix: storage usage display on virtiofs and alike by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31983
* fix: stale memory thumbnail by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31977
* fix(server): include album owner for album shared links by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31990
* fix(mobile): face thumbnail stuck blank after renaming a person by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32001
* fix(mobile): make the iOS background batch wait for its remote sync by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32003
* fix(mobile): don't start the foreground backup in iOS background launches by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32002
* fix(mobile): don't re-upload a photo the server already has by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32004
* fix(mobile): image jumps when full-res image loads during pinch or zoom animation by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32011
* fix(ml): upgrade to openvino 2026.4.1 by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32020
* fix(cli): sidecar precedence by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32021
* fix: metadata extraction for media streams with unknown profile by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32023
* fix: assetTagFilter any matching by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32027
* fix: improper filename sanitizing by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/32028


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.0-rc.1...v3.3.0-rc.2

### v3.3.0-rc.1 (pre-release) - 2026-09-30
Source: https://github.com/immich-app/immich/releases/tag/v3.3.0-rc.1

# v3.3.0-rc.1

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the second release candidate of `v3.3`; `v3.3.0-rc.1`! There have not only been bug fixes, but also new features and more person sharing improvements. Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-846.dev.immich.app/blog/v3.3.0-release>

### Machine Learning

Set `MACHINE_LEARNING_MODEL_REVISION=v2` to take full advantage of the memory usage and performance improvements in this release.

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.3.0-rc.1
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />

If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

<!-- Release notes generated using configuration in .github/release.yml at v3.3.0-rc.1 -->

## What's Changed
### 🌟 Enhancements
* feat(mobile): editors can update album title & description by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31959
### 🐛 Bug fixes
* fix(web): cull offscreen thumbnails on individual shared links by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31891
* fix: person management ids validation and permissions by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31902
* fix(server): person birthdate timezone bug by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31906
* fix(server): make "limit" paramter use z.coerce by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31934
* fix(server): dont queue unneeded jobs when no xmp file exists by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31936
* fix(server): ignore Samsung Gallery rotation tag for HEIF orientation by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31938
* fix: restore folder view scroll position by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31946


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.3.0-rc.0...v3.3.0-rc.1

### v3.3.0-rc.0 (pre-release) - 2026-09-29
Source: https://github.com/immich-app/immich/releases/tag/v3.3.0-rc.0

# v3.3.0-rc.0

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the first release candidate of `v3.3`; `v3.3.0-rc.0`! Keep reading below for the draft release notes and instructions on how to run this release candidate.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-846.dev.immich.app/blog/v3.3.0-release>

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.3.0-rc.0
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

<!-- Release notes generated using configuration in .github/release.yml at v3.3.0-rc.0 -->


## What's Changed

### 🚀 Features

* feat(mobile): stack edited photos over the original on upload by @santoshakil in <https://github.com/immich-app/immich/pull/31082>
* feat: birthday memories by @alextran1502 in <https://github.com/immich-app/immich/pull/30831>
* feat: people management by @danieldietzler in <https://github.com/immich-app/immich/pull/31620>
* feat(ml): trt-rtx by @mertalev in <https://github.com/immich-app/immich/pull/31863>

### 🌟 Enhancements

* feat(web): improve non-Latin text rendering on the map by @meesfrensel in <https://github.com/immich-app/immich/pull/31611>
* feat: improved storage template onboarding by @bwees in <https://github.com/immich-app/immich/pull/31531>
* feat(web): default the activity log to show the latest by @nekorevend in <https://github.com/immich-app/immich/pull/28938>
* feat(server): linear-light resampling by @mertalev in <https://github.com/immich-app/immich/pull/31236>
* feat(web): add leave album action by @kojomba in <https://github.com/immich-app/immich/pull/31768>
* feat(ml): improve model loading by @mertalev in <https://github.com/immich-app/immich/pull/31742>
* feat(ml): optimized model inference by @mertalev in <https://github.com/immich-app/immich/pull/31750>
* feat: editors can update album title & description by @jrasm91 in <https://github.com/immich-app/immich/pull/31805>
* feat(server): add support for .jfif files by @Trithereon in <https://github.com/immich-app/immich/pull/31778>
* feat: memory UI for birthday by @alextran1502 in <https://github.com/immich-app/immich/pull/31798>
* fix(server): use GeoNames for reverse-geocoded country names by @rufusutt in <https://github.com/immich-app/immich/pull/30199>
* feat: extract manufacturer and device for samsung videos by @jonastahl in <https://github.com/immich-app/immich/pull/29375>
* feat(server): sync OAuth claims on login (#8073) by @thomasdelorge in <https://github.com/immich-app/immich/pull/29013>

### 🐛 Bug fixes

* fix(ml): read CLIP model configs as UTF-8 by @justadityaraj in <https://github.com/immich-app/immich/pull/31075>
* fix(web): face editor coordinates on a not-yet-loaded video by @bo0tzz in <https://github.com/immich-app/immich/pull/31083>
* fix(mobile): handle transient loading states for map timelines by @agg23 in <https://github.com/immich-app/immich/pull/29735>
* fix(mobile): keep the original filename when sharing downloaded assets by @santoshakil in <https://github.com/immich-app/immich/pull/30267>
* fix(mobile): refresh server info when the websocket connects by @santoshakil in <https://github.com/immich-app/immich/pull/31144>
* fix: do not move faces of users other than the current owner by @danieldietzler in <https://github.com/immich-app/immich/pull/31145>
* fix(server): allow an empty assetIds array when creating an album shared link by @ufukdev in <https://github.com/immich-app/immich/pull/31098>
* fix: Build SDK in dev container by @Pecacheu in <https://github.com/immich-app/immich/pull/31096>
* fix(web): interaction with some filter elements closes the search panel by @alextran1502 in <https://github.com/immich-app/immich/pull/31107>
* fix(server): never unlink an untracked-file path that an asset now references by @justadityaraj in <https://github.com/immich-app/immich/pull/31074>
* fix: incorrect edit's openapi type by @alextran1502 in <https://github.com/immich-app/immich/pull/31218>
* fix(ml): race when submitting to rknn execution queue by @swbchangle in <https://github.com/immich-app/immich/pull/31143>
* fix(web): album date range formatting by @meesfrensel in <https://github.com/immich-app/immich/pull/28564>
* fix: face detection of edited assets by @danieldietzler in <https://github.com/immich-app/immich/pull/31240>
* fix(mobile): prevent inner mutability on Freezed classes by @agg23 in <https://github.com/immich-app/immich/pull/31229>
* fix(web): partner sharing timeline by @yranandika05 in <https://github.com/immich-app/immich/pull/31241>
* fix(mobile): use timeline scroll velocity to add placeholders by @agg23 in <https://github.com/immich-app/immich/pull/29443>
* fix(ml): openvino config has unnecessary devices and volumes by @mertalev in <https://github.com/immich-app/immich/pull/31253>
* fix(mobile): refresh the memory lane after resume by @santoshakil in <https://github.com/immich-app/immich/pull/31239>
* fix(mobile): make shared link download toggle depend on metadata toggle by @arth3mis in <https://github.com/immich-app/immich/pull/31264>
* fix(mobile): rewrite slideshow controller system by @agg23 in <https://github.com/immich-app/immich/pull/30771>
* fix(server): live photo transcode visibility by @jake-bybee in <https://github.com/immich-app/immich/pull/31319>
* fix(web): word-wrap long album names by @meesfrensel in <https://github.com/immich-app/immich/pull/31265>
* fix(web): use RTL-friendly layout for people panel buttons by @meesfrensel in <https://github.com/immich-app/immich/pull/31266>
* fix(mobile): hide negative age by @YarosMallorca in <https://github.com/immich-app/immich/pull/31341>
* fix: memory page navigation by @danieldietzler in <https://github.com/immich-app/immich/pull/31334>
* fix(web): change "View asset owners" to "Hide asset owners" when enabled by @jithendrabathala in <https://github.com/immich-app/immich/pull/31393>
* fix(server): vacuum after migrations, concurrent reindex by @mertalev in <https://github.com/immich-app/immich/pull/31424>
* fix: show partner assets on people page by @danieldietzler in <https://github.com/immich-app/immich/pull/31435>
* fix(web): asset remains in timeline after archive by @YarosMallorca in <https://github.com/immich-app/immich/pull/31348>
* fix(web): preserve search type by @YarosMallorca in <https://github.com/immich-app/immich/pull/31394>
* fix: sync client disconnect by @jrasm91 in <https://github.com/immich-app/immich/pull/31461>
* fix(web): scroll timeline to top when navigating without a scroll target by @timonrieger in <https://github.com/immich-app/immich/pull/31464>
* fix(web): show full path on hover in duplicates utility by @timonrieger in <https://github.com/immich-app/immich/pull/31468>
* fix: honor memory filters on explore page by @danieldietzler in <https://github.com/immich-app/immich/pull/31540>
* fix: face label clipping (again) by @danieldietzler in <https://github.com/immich-app/immich/pull/31402>
* fix: feature face update ignores soft-deleted faces by @danieldietzler in <https://github.com/immich-app/immich/pull/31533>
* fix: put back search untagged button by @alextran1502 in <https://github.com/immich-app/immich/pull/31476>
* fix: reset shouldChangePassword on password change by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31276>
* fix: metadata extraction of faces by @danieldietzler in <https://github.com/immich-app/immich/pull/31551>
* feat: people merge improvements by @danieldietzler in <https://github.com/immich-app/immich/pull/31456>
* fix: make local album provider reactive by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31582>
* fix: skip faces of other users when reassigning faces by @danieldietzler in <https://github.com/immich-app/immich/pull/31580>
* fix(web): trim strings before searching/comparing by @meesfrensel in <https://github.com/immich-app/immich/pull/31614>
* fix(mobile): load more than one image on Android with Remove animations by @agg23 in <https://github.com/immich-app/immich/pull/31587>
* fix(mobile): make EXIF provider reactive by @agg23 in <https://github.com/immich-app/immich/pull/31552>
* fix: set limit maximum zoom in asset viewer by @TokenLimitExceeded in <https://github.com/immich-app/immich/pull/31609>
* feat: asset face v3 by @jrasm91 in <https://github.com/immich-app/immich/pull/31591>
* fix(mobile): fill video placeholder to prevent flicker on open by @LeLunZ in <https://github.com/immich-app/immich/pull/31621>
* fix(mobile): show the real date for android local photos with no exif by @santoshakil in <https://github.com/immich-app/immich/pull/29193>
* fix(mobile): prevent live photo from getting stuck during dismiss animation by @LeLunZ in <https://github.com/immich-app/immich/pull/28080>
* fix(mobile): sync status page goes blank when the counts query fails by @santoshakil in <https://github.com/immich-app/immich/pull/31642>
* perf: faster server cold start by @holoskii in <https://github.com/immich-app/immich/pull/31630>
* fix(web): correct memory title date by @Dhruthiya in <https://github.com/immich-app/immich/pull/31643>
* fix(mobile): clamp out of range datetimes so timeline queries cannot crash by @santoshakil in <https://github.com/immich-app/immich/pull/30490>
* fix(web): scrollable search dropdown on mobile web by @meesfrensel in <https://github.com/immich-app/immich/pull/31634>
* fix(web): queue buttons focus outline by @meesfrensel in <https://github.com/immich-app/immich/pull/31657>
* fix(mobile): ios clear file cache feedback by @yranandika05 in <https://github.com/immich-app/immich/pull/31401>
* fix(mobile): prevent SurfaceLayer crashing on maps in Viewer on Android by @agg23 in <https://github.com/immich-app/immich/pull/31709>
* fix: preserve scroll position on memories page by @YarosMallorca in <https://github.com/immich-app/immich/pull/31588>
* fix(server): compare integrity paths independently of unicode normalization by @justadityaraj in <https://github.com/immich-app/immich/pull/31102>
* fix(mobile): retry the background backup when connectivity is restored by @santoshakil in <https://github.com/immich-app/immich/pull/30909>
* fix(web): refresh people after setting person thumbnail by @meesfrensel in <https://github.com/immich-app/immich/pull/31744>
* fix: save user_version in migration transaction by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/31039>
* fix(mobile): play the server copy when the local video file cannot be read by @santoshakil in <https://github.com/immich-app/immich/pull/31606>
* fix(mobile): resume after the app was launched in the background by @santoshakil in <https://github.com/immich-app/immich/pull/31557>
* fix(web): prevent race when editing album description during upload by @dikshit-n in <https://github.com/immich-app/immich/pull/31758>
* fix(server): attach error handler to accepted sockets to prevent crash on connection reset by @aashish00021 in <https://github.com/immich-app/immich/pull/31079>
* fix(mobile): ask before deleting local only photos on android 10 and below by @santoshakil in <https://github.com/immich-app/immich/pull/31146>
* fix(web): remember selected search type by @DawidKrynski in <https://github.com/immich-app/immich/pull/31799>
* fix: face bounding box label alignment by @danieldietzler in <https://github.com/immich-app/immich/pull/31793>
* fix(server): incorrect scaling of rotated videos when transcoding by @fabxyz in <https://github.com/immich-app/immich/pull/31473>
* fix(web): keep other comments visible when deleting a comment by @DawidKrynski in <https://github.com/immich-app/immich/pull/31848>
* fix(server): write tag updates to exif table by @jorbrock in <https://github.com/immich-app/immich/pull/31425>
* fix(server): exclude hidden assets from large files search by @bo0tzz in <https://github.com/immich-app/immich/pull/31479>
* fix: favorite workflow step description by @xCJPECKOVERx in <https://github.com/immich-app/immich/pull/31840>
* fix(ml): stricter typing and request validation by @mertalev in <https://github.com/immich-app/immich/pull/31856>
* fix(server): emit sidecarwrites and assetupdates consequently by @meesfrensel in <https://github.com/immich-app/immich/pull/31777>
* fix: library watcher should respect ignore patterns by @etnoy in <https://github.com/immich-app/immich/pull/31418>
* fix: email template by @danieldietzler in <https://github.com/immich-app/immich/pull/31859>

### 📚 Documentation

* chore(docs): deprecate outlook SMTP by @mmomjian in <https://github.com/immich-app/immich/pull/31139>
* feat: new FAQ entries by @bo0tzz in <https://github.com/immich-app/immich/pull/31227>
* fix(docs): add needed mobile app developer setup step by @arth3mis in <https://github.com/immich-app/immich/pull/31263>
* docs(server): document the UTC timestamp format for timeBucket by @alangrainger in <https://github.com/immich-app/immich/pull/31421>
* chore(docs): add note about opening issues to contributing by @meesfrensel in <https://github.com/immich-app/immich/pull/31607>
* docs: link to the docker compose builder by @bo0tzz in <https://github.com/immich-app/immich/pull/31610>
* fix: page path in better face clusters guide by @bo0tzz in <https://github.com/immich-app/immich/pull/31671>
* docs: document locked folder session behaviour by @howroyd in <https://github.com/immich-app/immich/pull/31735>
* docs: update backup settings menu path to Database Dump Settings by @MalibThalion in <https://github.com/immich-app/immich/pull/31270>

### 🌐 Translations

* chore(web): update translations by @weblate in <https://github.com/immich-app/immich/pull/31376>

## New Contributors

* @ufukdev made their first contribution in <https://github.com/immich-app/immich/pull/31098>
* @Pecacheu made their first contribution in <https://github.com/immich-app/immich/pull/31096>
* @swbchangle made their first contribution in <https://github.com/immich-app/immich/pull/31143>
* @yranandika05 made their first contribution in <https://github.com/immich-app/immich/pull/31241>
* @arth3mis made their first contribution in <https://github.com/immich-app/immich/pull/31264>
* @maximal made their first contribution in <https://github.com/immich-app/immich/pull/31304>
* @jake-bybee made their first contribution in <https://github.com/immich-app/immich/pull/31319>
* @jithendrabathala made their first contribution in <https://github.com/immich-app/immich/pull/31393>
* @TokenLimitExceeded made their first contribution in <https://github.com/immich-app/immich/pull/31609>
* @holoskii made their first contribution in <https://github.com/immich-app/immich/pull/31630>
* @lg114 made their first contribution in <https://github.com/immich-app/immich/pull/31654>
* @Dhruthiya made their first contribution in <https://github.com/immich-app/immich/pull/31643>
* @howroyd made their first contribution in <https://github.com/immich-app/immich/pull/31735>
* @dikshit-n made their first contribution in <https://github.com/immich-app/immich/pull/31758>
* @aashish00021 made their first contribution in <https://github.com/immich-app/immich/pull/31079>
* @nekorevend made their first contribution in <https://github.com/immich-app/immich/pull/28938>
* @kojomba made their first contribution in <https://github.com/immich-app/immich/pull/31768>
* @DawidKrynski made their first contribution in <https://github.com/immich-app/immich/pull/31799>
* @Trithereon made their first contribution in <https://github.com/immich-app/immich/pull/31778>
* @fabxyz made their first contribution in <https://github.com/immich-app/immich/pull/31473>
* @rufusutt made their first contribution in <https://github.com/immich-app/immich/pull/30199>
* @avaly made their first contribution in <https://github.com/immich-app/immich/pull/31770>
* @MalibThalion made their first contribution in <https://github.com/immich-app/immich/pull/31270>
* @jonastahl made their first contribution in <https://github.com/immich-app/immich/pull/29375>
* @thomasdelorge made their first contribution in <https://github.com/immich-app/immich/pull/29013>

**Full Changelog**: <https://github.com/immich-app/immich/compare/v3.2.4...v3.3.0-rc.0>

### v3.2.4 - 2026-09-28
Source: https://github.com/immich-app/immich/releases/tag/v3.2.4

It's been a while since we last had to sacrifice a release. Let's hope v3.2.3 was a good sacrifice for v3.3, which is right around the corner!

Just another small patch that primarily fixes the memory leak people have observed through a dependency update.

<!-- Release notes generated using configuration in .github/release.yml at v3.2.4 -->

## What's Changed
### 🐛 Bug fixes
* fix(mobile): sync status page goes blank when the counts query fails by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31644


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.2.2...v3.2.4

### v3.2.2 - 2026-09-15
Source: https://github.com/immich-app/immich/releases/tag/v3.2.2

Just another small patch with a fix for the reassign faces feature.

<!-- Release notes generated using configuration in .github/release.yml at v3.2.2 -->

## What's Changed
### 🐛 Bug fixes
* fix: skip faces of other users when reassigning faces by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31586


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.2.1...v3.2.2

### v3.2.1 - 2026-09-14
Source: https://github.com/immich-app/immich/releases/tag/v3.2.1

This patch release addresses various bugs, including:
- An issue with connection pool exhaustion during sync
- Problems with the new search modal
- Not seeing partner shared assets on people page
- Person merge not working for two named people

... and more. See the full list below.

<!-- Release notes generated using configuration in .github/release.yml at v3.2.1 -->

## What's Changed
### 🐛 Bug fixes
* fix: show partner assets on people page by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31449
* fix(server): vacuum after migrations, concurrent reindex by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31446
* fix(web): asset remains in timeline after archive by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31459
* fix(web): change "View asset owners" to "Hide asset owners" when enabled by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31460
* fix(web): preserve search type by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31462
* fix: sync client disconnect by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31463
* fix(web): scroll timeline to top when navigating without a scroll target by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31477
* fix: honor memory filters on explore page by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31542
* fix: face label clipping (again) by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31543
* fix(web): show full path on hover in duplicates utility by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31491
* fix: feature face update ignores soft-deleted faces by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31545
* fix: put back search untagged button by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31546
* fix: reset shouldChangePassword on password change by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31553
* fix: metadata extraction of faces by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31554
* feat: people merge improvements by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31555


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.2.0...v3.2.1

### v3.2.0 - 2026-09-10
Source: https://github.com/immich-app/immich/releases/tag/v3.2.0

# v3.2.0
Welcome to Immich `v3.2.0`!

This release includes many new features as well as the usual collection of bug fixes and cleanups. Keep reading below for a list of highlights.

## Highlights

* Docker compose builder
* Revamped search UI (web)
* Search API v2 (server)
* View own people in shared assets, cross-user clustering
* Workflow tags trigger and actions
* Dedicated memories page
* Tag renaming (web)
* View assets in map viewport (web)

### Docker compose builder

We recently released our new [docker compose builder](https://immich.app/docker-compose-builder), which lets you put together a custom compose file for Immich more easily. Please try it out and give us [your feedback](https://github.com/immich-app/immich/discussions/31232)!

### Search API v2 (server)

We have built an entirely new search API that, amongst other things, will support searching within albums and combining multiple search filters with both AND and OR operations. Some of these features will be exposed to the search UI interfaces in the future, others will be used to power other fancy features as well as give 3rd party tools more functionality. If you are interested in the particular changes and examples for how to use the new API, feel free to check out the PR <https://github.com/immich-app/immich/pull/30179> as well as our API documentation at <https://api.immich.app/endpoints/search/searchAssets>.


### Revamped search UI (web)

We have a new designer who helped us remodel the search modal, which has been pretty complex before and looks a lot more visually appealing in our opinion now. It still supports the same functionality, but with some quality of life additions as well as a significantly simpler look. In the future, we will extend this to also include some of the new features enabled by the new search API. Stay tuned and give us your feedback on the new design!

<img alt="image" src="https://github.com/user-attachments/assets/aa1cf886-498d-4e9f-b7cf-96dcb8300818" />

_New search modal filtering by images with Jason in it, taken in the last 30 days in BC, Canada, tagged "Long Beach" with the context search term "Swimming"_

<img  alt="image" src="https://github.com/user-attachments/assets/d87e24db-d314-4462-a204-a9a3020c1ddd" />

_Advanced filters showing camera make, model, and lens model, as well as filers for favorite and archive status, and album membership_

### View own people in shared assets

We are very happy to ship the first step towards better sharing. You can now have people recognized across trusted users, which also allows you to view people you already have records of in any shared assets!

In the [user sharing settings](https://my.immich.app/user-settings?isOpen=sharing) there is a new section; cluster group.

<img alt="cluster group" src="https://github.com/user-attachments/assets/498d914b-40b2-427f-b0ba-04803706772a" />

_The user sharing settings showing a cluster group with Jane Doe and Mich in it_

You can invite users on your instance that you trust to your own group, or join another group you have been invited to. These cluster groups make it possible to identify people in assets shared by users in the same group. They also likely improve accuracy, as the clustering will operate on a bigger pool of faces. People names and birth dates are still set on a per-user level and aren’t (yet) shared with users in the same group. 

As of now, this **requires** resetting facial recognition for all users in the group, in order for the changes to apply retroactively for all assets. This means, names and birth dates will be lost, and the results can vary slightly compared to before. Only faces recognized by machine learning will be affected by this. We may be able to do some non-destructive merging in the future, but for now this is a necessary step in order to fully benefit from the feature. That is why we put a button in the sharing settings for every user in the group (specifically also non-admins) to reset the facial recognition for that group.

### Workflow tags trigger and actions

Workflows have gotten a new trigger. You can now do automations when an asset has been tagged.

<p align="center">
<img width="400" alt="trigger list" src="https://github.com/user-attachments/assets/8d949bce-8ec6-4be2-96a0-5fca1715ae2a" />
</p>
In order to use this new trigger, there is also a new filter that allows you to match specific tags. It supports matching for all, any, or none in the provided list.

<p align="center">
<img width="400"  alt="tag trigger" src="https://github.com/user-attachments/assets/91435b14-6ca8-41da-b3d3-73c7704df695" />
</p>

Lastly, a new workflow action to add tags to the current asset has also been added. It allows to add a list of tags at once.

<p align="center">
<img  width="400"  alt="add tag step" src="https://github.com/user-attachments/assets/04910b74-04ee-4564-8b2f-48f3d5e76dbf" />
</p>

### Dedicated memories page

The new memories page allows you to view past memories. You can also favorite memories and they will show up here and never get deleted. The goal is for this to be a place you can come back to at any point and reminisce in old memories.

<p >
<img width="600" alt="image" src="https://github.com/user-attachments/assets/0f526915-b53a-484e-8d99-ce0caa9698fd" />
<img width="200" alt="Memory page on the mobile app" src="https://github.com/user-attachments/assets/b11b8534-22c9-417c-a57b-922bada486c5" />
</p>

### Tag renaming (web)

Finally, you can also rename existing tags. This is a small addition to the edit tag modal on web, but under the hood was more complicated than you might expect. 

<p align="center">
<img width="400" alt="tag renaming" src="https://github.com/user-attachments/assets/091acef9-1056-4264-9e89-c44d9ddfdbc7" />
</p>

### View assets in map viewport (web)

Similarly to showing a timeline all assets in a cluster on the map when clicking on it, you can now open a timeline for assets currently in the viewport. There is a new button among the map controls to show assets in the area. It will open a timeline that will update as you pan around the map.

<img alt="map view port with timeline" src="https://github.com/user-attachments/assets/90b0aeb5-2e99-4dc5-a8cb-592c3ed71e8f" />

_The map page showing a timeline of assets currently in the viewport on the right_

As always, please consider supporting the project.

🎉 Cheers! 🎉

## Support Immich

<p align="center">

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjY2eWc5Y2F0ZW56MmR4aWE0dDhzZXlidXRmYWZyajl1bWZidXZpcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/87CKDqErVfMqY/giphy.gif" width="450" title="SUPPORT THE PROJECT!">

</p>


If you find the project helpful, you can support Immich by purchasing a product key at <https://buy.immich.app> or our merchandise at <https://immich.store>

----

## What's Changed

### 🚀 Features

- feat: workflow logging by @benbeckford in https://github.com/immich-app/immich/pull/29878
- feat(web): new search ui by @benbeckford in https://github.com/immich-app/immich/pull/30279
- feat: new config endpoints by @jrasm91 in https://github.com/immich-app/immich/pull/30881
- feat: cluster groups by @jrasm91 in https://github.com/immich-app/immich/pull/30739
- feat: asset file apis by @jrasm91 in https://github.com/immich-app/immich/pull/25900
- feat: memories view by @benbeckford in https://github.com/immich-app/immich/pull/28675
- feat(mobile): show asset owner in asset details by @Lauritz-Tieste in https://github.com/immich-app/immich/pull/29302
- feat(server): new search API by @timonrieger in https://github.com/immich-app/immich/pull/30179

### 🌟 Enhancements

- feat: store null instead of empty string for album.description by @gPinato in https://github.com/immich-app/immich/pull/30123
- feat: log hint about downgrades when migration is missing by @bo0tzz in https://github.com/immich-app/immich/pull/30493
- feat(web): search album description in add-to-album modal by @djadji-gueye in https://github.com/immich-app/immich/pull/30462
- feat: Display the number of selected items in AlbumPickerModal title by @statox in https://github.com/immich-app/immich/pull/30485
- feat(widget): add toggle to match icon theme by @bwees in https://github.com/immich-app/immich/pull/30428
- feat: workflow asset tag trigger/filter/action by @benbeckford in https://github.com/immich-app/immich/pull/29043
- feat: iOS dynamic background ids by @mikes1991gh in https://github.com/immich-app/immich/pull/30574
- feat: actions undo handling by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30481
- feat: rotate an API key by @bwees in https://github.com/immich-app/immich/pull/30801
- fix(cli): enforce node engine version on start by @bo0tzz in https://github.com/immich-app/immich/pull/30437
- chore(server): migrate library e2e tests by @etnoy in https://github.com/immich-app/immich/pull/27277
- feat: add oauth account management url by @sacha-c in https://github.com/immich-app/immich/pull/30873
- feat(web): tag renaming v2 by @jorbrock in https://github.com/immich-app/immich/pull/27909
- chore: search filter animation improvement and reactive search cue example by @alextran1502 in https://github.com/immich-app/immich/pull/30866
- perf(web): use hash-wasm SHA-1 with pure-JS fallback for upload hashing by @mosh-dev in https://github.com/immich-app/immich/pull/30107
- fix: don't swallow fetch errors by @bo0tzz in https://github.com/immich-app/immich/pull/30496
- feat(mobile): map asset number by @YarosMallorca in https://github.com/immich-app/immich/pull/28911
- feat: allow users to re-run facial recognition for their group by @danieldietzler in https://github.com/immich-app/immich/pull/30965
- feat(web): view assets in map viewport by @rickytrevor in https://github.com/immich-app/immich/pull/27492

### 🐛 Bug fixes

- fix: make sure iOS memory widget render by @alextran1502 in https://github.com/immich-app/immich/pull/30172
- fix: calendar heatmap permissions by @danieldietzler in https://github.com/immich-app/immich/pull/30310
- fix: calendar heatmap api key permissions by @danieldietzler in https://github.com/immich-app/immich/pull/30314
- fix(deployment): matplotlib in rootless deployments by @mmomjian in https://github.com/immich-app/immich/pull/30328
- fix(mobile): refresh person thumbnail when the featured photo changes by @santoshakil in https://github.com/immich-app/immich/pull/29350
- fix: assetFileFilter path matching by @benbeckford in https://github.com/immich-app/immich/pull/30394
- fix: shared check for server setup availability by @bo0tzz in https://github.com/immich-app/immich/pull/30311
- fix(mobile): resolve owned assets when partner owns identical asset by @agg23 in https://github.com/immich-app/immich/pull/30137
- fix(web): Fix face thumbnail when swapping merge direction by @lhvy in https://github.com/immich-app/immich/pull/30466
- fix(server): reject invalid or deleted user when creating a partner by @djadji-gueye in https://github.com/immich-app/immich/pull/30431
- fix(server): remove the asset row when an upload fails after creating it by @santoshakil in https://github.com/immich-app/immich/pull/30349
- fix(mobile): correct mislabeled Bengali locale entry by @DrHaque in https://github.com/immich-app/immich/pull/30519
- fix(mobile): sync stack changes from the websocket by @santoshakil in https://github.com/immich-app/immich/pull/30479
- fix: metadata extraction as LensModel can be a float by @danieldietzler in https://github.com/immich-app/immich/pull/30512
- fix(mobile): run one more sync round when a request arrives mid sync by @santoshakil in https://github.com/immich-app/immich/pull/30478
- fix: use setRequireOriginal on SDK 29 and above by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29072
- fix(mobile): stale local renders after editing a photo on device by @santoshakil in https://github.com/immich-app/immich/pull/30415
- fix(mobile): stop websocket reconnect loop draining battery when server is unreachable by @santoshakil in https://github.com/immich-app/immich/pull/29901
- fix(mobile): stop long images squishing on ios by @santoshakil in https://github.com/immich-app/immich/pull/29367
- fix(mobile): keep backup remainder from going negative by @santoshakil in https://github.com/immich-app/immich/pull/29011
- fix(mobile): handle asset websocket events by @santoshakil in https://github.com/immich-app/immich/pull/30499
- fix(mobile): stop disabling androidx.startup initializers by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30559
- fix: map not updating after viewing an asset by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30601
- fix(deployment): Add huggingface cache directory to Dockerfile by @mmomjian in https://github.com/immich-app/immich/pull/30357
- fix(mobile): video playback controls dead for backed up videos opened from search by @santoshakil in https://github.com/immich-app/immich/pull/30587
- fix(mobile): decode remote thumbnails at displayed size by @santoshakil in https://github.com/immich-app/immich/pull/29965
- fix(mobile): don't let a frozen sync block syncing on resume by @santoshakil in https://github.com/immich-app/immich/pull/29870
- fix: face label clipping by @danieldietzler in https://github.com/immich-app/immich/pull/30712
- fix: owner cascade delete album by @danieldietzler in https://github.com/immich-app/immich/pull/30692
- fix(mobile): prevent iOS status bar scroll to top during transitions by @agg23 in https://github.com/immich-app/immich/pull/30717
- fix(mobile): disable iOS smart quotes/dashes in email/password inputs by @agg23 in https://github.com/immich-app/immich/pull/30767
- fix(mobile): prevent snapping to center on pinch-to-zoom release (#29207) by @cmdPromptCritical in https://github.com/immich-app/immich/pull/29343
- fix: shared link create validation by @danieldietzler in https://github.com/immich-app/immich/pull/30762
- fix(mobile): mark finished downloads complete instead of leaving them stuck by @santoshakil in https://github.com/immich-app/immich/pull/29023
- fix: freeze on navigating back album description by @YarosMallorca in https://github.com/immich-app/immich/pull/30781
- fix(server): guard createAll against empty values list by @tech00exploere in https://github.com/immich-app/immich/pull/30837
- fix(server): respect backpressure in the sync stream by @enol5423 in https://github.com/immich-app/immich/pull/30764
- fix(server): update ocr & faces after asset edit by @YarosMallorca in https://github.com/immich-app/immich/pull/29303
- fix(mobile): resend an upload once when the connection dies before a response by @santoshakil in https://github.com/immich-app/immich/pull/30843
- fix(mobile): cannot deep link to memory lane (#30634) by @nikhilpodila in https://github.com/immich-app/immich/pull/30787
- fix: redis cli ping command by @mmomjian in https://github.com/immich-app/immich/pull/30329
- fix(server): do not throw on unparsable DB_URL when building backup arguments by @NoiceHax in https://github.com/immich-app/immich/pull/30759
- fix(server): Sort stacked assets by creation date by @timonrieger in https://github.com/immich-app/immich/pull/24033
- fix(web): gracefully handle map errors when WebGL is disabled by @meesfrensel in https://github.com/immich-app/immich/pull/26538
- fix(server): unicode email validation by @YarosMallorca in https://github.com/immich-app/immich/pull/30871
- fix(mobile): order album/place/person timelines by local date by @santoshakil in https://github.com/immich-app/immich/pull/29338
- chore(mobile): update flutter-maplibre-gl to 0.27.0 by @agg23 in https://github.com/immich-app/immich/pull/30892
- fix(web): download archives via html POST forms by @diogotcorreia in https://github.com/immich-app/immich/pull/30021
- fix(server): library exclusion patterns can soft-delete assets outside their directory by @PAtreju in https://github.com/immich-app/immich/pull/30850
- fix(mobile): dedupe stale remote_asset rows on sync by @santoshakil in https://github.com/immich-app/immich/pull/28445
- fix(server): correct asset dimensions from exif metadata by @fuergaosi233 in https://github.com/immich-app/immich/pull/29244
- fix: quote database owner in restore by @danieldietzler in https://github.com/immich-app/immich/pull/30905
- fix(mobile): permanently delete local copies when moving to the locked folder by @santoshakil in https://github.com/immich-app/immich/pull/29730
- fix(server): let a second metadata extraction replace stored AV metadata by @RxChi1d in https://github.com/immich-app/immich/pull/30900
- fix: do not exit search screen on back during multiselect by @YarosMallorca in https://github.com/immich-app/immich/pull/30689
- fix(mobile): respect 24h system setting by @YarosMallorca in https://github.com/immich-app/immich/pull/30792
- fix: maintentance return URL sanitization by @bwees in https://github.com/immich-app/immich/pull/30948
- fix: remove partner assets from existing memories by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28950
- fix(server): correct tag create operations by @jorbrock in https://github.com/immich-app/immich/pull/30877
- fix: thumbnail generation for specific SVGs by @danieldietzler in https://github.com/immich-app/immich/pull/30908
- fix(mobile): aspect ratio change by @ferraridamiano in https://github.com/immich-app/immich/pull/30939
- fix: throw a typed error on malformed api responses by @bo0tzz in https://github.com/immich-app/immich/pull/31006
- fix(web): restore timeline scroll when the asset id cannot be resolved by @thejeff77 in https://github.com/immich-app/immich/pull/30916
- fix(web): do not play memory video if the `MemoryVideoViewer` element is not visible by @Zlendy in https://github.com/immich-app/immich/pull/30947
- fix(web): preserve slideshow pause state when viewing video slides by @tech00exploere in https://github.com/immich-app/immich/pull/30278
- fix: draggable Immich logo by @danieldietzler in https://github.com/immich-app/immich/pull/31055
- fix(server): kill pg_dump when a backup fails so it stops holding table locks by @justadityaraj in https://github.com/immich-app/immich/pull/30851
- fix(web): misleading toast notification by @brn-lin in https://github.com/immich-app/immich/pull/30976
- fix(web): map by @jrasm91 in https://github.com/immich-app/immich/pull/31056
- fix: external library statistics for excluded assets by @stevenjoezhang in https://github.com/immich-app/immich/pull/28462
- feat: same-second photos now sub-sort by filename by @andydotmp3 in https://github.com/immich-app/immich/pull/29528
- fix(ml): read CLIP model configs as UTF-8 by @justadityaraj in https://github.com/immich-app/immich/pull/31075
- fix(web): face editor coordinates on a not-yet-loaded video by @bo0tzz in https://github.com/immich-app/immich/pull/31083
- fix(mobile): handle transient loading states for map timelines by @agg23 in https://github.com/immich-app/immich/pull/29735
- fix(mobile): keep the original filename when sharing downloaded assets by @santoshakil in https://github.com/immich-app/immich/pull/30267
- fix(mobile): refresh server info when the websocket connects by @santoshakil in https://github.com/immich-app/immich/pull/31144
- fix: do not move faces of users other than the current owner by @danieldietzler in https://github.com/immich-app/immich/pull/31145
- fix(server): allow an empty assetIds array when creating an album shared link by @ufukdev in https://github.com/immich-app/immich/pull/31098
- fix(web): interaction with some filter elements closes the search panel by @alextran1502 in https://github.com/immich-app/immich/pull/31107
- fix(server): never unlink an untracked-file path that an asset now references by @justadityaraj in https://github.com/immich-app/immich/pull/31074
- fix: incorrect edit's openapi type by @alextran1502 in https://github.com/immich-app/immich/pull/31218
- fix(web): album date range formatting by @meesfrensel in https://github.com/immich-app/immich/pull/28564
- fix: face detection of edited assets by @danieldietzler in https://github.com/immich-app/immich/pull/31240
- fix(mobile): prevent inner mutability on Freezed classes by @agg23 in https://github.com/immich-app/immich/pull/31229
- fix(web): partner sharing timeline by @yranandika05 in https://github.com/immich-app/immich/pull/31241
- fix(mobile): refresh the memory lane after resume by @santoshakil in https://github.com/immich-app/immich/pull/31239
- fix(mobile): make shared link download toggle depend on metadata toggle by @arth3mis in https://github.com/immich-app/immich/pull/31264
- fix(server): live photo transcode visibility by @jake-bybee in https://github.com/immich-app/immich/pull/31319
- fix(web): word-wrap long album names by @meesfrensel in https://github.com/immich-app/immich/pull/31265
- fix(web): use RTL-friendly layout for people panel buttons by @meesfrensel in https://github.com/immich-app/immich/pull/31266
- fix(mobile): hide negative age by @YarosMallorca in https://github.com/immich-app/immich/pull/31341
- fix: memory page navigation by @danieldietzler in https://github.com/immich-app/immich/pull/31334

### 📚 Documentation

- fix(docs): remove listing unraid as an "official" deployment by @mmomjian in https://github.com/immich-app/immich/pull/30323
- fix(docs): Revise config file instructions and notes by @mmomjian in https://github.com/immich-app/immich/pull/30418
- docs: fix identity provider examples in oauth guide by @fredrikekre in https://github.com/immich-app/immich/pull/30828
- docs: Update backup script to match manual/automatic backups by @Quantum-Cucumber in https://github.com/immich-app/immich/pull/26810
- docs: update remote-machine-learning.md by @Aviatorpaal in https://github.com/immich-app/immich/pull/28728

### 🌐 Translations

- feat: add cantonese for mobile by @danieldietzler in https://github.com/immich-app/immich/pull/30318
- chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/30296

## New Contributors

- @jaegeral made their first contribution in https://github.com/immich-app/immich/pull/30385
- @deveshkolte made their first contribution in https://github.com/immich-app/immich/pull/30223
- @gPinato made their first contribution in https://github.com/immich-app/immich/pull/30123
- @lhvy made their first contribution in https://github.com/immich-app/immich/pull/30466
- @djadji-gueye made their first contribution in https://github.com/immich-app/immich/pull/30462
- @DrHaque made their first contribution in https://github.com/immich-app/immich/pull/30519
- @statox made their first contribution in https://github.com/immich-app/immich/pull/30485
- @ihmcsm made their first contribution in https://github.com/immich-app/immich/pull/30742
- @baseballyama made their first contribution in https://github.com/immich-app/immich/pull/30782
- @enol5423 made their first contribution in https://github.com/immich-app/immich/pull/30764
- @mikes1991gh made their first contribution in https://github.com/immich-app/immich/pull/30574
- @nikhilpodila made their first contribution in https://github.com/immich-app/immich/pull/30787
- @fredrikekre made their first contribution in https://github.com/immich-app/immich/pull/30828
- @NoiceHax made their first contribution in https://github.com/immich-app/immich/pull/30759
- @Quantum-Cucumber made their first contribution in https://github.com/immich-app/immich/pull/26810
- @sacha-c made their first contribution in https://github.com/immich-app/immich/pull/30873
- @PAtreju made their first contribution in https://github.com/immich-app/immich/pull/30850
- @fuergaosi233 made their first contribution in https://github.com/immich-app/immich/pull/29244
- @jorbrock made their first contribution in https://github.com/immich-app/immich/pull/27909
- @RxChi1d made their first contribution in https://github.com/immich-app/immich/pull/30900
- @mosh-dev made their first contribution in https://github.com/immich-app/immich/pull/30107
- @thejeff77 made their first contribution in https://github.com/immich-app/immich/pull/30916
- @brn-lin made their first contribution in https://github.com/immich-app/immich/pull/30976
- @Aviatorpaal made their first contribution in https://github.com/immich-app/immich/pull/28728
- @stevenjoezhang made their first contribution in https://github.com/immich-app/immich/pull/28462
- @andydotmp3 made their first contribution in https://github.com/immich-app/immich/pull/29528
- @rickytrevor made their first contribution in https://github.com/immich-app/immich/pull/27492
- @ufukdev made their first contribution in https://github.com/immich-app/immich/pull/31098
- @yranandika05 made their first contribution in https://github.com/immich-app/immich/pull/31241
- @arth3mis made their first contribution in https://github.com/immich-app/immich/pull/31264
- @jake-bybee made their first contribution in https://github.com/immich-app/immich/pull/31319

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.1.0...v3.2.0

### v3.2.0-rc.3 (pre-release) - 2026-09-04
Source: https://github.com/immich-app/immich/releases/tag/v3.2.0-rc.3

# v3.2.0-rc.3

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the third release candidate of `v3.2`; `v3.2.0-rc.3`! Just a few more bug fixes for more people to test over the long weekend, before we will release next week.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-737.dev.immich.app/blog/v3.2.0-release>

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.2.0-rc.3
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

<!-- Release notes generated using configuration in .github/release.yml at v3.2.0-rc.3 -->

## What's Changed
### 🐛 Bug fixes
* fix(server): never unlink an untracked-file path that an asset now references by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31194
* fix: incorrect edit's openapi type by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31233
* fix(web): album date range formatting by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31238
* fix: face detection of edited assets by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31243
* fix(mobile): prevent inner mutability on Freezed classes by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31251
* fix(web): partner sharing timeline by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31252
* fix(mobile): refresh the memory lane after resume by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31260


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.2.0-rc.2...v3.2.0-rc.3

### v3.2.0-rc.2 (pre-release) - 2026-08-31
Source: https://github.com/immich-app/immich/releases/tag/v3.2.0-rc.2

# v3.2.0-rc.2

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the second release candidate of `v3.2`; `v3.2.0-rc.2`! There have been a few bug fixes, primarily around person merging and the new search UI.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-737.dev.immich.app/blog/v3.2.0-release>

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.2.0-rc.2
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.

<!-- Release notes generated using configuration in .github/release.yml at v3.2.0-rc.2 -->

## What's Changed
### 🐛 Bug fixes
* fix(web): face editor coordinates on a not-yet-loaded video by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31085
* fix: do not move faces of users other than the current owner by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31149
* fix(server): allow an empty assetIds array when creating an album shared link by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31151
* fix(mobile): keep the original filename when sharing downloaded assets by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31154
* fix(mobile): handle transient loading states for map timelines by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31153
* fix(web): interaction with some filter elements closes the search panel by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31160
* fix(ml): read CLIP model configs as UTF-8 by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31152
* fix(mobile): refresh server info when the websocket connects by @immich-push-o-matic[bot] in https://github.com/immich-app/immich/pull/31155


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.2.0-rc.1...v3.2.0-rc.2

### v3.2.0-rc.1 (pre-release) - 2026-08-28
Source: https://github.com/immich-app/immich/releases/tag/v3.2.0-rc.1

# v3.2.0-rc.1

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


Welcome to the first release candidate of `v3.2`; `v3.2.0-rc.1`! Due to redoing the way we do releases, we had to sacrifice `rc.0` unfortunately 😅. *But*, we are now able to backport changes from main to older releases. Especially, that also means no more PR merge freezes after a release, in case we need to release any patch fixes.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-737.dev.immich.app/blog/v3.2.0-release>

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.2.0-rc.1
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.


<!-- Release notes generated using configuration in .github/release.yml at v3.2.0-rc.1 -->

## What's Changed
### 🚀 Features
* feat: workflow logging by @benbeckford in https://github.com/immich-app/immich/pull/29878
* feat(web): new search ui by @benbeckford in https://github.com/immich-app/immich/pull/30279
* feat: new config endpoints by @jrasm91 in https://github.com/immich-app/immich/pull/30881
* feat: cluster groups by @jrasm91 in https://github.com/immich-app/immich/pull/30739
* feat: asset file apis by @jrasm91 in https://github.com/immich-app/immich/pull/25900
* feat: memories view by @benbeckford in https://github.com/immich-app/immich/pull/28675
* feat(mobile): show asset owner in asset details by @Lauritz-Tieste in https://github.com/immich-app/immich/pull/29302
* feat(server): new search API by @timonrieger in https://github.com/immich-app/immich/pull/30179
### 🌟 Enhancements
* feat: store null instead of empty string for album.description by @gPinato in https://github.com/immich-app/immich/pull/30123
* feat: log hint about downgrades when migration is missing by @bo0tzz in https://github.com/immich-app/immich/pull/30493
* feat(web): search album description in add-to-album modal by @djadji-gueye in https://github.com/immich-app/immich/pull/30462
* feat: Display the number of selected items in AlbumPickerModal  title by @statox in https://github.com/immich-app/immich/pull/30485
* feat(widget): add toggle to match icon theme by @bwees in https://github.com/immich-app/immich/pull/30428
* feat: workflow asset tag trigger/filter/action by @benbeckford in https://github.com/immich-app/immich/pull/29043
* feat: iOS dynamic background ids by @mikes1991gh in https://github.com/immich-app/immich/pull/30574
* feat: actions undo handling by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30481
* feat: rotate an API key by @bwees in https://github.com/immich-app/immich/pull/30801
* fix(cli): enforce node engine version on start by @bo0tzz in https://github.com/immich-app/immich/pull/30437
* chore(server): migrate library e2e tests by @etnoy in https://github.com/immich-app/immich/pull/27277
* feat: add oauth account management url by @sacha-c in https://github.com/immich-app/immich/pull/30873
* feat(web): tag renaming v2 by @jorbrock in https://github.com/immich-app/immich/pull/27909
* chore: search filter animation improvement and reactive search cue example by @alextran1502 in https://github.com/immich-app/immich/pull/30866
* perf(web): use hash-wasm SHA-1 with pure-JS fallback for upload hashing by @mosh-dev in https://github.com/immich-app/immich/pull/30107
* fix: don't swallow fetch errors by @bo0tzz in https://github.com/immich-app/immich/pull/30496
* feat(mobile): map asset number by @YarosMallorca in https://github.com/immich-app/immich/pull/28911
* feat: allow users to re-run facial recognition for their group by @danieldietzler in https://github.com/immich-app/immich/pull/30965
* feat(web): view assets in map viewport by @rickytrevor in https://github.com/immich-app/immich/pull/27492
### 🐛 Bug fixes
* fix: make sure iOS memory widget render by @alextran1502 in https://github.com/immich-app/immich/pull/30172
* fix: calendar heatmap permissions by @danieldietzler in https://github.com/immich-app/immich/pull/30310
* fix: calendar heatmap api key permissions by @danieldietzler in https://github.com/immich-app/immich/pull/30314
* fix(deployment): matplotlib in rootless deployments by @mmomjian in https://github.com/immich-app/immich/pull/30328
* fix(mobile): refresh person thumbnail when the featured photo changes by @santoshakil in https://github.com/immich-app/immich/pull/29350
* fix: assetFileFilter path matching by @benbeckford in https://github.com/immich-app/immich/pull/30394
* fix: shared check for server setup availability by @bo0tzz in https://github.com/immich-app/immich/pull/30311
* fix(mobile): resolve owned assets when partner owns identical asset by @agg23 in https://github.com/immich-app/immich/pull/30137
* fix(web): Fix face thumbnail when swapping merge direction by @lhvy in https://github.com/immich-app/immich/pull/30466
* fix(server): reject invalid or deleted user when creating a partner by @djadji-gueye in https://github.com/immich-app/immich/pull/30431
* fix(server): remove the asset row when an upload fails after creating it by @santoshakil in https://github.com/immich-app/immich/pull/30349
* fix(mobile): correct mislabeled Bengali locale entry by @DrHaque in https://github.com/immich-app/immich/pull/30519
* fix(mobile): sync stack changes from the websocket by @santoshakil in https://github.com/immich-app/immich/pull/30479
* fix: metadata extraction as LensModel can be a float by @danieldietzler in https://github.com/immich-app/immich/pull/30512
* fix(mobile): run one more sync round when a request arrives mid sync by @santoshakil in https://github.com/immich-app/immich/pull/30478
* fix: use setRequireOriginal on SDK 29 and above by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29072
* fix(mobile): stale local renders after editing a photo on device by @santoshakil in https://github.com/immich-app/immich/pull/30415
* fix(mobile): stop websocket reconnect loop draining battery when server is unreachable by @santoshakil in https://github.com/immich-app/immich/pull/29901
* fix(mobile): stop long images squishing on ios by @santoshakil in https://github.com/immich-app/immich/pull/29367
* fix(mobile): keep backup remainder from going negative by @santoshakil in https://github.com/immich-app/immich/pull/29011
* fix(mobile): handle asset websocket events by @santoshakil in https://github.com/immich-app/immich/pull/30499
* fix(mobile): stop disabling androidx.startup initializers by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30559
* fix: map not updating after viewing an asset by @shenlong-tanwen in https://github.com/immich-app/immich/pull/30601
* fix(deployment): Add huggingface cache directory to Dockerfile by @mmomjian in https://github.com/immich-app/immich/pull/30357
* fix(mobile): video playback controls dead for backed up videos opened from search by @santoshakil in https://github.com/immich-app/immich/pull/30587
* fix(mobile): decode remote thumbnails at displayed size by @santoshakil in https://github.com/immich-app/immich/pull/29965
* fix(mobile): don't let a frozen sync block syncing on resume by @santoshakil in https://github.com/immich-app/immich/pull/29870
* fix: face label clipping by @danieldietzler in https://github.com/immich-app/immich/pull/30712
* fix: owner cascade delete album by @danieldietzler in https://github.com/immich-app/immich/pull/30692
* fix(mobile): prevent iOS status bar scroll to top during transitions by @agg23 in https://github.com/immich-app/immich/pull/30717
* fix(mobile): disable iOS smart quotes/dashes in email/password inputs by @agg23 in https://github.com/immich-app/immich/pull/30767
* fix(mobile): prevent snapping to center on pinch-to-zoom release (#29207) by @cmdPromptCritical in https://github.com/immich-app/immich/pull/29343
* fix: shared link create validation by @danieldietzler in https://github.com/immich-app/immich/pull/30762
* fix(mobile): mark finished downloads complete instead of leaving them stuck by @santoshakil in https://github.com/immich-app/immich/pull/29023
* fix: freeze on navigating back album description by @YarosMallorca in https://github.com/immich-app/immich/pull/30781
* fix(server): guard createAll against empty values list by @tech00exploere in https://github.com/immich-app/immich/pull/30837
* fix(server): respect backpressure in the sync stream by @enol5423 in https://github.com/immich-app/immich/pull/30764
* fix(server): update ocr & faces after asset edit by @YarosMallorca in https://github.com/immich-app/immich/pull/29303
* fix(mobile): resend an upload once when the connection dies before a response by @santoshakil in https://github.com/immich-app/immich/pull/30843
* fix(mobile): cannot deep link to memory lane (#30634) by @nikhilpodila in https://github.com/immich-app/immich/pull/30787
* fix: redis cli ping command by @mmomjian in https://github.com/immich-app/immich/pull/30329
* fix(server): do not throw on unparsable DB_URL when building backup arguments by @NoiceHax in https://github.com/immich-app/immich/pull/30759
* fix(server): Sort stacked assets by creation date by @timonrieger in https://github.com/immich-app/immich/pull/24033
* fix(web): gracefully handle map errors when WebGL is disabled by @meesfrensel in https://github.com/immich-app/immich/pull/26538
* fix(server): unicode email validation by @YarosMallorca in https://github.com/immich-app/immich/pull/30871
* fix(mobile): order album/place/person timelines by local date by @santoshakil in https://github.com/immich-app/immich/pull/29338
* chore(mobile): update flutter-maplibre-gl to 0.27.0 by @agg23 in https://github.com/immich-app/immich/pull/30892
* fix(web): download archives via html POST forms by @diogotcorreia in https://github.com/immich-app/immich/pull/30021
* fix(server): library exclusion patterns can soft-delete assets outside their directory by @PAtreju in https://github.com/immich-app/immich/pull/30850
* fix(mobile): dedupe stale remote_asset rows on sync by @santoshakil in https://github.com/immich-app/immich/pull/28445
* fix(server): correct asset dimensions from exif metadata by @fuergaosi233 in https://github.com/immich-app/immich/pull/29244
* fix: quote database owner in restore by @danieldietzler in https://github.com/immich-app/immich/pull/30905
* fix(mobile): permanently delete local copies when moving to the locked folder by @santoshakil in https://github.com/immich-app/immich/pull/29730
* fix(server): let a second metadata extraction replace stored AV metadata by @RxChi1d in https://github.com/immich-app/immich/pull/30900
* fix: do not exit search screen on back during multiselect by @YarosMallorca in https://github.com/immich-app/immich/pull/30689
* fix(mobile): respect 24h system setting by @YarosMallorca in https://github.com/immich-app/immich/pull/30792
* fix: maintentance return URL sanitization by @bwees in https://github.com/immich-app/immich/pull/30948
* fix: remove partner assets from existing memories by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28950
* fix(server): correct tag create operations by @jorbrock in https://github.com/immich-app/immich/pull/30877
* fix: thumbnail generation for specific SVGs by @danieldietzler in https://github.com/immich-app/immich/pull/30908
* fix(mobile): aspect ratio change by @ferraridamiano in https://github.com/immich-app/immich/pull/30939
* fix: throw a typed error on malformed api responses by @bo0tzz in https://github.com/immich-app/immich/pull/31006
* fix(web): restore timeline scroll when the asset id cannot be resolved by @thejeff77 in https://github.com/immich-app/immich/pull/30916
* fix(web): do not play memory video if the `MemoryVideoViewer` element is not visible by @Zlendy in https://github.com/immich-app/immich/pull/30947
* fix(web): preserve slideshow pause state when viewing video slides by @tech00exploere in https://github.com/immich-app/immich/pull/30278
* fix: draggable Immich logo by @danieldietzler in https://github.com/immich-app/immich/pull/31055
* fix(server): kill pg_dump when a backup fails so it stops holding table locks by @justadityaraj in https://github.com/immich-app/immich/pull/30851
* fix(web): misleading toast notification  by @brn-lin in https://github.com/immich-app/immich/pull/30976
* fix(web): map by @jrasm91 in https://github.com/immich-app/immich/pull/31056
* fix: external library statistics for excluded assets by @stevenjoezhang in https://github.com/immich-app/immich/pull/28462
* feat: same-second photos now sub-sort by filename by @andydotmp3 in https://github.com/immich-app/immich/pull/29528
### 📚 Documentation
* fix(docs): remove listing unraid as an "official" deployment by @mmomjian in https://github.com/immich-app/immich/pull/30323
* fix(docs): Revise config file instructions and notes by @mmomjian in https://github.com/immich-app/immich/pull/30418
* docs: fix identity provider examples in oauth guide by @fredrikekre in https://github.com/immich-app/immich/pull/30828
* docs: Update backup script to match manual/automatic backups by @Quantum-Cucumber in https://github.com/immich-app/immich/pull/26810
* docs: update remote-machine-learning.md by @Aviatorpaal in https://github.com/immich-app/immich/pull/28728
### 🌐 Translations
* feat: add cantonese for mobile by @danieldietzler in https://github.com/immich-app/immich/pull/30318
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/30296

## New Contributors
* @jaegeral made their first contribution in https://github.com/immich-app/immich/pull/30385
* @deveshkolte made their first contribution in https://github.com/immich-app/immich/pull/30223
* @gPinato made their first contribution in https://github.com/immich-app/immich/pull/30123
* @lhvy made their first contribution in https://github.com/immich-app/immich/pull/30466
* @djadji-gueye made their first contribution in https://github.com/immich-app/immich/pull/30462
* @DrHaque made their first contribution in https://github.com/immich-app/immich/pull/30519
* @statox made their first contribution in https://github.com/immich-app/immich/pull/30485
* @ihmcsm made their first contribution in https://github.com/immich-app/immich/pull/30742
* @baseballyama made their first contribution in https://github.com/immich-app/immich/pull/30782
* @enol5423 made their first contribution in https://github.com/immich-app/immich/pull/30764
* @mikes1991gh made their first contribution in https://github.com/immich-app/immich/pull/30574
* @nikhilpodila made their first contribution in https://github.com/immich-app/immich/pull/30787
* @fredrikekre made their first contribution in https://github.com/immich-app/immich/pull/30828
* @NoiceHax made their first contribution in https://github.com/immich-app/immich/pull/30759
* @Quantum-Cucumber made their first contribution in https://github.com/immich-app/immich/pull/26810
* @sacha-c made their first contribution in https://github.com/immich-app/immich/pull/30873
* @PAtreju made their first contribution in https://github.com/immich-app/immich/pull/30850
* @fuergaosi233 made their first contribution in https://github.com/immich-app/immich/pull/29244
* @jorbrock made their first contribution in https://github.com/immich-app/immich/pull/27909
* @RxChi1d made their first contribution in https://github.com/immich-app/immich/pull/30900
* @mosh-dev made their first contribution in https://github.com/immich-app/immich/pull/30107
* @thejeff77 made their first contribution in https://github.com/immich-app/immich/pull/30916
* @brn-lin made their first contribution in https://github.com/immich-app/immich/pull/30976
* @Aviatorpaal made their first contribution in https://github.com/immich-app/immich/pull/28728
* @stevenjoezhang made their first contribution in https://github.com/immich-app/immich/pull/28462
* @andydotmp3 made their first contribution in https://github.com/immich-app/immich/pull/29528
* @rickytrevor made their first contribution in https://github.com/immich-app/immich/pull/27492
* @immich-push-o-matic[bot] made their first contribution in https://github.com/immich-app/immich/pull/31066

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.1.0...v3.2.0-rc.1

### v3.1.0 - 2026-07-29
Source: https://github.com/immich-app/immich/releases/tag/v3.1.0

Welcome to Immich `v3.1.0`!

This release includes several quality of life improvements and another round of bug fixes. Keep reading below for the complete highlights.

## Highlights

- Upload wakelock (web)
- Undo archive (web)
- Filter assets by server filepath (workflows)
- Quick navigate to maintenance page (web)
- Better slideshow button accessibility (web)
- OIDC role claim sync improvements (OAuth)
- Invalidate sessions on password reset (admin-cli)

### Upload wakelock (web)

Similar to mobile, the web application will now automatically acquire a wakelock to prevent the screen from dimming while uploads are happening. This feature will require an HTTPS connection.

### Undo archive (web)

After archiving assets, the success notification now has an “undo” button to undo the action.

![Undo button on success notification](https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/48fe5c0071ecd3700696ea24516267dd.webp)

### Filter assets by server filepath (workflows)

The asset file filter has a new option “Use path”. When set to true, it will filter based on the actual path on the server rather than the original file name.

![](https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/f75b6701af0ad0acd16f281106e5d571.webp)

### Filter assets by EXIF metadata (workflows)

A new workflow filter has been added that allows you to filter assets based on their EXIF metadata fields. For now it only supports string comparisons, with numerical comparisons expected to come soon.

<img width="700" alt="Filter by EXIF metadata step configuration options" src="https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/10dbcaddcbeb9bfa7cab1e4029e0f70b.webp" />

### Quick navigate to maintenance page (web)

The command palette (`CTRL+K` or `/`) now includes an item for the maintenance page.

<img width="600" alt="Command palette with a maintenance page item" src="https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/28134831c6b1a5f1919ceecdadc1ae54.webp" />

### Better slideshow button visibility (web)

The slideshow buttons on the web are now wrapped in a container with a backdrop blur, making them easier to view when the current asset is very light.

![Slideshow controls on a low contrast image](https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/496215825fbad61a3b2a0c640b5c3aeb.webp)

### OIDC role claim sync improvements (OAuth)

The OAuth integration in Immich supports setting an initial `isAdmin` value for new users via a role claim. This same process has been updated to now _sync_ `isAdmin` on subsequent logins. Additionally, the role claim now supports both single values (`immich_role: 'admin'`) in addition to lists of values ( `immich_role: ["admin", "user"]`), making in more flexible.

### Invalidate sessions on password reset (admin-cli)

When using the admin command line interface to reset a password, there is now a new option to invalidate existing sessions.

```none
immich-admin reset-admin-password
Found Admin:
- ID=e65e6f88-2a30-4dbe-8dd9-1885f4889b53
- OAuth ID=
- Email=admin@example.com
- Name=Immich Admin
? Please choose a new password (optional) immich-is-cool
? Invalidate existing sessions? Yes
The admin password has been updated.
```

### Date range for map (mobile)

Similar to web, mobile now also supports filtering the map for assets within a given date range.

<img width="500" alt="Mobile map settings page date range options" src="https://static.immich.cloud/blog/48ff8c50-260a-4114-a8a0-117d8989f622/be25f538bcb69574ff21c15c2aa64b27.webp" />

---

<!-- Release notes generated using configuration in .github/release.yml at v3.1.0 -->

## What's Changed

### 🚨 Breaking Changes

- chore(mobile): drop support for iOS 14 by @agg23 in <https://github.com/immich-app/immich/pull/29780>

### 🚀 Features

- feat(cli): Add --visibility flag to immich CLI upload subcommand by @yuxincs in <https://github.com/immich-app/immich/pull/29614>
- feat(mobile): custom date range for map by @YarosMallorca in <https://github.com/immich-app/immich/pull/26205>

### 🌟 Enhancements

- feat(web): Keep show more open on duplicates by @MontejoJorge in <https://github.com/immich-app/immich/pull/29734>
- fix(server/workflow): add trigger for external libraries AssetCreate by @cratoo in <https://github.com/immich-app/immich/pull/29597>
- chore(seo): remove redundant twitter metadata tags by @cevdetta in <https://github.com/immich-app/immich/pull/29801>
- feat(web): add wake lock when uploading assets by @diogotcorreia in <https://github.com/immich-app/immich/pull/29820>
- feat(web): undo archive from toast by @YarosMallorca in <https://github.com/immich-app/immich/pull/27061>
- feat: workflow filter assets by upload path by @benbeckford in <https://github.com/immich-app/immich/pull/30000>
- feat(web): add maintenance link to command palette by @yamishi13 in <https://github.com/immich-app/immich/pull/30016>
- feat: add album asset event handling by @timonrieger in <https://github.com/immich-app/immich/pull/29008>
- fix(web): improve slideshow controls visibility on bright backgrounds by @tech00exploere in <https://github.com/immich-app/immich/pull/29950>
- fix: re-evaluate OIDC role claim on every login and support array values by @ImperatorRuscal in <https://github.com/immich-app/immich/pull/29991>
- feat: exif metadata workflow filter by @benbeckford in <https://github.com/immich-app/immich/pull/29295>
- feat: password invalidate sessions by @jrasm91 in <https://github.com/immich-app/immich/pull/30125>

### 🐛 Bug fixes

- fix(mobile): apply exif orientation to remote raw photos on android by @santoshakil in <https://github.com/immich-app/immich/pull/29906>
- fix(web): hide stack thumbnail tray in slideshow mode by @tech00exploere in <https://github.com/immich-app/immich/pull/29918>
- fix(web): use Container component for responsive admin maintenance la… by @tech00exploere in <https://github.com/immich-app/immich/pull/29917>
- fix(server): updated default CSP config to support videos from V3 player by @l0ll098 in <https://github.com/immich-app/immich/pull/29830>
- fix(server): workflow date filter, make end date inclusive by @kigrup in <https://github.com/immich-app/immich/pull/29876>
- fix(web): URI encode slug and reduce confusion for users by @meesfrensel in <https://github.com/immich-app/immich/pull/29796>
- fix(web): clear birth date by @danieldietzler in <https://github.com/immich-app/immich/pull/29959>
- fix(server): disable heif security limit by @mertalev in <https://github.com/immich-app/immich/pull/29954>
- fix: zero byte image uploads by @rrrockey in <https://github.com/immich-app/immich/pull/29426>
- fix(server): return workflow steps in ascending order by @benbeckford in <https://github.com/immich-app/immich/pull/29999>
- fix(mobile): update album creation to use user-defined name from dialog by @LeLunZ in <https://github.com/immich-app/immich/pull/30002>
- fix: long press share quality override preference settings by @alextran1502 in <https://github.com/immich-app/immich/pull/30030>
- fix(web): align ContextMenu z-index with design-system token by @tech00exploere in <https://github.com/immich-app/immich/pull/30015>
- fix(web): refresh folder view after asset deletion by @tech00exploere in <https://github.com/immich-app/immich/pull/29899>
- fix: do not show the whats new page on fresh login by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/30072>
- fix(mobile): prevent crash on video widget dispose by @agg23 in <https://github.com/immich-app/immich/pull/30078>
- fix(web): attach file picker input to DOM so iOS Safari fires change … by @mrxder in <https://github.com/immich-app/immich/pull/29660>
- fix: timebuckets locked permissions by @danieldietzler in <https://github.com/immich-app/immich/pull/30066>
- fix: search statistics locked folder permissions by @danieldietzler in <https://github.com/immich-app/immich/pull/30063>
- fix(web): fix Country/State filters when set to Unknown by @compscitwilight in <https://github.com/immich-app/immich/pull/30026>
- fix(server): file uploads for files with extension only filenames by @compscitwilight in <https://github.com/immich-app/immich/pull/30024>
- fix(mobile): stop double close animation when dismissing an asset by @santoshakil in <https://github.com/immich-app/immich/pull/29413>
- fix(mobile): back up files moved into a watched folder on android by @santoshakil in <https://github.com/immich-app/immich/pull/29872>
- fix(web): lens model search by @jrasm91 in <https://github.com/immich-app/immich/pull/30088>
- fix(mobile): add album picker to the partner view bottom sheet by @santoshakil in <https://github.com/immich-app/immich/pull/30099>
- fix(mobile): prevent duplicate album creation during submission by @LeLunZ in <https://github.com/immich-app/immich/pull/30003>
- fix(mobile): properly group download tasks for Live Photos by @agg23 in <https://github.com/immich-app/immich/pull/29952>
- fix(mobile): show real error when an asset can't be added to an album by @santoshakil in <https://github.com/immich-app/immich/pull/29754>
- fix(mobile): treat wired ethernet as unmetered on ios by @santoshakil in <https://github.com/immich-app/immich/pull/29351>
- fix(server): send id\_token\_hint on OIDC logout by @lorypota in <https://github.com/immich-app/immich/pull/29720>
- fix(mobile): refresh asset stack after deleting viewer item by @PeterOmbodi in <https://github.com/immich-app/immich/pull/28164>
- fix: limit ocr overlay to images by @YarosMallorca in <https://github.com/immich-app/immich/pull/30116>
- fix: disable slideshow crossfade on reduced motion by @YarosMallorca in <https://github.com/immich-app/immich/pull/29826>
- fix(mobile): map unresponsive after viewing asset by @YarosMallorca in <https://github.com/immich-app/immich/pull/27036>
- fix(mobile): send date-only value for memories query param by @ajuijas in <https://github.com/immich-app/immich/pull/30049>
- fix: admin user details responsive layout by @YarosMallorca in <https://github.com/immich-app/immich/pull/30114>
- fix: backup delay translation key parsing by @YarosMallorca in <https://github.com/immich-app/immich/pull/30112>
- fix(web): use correct date field for shift-click range in Recently Added by @okxint in <https://github.com/immich-app/immich/pull/30071>
- fix(server): dissolve stack when its non-primary assets are deleted by @justadityaraj in <https://github.com/immich-app/immich/pull/29354>
- fix: always set extension from provided file by @bo0tzz in <https://github.com/immich-app/immich/pull/29839>
- fix: locked view and asset view provider by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/30136>
- fix(mobile): birthday picker date order follows locale by @santoshakil in <https://github.com/immich-app/immich/pull/29419>
- fix(web): restore correct back route when opening person asset via direct URL by @okxint in <https://github.com/immich-app/immich/pull/30129>
- fix(web): mirror asset viewer navigation icons in RTL by @noboike in <https://github.com/immich-app/immich/pull/30151>
- fix(mobile): allow URL validation to pass when scheme is not provided by @agg23 in <https://github.com/immich-app/immich/pull/30142>
- fix: run background tasks in root isolate by @shenlong-tanwen in <https://github.com/immich-app/immich/pull/30101>
- fix(web): mirror onboarding navigation icons in RTL by @noboike in <https://github.com/immich-app/immich/pull/30158>
- fix: min faces user preference by @jrasm91 in <https://github.com/immich-app/immich/pull/30177>
- fix(web): use RTL transform origin in AdaptiveImage by @noboike in <https://github.com/immich-app/immich/pull/30182>
- fix: don't skip person thumbnail generation if ML is disabled by @bo0tzz in <https://github.com/immich-app/immich/pull/30194>
- fix: shared by user detail panel by @danieldietzler in <https://github.com/immich-app/immich/pull/30187>
- fix(mobile): prevent timeline scroll to top on unrelated pages by @agg23 in <https://github.com/immich-app/immich/pull/30281>

### 📚 Documentation

- chore(security.txt): bump expired Expires field (RFC 9116) by @kobihikri in <https://github.com/immich-app/immich/pull/29932>
- fix(docs): remove ref to synology channel by @mmomjian in <https://github.com/immich-app/immich/pull/30051>
- fix: hypertext link to example docker-compose.rootless.yml by @upmcplanetracker in <https://github.com/immich-app/immich/pull/30155>

### 🌐 Translations

- feat(docs): add bulgarian readme by @nedevski in <https://github.com/immich-app/immich/pull/29427>
- chore(web): update translations by @weblate in <https://github.com/immich-app/immich/pull/29781>

## New Contributors

- @kobihikri made their first contribution in <https://github.com/immich-app/immich/pull/29932>
- @kigrup made their first contribution in <https://github.com/immich-app/immich/pull/29876>
- @yuxincs made their first contribution in <https://github.com/immich-app/immich/pull/29614>
- @cevdetta made their first contribution in <https://github.com/immich-app/immich/pull/29801>
- @mrxder made their first contribution in <https://github.com/immich-app/immich/pull/29660>
- @compscitwilight made their first contribution in <https://github.com/immich-app/immich/pull/30026>
- @nedevski made their first contribution in <https://github.com/immich-app/immich/pull/29427>
- @yamishi13 made their first contribution in <https://github.com/immich-app/immich/pull/30016>
- @lorypota made their first contribution in <https://github.com/immich-app/immich/pull/29720>
- @ImperatorRuscal made their first contribution in <https://github.com/immich-app/immich/pull/29991>
- @ajuijas made their first contribution in <https://github.com/immich-app/immich/pull/30049>
- @justadityaraj made their first contribution in <https://github.com/immich-app/immich/pull/29354>
- @pavel-miniutka made their first contribution in <https://github.com/immich-app/immich/pull/29939>
- @noboike made their first contribution in <https://github.com/immich-app/immich/pull/30151>
- @upmcplanetracker made their first contribution in <https://github.com/immich-app/immich/pull/30155>

**Full Changelog**: <https://github.com/immich-app/immich/compare/v3.0.3...v3.1.0>

### v3.0.3 - 2026-07-15
Source: https://github.com/immich-app/immich/releases/tag/v3.0.3

# v3.0.3

- various bug fixes
- we push to our own F-Droid repo at https://app.futo.org/fdroid/repo now. If you're using F-Droid, please pull the application from there from now on
- fixes an issue where LivePhotos upload from the background isn't showing up. 

> [!Note]
> In some specific circumstances, newly uploaded Live Photos could have broken thumbnails. If you see any such cases, please run the "missing" job for thumbnails or wait for the respective nightly job to clear it up.

<!-- Release notes generated using configuration in .github/release.yml at v3.0.3 -->

## What's Changed
### 🚀 Features
* feat: publish app releases to FUTO F-Droid repo by @bo0tzz in https://github.com/immich-app/immich/pull/29804
### 🐛 Bug fixes
* fix(web): closing plugin method picker selects "unknown" method by @benbeckford in https://github.com/immich-app/immich/pull/29784
* fix: unauthorized album owner update by @danieldietzler in https://github.com/immich-app/immich/pull/29883
* fix: still part of live photo hidden on bg upload by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29884
* fix: system appbar icon color has incorrect color in asset viewer by @alextran1502 in https://github.com/immich-app/immich/pull/29885
* fix: locked visibility in search random endpoint by @danieldietzler in https://github.com/immich-app/immich/pull/29887
* fix(mobile): send a full datetime from the android memories widget by @santoshakil in https://github.com/immich-app/immich/pull/29689
* fix: memory search date validation by @danieldietzler in https://github.com/immich-app/immich/pull/29907
* fix(server): set hvc1 tag when using hwa by @mertalev in https://github.com/immich-app/immich/pull/29908
* fix(mobile): clear zoom state when swapping assets by @agg23 in https://github.com/immich-app/immich/pull/29909
* fix: Ken Burns effect on sliver app bar jittery on Android by @alextran1502 in https://github.com/immich-app/immich/pull/29890
### 📚 Documentation
* fix(docs): update fdroid link  by @mmomjian in https://github.com/immich-app/immich/pull/29797
* feat: system integrity docs by @danieldietzler in https://github.com/immich-app/immich/pull/29911
### 🌐 Translations
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29774
* fix(mobile): correct person age singular pluralization by @tech00exploere in https://github.com/immich-app/immich/pull/29868

## New Contributors
* @tech00exploere made their first contribution in https://github.com/immich-app/immich/pull/29868

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.0.2...v3.0.3

### v3.0.2 - 2026-07-09
Source: https://github.com/immich-app/immich/releases/tag/v3.0.2

# v3.0.2

This patch release addresses various bugs from v3 release and adds an additional filter to workflows

<!-- Release notes generated using configuration in .github/release.yml at v3.0.2 -->

## What's Changed
### 🌟 Enhancements
* fix(web): add ARIA label to ServerStatisticsCard by @tjhorner in https://github.com/immich-app/immich/pull/29497
* feat(server): hls variant configuration by @mertalev in https://github.com/immich-app/immich/pull/29613
* feat: user agnostic database restore by @danieldietzler in https://github.com/immich-app/immich/pull/29512
* feat(server): date workflow filter by @benbeckford in https://github.com/immich-app/immich/pull/29040
### 🐛 Bug fixes
* fix: re-add gCastEnabled negation by @bo0tzz in https://github.com/immich-app/immich/pull/29499
* fix: downmix audio to stereo to fix broken channel layout by @lukasdotcom in https://github.com/immich-app/immich/pull/29485
* fix: live transcoding when viewing from a link share by @lukasdotcom in https://github.com/immich-app/immich/pull/29471
* fix: web search timeline visibility by @danieldietzler in https://github.com/immich-app/immich/pull/29518
* fix(web): missing i18n strings by @wonsukchoi in https://github.com/immich-app/immich/pull/29612
* fix: chinese browser locales recognition by @danieldietzler in https://github.com/immich-app/immich/pull/29622
* chore: improve added to album messages by @danieldietzler in https://github.com/immich-app/immich/pull/29641
* fix(mobile): fix 10-bit heic and avif colors on android by @santoshakil in https://github.com/immich-app/immich/pull/29631
* fix(mobile): match iOS scroll to top and tabbar scroll (#28469) by @agg23 in https://github.com/immich-app/immich/pull/29705
* fix: wrap migrations in transaction by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29664
* fix: oauth account linking by @danieldietzler in https://github.com/immich-app/immich/pull/29624
* fix: incorrect grouping of recently added assets by @benbeckford in https://github.com/immich-app/immich/pull/29666
* fix: integrity checks checksum pagination by @danieldietzler in https://github.com/immich-app/immich/pull/29516
* fix(mobile): missing crop options and rotation scaling by @bwees in https://github.com/immich-app/immich/pull/29645
* fix(mobile): properly handle live photos locally by @agg23 in https://github.com/immich-app/immich/pull/29462
* fix: integrity checks dto validation by @danieldietzler in https://github.com/immich-app/immich/pull/29621
* fix(mobile): http request handling after isolate death by @mertalev in https://github.com/immich-app/immich/pull/29714
* fix: do not log out on automatic url switch by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29715
* fix(server): stream ffprobe packets by @mertalev in https://github.com/immich-app/immich/pull/29723
* fix: search metadata for album shared links by @danieldietzler in https://github.com/immich-app/immich/pull/29742
* fix(web): clear asset selection when search context changes by @khanguyen74 in https://github.com/immich-app/immich/pull/29738
* fix(mobile): update timeline args on layout constraint changes by @santoshakil in https://github.com/immich-app/immich/pull/29653
* fix: iso date parsing for three digit years by @danieldietzler in https://github.com/immich-app/immich/pull/29739
* fix: missing files integrity checks by @danieldietzler in https://github.com/immich-app/immich/pull/29737
* fix(mobile): play videos from search results and folder view by @santoshakil in https://github.com/immich-app/immich/pull/29693
* fix(web): recursively unnest class arrays by @meesfrensel in https://github.com/immich-app/immich/pull/29755
* fix: emit album update event when uploading assets through shared link by @danieldietzler in https://github.com/immich-app/immich/pull/29757
* fix(web): always initialize language manager to set lang and dir by @meesfrensel in https://github.com/immich-app/immich/pull/29696
### 📚 Documentation
* chore: update docs with v3 tags by @alextran1502 in https://github.com/immich-app/immich/pull/29312
* fix(docs): use correct heading name for DB dump by @track0x1 in https://github.com/immich-app/immich/pull/29483
* feat(docs): add Malayalam language support in README files by @jinskjoy in https://github.com/immich-app/immich/pull/29593
* fix(docs): clarify version policy by @mmomjian in https://github.com/immich-app/immich/pull/29654
### 🌐 Translations
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29415

## New Contributors
* @tjhorner made their first contribution in https://github.com/immich-app/immich/pull/29497
* @wonsukchoi made their first contribution in https://github.com/immich-app/immich/pull/29612
* @track0x1 made their first contribution in https://github.com/immich-app/immich/pull/29483
* @jinskjoy made their first contribution in https://github.com/immich-app/immich/pull/29593
* @khanguyen74 made their first contribution in https://github.com/immich-app/immich/pull/29738

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.0.1...v3.0.2

### v3.0.1 - 2026-07-02
Source: https://github.com/immich-app/immich/releases/tag/v3.0.1

# v3.0.1

- Fixes a bug that causes albums don't show up in the mobile app

## What's Changed
### 🚀 Features
* feat(web): recently added link in sidebar by @benbeckford in https://github.com/immich-app/immich/pull/29039
### 🐛 Bug fixes
* fix: albums broken on v2 mobile clients by @shenlong-tanwen in https://github.com/immich-app/immich/pull/29446
* fix: setting input field description spacing for description snippet by @danieldietzler in https://github.com/immich-app/immich/pull/29433
### 🌐 Translations
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29410


**Full Changelog**: https://github.com/immich-app/immich/compare/v3.0.0...v3.0.1

### v3.0.0 - 2026-07-02
Source: https://github.com/immich-app/immich/releases/tag/v3.0.0

# v3.0.0

Welcome to Immich `v3.0.0`!

After months of hard work from the team and our amazing contributors, we're thrilled to announce the next major version of Immich: `v3.0.0`!  🎉 

## Breaking changes

This release includes several breaking changes; read the full migration guide [here](https://immich.app/blog/v3-migration). *It's worth mentioning that many of the breaking changes are updates to API endpoints and affect only **third-party tools** that integrate with Immich's API*. For the vast majority of users, updating works exactly as it always has.

## How to update

> [!WARNING]
> `v3.0.0` drops support for pgvecto.rs. If you run Immich before `v1.133.0` and haven't done the migration step yet, see the migration guide here. https://docs.immich.app/install/upgrading/#migrating-to-vectorchord

First, update the `IMMICH_VERSION` in your `.env` file to `v3`:

```diff
- IMMICH_VERSION=v2
+ IMMICH_VERSION=v3
```

Then run the usual update commands:

```bash
docker compose pull && docker compose up -d
```

## Release candidates

If you missed it, `v3.0.0` was the first time we used release candidates, also known as prereleases. Release candidates are tested but not yet official releases of Immich, and they allow us to find and fix any outstanding bugs before a final release. If you would like to be notified about release candidates directly through Immich, you can change the release channel from "Stable" to "Release candidate" in the `Admin settings > Version check` options ([here](https://my.immich.app/admin/system-settings?isOpen=version-check)).

<img alt="New release channel option in version check settings" src="https://github.com/user-attachments/assets/fc8f6008-d486-4915-ad1b-feaddb856315" />

## New Merch

As part of this release, we're happy to announce we also have some new swag for you!

* Kids clothing: For those who are likely the reason for your Immich library's size
* Colored embroidery: We now have clothes with a full color embroidered Immich logo

<a href="https://immich.store/collections/immich-3-0">
<img width="1200" alt="immich-store (1)" src="https://github.com/user-attachments/assets/ce114e7b-1424-4eca-975d-b23debadb32b" />
</a>





Check it out now at [https://immich.store](https://immich.store/collections/immich-3-0)!

## Highlights

Now, let's get right into all the new features in this release:

* Mobile non-destructive editing
* Workflows (preview)
* Background backup improvement
* Recently added page
* Integrity checks
* Slideshow on mobile app 
* HLS and real-time video transcoding (preview)
* New video player for web
* Open photo in Immich as gallery on Android
* OCR on mobile app
* Upload asset directly to album on the mobile app
* Option to select image size when sharing on the mobile app
* Timeline performance improvement for browsing a large amount of assets in a single month

### Mobile non-destructive editing

<p align="center">
<img width="300" alt="image" src="https://github.com/user-attachments/assets/e9ddf97c-a4f8-42c1-9910-49ef3c8d4b0a" />
</p>


This is a follow-up to Image Editing on the web, which was released in `v2.5.0`. This feature allows you to make non-destructive edits to your photos inside of Immich. Until now, the mobile editor used a completely different system that created new assets instead of editing the photo in place.

With this update, we bring a new, easier-to-use editor to mobile devices that has the same features as the web version. You can now edit photos directly in the mobile app, including cropping, rotating, and adjusting your images without ever touching the original file. Similar to the web, edits are non-destructive, so you can revisit or revert them at any time. You can even make edits on mobile and then adjust them on the web later!

Some features from the previous mobile editing implementation have been removed including:

* Recoloring photos
* Editing live photos
* Editing local assets

We have plans to bring some of these capabilities back in future releases.

### Workflows (preview)

The first preview of Workflows is here! Workflows let you automate actions in your library by chaining triggers, filters, and actions together with a drag-and-drop builder. This is the foundation for many exciting automations to come, and we'd love your feedback as we continue building on it.

You can access the feature from [Utilities > Workflows](https://my.immich.app/workflows) on the web.

<img width="800"  alt="Workflows link on the utilities page" src="https://github.com/user-attachments/assets/db7e139e-89b0-481a-9a66-530a40dc175a" />


From there, you can either create a new blank workflow or browse the premade templates to get a basic understanding of how workflows can be used.

<p align="center">
<img width="400" alt="image" src="https://github.com/user-attachments/assets/23fdb017-e439-4221-9be8-a14bd690fa9b" />
</p>

#### Workflows editor

<img alt="Workflow editor with an example workflow" src="https://github.com/user-attachments/assets/c6a569de-d884-4bdb-8bb0-0ff2c805bfb9" />


In the workflows editor, you can switch between the Visual or JSON editor. The visual editor is nice for building out the workflow; the JSON editor is nice for sharing and receiving workflow content from others.

In each workflow, there is a ***trigger*** and a sequence of ***steps.***

* Trigger: this is the entry point of each workflow; when the trigger occurs, the steps are evaluated.
* Steps: they include Filters (conditions) and Actions (effects); they can be combined to produce the desired effect of the use case you aim for.

<p align="center">
<img width="400" alt="List of available workflow steps" src="https://github.com/user-attachments/assets/50e89454-2bf9-4d41-bfa6-fd54f8944ea3" />
</p>

#### Sharing a workflow

You can share the workflow you made with others in two ways: text and JSON. Text is nice for sharing on a forum or for show-and-tell content. JSON is nice for others to make an exact copy of your workflow's configuration.

You can copy the text in the workflows summary panel on the lower right of the screen

<p align="center">
<img width="400"  alt="workflow summary in text" src="https://github.com/user-attachments/assets/dda24c88-f403-4189-a57b-71f6da3816e7" />
</p>

You can share the JSON content from the copy workflows button in the app bar, switch to the JSON editor, or use the `Show schema` button in the context menu in the workflows list

<img  alt="JSON editor" src="https://github.com/user-attachments/assets/307297cc-36d6-477c-bd72-d52be1dec0c5" />

<img  alt="Show workflow schema" src="https://github.com/user-attachments/assets/b6efada4-44fc-4d35-9e24-0f143c003313" />


> [!NOTE]
> Please use this [discussion thread](https://github.com/immich-app/immich/discussions/29167) to propose new ideas of triggers and actions. We are looking for extensive feedback and suggestions from you all.

### Background backup improvements

Background backup on Android is now significantly more reliable. Previously, the background backup on Android was limited to newly taken photos. Now, the app uses a new periodic task scheduler, which allows you to upload your entire library in the background, and it plays nicer with Android's background execution limits, properly cleans up tasks, and warns you when battery optimization and notification settings might interfere with backups.

On iOS, the background refresh task now runs its sync and upload work in parallel, so uploads actually start within the short time window iOS allows.

<p align="center">
<img width="300"  alt="Enable backup option on mobile" src="https://github.com/user-attachments/assets/82be41f3-93b9-4231-9f91-53eb317bb3fe" />
</p>

### Recently added page

A new "Recently Added" page on the web and mobile lets you browse your library sorted by when assets were added to Immich, rather than when they were taken. This makes it easier to find what's new when browsing a new batch of imports. You can find the new page in the "Explore" tab on the web and in the "Search" tab on mobile.

<img width="798" height="220" alt="Recently added" src="https://github.com/user-attachments/assets/d4729864-f736-4554-a672-91861aad5f7f" />


### Integrity checks

The maintenance page has gotten a new addition: integrity reports! Immich will scan its directories on your file system, and compare it to what it has stored in its database. If there are deviations, they will be surfaced as 

* untracked, if there is a file in Immich's directories that Immich does not know of
* missing, if Immich references a file in its database that does not exist in that place (anymore)
* a checksum mismatch, if the checksum of the file on disk does not match the checksum Immich has stored for that file. Typically, this would happen through file corruption but could also be the result of a bad rename.

<img alt="Integrity report on the maintenance page showing a count of untracked and missing files, as well as checksum mismatches." src="https://github.com/user-attachments/assets/0e59537e-89b7-4d06-b5e6-731bb1e453c0" />

You can configure when and how long the job runs each night. 

<img width="800" alt="image" src="https://github.com/user-attachments/assets/13da49ac-5cfa-40a1-b852-b89b0ed7fff6" />


### Slideshow (mobile)

The slideshow experience comes to mobile! You can now sit back and let your photos and videos play across the screen, just like on the web.

<p align="center">
<img width="300" alt="Slideshow view on mobile" src="https://github.com/user-attachments/assets/b3325f3c-0505-405f-9b79-322f738030f4" />
</p>

### HLS and Real-Time Video transcoding (preview)

Immich can now transcode videos on-the-fly without needing to generate offline transcodes. This has been a long-requested feature with many benefits:

* Quality switching (both manual and automatic)
* Transcoding to the best codecs supported by the client
* Lower storage overhead when offline transcoding is disabled
* HDR for compatible clients (not implemented yet)
* Remuxing rather than transcoding the original when bandwidth allows it (not implemented yet)

Please note that this feature is still experimental and can change behavior from version to version. It's currently only implemented in the web app, with the mobile app implementation in progress.

To enable real-time transcoding, go to the [video transcoding settings](https://my.immich.app/admin/system-settings?isOpen=video-transcoding+realtime-transcoding) (scroll down). Offline transcoding isn't directly affected by enabling it, so if you'd like to disable offline transcoding, you should also adjust the transcode policy. 


> [!NOTE]
> For assets imported prior to v3, you will also need to re-run Metadata Extraction in the job panel for them to be re-processed.


<img alt="HLS Transcoding settings" src="https://github.com/user-attachments/assets/6313ea40-ae1a-4495-aaea-212ef67fd338" />

Keep in mind that your server needs to be powerful enough to transcode in real-time for this feature to work well. Hardware acceleration is recommended, but not required, when using this feature.

### New video player for web

A new custom video player on the web app ensures all your devices share the same controls and layout, matching the Immich design. Some basic functions, like changing the playback rate, are available. This should also fix a lot of the problems on iOS, where the OS's controls are hidden behind the Immich navbar.

### Open photos in Immich as a gallery on Android

Immich can now act as a gallery/image viewer app on Android. Tap a photo or video in another app, choose Immich, and it opens directly in the asset viewer with options to share the file or upload it to your library.

This is the first iteration of the feature, and refinements to how Immich recognizes files that are already in your library are on the way

<img width="350" alt="image" src="https://github.com/user-attachments/assets/f98c2a65-1b84-4580-a7af-ead54ab737d8" />
<img width="350" alt="image" src="https://github.com/user-attachments/assets/fb783bed-c6c4-4634-af71-c2e888274121" />



### OCR on the mobile app

The asset viewer now has a toggle that highlights recognized text in a photo, and you can select and copy it directly from the image.

<p align="center">
<img width="350" alt="OCR in the mobile app" src="https://github.com/user-attachments/assets/5f870d38-53a5-4b05-9dba-5d8838b86934" />
</p>

### Upload assets directly to an album on mobile

You can now upload local photos directly to an album in the mobile app, including from the asset bottom sheet, instead of uploading first and organizing later. A small change that removes a lot of friction from the backup-and-organize flow.

### Select image size when sharing on mobile

When sharing photos from the mobile app, you can now choose the image size before sending; it is handy for keeping shared files small for messaging apps while preserving the option to share at full quality when needed.

You can change the default behavior in the `App Settings > Preferences`

<p align="center">
<img width="350"  alt="Share file's size settings" src="https://github.com/user-attachments/assets/fe1c95d7-39e4-4c25-8981-dea4d07fce5a" />
</p>

You can also pick the option when sharing on-the-fly by long pressing the `Share` button

<p align="center">
<img width="350"  alt="On-the-fly picker" src="https://github.com/user-attachments/assets/667b79a7-efac-462b-8736-9e674e083d6b" />
</p>

### Timeline performance Improvements

Browsing months with a large number of assets is now dramatically smoother and prevents the browser tab from locking up when your instance encounters that scenario.


## Support Immich

<p align="center">

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjY2eWc5Y2F0ZW56MmR4aWE0dDhzZXlidXRmYWZyajl1bWZidXZpcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/87CKDqErVfMqY/giphy.gif" width="450" title="SUPPORT THE PROJECT!">

</p>


If you find the project helpful, you can support Immich by purchasing a product key at <https://buy.immich.app> or our merchandise at <https://immich.store>

<!-- Release notes generated using configuration in .github/release.yml at v3.0.0 -->

## What's Changed
### 🚨 Breaking Changes
* refactor!: migrate class-validator to zod by @timonrieger in https://github.com/immich-app/immich/pull/26597
* refactor!: remove replace asset by @jrasm91 in https://github.com/immich-app/immich/pull/27022
* refactor!: remove my shared link dto by @jrasm91 in https://github.com/immich-app/immich/pull/27023
* chore!: remove deprecated env variables by @jrasm91 in https://github.com/immich-app/immich/pull/27802
* chore!: remove getRandom api endpoint by @bwees in https://github.com/immich-app/immich/pull/27780
* chore!: remove unused token response param by @jrasm91 in https://github.com/immich-app/immich/pull/27805
* refactor: yeet old timeline by @shenlong-tanwen in https://github.com/immich-app/immich/pull/27666
* chore!: remove old timeline sync endpoints by @jrasm91 in https://github.com/immich-app/immich/pull/27804
* chore!: remove deviceId and deviceAssetId by @danieldietzler in https://github.com/immich-app/immich/pull/27818
* chore!: rename API key schemas by @jrasm91 in https://github.com/immich-app/immich/pull/27828
* chore!: remove without assets by @jrasm91 in https://github.com/immich-app/immich/pull/27835
* fix: oauth issuerUrl validation by @bo0tzz in https://github.com/immich-app/immich/pull/27848
* fix!: do not allow insecure oauth requests by default by @bo0tzz in https://github.com/immich-app/immich/pull/27844
* fix!: set duration to null when not present by @meesfrensel in https://github.com/immich-app/immich/pull/26982
* chore!: remove /api/server/theme endpoint by @jrasm91 in https://github.com/immich-app/immich/pull/27880
* chore!: migrate album owner to album_user by @danieldietzler in https://github.com/immich-app/immich/pull/27467
* refactor!: change number to integer types by @timonrieger in https://github.com/immich-app/immich/pull/27912
* refactor(server)!: move correlationId to X-Correlation-ID response header by @timonrieger in https://github.com/immich-app/immich/pull/28139
* refactor(server)!: remove redundant error and statusCode fields from error responses by @timonrieger in https://github.com/immich-app/immich/pull/28140
* chore(server)!: drop pgvecto.rs support by @mertalev in https://github.com/immich-app/immich/pull/28159
* chore!: duration in milliseconds by @mertalev in https://github.com/immich-app/immich/pull/28003
* refactor(server)!: sanitize error messages to avoid leaking resource details by @timonrieger in https://github.com/immich-app/immich/pull/28154
* refactor(server)!: structured validation error responses by @timonrieger in https://github.com/immich-app/immich/pull/28204
* feat(server)!: add isOwned filter to albums API by @timonrieger in https://github.com/immich-app/immich/pull/28213
* chore(ml)!: require numpy 2.4 by @mertalev in https://github.com/immich-app/immich/pull/28158
* fix(deps): update dependency nestjs-otel to v8 by @renovate[bot] in https://github.com/immich-app/immich/pull/27863
* chore(ml)!: remove deprecated envs by @mertalev in https://github.com/immich-app/immich/pull/28326
* chore(server)!: remove libopus enum by @mertalev in https://github.com/immich-app/immich/pull/28325
* refactor!: remove asset faces from AssetResponseDto by @bwees in https://github.com/immich-app/immich/pull/27779
* refactor(server)!: drop empty string to null conversion by @timonrieger in https://github.com/immich-app/immich/pull/28808
* refactor(server)!: remove changeExpiryTime by @timonrieger in https://github.com/immich-app/immich/pull/28816
* refactor!: disallow star rating < 1 by @meesfrensel in https://github.com/immich-app/immich/pull/27896
* fix!: search endpoints visibility can be omitted by @danieldietzler in https://github.com/immich-app/immich/pull/29385
### 🫥 Deprecated Changes
* refactor(server): deprecate PUT routes in favor of PATCH by @timonrieger in https://github.com/immich-app/immich/pull/28859
### 🔒 Security
* fix: run profile picture through thumbnail pipeline by @bo0tzz in https://github.com/immich-app/immich/pull/27890
### 🚀 Features
* feat: mobile editing by @bwees in https://github.com/immich-app/immich/pull/25397
* feat: album map markers endpoint by @jrasm91 in https://github.com/immich-app/immich/pull/27830
* feat(server): added backchannel logout api endpoint by @santanoce in https://github.com/immich-app/immich/pull/26235
* feat(server): add OIDC logout URL override option by @LJspice in https://github.com/immich-app/immich/pull/27389
* feat: android periodic work manager task by @shenlong-tanwen in https://github.com/immich-app/immich/pull/23563
* feat(web): custom video player controls by @meesfrensel in https://github.com/immich-app/immich/pull/26183
* feat(web): add full-path search mode to UI by @mws-weekend-projects in https://github.com/immich-app/immich/pull/26758
* feat: recently added assets page by @benbeckford in https://github.com/immich-app/immich/pull/28272
* feat(mobile): slideshow view by @benbeckford in https://github.com/immich-app/immich/pull/28421
* feat(mobile): "Add Tags" asset multiselect option by @benjamonnguyen in https://github.com/immich-app/immich/pull/26269
* feat: workflows & plugins by @jrasm91 in https://github.com/immich-app/immich/pull/26727
* feat(server): hls with real-time transcoding by @mertalev in https://github.com/immich-app/immich/pull/28230
* feat(web): hls player by @mertalev in https://github.com/immich-app/immich/pull/28312
* feat(mobile): Android. Immich as a gallery / image viewer app by @PeterOmbodi in https://github.com/immich-app/immich/pull/26109
* feat: user upload heatmap by @bondeabhijeet in https://github.com/immich-app/immich/pull/28593
* feat(mobile): ocr support by @YarosMallorca in https://github.com/immich-app/immich/pull/26523
* feat: geolocation workflow filter by @benbeckford in https://github.com/immich-app/immich/pull/28961
* feat: image quality option in sharing by @alextran1502 in https://github.com/immich-app/immich/pull/28918
* feat: integrity check jobs (missing files, untracked files, checksums) by @insertish in https://github.com/immich-app/immich/pull/24205
* feat: new feature message by @alextran1502 in https://github.com/immich-app/immich/pull/29388
### 🌟 Enhancements
* feat(web): persist state of file path information in details panel by @cratoo in https://github.com/immich-app/immich/pull/27770
* feat: commands by @jrasm91 in https://github.com/immich-app/immich/pull/27546
* feat: upgrade immich/ui by @jrasm91 in https://github.com/immich-app/immich/pull/27792
* feat: filter users on share by @OdinOxin in https://github.com/immich-app/immich/pull/27732
* fix(server): render storage template date/time tokens in UTC (#24350) by @migpovrap in https://github.com/immich-app/immich/pull/26917
* feat(web): lazy load library and server statistics by @etnoy in https://github.com/immich-app/immich/pull/26406
* feat: sort users alphabetically when adding to album by @OdinOxin in https://github.com/immich-app/immich/pull/27731
* feat: auth logout page by @jrasm91 in https://github.com/immich-app/immich/pull/27831
* chore: improve randomness of /search/random endpoint by @StevenMassaro in https://github.com/immich-app/immich/pull/27531
* feat: dynamic languages by @jrasm91 in https://github.com/immich-app/immich/pull/27869
* feat: cache shared link by @danieldietzler in https://github.com/immich-app/immich/pull/27889
* feat(server): add configurable OAuth prompt parameter by @sparsh985 in https://github.com/immich-app/immich/pull/26755
* feat(server): add MPO file type support by @git-akihakune in https://github.com/immich-app/immich/pull/27963
* feat(mobile): action bottom sheet on map timeline by @YarosMallorca in https://github.com/immich-app/immich/pull/27515
* feat(server): track video metadata by @mertalev in https://github.com/immich-app/immich/pull/28023
* feat(enhancement): Navigate stack with up and down arrow keys by @cratoo in https://github.com/immich-app/immich/pull/27854
* fix(web): migrate people management component to page, enabling tooltips by @SkyDev125 in https://github.com/immich-app/immich/pull/26971
* chore(mobile): add box shadow to asset details by @uhthomas in https://github.com/immich-app/immich/pull/27510
* feat: hide hidden person from memories by @sakshamchawla in https://github.com/immich-app/immich/pull/20877
* feat(mobile): increased tap area on video player overlay by @YarosMallorca in https://github.com/immich-app/immich/pull/27269
* feat(web): Add metadata overlay to slideshow by @timonrieger in https://github.com/immich-app/immich/pull/24627
* feat(web): add individual filter removal from search result chips by @timonrieger in https://github.com/immich-app/immich/pull/28166
* feat(mobile): trash/restore all by @YarosMallorca in https://github.com/immich-app/immich/pull/28116
* feat: display more info in asset viewer by @alextran1502 in https://github.com/immich-app/immich/pull/24630
* feat(server): allow subpaths for machine learning URL by @gnojus in https://github.com/immich-app/immich/pull/28427
* feat(ui): Shared URL input configuration by @Lauritz-Tieste in https://github.com/immich-app/immich/pull/27105
* refactor: enhance shared link UI and functionality by @Lauritz-Tieste in https://github.com/immich-app/immich/pull/26464
* feat: upload and add local asset directly to album by @alextran1502 in https://github.com/immich-app/immich/pull/28123
* feat: Selectable metadata in duplicates utility with diffing by @ollioddi in https://github.com/immich-app/immich/pull/26328
* fix: improve form control focus visibility by @Caltsic in https://github.com/immich-app/immich/pull/28512
* feat: command for user pages by @alextran1502 in https://github.com/immich-app/immich/pull/28554
* refactor: use ControlBar UI Library component by @bwees in https://github.com/immich-app/immich/pull/28567
* feat: workflow template by @alextran1502 in https://github.com/immich-app/immich/pull/28553
* feat(mobile): improve downloading algorithm for sharing by @YarosMallorca in https://github.com/immich-app/immich/pull/27312
* feat: search by album name and id by @jrasm91 in https://github.com/immich-app/immich/pull/28672
* feat: upload local assets to album from bottom sheet by @alextran1502 in https://github.com/immich-app/immich/pull/28531
* feat: places in context search by @timonrieger in https://github.com/immich-app/immich/pull/28768
* feat: minimum face count per user by @timjonez in https://github.com/immich-app/immich/pull/27452
* feat: show notification and battery optimization warning by @shenlong-tanwen in https://github.com/immich-app/immich/pull/26610
* feat: workflows drag and drop enhancements by @danieldietzler in https://github.com/immich-app/immich/pull/28764
* feat(mobile): min face count per-user by @YarosMallorca in https://github.com/immich-app/immich/pull/28805
* refactor(server): allow -1 rating again by @timonrieger in https://github.com/immich-app/immich/pull/28886
* feat(web): warn before overwriting existing locations in geolocation utility by @yoshovski in https://github.com/immich-app/immich/pull/28840
* feat: warn if microservices worker is missing by @bo0tzz in https://github.com/immich-app/immich/pull/28869
* fix(web): show album names in duplicate review by @meesfrensel in https://github.com/immich-app/immich/pull/29080
* feat: keyboard seeking for new video player by @danieldietzler in https://github.com/immich-app/immich/pull/29208
* feat(web): Add text-white-shadow to elements and increase the shadows effect by @Vogeluff in https://github.com/immich-app/immich/pull/29165
* feat: webhook workflow action by @benbeckford in https://github.com/immich-app/immich/pull/29258
* feat: integrity checks admin settings by @danieldietzler in https://github.com/immich-app/immich/pull/29406
### 🐛 Bug fixes
* fix(web): center images in RTL layouts (#27678) by @Nicolas-micuda-becker in https://github.com/immich-app/immich/pull/27753
* fix(mobile): add keys for person tiles in search by @YarosMallorca in https://github.com/immich-app/immich/pull/27689
* fix(web): selection clearing on preview by @YarosMallorca in https://github.com/immich-app/immich/pull/27702
* fix: asset multi select download shortcut by @danieldietzler in https://github.com/immich-app/immich/pull/27784
* fix(web): add partner photo to album from multiselect by @YarosMallorca in https://github.com/immich-app/immich/pull/27767
* fix: redirect original by @danieldietzler in https://github.com/immich-app/immich/pull/27759
* fix: make web build stage deterministic by @bo0tzz in https://github.com/immich-app/immich/pull/27823
* fix(web): svelte regression - cancel video preview fetch when bind:this is cleared early by @midzelis in https://github.com/immich-app/immich/pull/27713
* fix(web): stale adaptive image when original overlays preview by @midzelis in https://github.com/immich-app/immich/pull/27621
* fix(mobile): readonly redirect when not logged in by @YarosMallorca in https://github.com/immich-app/immich/pull/27728
* fix(web): close edit faces panel on Escape key press by @midzelis in https://github.com/immich-app/immich/pull/27519
* fix(oauth): normalize email claim to lowercase and trim before account lookup and registration by @timdobras in https://github.com/immich-app/immich/pull/26841
* fix(web): use event for zooming out after opening face editor by @meesfrensel in https://github.com/immich-app/immich/pull/27789
* fix: sanitize filenames before adding to zip by @bo0tzz in https://github.com/immich-app/immich/pull/27893
* fix(server): require at least one field to be set when updating memory by @fredfloydd in https://github.com/immich-app/immich/pull/27842
* fix(web): compute hashes for uploads in chunks by @fredfloydd in https://github.com/immich-app/immich/pull/27878
* fix(web): fix stale album page load by @fredfloydd in https://github.com/immich-app/immich/pull/27825
* fix(web): prevent interaction with detail panel behind person side panel by @midzelis in https://github.com/immich-app/immich/pull/27309
* fix: show neon light by @alextran1502 in https://github.com/immich-app/immich/pull/27994
* fix(mobile): zero exposure by @YarosMallorca in https://github.com/immich-app/immich/pull/28017
* fix(mobile): clear local data on forced logout by @LeLunZ in https://github.com/immich-app/immich/pull/27957
* fix(mobile): enable autoplay for motion photos in video viewer by @LeLunZ in https://github.com/immich-app/immich/pull/27961
* fix(mobile): thumbnail transition to asset viewer by @LeLunZ in https://github.com/immich-app/immich/pull/27850
* fix: jump to timeline on new auto_router update by @alextran1502 in https://github.com/immich-app/immich/pull/28022
* fix(mobile): delete assets on trash empty, Android by @PeterOmbodi in https://github.com/immich-app/immich/pull/26070
* fix(ml): handle empty/corrupt images in face detection by @yosit in https://github.com/immich-app/immich/pull/27391
* fix(web): refresh memories hourly by @meesfrensel in https://github.com/immich-app/immich/pull/28114
* fix(web): large files: better handling of asset deletions by @meesfrensel in https://github.com/immich-app/immich/pull/28117
* fix(web): double video playback on map timeline by @YarosMallorca in https://github.com/immich-app/immich/pull/28090
* fix(mobile): suppress asset stack UI in trash timeline by @PeterOmbodi in https://github.com/immich-app/immich/pull/26536
* fix(web): timeline scroll when pressing back from stacked asset by @Snowknight26 in https://github.com/immich-app/immich/pull/28163
* fix(server): selectively apply metadata bitstream filter for video thumbnails by @pinhao in https://github.com/immich-app/immich/pull/28162
* fix(web): fix shared link /s/photos.* navigation after password login by @meesfrensel in https://github.com/immich-app/immich/pull/27788
* fix(ml): respect time zone for logs in cuda container by @AyaanMAG in https://github.com/immich-app/immich/pull/28155
* fix: librknnrt permissions in machine-learning by @DavidTheFighter in https://github.com/immich-app/immich/pull/28216
* fix(server): validate duplicate group ownership before dismissal by @timonrieger in https://github.com/immich-app/immich/pull/28221
* fix(web): correct timeline yesterday label across month boundaries by @michelheusschen in https://github.com/immich-app/immich/pull/28183
* fix(mobile): show lens info without lens name by @benbeckford in https://github.com/immich-app/immich/pull/28234
* fix: stale person name after merge by @danieldietzler in https://github.com/immich-app/immich/pull/28222
* fix(web): shared album avatars opening modal by @meesfrensel in https://github.com/immich-app/immich/pull/26719
* fix(mobile): prevent asset loading issues when changing page or when closing memories by @LeLunZ in https://github.com/immich-app/immich/pull/27596
* fix(mobile): correct filter default and UI desync in similar photos search by @TheBestX11 in https://github.com/immich-app/immich/pull/27516
* fix(server): hide isFavorite from partner asset sync stream by @timonrieger in https://github.com/immich-app/immich/pull/28035
* fix(mobile): restore notification plugin init by @santoshakil in https://github.com/immich-app/immich/pull/28284
* fix(mobile): mounted check before setState in album sync action by @santoshakil in https://github.com/immich-app/immich/pull/28300
* fix(mobile): avoid duplicate assets in album view by @stfn42 in https://github.com/immich-app/immich/pull/28152
* fix(mobile): Deduplicate assets in person view timeline by @thowdev in https://github.com/immich-app/immich/pull/26723
* fix(deployment): remove unneeded volume by @mmomjian in https://github.com/immich-app/immich/pull/28307
* fix: mobile upload duration type by @alextran1502 in https://github.com/immich-app/immich/pull/28362
* fix: deep link for assets when asset viewer already open by @bwees in https://github.com/immich-app/immich/pull/27971
* fix: kekab icon colors in light mode by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28366
* fix: indexes on remote_asset_entity by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28264
* fix(mobile): clear linkedRemoteAlbumId in reset() so FK refs dont dangle by @santoshakil in https://github.com/immich-app/immich/pull/28382
* fix: ignore icc profile make and model by @jrasm91 in https://github.com/immich-app/immich/pull/28412
* fix(mobile): don't block app open on slow validateAccessToken by @santoshakil in https://github.com/immich-app/immich/pull/28405
* fix(mobile): add restore option to trashed assets by @inesiscosta in https://github.com/immich-app/immich/pull/27442
* fix(mobile): use correct delete action by @ByteSizedMarius in https://github.com/immich-app/immich/pull/26575
* fix(server): dedupe database backup jobs by @rdeaton in https://github.com/immich-app/immich/pull/28341
* fix(mobile): cronet buffer overflow on compressed thumbnails by @santoshakil in https://github.com/immich-app/immich/pull/28439
* fix(mobile): cronet thumbnail buffer overflow regression from #28439 by @santoshakil in https://github.com/immich-app/immich/pull/28450
* fix(mobile): mounted check in ThumbnailTile hero flight listener by @santoshakil in https://github.com/immich-app/immich/pull/28451
* fix(mobile): don't force-unwrap nil localizedTitle in ios getAlbums by @santoshakil in https://github.com/immich-app/immich/pull/28452
* fix(web): work around Chrome HDR image seam lines during zoom by @midzelis in https://github.com/immich-app/immich/pull/27715
* fix(ios): respect status bar scroll to top in timeline views by @agg23 in https://github.com/immich-app/immich/pull/28469
* fix(mobile): asset viewer stuck on spinner after rotation by @LeLunZ in https://github.com/immich-app/immich/pull/28019
* fix(web): timeline stuttering with many assets in 1 day by @benbeckford in https://github.com/immich-app/immich/pull/28509
* fix(mobile): preserve zoom level during image loading and live photo playback by @LeLunZ in https://github.com/immich-app/immich/pull/27960
* fix(ml): stabilize MIGraphX inference by @fabianwimberger in https://github.com/immich-app/immich/pull/28444
* fix: await sync asset v2 by @bwees in https://github.com/immich-app/immich/pull/28569
* fix: strip metadata from timeline responses for shared links without exif sharing by @danieldietzler in https://github.com/immich-app/immich/pull/28644
* fix: Refresh local album overview page after asset deletion by @Lauritz-Tieste in https://github.com/immich-app/immich/pull/28586
* fix(server): prevent locked assets from leaking to partners by @timonrieger in https://github.com/immich-app/immich/pull/28652
* refactor(web): replace per-asset viewport proximity with day-tier active indices by @midzelis in https://github.com/immich-app/immich/pull/28597
* fix: timeline scroll flicker by @alextran1502 in https://github.com/immich-app/immich/pull/28653
* fix: api repositories using stale endpoint by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28667
* fix: disallow cross origin/non http protocols for continueUrl on login by @bwees in https://github.com/immich-app/immich/pull/28706
* fix(web): skip thumbhash fade for offscreen thumbnails by @midzelis in https://github.com/immich-app/immich/pull/27335
* fix(web): prevent partner assets from being selected in geolocation utility by @okxint in https://github.com/immich-app/immich/pull/28737
* fix(mobile): invisible ink splashes in asset sheet by @timonrieger in https://github.com/immich-app/immich/pull/28756
* fix!: unauthorized face creation by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28561
* fix(mobile): proper background task cleanup by @mertalev in https://github.com/immich-app/immich/pull/28694
* fix(cli): prevent out-of-memory on file upload due to undici storing the request body by @moversity in https://github.com/immich-app/immich/pull/28723
* fix: error log on aborted uploads by @jrasm91 in https://github.com/immich-app/immich/pull/28806
* fix(server): respect timezone in iso date string encoding by @timonrieger in https://github.com/immich-app/immich/pull/28810
* test: fix tests when OpenVINO provider is available by @nekowinston in https://github.com/immich-app/immich/pull/28802
* fix(mobile): run iOS bg task phases in parallel by @santoshakil in https://github.com/immich-app/immich/pull/28293
* fix: error handling by @jrasm91 in https://github.com/immich-app/immich/pull/28843
* fix: cross isolate drift watchers by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28862
* fix: reload timeline on group by setting change by @shenlong-tanwen in https://github.com/immich-app/immich/pull/28864
* fix(web): use irot/imir tags for HEIF Orientation by @joojoooo in https://github.com/immich-app/immich/pull/27820
* fix: detail panel faces reactivity issues by @danieldietzler in https://github.com/immich-app/immich/pull/28910
* fix(server): hide isFavorite from album asset sync stream by @timonrieger in https://github.com/immich-app/immich/pull/28923
* fix(mobile): show memory and folder dates in local time by @santoshakil in https://github.com/immich-app/immich/pull/28941
* fix(mobile): show error when creating an album fails by @santoshakil in https://github.com/immich-app/immich/pull/28942
* fix(mobile): add album picker to archive bottom sheet by @santoshakil in https://github.com/immich-app/immich/pull/28953
* fix: normalize diacritics in person name search in Web & Mobile by @pedrovieira in https://github.com/immich-app/immich/pull/28887
* fix(web): Prevent face editor from closing when dismissing tag confirmation by @pedrovieira in https://github.com/immich-app/immich/pull/28900
* fix(mobile): map timeline layout crash by @YarosMallorca in https://github.com/immich-app/immich/pull/28878
* fix(mobile): deduplicate people in asset details panel by @santoshakil in https://github.com/immich-app/immich/pull/28972
* fix(mobile): keep timezone when editing asset date time by @santoshakil in https://github.com/immich-app/immich/pull/28978
* fix(mobile): stale details after editing asset date by @santoshakil in https://github.com/immich-app/immich/pull/28977
* fix(mobile): show albums whose assets are all trashed by @santoshakil in https://github.com/immich-app/immich/pull/28985
* fix(mobile): give android notification channels proper names by @santoshakil in https://github.com/immich-app/immich/pull/28986
* fix: Improving scroll behavior on image stacks that overflow the screen by @BlankCanvasStudio in https://github.com/immich-app/immich/pull/28885
* fix(web): focus on scrollable element on load by @timonrieger in https://github.com/immich-app/immich/pull/29004
* fix(mobile): show like and comment options on album photo deep links by @santoshakil in https://github.com/immich-app/immich/pull/29020
* fix(web): correctly handle person search with more than 100 results by @maxinegardenas in https://github.com/immich-app/immich/pull/29002
* fix(web): prevent upload status panel from overlapping album action bar by @okxint in https://github.com/immich-app/immich/pull/29044
* fix(web): error loading image state by @bwees in https://github.com/immich-app/immich/pull/29058
* fix(web): show asset arrows by @timonrieger in https://github.com/immich-app/immich/pull/29010
* fix(server): hide partner archived asset locations from map by @timonrieger in https://github.com/immich-app/immich/pull/29028
* fix: lock transcoding options by @timonrieger in https://github.com/immich-app/immich/pull/29076
* fix(server): do not merge metadata when multiple duplicates are kept by @timonrieger in https://github.com/immich-app/immich/pull/29035
* fix: integrity report checksum query by @danieldietzler in https://github.com/immich-app/immich/pull/29136
* fix: map settings by @danieldietzler in https://github.com/immich-app/immich/pull/29134
* fix: too strict cron expression validation by @danieldietzler in https://github.com/immich-app/immich/pull/29138
* fix(web): respect local timezone when building date range for search by @okxint in https://github.com/immich-app/immich/pull/29128
* fix(web): language selector by @meesfrensel in https://github.com/immich-app/immich/pull/29065
* fix: update datetimeRelative description to minutes instead of seconds by @meesfrensel in https://github.com/immich-app/immich/pull/29137
* fix: video thumbnail quality sharing by @bwees in https://github.com/immich-app/immich/pull/29104
* fix(mobile): stop sync albums crashing on the main isolate by @santoshakil in https://github.com/immich-app/immich/pull/29133
* fix(mobile): show memories with no showAt/hideAt in the timeline lane by @santoshakil in https://github.com/immich-app/immich/pull/29158
* fix(mobile): keep toasts off the dynamic island when keyboard is open by @santoshakil in https://github.com/immich-app/immich/pull/29159
* fix(server): skip existing users when sharing albums by @jeevan6996 in https://github.com/immich-app/immich/pull/28884
* fix: web i18n by @danieldietzler in https://github.com/immich-app/immich/pull/29175
* fix(web): shift+click on GPS asset extends range selection in geolocation utility by @timonrieger in https://github.com/immich-app/immich/pull/29022
* fix(server): allow non-utc datetime offsets by @timonrieger in https://github.com/immich-app/immich/pull/29186
* fix: remove local-only step ids from workflow json by @danieldietzler in https://github.com/immich-app/immich/pull/29188
* fix: asset type filter by @danieldietzler in https://github.com/immich-app/immich/pull/29190
* fix(mobile): prevent duplicate login pages for unauthenticated share intent warm start by @olildu in https://github.com/immich-app/immich/pull/29054
* fix(mobile): refresh memories on resume and day change by @santoshakil in https://github.com/immich-app/immich/pull/28983
* fix(mobile): re-lock locked folder when the app is backgrounded by @santoshakil in https://github.com/immich-app/immich/pull/29089
* fix(mobile): endless spinner on album selection when device has no albums by @santoshakil in https://github.com/immich-app/immich/pull/28994
* fix: rc version check by @danieldietzler in https://github.com/immich-app/immich/pull/29194
* fix: detail panel people reactivity and iterator consumption by @danieldietzler in https://github.com/immich-app/immich/pull/29250
* fix(server): use VBR for QSV so the max bitrate is respected by @aclerici38 in https://github.com/immich-app/immich/pull/29240
* fix: ignore external libraries for integrity report checksum check by @danieldietzler in https://github.com/immich-app/immich/pull/29248
* fix(web): remove map's fullscreen button by @meesfrensel in https://github.com/immich-app/immich/pull/29192
* refactor: use SemVer classes for version compatability message by @bwees in https://github.com/immich-app/immich/pull/29056
* fix: sync backfill by @jrasm91 in https://github.com/immich-app/immich/pull/29267
* fix(mobile): force AssetViewerPage recreation on repeated view intents by @okxint in https://github.com/immich-app/immich/pull/29235
* fix(mobile): blank notifications page after enabling notifications by @santoshakil in https://github.com/immich-app/immich/pull/29232
* fix(mobile): app doesn't exit full-screen mode by @YarosMallorca in https://github.com/immich-app/immich/pull/29301
* fix(mobile): only toggle backup from the switch, not the whole row by @santoshakil in https://github.com/immich-app/immich/pull/29236
* fix(mobile): hide video thumbnail when video is ready by @santoshakil in https://github.com/immich-app/immich/pull/29012
* fix(mobile): apply exif orientation to android raw photos by @santoshakil in https://github.com/immich-app/immich/pull/29337
* fix(server): face region coordinates parsing by @djbravo06 in https://github.com/immich-app/immich/pull/29333
* feat: honor album access permissions in search endpoints by @danieldietzler in https://github.com/immich-app/immich/pull/29352
* fix: version compatability check by @bwees in https://github.com/immich-app/immich/pull/29405
### 📚 Documentation
* fix(docs): instructions on how to use local immich ui by @YarosMallorca in https://github.com/immich-app/immich/pull/27813
* fix(docs): helmet file affected containers  by @mmomjian in https://github.com/immich-app/immich/pull/27939
* fix(docs): Update Tailscale free tier user and device limits by @Hakuin123 in https://github.com/immich-app/immich/pull/28151
* docs: update rocm installation instructions by @aigarius in https://github.com/immich-app/immich/pull/25434
* fix(docs): document `upgrade-insecure-requests` default by @meesfrensel in https://github.com/immich-app/immich/pull/28279
* fix(docs): missing colon in config file doc by @SuperSandro2000 in https://github.com/immich-app/immich/pull/28313
* fix: update server-commands subcommand list by @bo0tzz in https://github.com/immich-app/immich/pull/28402
* feat(docs): add fixed subnet guide for Synology to prevent firewall issues by @racehd in https://github.com/immich-app/immich/pull/26554
* chore(docs): update FAQ with profile picture change instructions by @tvangemert in https://github.com/immich-app/immich/pull/28634
* chore: update documentation to use mise commands by @timonrieger in https://github.com/immich-app/immich/pull/28515
* fix(docs): v3 bumps by @mmomjian in https://github.com/immich-app/immich/pull/29007
* docs(server): clarify AssetBulkUploadCheckItem.id is a correlation token by @timonrieger in https://github.com/immich-app/immich/pull/29141
* docs(mobile-app): add Play App Signing certificate hash by @tlvince in https://github.com/immich-app/immich/pull/29168
* docs(mobile): point users towards shared setup docs by @agg23 in https://github.com/immich-app/immich/pull/29078
* docs: clarify duplicate exif merging intent by @timonrieger in https://github.com/immich-app/immich/pull/29203
* fix(docsc): v3 bump by @mmomjian in https://github.com/immich-app/immich/pull/29246
* docs: MS smtp guide by @jameskimmel in https://github.com/immich-app/immich/pull/29289
### 🌐 Translations
* feat: latest language requests by @danieldietzler in https://github.com/immich-app/immich/pull/28858
* chore: update translations by @weblate in https://github.com/immich-app/immich/pull/27764
* feat: languages by @danieldietzler in https://github.com/immich-app/immich/pull/29088
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29036
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29162
* fix: turkish readme translation by @MuySup in https://github.com/immich-app/immich/pull/29234
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29204
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29290
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29347

## New Contributors
* @OdinOxin made their first contribution in https://github.com/immich-app/immich/pull/27732
* @migpovrap made their first contribution in https://github.com/immich-app/immich/pull/26917
* @StevenMassaro made their first contribution in https://github.com/immich-app/immich/pull/27531
* @timdobras made their first contribution in https://github.com/immich-app/immich/pull/26841
* @santanoce made their first contribution in https://github.com/immich-app/immich/pull/26235
* @fredfloydd made their first contribution in https://github.com/immich-app/immich/pull/27842
* @sparsh985 made their first contribution in https://github.com/immich-app/immich/pull/26755
* @LJspice made their first contribution in https://github.com/immich-app/immich/pull/27389
* @git-akihakune made their first contribution in https://github.com/immich-app/immich/pull/27963
* @shaun0927 made their first contribution in https://github.com/immich-app/immich/pull/27900
* @yosit made their first contribution in https://github.com/immich-app/immich/pull/27391
* @Hakuin123 made their first contribution in https://github.com/immich-app/immich/pull/28151
* @pinhao made their first contribution in https://github.com/immich-app/immich/pull/28162
* @AyaanMAG made their first contribution in https://github.com/immich-app/immich/pull/28155
* @DavidTheFighter made their first contribution in https://github.com/immich-app/immich/pull/28216
* @benbeckford made their first contribution in https://github.com/immich-app/immich/pull/28234
* @bhugh made their first contribution in https://github.com/immich-app/immich/pull/27884
* @SkyDev125 made their first contribution in https://github.com/immich-app/immich/pull/26971
* @aigarius made their first contribution in https://github.com/immich-app/immich/pull/25434
* @mws-weekend-projects made their first contribution in https://github.com/immich-app/immich/pull/26758
* @TheBestX11 made their first contribution in https://github.com/immich-app/immich/pull/27516
* @sakshamchawla made their first contribution in https://github.com/immich-app/immich/pull/20877
* @santoshakil made their first contribution in https://github.com/immich-app/immich/pull/28284
* @stfn42 made their first contribution in https://github.com/immich-app/immich/pull/28152
* @thowdev made their first contribution in https://github.com/immich-app/immich/pull/26723
* @SuperSandro2000 made their first contribution in https://github.com/immich-app/immich/pull/28313
* @racehd made their first contribution in https://github.com/immich-app/immich/pull/26554
* @inesiscosta made their first contribution in https://github.com/immich-app/immich/pull/27442
* @gnojus made their first contribution in https://github.com/immich-app/immich/pull/28427
* @rdeaton made their first contribution in https://github.com/immich-app/immich/pull/28341
* @agg23 made their first contribution in https://github.com/immich-app/immich/pull/28469
* @ollioddi made their first contribution in https://github.com/immich-app/immich/pull/26328
* @Caltsic made their first contribution in https://github.com/immich-app/immich/pull/28512
* @fabianwimberger made their first contribution in https://github.com/immich-app/immich/pull/28444
* @tvangemert made their first contribution in https://github.com/immich-app/immich/pull/28634
* @BlankCanvasStudio made their first contribution in https://github.com/immich-app/immich/pull/28620
* @pneuly made their first contribution in https://github.com/immich-app/immich/pull/28610
* @timjonez made their first contribution in https://github.com/immich-app/immich/pull/27452
* @moversity made their first contribution in https://github.com/immich-app/immich/pull/28723
* @nekowinston made their first contribution in https://github.com/immich-app/immich/pull/28802
* @bondeabhijeet made their first contribution in https://github.com/immich-app/immich/pull/28593
* @joojoooo made their first contribution in https://github.com/immich-app/immich/pull/27820
* @pedrovieira made their first contribution in https://github.com/immich-app/immich/pull/28887
* @yoshovski made their first contribution in https://github.com/immich-app/immich/pull/28840
* @maxinegardenas made their first contribution in https://github.com/immich-app/immich/pull/29002
* @jeevan6996 made their first contribution in https://github.com/immich-app/immich/pull/28884
* @rizwanpatel-gif made their first contribution in https://github.com/immich-app/immich/pull/29172
* @olildu made their first contribution in https://github.com/immich-app/immich/pull/29054
* @MuySup made their first contribution in https://github.com/immich-app/immich/pull/29234
* @aclerici38 made their first contribution in https://github.com/immich-app/immich/pull/29240
* @jullanggit made their first contribution in https://github.com/immich-app/immich/pull/29308
* @jameskimmel made their first contribution in https://github.com/immich-app/immich/pull/29289
* @djbravo06 made their first contribution in https://github.com/immich-app/immich/pull/29333

**Full Changelog**: https://github.com/immich-app/immich/compare/v2.7.5...v3.0.0

### v3.0.0-rc.3 (pre-release) - 2026-06-26
Source: https://github.com/immich-app/immich/releases/tag/v3.0.0-rc.3

> \[!WARNING\] 
>
> ## Disclaimer
>
> This is a **release candidate**, not a stable release. It is subject to change and may contain bugs or breaking changes. As always, make sure you have a backup of your database and library before upgrading to this version.


This third release candidate `v3.0.0-rc.3` fixes bugs and issues that were found in the last release candidate.

### Release notes

Work-in-progress release notes can be found here:

<https://pr-558.dev.immich.app/blog/v3.0.0-release>

### Server

To use this RC version on the server, update the `IMMICH_VERSION` in your `.env` file:

```
IMMICH_VERSION=v3.0.0-rc.3
```

or

```
IMMICH_VERSION=v3-rc
```

Then pull and restart:

```bash
docker compose pull && docker compose up -d
```

### Mobile

To use this RC version on the mobile app, follow the appropriate link for your platform:

#### **Android**

You can download the APK in the release note below, or tap on "Join the beta" from the Google Play Immich page

<img width="300"  alt="image" src="https://github.com/user-attachments/assets/550d5059-bd0b-4a67-94f2-44231c704b90" />

#### **iOS**

The iOS app is available via Testflight: <https://testflight.apple.com/join/JTSTucBd>

<img width="300" alt="image" src="https://github.com/user-attachments/assets/f9ad2e65-a74a-49d4-8af2-6294ec64ff77" />


If you run into any issues, please report them on [GitHub](https://github.com/immich-app/immich/issues) so we can address them before the final release. Thank you for helping us test!

And as always, bugs are fixed, and many other improvements also come with this release.


<!-- Release notes generated using configuration in .github/release.yml at v3.0.0-rc.3 -->

## What's Changed
### 🌟 Enhancements
* feat: keyboard seeking for new video player by @danieldietzler in https://github.com/immich-app/immich/pull/29208
* feat(web): Add text-white-shadow to elements and increase the shadows effect by @Vogeluff in https://github.com/immich-app/immich/pull/29165
* feat: webhook workflow action by @benbeckford in https://github.com/immich-app/immich/pull/29258
### 🐛 Bug fixes
* fix: detail panel people reactivity and iterator consumption by @danieldietzler in https://github.com/immich-app/immich/pull/29250
* fix(server): use VBR for QSV so the max bitrate is respected by @aclerici38 in https://github.com/immich-app/immich/pull/29240
* fix: ignore external libraries for integrity report checksum check by @danieldietzler in https://github.com/immich-app/immich/pull/29248
* fix(web): remove map's fullscreen button by @meesfrensel in https://github.com/immich-app/immich/pull/29192
* refactor: use SemVer classes for version compatability message by @bwees in https://github.com/immich-app/immich/pull/29056
* fix: sync backfill by @jrasm91 in https://github.com/immich-app/immich/pull/29267
* fix(mobile): force AssetViewerPage recreation on repeated view intents by @okxint in https://github.com/immich-app/immich/pull/29235
* fix(mobile): blank notifications page after enabling notifications by @santoshakil in https://github.com/immich-app/immich/pull/29232
* fix(mobile): app doesn't exit full-screen mode by @YarosMallorca in https://github.com/immich-app/immich/pull/29301
* fix(mobile): only toggle backup from the switch, not the whole row by @santoshakil in https://github.com/immich-app/immich/pull/29236
### 📚 Documentation
* docs: clarify duplicate exif merging intent by @timonrieger in https://github.com/immich-app/immich/pull/29203
* fix(docsc): v3 bump by @mmomjian in https://github.com/immich-app/immich/pull/29246
* docs: MS smtp guide by @jameskimmel in https://github.com/immich-app/immich/pull/29289
### 🌐 Translations
* fix: turkish readme translation by @MuySup in https://github.com/immich-app/immich/pull/29234
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29204
* chore(web): update translations by @weblate in https://github.com/immich-app/immich/pull/29290

## New Contributors
* @MuySup made their first contribution in https://github.com/immich-app/immich/pull/29234
* @aclerici38 made their first contribution in https://github.com/immich-app/immich/pull/29240
* @jullanggit made their first contribution in https://github.com/immich-app/immich/pull/29308
* @jameskimmel made their first contribution in https://github.com/immich-app/immich/pull/29289

**Full Changelog**: https://github.com/immich-app/immich/compare/v3.0.0-rc.2...v3.0.0-rc.3