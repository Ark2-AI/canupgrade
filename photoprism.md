# PhotoPrism upstream notes

Fetched 2026-12-26T11:26:56.088Z. Cite the Source URL of the section you used, never this file.

## https://github.com/photoprism/photoprism

### 261223-0b3d1d45a - 2026-12-23
Source: https://github.com/photoprism/photoprism/releases/tag/261223-0b3d1d45a

This [release](https://docs.photoprism.app/release-notes/#december-23-2026) makes PhotoPrism faster and more efficient, especially on devices with limited resources. Built-in [🤖 AI models](https://github.com/photoprism/photoprism/issues/5978) index your pictures in less time while using less CPU, [large images](https://github.com/photoprism/photoprism/issues/5988) need less memory to process, and [VA-API transcoding](https://github.com/photoprism/photoprism/issues/5955) performance has been improved. When running in a container, the default settings now also take [CPU and memory limits](https://github.com/photoprism/photoprism/issues/5889) into account.

You can now [↕️ reverse the sort order](https://docs.photoprism.app/user-guide/search/views/#sort-order) of photos, albums, and labels, thanks to [@omerdduran](https://github.com/omerdduran). Database [💾 backups](https://docs.photoprism.app/user-guide/backups/) are [kept for a number of recent days](https://github.com/photoprism/photoprism/issues/5986), with [older ones being compressed](https://github.com/photoprism/photoprism/issues/5987) to save storage. This release also includes fixes for [search](https://docs.photoprism.app/user-guide/search/filters/), [metadata handling](https://docs.photoprism.app/user-guide/library/metadata/), and [regional languages](https://docs.photoprism.app/user-guide/organize/places/) such as Brazilian Portuguese, as well as updates to [Go](https://github.com/golang/go/issues?q=milestone%3AGo1.27.5) and our [Ubuntu base image](https://github.com/photoprism/photoprism/issues/5923).

Before updating, please take a moment to read the upgrade notes below. A special thank you to all [our members](https://www.photoprism.app/editions/#compare) and [contributors](https://docs.photoprism.app/developer-guide/) who helped make this release possible! 🌈✨

#### Upgrade Notes

- [API requests that perform an action disabled in *Settings*, such as *Delete*, *Archive*, *Share*, or *Edit*, receive a 403 error.](https://docs.photoprism.app/user-guide/settings/general/) Apps that hide these actions based on the feature settings are not affected. To delete hidden pictures permanently while *Archive* is disabled, the batch delete request accepts an optional `state` field with the value `hidden`; without it, archived pictures are deleted as before.
- [At most two uploads are processed at the same time by default.](https://github.com/photoprism/photoprism/issues/5979) Further uploads wait for a free slot, so clients should allow a longer timeout when processing an upload and retry it if a proxy ends the request. Admins can change the limit with `PHOTOPRISM_UPLOAD_WORKERS`, and `-1` disables it.
- [PhotoPrism now keeps 7 database backups by default instead of 3.](https://docs.photoprism.app/user-guide/backups/) It also keeps the newest backup of each of the last 7 days with backups, and all backups of the most recent day. Backups of earlier days are compressed. Admins can change the number of backups and days with `PHOTOPRISM_BACKUP_RETAIN`.

#### What's new?

- AI: [Improved indexing speed while reducing the CPU usage of AI models](https://github.com/photoprism/photoprism/issues/5978) by @lastzero
- AI: [Fixed `vision run` and `vision reset` skipping pictures beyond the first 100,000](https://github.com/photoprism/photoprism/issues/5954)
- AI: [Improved scheduled vision runs to skip pictures that need no updates](https://github.com/photoprism/photoprism/issues/5954)
- AI: [Improved NSFW detection to check new photos once while indexing](https://docs.photoprism.app/user-guide/ai/nsfw/)
- UX: [Fixed downloads of pictures whose files are no longer on disk](https://github.com/photoprism/photoprism/issues/5830)
- UX: [Fixed the date picker for regional languages such as Brazilian Portuguese](https://docs.photoprism.app/user-guide/organize/people/)
- Auth: [Improved OpenID Connect sign-in to also read usernames from the ID token](https://github.com/photoprism/photoprism/issues/5984)
- Auth: [Added sign-in and sign-out log messages in every edition](https://github.com/photoprism/photoprism/issues/952)
- Faces: [Fixed importing regions from Microsoft XMP on rotated photos](https://github.com/photoprism/photoprism/issues/5994)
- Places: [Fixed map labels for regional languages such as Brazilian Portuguese](https://docs.photoprism.app/user-guide/organize/places/)
- Labels: [Fixed renaming a label to a name that is already in use](https://github.com/photoprism/photoprism/issues/5996)
- Search: [Sort order of photos, albums, and labels can be reversed](https://docs.photoprism.app/user-guide/search/views/#sort-order) by @omerdduran
- Search: [Fixed infinite scrolling after pressing Enter on an unchanged search](https://github.com/photoprism/photoprism/issues/5959)
- Search: [Improved city and state filters to ignore letter case on PostgreSQL](https://github.com/photoprism/photoprism/issues/5947)
- Search: [Improved requests with an invalid UID filter to return an empty result](https://docs.photoprism.app/user-guide/search/filters/)
- Search: [RAW files without a preview image no longer appear under *Review*](https://docs.photoprism.app/user-guide/organize/review/)
- Thumbs: [Reduced memory usage when processing large images](https://github.com/photoprism/photoprism/issues/5988)
- Videos: [Improved VA-API transcoding performance](https://github.com/photoprism/photoprism/issues/5955) by @jvalskis
- Videos: [Added a warning when a hardware encoder cannot be started](https://docs.photoprism.app/getting-started/troubleshooting/docker/#hardware-transcoding)
- Videos: [Added a log warning when transcoding stops due to insufficient memory](https://docs.photoprism.app/getting-started/troubleshooting/performance/#memory)
- Metadata: [Fixed Google Pixel photos being detected as animated](https://github.com/photoprism/photoprism/issues/5936) by @omerdduran
- Metadata: [Fixed southern and western GPS positions from older ExifTool JSON files](https://docs.photoprism.app/user-guide/library/metadata/)
- CLI: [Fixed finishing an interrupted face migration with `faces migrate`](https://github.com/photoprism/photoprism/issues/5945)
- CLI: [Improved face clustering and migration messages](https://github.com/photoprism/photoprism/issues/5944)
- CLI: [Added a warning when a command flag follows an argument](https://docs.photoprism.app/getting-started/docker-compose/#command-line-interface)
- API: [Improved search endpoints to apply the `reverse` parameter to every sort order](https://github.com/photoprism/photoprism/issues/683)
- API: [Added a wide `cover` thumbnail type for album headers](https://docs.photoprism.app/developer-guide/media/thumbnails/#standard-sizes)
- API: [Added a state to permanently delete pictures in one request](https://github.com/photoprism/photoprism/issues/5991)
- API: [`GET /api/v1/moments/time` is deprecated and now requires experimental features](https://github.com/photoprism/photoprism/issues/5971)
- Backup: [Added retention by days, so the newest backup of each recent day is kept](https://github.com/photoprism/photoprism/issues/5986)
- Backup: [Added compression of older database backups and restoring compressed ones](https://github.com/photoprism/photoprism/issues/5987)
- Backup: [Database backups are skipped when free storage is below the configured threshold](https://github.com/photoprism/photoprism/issues/5986)
- Docker: [Improved default settings for containers with CPU or memory limits](https://github.com/photoprism/photoprism/issues/5889)
- Docker: [Upgraded base image to Ubuntu 26.10 (Stonking Stingray)](https://github.com/photoprism/photoprism/issues/5923)
- Docker: [Fixed startup when only `PHOTOPRISM_UID` is set](https://github.com/photoprism/photoprism/issues/5993)
- Security: [Upgraded Go from v1.27.3 to v1.27.5 (12 CVE fixes)](https://github.com/golang/go/issues?q=milestone%3AGo1.27.5)
- Security: [Upgraded the MySQL/MariaDB driver from v1.10.1 to v1.11.0 (2 GHSA fixes)](https://github.com/go-sql-driver/mysql/releases/tag/v1.11.0)
- Security: [Upgraded `golang.org/x/net` from v0.62.0 to v0.65.0 (2 CVE fixes)](https://pkg.go.dev/vuln/GO-2026-7051)
- Translations: [Improved Central Kurdish (Sorani), which now uses the language code `ckb`](https://github.com/photoprism/photoprism/issues/5962)

#### New Sort Menu

The sort button at the end of the search field opens a menu with the [available sorting options](https://docs.photoprism.app/user-guide/search/views/#sort-order) for the current page. Click an option to apply its usual order, such as newest first, A to Z, or largest files first. Click it again to reverse the order, or use the arrows to choose a direction. The button shows the current direction, and each page remembers the order you selected.

<img width="1000" height="695" alt="sort-direction-menu" src="https://github.com/user-attachments/assets/32dda2b5-8433-4c67-b36f-db54016d126d" />

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 261029-963b58c50 - 2026-10-29
Source: https://github.com/photoprism/photoprism/releases/tag/261029-963b58c50

This [release](https://docs.photoprism.app/release-notes/#october-29-2026) upgrades PhotoPrism's [database layer](https://github.com/photoprism/photoprism/pull/4831) and introduces experimental [🐘 PostgreSQL](https://docs.photoprism.app/getting-started/advanced/migrations/postgres/) support, thanks to @keif888's hard work and numerous contributions.

AI assistants and other applications can now connect via [🔐 OAuth](https://github.com/photoprism/photoprism/issues/4368) and use new [🤖 MCP](https://docs.photoprism.app/developer-guide/api/mcp/#library-tools) tools to search and browse your library. Other improvements include a new [⬇️ Export](https://github.com/photoprism/photoprism/issues/655) dialog in the photo viewer for downloading images at selected resolutions and [updated standard maps](https://github.com/photoprism/photoprism/issues/5926) in [Places](https://demo.photoprism.app/library/places), along with an enhanced [🌎 3D Earth](https://docs.photoprism.app/user-guide/organize/places/#3d-earth-view) view. This release also includes fixes for several [metadata handling](https://docs.photoprism.app/user-guide/library/metadata/) issues, as well as updates to [libheif](https://github.com/photoprism/photoprism/issues/5928), [Go](https://github.com/golang/go/issues?q=milestone%3AGo1.27.3), and [ONNX Runtime](https://github.com/photoprism/photoprism/issues/5922).

Thank you to all our [contributors](https://docs.photoprism.app/developer-guide/), [members](https://www.photoprism.app/editions/#compare), and [sponsors](https://docs.photoprism.app/developer-guide/#thank-you-to-all-current-and-past-sponsors), whose generous support has been and continues to be essential to the success of the project! 💎✨

#### Upgrade Notes

- [MCP is enabled by default for eligible users.](https://docs.photoprism.app/developer-guide/api/mcp/#authorization) Admins can disable it in the [account settings](https://docs.photoprism.app/user-guide/users/), or globally for all users by setting [`PHOTOPRISM_DISABLE_MCP` to "true"](https://docs.photoprism.app/getting-started/config-options/#feature-flags). To prevent external apps from connecting via [OAuth Authorization Code Flow](https://docs.photoprism.app/developer-guide/api/oauth2/#authorization-code-flow), set `PHOTOPRISM_OAUTH_APPS` to "none".
- [Files and folders with names containing unsupported characters, such as `|"?*%<>{}:~$`, are no longer indexed, imported, or synced.](https://github.com/photoprism/photoprism/issues/5904) Files that are already in your library will be skipped during indexing until you rename them.
- [We recommend creating a database backup before upgrading.](https://docs.photoprism.app/user-guide/backups/) Due to schema migrations, the first start with an existing database may take longer than usual. These migrations may also temporarily require additional disk space.

#### What's new?

- AI: [Added MCP search and browsing tools that respect account permissions](https://docs.photoprism.app/developer-guide/api/mcp/#library-tools)
- AI: [Added MCP lookups for commands, file formats, metadata, and thumbnail sizes](https://docs.photoprism.app/developer-guide/api/mcp/#available-tools)
- AI: [Enabled MCP for users and viewers, with an option to disable it per account](https://docs.photoprism.app/developer-guide/api/mcp/#authorization)
- Auth: [Added OAuth support for connecting apps and remote MCP clients](https://github.com/photoprism/photoprism/issues/4368)
- Auth: [Fixed the sign-in page language picker displaying the wrong language](https://docs.photoprism.app/user-guide/settings/general/#user-interface)
- Auth: [New usernames must only consist of standard ASCII characters](https://github.com/photoprism/photoprism/issues/5896)
- Viewer: [Added Export dialog to choose download sizes and formats](https://github.com/photoprism/photoprism/issues/655) by @omerdduran
- Viewer: [Fixed face selection overlays not following zoom changes while editing](https://github.com/photoprism/photoprism/issues/5917)
- Places: [Updated the default world map with the latest OpenStreetMap data](https://github.com/photoprism/photoprism/issues/5926)
- Places: [Enhanced 3D Earth view with starry sky and atmospheric effects](https://docs.photoprism.app/user-guide/organize/places/#3d-earth-view)
- Places: [Fixed zooming in the location dialog when animations are off](https://github.com/photoprism/photoprism/issues/5925)
- Index: [Skipped files and folders whose names contain unsupported characters](https://github.com/photoprism/photoprism/issues/5904)
- Labels: [Added retries to recover from database deadlocks when updating labels](https://github.com/photoprism/photoprism/issues/5823)
- Metadata: [Fixed time zones for locations at sea in the Pacific](https://github.com/photoprism/photoprism/issues/5901)
- Metadata: [Fixed date adjustment when changing time zones to or from UTC](https://github.com/photoprism/photoprism/issues/5918)
- Metadata: [Fixed inconsistent focal lengths in Exif, ExifTool JSON, and XMP](https://github.com/photoprism/photoprism/issues/5908)
- CLI: [Fixed issues with `photoprism dl` when downloading YouTube videos](https://github.com/photoprism/photoprism/issues/5903)
- CLI: [Added a `database transfer` command to help with migrations](https://github.com/photoprism/photoprism/issues/5895) by @keif888
- Database: [Added experimental support for PostgreSQL](https://docs.photoprism.app/getting-started/advanced/migrations/postgres/) by @keif888
- Database: [Upgraded GORM database library from v1.9.16 to v1.31.2](https://github.com/photoprism/photoprism/pull/4831) by @keif888
- ONNX: [Disabled ONNX Runtime telemetry before loading the library](https://github.com/photoprism/photoprism/issues/5897)
- OpenAI: [Upgraded the default model from GPT-5 mini to GPT-6 Luna](https://docs.photoprism.app/user-guide/ai/using-openai/#configuration)
- Docker: [Added Vulkan GPU drivers to the `amd` and `intel` init targets](https://github.com/photoprism/photoprism/issues/5912)
- Security: [Upgraded `libheif` from v1.23.5 to v1.23.7 (23 GHSA fixes)](https://github.com/photoprism/photoprism/issues/5928)
- Security: [Upgraded Go from v1.27.1 to v1.27.3 (11 CVE fixes)](https://github.com/golang/go/issues?q=milestone%3AGo1.27.3)
- Security: [Upgraded ONNX Runtime from v1.29.1 to v1.31.0](https://github.com/photoprism/photoprism/issues/5922)

#### New Export Dialog

The photo viewer includes an Export dialog for downloading files in specific sizes and formats, making it easier to share originals, previews, or resized copies without leaving the app.

<img width="1180" height="780" alt="export-dialog" src="https://github.com/user-attachments/assets/05960701-ebe5-4c36-8079-a93d18d92b54" />

#### Enhanced 3D Earth View

The [3D Earth](https://docs.photoprism.app/user-guide/organize/places/#3d-earth-view) view in Places was visually enhanced with a new stellar background and atmospheric effects to provide a more immersive experience.

<img width="1180" height="780" alt="3d-earth-view" src="https://github.com/user-attachments/assets/f4d94e1e-0822-496f-906c-8cdac227a54d" />

#### Updated World Map

Our [vector world map](https://demo.photoprism.app/library/places)  has been updated with the latest [OpenStreetMap](https://www.openstreetmap.org/) data to improve its appearance and accuracy. It is hosted by us and available for free to all users.

<img width="1180" height="780" alt="3d-vector-maps" src="https://github.com/user-attachments/assets/5e603f89-2a4f-4253-a499-4af5385a8d45" />

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 261007-65faaae5d - 2026-10-07
Source: https://github.com/photoprism/photoprism/releases/tag/261007-65faaae5d

This [release](https://docs.photoprism.app/release-notes/#october-7-2026) brings major improvements to PhotoPrism's built-in AI features, including more accurate [image classification](https://docs.photoprism.app/developer-guide/vision/label-models/) and [NSFW detection](https://docs.photoprism.app/user-guide/ai/nsfw/). Image classification now takes more of the entire picture into account, improving results especially for wide photos where important visual content is not centered. If you have a supported NVIDIA graphics card, all of the built-in AI models can now [run on the GPU](https://docs.photoprism.app/user-guide/ai/gpu-acceleration/).

Face recognition is easier to use, as [new clusters are named automatically](https://github.com/photoprism/photoprism/issues/5850) where possible, and [manual corrections made during recognition are better preserved](https://github.com/photoprism/photoprism/issues/5857). Insta360 users gain [support for X4 and X5 videos, proxy files, and brackets](https://github.com/photoprism/photoprism/issues/5843), along with [improved stacking](https://github.com/photoprism/photoprism/issues/5839). The update also improves [database backups](https://docs.photoprism.app/developer-guide/database/backups/#creating-a-dump) and [WebDAV sync](https://docs.photoprism.app/user-guide/settings/sync/#edit-sync-settings).

Before updating, please take a moment to read the upgrade notes below. A special thank you to all [our members](https://www.photoprism.app/editions/#compare) and [everyone who contributed](https://docs.photoprism.app/developer-guide/)! 🌈

#### Upgrade Notes

- Image classification and NSFW detection now use ONNX models. Existing labels are preserved. To [replace labels generated by the previous model](https://docs.photoprism.app/developer-guide/vision/label-models/#step-5-update-existing-labels), run `photoprism vision reset -m labels` followed by `photoprism vision run -m labels --force`. Custom TensorFlow models configured in `vision.yml` are no longer supported and must be replaced with [ONNX models](https://docs.photoprism.app/developer-guide/vision/label-models/#custom-models).
- `PHOTOPRISM_DISABLE_TENSORFLOW` only disables models that run on TensorFlow, such as the legacy FaceNet face model. To stop automatic face detection, set [`PHOTOPRISM_FACE_RUN`](https://docs.photoprism.app/getting-started/config-options/#face-recognition) to `"never"` instead.
- `PHOTOPRISM_DISABLE_CLASSIFICATION` is deprecated. To disable image classification, set [`PHOTOPRISM_LABELS_MODEL`](https://docs.photoprism.app/developer-guide/vision/label-models/#disabling-classification) to `"none"` instead.
- The default value of [`PHOTOPRISM_TRUSTED_PROXY`](https://docs.photoprism.app/getting-started/config-options/#networking) now also includes the loopback addresses `127.0.0.0/8` and `::1`, so a reverse proxy running on the same host is trusted without additional configuration. To keep the previous behavior, set it to `172.16.0.0/12`.

#### What's new?

- AI: [Reworked image classification with a new ONNX-based model](https://github.com/photoprism/photoprism/issues/5769) by @omerdduran
- AI: [Reworked NSFW detection with a new ONNX-based model](https://github.com/photoprism/photoprism/issues/5770) by @omerdduran
- AI: [Added support for running ONNX models on NVIDIA GPUs](https://github.com/photoprism/photoprism/issues/5828) by @lastzero
- AI: [Added support for OpenAI-compatible models containing a colon](https://github.com/photoprism/photoprism/issues/5863) by @somaz94
- AI: [Improved environment variable support for the Ollama and OpenAI engines](https://github.com/photoprism/photoprism/issues/5885)
- AI: [Improved warnings for failed Ollama and OpenAI requests only appear once](https://github.com/photoprism/photoprism/issues/5885)
- UX: [Upgraded the user interface from Vuetify v3.12 to v4.2](https://github.com/photoprism/photoprism/issues/5849) by @lastzero
- UX: [Changes made by background workers are shown without reloading the page](https://github.com/photoprism/photoprism/issues/5892)
- Viewer: [Expanded support for Insta360 X4 and X5 videos, proxy files, and brackets](https://github.com/photoprism/photoprism/issues/5843)
- People: [Added automatic naming of new face clusters when all matches agree](https://github.com/photoprism/photoprism/issues/5850)
- People: [Improved handling of corrections while recognition is in progress](https://github.com/photoprism/photoprism/issues/5857)
- Places: [Fixed the location pin moving after dragging it in Adjust Location](https://github.com/photoprism/photoprism/issues/5888)
- Index: [Improved stacking of Insta360 files that are indexed at different times](https://github.com/photoprism/photoprism/issues/5839)
- Index: [Rescans no longer restore archived Insta360 pictures](https://github.com/photoprism/photoprism/issues/5829) by @omerdduran
- Index: [Improved preview lookups to be faster and match sidecar names in any case](https://github.com/photoprism/photoprism/issues/5886)
- Index: [Added options to set the case sensitivity of the originals and storage folders](https://docs.photoprism.app/getting-started/troubleshooting/docker/#case-sensitivity)
- Index: [Fixed the orientation of previews extracted from RAW files](https://github.com/photoprism/photoprism/issues/5797) by @Gosin
- Archive: [Pictures with broken previews remain in the archive](https://github.com/photoprism/photoprism/issues/5871)
- Upload: [Added a "Retry" button and automatic purging of abandoned uploads](https://github.com/photoprism/photoprism/issues/5867)
- Download: [Video downloads to skip generated stills and keep original images](https://github.com/photoprism/photoprism/issues/5882)
- Download: [Improved response when no files are available](https://github.com/photoprism/photoprism/issues/5806) by @blackshibe
- Video: [Improved hardware transcoding to apply the quality and bitrate settings](https://github.com/photoprism/photoprism/issues/5881)
- WebP: [Fixed playback of animated images with odd dimensions or transparency](https://github.com/photoprism/photoprism/issues/5891)
- CLI: [Added commands to add and remove cameras and lenses](https://github.com/photoprism/photoprism/issues/5835) by @lastzero
- CLI: [Added `--yes` to the `rm` and `reset` commands so they can run in a script](https://github.com/photoprism/photoprism/issues/5833)
- CLI: [Added `--yes` to `faces reset` so it can run in a script](https://docs.photoprism.app/user-guide/ai/face-recognition/#cli-reference)
- CLI: [Fixed `faces reset --all` leaving empty person entries](https://github.com/photoprism/photoprism/issues/5834)
- CLI: [Fixed `faces reset --detector` retaining markers from the previous detector](https://github.com/photoprism/photoprism/issues/5836)
- CLI: [Fixed the `reset` command not removing sidecar files in subfolders](https://github.com/photoprism/photoprism/issues/5837)
- Config: [Low-memory mode disables face recognition and RAW processing](https://docs.photoprism.app/getting-started/troubleshooting/performance/#memory)
- Server: [Added support for Let's Encrypt AutoTLS via TLS-ALPN-01](https://github.com/photoprism/photoprism/issues/5870)
- WebDAV: [Added an option to skip YAML sidecars when syncing files](https://github.com/photoprism/photoprism/issues/5842)
- WebDAV: [Improved syncing to ensure failed files do not delay other downloads](https://docs.photoprism.app/user-guide/settings/sync/#edit-sync-settings)
- WebDAV: [Fixed the "Never" sync interval and "None" retry limit settings](https://docs.photoprism.app/user-guide/settings/sync/#edit-sync-settings)
- Backup: [Improved MariaDB backup with consistent snapshots and no locking](https://docs.photoprism.app/developer-guide/database/backups/#creating-a-dump)
- Backup: [Improved restore to keep other rows when a single statement fails](https://docs.photoprism.app/developer-guide/database/backups/#restoring-a-dump)
- Security: [Upgraded `libheif` from v1.23.4 to v1.23.5](https://github.com/photoprism/photoprism/issues/5887)
- Translations: [Upgraded `vue3-gettext` from v2.4 to v4.0](https://github.com/photoprism/photoprism/issues/5875) by @lastzero

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 260919-28c46a116 - 2026-09-19
Source: https://github.com/photoprism/photoprism/releases/tag/260919-28c46a116

This [release](https://docs.photoprism.app/release-notes/#september-19-2026) introduces new detection and embedding models for face recognition: more faces are found, including small ones in group pictures, and clustering now keeps different people apart instead of grouping them as one. Existing libraries keep their current model until you run [`photoprism faces migrate`](https://docs.photoprism.app/user-guide/ai/face-recognition/#upgrading-an-existing-library), which re-embeds every face and keeps the names you have already assigned.

People whose names should remain private can now be [flagged as Private or Hidden](https://docs.photoprism.app/user-guide/organize/people/#private-hidden-people) to hide their names and face regions from non-privileged accounts, while their pictures remain visible.

In addition, [360° photos, videos, and fisheye DNG files from Insta360 cameras](https://github.com/photoprism/photoprism/issues/5711) can be viewed directly, [maps have moved to MapLibre GL JS v6](https://github.com/photoprism/photoprism/issues/5812), and the [default size limit has been raised to 5 GB](https://github.com/photoprism/photoprism/issues/5824) so that larger videos are indexed without changing the configuration.

A special thank you to all [our members](https://www.photoprism.app/editions/#compare) and [everyone who contributed](https://docs.photoprism.app/developer-guide/)! 🌈✨

#### What's new?

- Viewer: [Added support for 360° Insta360 photos, videos, and fisheye DNG](https://github.com/photoprism/photoprism/issues/5711) by @omerdduran
- AI: [Improved facial recognition with new detection and embedding models](https://github.com/photoprism/photoprism/issues/4669) by @omerdduran
- AI: [Added a `Normalize` option to keep compound label names whole](https://github.com/photoprism/photoprism/issues/5773)
- AI: [Upgraded ONNX Runtime from v1.26.0 to v1.29.0](https://github.com/photoprism/photoprism/issues/5703)
- People: [Improved clustering to separate people whose faces were grouped as one](https://github.com/photoprism/photoprism/issues/4669)
- People: [Added a confirmation before a typed name creates a new person](https://docs.photoprism.app/user-guide/organize/people/#assign-names-to-faces)
- People: [Added Private and Hidden options to hide names and face regions](https://docs.photoprism.app/user-guide/organize/people/#private-hidden-people)
- People: [Fixed two people being merged when reassigning a face](https://github.com/photoprism/photoprism/issues/5764)
- People: [Improved error handling when updating counts](https://github.com/photoprism/photoprism/pull/5757) by @keif888
- People: [Improved memory usage and performance when naming clusters](https://github.com/photoprism/photoprism/issues/3891)
- People: [Improved the speed of face updates in very large libraries](https://github.com/photoprism/photoprism/issues/5393)
- Places: [Upgraded MapLibre GL JS from v5 to v6 (requires WebGL 2)](https://github.com/photoprism/photoprism/issues/5812)
- Index: [Added support for Cineon, ORI, and camcorder video files](https://github.com/photoprism/photoprism/issues/5818)
- Index: [Improved support for large files by raising the default size limit to 5 GB](https://github.com/photoprism/photoprism/issues/5824)
- Thumbs: [Improved oversized preview requests to return the largest available size](https://github.com/photoprism/photoprism/issues/5780)
- Thumbs: [Improved error messages to be logged as a single readable line](https://github.com/photoprism/photoprism/issues/5778)
- Covers: [Improved album, label, and folder covers to load from the thumbs cache](https://github.com/photoprism/photoprism/issues/5779)
- Metadata: [Improved the docs to include complete XMP and DCMI tags](https://www.photoprism.app/kb/metadata/)
- Config: [Added a `thumb-size-face` option that limits the sources rendered for face crops](https://docs.photoprism.app/getting-started/config-options/#face-recognition)
- Config: [Added a `face-cluster-core-retry` option to control the second clustering pass](https://docs.photoprism.app/getting-started/config-options/#face-recognition)
- CLI: [Added `faces migrate` to switch a library to a new face model](https://docs.photoprism.app/user-guide/ai/face-recognition/#upgrading-an-existing-library)
- CLI: [Added `faces reset --all` to start over without detecting faces again](https://docs.photoprism.app/user-guide/ai/face-recognition/#cli-reference)
- CLI: [Added `faces status` to help with configuration and troubleshooting](https://docs.photoprism.app/user-guide/ai/face-recognition/#cli-reference)
- CLI: [Added `faces subjects`, `faces ls`, and `faces markers` to inspect face data](https://docs.photoprism.app/user-guide/ai/face-recognition/#cli-reference)
- CLI: [Added a Detail column showing how well a face crop was resolved](https://docs.photoprism.app/user-guide/ai/face-recognition/#cli-reference)
- Helm: [Added a values schema that validates the chart configuration](https://charts.photoprism.app/)
- Tests: [Improved backend and acceptance test coverage](https://github.com/photoprism/photoprism/pull/5783) by @keif888
- Security: [Upgraded `libheif` from v1.23.1 to v1.23.4 (8 CVE fixes)](https://github.com/photoprism/photoprism/issues/5814)
- Security: [Upgraded Go from v1.26.5 to v1.27.1](https://github.com/golang/go/issues?q=milestone%3AGo1.27.1)
- Translations: [Improved French](https://docs.photoprism.app/developer-guide/translations-weblate/) by @jean-louis67
- Translations: [Improved Hebrew](https://docs.photoprism.app/developer-guide/translations-weblate/) by @avma

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 260728-bbde8f452 - 2026-07-28
Source: https://github.com/photoprism/photoprism/releases/tag/260728-bbde8f452

With this [major new release](https://docs.photoprism.app/release-notes/#july-28-2026), [equirectangular 360° photos and videos](https://github.com/photoprism/photoprism/issues/5623) can now be explored interactively. To preserve detail when zooming in, the maximum [thumbnail and video resolution has been increased to 16K](https://github.com/photoprism/photoprism/issues/5669).

A new [inline document viewer](https://github.com/photoprism/photoprism/issues/5488) makes it possible to read multi-page PDFs without downloading them first. Metadata enthusiasts benefit from enhanced XMP support, allowing GPS coordinates and face regions to be imported from both [XMP sidecar files](https://github.com/photoprism/photoprism/issues/5712) and [embedded XMP metadata](https://github.com/photoprism/photoprism/issues/5751). In addition, camera and lens make and model information can now be [edited through the CLI and API](https://github.com/photoprism/photoprism/issues/5663). Elsewhere, the Settings interface has been reorganized and now includes a dedicated Accessibility section, where you can, for example, prevent action menus from opening on hover. Album download and sorting options have moved to a new Collections tab.

[AI-related improvements](https://docs.photoprism.app/user-guide/ai/) include a [new `service_tier` option](https://github.com/photoprism/photoprism/issues/5725) for more cost-effective API requests, along with various [fixes and improvements for Ollama](https://github.com/photoprism/photoprism/issues/5728). A special thank you to all [our members](https://www.photoprism.app/editions/#compare), [contributors](https://docs.photoprism.app/developer-guide/pull-requests/), and [testers](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test) who helped make this release possible! 🌈

#### What's new?

- Viewer: [Added support for 360° panorama photos and videos](https://github.com/photoprism/photoprism/pull/5623) by @omerdduran
- Viewer: [Added an inline viewer for reading multi-page PDF documents](https://github.com/photoprism/photoprism/issues/5488) by @omerdduran
- AI: [Added `service_tier` setting for OpenAI-compatible service requests](https://github.com/photoprism/photoprism/issues/5725)
- AI: [Updated Ollama default settings and default cloud model](https://github.com/photoprism/photoprism/issues/5726)
- AI: [Improved Ollama caption and label quality by disabling reasoning output](https://github.com/photoprism/photoprism/issues/5728)
- AI: [Improved retry handling for rate-limited (HTTP 429) vision requests](https://github.com/photoprism/photoprism/issues/5729)
- AI: [Improved image reference validation for computer vision requests](https://github.com/photoprism/photoprism/issues/5734)
- AI: [Fixed a concurrency issue in the local TensorFlow classifier](https://github.com/photoprism/photoprism/issues/5694)
- UX: [Added a setting to prevent action menus from opening on hover](https://github.com/photoprism/photoprism/issues/5650) by @lastzero
- UX: [Improved face-marker overlay performance and interaction](https://github.com/photoprism/photoprism/issues/5672) by @omerdduran
- UX: [Improved notification messages to appear in the current interface language](https://github.com/photoprism/photoprism/issues/5682)
- UX: [Fixed clearing the photo selection after saving batch edits](https://github.com/photoprism/photoprism/issues/5738)
- Auth: [Added a configurable OpenID Connect sign-in prompt to force re-authentication](https://github.com/photoprism/photoprism/issues/5698)
- Auth: [Added OpenID Connect RP-initiated logout to end the upstream provider session](https://github.com/photoprism/photoprism/issues/5684)
- Auth: [Fixed Cognito-issued ID token validation by sending a nonce during OIDC sign-in](https://github.com/photoprism/photoprism/issues/5695)
- Auth: [Fixed the OpenID Connect sign-in button not being translated](https://github.com/photoprism/photoprism/pull/5754)
- Auth: [Improved login, session, and OIDC error messages to appear in the current language](https://github.com/photoprism/photoprism/issues/5699)
- People: [Added import of face regions from XMP sidecar files](https://github.com/photoprism/photoprism/issues/5712) by @omerdduran
- People: [Added import of face regions from embedded XMP metadata](https://github.com/photoprism/photoprism/issues/5751) by @omerdduran
- People: [Added a type-ahead cache for faster name suggestions](https://github.com/photoprism/photoprism/issues/5666) by @lastzero
- Places: [Fixed stacking of photos at the same location when zoomed in](https://github.com/photoprism/photoprism/issues/5643)
- Albums: [Fixed download of sidecar files when the option is enabled](https://github.com/photoprism/photoprism/issues/5743)
- Albums: [Fixed single file downloads from a shared folder, moment, calendar, or region](https://github.com/photoprism/photoprism/issues/5727)
- Albums: [Fixed error when creating a share link as a non-admin user](https://github.com/photoprism/photoprism/issues/5748)
- Folders: [Fixed search results not including pictures from subdirectories](https://github.com/photoprism/photoprism/issues/5724)
- Batch Edit: [Fixed the sorting of pictures in searches after editing dates](https://github.com/photoprism/photoprism/issues/5739)
- Settings: [Added a "Collections" tab to configure download settings](https://github.com/photoprism/photoprism/issues/848) by @omerdduran
- Settings: [Added 16K thumbnail and video size support for 360° media](https://github.com/photoprism/photoprism/issues/5669) by @lastzero
- Settings: [Reorganized interface with a new accessibility section](https://github.com/photoprism/photoprism/issues/5429) by @omerdduran
- Index: [Added a fallback to embedded JPEG previews for unsupported files](https://github.com/photoprism/photoprism/issues/5673)
- Index: [Added native JPEG XL decoding as an alternative to the external `djxl` tool](https://github.com/photoprism/photoprism/issues/5693)
- Index: [Fixed duplicate creation when identical files are indexed in parallel](https://github.com/photoprism/photoprism/issues/5652) by @knowald
- Index: [Improved indexing to record original file names only for imported files](https://github.com/photoprism/photoprism/issues/5668)
- Metadata: [Added extraction of GPS coordinates from XMP sidecar files](https://github.com/photoprism/photoprism/issues/4106) by @omerdduran
- Metadata: [Added Lens Make and Model updates via CLI and API](https://github.com/photoprism/photoprism/issues/5656) by @keif888
- Metadata: [Added Camera Make and Model updates via CLI and API](https://github.com/photoprism/photoprism/issues/5663) by @lastzero
- Metadata: [Improved support for metadata from XMP sidecar files](https://github.com/photoprism/photoprism/pull/5563) by @omerdduran
- Metadata: [Improved XMP handling to map `dc:subject` to the Subject field](https://github.com/photoprism/photoprism/issues/2075)
- PWA: [Added glass, mint, neon, and rainbow app icons and full-bleed touch variants](https://github.com/photoprism/photoprism/issues/5737)
- PWA: [Improved the app manifest with maskable icons, language, and screenshots](https://github.com/photoprism/photoprism/issues/5691)
- PWA: [Fixed using the configured app icon as the iOS Home Screen icon](https://github.com/photoprism/photoprism/issues/5737)
- CLI: [Improved role and auth-provider usage descriptions](https://github.com/photoprism/photoprism/issues/5667) by @lastzero
- CLI: [Fixed `auth add` command when the database runs with `NO_ZERO_DATE` enabled](https://github.com/photoprism/photoprism/issues/5707)
- API: [Added an `X-Count` header to label and service search responses](https://github.com/photoprism/photoprism/issues/5649) by @keif888
- WebDAV: [Fixed uploads reporting success even when they failed](https://github.com/photoprism/photoprism/issues/5745)
- WebDAV: [Improved uploads to skip videos and RAW files when raw and video sync is off](https://github.com/photoprism/photoprism/issues/5744)
- WebDAV: [Fixed routine sync-client folder checks being logged as errors](https://github.com/photoprism/photoprism/issues/5715)
- Storage: [Fixed a path lookup error when resolving filesystem locations](https://github.com/photoprism/photoprism/issues/5683)
- Storage: [Added automatic expiry for temporary download archives](https://github.com/photoprism/photoprism/commit/4bcd670c5)
- Database: [Improved error logging to capture connection issues](https://github.com/photoprism/photoprism/issues/5637)
- Database: [Upgraded config examples from MariaDB 11.8 to 12.3 (LTS)](https://github.com/photoprism/photoprism/issues/5705)
- Database: [Fixed byte truncation to be rune-safe for all text columns](https://github.com/photoprism/photoprism/issues/5638)
- Docker: [Removed per-user skeleton files to reduce the image size](https://github.com/photoprism/photoprism/issues/5154) by @alexisLefebvre
- Helm: [Added support for external database password secrets](https://github.com/photoprism/photoprism/issues/5661) by @kurczynski
- Security: [Added a feature flag to disable app passwords](https://github.com/photoprism/photoprism/issues/5647) by @lastzero
- Security: [Added signed download tokens and improved preview token handling](https://github.com/photoprism/photoprism/issues/5733)
- Security: [Hardened WebDAV syncing, indexing](https://github.com/photoprism/photoprism/issues/5735), and [file locking](https://github.com/photoprism/photoprism/issues/5736)
- Security: [Upgraded `libheif` from v1.22.2 to v1.23.1 (CVE-2026-50142)](https://github.com/photoprism/photoprism/issues/5653)
- Security: [Upgraded Go from v1.26.3 to v1.26.5](https://github.com/golang/go/issues?q=milestone%3AGo1.26.5) and [ONNX Runtime to v1.26.0](https://github.com/photoprism/photoprism/commit/1fad248031eca0ae80f1bb7b122535e79852558b)
- Translations: [Improved French](https://docs.photoprism.app/developer-guide/translations-weblate/) by @jean-louis67, and [Hebrew](https://docs.photoprism.app/developer-guide/translations-weblate/) by @avma

> We recommend performing a [complete rescan](https://docs.photoprism.app/user-guide/library/originals/) of your library after upgrading to benefit from the improvements. Please note that manually marking faces on 360° content is not yet supported in this release.

#### 360° Photos & Videos

https://github.com/user-attachments/assets/6f4b7dc0-98e5-47c0-babb-7cf5f184e81d

#### Multi-Page PDF Viewer

<img width="1180" height="820" alt="pdf-viewer-sidebar" src="https://github.com/user-attachments/assets/94021a25-1962-402f-85e6-fea2855d0c82" />

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 260601-a7d098548 - 2026-06-01
Source: https://github.com/photoprism/photoprism/releases/tag/260601-a7d098548

This [service release](https://docs.photoprism.app/release-notes/#june-1-2026) includes important security and reliability updates. As an additional safety measure, indexing, importing, and uploading can be disabled when [free disk space falls below a configurable threshold](https://docs.photoprism.app/user-guide/library/originals/#free-storage-threshold) to prevent storage volumes from filling up. A special thank you to everyone who [reported bugs](https://docs.photoprism.app/developer-guide/issues/#creating-bug-reports) and helped us [test the changes](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test)! ️🔒🔧

#### What's new?

- Index: [Optional free disk space threshold prevents storage from filling up](https://github.com/photoprism/photoprism/issues/5613)
- Index: [Fixed recovery of hidden stacks whose primary image was replaced](https://github.com/photoprism/photoprism/issues/5625)
- Videos: [Improved hardware transcoding setup and documentation](https://github.com/photoprism/photoprism/issues/5631)
- Videos: [Fixed VAAPI transcoding for compatibility with FFmpeg 8](https://github.com/photoprism/photoprism/issues/5630)
- Videos: [Added an option to exclude formats from FFmpeg processing](https://docs.photoprism.app/getting-started/advanced/transcoding/#excluded-formats)
- Thumbs: [PNGs are exported without an ICC profile if `libpng` rejects it](https://github.com/photoprism/photoprism/issues/5616)
- Folders: [Fixed recurring deletion and re-creation of folder albums](https://github.com/photoprism/photoprism/issues/5615)
- Security: [Reinforced user profile endpoint authorization checks](https://github.com/photoprism/photoprism/issues/5619) by @geo-chen
- Security: [Removed Pebble binary from Ubuntu base images (CVE-2026-39821)](https://github.com/photoprism/photoprism/issues/5620)
- Security: [Upgraded `libheif` from v1.21.2 to v1.22.2 (17 CVE fixes)](https://github.com/photoprism/photoprism/issues/5621)

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 260523-0544f71c1 - 2026-05-23
Source: https://github.com/photoprism/photoprism/releases/tag/260523-0544f71c1

This [update](https://docs.photoprism.app/release-notes/#may-23-2026) introduces a redesigned [Info Sidebar](https://docs.photoprism.app/user-guide/organize/info-sidebar/) that lets you [edit metadata, albums, and labels](https://github.com/photoprism/photoprism/issues/4966) as well as [manually tag faces](https://github.com/photoprism/photoprism/issues/1548) without leaving the full-screen viewer. On the AI side, our ONNX-based face recognition pipeline has fully [replaced the legacy Pigo detector](https://github.com/photoprism/photoprism/issues/5508), and the [`vision.yml`](https://docs.photoprism.app/user-guide/ai/#visionyml-reference) configuration now accepts [mixed-case model names](https://github.com/photoprism/photoprism/issues/5594) so all identifiers from Hugging Face, Ollama, and OpenAI-compatible catalogs can be used.

Media handling has been thoroughly modernized: video transcoding now supports [Vulkan hardware acceleration via FFmpeg 8](https://github.com/photoprism/photoprism/issues/5592), images use a [native HEIC/AVIF reader](https://github.com/photoprism/photoprism/issues/5509) (with `libheif` upgraded to v1.21.2), and [layered TIFF and Adobe Photoshop PSD](https://github.com/photoprism/photoprism/issues/5383) files are now supported. Other highlights include [NOT & AND operators in the label filter](https://github.com/photoprism/photoprism/issues/5535), a [drag-and-drop file upload zone](https://github.com/photoprism/photoprism/issues/1216), [`zstd` compression](https://github.com/photoprism/photoprism/issues/5550) for faster page loads, [hardened WebDAV interoperability](https://github.com/photoprism/photoprism/issues/3541), and a new Ubuntu 26.04 LTS base image.

A big thank you to [everyone who contributed](https://docs.photoprism.app/developer-guide/) and [helped with testing](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test)! We hope you enjoy this release. 🌈💎✨

#### What's new?

- Viewer: [Sidebar shows editable metadata, albums, and labels](https://github.com/photoprism/photoprism/issues/4966) by @omerdduran
- Viewer: [Captions can be hidden using the menu or a keyboard shortcut](https://github.com/photoprism/photoprism/issues/5580)
- Faces: [Viewer sidebar allows to manually tag faces on pictures](https://github.com/photoprism/photoprism/issues/1548) by @omerdduran
- Faces: [Dropped legacy Pigo detector in favor of ONNX-based detection](https://github.com/photoprism/photoprism/issues/5508)
- UX: [Added a drag-and-drop zone to the file upload dialog](https://github.com/photoprism/photoprism/issues/1216)
- UX: [Improved form input validation and numeric range caps](https://github.com/photoprism/photoprism/issues/5584)
- Login: [Enhanced login page with "Stay signed in on this device" toggle](https://github.com/photoprism/photoprism/issues/5476)
- Login: [OIDC provider initialization is retried after transient discovery failure](https://github.com/photoprism/photoprism/issues/5478)
- Login: [Fixed OIDC redirect of unauthenticated users when opening direct links](https://github.com/photoprism/photoprism/issues/5506)
- Search: [Improved label filter with support for NOT & AND operators](https://github.com/photoprism/photoprism/issues/5535)
- Labels: [Added support for homophones and homophone-aware lookups](https://github.com/photoprism/photoprism/issues/5227) by @keif888
- Labels: [Fixed duplicates when renaming a label and re-adding the previous name](https://github.com/photoprism/photoprism/issues/5531)
- Labels: [Fixed case and punctuation variants creating duplicates in the edit dialog](https://github.com/photoprism/photoprism/issues/5532)
- Folders: [Child folders with emoji paths no longer overwrite parent albums](https://github.com/photoprism/photoprism/issues/5366)
- Videos: [Added support for Vulkan hardware transcoding using FFmpeg 8](https://github.com/photoprism/photoprism/issues/5592)
- Videos: [HEVC remux output is tagged as `hvc1` based on MP4 chunk scan](https://github.com/photoprism/photoprism/issues/5593)
- Images: [Added support for layered TIFF and Adobe Photoshop PSD images](https://github.com/photoprism/photoprism/issues/5383)
- Images: [Added native HEIC/AVIF reader and upgraded `libheif` to v1.21.2](https://github.com/photoprism/photoprism/issues/5509)
- Images: [Replaced `disintegration/imaging` library with native format support](https://github.com/photoprism/photoprism/issues/5353)
- Server: [Added `zstd` compression support for faster loading times](https://github.com/photoprism/photoprism/issues/5550)
- Server: [Added pre-compressed frontend bundles for faster loading times](https://github.com/photoprism/photoprism/issues/5552)
- Server: [Fixed nil-DB race in async count and cover update goroutines](https://github.com/photoprism/photoprism/issues/5551)
- WebDAV: [Hardened timeouts, cancellation, and Depth-1 fallback diagnostics](https://github.com/photoprism/photoprism/issues/5474)
- WebDAV: [Fixed settings dialog to allow credentials for existing services to be changed](https://github.com/photoprism/photoprism/issues/5558)
- WebDAV: [Added fallback for servers that only allow `PROPFIND` with a Depth of 1](https://github.com/photoprism/photoprism/issues/3541)
- CLI: [Improved `vision run` command updates sidecar YAML files](https://github.com/photoprism/photoprism/issues/5493)
- CLI: [Added a `faces config` subcommand to list face-related options](https://github.com/photoprism/photoprism/issues/5597)
- CLI: [Fixed flags placed after positional arguments being silently dropped](https://github.com/photoprism/photoprism/issues/5604)
- MCP: [Added read-only support for the Model Context Protocol (MCP)](https://github.com/photoprism/photoprism/issues/5024)
- MCP: [Added `--disable-mcp` flag to disable Model Context Protocol support](https://github.com/photoprism/photoprism/issues/5536)
- Config: [Removed limitation for vision model names to be lowercased](https://github.com/photoprism/photoprism/issues/5594)
- Config: [Improved worker auto-configuration based on number of CPU cores](https://github.com/photoprism/photoprism/issues/5567)
- Config: [Consolidated SQL driver names and parsing in `pkg/dsn`](https://github.com/photoprism/photoprism/issues/5588) by @keif888
- Config: [Default HTTP and HTTPS ports are stripped from base URLs](https://github.com/photoprism/photoprism/issues/5590)
- Logs: [Information about long-running processes is logged](https://github.com/photoprism/photoprism/pull/5481) by @keif888
- Docker: [Upgraded base image to Ubuntu 26.04 LTS (Resolute Raccoon)](https://github.com/photoprism/photoprism/issues/5543)
- Security: [Search queries now use parameterized statements for all user input](https://github.com/photoprism/photoprism/issues/5587)
- Security: [Upgraded Go from v1.26 to v1.26.3](https://github.com/golang/go/issues?q=milestone%3AGo1.26.3) and [ONNX Runtime to v1.25.1](https://github.com/photoprism/photoprism/issues/5555)

#### Redesigned Info Sidebar

Edit a metadata field by clicking on it. Some fields can be [edited in place](https://docs.photoprism.app/user-guide/organize/info-sidebar/), while others open a dialog box.

<img width="1000" height="714" alt="info-sidebar-202605" src="https://github.com/user-attachments/assets/97223ae5-17fa-447c-b62a-415e65037050" />

#### Editing People & Faces

The viewer sidebar offers the same face management actions that are already available under [Edit > People](https://docs.photoprism.app/user-guide/organize/people/). In addition, it allows you to [manually mark and assign](https://docs.photoprism.app/user-guide/organize/info-sidebar/#editing-people-faces) faces that were missed by the [automatic detection](https://docs.photoprism.app/user-guide/ai/face-recognition/).

<img width="1000" height="714" alt="manual-face-marker-202605" src="https://github.com/user-attachments/assets/789f8042-0b54-4a8b-a607-bbf6c217ec75" />

#### Drag-and-Drop File Upload

Drop any number of files or folders onto the [upload area](https://docs.photoprism.app/user-guide/library/upload/), or click it to open a file picker. Files selected for upload are listed with their file names, sizes, and a thumbnail, if possible.

<img width="1000" height="714" alt="upload-drag-zone-2" src="https://github.com/user-attachments/assets/07207c23-5689-43c9-bb20-2ab3930eebf1" />

#### Translations

Missing [user interface translations](https://docs.photoprism.app/developer-guide/translations-weblate/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 260305-fad9d5395 - 2026-03-05
Source: https://github.com/photoprism/photoprism/releases/tag/260305-fad9d5395

This service release focuses on security hardening, interoperability improvements, and bug fixes to create a stable platform for upcoming features. 🔧

Ollama users benefit from [easier configuration](https://docs.photoprism.app/user-guide/ai/using-ollama/) with the `OLLAMA_BASE_URL` and `OLLAMA_API_KEY` environment variables, as well as improved fallback response handling for [caption generation](https://docs.photoprism.app/user-guide/ai/ollama-models/#caption-prompts) with reasoning models. To improve reliability, we addressed edge cases in [indexing](https://docs.photoprism.app/user-guide/library/originals/), [Places](https://docs.photoprism.app/user-guide/organize/places/) (GPS boundary overshoots), [folder albums](https://docs.photoprism.app/user-guide/organize/folders/) (emoji and slug collisions), [thumbnails](https://docs.photoprism.app/user-guide/settings/advanced/#preview-images), [metadata parsing](https://docs.photoprism.app/user-guide/library/metadata/), [WebDAV](https://docs.photoprism.app/user-guide/sync/webdav/) response headers, CLI validation, [OIDC](https://docs.photoprism.app/getting-started/advanced/openid-connect/) compatibility, and shared-domain hosting.

#### What's new?

- Ollama: [Added support for configuration via `OLLAMA_BASE_URL` and `OLLAMA_API_KEY`](https://github.com/photoprism/photoprism/issues/5361)
- Ollama: [Added a "thinking" response fallback for captions](https://github.com/photoprism/photoprism/issues/5455) by @lastzero
- Index: [Fixed merged photos keeping image type after video file merges](https://github.com/photoprism/photoprism/issues/5418)
- Places: [Fixed handling of minor GPS coordinate overshoots near map boundaries](https://github.com/photoprism/photoprism/issues/5445)
- Folders: [Fixed emoji subfolders conflicting with parent folder albums](https://github.com/photoprism/photoprism/issues/5366)
- Folders: [Fixed folder album path collisions caused by truncated slugs](https://github.com/photoprism/photoprism/issues/5437)
- Library: [Hidden results now display file error reasons in Card and List views](https://github.com/photoprism/photoprism/issues/5391)
- Thumbs: [Fixed error buffer handling when interop index was missing](https://github.com/photoprism/photoprism/issues/5389)
- Metadata: [Clamped invalid Google JSON GPS coordinates to geo bounds](https://github.com/photoprism/photoprism/issues/5373)
- WebDAV: [Hardened response headers for interoperability](https://github.com/photoprism/photoprism/issues/5472) by @lastzero
- CLI: [Standardized input path validation and exit codes](https://github.com/photoprism/photoprism/issues/5457) by @lastzero
- SQLite: [Improved compatibility with Google OIDC identity provider](https://github.com/photoprism/photoprism/issues/4951) by @keif888
- Server: [Added HTTP security hardening config options](https://github.com/photoprism/photoprism/issues/5471) by @lastzero
- Server: [Improved configuration and performance of Gzip route exclusions](https://github.com/photoprism/photoprism/issues/5384)
- Server: [Resolved known issues when hosting on a shared domain](https://github.com/photoprism/photoprism/issues/2391)
- Logs: [Fixed handling of missing caption thumbnails and video remux errors](https://github.com/photoprism/photoprism/issues/5398)
- Security: [Upgraded Go to v1.26, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.26)
- Translations: [Updated French, German, Latvian, and Romanian](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 251130-b3068414c - 2025-12-01
Source: https://github.com/photoprism/photoprism/releases/tag/251130-b3068414c

This [major update](https://docs.photoprism.app/release-notes/#november-30-2025) introduces the long-awaited [Batch Edit](https://docs.photoprism.app/user-guide/organize/batch-edit/) dialog, which allows you to [edit the metadata of multiple pictures](https://docs.photoprism.app/user-guide/organize/batch-edit/) in one go. On the AI side, an [upgraded face recognition pipeline](https://docs.photoprism.app/user-guide/ai/face-recognition/) delivers more and better matches. PhotoPrism now integrates directly with [Ollama](https://docs.photoprism.app/user-guide/ai/using-ollama/) and [OpenAI](https://docs.photoprism.app/user-guide/ai/using-openai/) to generate [captions and labels](https://docs.photoprism.app/user-guide/ai/). Support for [custom TensorFlow models](https://docs.photoprism.app/developer-guide/vision/tensorflow/custom-models/), [refined configuration](https://docs.photoprism.app/user-guide/ai/#visionyml-reference), and [new scheduling options](https://docs.photoprism.app/user-guide/ai/#run-modes) offer further flexibility.

You'll also notice many performance and usability enhancements, such as the ability to [change the cover image for a person](https://docs.photoprism.app/user-guide/organize/people/#change-cover-for-a-person), as well as updated dependencies and new translations.

As always, a big thank you to [everyone who contributed](https://docs.photoprism.app/developer-guide/) and [helped with testing](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test)! We hope you enjoy the new release as much as we do. 🌈💎✨

#### Upgrade Notes

- To benefit from the [facial recognition improvements](https://docs.photoprism.app/user-guide/ai/face-recognition/), we recommend running `photoprism faces audit --fix` and `photoprism faces index` [in a terminal](https://docs.photoprism.app/getting-started/docker-compose/#opening-a-terminal) to resolve any inconsistencies before detecting and matching additional faces. If you want the new engine to re-detect all faces for a clean state, you can do so by executing the commands `photoprism faces reset -f` and then `photoprism faces index` (after that, all detected faces must be reassigned). A [complete rescan](https://docs.photoprism.app/user-guide/library/originals/#when-should-complete-rescan-be-selected) will also detect additional faces, but takes longer since more indexing tasks are performed. 
- PhotoPrism now [supports multiple AI engines](https://docs.photoprism.app/user-guide/ai/#model-engines), so the `PHOTOPRISM_DISABLE_TENSORFLOW` option [has been deprecated](https://github.com/photoprism/photoprism/issues/5310). You can still disable individual AI features using the [`PHOTOPRISM_DISABLE_*` feature flags](https://docs.photoprism.app/getting-started/config-options/#feature-flags) and/or a [custom `vision.yml`](https://docs.photoprism.app/user-guide/ai/#visionyml-reference) configuration.

#### What's new?

- AI: [Support for custom TensorFlow image classification models](https://github.com/photoprism/photoprism/pull/5011) by @raystlin
- AI: [Direct Ollama integration for generating captions](https://github.com/photoprism/photoprism/issues/5123) and [labels](https://github.com/photoprism/photoprism/issues/5232) by @lastzero
- AI: [Generate Captions & Labels using the OpenAI Responses API](https://github.com/photoprism/photoprism/issues/5322) by @lastzero
- AI: [Improved face detection and embedding pipeline with a new CNN engine](https://github.com/photoprism/photoprism/issues/5167)
- AI: [Improved model configuration and `photoprism vision run` command](https://github.com/photoprism/photoprism/commit/4bc9cd6ca23bb65072b766ae16b7966b4e7b3e36)
- AI: [Added scheduling options for running vision models in the background](https://github.com/photoprism/photoprism/issues/5234)
- UX: [Added a batch edit dialog to edit multiple pictures at once](https://github.com/photoprism/photoprism/issues/271) by @AsikNasik
- UX: [Added a menu to select a cover image for people](https://github.com/photoprism/photoprism/issues/4151) by @omerdduran
- UX: ["Add to Album" dialog allows selection of multiple albums](https://github.com/photoprism/photoprism/pull/5177) by @omerdduran
- UX: [Improved people name editing and focus management](https://github.com/photoprism/photoprism/pull/5307) by @omerdduran
- UX: [Improved window scroll position restoration when navigating](https://github.com/photoprism/photoprism/issues/5211)
- UX: [Disabled autofocus on mobile devices to prevent keyboard from opening](https://github.com/photoprism/photoprism/issues/5213)
- UX: [Added a browser capability check displaying a warning if unsupported](https://github.com/photoprism/photoprism/issues/5047)
- UX: [Improved memory and event management in Viewer](https://github.com/photoprism/photoprism/issues/5260) and [Places](https://github.com/photoprism/photoprism/issues/5259)
- Auth: [2FA can be activated, even if the recovery code cannot be copied](https://github.com/photoprism/photoprism/issues/5106)
- Search: [Added escaping for `|` and `&` in filters](https://github.com/photoprism/photoprism/pull/5188) by @keif888
- Search: [Improved Boolean value parsing in filters](https://github.com/photoprism/photoprism/pull/5191) by @keif888
- Index: [Selecting "Complete Rescan" refreshes the detected media types](https://github.com/photoprism/photoprism/issues/5096)
- Index: [Underlying errors are logged when file type detection fails](https://github.com/photoprism/photoprism/issues/5149)
- Index: [Improved error logging when PDF documents cannot be indexed](https://github.com/photoprism/photoprism/issues/5166)
- Index: [Fixed in-memory photo and file lookup tables to prevent file rescans](https://github.com/photoprism/photoprism/issues/5235)
- Thumbs: [Embedding of ICC profiles based on InteropIndex](https://github.com/photoprism/photoprism/pull/5178) by @akdor1154
- Videos: [Fixed issues with non-keyframes when extracting still images](https://github.com/photoprism/photoprism/issues/5189)
- Intel QSV: [`libvpl2` will be installed when `PHOTOPRISM_INIT` includes "intel"](https://github.com/photoprism/photoprism/discussions/5098)
- API: [Added a force flag to the `DELETE /api/v1/albums/UID` endpoint](https://github.com/photoprism/photoprism/issues/5122)
- API: [Corrected handling of CORS preflight requests](https://github.com/photoprism/photoprism/issues/5133) by @techmatt101
- API: [Configured service key can be used for Vision API authentication](https://github.com/photoprism/photoprism/issues/5299)
- API: [`/api/v1/metrics` endpoint reports file system and account usage](https://github.com/photoprism/photoprism/issues/5355)
- Config: [`PHOTOPRISM_DISABLE_FRONTEND` disables the web user interface](https://github.com/photoprism/photoprism/issues/5111)
- CLI: [Added `--json` output format flag to `photoprism show` commands](https://github.com/photoprism/photoprism/issues/5220)
- CLI: [Added `vision reset` command to regenerate captions and labels](https://github.com/photoprism/photoprism/issues/5233)
- CLI: [Improved `photoprism dl` command to support additional flags](https://github.com/photoprism/photoprism/issues/5261)
- Setup: [Added `ollama` service to `compose.yaml` configuration examples](https://dl.photoprism.app/docker/)
- PWA: [Replaced "@lcdp/offline-plugin" with "workbox-webpack-plugin"](https://github.com/photoprism/photoprism/issues/5274)
- Docker: [Upgraded to Ubuntu 25.10](https://github.com/photoprism/photoprism/issues/5276), incl. [ExifTool v13.25](https://github.com/exiftool/exiftool/blob/master/Changes) and [libheif v1.20.2](https://github.com/strukturag/libheif/releases/tag/v1.20.2)
- Docker: [Preinstalled `libmagic-mgc` package for file type detection](https://github.com/photoprism/photoprism/issues/5149)
- Docker: [Improved `cmd.sh` script to terminate child processes](https://github.com/photoprism/photoprism/pull/5172) by @keif888
- Security: [Upgraded Go to v1.25.4, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.25.4)
- Translations: [Updated Spanish and Vietnamese](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Screenshots

##### Batch Edit

Quickly and easily update the metadata, albums, and labels of multiple pictures:

![Batch Edit Dialog](https://github.com/user-attachments/assets/62852e33-27b8-46fc-8eaa-03f65e8cb697)

Entries that are assigned to all selected pictures are listed first. Each entry is shown as a small chip. If a label or album is assigned to only some of the selected pictures, its chip is shown as *partially assigned*.

![Labels and Albums](https://github.com/user-attachments/assets/87f4dd33-9c8e-4e7e-93b2-fba88b224df0)

##### Usability Enhancements

Browse related pictures or set a cover image for a person:

![Change Cover for a Person](https://github.com/user-attachments/assets/0a830951-d341-43f1-9fb3-97fc04c946f1)

Add pictures to multiple albums in one step:

![add-to-album](https://github.com/user-attachments/assets/8868145a-1dc6-4f17-a656-fe03e4f58bfd)

##### Ollama AI Model Integration

Use advanced LLMs like the recently released Qwen3-VL to generate captions and labels for your pictures:

<img width="1180" height="820" alt="ski-captions" src="https://github.com/user-attachments/assets/3787cf19-ce4c-49eb-bff2-f06f9656a311" />

<img width="1180" height="780" alt="ski-labels" src="https://github.com/user-attachments/assets/49ceb6fa-8e96-4024-a873-35f4f54521bc" />

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250707-d28b3101e - 2025-07-07
Source: https://github.com/photoprism/photoprism/releases/tag/250707-d28b3101e

This [release](https://docs.photoprism.app/release-notes/#july-7-2025) adds support for using [Ollama models in the Vision AI service](https://github.com/photoprism/photoprism-vision/pull/5), improves search performance, and [introduces an "Adjust Location" dialog](https://github.com/photoprism/photoprism/issues/465) for setting photo coordinates on a map. Users can now [delete albums from the toolbar](https://github.com/photoprism/photoprism/issues/4994) and customize the [language of location details](https://github.com/photoprism/photoprism/issues/883). Video and metadata handling have been refined, with updates to [transcoding](https://github.com/photoprism/photoprism/issues/4969), scanner detection, and [CLI tools](https://github.com/photoprism/photoprism/issues/4982). A fix for [SQLite index updates](https://github.com/photoprism/photoprism/issues/3742) is also included. [Batch editing](https://github.com/photoprism/photoprism/issues/271) features are in final development and will be available in an upcoming release. As always, a big thank you to [everyone who contributed](https://docs.photoprism.app/developer-guide/) and [helped with testing](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test)! :purple_heart: 

#### What's new?

- AI: [Added Ollama model and data URL support to the Vision Service](https://github.com/photoprism/photoprism-vision/pull/5) by @sgflt
- UX: [Added "Adjust Location" dialog to set coordinates on a map](https://github.com/photoprism/photoprism/issues/465) by @omerdduran
- UX: [Added "Delete Album" action to the album toolbar menu](https://github.com/photoprism/photoprism/issues/4994) by @omerdduran
- UX: [Optimized thumbnail rendering performance in result views](https://github.com/photoprism/photoprism/issues/4985) by @lastzero
- Places: [Added a config option to set the language of location details](https://github.com/photoprism/photoprism/issues/883)
- Viewer: [Fixed timezone handling in the information sidebar](https://github.com/photoprism/photoprism/pull/5015) by @omerdduran
- Viewer: [Seeking disables looping when playing a short video](https://github.com/photoprism/photoprism/commit/1709f708edbd44ea8dda02cc3f343330f7779836)
- Videos: [Added config options for transcoding preset, quality, and device](https://github.com/photoprism/photoprism/issues/4969)
- Videos: [Fixed playback when using QSV to transcode HEVC files](https://github.com/photoprism/photoprism/issues/5040)
- Videos: [Short videos up to 3 seconds are no longer classified as Live Photos](https://github.com/photoprism/photoprism/issues/5089)
- Motion Photos: [Fixed playback of videos embedded in Samsung HEIF files](https://github.com/photoprism/photoprism/issues/5027)
- Metadata: [Updated list of unwanted descriptions](https://github.com/photoprism/photoprism/pull/5078) by @srett
- Metadata: [Improved scanner detection based on device make and model](https://github.com/photoprism/photoprism/issues/5073)
- Metadata: [Fixed an issue that prevented changing the day to "Unknown" in February](https://github.com/photoprism/photoprism/issues/5038)
- Labels: [Updated Animal and Snow label category assignments](https://github.com/photoprism/photoprism/issues/5057)
- Upload: [Improved token used to distinguish simultaneous uploads](https://github.com/photoprism/photoprism/issues/4970) by @raxod502
- CLI: [Added `photoprism dl` command to import media from a URL](https://github.com/photoprism/photoprism/issues/4982)
- CLI: [Fixed an error in the backup command when a custom filename is specified](https://github.com/photoprism/photoprism/issues/5088)
- API: [Added a Content-Type header to the metrics endpoint](https://github.com/photoprism/photoprism/pull/5042) by @brandon1024
- API: [Authorized clients are allowed to create album share links](https://github.com/photoprism/photoprism/issues/4973)
- SQLite: [Fixed "'too many SQL variables'" error on index updates](https://github.com/photoprism/photoprism/issues/3742) by @keif888
- Security: [Updated Go to v1.24.4, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.24.4) 
- Translations: [Updated Arabic, French, German, and Japanese](https://github.com/photoprism/photoprism/discussions/4980)

#### Screenshots

##### Adjust Location Dialog

![adjust-location](https://github.com/user-attachments/assets/f3b1685a-33e5-4357-a0ae-2adb78e1098f)

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. [Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250426-27ec7a128 - 2025-04-26
Source: https://github.com/photoprism/photoprism/releases/tag/250426-27ec7a128

This update adds [preinstalled Linux Video Acceleration API (VAAPI) drivers](https://docs.photoprism.app/getting-started/advanced/transcoding/) and [fixes the package names](https://github.com/photoprism/photoprism/issues/4967) in the [Intel QSV hardware driver](https://docs.photoprism.app/getting-started/advanced/transcoding/#intel-quick-sync) installation script.  🔧

We have also fixed the [.deb](https://dl.photoprism.app/pkg/linux/deb/) and [.rpm](https://dl.photoprism.app/pkg/linux/rpm/) [installation package](https://dl.photoprism.app/pkg/linux/README.html) builds as an alternative to the plain .tar.gz packages attached to this release. Note that these are intended for experienced users and third-party integration maintainers only, as they require manual configuration and do not include tested system dependencies. Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device. 📦

#### What's new?

- Videos: [Fixed hardware driver installation for Intel QSV](https://github.com/photoprism/photoprism/issues/4967)
- Setup: [Fixed .deb and .rpm installation package builds](https://github.com/photoprism/photoprism/issues/4968)

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. [Learn more ›](https://docs.photoprism.app/developer-guide/translations-weblate/)

### 250425-21ddba459 - 2025-04-25
Source: https://github.com/photoprism/photoprism/releases/tag/250425-21ddba459

This [release](https://docs.photoprism.app/release-notes/#april-25-2025) includes a long list of enhancements and new features, many of them contributed by our community. Most notably, [performance has been significantly improved](https://github.com/photoprism/photoprism/issues/4778) in [many areas](https://github.com/photoprism/photoprism/pull/4323), we have added [a collapsible info sidebar](https://github.com/photoprism/photoprism/issues/4812) to the fullscreen viewer, it is possible to [choose a specific picture as album cover](https://github.com/photoprism/photoprism/issues/383), and you can [configure computer vision tasks](https://github.com/photoprism/photoprism/issues/1090) like image classification to [use an external service](https://github.com/photoprism/photoprism/issues/1090#issuecomment-2800728541) for [scalability](https://github.com/photoprism/photoprism/issues/98) and [customization](https://github.com/photoprism/photoprism/issues/127). A big THANK YOU to everyone who [submitted pull requests](https://docs.photoprism.app/developer-guide/), [improved translations](https://docs.photoprism.app/developer-guide/translations-weblate/), or [helped with testing](https://github.com/photoprism/photoprism/issues?q=is%3Aissue%20state%3Aopen%20label%3Aplease-test)! 💖

#### Important Changes

- To take advantage of the [performance improvements in TensorFlow 2](https://github.com/photoprism/photoprism/issues/222), users of [our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) can set the [`PHOTOPRISM_INIT`](https://docs.photoprism.app/getting-started/config-options/#docker-image) variable to `"tensorflow"`. This will automatically detect, download, and [install a version of TensorFlow](https://github.com/photoprism/photoprism/blob/develop/scripts/dist/install-tensorflow.sh) optimized for your CPU.
- If you are using one of our [manual installation packages](https://dl.photoprism.app/pkg/linux/README.html), you can find [libtensorflow binaries optimized for AMD64](https://dl.photoprism.app/tensorflow/amd64/) and [ARM64 CPUs](https://dl.photoprism.app/tensorflow/arm64/) on our download server. Updated [libheif binaries for HEIC/HEIF image](https://dl.photoprism.app/dist/libheif/) support are also available.
- A 32-bit version for [Raspberry Pis with an ARMv7 CPU](https://docs.photoprism.app/getting-started/raspberry-pi/#older-armv7-based-devices) is no longer part of our [regular releases](https://github.com/photoprism/photoprism/releases), as [TensorFlow 2 does not run](https://github.com/photoprism/photoprism/issues/222#issuecomment-2781300037) on them. We have therefore [created an ARMv7 architecture branch](https://github.com/photoprism/photoprism/tree/arch/armv7) with an [irregular release schedule](https://hub.docker.com/r/photoprism/photoprism/tags?name=armv7) and [welcome contributions](https://docs.photoprism.app/developer-guide/).

#### What's new?

- AI: [Upgraded Google TensorFlow from v1.15.2 to v2.18.0](https://github.com/photoprism/photoprism/issues/222) by @raystlin
- AI: [Vision API allows remote use of other instances and models](https://github.com/photoprism/photoprism/issues/1090)
- UX: [Reduced frontend bundle size by 54% for faster loading](https://github.com/photoprism/photoprism/issues/4778) by @AsikNasik
- UX: [Asynchronous updates improve backend responsiveness](https://github.com/photoprism/photoprism/pull/4323) by @tschechniker
- UX: [Arrow keys can be used to navigate in the Edit dialog](https://github.com/photoprism/photoprism/pull/3623) by @tomplast
- UX: [Added additional keyboard shortcuts with usage hints in action menus](https://github.com/photoprism/photoprism/issues/1131)
- UX: [Improved focus management for more reliable keyboard event handling](https://github.com/photoprism/photoprism/issues/4916)
- UX: [Disabled animation when refreshing search results to prevent flickering](https://github.com/photoprism/photoprism/issues/4917)
- UX: [User interface language can be changed on the login page](https://github.com/photoprism/photoprism/issues/4942)
- UX: [Fixed incorrect spelling in log messages](https://github.com/photoprism/photoprism/pull/4506) by @yarikoptic
- People: [Improved performance and strategy for manual tagging](https://github.com/photoprism/photoprism/issues/3124) by @theshadow27
- Search: [Find pictures with specific or no terms in Title and Caption](https://github.com/photoprism/photoprism/issues/4947)
- Search: [Result views are reset when there are no matches or an error occurs](https://github.com/photoprism/photoprism/issues/4935)
- Viewer: [Added a collapsible sidebar for displaying metadata](https://github.com/photoprism/photoprism/issues/4812) by @omerdduran
- Viewer: [Added a new menu control in the top bar for additional actions](https://github.com/photoprism/photoprism/issues/4811)
- Viewer: [Added "Set as Album Cover" and Archive/Restore actions to the menu](https://github.com/photoprism/photoprism/issues/383)
- Viewer: [Fixed opening pictures from randomly sorted search results](https://github.com/photoprism/photoprism/issues/4905)
- Viewer: [Optimized thumbnail size selection for high aspect ratios](https://github.com/photoprism/photoprism/issues/4927)
- Videos: [Transcoding creates fragmented MP4s optimized for streaming](https://github.com/photoprism/photoprism/issues/4892)
- Videos: [Fixed Intel Quick Sync Video (QSV) hardware transcoding](https://github.com/photoprism/photoprism/pull/4382) by @hicasper
- Videos: [Improved transcoding and indexing logs](https://github.com/photoprism/photoprism/pull/4549) by @Akashic101
- Places: [Improved styles, colors, and mountain shading of the default world map](https://github.com/photoprism/photoprism/issues/4959)
- Upload: [Added support for uploading multiple pictures as a zip archive](https://github.com/photoprism/photoprism/issues/4929)
- Upload: [File extensions and total size of Web uploads can be restricted](https://github.com/photoprism/photoprism/issues/4895)
- Import: [Hidden `.keep` and `.gitkeep` files are preserved](https://github.com/photoprism/photoprism/pull/4092) by @zhzy0077
- WebDAV: [Added `Depth` header to improve service discovery](https://github.com/photoprism/photoprism/pull/4608) by @esteve
- Config: [Passwords and secrets can be read from files](https://github.com/photoprism/photoprism/pull/2302) by @petertrr
- Setup: [Improved inline documentation in compose.yaml examples](https://github.com/photoprism/photoprism/issues/4051)
- Docker: [Upgraded Ubuntu 25.04 (Plucky Puffin) base image includes FFmpeg v7.1.1, Darktable v5.0.1, RawTherapee v5.11, ExifTool v13.10](https://github.com/photoprism/photoprism/issues/4953), and [libheif v1.19.7](https://github.com/strukturag/libheif/releases/tag/v1.19.7)
- Security: [Go has been updated to v1.24.2, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.24.2) 
- Translations: [Updated Arabic, French, and German](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Screenshots

##### New Viewer Sidebar

![yoda-foundtain](https://github.com/user-attachments/assets/c322de0b-6cc2-41c6-a741-ab10c5def270)

##### Viewer Action Menu

![viewer-menu](https://github.com/user-attachments/assets/c595c0c4-5366-44e9-9280-df5a0e849469)

##### Improved World Map with 3D Buildings

![improved-maps](https://github.com/user-attachments/assets/e77d948f-c3a7-4664-909e-28bd99d29257)

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed.

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250321-57590c48b - 2025-03-21
Source: https://github.com/photoprism/photoprism/releases/tag/250321-57590c48b

This release includes some major usability enhancements, [PDF file format support](https://github.com/photoprism/photoprism/issues/4600), the latest [translations contributed by our community](https://docs.photoprism.app/developer-guide/translations-weblate/), and fixes for recently discovered issues. [With the UI update now largely complete](https://github.com/photoprism/photoprism/issues/3168), we know that many users will be excited to hear that after this release, our development focus will shift to [batch editing](https://github.com/photoprism/photoprism/issues/271), as well as [improved multi-user](https://github.com/photoprism/photoprism/issues/98#issuecomment-2439980099) and [AI capabilities](https://github.com/photoprism/photoprism/issues?q=state%3Aopen%20label%3Aai). We've been very much looking forward to this, and it's a great feeling to finally get started! 🤖

#### What's new?
<a href="https://docs.photoprism.app/release-notes/#march-21-2025"><img align="right" height="360" src="https://dl.photoprism.app/img/ui/2025/iphone-crocus-360px.png"></a>

- UX: [Search toolbars and tabs remain visible while scrolling](https://github.com/photoprism/photoprism/issues/4830)
- UX: [Users can choose their Start Page and Time Zone in Settings](https://github.com/photoprism/photoprism/issues/577)
- UX: [Disk usage can be limited and displayed in sidebar navigation](https://github.com/photoprism/photoprism/issues/4266)
- UX: [Metadata displayed in the Cards View can be configured](https://github.com/photoprism/photoprism/issues/1164)
- UX: [Improved List View layout for easier selection](https://github.com/photoprism/photoprism/issues/4727)
- Index: [Added file format support for Adobe PDF documents](https://github.com/photoprism/photoprism/issues/4600)
- Albums: [Added file name and file type settings for zip downloads](https://github.com/photoprism/photoprism/issues/4344)
- Albums: [Added default sort order settings for each album type](https://github.com/photoprism/photoprism/issues/405)
- Videos: [Added codec search filter and Nvidia GPU detection](https://github.com/photoprism/photoprism/issues/4848)
- Labels: [Fixed searching for labels that consist only of emojis](https://github.com/photoprism/photoprism/issues/4761)
- Upload: [Fixed an issue that could cause the same album to be created multiple times](https://github.com/photoprism/photoprism/discussions/4849)
- WebDAV: [File downloads are flagged as failed when retry limit is reached](https://github.com/photoprism/photoprism/issues/4827)
- MariaDB: [Added version check to determine zero-configuration SSL support](https://github.com/photoprism/photoprism/issues/4837)
- Translations: [Updated Chinese (Simplified), French, German, Turkish, and Ukrainian](https://docs.photoprism.app/developer-guide/translations-weblate/)
- Security: [Go has been updated to v1.24.1, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.24.1)

#### Screenshots

##### Customizable Result Views

In List View, the selection toggles are in a separate column, making them easier to see and use. The view type can now be selected more easily in the toolbar, and any additional actions, such as uploading files, can be accessed from an action menu on the right, with the toolbar remaining visible as you scroll:

![improved-list-view](https://github.com/user-attachments/assets/bbe0025c-9197-43d0-882a-b7e544faba7a)

New feature toggles are available under Settings > Content for users who want to see file names instead of titles, or who don't want to use the list view at all:

![content-settings-demo](https://github.com/user-attachments/assets/f71375a5-d40b-4bb2-ae1a-f99e8b42db39)

In addition, the [amount of used and total disk space](https://docs.photoprism.app/getting-started/config-options/#usage)  can be displayed in the sidebar navigation as shown in the screenshot above.

##### New UI Settings

Users can now select a custom start page and time zone under Settings > General:

![general-settings-demo](https://github.com/user-attachments/assets/fca03c52-61b4-4b0d-962d-7196d983244b)

##### Improved 3D Earth View in Places

If you like the recently introduced [3D Earth view in Places](https://demo.photoprism.app/library/places), you'll be happy to hear that the new version remembers your settings, and as a bonus, we've added stars to the universe. Since these are algorithmically generated, every background is unique! ✨

![3d-earth-view-places](https://github.com/user-attachments/assets/7b28ed41-044d-4dbc-b219-f31b47a13ab2)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250228-43447fa38 - 2025-02-28
Source: https://github.com/photoprism/photoprism/releases/tag/250228-43447fa38

With [this update](https://docs.photoprism.app/release-notes/#february-28-2025), you'll get additional usability and performance improvements, as well as a new thumbnail size for [Retina 5K displays](https://github.com/photoprism/photoprism/issues/4810) that bridges the gap [between 4K and 8K](https://docs.photoprism.app/user-guide/settings/advanced/#which-thumbnails-will-be-generated). We would also like to take this opportunity to [thank our community](https://floss.social/@photoprism), whose [support has been](https://www.photoprism.app/oss/faq) [and continues to be essential](https://docs.photoprism.app/developer-guide/) to the [success of the project](https://github.com/photoprism/photoprism)! 🌈💎✨

#### What's new?

- UX: [Added menu action button for archiving pictures from albums](https://github.com/photoprism/photoprism/issues/3442)
- UX: [Upload to WebDAV menu action only appears if sharing is enabled](https://github.com/photoprism/photoprism/commit/cb9826de96497d8ef052dcfd905cf3a5e34b84f1)
- Viewer: [Content preloading is less eager to reduce server load](https://github.com/photoprism/photoprism/commit/69290b1ab17471d6dbed1ad5cb382cd212ad9799)
- Viewer: [Fullscreen toggle is always visible in experimental mode](https://github.com/photoprism/photoprism/commit/bc9c1205ee379b95751c4791e63b2850b96c42b5)
- Viewer: [Added a new thumbnail size suitable for Retina 5K displays](https://github.com/photoprism/photoprism/issues/4810)
- Videos: [M4V container files are assumed to be MP4 compatible](https://github.com/photoprism/photoprism/issues/4820)
- Places: [Browser scrollbar stays hidden when cluster view is open](https://github.com/photoprism/photoprism/commit/1b0c3c804ef51ed42bed9cbd52df61f1f1265102)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250224-834c16bc7 - 2025-02-24
Source: https://github.com/photoprism/photoprism/releases/tag/250224-834c16bc7

This [service release](https://docs.photoprism.app/release-notes/#february-24-2025) changes the [default thumbnail size](https://docs.photoprism.app/user-guide/settings/advanced/#which-thumbnails-will-be-generated) in the [Photo/Video Viewer](https://github.com/photoprism/photoprism/issues/1307) to improve loading and swiping performance, especially on mobile Retina displays. It also includes [updated translations](https://translate.photoprism.app/projects/photoprism/) and dependencies.

#### What's new?

- Viewer: [Changed thumbnail size calculation for improved performance](https://github.com/photoprism/photoprism/commit/ea32ef6970d649e541843cf41e52ecb1c17865b0)

#### Translations

Missing [user interface translations](https://translate.photoprism.app/projects/photoprism/) have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/) where needed. 💬

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 250223-b79d21907 - 2025-02-23
Source: https://github.com/photoprism/photoprism/releases/tag/250223-b79d21907

This [major new release](https://docs.photoprism.app/release-notes/#february-23-2025) features an [updated user interface](https://github.com/photoprism/photoprism/issues/3168#screenshots) with many usability enhancements and new features, such as a [hybrid photo and video viewer](https://github.com/photoprism/photoprism/issues/1307) that replaces the [dedicated video player](https://github.com/photoprism/photoprism/issues/3372), a [redesigned edit dialog](https://github.com/photoprism/photoprism/issues/4763) that is more responsive and easier to use, and an immersive [3D Earth](https://github.com/photoprism/photoprism/issues/4762) view in [Places](https://demo.photoprism.app/library/places). It also includes dozens of layout optimizations for right-to-left languages.

It's been [a long road](https://github.com/photoprism/photoprism/graphs/contributors?from=9%2F10%2F2023&to=2%2F23%2F2025) to get here, as we've put a lot of effort into quality and detail, and welcomed new team members along the way. So thank you for your patience while we got this ready for you, and we hope you enjoy the new look and features as much as we do! 👨‍🚀🚀✨

#### Breaking Changes

- It is recommended that you [perform a complete rescan of your library](https://docs.photoprism.app/user-guide/library/originals/#indexing-your-originals) after upgrading, as otherwise videos that do not require transcoding may be [transcoded during playback](https://docs.photoprism.app/user-guide/organize/video/#transcoding) due to missing metadata, resulting in high CPU and disk usage.

#### What's new?

- UX: [Updated user interface with many new features and enhancements](https://github.com/photoprism/photoprism/issues/3168#screenshots) by @AsikNasik 
- UX: [New hybrid photo and video viewer replaces dedicated video player](https://github.com/photoprism/photoprism/issues/1307) by @photoprism
- UX: [Edit dialog has been redesigned to be more mobile and user-friendly](https://github.com/photoprism/photoprism/issues/4763) by @lastzero 
- Viewer: [Higher resolution thumbnails are used when zooming into an image](https://github.com/photoprism/photoprism/issues/4704)  by @omerdduran
- Viewer: [Videos are played automatically when a slideshow is running](https://github.com/photoprism/photoprism/issues/4698)
- Search: [Cards view and mosaic view show the video duration on thumbnails](https://github.com/photoprism/photoprism/issues/3168#screenshots)
- Search: [Cards view always shows the filename and camera details for videos](https://github.com/photoprism/photoprism/issues/3168#screenshots)
- Places: [Added a 3D Earth view mode that can be enabled for any map](https://github.com/photoprism/photoprism/issues/4762)
- Places: [Upgraded MapLibre GL JS library from v3.6 to v5.1](https://github.com/photoprism/photoprism/issues/4058) by @QyuBee 
- Places: [Locations are no longer estimated for non-photographic pictures](https://github.com/photoprism/photoprism/issues/4589)
- Places: [Updated reverse geocoding data to include corrections from OSM](https://github.com/photoprism/photoprism/issues/4688)
- Metadata: [Labels are set based on matching keywords in title, subject](https://github.com/photoprism/photoprism/issues/4602) and [caption](https://github.com/photoprism/photoprism/issues/4603)
- Metadata: [Improved recognition of images created by digital film scanners](https://github.com/photoprism/photoprism/issues/4581)
- Metadata: [Numerals are preserved in titles generated from file and folder names](https://github.com/photoprism/photoprism/issues/3447)
- Import: [Advanced users can configure a custom destination file path pattern](user-guide/library/import.md#changing-the-import-file-path)
- Settings: [Fixed Windows resource string in WebDAV dialog when using HTTPS](https://github.com/photoprism/photoprism/issues/4798)
- API: [`Description` field has been renamed to `Caption` in `/photos` endpoints](https://github.com/photoprism/photoprism/issues/4603#issuecomment-2631743288)
- CLI: [Added a `users` command flag to find and restore deleted user accounts](https://github.com/photoprism/photoprism/issues/4570)
- Setup: [Renamed `docker-compose.yml` config examples to `compose.yaml`](https://github.com/photoprism/photoprism/issues/4591)
- Config: [Added options to recreate Unix server socket and set permissions](https://github.com/photoprism/photoprism/issues/4765)
- Docker: [Replaced entrypoint script for graceful server shutdown and restart](https://github.com/photoprism/photoprism/issues/4767)
- Docker: [Base image has been upgraded from Ubuntu 24.04 to 24.10 (Oracular Oriole)](https://github.com/photoprism/photoprism/issues/4631)
- Docker: [NAS devices running a very old Linux kernel can use the `:legacy` image](https://github.com/photoprism/photoprism/issues/4339#issuecomment-2673765576)
- Security: [Added `X-Robots-Tag` header and `robots.txt` file to control crawlers](https://github.com/photoprism/photoprism/issues/4574)
- Security: [Go has been upgraded to v1.24, which includes fixes and improvements](https://github.com/golang/go/issues?q=milestone%3AGo1.24)

#### Screenshots

##### New 3D Earth View in Places

![release-screenshot-places-mosaic](https://github.com/user-attachments/assets/785a9057-77b7-4d18-bde1-ccda7c492cf4)

##### Cards View with Additional File & Video Details

![release-screenshot-cards-videos](https://github.com/user-attachments/assets/af4d0de9-d3c6-4309-bc95-f06b853be0aa)

##### Redesigned Edit Dialog

![release-screenshot-edit-dialog](https://github.com/user-attachments/assets/3a6037e6-8da4-4fc5-9c49-84b2e363e20e)

##### New Hybrid Photo/Video Viewer

![release-screenshot-lightbox-video](https://github.com/user-attachments/assets/3e898248-f90d-45ca-a669-0b46179016c9)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240915-e1280b2fb - 2024-09-15
Source: https://github.com/photoprism/photoprism/releases/tag/240915-e1280b2fb

This update includes [improved HEIC file support for iOS 18 compatibility](https://github.com/photoprism/photoprism/issues/4439), updated dependencies and [translations](https://docs.photoprism.app/developer-guide/translations-weblate/), UX enhancements, and fixes for [recently discovered issues](https://github.com/photoprism/photoprism/issues?q=is%3Aissue+label%3Abug+sort%3Acreated-desc). Please note that a [complete re-scan of your library](https://docs.photoprism.app/user-guide/library/originals/) is required to increase the [GPS location accuracy](https://github.com/photoprism/photoprism/issues/3953#issuecomment-2351563642) of pictures, e.g. under [Places](https://docs.photoprism.app/user-guide/organize/places/). A big thank you to everyone who [contributed](https://docs.photoprism.app/developer-guide/) and [helped with testing](https://github.com/orgs/photoprism/projects/5)! 🛰🌎

#### What's new?

- HEIC: [Improved `.heic` image file support for compatibility with iOS 18](https://github.com/photoprism/photoprism/issues/4439) by @farindk
- Search: [Sidecar files are no longer shown in the results when sorting by file size](https://github.com/photoprism/photoprism/issues/4519)
- Archive: [Recently archived pictures are displayed first by default](https://github.com/photoprism/photoprism/issues/3975)
- Places: [Fixed an issue where no pictures were found when clicking on clusters](https://github.com/photoprism/photoprism/issues/3953)
- Library: [Removed the archive button from the action menu under](https://github.com/photoprism/photoprism/issues/4255) [*Library > Hidden*](https://demo.photoprism.app/library/hidden)
- API: [Fixed an issue where update requests could fail silently in case of database errors](https://github.com/photoprism/photoprism/issues/4504) by @keif888
- API: [Added interactive Swagger developer documentation with examples](https://docs.photoprism.app/developer-guide/api/docs/) by @graciousgrey
- Security: [Go has been updated to v1.22.7, which includes security and bug fixes](https://github.com/golang/go/issues?q=milestone%3AGo1.22.7) 
- Translations: [Added Irish (Gaeilge) and updated Basque, French and German](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240711-2197af848 - 2024-07-11
Source: https://github.com/photoprism/photoprism/releases/tag/240711-2197af848

Our latest update adds support for [single sign-on via OpenID Connect (OIDC)](https://docs.photoprism.app/getting-started/advanced/openid-connect/). We would like to thank [everyone who contributed](https://github.com/photoprism/photoprism/graphs/contributors) to this, especially [Timo Volkmann](https://github.com/moximoti), who [got things rolling](https://dl.photoprism.app/pdf/20220113-Volkmann_OpenID_Connect_Thesis.pdf) and did [much of the necessary work](https://github.com/photoprism/photoprism/issues/782#issuecomment-907613351)! 🌈

#### What's new?

- Auth: [Added support for single sign-on via OpenID Connect (OIDC)](https://github.com/photoprism/photoprism/issues/782) by @moximoti
- Index: [Slashes and null bytes are trimmed from `.ppignore` patterns](https://github.com/photoprism/photoprism/discussions/4349#discussioncomment-9848756)
- Videos: [Added support for MPEG-5 Essential Video Coding (EVC)](https://github.com/photoprism/photoprism/issues/4314)
- Videos: [Added filter to transcode 10bit videos with Intel QSV](https://github.com/photoprism/photoprism/issues/4380) by @hicasper
- CLI: [Local passwords can be removed with `photoprism passwd --rm`](https://docs.photoprism.app/user-guide/users/cli/#removing-a-password)
- Security: [Go has been updated to the latest stable release v1.22.5](https://github.com/golang/go/issues?q=milestone%3AGo1.22.5) 
- Translations: [Updated French and Japanese](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Screenshots

##### Login with OpenID Connect

![oidc-login](https://github.com/photoprism/photoprism/assets/301686/7002d5cc-0121-4c52-a6df-562c69e170ba)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240531-60b3a4628 - 2024-05-31
Source: https://github.com/photoprism/photoprism/releases/tag/240531-60b3a4628

With this update, you can [choose to install FFmpeg 7](https://ffmpeg.org/index.html#pr7.0) for faster [software video transcoding](https://docs.photoprism.app/getting-started/advanced/transcoding/#software-transcoding). You also get the latest translations [contributed by our community](https://docs.photoprism.app/developer-guide/translations-weblate/) as well as improved [backup commands](https://docs.photoprism.app/user-guide/backups/) and [configuration defaults](https://docs.photoprism.app/getting-started/config-options/). :clapper:

#### What's new?

- Videos: [You can choose to install FFmpeg 7.0 for faster transcoding](https://docs.photoprism.app/getting-started/advanced/transcoding/#software-transcoding)
- MariaDB: [Backup and restore commands support socket connections](https://github.com/photoprism/photoprism/issues/4306)
- Config: [Increased auto-index delay and disabled auto-import by default](https://github.com/photoprism/photoprism/issues/4310)
- Translations: [Updated Japanese](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240528-977d6c0de - 2024-05-28
Source: https://github.com/photoprism/photoprism/releases/tag/240528-977d6c0de

This service release reduces the server load when [downloading many files](https://github.com/photoprism/photoprism/issues/4298), expands the list of [available config options](https://docs.photoprism.app/getting-started/config-options/), and gets you the latest translations [contributed by our community](https://docs.photoprism.app/developer-guide/translations-weblate/).

#### What's new?

- Download: [Zip archives are not compressed to reduce server load](https://github.com/photoprism/photoprism/issues/4298)
- Search: [Added `added`, `updated` and `edited` search filters for app developers](https://github.com/photoprism/photoprism/issues/4300)
- Config: [Replaced the terms whitelist and blacklist with alternatives](https://github.com/photoprism/photoprism/issues/3981)
- Config: [New feature flag `PHOTOPRISM_DISABLE_BACKUPS` disables all backups](https://github.com/photoprism/photoprism/issues/4294)
- Config: [New feature flag `PHOTOPRISM_DISABLE_VIPS` disables the use of libvips](https://github.com/photoprism/photoprism/issues/4296)
- Config: [Due to compatibility issues, libvips is disabled on 32-bit operating systems](https://github.com/photoprism/photoprism/issues/4299)
- Setup: [Improved .deb packages for installation on Ubuntu/Debian Linux](https://dl.photoprism.app/pkg/linux/README.html)
- Setup: [Improved AUR packages for installation on Arch Linux (Thomas Eizinger)](https://docs.photoprism.app/getting-started/faq/#arch-linux-packages)
- Translations: [Updated French and German](https://docs.photoprism.app/developer-guide/translations-weblate/)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240523-923ee0cf7 - 2024-05-23
Source: https://github.com/photoprism/photoprism/releases/tag/240523-923ee0cf7

This update adds a scheduler so you can [easily create database backups](https://docs.photoprism.app/getting-started/config-options/#backup) and [re-index your library](https://docs.photoprism.app/getting-started/config-options/#indexing) at regular intervals. It also includes [many updated dependencies](https://github.com/photoprism/photoprism/issues/4084#issuecomment-2112733848) and [support for ICC color profiles](https://docs.photoprism.app/getting-started/config-options/#preview-images), which especially benefits Apple iPhone and professional users working with color spaces other than sRGB. 🎨

Missing user interface translations have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/), if necessary.

Important Changes

- If you keep the [default settings](https://docs.photoprism.app/getting-started/config-options/#backup), daily database backups will be automatically created, with up to 3 backup files being retained. This is to prevent the available storage space from filling up. We recommend [setting the corresponding config options](https://docs.photoprism.app/getting-started/config-options/#backup) before installing the update if you want to disable scheduled backups, keep more backup files, or prefer a specific time for creating backups. The previously available `--disable-backups` flag has been deprecated in favor of [these finer-grained options](https://docs.photoprism.app/getting-started/config-options/#backup).
- In order to preserve ICC color profiles and reduce memory usage, new thumbnails will be [generated with the `libvips` image processing library](https://github.com/photoprism/photoprism/issues/1474). You can run the `photoprism thumbs -f` [command in a terminal](https://docs.photoprism.app/getting-started/docker-compose/#command-line-interface) to regenerate your existing thumbs as needed, or delete the `storage/cache/thumbnails` folder and then re-index your library. To continue using the native image processing library, set `PHOTOPRISM_THUMB_LIBRARY` to `"imaging"` in your `compose.yaml` or `docker-compose.yml` [configuration file](https://docs.photoprism.app/getting-started/config-options/#preview-images). If you [build from source](https://docs.photoprism.app/getting-started/faq/#building-from-source) or use one of our [binary installation packages](https://dl.photoprism.app/pkg/linux/README.html), the system on which you build and/or run PhotoPrism must have `libvips` >= 8.10 installed.

#### What's new?

- Colors: [Added libvips support to preserve ICC profiles in thumbnails](https://github.com/photoprism/photoprism/issues/1474)
- Search: [Clicking on a timestamp finds pictures taken on the same day](https://github.com/photoprism/photoprism/issues/4273)
- Search: [Added a sort option to order search results by picture title](https://github.com/photoprism/photoprism/pull/4218)
- Review: [Photos are automatically approved when adding them to an album](https://github.com/photoprism/photoprism/issues/4229)
- People: [Faces tagged on private or archived pictures will be ignored](https://github.com/photoprism/photoprism/issues/4238)
- Index: [`*.thm` thumbnail files are not used as primary image anymore](https://github.com/photoprism/photoprism/issues/3900)
- Index: [Added a config option for scheduling automatic library rescans](https://github.com/photoprism/photoprism/issues/4251)
- Index: [Improved recovery of metadata from sidecar YAML files](https://github.com/photoprism/photoprism/issues/4286)
- Upload: [Improved ETA display when using the web upload dialog](https://github.com/photoprism/photoprism/issues/4285)
- Backups: [Added config options for creating backups at regular intervals](https://github.com/photoprism/photoprism/issues/4243)
- Moments: [Background worker no longer creates backups to avoid disk activity](https://github.com/photoprism/photoprism/issues/4237)
- Docker: [Upgraded base image from Ubuntu 23.10 to Ubuntu 24.04 LTS](https://github.com/photoprism/photoprism/issues/4084)
- Security: [Go has been updated to the latest stable release v1.22.3](https://github.com/golang/go/issues?q=milestone%3AGo1.22.3)
- Translations: [Updated Chinese (traditional), Danish, French, and German](https://translate.photoprism.app/projects/photoprism/)

#### Screenshots

The [**Advanced Settings**](https://docs.photoprism.app/user-guide/settings/advanced/) tab has been restructured and a Backup section has been added, so that you can enable and disable database and YAML file backups from the user interface (additional controls are planned for a future release):

![advanced-settings](https://github.com/photoprism/photoprism/assets/301686/81fdd212-f2c3-4be6-b29c-07e29d84e438)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 240420-ef5f14bc4 - 2024-04-20
Source: https://github.com/photoprism/photoprism/releases/tag/240420-ef5f14bc4

Our new stable release comes with a long list of indexing and security-related improvements. Most notably, we've added support for [2-Factor Authentication (2FA)](https://docs.photoprism.app/user-guide/users/2fa/) to protect your account in case someone gains access to your password. As all security-related changes had to be thoroughly tested, this is one of the updates that were longer in the making. We appreciate your patience while we've been working on this and would like to thank everyone involved! :closed_lock_with_key: 

#### What's new?

- Account: [Added support for 2-Factor Authentication (2FA)](https://github.com/photoprism/photoprism/issues/808)
- Account: [Added dialog to manage App Passwords from the UI](https://github.com/photoprism/photoprism/issues/4114)
- Places: [Updated reverse geocoding data and standard map tiles](https://github.com/photoprism/photoprism/issues/3849)
- Albums: [Fixed links to albums in the settings tab of the edit dialog](https://github.com/photoprism/photoprism/issues/4060)
- Photos: [Non-JPEG files like HEIC are no longer flagged as stacks in the UI](https://github.com/photoprism/photoprism/issues/3993)
- Videos: [Improved Intel QSV hardware transcoding support and performance](https://github.com/photoprism/photoprism/issues/4030)
- Videos: [Added support for Material Exchange Format (MXF) files](https://github.com/photoprism/photoprism/issues/3935)
- UI/UX: [Improved visibility of buttons and toggles in search results](https://github.com/photoprism/photoprism/issues/4174)
- Index: [A warning is shown for files with an invalid filename extension](https://github.com/photoprism/photoprism/issues/3518)
- Index: [Nested storage folders within the originals path are ignored](https://github.com/photoprism/photoprism/issues/1642)
- Import: [Modification times are preserved when moving or copying files](https://github.com/photoprism/photoprism/issues/4139)
- Metadata: [Media files with a matching `ContentIdentifier` can be stacked](https://github.com/photoprism/photoprism/issues/3960)
- Metadata: [File mod time instead of birth time is used as creation time fallback](https://github.com/photoprism/photoprism/issues/4157)
- Metadata: [Improved validation for focal length, f-number, and exposure values](https://github.com/photoprism/photoprism/issues/4170)
- Metadata: [Stop words are no longer ignored when generating titles from filenames](https://github.com/photoprism/photoprism/issues/4192)
- WebDAV: [File modification date is preserved if client submits an `X-OC-MTime` header](https://github.com/photoprism/photoprism/issues/3959)
- API: [Added support for OAuth2 Client Credentials and Access Tokens](https://github.com/photoprism/photoprism/issues/3943)
- API: [Added Prometheus-compatible metrics and monitoring endpoint](https://github.com/photoprism/photoprism/issues/213)
- CDN: [Improved Cross-Origin Resource Sharing (CORS) and cache headers](https://github.com/photoprism/photoprism/issues/3931)
- MariaDB: [Info log is shown when waiting for the database to become available](https://github.com/photoprism/photoprism/issues/4059)
- MariaDB: [Changed image name in Docker Compose config example for ARMv7](https://github.com/photoprism/photoprism/pull/4199)
- Docker: [Missing user accounts are automatically created by the entrypoint script](https://github.com/photoprism/photoprism/issues/4000)
- Setup: [Added ARMv7 `tar.gz` packages for installation without Docker](https://github.com/photoprism/photoprism/issues/4082)
- Performance: [Added index for `files.file_error` to reduce query time](https://github.com/photoprism/photoprism/issues/4149)
- Security: [Go has been updated to the latest stable release v1.22.2](https://github.com/golang/go/issues?q=milestone%3AGo1.22.2)

#### Translations

Missing user interface translations have been generated with the help of DeepL and Google Translate. Native speakers are [welcome to help us improve them](https://docs.photoprism.app/developer-guide/translations-weblate/), if necessary.

#### Screenshots

##### Login with 2FA

![login-with-2fa](https://github.com/photoprism/photoprism/assets/301686/294bef0f-aa60-4d75-b25b-724740d4def1)
*https://docs.photoprism.app/user-guide/users/2fa/#2-factor-authentication*

##### Generate App Password

![generate-app-password](https://github.com/photoprism/photoprism/assets/301686/0cf066bd-28b4-4177-9fca-a036891f81af)
*https://docs.photoprism.app/user-guide/users/2fa/#step-3-app-passwords*

##### Manage Apps and Devices

![apps-and-devices](https://github.com/photoprism/photoprism/assets/301686/16553de6-17d5-4d87-941f-e767dbed73bb)

#### Installation Packages

The packages attached to this release are intended for experienced users and maintainers of third-party integrations only, as they [require manual configuration](https://dl.photoprism.app/pkg/linux/README.html#configuration) and [do not include tested system dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies). Since we are unable to [provide support](https://www.photoprism.app/kb/getting-support) for custom installations, we recommend [using one of our Docker images](https://docs.photoprism.app/getting-started/docker-compose/) to run PhotoPrism on a private server or NAS device.

[Learn more ›](https://dl.photoprism.app/pkg/linux/README.html)

### 231128-f48ff16ef - 2023-11-28
Source: https://github.com/photoprism/photoprism/releases/tag/231128-f48ff16ef

Our latest service release provides updated dependencies and fixes for recently discovered issues. In addition, official [installation packages with binaries for Linux are now available](https://dl.photoprism.app/pkg/linux/README.html) as an alternative to [our Docker images](https://docs.photoprism.app/getting-started/docker-compose/). Please note that only experienced users should choose this installation method, since these [do not include all dependencies](https://dl.photoprism.app/pkg/linux/README.html#dependencies) and need to be set up manually. ⚙️🌈

#### What's new?

- Search: [Improved camera and lens information in the cards view details](https://github.com/photoprism/photoprism/issues/3816)
- Search: [Fixed cards view rendering when a lens has no model description](https://github.com/photoprism/photoprism/issues/3918)
- Search: [Added filter to find pictures by resolution range in Megapixels (MP)](https://github.com/photoprism/photoprism/issues/3896)
- PWA: [Fixed list of available icon sizes in the app manifest file](https://github.com/photoprism/photoprism/pull/3838)
- JPEG: [Fixed regression when handling image files with EOF error](https://github.com/photoprism/photoprism/issues/3855)
- JPEG: [Fixed indexing of image files with invalid color metadata](https://github.com/photoprism/photoprism/issues/3843)
- JPEG/PNG: [Added panic handler for unexpected thumbnail save errors](https://github.com/photoprism/photoprism/issues/3858)
- HEIC: [Libheif has been upgraded from version 1.13.0 to 1.17.1](https://github.com/photoprism/photoprism/issues/3852)
- RAW: [Darktable has been upgraded from version 4.2.1 to 4.4.2](https://github.com/photoprism/photoprism/issues/3741)
- Videos: [Improved performance when extracting still images for creating thumbnails](https://github.com/photoprism/photoprism/pull/3893)
- Vectors: [Improved SVG conversion using RSVG instead of ImageMagick](https://github.com/photoprism/photoprism/issues/3885)
- Docker: [Base image has been upgraded from Ubuntu 23.04 to 23.10 (Mantic Minotaur)](https://github.com/photoprism/photoprism/blob/develop/docker/develop/mantic/Dockerfile)
- Setup: [Added `tar.gz`, `deb` and `rpm` packages for installation without Docker](https://github.com/photoprism/photoprism/issues/3861)
- Security: [Go has been updated to the latest stable release v1.21.4](https://github.com/golang/go/issues?q=milestone%3AGo1.21.4)

### 231021-9abea5b55 - 2023-10-21
Source: https://github.com/photoprism/photoprism/releases/tag/231021-9abea5b55

This update adds search filters for finding pictures by ISO number, focal length, aperture, and altitude. It also includes a number of user interface improvements, updated translations, as well as fixes for recently discovered issues. We would like to thank everyone who [submitted pull requests](https://docs.photoprism.app/developer-guide/), [helped with testing](https://github.com/orgs/photoprism/projects/5), or [contributed in other ways](https://www.photoprism.app/oss/faq)! :sparkles: 

#### What's new?

- Search: [Added filters for ISO number, focal length, and aperture range](https://github.com/photoprism/photoprism/issues/3818)
- Search: [Added `alt:...` filter to find pictures by altitude range](https://github.com/photoprism/photoprism/pull/3800)
- Search: [Cards view shows ISO number, focal length, aperture, and exposure](https://github.com/photoprism/photoprism/issues/3816)
- Live Photos: [Fixed Google HEVC motion photo playback and transcoding](https://github.com/photoprism/photoprism/issues/3814)
- Live Photos: [Improved indexing of related files with vendor-specific naming schemes](https://github.com/photoprism/photoprism/issues/2983)
- Metadata: [Updated offline map data for more accurate timezone lookups](https://github.com/photoprism/go-tz)
- Metadata: [Creation time is calculated with UTC offset if timezone is unknown](https://github.com/photoprism/photoprism/discussions/3780)
- Config: [Creation of default certificate is skipped if HTTPS/TLS is disabled](https://github.com/photoprism/photoprism/issues/3823)
- Translations: [Updated German, Greek, and Romanian](https://translate.photoprism.app/projects/photoprism/)

### 231011-63f708417 - 2023-10-11
Source: https://github.com/photoprism/photoprism/releases/tag/231011-63f708417

This service release includes an [updated ARMv7 build](https://hub.docker.com/r/photoprism/photoprism/tags?page=1&ordering=last_updated&name=armv7), a number of usability improvements requested by our community, and fixes for recently discovered issues. We would like to thank everyone involved! ❤️

#### What's new?

- PWA: [Fixed automatic screen orientation in Google Chrome on Android](https://github.com/photoprism/photoprism/issues/3413)
- Upload: [Current album is preselected when using the mobile nav menu](https://github.com/photoprism/photoprism/issues/3784)
- Videos: [Creation of thumbnails can only be disabled in experimental mode](https://github.com/photoprism/photoprism/issues/3793)
- Settings: [Ability to permanently delete files is now enabled by default](https://github.com/photoprism/photoprism/issues/3801)
- RAW/HEIC: [Original media information is shown in the cards view details](https://github.com/photoprism/photoprism/issues/2040)
- Live Photos: [Embedded video files can be streamed and transcoded](https://github.com/photoprism/photoprism/issues/3764)
- Metadata: [Improved camera make and model name normalization](https://github.com/photoprism/photoprism/discussions/3077)
- Docker: [An updated ARMv7 image is available on Docker Hub](https://hub.docker.com/r/photoprism/photoprism/tags?page=1&ordering=last_updated&name=armv7)
- Security: [Go has been updated to the latest stable release v1.21.3](https://github.com/golang/go/issues?q=milestone%3AGo1.21.3)

#### Screenshots

#####  Cards View Details

Camera lens information as well as the size and format of the original RAW files are displayed directly in the search results when the cards view is selected:

![cards-view-details](https://github.com/photoprism/photoprism/assets/301686/e0ff58cb-a9ca-4570-b377-9455ee4496e7)

### 230923-e59851350 - 2023-09-23
Source: https://github.com/photoprism/photoprism/releases/tag/230923-e59851350

Our [latest release](https://docs.photoprism.app/getting-started/updates/) includes a [redesigned Places view](https://user-images.githubusercontent.com/301686/269433540-cd48e79f-b2a8-4fb5-bc54-52467b15b743.jpg), with the search box moved to the top and a preview for selected clusters at the bottom. We've also added support for [Samsung](https://github.com/photoprism/photoprism/issues/439)/[Google Motion Photos](https://github.com/photoprism/photoprism/issues/1739), so you can view them like Apple Live Photos after [re-indexing your library](https://docs.photoprism.app/user-guide/library/originals/). Beyond those highlights, you'll get many usability improvements, new search filters, and fixes for recently discovered issues. A big thank you to [everyone who contributed](https://github.com/photoprism/photoprism/graphs/contributors)!

#### What's new?

- UX: [Added a preview image to the Labels tab in the photo edit dialog](https://github.com/photoprism/photoprism/pull/3532)
- UX: [Reduced padding in mosaic view in favor of larger thumbnails](https://github.com/photoprism/photoprism/issues/3572)
- UX: [Edit dialog allows pasting latitude and longitude in a single operation](https://github.com/photoprism/photoprism/pull/3568)
- UX: [Reduced the number of info notifications in the user interface](https://github.com/photoprism/photoprism/issues/3608)
- UX: [Improved user interface styles, added new "Chrome" and "Mint" themes](https://github.com/photoprism/photoprism/commit/20df14e9d16b456a5edbc456544f875ee9da16a4)
- Search: [Added `scan:false` filter to find photos that are not scans](https://github.com/photoprism/photoprism/commit/be0fdc1774266bd4ec09e01ab93496fb07a4cbed)
- Search: [Added `favorite:false` filter to find pictures not marked as favorites](https://github.com/photoprism/photoprism/commit/20d20c7fa923baa9b5041631b3bcf6873bc2c874)
- Albums: [New share preview shows album contents as a stack of Polaroids](https://github.com/photoprism/photoprism/issues/3658#issuecomment-1711870557)
- Albums: [Fixed preview image URL when sharing album links](https://github.com/photoprism/photoprism/issues/3658)
- Albums: [Current album is preselected when opening the upload dialog](https://github.com/photoprism/photoprism/issues/3644)
- Albums: [Last edited timestamp is updated when pictures are added](https://github.com/photoprism/photoprism/issues/3080)
- People: [Fixed an error when reusing the name of a previously deleted person](https://github.com/photoprism/photoprism/issues/3414)
- Places: [Added cluster view to browse pictures close to each other in an overlay](https://github.com/photoprism/photoprism/issues/1187)
- Places: [Added support sub-km distances when searching for locations](https://github.com/photoprism/photoprism/issues/3558)
- Places: [Added support for the `label` and `category` search filters](https://github.com/photoprism/photoprism/commit/a865300666bfa26f8de47ac3fb19a31617f97056)
- Places: [Added map style selector and a scale for comparing distances](https://github.com/photoprism/photoprism/issues/2106)
- Archive: [Added "Delete All" button to permanently delete all archived files](https://github.com/photoprism/photoprism/issues/3701)
- Library: [Added option for admins to perform index and cache cleanup from the UI](https://github.com/photoprism/photoprism/issues/3699)
- Library: [Fixed escaping of hash characters in folder names](https://github.com/photoprism/photoprism/issues/3695)
- Live Photos: [Added support for Samsung Motion Photos](https://github.com/photoprism/photoprism/issues/439)
- Live Photos: [Added support for Google Camera Motion Photos](https://github.com/photoprism/photoprism/issues/1739)
- Live Photos: [Fixed indexing of sidecar video file properties](https://github.com/photoprism/photoprism/issues/3559)
- Videos: [Added support for AMD GPUs in `install-gpu.sh` script](https://github.com/photoprism/photoprism/pull/3710)
- Videos: [Removed deprecated FFmpeg `-vsync vfr` command flag](https://github.com/photoprism/photoprism/issues/3659#issuecomment-1707529050)
- Metadata: [Changed order of field names from which the title is extracted](https://github.com/photoprism/photoprism/commit/82dac4b7db65f1e490d3cd26a17b122832b0445f)
- Metadata: [Added support for reading fstop favorite flag from XMP sidecar files](https://github.com/photoprism/photoprism/pull/1873)
- Metadata: [Samsung/Google Motion Photos are flagged as Live Photos](https://github.com/photoprism/photoprism/issues/2788)
- Config: [Added support for serving HTTP requests over Unix sockets](https://github.com/photoprism/photoprism/issues/2337)
- Config: [A lower cache duration can be set for video content](https://github.com/photoprism/photoprism/issues/3631)
- SQLite: [Updates are performed in batches to limit the number of variables](https://github.com/photoprism/photoprism/issues/3742)
- Docker: [Added support for user ID ranges 1201-1250 and 2000-2100](https://github.com/photoprism/photoprism/issues/3719)
- Security: [Reduced bcrypt cost for faster login on small devices](https://github.com/photoprism/photoprism/issues/3718)
- Security: [Go has been updated to the latest stable release v1.21.1](https://github.com/golang/go/issues?q=milestone%3AGo1.21.1)
- Translations: [Updated Chinese (Simplified and Traditional)](https://translate.photoprism.app/projects/photoprism/)

#### Screenshots

#####  Places View

When you click on a cluster, a preview now appears at the bottom so you can view the pictures as you continue exploring the map. In addition, the search box has been moved to the top, a scale shows the approximate distance on the map, and our members can switch to one of the additional map styles without having to open the settings first.

![places-cluster-view-satellite](https://github.com/photoprism/photoprism/assets/301686/f013e7a7-c0fb-412a-94b0-4513de3fd040)

##### Album Sharing

The album preview images have been completely redesigned to resemble a stack of Polaroids, e.g. when you share a link via messenger or post it on social media.

![screenshot-sharing-preview](https://github.com/photoprism/photoprism/assets/301686/e7e3152c-5431-4326-bb43-99c2506fe8ab)

##### New Themes

**Chrome**

![chrome](https://github.com/photoprism/photoprism/assets/301686/96c2c99e-19f1-4f28-9d27-4b38eb2f7ac4)

**Mint**

![mint](https://github.com/photoprism/photoprism/assets/301686/9b534448-686d-4d6e-ae60-7188ab1713a5)

### 230719-73fa7bbe8 - 2023-07-19
Source: https://github.com/photoprism/photoprism/releases/tag/230719-73fa7bbe8

Our latest release includes [new features and enhancements](https://github.com/photoprism/photoprism/pulls) contributed [by our community](https://docs.photoprism.app/developer-guide/pull-requests/), a number of security improvements, as well as fixes for recently discovered issues. Thank you to everyone who submitted pull requests, helped with testing, signed up as a member, or contributed in other ways! We appreciate it very much.

#### What's new?

- Setup: [Added a batch script for simplified installation under Windows](https://dl.photoprism.app/docker/windows/install.bat)
- Search: [Added `geo:false` filter to find pictures without GPS coordinates](https://github.com/photoprism/photoprism/issues/3493)
- Photos: [JPEG files with missing EOI marker are automatically repaired](https://github.com/photoprism/photoprism/pull/2721)
- Photos: [Fixed an error when opening panoramas taken with a Samsung S21](https://github.com/photoprism/photoprism/issues/3363)
- Videos: [Added a config option to limit the resolution of transcoded videos](https://github.com/photoprism/photoprism/issues/3466)
- Videos: [Fixed container and codec checks in `photoprism convert` command](https://github.com/photoprism/photoprism/issues/3525)
- Metadata: [Dates in WhatsApp generated file names can be parsed](https://github.com/photoprism/photoprism/issues/1102)
- Metadata: [Year 0000 is mapped to 0001 when parsing dates from Exiftool](https://github.com/photoprism/photoprism/pull/2508)
- Security: [Default to a self-signed HTTPS/TLS certificate if no other certificate is available](https://github.com/photoprism/photoprism/issues/3509)
- Security: [Clipboard contents are cleared on logout and when user privileges change](https://github.com/photoprism/photoprism/issues/3512)
- Security: [Go has been updated to v1.20.6, which includes bug fixes and enhancements](https://github.com/golang/go/issues?q=milestone%3AGo1.20.6)
- Translations: [Updated Japanese](https://translate.photoprism.app/projects/photoprism/)

> We recommend that you [explicitly disable TLS](https://docs.photoprism.app/getting-started/config-options/#web-server) by adding `PHOTOPRISM_DISABLE_TLS: "true"` to your `docker-compose.yml` file when running PhotoPrism behind a reverse proxy. HTTPS could otherwise be accidentally enabled if a certificate matching the site URL is found or [`PHOTOPRISM_DEFAULT_TLS` is set to `"true"`](https://docs.photoprism.app/getting-started/config-options/#web-server).

### 230625-17242fb07 - 2023-06-25
Source: https://github.com/photoprism/photoprism/releases/tag/230625-17242fb07

This service release includes the [latest translations contributed by our community](https://translate.photoprism.app/projects/photoprism/), as well as fixes for recently discovered issues.

#### What's new?

- Albums: [Invalid entries are automatically hidden and flagged as missing](https://github.com/photoprism/photoprism/issues/3481)
- CLI: [Fixed an issue where entering a very long password could disable the login](https://github.com/photoprism/photoprism/issues/3482)
- Security: [Updated third-party dependencies in backend](https://github.com/photoprism/photoprism/commit/96e0981c3179a428ea4c5614ee3ffec417232d52) [and frontend](https://github.com/photoprism/photoprism/commit/ee6e6c66e388ddb901e212dc6736f5dbfa28c459)
- Translations: [Updated Chinese (Simplified), Italian, and Japanese](https://translate.photoprism.app/projects/photoprism/)

### 230615-90a18f6e7 - 2023-06-15
Source: https://github.com/photoprism/photoprism/releases/tag/230615-90a18f6e7

This update includes [new features and enhancements](https://github.com/photoprism/photoprism/pulls?q=is%3Apr+is%3Aclosed+label%3Amerged+sort%3Aupdated-desc) contributed [by our community](https://docs.photoprism.app/developer-guide/pull-requests/), as well as fixes for recently discovered issues. We would like to thank everyone involved!

#### What's new?

- Photos: [Related albums are displayed in the Info tab of the edit dialog](https://github.com/photoprism/photoprism/pull/3095)
- Photos: [Added a link from the Files tab to the related folder in the file browser](https://github.com/photoprism/photoprism/pull/2926)
- Moments: [Added labels to match *Holidays* as well as additional *Pets*](https://github.com/photoprism/photoprism/pull/3081)
- CLI: [Added `photoprism find` command to search the index for specific files](https://github.com/photoprism/photoprism/pull/3222)
- CLI: [Fixed the `photoprism import` command destination parameter type](https://github.com/photoprism/photoprism/issues/3473)
- PikaPods: [Fixed an issue that caused newly deployed instances to require a restart](https://www.reddit.com/r/photoprism/comments/13z9x5r/comment/jmqp8t0/)
- Security: [Updated third-party dependencies in backend](https://github.com/photoprism/photoprism/commit/b91723e90caf3012cf55a4d2b2f68dda81c9f702) [and frontend](https://github.com/photoprism/photoprism/commit/9a5af3176e937a494d69f96e99d9191e0f1b5ee2)

### 230607-9e086c7eb - 2023-06-07
Source: https://github.com/photoprism/photoprism/releases/tag/230607-9e086c7eb

With this much anticipated update, our new high-resolution vector world map becomes available to all users. It also features a special terrain mode for mountain lovers, so you can view the "Satellite", "Outdoor" and "Topography" maps in 3D!

#### What's new?

- Places: [Improved the level of detail of the freely available default world map](https://github.com/photoprism/photoprism/issues/2998#issuecomment-1575607476)
- Places: [Added terrain mode to display the satellite, outdoor and topography maps in 3D](https://github.com/photoprism/photoprism/issues/3455)
- Security: [Go has been updated to v1.20.5, which includes bug fixes and enhancements](https://github.com/golang/go/issues?q=milestone%3AGo1.20.5)
- Translations: [Updated Chinese (Simplified), Italian, and Slovak](https://translate.photoprism.app/projects/photoprism/)

#### PhotoPrism® Plus

- Config: [CSP header is updated automatically when a CDN is configured](https://github.com/photoprism/photoprism/issues/3454)

#### Screenshots

#####  New High-Resolution Vector World Map
 
![tiergarten](https://github.com/photoprism/photoprism/assets/301686/cf8164d5-c3aa-44cb-b345-83c982c95c28)

#####  3D Satellite Map View

![3d](https://github.com/photoprism/photoprism/assets/301686/a83d5ee3-fea3-44d1-bfcc-415cfca747b8)

## https://docs.photoprism.app/release-notes/

Source: https://docs.photoprism.app/release-notes/

-

        -

        -

          -

          -

      -

        Release Notes - PhotoPrism

      -

        -

        -

      -

  -
  -
  -
  -
  -
  -
  -
  -
  -
  -
  -

          Skip to content

    -

    Cloud Hosting

    -

    Raspberry Pi

    -

    NAS Devices

    -

    BSD Ports

    -

    Using a CDN

    -

    Using HTTPS

    -

    Getting Updates

    -

    Troubleshooting

    -

    Reverse Proxies

    -

    Remote Access

    -

    Advanced

    -

    Cache Optimization

    -

    NGINX Proxy Setup

    -

    Horizontal Scaling

    -

    Known Issues

    -

    FAQ

    -

    User Guide

    -

    Search

    -

    Features

    -

    Sharing

    -

    Remote Sync

    -

    Settings

    -

    AI Models

    -

    Backup Guide

    -

    Cloud Migration

    -

    Managing Users

    -

    Mobile App (PWA)

    -

    iOS and Android

    -

    Release Notes

    Release Notes

    -

    FAQ

    -

    Developer Guide

    -

    Media Library

    -

    Picture Metadata

    -

    Computer Vision

    -

    Vision Playground

    -

    Mobile Apps

    -

    Web User Interface

    -

    Web Service API

    -

    Database

    -

    Technologies

    -

    Security

    -

    FAQ

    -

    About

## Release Notes&para;

You can test upcoming features and enhancements by changing the image tag from :latest to :preview and then following our update guide to download the newest image from Docker Hub and restart your instance.

#### Development Preview&para;

Build 261225-6b5bce44b

Our preview builds give you early access to additional features and enhancements that will be part of the next stable release. Thank you to everyone who supports us as a member, contributes pull requests, or helps us test the changes! Learn more ›

What's new?

- Config: Improved startup with invalid or conflicting options to log a warning

- PostgreSQL: Certificates must name the host if verify-ca is used without a root certificate

- Security: Upgraded the PostgreSQL driver from v5.13.0 to v5.14.0 (3 GHSA fixes)

- Translations: Improved Vietnamese

#### December 23, 2026&para;

Build 261223-0b3d1d45a

This release makes PhotoPrism faster and more efficient, especially on devices with limited resources. Built-in 🤖 AI models index your pictures in less time while using less CPU, large images need less memory to process, and VA-API transcoding performance has been improved. When running in a container, the default settings now also take CPU and memory limits into account.

You can now ↕️ reverse the sort order of photos, albums, and labels, thanks to @omerdduran. Database 💾 backups are kept for a number of recent days, with older ones being compressed to save storage. This release also includes fixes for search, metadata handling, and regional languages such as Brazilian Portuguese, as well as updates to Go and our Ubuntu base image.

Before updating, please take a moment to read the upgrade notes below. A special thank you to all our members and contributors who helped make this release possible! 🌈✨

Upgrade Notes

- API requests that perform an action disabled in Settings, such as Delete, Archive, Share, or Edit, receive a 403 error. Apps that hide these actions based on the feature settings are not affected. To delete hidden pictures permanently while Archive is disabled, the batch delete request accepts an optional state field with the value hidden; without it, archived pictures are deleted as before.

- At most two uploads are processed at the same time by default. Further uploads wait for a free slot, so clients should allow a longer timeout when processing an upload and retry it if a proxy ends the request. Admins can change the limit with PHOTOPRISM_UPLOAD_WORKERS, and -1 disables it.

- PhotoPrism now keeps 7 database backups by default instead of 3. It also keeps the newest backup of each of the last 7 days with backups, and all backups of the most recent day. Backups of earlier days are compressed. Admins can change the number of backups and days with PHOTOPRISM_BACKUP_RETAIN.

What's new?

- AI: Improved indexing speed while reducing the CPU usage of AI models

- AI: Fixed vision run and vision reset skipping pictures beyond the first 100,000

- AI: Improved scheduled vision runs to skip pictures that need no updates

- AI: Improved NSFW detection to check new photos once while indexing

- UX: Fixed downloads of pictures whose files are no longer on disk

- UX: Fixed the date picker for regional languages such as Brazilian Portuguese

- Auth: Improved OpenID Connect sign-in to also read usernames from the ID token

- Auth: Added sign-in and sign-out log messages in every edition

- Faces: Fixed importing regions from Microsoft XMP on rotated photos

- Places: Fixed map labels for regional languages such as Brazilian Portuguese

- Labels: Fixed renaming a label to a name that is already in use

- Search: Sort order of photos, albums, and labels can be reversed by @omerdduran

- Search: Fixed infinite scrolling after pressing Enter on an unchanged search

- Search: Improved city and state filters to ignore letter case on PostgreSQL

- Search: Improved requests with an invalid UID filter to return an empty result

- Search: RAW files without a preview image no longer appear under Review

- Thumbs: Reduced memory usage when processing large images

- Videos: Improved VA-API transcoding performance by @jvalskis

- Videos: Added a warning when a hardware encoder cannot be started

- Videos: Added a log warning when transcoding stops due to insufficient memory

- Metadata: Fixed Google Pixel photos being detected as animated by @omerdduran

- Metadata: Fixed southern and western GPS positions from older ExifTool JSON files

- CLI: Fixed finishing an interrupted face migration with faces migrate

- CLI: Improved face clustering and migration messages

- CLI: Added a warning when a command flag follows an argument

- API: Improved search endpoints to apply the reverse parameter to every sort order

- API: Added a wide cover thumbnail type for album headers

- API: Added a state to permanently delete pictures in one request

- API: GET /api/v1/moments/time is deprecated and now requires experimental features

- Backup: Added retention by days, so the newest backup of each recent day is kept

- Backup: Added compression of older database backups and restoring compressed ones

- Backup: Database backups are skipped when free storage is below the configured threshold

- Docker: Improved default settings for containers with CPU or memory limits

- Docker: Upgraded base image to Ubuntu 26.10 (Stonking Stingray)

- Docker: Fixed startup when only PHOTOPRISM_UID is set

- Security: Upgraded Go from v1.27.3 to v1.27.5 (12 CVE fixes)

- Security: Upgraded the MySQL/MariaDB driver from v1.10.1 to v1.11.0 (2 GHSA fixes)

- Security: Upgraded golang.org/x/net from v0.62.0 to v0.65.0 (2 CVE fixes)

- Translations: Improved Central Kurdish (Sorani), which now uses the language code ckb

Missing user interface translations have been generated with the help of DeepL and Google Translate. Native speakers are welcome to help us improve them where needed.

#### October 29, 2026&para;

Build 261029-963b58c50

This release upgrades PhotoPrism's database layer and introduces experimental 🐘 PostgreSQL support, thanks to @keif888's hard work and numerous contributions.

AI assistants and other applications can now connect via 🔐 OAuth and use new 🤖 MCP tools to search and browse your library. Other improvements include a new ⬇️ Export dialog in the photo viewer for downloading images at selected resolutions and updated standard maps in Places, along with an enhanced 🌎 3D Earth view. This release also includes fixes for several metadata handling issues, as well as updates to libheif, Go, and ONNX Runtime.

Thank you to all our contributors, members, and sponsors, whose generous support has been and continues to be essential to the success of the project! 💎✨

Upgrade Notes

- MCP is enabled by default for eligible users. Admins can disable it in the account settings, or globally for all users by setting PHOTOPRISM_DISABLE_MCP to "true". To prevent external apps from connecting via OAuth Authorization Code Flow, set PHOTOPRISM_OAUTH_APPS to "none".

- Files and folders with names containing unsupported characters, such as |"?*%<>{}:~$, are no longer indexed, imported, or synced. Files that are already in your library will be skipped during indexing until you rename them.

- We recommend creating a database backup before upgrading. Due to schema migrations, the first start with an existing database may take longer than usual. These migrations may also temporarily require additional disk space.

What's new?

- AI: Added MCP search and browsing tools that respect account permissions

- AI: Added MCP lookups for commands, file formats, metadata, and thumbnail sizes

- AI: Enabled MCP for users and viewers, with an option to disable it per account

- Auth: Added OAuth support for connecting apps and remote MCP clients

- Auth: Fixed the sign-in page language picker displaying the wrong language

- Auth: New usernames must only consist of standard ASCII characters

- Viewer: Added Export dialog to choose download sizes and formats by @omerdduran

- Viewer: Fixed face selection overlays not following zoom changes while editing

- Places: Updated the default world map with the latest OpenStreetMap data

- Places: Enhanced 3D Earth view with starry sky and atmospheric effects

- Places: Fixed zooming in the location dialog when animations are off

- Index: Skipped files and folders whose names contain unsupported characters

- Labels: Added retries to recover from database deadlocks when updating labels

- Metadata: Fixed time zones for locations at sea in the Pacific

- Metadata: Fixed date adjustment when changing time zones to or from UTC

- Metadata: Fixed inconsistent focal lengths in Exif, ExifTool JSON, and XMP

- CLI: Fixed issues with photoprism dl when downloading YouTube videos

- CLI: Added a database transfer command to help with migrations by @keif888

- Database: Added experimental support for PostgreSQL by @keif888

- Database: Upgraded GORM database library from v1.9.16 to v1.31.2 by @keif888

- ONNX: Disabled ONNX Runtime telemetry before loading the library

- OpenAI: Upgraded the default model from GPT-5 mini to GPT-6 Luna

- Docker: Added Vulkan GPU drivers to the amd and intel init targets

- Security: Upgraded libheif from v1.23.5 to v1.23.7 (23 GHSA fixes)

- Security: Upgraded Go from v1.27.1 to v1.27.3 (11 CVE fixes)

- Security: Upgraded ONNX Runtime from v1.29.1 to v1.31.0

#### October 7, 2026&para;

Build 261007-65faaae5d

This release brings major improvements to PhotoPrism's built-in AI features, including more accurate image classification and NSFW detection. Image classification now takes more of the entire picture into account, improving results especially for wide photos where important visual content is not centered. If you have a supported NVIDIA graphics card, all of the built-in AI models can now run on the GPU.

Face recognition is easier to use, as new clusters are named automatically where possible, and manual corrections made during recognition are better preserved. Insta360 users gain support for X4 and X5 videos, proxy files, and brackets, along with improved stacking. The update also improves database backups and WebDAV sync.

Before updating, please take a moment to read the upgrade notes below. A special thank you to all our members and everyone who contributed! 🌈

Upgrade Notes

- Image classification and NSFW detection now use ONNX models. Existing labels are preserved. To replace labels generated by the previous model, run photoprism vision reset -m labels followed by photoprism vision run -m labels --force. Custom TensorFlow models configured in vision.yml are no longer supported and must be replaced with ONNX models.

- PHOTOPRISM_DISABLE_TENSORFLOW only disables models that run on TensorFlow, such as the legacy FaceNet face model. To stop automatic face detection, set PHOTOPRISM_FACE_RUN to "never" instead.

- PHOTOPRISM_DISABLE_CLASSIFICATION is deprecated. To disable image classification, set PHOTOPRISM_LABELS_MODEL to "none" instead.

- The default value of PHOTOPRISM_TRUSTED_PROXY now also includes the loopback addresses 127.0.0.0/8 and ::1, so a reverse proxy running on the same host is trusted without additional configuration. To keep the previous behavior, set it to 172.16.0.0/12.

What's new?

- AI: Reworked image classification with a new ONNX-based model by @omerdduran

- AI: Reworked NSFW detection with a new ONNX-based model by @omerdduran

- AI: Added support for running ONNX models on NVIDIA GPUs by @lastzero

- AI: Added support for OpenAI-compatible models containing a colon by @somaz94

- AI: Improved environment variable support for the Ollama and OpenAI engines

- AI: Improved warnings for failed Ollama and OpenAI requests only appear once

- UX: Upgraded the user interface from Vuetify v3.12 to v4.2 by @lastzero

- UX: Changes made by background workers are shown without reloading the page

- Viewer: Expanded support for Insta360 X4 and X5 videos, proxy files, and brackets

- People: Added automatic naming of new face clusters when all matches agree

- People: Improved handling of corrections while recognition is in progress

- Places: Fixed the location pin moving after dragging it in Adjust Location

- Index: Improved stacking of Insta360 files that are indexed at different times

- Index: Rescans no longer restore archived Insta360 pictures by @omerdduran

- Index: Improved preview lookups to be faster and match sidecar names in any case

- Index: Added options to set the case sensitivity of the originals and storage folders

- Index: Fixed the orientation of previews extracted from RAW files by @Gosin

- Archive: Pictures with broken previews remain in the archive

- Upload: Added a "Retry" button and automatic purging of abandoned uploads

- Download: Video downloads to skip generated stills and keep original images

- Download: Improved response when no files are available by @blackshibe

- Video: Improved hardware transcoding to apply the quality and bitrate settings

- WebP: Fixed playback of animated images with odd dimensions or transparency

- CLI: Added commands to add and remove cameras and lenses by @lastzero

- CLI: Added --yes to the rm and reset commands so they can run in a script

- CLI: Added --yes to faces reset so it can run in a script

- CLI: Fixed faces reset --all leaving empty person entries

- CLI: Fixed faces reset --detector retaining markers from the previous detector

- CLI: Fixed the reset command not removing sidecar files in subfolders

- Config: Low-memory mode disables face recognition and RAW processing

- Server: Added support for Let's Encrypt AutoTLS via TLS-ALPN-01

- WebDAV: Added an option to skip YAML sidecars when syncing files

- WebDAV: Improved syncing to ensure failed files do not delay other downloads

- WebDAV: Fixed the "Never" sync interval and "None" retry limit settings

- Backup: Improved MariaDB backup with consistent snapshots and no locking

- Backup: Improved restore to keep other rows when a single statement fails

- Security: Upgraded libheif from v1.23.4 to v1.23.5

- Translations: Upgraded vue3-gettext from v2.4 to v4.0 by @lastzero

#### September 19, 2026&para;

Build 260919-28c46a116

This release introduces new detection and embedding models for face recognition: more faces are found, including small ones in group pictures, and clustering now keeps different people apart instead of grouping them as one. Existing libraries keep their current model until you run photoprism faces migrate, which re-embeds every face and keeps the names you have already assigned.

People whose names should remain private can now be flagged as Private or Hidden to hide their names and face regions from non-privileged accounts, while their pictures remain visible.

In addition, 360° photos, videos, and fisheye DNG files from Insta360 cameras can be viewed directly, maps have moved to MapLibre GL JS v6, and the default size limit has been raised to 5 GB so that larger videos are indexed without changing the configuration.

A special thank you to all our members and everyone who contributed! 🌈✨

What's new?

- Viewer: Added support for 360° Insta360 photos, videos, and fisheye DNG by @omerdduran

- AI: Improved facial recognition with new detection and embedding models by @omerdduran

- AI: Added a Normalize option to keep compound label names whole

- AI: Upgraded ONNX Runtime from v1.26.0 to v1.29.0

- People: Improved clustering to separate people whose faces were grouped as one

- People: Added a confirmation before a typed name creates a new person

- People: Added Private and Hidden options to hide names and face regions

- People: Fixed two people being merged when reassigning a face

- People: Improved error handling when updating counts by @keif888

- People: Improved memory usage and performance when naming clusters

- People: Improved the speed of face updates in very large libraries

- Places: Upgraded MapLibre GL JS from v5 to v6 (requires WebGL 2)

- Index: Added support for Cineon, ORI, and camcorder video files

- Index: Improved support for large files by raising the default size limit to 5 GB

- Thumbs: Improved oversized preview requests to return the largest available size

- Thumbs: Improved error messages to be logged as a single readable line

- Covers: Improved album, label, and folder covers to load from the thumbs cache

- Metadata: Improved the docs to include complete XMP and DCMI tags

- Config: Added a thumb-size-face option that limits the sources rendered for face crops

- Config: Added a face-cluster-core-retry option to control the second clustering pass

- CLI: Added faces migrate to switch a library to a new face model

- CLI: Added faces reset --all to start over without detecting faces again

- CLI: Added faces status to help with configuration and troubleshooting

- CLI: Added faces subjects, faces ls, and faces markers to inspect face data

- CLI: Added a Detail column showing how well a face crop was resolved

- Helm: Added a values schema that validates the chart configuration

- Tests: Improved backend and acceptance test coverage by @keif888

- Security: Upgraded libheif from v1.23.1 to v1.23.4 (8 CVE fixes)

- Security: Upgraded Go from v1.26.5 to v1.27.1

- Translations: Improved French by @jean-louis67

- Translations: Improved Hebrew by @avma

#### July 28, 2026&para;

Build 260728-bbde8f452

With this major new release, equirectangular 360° photos and videos can now be explored interactively. To preserve detail when zooming in, the maximum thumbnail and video resolution has been increased to 16K.

A new inline document viewer makes it possible to read multi-page PDFs without downloading them first. Metadata enthusiasts benefit from enhanced XMP support, allowing GPS coordinates and face regions to be imported from both XMP sidecar files and embedded XMP metadata. In addition, camera and lens make and model information can now be edited through the CLI and API. Elsewhere, the Settings interface has been reorganized and now includes a dedicated Accessibility section, where you can, for example, prevent action menus from opening on hover. Album download and sorting options have moved to a new Collections tab.

AI-related improvements include a new service_tier option for more cost-effective API requests, along with various fixes and improvements for Ollama. A special thank you to all our members, contributors, and testers who helped make this release possible! 🌈

What's new?

- Viewer: Added support for 360° panorama photos and videos by @omerdduran

- Viewer: Added an inline viewer for reading multi-page PDF documents by @omerdduran

- AI: Added service_tier setting for OpenAI-compatible service requests

- AI: Updated Ollama default settings and default cloud model

- AI: Improved Ollama caption and label quality by disabling reasoning output

- AI: Improved retry handling for rate-limited (HTTP 429) vision requests

- AI: Improved image reference validation for computer vision requests

- AI: Fixed a concurrency issue in the local TensorFlow classifier

- UX: Added a setting to prevent action menus from opening on hover by @lastzero

- UX: Improved face-marker overlay performance and interaction by @omerdduran

- UX: Improved notification messages to appear in the current interface language

- UX: Fixed clearing the photo selection after saving batch edits

- Auth: Added a configurable OpenID Connect sign-in prompt to force re-authentication

- Auth: Added OpenID Connect RP-initiated logout to end the upstream provider session

- Auth: Fixed Cognito-issued ID token validation by sending a nonce during OIDC sign-in

- Auth: Fixed the OpenID Connect sign-in button not being translated

- Auth: Improved login, session, and OIDC error messages to appear in the current language

- People: Added import of face regions from XMP sidecar files by @omerdduran

- People: Added import of face regions from embedded XMP metadata by @omerdduran

- People: Added a type-ahead cache for faster name suggestions by @lastzero

- Places: Fixed stacking of photos at the same location when zoomed in

- Albums: Fixed download of sidecar files when the option is enabled

- Albums: Fixed single file downloads from a shared folder, moment, calendar, or region

- Albums: Fixed error when creating a share link as a non-admin user

- Folders: Fixed search results not including pictures from subdirectories

- Batch Edit: Fixed the sorting of pictures in searches after editing dates

- Settings: Added a "Collections" tab to configure download settings by @omerdduran

- Settings: Added 16K thumbnail and video size support for 360° media by @lastzero

- Settings: Reorganized interface with a new accessibility section by @omerdduran

- Index: Added a fallback to embedded JPEG previews for unsupported files

- Index: Added native JPEG XL decoding as an alternative to the external djxl tool

- Index: Fixed duplicate creation when identical files are indexed in parallel by @knowald

- Index: Improved indexing to record original file names only for imported files

- Metadata: Added extraction of GPS coordinates from XMP sidecar files by @omerdduran

- Metadata: Added Lens Make and Model updates via CLI and API by @keif888

- Metadata: Added Camera Make and Model updates via CLI and API by @lastzero

- Metadata: Improved support for metadata from XMP sidecar files by @omerdduran

- Metadata: Improved XMP handling to map dc:subject to the Subject field

- PWA: Added glass, mint, neon, and rainbow app icons and full-bleed touch variants

- PWA: Improved the app manifest with maskable icons, language, and screenshots

- PWA: Fixed using the configured app icon as the iOS Home Screen icon

- CLI: Improved role and auth-provider usage descriptions by @lastzero

- CLI: Fixed auth add command when the database runs with NO_ZERO_DATE enabled

- API: Added an X-Count header to label and service search responses by @keif888

- WebDAV: Fixed uploads reporting success even when they failed

- WebDAV: Improved uploads to skip videos and RAW files when raw and video sync is off

- WebDAV: Fixed routine sync-client folder checks being logged as errors

- Storage: Fixed a path lookup error when resolving filesystem locations

- Storage: Added automatic expiry for temporary download archives

- Database: Improved error logging to capture connection issues

- Database: Upgraded config examples from MariaDB 11.8 to 12.3 (LTS)

- Database: Fixed byte truncation to be rune-safe for all text columns

- Docker: Removed per-user skeleton files to reduce the image size by @alexisLefebvre

- Helm: Added support for external database password secrets by @kurczynski

- Security: Added a feature flag to disable app passwords by @lastzero

- Security: Added signed download tokens and improved preview token handling

- Security: Hardened WebDAV syncing, indexing, and file locking

- Security: Upgraded libheif from v1.22.2 to v1.23.1 (CVE-2026-50142)

- Security: Upgraded Go from v1.26.3 to v1.26.5 and ONNX Runtime to v1.26.0

- Translations: Improved French by @jean-louis67, and Hebrew by @avma

We recommend performing a complete rescan of your library after upgrading to benefit from the improvements. Please note that manually marking faces on 360° content is not yet supported in this release.

#### June 1, 2026&para;

Build 260601-a7d098548

This service release includes important security and reliability updates. As an additional safety measure, indexing, importing, and uploading can be disabled when free disk space falls below a configurable threshold to prevent storage volumes from filling up. A special thank you to everyone who reported bugs and helped us test the changes! 🔒🔧

What's new?

- Index: Optional free disk space threshold prevents storage from filling up

- Index: Fixed recovery of hidden stacks whose primary image was replaced

- Videos: Improved hardware transcoding setup and documentation

- Videos: Fixed VAAPI transcoding for compatibility with FFmpeg 8

- Videos: Added an option to exclude formats from FFmpeg processing

- Thumbs: PNGs are exported without an ICC profile if libpng rejects it

- Folders: Fixed recurring deletion and re-creation of folder albums

- Security: Reinforced user profile endpoint authorization checks by @geo-chen

- Security: Removed Pebble binary from Ubuntu base images (CVE-2026-39821)

- Security: Upgraded libheif from v1.21.2 to v1.22.2 (17 CVE fixes)

#### May 23, 2026&para;

Build 260523-0544f71c1

This update introduces a redesigned Info Sidebar that lets you edit metadata, albums, and labels as well as manually tag faces without leaving the full-screen viewer. On the AI side, our ONNX-based face recognition pipeline has fully replaced the legacy Pigo detector, and the vision.yml configuration now accepts mixed-case model names so all identifiers from Hugging Face, Ollama, and OpenAI-compatible catalogs can be used.

Media handling has been thoroughly modernized: video transcoding now supports Vulkan hardware acceleration via FFmpeg 8, images use a native HEIC/AVIF reader (with libheif upgraded to v1.21.2), and layered TIFF and Adobe Photoshop PSD files are now supported. Other highlights include NOT & AND operators in the label filter, a drag-and-drop file upload zone, zstd compression for faster page loads, hardened WebDAV interoperability, and a new Ubuntu 26.04 LTS base image.

As always, a big thank you to everyone who contributed and helped with testing! We hope you enjoy this release. 🌈💎✨

What's new?

- Viewer: Sidebar shows editable metadata, albums, and labels by @omerdduran

- Viewer: Captions can be hidden using the menu or a keyboard shortcut

- Faces: Viewer sidebar allows to manually tag faces on pictures by @omerdduran

- Faces: Dropped legacy Pigo detector in favor of ONNX-based detection

- UX: Added a drag-and-drop zone to the file upload dialog

- UX: Improved form input validation and numeric range caps

- Login: Enhanced login page with "Stay signed in on this device" toggle

- Login: OIDC provider initialization is retried after transient discovery failure

- Login: Fixed OIDC redirect of unauthenticated users when opening direct links

- Search: Improved label filter with support for NOT & AND operators

- Labels: Added support for homophones and homophone-aware lookups by @keif888

- Labels: Fixed duplicates when renaming a label and re-adding the previous name

- Labels: Fixed case and punctuation variants creating duplicates in the edit dialog

- Folders: Child folders with emoji paths no longer overwrite parent albums

- Videos: Added support for Vulkan hardware transcoding using FFmpeg 8

- Videos: HEVC remux output is tagged as hvc1 based on MP4 chunk scan

- Images: Added support for layered TIFF and Adobe Photoshop PSD images

- Images: Added native HEIC/AVIF reader and upgraded libheif to v1.21.2

- Images: Replaced disintegration/imaging library with native format support

- Server: Added zstd compression support for faster loading times

- Server: Added pre-compressed frontend bundles for faster loading times

- Server: Fixed nil-DB race in async count and cover update goroutines

- WebDAV: Hardened timeouts, cancellation, and Depth-1 fallback diagnostics

- WebDAV: Fixed settings dialog to allow credentials for existing services to be changed

- WebDAV: Added fallback for servers that only allow PROPFIND with a Depth of 1

- CLI: Improved vision run command updates sidecar YAML files

- CLI: Added a faces config subcommand to list face-related options

- CLI: Fixed flags placed after positional arguments being silently dropped

- MCP: Added read-only support for the Model Context Protocol (MCP)

- MCP: Added --disable-mcp flag to disable Model Context Protocol support

- Config: Removed limitation for vision model names to be lowercased

- Config: Improved worker auto-configuration based on number of CPU cores

- Config: Consolidated SQL driver names and parsing in pkg/dsn by @keif888

- Config: Default HTTP and HTTPS ports are stripped from base URLs

- Logs: Information about long-running processes is logged by @keif888

- Docker: Upgraded base image to Ubuntu 26.04 LTS (Resolute Raccoon)

- Security: Search queries now use parameterized statements for all user input

- Security: Upgraded Go from v1.26 to v1.26.3 and ONNX Runtime to v1.25.1

#### March 5, 2026&para;

Build 260305-fad9d5395

This service release focuses on security hardening, interoperability improvements, and bug fixes to create a stable platform for upcoming features. 🔧

Ollama users benefit from easier configuration with the OLLAMA_BASE_URL and OLLAMA_API_KEY environment variables, as well as improved fallback response handling for caption generation with reasoning models. To improve reliability, we addressed edge cases in indexing, Places (GPS boundary overshoots), folder albums (emoji and slug collisions), thumbnails, metadata parsing, WebDAV response headers, CLI validation, OIDC compatibility, and shared-domain hosting.

What's new?

- Ollama: Added support for configuration via OLLAMA_BASE_URL and OLLAMA_API_KEY

- Ollama: Added a "thinking" response fallback for captions by @lastzero

- Index: Fixed merged photos keeping image type after video file merges

- Places: Fixed handling of minor GPS coordinate overshoots near map boundaries

- Folders: Fixed emoji subfolders conflicting with parent folder albums

- Folders: Fixed folder album path collisions caused by truncated slugs

- Library: Hidden results now display file error reasons in Card and List views

- Thumbs: Fixed error buffer handling when interop index was missing

- Metadata: Clamped invalid Google JSON GPS coordinates to geo bounds

- WebDAV: Hardened response headers for interoperability by @lastzero

- CLI: Standardized input path validation and exit codes by @lastzero

- SQLite: Improved compatibility with Google OIDC identity provider by @keif888

- Server: Added HTTP security hardening config options by @lastzero

- Server: Improved configuration and performance of Gzip route exclusions

- Server: Resolved known issues when hosting on a shared domain

- Logs: Fixed handling of missing caption thumbnails and video remux errors

- Security: Upgraded Go to v1.26, which includes fixes and improvements

- Translations: Updated French, German, Latvian, and Romanian

#### November 30, 2025&para;

Build 251130-b3068414c

This major update introduces the long-awaited Batch Edit dialog, which allows you to edit the metadata of multiple pictures in one go. On the AI side, an upgraded face recognition pipeline delivers more and better matches. PhotoPrism now integrates directly with Ollama and OpenAI to generate captions and labels. Support for custom TensorFlow models, refined configuration, and new scheduling options offer further flexibility.

You'll also notice many performance and usability enhancements, such as the ability to change the cover image for a person, as well as updated dependencies and new translations.

As always, a big thank you to everyone who contributed and helped with testing! We hope you enjoy the new release as much as we do. 🌈💎✨

Upgrade Notes

- To benefit from the facial recognition improvements, we recommend running photoprism faces audit --fix and photoprism faces index in a terminal to resolve any inconsistencies before detecting and matching additional faces. If you want the new engine to re-detect all faces for a clean state, you can do so by executing the commands photoprism faces reset -f and then photoprism faces index (after that, all detected faces must be reassigned). A complete rescan will also detect additional faces, but takes longer since more indexing tasks are performed.

- PhotoPrism now supports multiple AI engines, so the PHOTOPRISM_DISABLE_TENSORFLOW option has been deprecated. You can still disable individual AI features using the PHOTOPRISM_DISABLE_* feature flags and/or a custom vision.yml configuration.

What's new?

- AI: Support for custom TensorFlow image classification models by @raystlin

- AI: Direct Ollama integration for generating captions and labels by @lastzero

- AI: Generate Captions & Labels using the OpenAI Responses API by @lastzero

- AI: Improved face detection and embedding pipeline with a new CNN engine

- AI: Improved model configuration and photoprism vision run command

- AI: Added scheduling options for running vision models in the background

- UX: Added a batch edit dialog to edit multiple pictures at once by @AsikNasik

- UX: Added a menu to select a cover image for people by @omerdduran

- UX: "Add to Album" dialog allows selection of multiple albums by @omerdduran

- UX: Improved people name editing and focus management by @omerdduran

- UX: Improved window scroll position restoration when navigating

- UX: Disabled autofocus on mobile devices to prevent keyboard from opening

- UX: Added a browser capability check displaying a warning if unsupported

- UX: Improved memory and event management in Viewer and Places

- Auth: 2FA can be activated, even if the recovery code cannot be copied

- Search: Added escaping for | and & in filters by @keif888

- Search: Improved Boolean value parsing in filters by @keif888

- Index: Selecting "Complete Rescan" refreshes the detected media types

- Index: Underlying errors are logged when file type detection fails

- Index: Improved error logging when PDF documents cannot be indexed

- Index: Fixed in-memory photo and file lookup tables to prevent file rescans

- Thumbs: Embedding of ICC profiles based on InteropIndex by @akdor1154

- Videos: Fixed issues with non-keyframes when extracting still images

- Intel QSV: libvpl2 will be installed when PHOTOPRISM_INIT includes "intel"

- API: Added a force flag to the DELETE /api/v1/albums/UID endpoint

- API: Corrected handling of CORS preflight requests by @techmatt101

- API: Configured service key can be used for Vision API authentication

- API: /api/v1/metrics endpoint reports file system and account usage

- Config: PHOTOPRISM_DISABLE_FRONTEND disables the web user interface

- CLI: Added --json output format flag to photoprism show commands

- CLI: Added vision reset command to regenerate captions and labels

- CLI: Improved photoprism dl command to support additional flags

- Setup: Added ollama service to compose.yaml configuration examples

- PWA: Replaced "@lcdp/offline-plugin" with "workbox-webpack-plugin"

- Docker: Upgraded to Ubuntu 25.10, incl. ExifTool v13.25 and libheif v1.20.2

- Docker: Preinstalled libmagic-mgc package for file type detection

- Docker: Improved cmd.sh script to terminate child processes by @keif888

- Security: Upgraded Go to v1.25.4, which includes fixes and improvements

- Translations: Updated Spanish and Vietnamese

#### July 7, 2025&para;

Build 250707-d28b3101e

This release adds support for using Ollama models in the Vision AI service, improves search performance, and introduces an "Adjust Location" dialog for setting photo coordinates on a map. Users can now delete albums from the toolbar and customize the language of location details. Video and metadata handling have been refined, with updates to transcoding, scanner detection, and CLI tools. A fix for SQLite index updates is also included. Batch editing features are in final development and will be available in an upcoming release. As always, a big thank you to everyone who contributed and helped with testing! ✨

What's new?

- AI: Added Ollama model and data URL support to the Vision Service by @sgflt

- UX: Added "Adjust Location" dialog to set coordinates on a map by @omerdduran

- UX: Added "Delete Album" action to the album toolbar menu by @omerdduran

- UX: Optimized thumbnail rendering performance in result views by @lastzero

- Places: Added a config option to set the language of location details

- Viewer: Fixed timezone handling in the information sidebar by @omerdduran

- Viewer: Seeking disables looping when playing a short video

- Videos: Added config options for transcoding preset, quality, and device

- Videos: Fixed playback when using QSV to transcode HEVC files

- Videos: Short videos up to 3 seconds are no longer classified as Live Photos

- Motion Photos: Fixed playback of videos embedded in Samsung HEIF files

- Metadata: Updated list of unwanted descriptions by @srett

- Metadata: Improved scanner detection based on device make and model

- Metadata: Fixed an issue that prevented changing the day to "Unknown" in February

- Labels: Updated Animal and Snow label category assignments

- Upload: Improved token used to distinguish simultaneous uploads by @raxod502

- CLI: Added photoprism dl command to import media from a URL

- CLI: Fixed an error in the backup command when a custom filename is specified

- API: Added a Content-Type header to the metrics endpoint by @brandon1024

- API: Authorized clients are allowed to create album share links

- SQLite: Fixed "'too many SQL variables'" error on index updates by @keif888

- Security: Updated Go to v1.24.4, which includes fixes and improvements

- Translations: Updated Arabic, French, German, and Japanese

#### April 26, 2025&para;

Build 250426-27ec7a128

This update adds preinstalled Linux Video Acceleration API (VAAPI) drivers and fixes the package names in the Intel QSV hardware driver installation script. 🔧

We have also fixed the .deb and .rpm installation package builds as an alternative to the plain .tar.gz packages attached to this release. Note that these are intended for experienced users and third-party integration maintainers only, as they require manual configuration and do not include tested system dependencies. Since we are unable to provide support for custom installations, we recommend using one of our Docker images to run PhotoPrism on a private server or NAS device. 📦

What's new?

- Videos: Fixed hardware driver installation for Intel QSV

- Setup: Fixed .deb and .rpm installation package builds

#### April 25, 2025&para;

Build 250425-21ddba459

This release includes a long list of enhancements and new features, many of them contributed by our community. Most notably, performance has been significantly improved in many areas, we have added a collapsible info sidebar to the fullscreen viewer, it is possible to choose a specific picture as album cover, and you can configure computer vision tasks like image classification to use an external service for scalability and customization. A big THANK YOU to everyone who submitted pull requests, improved translations, or helped with testing!

Important Changes

- To take advantage of the performance improvements in TensorFlow 2, users of our Docker images can set the PHOTOPRISM_INIT variable to "tensorflow". This will automatically detect, download, and install a version of TensorFlow optimized for your CPU.

- If you are using one of our manual installation packages, you can find libtensorflow binaries optimized for AMD64 and ARM64 CPUs on our download server. Updated libheif binaries for HEIC/HEIF image support are also available.

- A 32-bit version for Raspberry Pis with an ARMv7 CPU is no longer part of our regular releases, as TensorFlow 2 does not run on them. We have therefore created an ARMv7 architecture branch with an irregular release schedule and welcome contributions.

What's new?

- AI: Upgraded Google TensorFlow from v1.15.2 to v2.18.0 by @raystlin

- AI: Vision API allows remote use of other instances and models

- UX: Reduced frontend bundle size by 54% for faster loading by @AsikNasik

- UX: Asynchronous updates improve backend responsiveness by @tschechniker

- UX: Arrow keys can be used to navigate in the Edit dialog by @tomplast

- UX: Added additional keyboard shortcuts with usage hints in action menus

- UX: Improved focus management for more reliable keyboard event handling

- UX: Disabled animation when refreshing search results to prevent flickering

- UX: User interface language can be changed on the login page

- UX: Fixed incorrect spelling in log messages by @yarikoptic

- People: Improved performance and strategy for manual tagging by @theshadow27

- Search: Find pictures with specific or no terms in Title and Caption

- Search: Result views are reset when there are no matches or an error occurs

- Viewer: Added a collapsible sidebar for displaying metadata by @omerdduran

- Viewer: Added a new menu control in the top bar for additional actions

- Viewer: Added "Set as Album Cover" and Archive/Restore actions to the menu

- Viewer: Fixed opening pictures from randomly sorted search results

- Viewer: Optimized thumbnail size selection for high aspect ratios

- Videos: Transcoding creates fragmented MP4s optimized for streaming

- Videos: Fixed Intel Quick Sync Video (QSV) hardware transcoding by @hicasper

- Videos: Improved transcoding and indexing logs by @Akashic101

- Places: Improved styles, colors, and mountain shading of the default world map

- Upload: Added support for uploading multiple pictures as a zip archive

- Upload: File extensions and total size of Web uploads can be restricted

- Import: Hidden .keep and .gitkeep files are preserved by @zhzy0077

- WebDAV: Added Depth header to improve service discovery by @esteve

- Config: Passwords and secrets can be read from files by @petertrr

- Setup: Improved inline documentation in compose.yaml examples

- Docker: Upgraded Ubuntu 25.04 (Plucky Puffin) base image includes FFmpeg v7.1.1, Darktable v5.0.1, RawTherapee v5.11, ExifTool v13.10, and libheif v1.19.7

- Security: Go has been updated to v1.24.2, which includes fixes and improvements

- Translations: Updated Arabic, French, and German

#### March 21, 2025&para;

Build 250321-57590c48b

This release includes some major usability enhancements, PDF file format support, the latest translations contributed by our community, and fixes for recently discovered issues. With the UI update now largely complete, we know that many users will be excited to hear that after this release, our development focus will shift to batch editing, as well as improved multi-user and AI capabilities. We've been very much looking forward to this, and it's a great feeling to finally get started! 🤖

What's new?

- UX: Search toolbars and tabs remain visible while scrolling

- UX: Users can choose their Start Page and Time Zone in Settings

- UX: Disk usage can be limited and displayed in sidebar navigation

- UX: Metadata displayed in the Cards View can be configured

- UX: Improved List View layout for easier selection

- Index: Added file format support for Adobe PDF documents

- Albums: Added file name and file type settings for zip downloads

- Albums: Added default sort order settings for each album type

- Videos: Added codec search filter and Nvidia GPU detection

- Labels: Fixed searching for labels that consist only of emojis

- Upload: Fixed an issue that could cause the same album to be created multiple times

- WebDAV: File downloads are flagged as failed when retry limit is reached

- MariaDB: Added version check to determine zero-configuration SSL support

- Translations: Updated Chinese (Simplified), French, German, Turkish, and Ukrainian

- Security: Go has been updated to v1.24.1, which includes fixes and improvements

#### February 28, 2025&para;

Build 250228-43447fa38

With this update, you'll get additional usability and performance improvements, as well as a new thumbnail size for Retina 5K displays that bridges the gap between 4K and 8K. We would also like to take this opportunity to thank our community, whose support has been and continues to be essential to the success of the project! 🌈💎✨

What's new?

- UX: Added menu action button for archiving pictures from albums

- UX: Upload to WebDAV menu action only appears if sharing is enabled

- Viewer: Content preloading is less eager to reduce server load

- Viewer: Fullscreen toggle is always visible in experimental mode

- Viewer: Added a new thumbnail size suitable for Retina 5K displays

- Videos: M4V container files are assumed to be MP4 compatible

- Places: Browser scrollbar stays hidden when cluster view is open

#### February 24, 2025&para;

Build 250224-834c16bc7

This service release changes the default thumbnail size in the Photo/Video Viewer to improve loading and swiping performance, especially on mobile Retina displays. It also includes updated translations and dependencies.

What's new?

- Viewer: Changed thumbnail size calculation for improved performance

#### February 23, 2025&para;

Build 250223-b79d21907

This major new release features an updated user interface with many usability enhancements and new features, such as a hybrid photo and video viewer that replaces the dedicated video player, a redesigned edit dialog that is more responsive and easier to use, and an immersive 3D Earth view in Places. It also includes dozens of layout optimizations for right-to-left languages.

It's been a long road to get here, as we've put a lot of effort into quality and detail, and welcomed new team members along the way. So thank you for your patience while we got this ready for you, and we hope you enjoy the new look and features as much as we do! 👨‍🚀🚀✨

Breaking Changes

- It is recommended that you perform a complete rescan of your library after upgrading, as otherwise videos that do not require transcoding may be transcoded during playback due to missing metadata, resulting in high CPU and disk usage. Learn more ›

What's new?

- UX: Updated user interface with many new features and enhancements

- UX: Edit dialog has been redesigned to be more mobile and user-friendly

- UX: New hybrid photo and video viewer replaces dedicated video player

- Viewer: Higher resolution thumbnails are used when zooming into an image

- Viewer: Videos are played automatically when a slideshow is running

- Search: Cards view and mosaic view show the video duration on thumbnails

- Search: Cards view always shows the filename and camera details for videos

- Places: Added a 3D Earth view mode that can be enabled for any map

- Places: Upgraded MapLibre GL JS library from v3.6 to v5.1 by @QyuBee

- Places: Locations are no longer estimated for non-photographic pictures

- Places: Updated reverse geocoding data to include corrections from OSM

- Metadata: Labels are set based on matching keywords in title, subject and caption

- Metadata: Improved recognition of images created by digital film scanners

- Metadata: Numerals are preserved in titles generated from file and folder names

- Import: Advanced users can configure a custom destination file path pattern

- Settings: Fixed Windows resource string in WebDAV dialog when using HTTPS

- API: Description field has been renamed to Caption in /photos endpoints

- CLI: Added a users command flag to find and restore deleted user accounts

- Setup: Renamed docker-compose.yml config examples to compose.yaml

- Config: Added options to recreate Unix server socket and set permissions

- Docker: Replaced entrypoint script for graceful server shutdown and restart

- Docker: Base image has been upgraded from Ubuntu 24.04 to 24.10 (Oracular Oriole)

- Docker: NAS devices running a very old Linux kernel can use the :legacy image

- Security: Added X-Robots-Tag header and robots.txt file to control crawlers

- Security: Go has been upgraded to v1.24, which includes fixes and improvements

#### September 15, 2024&para;

Build 240915-e1280b2fb

This update includes improved HEIC file support for iOS 18 compatibility, updated dependencies and translations, UX enhancements, and fixes for recently discovered issues. Please note that a complete re-scan of your library is required to increase the GPS location accuracy of pictures, e.g. under Places. A big thank you to everyone who contributed and helped with testing! 🛰🌎

What's new?

- HEIC: Improved .heic image file support for compatibility with iOS 18

- Search: Sidecar files are no longer shown in the results when sorting by file size

- Archive: Recently archived pictures are displayed first by default

- Places: Fixed an issue where no pictures were found when clicking on clusters

- Library: Removed the archive button from the action menu under Library > Hidden

- API: Fixed an issue where update requests could fail silently in case of database errors

- API: Added interactive Swagger developer documentation with examples

- Security: Go has been updated to v1.22.7, which includes security and bug fixes

- Translations: Added Irish (Gaeilge) and updated Basque, French and German

#### July 11, 2024&para;

Build 240711-2197af848

Our latest update adds support for single sign-on via OpenID Connect (OIDC). We would like to thank everyone who contributed to this, especially Timo Volkmann, who got things rolling and did much of the necessary work! 🌈

What's new?

- Auth: Added support for single sign-on via OpenID Connect (OIDC)

- Index: Slashes and null bytes are trimmed from .ppignore patterns

- Videos: Added support for MPEG-5 Essential Video Coding (EVC)

- Videos: Added filter to transcode 10bit videos with Intel QSV

- CLI: Local passwords can be removed with photoprism passwd --rm

- Security: Go has been updated to the latest stable release v1.22.5

- Translations: Updated French and Japanese

#### May 31, 2024&para;

Build 240531-60b3a4628

With this update, you can choose to install FFmpeg 7 for faster software video transcoding. You also get the latest translations contributed by our community as well as improved backup commands and configuration defaults.

What's new?

- Videos: You can choose to install FFmpeg 7.0 for faster transcoding

- MariaDB: Backup and restore commands support socket connections

- Config: Increased auto-index delay and disabled auto-import by default

- Translations: Updated Japanese

#### May 28, 2024&para;

Build 240528-977d6c0de

This service release reduces the server load when downloading many files, expands the list of available config options, and gets you the latest translations contributed by our community.

What's new?

- Download: Zip archives are not compressed to reduce server load

- Search: Added added, updated and edited search filters for app developers

- Config: Replaced the terms whitelist and blacklist with alternatives

- Config: New feature flag PHOTOPRISM_DISABLE_BACKUPS disables all backups

- Config: New feature flag PHOTOPRISM_DISABLE_VIPS disables the use of libvips

- Config: Due to compatibility issues, libvips is disabled on 32-bit operating systems

- Setup: Improved .deb packages for installation on Ubuntu/Debian Linux

- Setup: Improved AUR packages for installation on Arch Linux (Thomas Eizinger)

- Translations: Updated French and German

#### May 23, 2024&para;

Build 240523-923ee0cf7

This update adds a scheduler so you can easily create database backups and re-index your library at regular intervals. It also includes many updated dependencies and support for ICC color profiles, which especially benefits Apple iPhone and professional users working with color spaces other than sRGB. 🎨

Important Changes

- If you keep the default settings, daily database backups will be automatically created, with up to 3 backup files being retained. This is to prevent the available storage space from filling up. We recommend setting the corresponding config options before installing the update if you want to disable scheduled backups, keep more backup files, or prefer a specific time for creating backups. The previously available --disable-backups flag has been deprecated in favor of these finer-grained options.

- In order to preserve ICC color profiles and reduce memory usage, new thumbnails will be generated with the libvips image processing library. You can run the photoprism thumbs -f command in a terminal to regenerate your existing thumbs as needed, or delete the storage/cache/thumbnails folder and then re-index your library. To continue using the native image processing library, set PHOTOPRISM_THUMB_LIBRARY to "imaging" in your compose.yaml or docker-compose.yml configuration file. If you build from source or use one of our binary installation packages, the system on which you build and/or run PhotoPrism must have libvips >= 8.10 installed.

What's new?

- Colors: Added libvips support to preserve ICC profiles in thumbnails

- Search: Clicking on a timestamp finds pictures taken on the same day

- Search: Added a sort option to order search results by picture title

- Review: Photos are automatically approved when adding them to an album

- People: Faces tagged on private or archived pictures will be ignored

- Index: *.thm thumbnail files are not used as primary image anymore

- Index: Added a config option for scheduling automatic library rescans

- Index: Improved recovery of metadata from sidecar YAML files

- Upload: Improved ETA display when using the web upload dialog

- Backups: Added config options for creating backups at regular intervals

- Moments: Background worker no longer creates backups to avoid disk activity

- Docker: Upgraded base image from Ubuntu 23.10 to Ubuntu 24.04 LTS

- Security: Go has been updated to the latest stable release v1.22.3

- Translations: Updated Chinese (traditional), Danish, French, and German

#### April 20, 2024&para;

Build 240420-ef5f14bc4

Our new stable release comes with a long list of indexing and security-related improvements. Most notably, we've added support for 2-Factor Authentication (2FA) to protect your account in case someone gains access to your password. As all security-related changes had to be thoroughly tested, this is one of the updates that were longer in the making. We appreciate your patience while we've been working on this and would like to thank everyone involved! 🔐

What's new?

- Account: Added support for 2-Factor Authentication (2FA)

- Account: Added dialog to manage App Passwords from the UI

- Places: Updated reverse geocoding data and standard map tiles

- Albums: Fixed links to albums in the settings tab of the edit dialog

- Photos: Non-JPEG files like HEIC are no longer flagged as stacks in the UI

- Videos: Improved Intel QSV hardware transcoding support and performance

- Videos: Added support for Material Exchange Format (MXF) files

- UI/UX: Improved visibility of buttons and toggles in search results

- Index: A warning is shown for files with an invalid filename extension

- Index: Nested storage folders within the originals path are ignored

- Import: Modification times are preserved when moving or copying files

- Metadata: Media files with a matching ContentIdentifier can be stacked

- Metadata: File mod time instead of birth time is used as creation time fallback

- Metadata: Improved validation for focal length, f-number, and exposure values

- Metadata: Stop words are no longer ignored when generating titles from filenames

- WebDAV: File modification date is preserved if client submits an X-OC-MTime header

- API: Added support for OAuth2 Client Credentials and Access Tokens

- API: Added Prometheus-compatible metrics and monitoring endpoint

- CDN: Improved Cross-Origin Resource Sharing (CORS) and cache headers

- MariaDB: Info log is shown when waiting for the database to become available

- MariaDB: Changed image name in Docker Compose config example for ARMv7

- Docker: Missing user accounts are automatically created by the entrypoint script

- Setup: Added ARMv7 tar.gz packages for installation without Docker

- Performance: Added index for files.file_error to reduce query time

- Security: Go has been updated to the latest stable release v1.22.2

#### November 28, 2023&para;

Build 231128-f48ff16ef

Our latest service release provides updated dependencies and fixes for recently discovered issues. In addition, official installation packages with binaries for Linux are now available as an alternative to our Docker images. Please note that only experienced users should choose this installation method, since these do not include all dependencies and need to be set up manually.

What's new?

- Search: Improved camera and lens information in the cards view details

- Search: Fixed cards view rendering when a lens has no model description

- Search: Added filter to find pictures by resolution range in Megapixels (MP)

- PWA: Fixed list of available icon sizes in the app manifest file

- JPEG: Fixed regression when handling image files with EOF error

- JPEG: Fixed indexing of image files with invalid color metadata

- JPEG/PNG: Added panic handler for unexpected thumbnail save errors

- HEIC: Libheif has been upgraded from version 1.13.0 to 1.17.1

- RAW: Darktable has been upgraded from version 4.2.1 to 4.4.2

- Videos: Improved performance when extracting still images for creating thumbnails

- Vectors: Improved SVG conversion using RSVG instead of ImageMagick

- Docker: Base image has been upgraded from Ubuntu 23.04 to 23.10 (Mantic Minotaur)

- Setup: Added tar.gz, deb and rpm packages for installation without Docker

- Security: Go has been updated to the latest stable release v1.21.4

#### October 21, 2023&para;

Build 231021-9abea5b55

This update adds search filters for finding pictures by ISO number, focal length, aperture, and altitude. It also includes a number of user interface improvements, updated translations, as well as fixes for recently discovered issues. We would like to thank everyone who submitted pull requests, helped with testing, or contributed in other ways! ✨

What's new?

- Search: Added filters for ISO number, focal length, and aperture range

- Search: Added alt:... filter to find pictures by altitude range

- Search: Cards view shows ISO number, focal length, aperture, and exposure

- Live Photos: Fixed Google HEVC motion photo playback and transcoding

- Live Photos: Improved indexing of related files with vendor-specific naming schemes

- Metadata: Updated offline map data for more accurate timezone lookups

- Metadata: Creation time is calculated with UTC offset if timezone is unknown

- Config: Creation of default certificate is skipped if HTTPS/TLS is disabled

- Translations: Updated German, Greek, and Romanian

#### October 11, 2023&para;

Build 231011-63f708417

This service release includes an updated ARMv7 build, a number of usability improvements requested by our community, and fixes for recently discovered issues. We would like to thank everyone involved!

What's new?

- PWA: Fixed automatic screen orientation in Google Chrome on Android

- Upload: Current album is preselected when using the mobile nav menu

- Videos: Creation of thumbnails can only be disabled in experimental mode

- Settings: Ability to permanently delete files is now enabled by default

- RAW/HEIC: Original media information is shown in the cards view details

- Live Photos: Embedded video files can be streamed and transcoded

- Metadata: Improved camera make and model name normalization

- Docker: An updated ARMv7 image is available on Docker Hub

- Security: Go has been updated to the latest stable release v1.21.3

#### September 23, 2023&para;

Build 230923-e59851350

Our latest release includes a redesigned Places view, with the search box moved to the top and a preview for selected clusters at the bottom. We've also added support for Samsung/Google Motion Photos, so you can view them like Apple Live Photos after re-indexing your library. Beyond those highlights, you'll get many usability improvements, new search filters, and fixes for recently discovered issues. A big thank you to everyone who contributed!

What's new?

- UX: Added a preview image to the Labels tab in the photo edit dialog

- UX: Reduced padding in mosaic view in favor of larger thumbnails

- UX: Edit dialog allows pasting latitude and longitude in a single operation

- UX: Reduced the number of info notifications in the user interface

- UX: Improved user interface styles, added new "Chrome" and "Mint" themes

- Search: Added scan:false filter to find photos that are not scans

- Search: Added favorite:false filter to find pictures not marked as favorites

- Albums: New share preview shows album contents as a stack of Polaroids

- Albums: Fixed preview image URL when sharing album links

- Albums: Current album is preselected when opening the upload dialog

- Albums: Last edited timestamp is updated when pictures are added

- People: Fixed an error when reusing the name of a previously deleted person

- Places: Added cluster view to browse pictures close to each other in an overlay

- Places: Added support sub-km distances when searching for locations

- Places: Added support for the label and category search filters

- Places: Added map style selector and a scale for comparing distances

- Archive: Added "Delete All" button to permanently delete all archived files

- Library: Added option for admins to perform index and cache cleanup from the UI

- Library: Fixed escaping of hash characters in folder names

- Live Photos: Added support for Samsung Motion Photos

- Live Photos: Added support for Google Camera Motion Photos

- Live Photos: Fixed indexing of sidecar video file properties

- Videos: Added support for AMD GPUs in install-gpu.sh script

- Videos: Removed deprecated FFmpeg -vsync vfr command flag

- Metadata: Changed order of field names from which the title is extracted

- Metadata: Added support for reading fstop favorite flag from XMP sidecar files

- Metadata: Samsung/Google Motion Photos are flagged as Live Photos

- Config: Added support for serving HTTP requests over Unix sockets

- Config: A lower cache duration can be set for video content

- SQLite: Updates are performed in batches to limit the number of variables

- Docker: Added support for user ID ranges 1201-1250 and 2000-2100

- Security: Reduced bcrypt cost for faster login on small devices

- Security: Go has been updated to the latest stable release v1.21.1

- Translations: Updated Chinese (Simplified and Traditional)

#### July 19, 2023&para;

Build 230719-73fa7bbe8

Our latest release includes new features and enhancements contributed by our community, a number of security improvements, as well as fixes for recently discovered issues. Thank you to everyone who submitted pull requests, helped with testing, signed up as a member, or contributed in other ways! We appreciate it very much.

What's new?

- Setup: Added a batch script for simplified installation under Windows

- Search: Added geo:false filter to find pictures without GPS coordinates

- Photos: JPEG files with missing EOI marker are automatically repaired

- Photos: Fixed an error when opening panoramas taken with a Samsung S21

- Videos: Added a config option to limit the resolution of transcoded videos

- Videos: Fixed container and codec checks in photoprism convert command

- Metadata: Dates in WhatsApp generated file names can be parsed

- Metadata: Year 0000 is mapped to 0001 when parsing dates from Exiftool

- Security: Default to a self-signed HTTPS/TLS certificate if no other certificate is available

- Security: Clipboard contents are cleared on logout and when user privileges change

- Security: Go has been updated to v1.20.6, which includes bug fixes and enhancements

- Translations: Updated Japanese

We recommend that you explicitly disable TLS by adding PHOTOPRISM_DISABLE_TLS: "true" to your compose.yaml or docker-compose.yml file when running PhotoPrism behind a reverse proxy. HTTPS could otherwise be accidentally enabled if a certificate matching the site URL is found or PHOTOPRISM_DEFAULT_TLS is set to "true".

#### June 25, 2023&para;

Build 230625-17242fb07

This service release includes the latest translations contributed by our community, as well as fixes for recently discovered issues.

What's new?

- Albums: Invalid entries are automatically hidden and flagged as missing

- CLI: Fixed an issue where entering a very long password could disable the login

- Security: Updated third-party dependencies in backend and frontend

- Translations: Updated Chinese (Simplified), Italian, and Japanese

#### June 15, 2023&para;

Build 230615-90a18f6e7

This update includes new features and enhancements contributed by our community,
as well as fixes for recently discovered issues. We would like to thank everyone involved!

What's new?

- Photos: Related albums are displayed in the Info tab of the edit dialog

- Photos: Added a link from the Files tab to the related folder in the file browser

- Moments: Added labels to match Holidays as well as additional Pets

- CLI: Added photoprism find command to search the index for specific files

- CLI: Fixed the photoprism import command destination parameter type

- PikaPods: Fixed an issue that caused newly deployed instances to require a restart

- Security: Updated third-party dependencies in backend and frontend

#### June 7, 2023&para;

Build 230607-9e086c7eb

With this much anticipated update, our new high-resolution vector world map becomes available to all users. It also features a special terrain mode for mountain lovers, so you can view the "Satellite", "Outdoor" and "Topography" maps in 3D!

What's new?

- Places: Improved the level of detail of the freely available default world map

- Places: Added terrain mode to display the satellite, outdoor and topography maps in 3D

- Security: Go has been updated to v1.20.5, which includes bug fixes and enhancements

- Translations: Updated Chinese (Simplified), Italian, and Slovak

PhotoPrism® Plus

- Config: CSP header is updated automatically when a CDN is configured

#### June 3, 2023&para;

Build 230603-378d4746a

This service release fixes recently discovered issues and improves compatibility with the upcoming MariaDB v11.0. If you are upgrading from MariaDB 10.x to 11.0, please make sure that you replace command: mysqld with command: (followed by the command flags) in your compose.yaml or docker-compose.yml file, otherwise the database server might fail to start. Thank you to everyone who contributed with pull requests, reported bugs, and helped us test the changes!

What's new?

- Folders: Searching for substrings now returns all matching albums

- Search: Fixed an issue where the "Unknown country" filter has been ignored

- Navigation: Fixed account feature check when clicking on the profile picture

- Config: Fixed setting the title of the search page based on the site title

- MariaDB: Improved compatibility with the upcoming release 11.0

- Security: Updated third-party dependencies in backend and frontend

- Security: Go has been updated to v1.20.4, which includes bug fixes and enhancements

- Translations: Updated Chinese (Traditional), Dutch, German, and French

PhotoPrism® Plus

- Security: Malicious client requests can be automatically detected and blocked

#### May 13, 2023&para;

Build 230513-0b780defb

As promised, this update makes hardware transcoding and many other config options available to all users. A big thank you to all of our contributors, members, and sponsors, whose generous support has been and continues to be essential to the success of the project!

What's new?

- Config: Additional options are now available to all users

#### May 6, 2023&para;

Build 230506-9de9a3540

This update resolves two recently reported issues and includes updated translations.

What's new?

- Sharing: Upload checks if files have been deleted

- CLI: Logging output is reduced in production mode

- Translations: Updated French

#### May 4, 2023&para;

Build 230504-cbf48798c

This service release makes the Nordic theme and the Hide People feature available to all users. It also changes the theme order in Settings so that the freely available themes come first.

What's new?

- Settings: Changed order in the theme dropdown so the freely available themes come first

#### May 2, 2023&para;

Build 230502-c405f6eff

With this major new release, you'll get a long list of new features and enhancements with a focus on performance, security, and file type support. In addition, our Plus Members can now register directly in the app to unlock additional features like vector graphics support and a new admin web UI for user and session management. Thank you to all contributors, members, and sponsors who made this possible!

What's new?

- UX: Improved user interface layout for right-to-left languages

- UX: Improved highlight and background colors in the cards view

- UX: Improved theme styles and search field contrast in Places

- UX: Navigation shows the total number of pictures without those under review

- UX: Enabled long-touch menu in photo viewer on iOS Safari

- PWA: Increased allowed length of app name on home screen

- PWA: Improved manifest.json for more reliable installation prompts

- Themes: Added "Carbon", "Neon", and "Nordic" based on colors from nordtheme.com

- Themes: Removed "Electra", "Moonlight", "Seaweed", and "Cyano"

- People: Ambiguous faces are skipped when matching to improve performance

- People: Entering names is faster with many faces tagged

- Search: Added id:... filter to find pictures by Exif UID, XMP Document ID or Instance ID

- Search: Increased batch size for better performance when loading results

- Search: Deleted albums are ignored when using the unsorted filter

- Search: Sepia colored pictures are excluded when using the mono filter

- Photos: Image orientation can be changed through the user interface

- RAW: Upgraded RawTherapee from v5.8 to v.5.9 to fix ProRAW support

- Videos: Improved player compatibility with browser plugins

- Videos: Improved preview image generation depending on duration

- Videos: Playback durations of less than one second can be indexed and displayed

- Videos: Added .dv to the list of known video file types

- Videos: Specific video and audio streams can be selected for transcoding

- Videos: Improved detection of HEVC support for Google Chrome

- Albums: Added extended search form with sorting options

- Albums: Fixed form field styles in the share dialog

- Albums: Double quotes in album names are replaced by Unicode characters

- Albums: Improved error handling and validation of query parameters

- Albums: "Download as zip" button is displayed on mobile screens

- Moments: Changed default sort order in the overview to "newest"

- Folders: Search is case-insensitive and uses wildcards for improved usability

- Metadata: GPS coordinates are normalized to be within a common range

- Metadata: Out-of-range altitude values are ignored to prevent indexing errors

- Metadata: Date defaults caused by software or camera bugs are ignored

- Metadata: Software name is displayed on the Files tab, if available

- Metadata: Valid year range in Exif data and filenames has been extended from 1990 to 1970

- Metadata: Scanned images are automatically recognized by device name

- Metadata: Added TakenAtLocal to YAML backups to prevent incorrectly restored times

- Metadata: Notes can be extracted from the Comment and UserComment fields

- Index: Improved performance by skipping updates when there are no changes

- Index: Improved performance when flagging hidden files

- Index: Added file format support for Adobe Photoshop PSD images

- Index: Added support for decoding JPEG XL and playing PNG animations

- Index: Corrupted JPEG images are automatically repaired if necessary

- Index: TIFF images with unsupported file format features can be converted

- Upload: Estimated time remaining is displayed in minutes and seconds

- Download: Added settings to choose which files to download by default

- Backups: Improved backup and restore commands to better handle large index dumps

- WebDAV: Enabled access to the originals and import folders in read-only mode

- WebDAV: Replaced client library to prevent incomplete uploads to other servers

- WebDAV: Download sync is prevented when read-only mode is enabled

- API: Search results can be sorted randomly to get a random set of pictures

- API: HEAD requests are now supported for frontend bootstrap paths

- CLI: Added file extension flag to the photoprism convert command

- CLI: Commands create thumbnails and convert files in deterministic order

- Config: Migrations are skipped if the same version has already been initialized

- Config: Use dynamic social preview image based on app name

- Config: Custom template path is not searched for files if not specified

- Config: Advanced settings include additional options for PNGs and vector graphics

- Config: Added advanced HTTP cache control options

- Config: Added option to stream videos over a Content Delivery Network (CDN)

- Docker: Ubuntu base image has been upgraded from v22.04 to v23.04

- Docker: MariaDB image and binaries have been upgraded from v10.9 to v10.11

- Podman: Added config examples for users of Red Hat-based Linux distributions

- Security: Improved bcrypt password support with explicit 72-character limit

- Security: Go has been updated to v1.20.3, which includes bug fixes and other improvements

- Translations: Added Afrikaans (South Africa) and Basque (Euskara)

- Translations: Updated Arabic, Bulgarian, Chinese, Czech, Dutch, Estonian, French, German, Italian, Malay, Russian, Ukrainian and many others

PhotoPrism® Plus

- Auth: Admins can manage user accounts and active sessions through the web UI

- Index: Added file format support for SVG, AI, PS and EPS vector graphics

Our new Plus License is used for both the extensions we provide to our members and the standard Docker images available on Docker Hub. This allows us to bundle the extensions with the compiled application, while the Community Edition remains freely available under the terms of the GNU Affero General Public License (AGPL).

If you don't plan to use any additional features, you can alternatively use the "ce" tag instead of "latest" to get a slightly smaller Docker image distributed under the AGPL. Note that system dependencies and other third-party components included in this image are still subject to additional terms and conditions.

View Membership FAQ › View Plus License ›

#### November 18, 2022&para;

Build 221118-e58fee0fb

This service release includes compatibility fixes for MariaDB 10.10, the latest translations, a new theme, and updated dependencies.
We recommend not using the :latest tag for the MariaDB Docker image and to upgrade manually by changing the tag once we had a chance to test a new major version.

What's new?

- UI: Added "Electra" theme

- MariaDB: Compatibility fixes for version 10.10

- Translations: Updated Czech and Estonian

#### November 17, 2022&para;

Build 221117-3268c4de8

This update includes video transcoding improvements and the latest translations contributed by our community.

What's new?

- Videos: Fixed installation of Intel Quick Sync drivers for hardware transcoding

- Videos: Added .m2ts to known file extensions

- Translations: Updated Chinese (Traditional) and Estonian

#### November 16, 2022&para;

Build 221116-122ebfb70

With this update you get the latest translations, updated dependencies, and two metadata bug fixes. Thanks to all who contributed!

What's new?

- Metadata: Bad Unicode strings are sanitized automatically

- Metadata: UTC can be overridden by local time with unknown zone

- MariaDB: Unsupported versions are allowed in "unsafe" mode

- Translations: Added Estonian

- Translations: Updated Polish, Italian, Korean, Romanian, and Chinese (Traditional)

#### November 5, 2022&para;

Build 221105-7a295cab4

This service release provides UX improvements for the photo editing dialog and includes the latest translations contributed by our community. Note that our guides now use the new docker compose command by default. If your server does not yet support it, you can still use docker-compose to start and stop your instance.

What's new?

- UX: Improved layout of form fields in photo edit dialog

- Account: Disabled "gender" dropdown when busy or in demo mode

- Docker: Changed "docker-compose" command to "docker compose"

- Translations: Updated Estonian, Hungarian, and Russian

#### November 4, 2022&para;

Build 221104-20d180b21

A small update featuring improved NVIDIA GPU support, the latest translations contributed by our community, and updated dependencies.

What's new?

- NVIDIA: Added a ready-to-use docker-compose.yml config example

- NVIDIA: Updated FFmpeg parameters for hardware video transcoding

- NVIDIA: Updated install-gpu.sh script and related documentation

- Translations: Updated Chinese

#### November 3, 2022&para;

Build 221103-211eb36ea

With this update you'll get the latest translations contributed by our community, updated dependencies as well as a few minor bug fixes and improvements.

What's new?

- Index: Paths starting with _. and __ like __MACOSX are ignored

- Config: Updated new trusted proxy header options and command help

- MariaDB: Improved server version check on startup

- Security: Go has been updated to v1.19.3, which includes security fixes

- Translations: Updated Chinese, French, Norwegian Bokmål, and Romanian

#### November 2, 2022&para;

Build 221102-905925b4d

Due to the many new features, enhancements and bug fixes, this is one of those updates that took longer to release.
Before upgrading, please read the full release notes and note that this release does not yet include support for user roles other than Admin, as we need to specify, create and test each new role before we can release it. Once this is done, we will also provide additional user management documentation.

We've generated missing translations with the help of DeepL and Google Translate. Native speakers are
invited to help us improve those if needed.
A special thank you to everyone who contributed!

Breaking Changes

- In order to improve security and compatibility, the default Docker image is now based on Ubuntu 22.04 LTS (Jammy Jellyfish) instead of Debian 12 (Bookworm). The entrypoint script has been updated to preserve group permissions required for hardware transcoding.

- Session and user management have been re-implemented. If you are upgrading from a preview build, you will need to run the photoprism users reset --yes command in a terminal after the upgrade to recreate the new database tables so that they are compatible with the stable version. This will not affect your pictures or albums.

- Upgrading from the last stable version should work without any problems. However, if you have already created additional accounts with the previously offered unofficial multi-user support, you will notice that only the main admin account is migrated automatically. Run photoprism users legacy in a terminal to display the legacy accounts so you can migrate them manually if needed.

- Sharing link visitors can now see the picture locations in the regular album view and optionally on a map after clicking the link. Based on user feedback, we may add settings to hide the locations for enhanced privacy.

- We recommend performing a full rescan after the upgrade to take advantage of new search filters and sort options.

- Indexing is also necessary to find and view HEIC, DNG, and AVIF images that were previously unsupported or had errors. In some cases with incorrectly converted images, it may be necessary to recreate the JPEG sidecar files by running the photoprism convert -f command in a terminal before starting the rescan. To regenerate your thumbnails, run photoprism thumbs -f.

What's new?

- Auth: Session and user management have been re-implemented

- Auth: API has been improved to prevent unnecessary re-logins

- Auth: User interface routes have been prefixed with /library

- UX: Scroll position is restored again when navigating back

- UX: Loading screen and mobile toolbar menu have been redesigned

- UX: Improved user interface styles for RTL languages

- Search: Added city:... and state:... to filter by location details

- Search: Results can now also be sorted by "File Size" and "Video Duration"

- Albums: Added breadcrumbs to navigate back on large screens

- Albums: Deselected labels are ignored when adding photos by label

- HEIC: Added support for Sony's .HIF file extension

- HEIC: Updated heif-convert tool to fix conversion problems

- AVIF: Added support for the AV1 Image File Format

- RAW: Updated Darktable from v3.8.1 to v4.0.1 (AMD64 only)

- ProRAW: JPEGs embedded in .DNG files can be searched and viewed

- Videos: Added VAAPI hardware AVC encoder support

- Index: Delayed RAW file format check to improve indexing performance

- Import: Selection of a source folder with dots in its name is now possible

- Import: Related original names are indexed in addition to the main filename

- Settings: Services cannot be managed in public mode to increase security

- Backups: Worker no longer recreates all album YAML files on every run

- Metadata: Added more place names with known countries

- Metadata: Default to UTC when reading time from XMP file

- Config: Increased default resolution limit from 100 to 150 MP

- Config: imprint info text option has been renamed to legal-info

- SQLite: Added busy timeout preset to reduce locking errors when indexing

- MariaDB: Startup fails with an error message if an unsupported version is used

- Docker: Default image is based on Ubuntu 22.04 LTS (Jammy Jellyfish)

- Docker: Switched from gosu to setpriv in entrypoint.sh script

- Security: New files are created without execution permission

- Security: Go has been updated to v1.19.2, which includes security fixes

- Translations: Added Persian

- Translations: Updated Chinese, Dutch, Finnish, French, German, Spanish, and many more

#### September 1, 2022&para;

Build 220901-f493607b0

With this update you get all the latest translations contributed by our community, mobile navigation enhancements, updated dependencies and, as usual, fixes for recently discovered issues. Thanks to everyone involved!

What's new?

- UX: Mobile toolbar menu has been redesigned and expanded

- UX: Improved search result and Gemstone theme styles

- Search: Known file extensions are stripped from name:... filter string

- Library: Indexing will be aborted if the originals folder is empty

- Videos: Local time is extracted from DateTimeOriginal if possible

- Albums: All pictures are shown if "Private" has been disabled in Settings

- Thumbs: photoprism thumbs command regenerates thumbnails of sidecar files

- Docker: Permissions of original media files are no longer updated on startup

- Build: Go has been updated to v1.19, which includes fixes and enhancements

- Build: NodeJS has been updated from v16 to v18

- Translations: Added Catalan, Finnish, Ukrainian, and Slovene

#### July 30, 2022&para;

Build 220730-0e1222c83

Fixes the activation of public mode with PHOTOPRISM_AUTH_MODE instead of PHOTOPRISM_PUBLIC.

What's new?

- Auth: Activate public mode via PHOTOPRISM_AUTH_MODE="public"

#### July 28, 2022&para;

Build 220728-729ddd920

Includes indexing, metadata, and authentication enhancements, as well as updated translations.

What's new?

- Library: Added support for indexing and importing symbolically linked files

- Thumbs: Creating redundant JPEG files is skipped to save disk space

- Zip: Improved file system rights detection and temporary file handling

- Metadata: Creation time is extracted from DateTimeCreated, if available

- Metadata: Unknown values are ignored when parsing timestamps

- Purge: Fixed SQL error when the photo ID of a file is missing

- Cleanup: Improved logging when deleting related sidecar files

- Config: Added PHOTOPRISM_AUTH_MODE option to select authentication mode

- Config: Improved inline docs in docker-compose.yml examples

- Build: Updated Go to v1.18.4, which includes a number of security and compiler fixes

- Translations: Added Greek

Breaking Changes

- Config: PHOTOPRISM_AUTH has been removed in favor of PHOTOPRISM_AUTH_MODE

- Config: PHOTOPRISM_PUBLIC has been deprecated in favor of PHOTOPRISM_AUTH_MODE

#### June 29, 2022&para;

Build 220629-5d7448d2

With this update, you'll enjoy a much faster and smoother scrolling experience as well as direct streaming of OGV, VP8, VP9, AV1, WebM and HEVC videos if they do not exceed the configured bitrate limit. Special thanks to Heiko Mathes and Andre Carrera for their contributions!

- UX: Much faster and smoother scrolling experience in albums and search results

- Videos: Direct streaming of OGV, VP8, VP9, AV1, WebM, and HEVC where supported

- Videos: Fixed incorrect frame rate when using NVIDIA hardware transcoding

- Sharing: Fixed the spacing of the top navigation toolbar on small screens

- RAW: Display actual dimensions as Exif metadata can be wrong, e.g. for .NEF files

- WebDAV: Endpoints have been disabled in public mode as they cannot be used

- API: Maximum number of search results has been increased to 100,000 files

- CLI: Config command also lists disable-webdav and http-compression

- Documentation: Added notes about manual session invalidation and other known issues

- Translations: Updated Arabic, Dutch, Polish, Japanese, Chinese, French, German, and Italian

#### June 17, 2022&para;

Build 220617-0402b8d3

This update features updated translations as well as fixes for recently discovered issues.

- Albums: A deleted album is restored when trying to add a new album with the same name

- WebDAV: Added support for auto indexing/importing in a sub-directory on a shared domain

- Translations: Updated Arabic, Czech, Korean, and Norwegian Bokmål

#### June 14, 2022&para;

Build 220614-dea9ff68

A small but important update that includes translations to Arabic, a migration fix for MariaDB, and many updated dependencies.

- Security: Updated Go to v1.18.3, which includes TLS and validation fixes

- MariaDB: Removed migration that could corrupt photo descriptions in the index

- Translations: Added Arabic, updated Danish and Polish

#### May 28, 2022&para;

Build 220528-efb5d710

This update includes translations that were recently contributed via translate.photoprism.app. Missing translations were added by us using DeepL and Google Translate. Native speakers are invited to help improve those if needed. Thank you very much!

- UX: Mobile toolbar menu has been redesigned and made accessible in public mode

- Themes: Gemstone and Raspberry have been updated

#### May 27, 2022&para;

Build 220527-005770ca

This update improves navigation fonts and mobile submenu colors for light themes. We are also working to establish PhotoPrism+ as the name for our community membership and associated benefits. For this, membership information in the app, on our website, on GitHub Sponsors and Patreon is gradually being updated.

- UX: Fixed light theme colors of mobile navigation submenu

- UX: Splash screen has been updated and no longer depends on admin theme

#### May 24, 2022&para;

Build 220524-c76de0df

This service release fixes potential issues with our new Debian 12-based Docker image that shipped with the last update. These may have prevented users from deploying it without making changes to their environment. In our ongoing effort to improve usability and performance, we have also implemented a number of UX/UI optimizations, such as using the default operating system font instead of Google's Roboto.

- UX: Added submenu to mobile navigation toolbar

- UX: Updated splash screen information and animation

- UX: Numerous translations have been added and updated

- UX: Improved UI styles for right-to-left languages

- Auth: Short initial passwords are permitted again to avoid login problems

- Logs: Repeated log messages are omitted to prevent feedback loops

- Logs: Trace and debug messages are no longer displayed in the UI to avoid information leaks and reduce websocket communication overhead

- Search: mono:true filter now omits files with unknown chroma

- Docker: Removed incorrect permission check for storage folder on startup

- Docker: Supported User and Group ID ranges have been documented

Thank you to everyone who helped with testing, signed up as a member, or contributed in other ways! We appreciate it very much.

#### May 17, 2022&para;

Build 220517-b9c68f8f

This update features search UX enhancements, a new Docker base image based on Debian 12 "Bookworm",
as well as fixes for recently discovered issues. Front- and backend translations in numerous
languages have been added and updated. Thanks to all involved!

- File Formats: Added native support for WebP images and animated GIFs

- UX: RAW files are skipped by default when downloading photos and ZIP archives

- Auth: Passwords must have at least 8 characters to mitigate brute-force attacks

- Search: User interface and database performance optimizations

- Search: Fixed occasional lag when entering queries in the search toolbar

- Search: Improved album:... filter supports numeric names, albums:.. also AND/OR

- Search: Improved camera:... and lens:... filters accept names in addition to IDs

- Search: Added square:yes and landscape:yes filters

- Albums: "Add to album" dialog preloads more names for auto-completion

- Albums: Album names are shortened if necessary to avoid errors when saving

- Albums: Fixed accidental creation of duplicates by pressing Enter multiple times

- People: Improved logging and fixed potential issues with matching unrecognized faces

- Places: Number of pictures rendered on the map has been limited to 500,000

- Library: Added button to clear log history under Library > Errors

- Library: RAW previews and the number of actual files are shown under Originals

- Library: Disabled hidden files warning while indexing as it can be misleading

- Index: Fixed errors when re-indexing libraries with archived photos

- Index: RAW and video conversion commands run in a virtual home directory

- Thumbnails: Reduced default JPEG quality from 92 to 85 to optimize storage and loading

- Metadata: Manual local time changes are always preserved when reindexing

- Metadata: Fixed Exif orientation flag when converting HEIF/HEIC images to JPEG

- Metadata: Fault-tolerant parsing of timestamps from Exif and JSON sidecar files

- Metadata: Improved parsing of two-digit years in original file paths

- Metadata: Exif IFD1 tags with existing IFD0 values are ignored to improve standard compliance

- Metadata: Brute-force search is skipped by default if no Exif headers were found in JPEG, PNG, TIFF, and HEIF files

- Metadata: SubSecDateTimeOriginal and SubSecCreateDate timestamps are preferred

- WebDAV: Up- and download sync can no longer be enabled at the same time to prevent unexpected behavior

- WebDAV: Added timeout/retry settings and improved handling of sync errors

- WebDAV: Fixed sharing videos and uploading automatically created albums

- CLI: Renamed --config-file to --defaults-yaml and improved command help

- CLI: Added short names for common config flags, e.g. -i for --wakeup-interval

- CLI: Run photoprism show tags to display metadata tags and supported standards

- CLI: Run photoprism show formats to display supported media and sidecar file formats

- CLI: Run photoprism show filters to display a search filter overview with examples

- Config: Improved FFmpeg parameters for Intel QSV hardware transcoding

- Config: Added NVIDIA hardware video transcoding support for members

- Config: Added --disable-raw flag to disable indexing and conversion of RAW files

- Config: Added --resolution-limit option to skip high-resolution images when indexing

- Docker: New Debian 12 "Bookworm" base image with FFmpeg 4.4.1 and Darktable 3.8.1

- Docker: Added default users and groups for enhanced video transcoding compatibility

- Translations: Added Swedish, Romanian, Turkish, Lithuanian, Bulgarian, Malay, and Croatian

#### March 2, 2022&para;

Build 220302-0059f429

The Docker images for this release are based on Debian 11
"Bullseye" and include many updated dependencies such as Darktable 3.8.
Behind the scenes, the build process has also been improved so that it will be easier to provide standalone packages in the future.

- Auth: New login screen with more space for buttons, links, and legal information

- Metadata: Redesigned file details tab in the edit dialog

- Metadata: Support for Zulu formatted timestamps in Exiftool JSON and XMP

- Sharing: Fixed upload of complete albums via WebDAV

- Sharing: Manual WebDAV upload of video and RAW files

- iOS: Fixed multi-select via long touch in Safari PWA mode

- API: Added cache control header for faster thumbnail loading

- Config: Simplified configuration of Unix domain socket database connections

- Config: Added --imprint and --imprint-url to display legal information in the footer

- Docker: Automatic installation of compatible CPU and GPU drivers

- Translations: Updated all front- and backend locales

You can now join us on translate.photoprism.app to help translate the UI!

#### January 21, 2022&para;

Build 220121-2b4c8e1f

We've generated missing translations with the help of DeepL and Google Translate. Native speakers are
invited to help us improve those if needed. Learn how to contribute.

- Minimum memory requirements have been reduced to 3 GB

- Photos: Fixed buttons in full screen view

- People: Fixed typo that prevented face matching optimization

- Moments: Improved update performance on MariaDB

- Translations: Pre-translated missing UI messages

#### January 18, 2022&para;

Build 220118-76c94a1f

- Auth: Logout redirects to base URI instead of site root

- Videos: Excluded streaming from gzip compression

- Videos: Fixed Content-Type header and streaming in Safari

- Folders: Fixed search query string substitutions and sanitation

- UI: Updated information and links in Settings > About

- UI: Improved bootstrap template rendering performance

#### January 7, 2022&para;

Build 220107-f5b7ef83

Based on our zero bug policy, this update focuses on bug fixes, security, and UX enhancements for search
filters, metadata, and the indexer. In addition, one of the merged pull requests may improve face recognition
performance on smaller devices and with large libraries.

- People: Improved update performance on MariaDB

- People: Improved contrast of person selection menu

- Albums: Private pictures are excluded from download as zip

- Search: Improved query parser for additional security

- Search: Added uid:... search filter to find photos by uid

- Search: keywords:... filter does not exclude stopwords anymore

- Index: Original filenames can be extracted from Exiftool JSON

- Index: More accurate and resilient handling of related files and photo stacks

- Live Photos: HEIF is used to create primary JPEG instead of a MOV still image

- Metadata: Reduced log level for missing Exif data from warn to info

- Metadata: Increased size of projection and color profile fields to 40 characters

- Backups: Improved help for config options and CLI commands

- Help: Fixed reverse proxy documentation links

- Config: Added Apple Video Toolbox hardware transcoding support for macOS

- Config: Added /opt/photoprism to search path for asset and storage folders

#### December 15, 2021&para;

Build 211215-93b26f19

PhotoPrism is not directly affected by the Apache Log4j vulnerability.
Logs may still contain messages that can cause harm if consumed by an unpatched Java application.
As a precaution, this release includes additional rules and filters to validate user input.

- Sharing: Fixed album link redirect on shared domains

- Import: More helpful warning when another import is already running

- Docker: ARMv7 image for 32-bit processors and operating systems

#### December 10, 2021&para;

Build 211210-2cb90e7e

Starting with this release, the regular multi-arch Docker image is 64-bit only.
A 32-bit version of our stable release for older devices
is offered separately. This frees up development and infrastructure resources with minimal impact.

- Security: Updated Go to v1.17.5, which includes HTTP/2 and networking fixes

- People: Concurrent updates are no longer possible to prevent inconsistencies

- Places: Additional logs to detect invalid GPS coordinates in metadata

- SQLite: Reduced routine maintenance log levels and fixed migration warnings

- Thumbnails: Apple Display P3 profile support for more accurate colors

- Translations: Updated French

#### December 3, 2021&para;

Build 211203-fdb6b5e1

Since the funding goal required to make all features and maps generally
available has not been reached, early-access features have been renamed to sponsor features in this update.
Offline and high-resolution street maps remain free for everyone, while hybrid, topographic, and outdoor maps are
now a member feature. We believe this is fair. A big thank you to all our sponsors
and contributors!

- CLI: Improved parameter and command descriptions

- CLI: Reset command optionally also deletes files in the cache folder

- Config: Improved docker-compose.yml examples

#### November 30, 2021&para;

Build 211130-13cfcf6d

- Videos: Live photos page has been added to the sub-navigation

- Albums: Manually created albums are sorted by name, with favorites first

- Places: Improved location details in border regions and near Paris

- PWA: Updated app icons, style is now also applied to the user interface

For our sponsors and contributors:

- UI: New Abyss and Gemstone dark themes 💎

#### November 28, 2021&para;

Build 211128-7e8974fd

Official support for MySQL 8 is discontinued with this update as Oracle seems to have stopped shipping new features and enhancements.
As a result, the testing effort required before each release is no longer feasible. We recommend upgrading
to MariaDB 10.6 or later.
PostgreSQL support is planned for 2022 without a specific release date yet.

- CLI: photoprism migrations run --failed will re-run previously failed migrations

#### November 27, 2021&para;

Build 211127-86c43159

When possible, location estimates now include a latitude and longitude. Photos load faster when you open
them in Places, and the viewer sorts them by distance. Time zone handling has been completely reworked,
in particular for UTC. The Docker base image has been updated to Ubuntu 21.10, which ships with
Darktable 3.6 among other updated dependencies.

- UX: Redesigned splash screen based on theme colors

- Places: Viewer loads faster and sorts photos by distance instead of date

- Places: Less frequent estimates to reduce background activity

- Places: Normalized names of states, oceans, and lakes

- Places: Updated location data from OpenStreetMap

- Places: State albums are grouped by country name

- Folders: Path names are searched in addition to titles

- People: Improved face detection performance

- People: Fixed naming faces in non-primary files

- People: Optimized matching of children's faces

- RAW: Updated Darktable to 3.6.0

- Metadata: Improved estimates and UTC time zone handling

- Metadata: Altitude is indexed even if coordinates are missing

- Auth: Usernames are not case-sensitive anymore

- CLI: Added --force flag to photoprism optimize command

- CLI: Improved parameter and command descriptions

- Config: Improved docker-compose.yml examples

- Translations: Added Bahasa Indonesia and Hungarian

- Translations: Updated Polish and Italian

For our sponsors and contributors:

- CLI: Run photoprism places update to retrieve updated location details

- Config: Set PHOTOPRISM_APP_ICON to choose an alternative PWA icon

#### October 18, 2021&para;

Build 211018-e200f322

- UI: Updated Lavender theme

- Places: Fixed maps initialization after reload in non-public mode

- Search: Added live and raw:true filters as alternative to type:…

- Search: Added faces:new alias for face:new

- Config: Maximum background worker interval has been increased to 7 days

- Security: Added Content-Security-Policy header to prevent framing attacks

- Translations: Updated Russian and Slovak

For our sponsors and contributors:

- UI: New Vanta dark theme ✨

#### October 10, 2021&para;

Build 211010-83b4f783

- Translations: Fixed German frontend typo

- Translations: Updated all backend locales

We've generated missing translations with the help of DeepL and Google Translate. Native speakers are
invited to help us improve those if needed. Learn how to contribute.

#### October 9, 2021&para;

Build 211009-d6cc8df5`

- UX: Improved wording of search result notifications

- UX: Fixed sidebar navigation on small screens

- Users: Show name and email in sidebar navigation

- Folders: Directory names listed in .ppignore are ignored

- Config: Allows bypassing low memory suggestion

- Docs: Updated about page

- Translations: Updated all frontend locales

#### October 7, 2021&para;

Build 211007-8f55d6f8

- People: Improved stability and performance of new faces overview page

- Index: Duplicate error logs caused by broken JPEG files have been removed

- UX: Enhanced visibility of file errors in the edit dialog files tab

- CLI: Revised descriptions of commands and configuration flags

For our sponsors and contributors:

- People: Recognized faces can be hidden on the overview page

#### October 2, 2021&para;

Build 211002-bf015326

- People: Enhanced UI / UX for renaming and merging faces

- People: Improved face detection accuracy

- Labels: Improved photo count accuracy

- Covers: Thumbnails load and update faster

- Search: Finds titles when query is too short for full-text index

- Search: name:… filter ignores path and extension

- Videos: Optional Intel GPU hardware transcoding support

- Index: Automatic cleanup of orphaned file entries

- Logs: Updated log messages for improved readability

- Translations: Updated German and French

- Docker: Simplified installation of TensorFlow with AVX / AVX2 support

- Docker: Entrypoint script uses prefixed environment variables, UID and GID are deprecated

#### September 25, 2021&para;

Build 210925-96168e4b

- Recognizes faces so that specific people can be found

- UX: Improved UI design, navigation, and wording

- Search: Omit full-text index if query is too short

- Search: Added keywords:…, subjects:…, and albums:… filters

- Places: Internationalized maps incl RTL support

- Labels: Added photo counts to overview page

- Albums: Fixed share expiration date in form label

- Calendar: Empty month albums are hidden

- Viewer: Photos will be updated when search filters change

- Index: Ignore Synology @eaDir folders

- Import: Ignore dot files listed in .ppignore

- Upload: Added more detailed error logs

- Videos: Skip related images when downloading

- Videos: Added .mp as known MP4 file extension

- Videos: Default to UTC as metadata time zone

- Exiftool: Enabled large file support

- Metadata: Improved Exif parser with cycle detection

- Metadata: Support for long projection type names like transverse-cylindrical

- Config: Added RAW file extension blacklists for Darktable and RawTherapee

- Config: Added disable options for image classification and facial recognition

- Config: Added support for non-root site URLs

- Config: Added content delivery network URL option

- MariaDB: Set explicit table engine, charset, and collation

- MariaDB: Added log message for old versions with broken table name resolution

- Docker: Added HOME env for Darktable & RawTherapee

- Docker: Single multi-arch image for AMD64, ARM64, and ARMv7

#### May 23, 2021&para;

Build 210523-b1856b9d

- RAW: Added RawTherapee flag to use existing sidecar files

- Import: Never remove ignored folders such as for Syncthing

#### May 20, 2021&para;

Build 210520-4b32bac7

- Docker: Fixed home directory permissions in new base image

- HEIF: Test if JPEG was already rotated based on video metadata

#### May 19, 2021&para;

Build 210519-24b5c7e6

- Metadata: Updated Exiftool to fix security issue

#### May 18, 2021&para;

Build 210518-80981c25

- Safari: Fixed PWA file download on iOS

- Docker: Added config example for scheduled background tasks

- Docker: Updated base image includes Darktable 3.4.1, RawTherapee 5.8, and FFmpeg 4.3.2

- TensorFlow: Improved error handling

- Translations: Updated French

#### May 5, 2021&para;

Build 210505-d3e53a89

- UI: Improved RTL (right-to-left language) alignment

- RAW: Added config options to disable specific converters

- Metadata: Preserve stopwords in existing keywords

- Metadata: Allow single quotes in keywords

- WebDAV: Keep favorite flag when uploading via PhotoSync

- Translations: Updated Dutch
  and German

#### April 26, 2021&para;

Build 210426-da6e948f

- UI: Added Yellowstone theme for members, unlocked Grayscale theme for everyone

- Metadata: Support for XMP sidecar CreateDate and Keywords

- Metadata: Merge keywords from different sources

- Translations: Updated Hebrew

#### April 22, 2021&para;

Build 210422-97e75b04

- UX: Improved touch event accuracy

- UX: Optimized rendering on small screens

- UX: Fixed autocomplete in "add to album" dialog

- HEIF: Prevent redundant sidecar JPEG files

- Backup: Added command flags and usage docs

- Translations: Added Danish
  and Kurdish

#### February 22, 2021&para;

Build 210222-ac5a9d5e

- UX: Autofocus for input fields and confirm on enter

- Restore: Find YAML album backups in originals folder

- Metadata: Improved location labels and moments

- Thumbnails: Fixed auto-rotation for HEIF, TIFF, and PNG images

- Translations: Added Norwegian (Bokmål)

#### February 17, 2021&para;

Build 210217-49039368

- Videos: Optimized transcoding parameters

- Videos: Use AAC audio for MP4 transcoding

- Metadata: Default to landscape orientation if data is invalid

- Translations: Updated Brazilian Portuguese

#### February 16, 2021&para;

Build 210216-4939e36a

- UX: Automatically hide scrollbar in photo viewer and Places

- Delete: Permanently remove all related sidecar files

- Videos: Added transcoding config options

- Videos: Added batch transcoding via convert command

- Metadata: Remove estimate when setting a new country

- Metadata: Workaround for Exif strings containing newlines

#### February 11, 2021&para;

Build 210211-b9595dd4

- Videos: Native player featuring performance and UX enhancements

- Index: Improved detection of missing photos, files, and folders

#### February 8, 2021&para;

Build 210208-9e10ba69

- Upload: Adds duplicates to selected albums as well

- Library: Show folder covers in Originals

- Metadata: Automatically remove orphan countries, cameras, and lenses

- Metadata: Improved Exif parser

- Backup: Restore archive flag from YAML files

- Docker: Improved entrypoint script

#### January 28, 2021&para;

Build 210128-a82061e0

- UX: Improved theme colors and icons

- UX: Download all related media files using their current name by default

- UX: Redirect already authenticated users from /login to /browse

- Mobile: Prevent like on touch swipe

- Translations: Updated German and French

- Config: Reduced auto index & import safety delay defaults

- Metadata: Improved photo titles, removed small words from title endings

- Metadata: Improved date extraction from current and original file names

- Metadata: Fallback to earliest file mod time in case there is no other date

- Import: Index keywords from non-primary filenames as well

- WebDAV: Improved service discovery

- Purge: Hide missing files in edit dialog and set new primary if needed

- Archive: Physically delete files after confirmation

- Moments: Added delete button to context menu

- Settings: Added Estimates and Delete feature flags

- CLI: Added cleanup command to remove orphaned index entries and thumbnails

#### January 21, 2021&para;

Build 210121-07e559df

- UX: Improved video playback and icons

- UX: Restructured main navigation

- Mobile: Show search field in albums

#### January 20, 2021&para;

Build 210120-e7cd5e9a

- API: Apply limit, offset and sort order when searching for IDs

- ARM64: Reverted database image back to arm64v8/mariadb in config example

#### January 19, 2021&para;

Build 210119-a5399f06

- UX: Optimized user interface for iOS and tablets

- UX: Improved theme colors

- UX: Scroll position is restored when navigating back

- Translations: Added Czech

- Metadata: Estimate timezone
  and allow overwriting estimated locations

- Settings: Fixed disabling logs

For our sponsors and contributors:

- UX: Added two dark themes

#### January 11, 2021&para;

Build 210111-cc05c430

- UX: Disabled preloading in live photo player to reduce memory footprint

- UX: Updated main navigation, find all media types via /browse

- UX: Removed lag when selecting pictures

- UX: Tweaked tile size breakpoints in Albums, Labels, and Search

- UX: Added tooltips to navigation expand and minimize buttons

- UX: Preload additional search results

- UX: Removed image loading spinners for faster rendering

- Thumbnails: Added cache control headers for improved performance

- Album Covers: Cache will be flushed after updating private flags

- Search: Improved performance of photos query

- PWA: Added service worker so that app can be installed more easily

- PWA: Enabled auto-rotate
  so that photos may be viewed in landscape mode

- Frontend: Removed unused dependencies and
  reduced build size

- Translations: Updated Russian,
  French,
  Simplified Chinese, and
  German

- Index: Automatically create JPEGs for related media files as well

- Import: Improved error handling when the file system becomes unavailable

- Config: Updated docker-compose.yml examples

- Config: Added optional gzip compression for built-in web server

- Config: Limit number of indexing workers to half the number of physical cores by default to
  avoid high load on hyper-threading capable CPUs

#### January 4, 2021&para;

Build 210104-7f9e806a

- Config: Added auto index & import defaults to Dockerfiles

- Import: Extract metadata with ExifTool before moving

- Import: Automatically create folder albums

- Help: Updated WebSocket page

- UX: Added UI.Zoom setting to re-enable page zoom

- UI: Updated default theme

- Translations: Added Hebrew & Japanese, updated Brazilian Portuguese

- Albums & Cards View: Reduced tile size on large screens

- WebDAV: Less verbose logging

#### January 2, 2021&para;

Build 210102-af71e5f7

- WebDAV: Uploads and other changes trigger auto indexing / importing

- Config: Use random hash for improved preview token security

- UX: Disabled page zoom so that app feels more native on mobile devices

- UX: Reduced min password length to 4 characters

- UX: Improved docker-compose.yml examples

- UX: Reduced icon size in "add to album" dialog

#### December 31, 2020&para;

Build 201231-8e22fbf8

- Initial Stable Release

#### Getting Updates&para;

Even when you use an image with the :latest tag, Docker does not automatically download new images for you. To update, you can either manually pull the newest image and restart, or set up a service like Watchtower to get automatic updates.

Learn more ›

  Back to top