# Audiobookshelf upstream notes

Fetched 2026-12-19T10:28:22.398Z. Cite the Source URL of the section you used, never this file.

## https://github.com/advplyr/audiobookshelf

### v2.39.0 - 2026-12-13
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.39.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- API: Podcast episode batch get, update, delete, and download endpoints by @mikiher in #5799

### Fixed

- Server crash during quick match when a series or book link already exists #4775 #5215 by @mikiher in #5710
- Server crash when adding a book that is already in the collection, including batch add by @mikiher in #5716
- Upload reporting success when a file was not written, and silently replacing an existing file #5745 by @mikiher in #5772
- API cache storing a response that was invalidated while the request was still running #5787 by @mikiher in #5788
- Collections list returning books the user cannot access
- Server crash on share endpoints when the start time or current time is invalid
- Cover search socket event crashing on an invalid payload
- Non-admin users able to sync another user's playback session
- Playlist endpoints accepting an item from another library, or a podcast episode from a different podcast
- Series endpoints accessible without access to the series library
- Get series endpoint returning a series when the user cannot access any of its books
- Non-root admin able to unlink the root user from OpenID
- E-reader device updates allowed without the create e-reader permission
- Author image and library item cover endpoints accepting an id that is not a UUID
- RSS feed endpoints accepting a slug that contains a null byte

### Updated

- Failed logins use one server-wide limit, and failed password changes are limited per user. Refresh and OpenID routes are no longer rate-limited by @mikiher in #5705
- Uploads can add files to an existing item folder, and overwrite existing files only when requested #5745 by @mikiher in #5772
- Path exists check uses the same rules as upload by @mikiher in #5772
- Author descriptions are sanitized before they are stored or returned by @mikiher in #5748
- HTML sanitizer strips encoded tags
- API: Media progress updates only apply progress fields
- Faster expanded podcast loading for batch, playlist, in-progress, and library download requests by @mikiher in #5799
- More strings translated
  - German by cebo29

### Internal

- Pin Node.js 24 in `.nvmrc`, `package.json` engines, and GitHub workflows
- Add SECURITY.md

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.38.0...v2.39.0

### v2.38.0 - 2026-11-17
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.38.0

#### Testers needed: Help us test Audiobookshelf version 3 using the [v3](https://github.com/advplyr/audiobookshelf/pkgs/container/audiobookshelf/1579171039?tag=v3) docker image tag. [See new client repo](https://github.com/audiobookshelf/audiobookshelf-client-react)

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Server crash when scanning a book that lists the same author more than once #5319 by @mikiher in #5691
- Server crash during a library scan when a series or book link already exists by @mikiher in #5714
- Server crash when saving a book if a series or author link already exists (e.g. series names containing emoji) #5692 by @mikiher in #5715
- Server crash on logout when OpenID is not configured
- iTunes match splitting credentials out of an author name into a separate author #2661 #1022 by @mikiher in #5694
- Unauthenticated multipart uploads leaving temp files on disk by @mikiher in #5686
- Non-admin users able to access another user's playback session
- Media progress endpoints not checking library item access
- Library list including every library when access to all libraries is off and the allow list is empty
- Empty tag allow list treated as access to every book, podcast, and series
- Collection socket events sent to every connected user
- `rss_feed_open` and `rss_feed_closed` socket events not checking library access
- `notifications_updated` socket event sent to all users
- Local login throwing when username or password is not a string

### Updated

- Removing a book from a collection requires update permission instead of delete permission
- Podcast episode description and subtitle from audio file tags are sanitized
- Library scan error log includes the item title and folder by @mikiher in #5691
- More strings translated
  - Basque by Aoxiang
  - Czech by petr-prikryl
  - Danish by Kasper B, Mario
  - Estonian by @husjon
  - German by cebo29
  - Hindi by Qazi Hanzala Qadri
  - Hungarian by ugyes
  - Italian by Nicholas Martini
  - Japanese by koichiro hatsuse
  - Latvian by Ēriks Remess
  - Norwegian Bokmål by @husjon
  - Persian by Abbas
  - Polish by @TheMatrixan; Artur
  - Slovak by @misko903; misko903
  - Swedish by @husjon
  - Vietnamese by @husjon

### Internal

- Github workflow for building Docker images with the v3 tag


**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.37.2...v2.38.0

### v2.37.2 - 2026-10-23
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.37.2

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- File copy and move fails with EPERM on some systems (e.g. TrueNAS) #5637 by @nichwall in #5668
- RSS feed cover images not updating after cover change #5306 by @SharonZhu0122 in #5418
- Audible search when API returns null products #5176 by @boqiaok in #5430
- Upload crash when multipart form repeats file fields by @rtainaan in #5437
- Debian package ships `audiobookshelf.service` with executable bit causing systemd warnings on install/upgrade #5629

### Updated

- `ROUTER_BASE_PATH` env variable normalized (leading slash, no trailing slash)
- Docker image rebuilt with Node.js 24.22.1 (October 2026 security release)

### Internal

- Server init rejects creating a second root user
- Dev container updated to Node.js 24

## New Contributors
* @rtainaan made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5437
* @boqiaok made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5430

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.37.1...v2.37.2

### v2.37.1 - 2026-09-29
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.37.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Debian install EACCES error #5613
- Clean up abandoned OIDC mobile login sessions #5604 by @SharonZhu0122 in #5606

### Updated

- OIDC callback cookie expiration extended to 10 minutes & redirect to login when expired #5614
- More strings translated
  - Estonian by @lupusaesticus
  - Lithuanian by @Haya25
  - Portuguese (Brazil) by @AgenteGabrielofc

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.37.0...v2.37.1

### v2.37.0 - 2026-09-28
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.37.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

#### Important: Node.js version updated to 24

### Added

- API keys can authenticate websocket connections by @Vito0912 in #4974

### Fixed

- Server crash decoding invalid filter groups
- Server crash when collapsing sub-series and sorting by author name #4993
- Get series for library endpoint not checking the series belongs to that library

### Updated

- Audible match results now set the explicit flag #5535 by @SharonZhu0122 in #5575
- Server, Docker image, and build scripts now use Node.js 24 by @nichwall in #5578
- API: Library item cover update requires the cover path to be a file already on that library item
- API: Cover and author image cache endpoints require a valid id and positive width/height by @Vito0912
- More strings translated
  - Czech by @CZDanol
  - Norwegian Bokmål by @Mediokris
  - Spanish by @JnBenites
  - Swedish by Daniel Nylander

### Internal

- Initial TypeScript compilation for the server by @nichwall in #5510
- Add ESLint for the server and run it in the unit test workflow in #5578
- Fix ReferenceErrors under strict mode when scanning library directories by @binyaminyblatt in #5586


## New Contributors
* @binyaminyblatt made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5586
* @SharonZhu0122 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5575

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.36.1...v2.37.0

### v2.36.1 - 2026-09-16
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.36.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Collapse series not working when filters are enabled #2807 #3049 by @schummar in #5280
- Podcast rescan emitting stale episodes on `item_updated` by @mikiher in #5409
- Updating or deleting a narrator in one library applying the change to all libraries
- Author endpoints not checking user can access the author's library
- Share endpoints not sending 404 status
- Upload endpoint not handling directory creation errors
- sqlite3 bindings not installing when using npm v12 #5412 by @Vito0912 in #5429

### Updated

- Comic book extractor file path sanitization by @Vito0912
- Auth settings PATCH sanitizes `authLoginCustomMessage` HTML
- API: Settings PATCH endpoint only accepts a fixed set of general settings (auth settings must go through the auth-settings endpoint)
- API: Cover endpoints only allow `webp`, `jpeg` and `png` as optional format param
- API: Library item media update no longer accepts `ebookFile`, `chapters` and `audioFiles` in request body
- More strings translated
  - Belarusian by @pavel-miniutka
  - Bengali by @ShamiaAkterShanta
  - Chinese (Simplified Han script) by @FiendFEARing
  - Chinese (Traditional Han script) by @JBlond @violawang0401-cloud
  - Croatian by Igor Dobrača
  - Czech by @kuci-JK
  - Danish by Kim Josefsen
  - Dutch by @Kwintenc
  - Finnish by @JBlond
  - French by Charlie, J. Lavoie
  - German by @VoltKraft; J. Lavoie, Zarakkas
  - Greek by J. Lavoie
  - Hungarian by @ugyes
  - Italian by @lollos78; J. Lavoie
  - Lithuanian by @Haya25 @PovilasID
  - Polish by @MarcinKlejna @TheMatrixan
  - Portuguese (Brazil) by @AgenteGabrielofc
  - Russian by @vmakeev

### Internal

- Restore the mount prefix when handing requests to Next.js by @mikiher in #5507
- Github workflow to generate translator credits for release notes by @nichwall in #5558

## New Contributors
* @schummar made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5280

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.36.0...v2.36.1

### v2.36.0 - 2026-07-27
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.36.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Logout all devices button on account page (in #5395)
- Auth sessions table on account page w/ ability to logout of individual sessions (in #5400)

### Fixed

- Weak protocol validation for OIDC post-login callback URL by @mikiher in #5386
- User delete endpoint allowing for root account deletion by @mikiher in #5370
- API and websocket authentication allowing refresh tokens by @mikiher in #5387
- Bulk library item download endpoint not checking access on individual items by @mikiher in #5388
- Manual podcast episode match not setting the enclosure url #5317 by @mikiher in #5318

### Updated

- Changing user password invalidates all auth sessions (in #5393)
- Extend refresh token grace period to 10 minutes and allow `REFRESH_TOKEN_GRACE_PERIOD` env variable override #5281 by @DanielAshley in #5376
- API: New GET endpoints `/api/me/progress`, `/api/me/bookmarks`, `/api/me/bookmarks/:libraryItemId` by @Vito0912 in #5363
- API: Add all minified fields to expanded library item JSON by @mikiher in #5341
- API: Server settings now include `timeZone` for server timezone (for giving accurate cron job next schedule date)
- API: `/logout` endpoint now supports `?allDevices=1` query param to delete all other sessions and rotate current (in #5395)
- API: New endpoint GET `/api/me/sessions` to get all auth sessions (in #5400 and #5405)
- API: New endpoint DELETE `/api/me/sessions/:id` to delete an auth session (in #5405)
- New socket event `authors_num_books_updated` is emitted during a scan when author book count changes by @mikiher in #5354
- Socket event `author_added` is now emitted during scans by @mikiher in #5354
- UI/UX: Update outdated help links for new docs site by @francisrath in #5336
- More strings translated
  - Chinese (Simplified Han script) by @FiendFEARing
  - Danish by @MikkelOlesen @hhjuhl
  - Greek by @no1ta
  - Icelandic by @axelbjornsson
  - Portuguese (Brazil) by @AgenteGabrielofc
  - Tamil by @TamilNeram

### Internal

- Read AllowedDevOrigins from dev.js into ALLOWED_DEV_ORIGINS env var by @mikiher in #5291
- Setup internal-api file upload passthrough for next.js by @mikiher in #5325
- Readme update about frontend rewrite by @nichwall in #5407

## New Contributors
* @DanielAshley made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5376
* @francisrath made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5336

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.35.1...v2.36.0

### v2.35.1 - 2026-05-28
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.35.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Duplicate refresh tokens across sessions can cause unexpected logout #5253 by @nichwall in #5255
- Server crash when renaming an author to another author when they are both on the same book #5247 by @nichwall in #5256
- Server crash when invalid `metadata.json` is scanned in #5268
- Sequelize user queries to use direct case-insensitive username/email matching

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.35.0...v2.35.1

### v2.35.0 - 2026-05-17
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.35.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Access token refresh grace period (fixes frequently needing to re-login) #4630 by @nichwall in #5004

### Fixed

- Listening sessions from Android app showing device name as `Abs iOS`
- RSS feeds serving m4b files with incorrect Content-Type #5041 by @brandonfhall in #5221

### Changed

- Book & podcast descriptions from audio files are sanitized
- `cancel_scan` and `set_log_listener` socket events validate account type and log level
- More strings translated
  - Belarusian by @pavel-miniutka
  - Polish by @TheMatrixan

## New Contributors
* @brandonfhall made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5221

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.34.0...v2.35.0

### v2.34.0 - 2026-04-27
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.34.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Japanese language and Japan as podcast search region by @na3shkw in #5211
- Autocomplete attributes on login and setup fields for password manager support by @meek2100 in #5089

### Fixed

- Recent episodes not updating from cache when media progress changes in #5159
- Error logging when a podcast's auto-download schedule has an invalid cron expression

### Changed

- Public media item shares: use start time passed in query parameter for existing sessions by @pjkottke in #5163
- Podcast episode downloads use SSRF filtering on the HTTP request (matches other external requests)
- Podcast create and update validate the auto-download schedule cron expression and sanitizes the HTML description
- Playlists, collections, and library item batch API routes enforce library and per-item access
- More strings translated
  - Belarusian by @pavel-miniutka
  - Hungarian by @ugyes
  - Japanese by @na3shkw

### Internal

- ApiCacheManager test coverage for recent-episodes cache invalidation

## New Contributors
* @pjkottke made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5163
* @meek2100 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5089
* @na3shkw made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5211

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.33.2...v2.34.0

### v2.33.2 - 2026-04-19
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.33.2

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Matroska audiobooks (`.mka`) with the Opus codec failing to play in web client by @rktjmp in #5115
- UI/UX: Share player not using libraries cover aspect ratio setting
- Backup uploads leaving temporary files behind when the uploaded file failed validation
- Path traversal check on the filesystem path-exists endpoint not handling all edge cases

### Changed

- Bulk download endpoint now ensures all requested items belong to the library being requested
- Backup load and upload now validate the backup `details` entry exists and is within a reasonable size limit
- Podcast create endpoint validates that the podcast path is inside the selected library folder
- Author and library item cover image endpoints now clamp width/height query params to a maximum of 4096
- Podcast episode subtitles parsed from RSS feeds are now sanitized for HTML
- `author_updated`/`author_added` socket events emitted when updating authors in the book details edit modal by @mikiher in #5158
- `item_removed` socket event payload now includes `libraryId` so clients can ignore events for other libraries by @mikiher in #5160
- More strings translated
  - Belarusian by @pavel-miniutka
  - Bulgarian by @lembata
  - German by @JBlond @LaurinSorgend
  - Italian by @tizio04
  - Russian by @Hopelite @vmakeev
  - Spanish by @cyphra

## New Contributors
* @rktjmp made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5115

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.33.1...v2.33.2

### v2.33.1 - 2026-03-19
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.33.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- API Keys not respecting user enabled/disabled flag

### Changed

- Podcast episode update endpoint sanitizes HTML for subtitle
- Playlist & collection create/update endpoints strip HTML tags from name
- More strings translated
  - Belarusian by @pavel-miniutka
  - German by @fabianjuelich
  - Spanish by @cyphra

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.33.0...v2.33.1

### v2.33.0 - 2026-03-12
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.33.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Slovak language option by @belpe in #5077
- Belarusian language option by @pavel-miniutka in #5071
- Database indexes for discover query performance by @kevingatera in #5073

### Fixed

- IDOR vulnerabilities in listening sessions, media progress, and bookmark endpoints #5062 by @mandreko in #5063
- Server crash filtering by decade with collapsed series
- Server crash on `/me/progress/:libraryItemId/:episodeId?` when episodeId is not passed in for a podcast library item #5058
- Updating author name merging with same name authors in a different library #4628
- Home page check current user from socket event when updating hide from continue listening
- UI/UX: Match tab "click to use current value" incorrect title attribute
- UI/UX: Aria-label for jump backward button by @KiwiHour in #4973

### Changed

- Improved personalized shelves performance by parallelizing shelf queries and reducing search payload size by @kevingatera in #5073
- Improved API cache invalidation for high-churn models (sessions, media progress) by @kevingatera in #5073
- Improved subtitle parsing to account for bare colon in title by @kctdfh in #5036
- Sanitize session DeviceInfo `clientDeviceInfo` fields
- Sanitize server settings `authLoginCustomMessage` on save and load
- Fix OpenAPI spec description by @openam in #5042
- UI/UX: Display localized/styled text for selected filter by @sir-wilhelm in #4952
- More strings translated
  - Belarusian by @pavel-miniutka
  - Catalan by @enboig
  - Chinese (Simplified Han script) by @FiendFEARing
  - Czech by @Plazec
  - Danish by @xxzp3
  - French by @dapitch666
  - German by @ShaikaJar @Maxklos @B0rax
  - Greek by @lambolighting
  - Hebrew by @enosh
  - Hungarian by @Kabika82 @ugyes
  - Japanese by @litoma
  - Lithuanian by @mantas3
  - Norwegian Bokmål by @Torstein-Eide @soteland
  - Polish by @Jarsey45
  - Portuguese (Brazil) by @lribeiro
  - Romanian by @hac3ru
  - Slovak by @goozi12345 @pecer
  - Slovenian by @thehijacker
  - Swedish by @Cotignac @karlbe

## New Contributors
* @KiwiHour made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4973
* @openam made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5042
* @belpe made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5077
* @pavel-miniutka made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5071
* @kctdfh made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5036
* @mandreko made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5063
* @kevingatera made their first contribution in https://github.com/advplyr/audiobookshelf/pull/5073

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.32.1...v2.33.0

### v2.32.1 - 2025-12-23
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.32.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Server crash matching with Audible provider #4931

### Updated

- More strings translated
  - Finnish by @pHamala
  - Polish by @MarcinKlejna
  - Russian by @renesat
  - Swedish by @bittin

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.32.0...v2.32.1

### v2.32.0 - 2025-12-21
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.32.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed
- Bulk matching books with multiple of the same new author only applies author to one book by @TN-SKYC in #4766
- Debian package upgrades failing due to user "audiobookshelf" already exists #1617 by @Yetangitu in #4740
- Multi-select inputs allowing duplicate new items by @votex001 in #4649
- Audible & custom metadata providers allowing duplicate genres & tags #4634 (in #4927)

### Updated
- API: Metadata match results return tags as an array of strings instead of a comma separated string (in #4927)
- Playlists are sorted alphabetically in playlist modal by @sir-wilhelm in #4906
- More strings translated
  - Arabic by @kfctatertot
  - Bulgarian by @lembata
  - Chinese (Simplified Han script) by @FiendFEARing
  - Finnish by @Napitauki @pHamala
  - German by @JBlond
  - Greek by @lambolighting
  - Hebrew by @mnavon
  - Italian by @66Bunz
  - Korean by @zardkim
  - Polish by @ahetek
  - Portuguese (Brazil) by @ljaksys
  - Slovenian by @thehijacker
  - Spanish by @kfctatertot @xlbrto

## New Contributors
* @TN-SKYC made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4766
* @votex001 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4649

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.31.0...v2.32.0

### v2.31.0 - 2025-12-01
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.31.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Turkish & Korean language option

### Fixed

- Chapter editor: Play button is still shown next to chapters with invalid start times #4691
- Switching users does not refresh available libraries #4694
- Admin users unable to close sessions for other users #4746
- Custom metadata providers not showing in library edit modal #3820 by @mikiher in #4750
- HLS transcoding fails for AC3/EAC3 codecs #4798 by @Vito0912 in #4808
- UI/UX: Next/prev buttons not shown on item edit modal when opened using "Files" or "Match" context menu item #4718

### Changed

- Increase default access & refresh token expirations. Refresh now 30 days & Access now 1 hour by @Vito0912 in #4756
- Enable OIDC auth auto redirect via query parameter `?autoLaunch=1` on login page by @Yetangitu in #4737
- Improve podcast RSS feed parser to handle feeds not wrapping html in `CDATA` #4757
- Update "Days in a row" stat to not require today by @jamerst in #4770
- Improved error handling for file system ensureDir by @mikiher in #4881
- UI/UX: Rephrase library watcher setting to "Automatically watch ..." #4095 by @mikiher in #4815
- UI/UX: Uploader shows progress indicator #895 by @Vito0912 in #4702
- API: New GET `/search/providers` endpoint to fetch all metadata providers by @mikiher in #4750
- More strings translated
  - Catalan by @celigabon
  - Chinese (Simplified Han script) by @FiendFEARing
  - Croatian by @biuklija @milotype
  - Czech by @Plazec @zendiik
  - Danish by @Andersborrits
  - Estonian by @alehandro112
  - Finnish by @pHamala @phewi
  - French by @dapitch666
  - German by @Blubberland @schoenfeldj @Vito0912 @B0rax
  - Hungarian by @ljaksys @ugyes
  - Italian by @burghy86
  - Korean by @zardkim
  - Lithuanian by @waipit
  - Polish by @pryszczoskor
  - Portuguese (Brazil) by @pmangro @nlqog @ljaksys
  - Romanian by @dinuzauri
  - Russian by @renesat
  - Slovenian by @thehijacker
  - Swedish by @3nm1 @Cotignac
  - Ukrainian by @maksim2005UKR

## New Contributors
* @Yetangitu made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4737
* @jamerst made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4770

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.30.0...v2.31.0

### v2.30.0 - 2025-10-08
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.30.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Book cover search includes "Best" option (searches audible, google & fantlab) by @mikiher in #4716

### Fixed

- OIDC invalid callback URL (incorrect protocol) #4609 by @Vito0912 in #4635
- MultiSelect causing web client to become unresponsive due to duplicate keys #4634 by @nichwall in #4636
- Podcast episodes being downloaded without an audio stream (in #4664)
- UI/UX: Chapter editor overflowing on smaller screen sizes #4652

### Changed

- Book cover search is now async, streams results using websockets by @mikiher in #4716
- Decrease timeout to 10s (from 30s) on all metadata providers by @mikiher in #4716
- UI/UX: Chapter editor does not redirect back after saving changes or deleting all chapters #4650
- More strings translated
  - Arabic by @Salmanegr
  - Chinese (Simplified Han script) by @FiendFEARing
  - Croatian by @biuklija @milotype
  - Czech by @kuci-JK @petr-prikryl @Plazec @Losicek
  - Finnish by @pHamala
  - French by @lolly76
  - German by @Vito0912 @pjope @B0rax
  - Hungarian by @ugyes @Kabika82
  - Norwegian Bokmål by @husjon @PSchaug
  - Persian by @aghorbanmehr
  - Polish by @satanowski @ahetek
  - Portuguese (Brazil) by @jhonthan
  - Romanian by @Hnatiucb @Emdisi00
  - Russian by @GrakovNe @Devastator1979
  - Slovak by @pecer
  - Slovenian by @thehijacker
  - Swedish by @Cotignac
  - Turkish by @icutehunter @smilefate @oersen
  - Ukrainian by @maksim2005UKR

### Internal

- Add a script to build an uncompressed windows executable #2998 by @mikiher in #4729

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.29.0...v2.30.0

### v2.29.0 - 2025-08-25
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.29.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Chapter editor tools/enhancements including bulk chapter import & more (see #4384) by @josh-vin in #4384
- Book library sort options for `Progress: Started` and `Progress: Finished` #4540 by @tagmeh in #4575

### Fixed

- Initial page load failing to load library (on token refreshes) #4567 (in #4590)
- Library path folder browser not working on latest Windows 11 (replace `wmic` with `powershell`) #4531 by @sir-wilhelm in #4533
- Podcast itunes id not set on podcasts created from search and podcast matching #4614
- Book match tab last used provider saved in local storage being overriden by itunes when matching a podcast #4615
- Server listening log for ipv6 host by @renesat in #4595
- UI/UX: Podcast match author input not showing the current author value #4617

### Changed

- Podcast episode download requests pass `*/*` in `Accept` header by @renesat in #4596
- Podcast episode downloads always embed meta tags (previously only mp3) (in #4598)
- Remove unnecessary token from HLS playlist files by @laxandrea in #4608
- UI/UX: Changed book library `Progress Updated` sort option label to `Progress: Last Updated`
- UI/UX: Replace SVG icons with material-symbols icon equivalents by @Toby222 in #4552
- UI/UX: Remove unnecessary success toast for podcast episode removed #4606
- More strings translated
  - Belarusian by @i-Nosferatu-i
  - Bulgarian by @jeliozver
  - Chinese (Simplified Han script) by @FiendFEARing
  - Croatian by @biuklija
  - Czech by @kuci-JK
  - Dutch by @matieke
  - German by @Vito0912 @Dalabad @Eragos @B0rax
  - Hungarian by @ugyes @Kabika82
  - Italian by @paolor72 @laxandrea
  - Russian by @renesat
  - Slovenian by @thehijacker
  - Spanish by @idojius86
  - Swedish by @Cotignac @MageSneaky
  - Vietnamese by @phamngocminhhang

## New Contributors
* @laxandrea made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4608
* @renesat made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4596
* @sir-wilhelm made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4533
* @tagmeh made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4575

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.28.0...v2.29.0

### v2.28.0 - 2025-08-10
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.28.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Server setting to allow a whitelist of CORS origins by @Vito0912 in #4557

### Fixed

- Server crash when transcode requests are made to the direct play endpoint #4555 (in #4565)
- OIDC auto-register still creating a user when groupclaim is invalid #4563
- OIDC callback URL validation

### Changed

- More strings translated
  - Belarusian by @i-Nosferatu-i
  - Chinese (Simplified Han script) by @FiendFEARing
  - Croatian by @biuklija
  - Estonian by @alehandro112
  - French by @ThoDon
  - German by @Vito0912 @numerfolt @LaurinSorgend
  - Hindi by @ashishwadekar
  - Norwegian Bokmål by @Erbros
  - Russian by @NickSkier
  - Ukrainian by @Maksim2005UA2

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.27.0...v2.28.0

### v2.27.0 - 2025-08-02
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.27.0

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Added

- Book library sort option for progress last updated #1215 (in #4542)
- Sepia theme in epub e-reader #4407 by @michaeldvinci in #4534

### Fixed

- All e-reader devices visible to non-admin users #4529 (in #4530)
- UI/UX: Edit chapter page lookup modal showing incorrect duration when removing branding by @chriscam85 in #4551
- UI/UX: Cursor pointer for version in side rail by @FelixSche in #4528
- UI/UX: Sessions table overflowing horizontally on mobile

### Changed

- UI/UX: Localized user stats heatmap tooltip #4550
- More strings translated
  - Belarusian by @i-Nosferatu-i
  - Chinese (Simplified Han script) by @FiendFEARing
  - Danish by @MikkelOlesen
  - Dutch by @RemcoSchrijver @Pepsicola1995
  - German by @B0rax @Vito0912 @networksecurityvodoo
  - Hebrew by @enosh
  - Hungarian by @ugyes @Kabika82
  - Russian by @GrakovNe
  - Slovenian by @thehijacker
  - Swedish by @Cotignac
  - Ukrainian by @Maksim2005UA2

## New Contributors
* @FelixSche made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4528
* @michaeldvinci made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4534
* @chriscam85 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4551

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.26.3...v2.27.0

### v2.26.3 - 2025-07-23
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.3

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Some podcast episodes always transcoding (in #4520)
- Unable to change root user password when not set #4522 (in #4523)

### Changed

- More strings translated
  - Chinese (Simplified Han script) by @FiendFEARing
  - German by @Dalabad
  - Russian by @Nab0y
  - Ukrainian by @Maksim2005UA2


**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.26.2...v2.26.3

### v2.26.2 - 2025-07-21
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.2

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- Web client page load causing a token refresh #4509 (in #4510)

### Changed

- Audible match results return match confidence score, shows in match results by @mikiher in #4319
- More strings translated
  - Chinese (Simplified Han script) by @springsunx @FiendFEARing
  - Croatian by @biuklija
  - Czech by @kuci-JK
  - Italian by @Prangel85
  - Turkish by @SerhatGulasti
  - Ukrainian by @Maksim2005UA2

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.26.1...v2.26.2

### v2.26.1 - 2025-07-16
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.1

#### Important: New authentication system was added in [v2.26.0](https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0). See https://github.com/advplyr/audiobookshelf/discussions/4460 for details.

### Fixed

- OIDC error when auto registering users #4485 (in #4486)
- `ALLOW_CORS` env variable not working #4497

### Changed

- UI/UX: Localize listening time on sessions table (in #4493)
- UI/UX: Sessions modal shows username instead of user id #4496 (in #4503)
- UI/UX: Show deprecated warning message on legacy API token on user page (in #4503)
- API: `/api/sessions` and `/api/users/:id/listening-sessions` endpoints always return a user object on sessions (in #4503)
- More strings translated
  - Chinese (Simplified Han script) by @FiendFEARing
  - Croatian by @biuklija
  - German by @networksecurityvodoo
  - Swedish by @Cotignac @Landrash
  - Ukrainian by @Maksim2005UA2


**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.26.0...v2.26.1

### v2.26.0 - 2025-07-12
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.26.0

#### Important: New authentication system

- A more secure authentication system has been added, see https://github.com/advplyr/audiobookshelf/discussions/4460 for details
- All users are required to re-login to the web client to start using the new authentication system
- The old authentication system will continue to function and be removed from the server no earlier than September 30, 2025 to allow 3rd party apps time to update

### Added

- JWT authentication with refresh tokens to replace old authentication system (See #4460) (in #4444)
- API Key config page for managing configurable API Keys that act on behalf of users (See #4460) (in #4444)
- Session model for managing sessions in the new auth system (See #4460) (in #4444)
- Rate limiter for authentication endpoints (See #4460) (in #4444)
- Explicit filter for books & podcasts (only shows if user has access) #2114 by @Vito0912 in #4425

### Fixed

- Scanner re-adding single-file audiobooks in folder root when they are deleted through the web ui #4459 (in #4469)
- Continue listening items not updating due to `updatedAt` timestamp not updating for mobile local syncs #4366 (in #4454)
- Dockerfile `NUSQLITE3_PATH` build arg not configurable by @HadrienPatte in #4413
- Book author secondary sort by title not respecting ignore prefixes when sorting setting #4414 (in #4417)
- Server crash when FantLab metadata provider requests time out #4410

### Changed

- Remove `TOKEN_SECRET` environment variable (See #4460 for new vars) (in #4444)
- UI/UX: Timestamps in podcast episode description are clickable to open player at time (in #4419)
- UI/UX: Podcast episode view modal shows duration & episode feed modal shows duration & size (in #4422)
- UI/UX: Book narrators page, narrator name links to library filtered by narrator
- API: Update password change endpoint (`/api/me/password`) to return error status codes
- Server init database cleanup removes duplicate media progress rows
- More strings translated
  - Chinese (Simplified Han script) by @springsunx @FiendFEARing
  - Croatian by @biuklija
  - Czech by @petr-prikryl
  - Danish by @DavidMunch @Strit
  - Dutch by @matieke @DavevanIersel
  - German by @B0rax @Dalabad @Eragos @Vito0912
  - Hungarian by @Kabika82
  - Italian by @burghy86
  - Slovenian by @thehijacker
  - Ukrainian by @buzzik @Maksim2005UA2

### Internal

- Env variable override to use experimental React client (in #4430)


## New Contributors
* @HadrienPatte made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4413

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.25.1...v2.26.0

### v2.25.1 - 2025-06-14
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.25.1

#### Note: v2.25.0 had a bug that I caught immediately so release notes were never drafted

### Added
- Notifications for podcast episode check failed and disabled due to too many failed attempts #4377 by @Vito0912 in #4378
- Support env variable MAX_FAILED_EPISODE_CHECKS for podcast episode check cron job by @Vito0912 in #4370

### Fixed
- Follow-up security fix for uploader pathexists check (in #4393) (See [GHSA-xjqw-8829-qmm6](https://github.com/advplyr/audiobookshelf/security/advisories/GHSA-xjqw-8829-qmm6))
- M4B encoder ignoring custom values #4359 by @Vito0912 in #4361
- M4B encoder backup file with the same name overwriting the original file (in #4361)
- Potential fix with podcast episode check cron job getting stuck #4098 by @Vito0912 in #4373
- All file attachments were not being removed from rich text editor by @Vito0912 in #4374
- API: `/api/filesystem/pathexists` and `/api/upload` not respecting user library access permissions (in #4398)
- UI/UX: Alignment issue in chapters table on audiobook tools page

### Changed
- Improve podcast episode matching using Fuse.js #4382 by @JKubovy in #4383
- Audible provider now returns ISBN if available by @Vito0912 in #4394
- Podcast episode downloads now use a fallback user agent to handle some podcast servers that block requests #4401 (in #4404)
- Book library page sorting by author now uses title as the secondary sort #4380 (in #4388)
- More strings translated
  - Arabic by @UsamaFoad
  - Czech by @Plazec
  - Danish by @DavidMunch
  - Dutch by @rekentek
  - German by @Sh4tterh4nd @Dalabad
  - Hungarian by @ugyes
  - Norwegian Bokmål by @anorm
  - Russian by @GrakovNe @renesat
  - Slovenian by @thehijacker
  - Ukrainian by @Maksim2005UA

## New Contributors
* @JKubovy made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4383

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.24.0...v2.25.1

### v2.24.0 - 2025-06-01
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.24.0

### Added
- Podcast library filter "RSS Feed Open" #4335
- Arabic language option

### Fixed
- Security fix for uploader pathexists check in #4342 (See [GHSA-xj8h-wrw2-g829](https://github.com/advplyr/audiobookshelf/security/advisories/GHSA-xj8h-wrw2-g829))
- Rich text editor allowing images when copy/pasted from browser in #4349
- M4b encoder bit rate preset selection not working with bit rates higher than 192k #4337
- Unable to fetch podcast RSS feed when it has episodes with an empty guid #4325
- Media progress updates will use the `lastUpdate` value passed into the request (for local progress sync) in #4326
- UI/UX: Descriptions with html lists causing overlapping text when expanding (iOS/Safari specific) #4348

### Changed
- Series sequence does not allow spaces #4314
- Update max allowed JSON request size #4250 in #4318
- API: `/api/filesystem/pathexists` requires `directory` and `folderPath` in #4342
- API: Updating library item descriptions and podcast episode descriptions sanitize the HTML in #4355
- More strings translated
  - Arabic by @UsamaFoad
  - Bulgarian by @antoniy
  - Catalan by @fitojb
  - Chinese (Simplified Han script) by @springsunx @FiendFEARing
  - Croatian by @biuklija
  - Czech by @kuci-JK
  - German by @Vito0912 @schoenfeldj
  - Italian by @ilbebinonessuno
  - Slovak by @pecer
  - Slovenian by @thehijacker
  - Spanish by @fitojb
  - Ukrainian by @Maksim2005UA

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.23.0...v2.24.0

### v2.23.0 - 2025-05-16
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.23.0

### Added
- Support for searching episode titles in podcast libraries #3301 in #4293
- Support listening on unix socket #3819 by @balki in #4166

### Fixed
- Docker image not including nunicode in #4299

### Changed
- More strings translated
  - Arabic by @UsamaFoad
  - Catalan by @fitojb
  - Croatian by @biuklija
  - German by @cebo29
  - Russian by @renesat
  - Slovak by @pecer
  - Slovenian by @thehijacker
  - Spanish by @fitojb
  - Ukrainian by @Maksim2005UA

## New Contributors
* @balki made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4166

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.22.0...v2.23.0

### v2.22.0 - 2025-05-14
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.22.0

### Added
- Audiobook chapter lookup support for removing Audible intro/outro branding #4152 by @Vito0912 in #4226
- API: New endpoint for direct playing audio files using session ID (now preferred method see #4263) #4259 in #4263

### Fixed
- Server crash when updating the "Ignore prefixes when sorting" setting #4221 in #4234
- .ignore file causing ignores outside the directory by @nschum in #4261
- Users without access to any book in a series still able to find the series in search results #3736
- UI/UX: Share audio player track bar tooltip overflowing page (now hidden on mobile) in #4241
- API: Library stats endpoint returning null instead of 0 for some stats #4251

### Changed
- Audiobook m4b encoder uses smarter presets for codec, bitrate and channels #4169 #1257 in #4253
- Improve Year in Review display logic by @josh-vin in #4240
- Improve file watcher to re-scan library items when non-media file only updates are made #4245 in #4249
- Podcast episode table uses a secondary sort when sorting #4262 in #4270
- M4b encoder option is now shown for all audiobooks (previously hidden for single file m4b audiobooks) in #4274
- UI/UX: Audiobook tools page revamped in #4253
- UI/UX: Authentication config page shows "restart server" message when OIDC is enabled #4064
- API: HLS stream endpoint no longer requires user token in URL in #4266
- More strings translated
  - Catalan by @fitojb
  - Finnish by @SUPERHAMSTERI
  - German by @Azorimor
  - Italian by @burghy86
  - Russian by @thatguy7
  - Slovak by @pecer @jborza
  - Slovenian by @thehijacker
  - Spanish by @fitojb
  - Ukrainian by @Maksim2005UA

### Internal
- Reduce docker image size by @pinjeff in #4150

## New Contributors
* @josh-vin made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4240
* @nschum made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4261
* @pinjeff made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4150

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.21.0...v2.22.0

### v2.21.0 - 2025-04-27
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.21.0

### Added
- Bulk download option when selecting multiple library items #3541 by @Vito0912 in #4133

### Fixed
- Validate uploads endpoint request (See [GHSA-47g3-c5hx-2q3w](https://github.com/advplyr/audiobookshelf/security/advisories/GHSA-47g3-c5hx-2q3w))
- Incorrect items count on library page for users with item restricting permissions #4163 in #4164
- Book tools page, chapter edit page and library stats page not setting the current library properly on refresh #4170
- Podcast library item size not updating when downloading episodes #4180
- Inconsistent order of multiple authors on a book #4177
- Re-scanning podcast items can result in inaccurate episode counts. in #4195
- Socket events for library item updates not respecting users item restricting permissions #4199 in #4200
- Server crash when requesting an RSS feed for a collection with no books by @Vito0912 in #4223
- UI/UX: Library item page details overflowing text for some translations #4187

### Changed
- Filename sanitization normalization to NFC & debug logs for sanitization #4121
- Added support for multiple series in series & series-part meta tags (semicolon separated) #4136
- Uploader checks if a library item exists in a subdirectory before uploading #4146
- PSC chapters are now parsed from podcast feeds when downloading episodes
- Latest episodes page shows 50 latest (was 25) #3343
- `.aif` audio files are now supported #4211 by @Nishantsingh11 in #4212
- UI/UX: Better error messaging for chapter lookup errors #4210 by @nichwall in #4213
- UI/UX: Podcast episode download modal has option to toggle episode pub date sort descending/ascending #4073
- UI/UX: Use keyboard to toggle checkboxes and show outline when buttons are focused #4140
- UI/UX: Stats page "items finished" icon switched to material symbols by @Toby222 in #4162
- UI/UX: Covers tab in item edit modal showing error image when cover is not set
- UI/UX: Changing the cover image of a library item now updates the cover image of the item in the player #4025
- API: Local session sync endpoints no longer require `mediaMetadata` by @Vito0912 in #3690
- More strings translated
  - Catalan by @fitojb @markstor
  - Chinese (Simplified Han script) by @springsunx
  - Croatian by @biuklija
  - Czech by @petr-prikryl @kuci-JK
  - Danish by @MikkelOlesen @Andersborrits
  - Finnish by @Ricky-Tigg
  - German by @confusedalex @Cramcon @cebo29
  - Hungarian by @Kabika82
  - Norwegian Bokmål by @dvc05
  - Portuguese (Brazil) by @alghostzx @jpmaior
  - Russian by @NickSkier @stokito
  - Slovak by @pecer @mbalko
  - Slovenian by @thehijacker
  - Spanish by @fitojb
  - Swedish by @Cotignac @Landrash @stolpee

### Internal
- Update tailwindcss to v4 by @mikiher in #4126
- Github workflow to run frontend component tests by @mikiher in #4151
- Docker build workflows updated to use ubuntu-24.04

## New Contributors
* @Toby222 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4162
* @Nishantsingh11 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4212

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.20.0...v2.21.0

### v2.20.0 - 2025-03-17
Source: https://github.com/advplyr/audiobookshelf/releases/tag/v2.20.0

### Added
- Podcast episode table sorting option for filename + show filename when sorting by it #3637 by @4ch1m in #4030

### Fixed
- Possible to queue multiple of the same episode for download #2672 #4036 by @nichwall in #4041
- Scanning epub not using first image for cover in some cases #4105 by @Roukanken42 in #4106
- Publish year not saving when matching with OpenLibrary #4114 by @GabrielGavrilov in #4118
- UI/UX: Whitespace in custom metadata provider inputs not being trimmed #4069
- UI/UX: RTL support on podcast episodes table rows by @mikiher in #4082

### Changed
- Improved book library page performance for author sort by @mikiher in #4080
- Improved podcast latest episodes page performance #4043 by @mikiher in #4080
- Podcast page play button plays first incomplete episode in the table by @nichwall in #4035
- Playing episodes from the podcast page populates the player queue based on the order in the table by @nichwall in #4035
- Migration manager ignores non-js files #4042 in #4078
- Update OPF file parser to support OPF v3 refines meta elements #4109 in #4113
- UI/UX: Rename setting "Enable Watcher" to "Automatically scan libraries for changes" #4095
- UI/UX: Rename setting "Enable automatic backups" to "Automatic backups" #4095
- UI/UX: Search/download podcast episodes modal indicates episodes that are queued for download
- UI/UX: Update native browser confirm prompts to use our custom confirm modal
- UI/UX: Podcast page improvements for screen readers
- UI/UX: Spelling by @gitting in #4093
- API: Support custom createdAt and finishedAt timestamps when creating media progress by @justcallmelarry in #3546
- API: Support custom finishedAt timestamp when updating media progress #4094 by @Vito0912 in #4097
- API: Custom metadata provider responses are sanitized and validated by @Vito0912 in #4075
- More strings translated
  - Belarusian by @i-Nosferatu-i
  - Chinese (Simplified Han script) by @springsunx
  - Croatian by @biuklija
  - Danish by @MorellReng
  - Dutch by @ranforingus
  - Finnish by @Ricky-Tigg @phewi
  - German by @schoenfeldj
  - Hindi by @prashant-mhatre
  - Japanese by @Xeratone
  - Slovak by @pecer
  - Slovenian by @thehijacker
  - Swedish by @Krissse10 @Cotignac @Landrash
  - Ukrainian by @Maksim2005UA

### Internal
- Fix 2.15.0 migration test by @nichwall in #4055
- Cleanup Logger by @nichwall in #4089
- Use transactions when removing empty series and authors with no books by @nichwall in #4088
- ci: update actions by @jfrazx in #4119

## New Contributors
* @gitting made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4093
* @Roukanken42 made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4106
* @GabrielGavrilov made their first contribution in https://github.com/advplyr/audiobookshelf/pull/4118

**Full Changelog**: https://github.com/advplyr/audiobookshelf/compare/v2.19.5...v2.20.0