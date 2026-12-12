# Jellyfin upstream notes

Fetched 2026-12-12T20:26:33.369Z. Cite the Source URL of the section you used, never this file.

## https://github.com/jellyfin/jellyfin

### v12.4 - 2026-10-26
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.4

# :rocket: Jellyfin Server 12.4

We are pleased to announce the latest stable release of Jellyfin, version 12.4! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

Discuss this release further [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-12-4).

## Changelog (1)

### 📈 General Changes
* Update to .net 10.0.14 [PR #18535], by @crobibero

### v12.3 - 2026-10-23
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.3

# :rocket: Jellyfin Server 12.3

We are pleased to announce the latest stable release of Jellyfin, version 12.3! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

Discuss this release further [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-12-3).

## Changelog (7)

### 🏗️  Enhancements
* Suppresses useless warnings [PR #18337], by @thedreaddpirate
### 📈 General Changes
* Do not store ratings or gains that are not finite numbers [PR #18267], by @martimarkov
* Fix unbalanced parenthesis in the HalfTopAndBottom image extraction filter [PR #18325], by @cinadr
* Update Microsoft [PR #18418], by @Bond-009
* Treat a year off by one as a tie in TMDb result ranking [PR #18343], by @HaraldNordgren
* Fix crash when a subtitle charset has no .NET encoding [PR #18309], by @p27ZuH6CNAdzr
* Fix crash probing streams without frame size [PR #18243], by @myristate

### v12.2 - 2026-10-05
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.2

# :rocket: Jellyfin Server 12.2

We are pleased to announce the latest stable release of Jellyfin, version 12.2! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

Discuss this release further [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-12-2).

## Changelog (51)

### 📈 General Changes
* Replace custom item display preferences in one transaction [PR #18266], by @martimarkov
* Use hvc1 for Dolby Vision profile 8 [PR #18300], by @theopeuchlestrade
* Make the OwnerId and ExtraType/OwnerId indexes partial so extras lookups keep using them [PR #18276], by @Shadowghost
* Enhance internal search provider for multiple scripts [PR #18223], by @excelsior-dev
* Dispose the database context in DeleteTrickplayDataAsync [PR #18269], by @martimarkov
* Fix orphan ItemValues cleanup after deletion [PR #17892], by @nintwentydo
* Fix off-by-one in the optimistic locking retry backoff [PR #18268], by @martimarkov
* Upgrade ATL to 7.18.0 to fix malformed FLAC hangs [PR #18224], by @ScottishTapWater
* Fix EPUB metadata and covers not loading on Windows [PR #18283], by @chino
* Refuse to start a set-up server whose database is missing or empty [PR #18264], by @martimarkov
* Compare local image dates with a one second tolerance [PR #18278], by @Shadowghost
* Only propagate a changed rating to children that follow it [PR #18280], by @Shadowghost
* Recognize numbered sample and trailer files as extras [PR #18255], by @HaraldNordgren
* Recompute the parental rating score whenever an item is saved [PR #18279], by @Shadowghost
* Compare person names without regard to case in the letter range filters [PR #18265], by @martimarkov
* Fix video quality at low bitrates when reducing bit depth [PR #18261], by @nyanmisaka
* Update episode season name after editing the season name [PR #18253], by @theguymadmax
* Fix segment cleaner deleting segments ahead of playback when remuxing MKV [PR #18186], by @klizas
* Fix user preferences when renaming libraries [PR #18236], by @z0rimo
* Fix item display preferences item [PR #18259], by @martimarkov
* Use XmlReader in encoder preset migration tests [PR #18237], by @maghuro
* Don't advance rewatch Next Up past a barely started episode [PR #18202], by @Shadowghost
* Keep an item's user data rows in agreement [PR #18001], by @Shadowghost
* Stop rebuilding the inherited-tag set per row, and count only the people /Persons can return [PR #18093], by @Shadowghost
* Never treat unresolvable libraries as grounds for deletion [PR #18102], by @Shadowghost
* Don't let a failed shutdown cancel an in-process restart [PR #18063], by @Shadowghost
* Match artist creation lookups using CleanName [PR #18005], by @orut34iop
* Serve graphical subtitles as raw files with range support [PR #18168], by @Shadowghost
* Use MusicBrainz artist name first [PR #18192], by @juxuanu
* Skip statistics on an empty library and refresh them after every scan [PR #18196], by @Shadowghost
* Check media directory write permission before generating trickplays [PR #18161], by @thedreaddpirate
* Reconcile missing episodes by episode, not by number [PR #18090], by @Shadowghost
* Apply stereo downmix filter consistently to progressive audio transcodes [PR #18195], by @Shadowghost
* Fix transcoding settings migration failure caused by null EncoderPreset [PR #18059], by @scr4bble
* Fix more rating systems [PR #18057], by @Shadowghost
* Fix ChangeOwnerIdToGuid migration performance [PR #18073], by @Shadowghost
* Retry MusicBrainz requests when the server is busy [PR #18095], by @Shadowghost
* Fix playlist views [PR #18104], by @Shadowghost
* Scope the music library cover image to that library's artists [PR #18148], by @Shadowghost
* Read the image region when determining TMDb image language in `TmdbUtils` [PR #18150], by @mateusbandeiraa
* Ignore Sample subfolders when resolving movie folders [PR #17964], by @panko
* Don't apply the allowed tags filter to by-name items [PR #18138], by @Shadowghost
* Only regenerate extra names that were generated by the scan [PR #18139], by @Shadowghost
* Skip optimistic expressions when parsing series names [PR #18061], by @panko
* Decode HTML entities in OMDb responses [PR #18096], by @Shadowghost
* Fix the item type name of BaseItemKind.Channel [PR #18132], by @martimarkov
* Log chapter image extraction once per video [PR #18107], by @Jellyfrog
* update tw.json (rating) [PR #18134], by @allexjuang
* Fix typo when parsing codec_tag_string [PR #18164], by @nyanmisaka
* Fix test concurrency [PR #18058], by @Shadowghost
* Fix formatting issue in PlayCommandQueueTests [PR #18079], by @theguymadmax

### v12.1 - 2026-09-15
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.1

# :rocket: Jellyfin Server 12.1

We are pleased to announce the latest stable release of Jellyfin, version 12.1! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

Discuss this release further [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-12-1).

## Changelog (47)

### 📈 General Changes
* Stop resolving items with every field where only stored columns are read [PR #18039], by @Shadowghost
* Fix nested unnumbered season folders collapsing onto the first one [PR #18044], by @Shadowghost
* Release a folder's children once its subtree has been scanned [PR #17884], by @Shadowghost
* Enforce channel mediasource id [PR #18037], by @Shadowghost
* Fix Norwegian ratings [PR #18017], by @theguymadmax
* Stop the library monitor from refreshing against a disposed host [PR #18020], by @Shadowghost
* Don't queue by-name items for playback and reject source requests for them [PR #17999], by @Shadowghost
* Fix forced-only not overriding remembered subtitles [PR #17998], by @Shadowghost
* Fix SyncPlay authentication error handling and limit group member wait time [PR #17938], by @Shadowghost
* Fix /UserViews exhausting memory and reporting random child counts [PR #17881], by @Shadowghost
* Fix device access revocation not logging out existing sessions [PR #18026], by @fmarcac
* Fix database optimization memory use and pre-migration backup integrity [PR #17836], by @Shadowghost
* Stop wrong-type alternate version cleanup from recursing [PR #18030], by @Shadowghost
* Fix incorrect color range during CSC after VK tonemapping [PR #18025], by @nyanmisaka
* Preserve active scans when requesting a background library refresh [PR #18006], by @orut34iop
* Clean up orphaned people when deleting items [PR #17897], by @nintwentydo
* Check Live TV access for a single user instead of enumerating all users [PR #18003], by @Shadowghost
* Fix slashed rating handling [PR #18002], by @Shadowghost
* Skip empty ZIP comments for ComicBookInfo [PR #17971], by @Shadowghost
* Fix EPG issues [PR #17935], by @Shadowghost
* Avoid full people scans and writes for unchanged credits [PR #18004], by @orut34iop
* Clean up invalid data before running migrations [PR #17835], by @Shadowghost
* Restore [JsonIgnore] on AggregateFolder.Children [PR #18011], by @Shadowghost
* Correct SyncPlay sessions that report playback at a stale position [PR #17797], by @fmarcac
* Don't let a torn-down WebSocket take down the request handler [PR #17958], by @Shadowghost
* Fix SimilarItemsManager concurrency [PR #17982], by @Shadowghost
* Delete the full ownership closure when deleting items [PR #17873], by @Shadowghost
* Fix versions of a video still listing separately from their group and preserve manual merges [PR #17842], by @Shadowghost
* Preserve library items when directory enumeration fails [PR #18007], by @orut34iop
* Don't resample or sharpen images Skia isn't actually resizing [PR #17956], by @Shadowghost
* Drop dead item data and fix query ordering and bound parameters [PR #17980], by @Shadowghost
* Stop requesting unused credits when looking up a TMDb person [PR #17973], by @Shadowghost
* Use thumbs for image tmdb image preview [PR #17924], by @enter-a-random-username
* Fix playlist encoding recognition [PR #17930], by @Shadowghost
* Populate missing tags array in Filters2 [PR #17898], by @Shadowghost
* Fix collection creation when the collections library was just added [PR #17950], by @Shadowghost
* Don't record a failed refresh as a completed one [PR #17947], by @Shadowghost
* Fix Italian ratings [PR #17933], by @Shadowghost
* Fix ContainsSubPath check [PR #17929], by @Shadowghost
* Fix trickplay using the wrong video stream [PR #17883], by @crobibero
* Fix metadata provider order needing a restart to apply [PR #17939], by @Shadowghost
* Fix decimal point handling in version names [PR #17931], by @Shadowghost
* Improve SeriesNameRegex [PR #17858], by @Shadowghost
* Report image resolutions for TMDb images when no image size is configured [PR #17859], by @Shadowghost
* Fix transcode throttling not enabling on supported systems (caused by race condition) [PR #17906], by @SimonvBez
* Only group episodes as versions on a confident path parse [PR #17890], by @Shadowghost
* Match parental ratings case-insensitively [PR #17844], by @Jellyfrog

### v12.0 - 2026-09-08
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0

# :rocket: Release notes for 12.0

## Notes on Updating
Before upgrading from an earlier version, a full backup of the data directory is strongly recommended, as this release includes database changes that prevent rolling back without a full restore.

Direct upgrades from 10.10.7 and 10.11.x to 12.0 are supported; intermediate upgrades are not required. Users running releases older than 10.10.7 are strongly encouraged to upgrade to 10.10.7 before migrating to 12.0.

Installed repository plugins (anything not built-in) should also be removed before migrating. Plugins will likely need time to adapt to the new database changes, so re-adding them afterward is the safest approach for testing.

Official plugins compatible with Jellyfin are available through the stable plugin repository. If you have changed to the unstable plugin repository please change it back.
* Go to Dashboard -> Plugins -> Manage Repositories 
* Update the Plugin Repository URL to: https://repo.jellyfin.org/files/plugin/manifest.json

After migrating please perform the following steps.
* Perform a full library scan to restore alternative versions


If you run into issues, please prefix bug reports with "[12.0]".

## Packaging

* Debian Bullseye and Ubuntu Focal packages are no longer built

## Server

* Performance PR implications https://github.com/jellyfin/jellyfin/pull/16062
    * We're running a full path-based check on all library items to clean up left overs. Depending on size this can take some time 
    * Alternative versions of media that were auto resolved (not manually merged) will be removed due to data type issues -> A full library scan will fix this again and is therefore REQUIRED AFTER UPGRADE
    * First scan will take significantly longer than normal and some movies might appear as newly added due to type issues that got fixed on-scan
- Multiple versions for episodes
- Similarity & recommendation providers
- Search providers, letting plugins extend or replace how search results are produced
- SchedulesDirect and EPG refresh fixes
- Fixes to the parental rating system
- Proper data pruning on file replacement/deletion
- Support triple+ digit episode numbers
- Add library-specific BoxSet and Playlist filtering, allowing per-library collection and playlist views
- `CACHEDIR.tag` support
- `Accept-Language` header support
- Add VideoRotation profile condition for Android TVs that do not support rotation metadata
- Parse provider IDs from season and episode folder/file names
- Allow tmdb, tvdb, and imdb as aliases for the tmdbid, tvdbid, and imdbid provider IDs
- Add curly brace and parentheses support for parsing attribute values
- Add NameStartsWith and NameLessThan filters to Person search
- Add new filters for audio and subtitle languages
- Add OriginalLanguage as option to PreferredAudioLanguage
- Add a collection API for Included In feature
- Add support for VobSub subtitle streams
- Add Tmdb missing episode provider

### Breaking and behavior changes

- Legacy route prefixes removed (`/emby/*` and `/mediabrowser/*`). Old third-party clients that rely on them will stop working
- Legacy authorization is now disabled by default, and a migration disables it on existing installs as well
- Removed obsolete API routes: `POST /Users/{userId}/EasyPassword` (the EasyPassword feature is gone), `GET /Items/{itemId}/CriticReviews`, `GET /Environment/NetworkShares`, `POST /System/MediaEncoder/Path`, `GET /LiveTv/Recordings/Groups/{groupId}`, and `GET /QuickConnect/Initiate`
- The global subtitle configuration has been removed, subtitle settings are configured per library
- `.ogg` is no longer treated as a video extension and is audio only, `.aifc` is now recognized as audio, and `.aiff` is no longer treated as an image
- Symlinks are only resolved at playback time
- Sorting by name now uses `SortName` and `CleanName`, and the same cleaning logic is applied to `ForcedSortName`. Library ordering may change compared to 10.11
- Image endpoints no longer upscale beyond the source resolution, so low resolution artwork renders at its real size instead of being enlarged
- Username capitalization can now be changed. Usernames are stored in a normalized column with a unique index, so installs with usernames that differ only by case need to be corrected before upgrading

### Database and performance

- Playlists and collections are now properly relational, using a new `LinkedChildren` table instead of serialized child lists. `OwnerId` and `PrimaryVersionId` are real GUID foreign keys, and `ExtraIds` has been dropped
- Many tuning migrations covering item counts, item names, type and clean name, latest items, image info, and primary version id
- Migration routines clean up existing data on first boot: duplicate music artists and people are merged, orphaned extras and external data are removed, incorrect owner relationships are repaired, and clean names, forced sort names, and series presentation keys are recomputed
- Heavy database tasks no longer run while a library scan is in progress
- Faster queries for Resume, Next Up, rewatching, Latest Items for music, playlists and collections, artist lookup, and item counts
- Item deletion is batched, which fixes "too many SQL variables" failures when deleting large numbers of items
- `jellyfin.db` can now be stored at a custom path

### Operations

- New `--mode` startup flag with `MediaServer`, `MigrateSystem`, and `SeedSystem`, allowing migrations or database seeding to be run without starting the server. This is useful for containerized and orchestrated deployments and for controlled upgrades
- The startup interface has been restyled and now shows version and activity information
- Disabled plugins are no longer re-enabled on restart
- Full system backups skip corrupt keyframe rows instead of failing

### Media and subtitles

- Subtitle writing now goes through SubtitleEdit, which is what avoids the SSA to ASS conversion and loss of styles
- External subtitles can be embedded into MKV when transcoding
- The subtitle extraction timeout is now configurable
- Client-rendered graphical subtitles are allowed during remux
- Fixes for races in concurrent subtitle conversion, cache invalidation when a subtitle is replaced, and ffmpeg hangs during extraction
- New `HlsAudioSeekStrategy` configuration option
- Trickplay: existing files are discovered during a scan, duplicates from interlaced video are fixed, invalid PTS values from containers are normalized, and the cache is cleaned up after a failure

### Live TV

- Live TV no longer returns unreachable "server-local" streaming URLs to clients
- XMLTV background images and episode thumbnails are now imported
- XMLTV guide imports skip programs whose data has not changed, using an ETag computed from the fields the server actually consumes, which makes repeat guide refreshes considerably cheaper. Other listings providers stay on the existing field-by-field update path

### Metadata and providers

- ListenBrainz is now bundled with the server and provides similar artist data with a selectable similarity algorithm
- TVDB provider IDs are supported for movies
- AudioDb artist search
- ReplayGain album gain is parsed
- MusicBrainz lookups are more resilient
- WEB-DL release tags are recognized in file names
- Hyphenated numbers in episode titles are no longer parsed as multi-episode files
- 3D format detection works when the tag is the last token of the path
- Person metadata refreshes are queued instead of blocking the request

## Transcoder

- New upstream version of FFmpeg 8.1
- Optimized CUDA transposing filter performance
- Optimized OCL scaling filter performance
- Optimized OCL tonemapping filter performance on Mali GPU
- Use EOTF from BT 2446 Method B for HLG tonemapping
- Fix potential A/V desync in HLS when transcoding video while remuxing audio
- Avoid SSA to ASS conversion and loss of styles
- Add spec-compliant dvh1 HLS variant for DoVi P5 for compatibility

## Web

* The Modern layout is now the default, the previous layout is now called Legacy
* Updated Music Videos view
* Updated Mixed Media view
* Updated Collections & Playlists view
* Updated Books view
* Add still watching prompt
* Add delay setting for photo slideshow
* Add caching of queries to indexed db for the tanstack query client for improved loading performance
* Add watch feature to log viewer
* Add ```,``` and ```.``` as controls to scrub frame-by-frame
* Add filters for audio and subtitle languages (modern layout only)
* Add Collections and playlist tab to all libraries 
* Add collections to item details page
* Replace libpgs with libbitsub and adds support for vobsub rendering
* Merge cards for crew with multiple roles

### Layout and themes

* All themes now derive from a shared base theme built on CSS variables, including Dark, Light, WMC, Blue Radiance, Apple TV, and Purple Haze. Custom themes may need to be adjusted
* The library toolbar has been merged into the app bar, with a sticky library header and design polish throughout the library
* Custom links can be added to the Modern layout
* The screensaver time setting is now available in the Modern layout

### Libraries and browsing

* Collections and folders tabs for book libraries, and a folder view in the Modern home videos layout
* Default tab options for Home Videos and Photos libraries
* Studio search, and an extended Studios tab
* Play All and Shuffle buttons on the series library. Both are disabled rather than hidden when no items are available
* Improved Upcoming view
* Sorting and filtering on the Activity page
* A Reset Filters button in the filter dropdown
* Folders can be marked as played
* TV show creators are shown on item details
* Similarity providers can be configured per library
* Pagination controls are hidden when paging is disabled

### Playback

* The playback info overlay is more compact and shows more detail
* Chapter names are shown in the OSD slider bubble
* Bitrate detection now runs in web
* Dolby Vision in MKV on webOS 25 and newer
* AV1 fMP4 stream copy on TV clients
* Direct play of anamorphic video on Tizen, and loosened anamorphic restrictions for browser device profiles
* On iOS, background playback continues when the screen is turned off, and audio normalization is disabled to fix pitch and speed issues
* libbitsub updated to v1.11.0 with an HLS offset fix
* The screensaver is suppressed while viewing photos or reading

### TV and remote

* Game controller navigation fixes, and the gamepad repeat rate is no longer tied to framerate
* Keyboard controls work on non-Latin keyboard layouts, with additional fixes for older browsers
* Rewind and FastForward play state commands are handled
* SyncPlay menu update, and the SyncPlay ping is now reported to the server
* Focused and checked checkbox styling in the TV layout

### Under the hood

* WebSockets have been migrated to SDK subscriptions
* The React and TypeScript migration continues with the libraries, Live TV, and networking pages, and the dashboard user pages now use the TS SDK
* TanStack Query now backs user settings and home screen sections, and the query cache is cleared when the server restarts

### Notable fixes

* Blurry card images on high DPI displays, and card image sizes are rounded up
* Duplicate `/socket` connections
* Login loop, connecting to the wrong server when several are configured, and native shell server selection when signing out
* An invalid request for all items on page load
* The Live TV default landing tab
* Holding and dragging on media no longer activates multi-select
* A warning is shown before restoring a version, a warning is shown when starting a backup while a scan is running, and a library scan starts automatically when folders are added to a library

## Security

Server:

* Path validation has been added to the legacy HLS segment endpoints and to the plugin image endpoint, so a requested file must resolve inside the transcode directory
* Path traversal hardening has been extended to the image and plugin endpoints and to username path handling, building on the fixes released in 10.11.x
* The startup wizard can no longer be re-run without authentication on a misconfigured server
* Unsafe plugin package names are rejected by the plugin installer
* Parental filtering is enforced on additional endpoints, playlist visibility has been corrected, non-admin access to additional parts has been fixed, and people are exempt from the allowed tags visibility check

Web:

* Cross-site scripting via person roles
* Auth parameters are encoded when creating API clients
* The login disclaimer only allows common link protocol schemes

## Books

Books have often taken a backseat in favor of video playback in Jellyfin, but this should no longer be the case.
We have started a concerted effort to improve book support across the API and our official clients.
eBook and comic support is still maturing, but the ODPS plugin allows for direct access from a wide range of popular self-hosted programs.
Correspondingly, contributions in any repository are extremely welcome from the wider community.
That includes server improvements, documentation changes, and third-party clients for book playback.
A combination of eBook, comic, and audiobook support is available on the following clients.

Official: Web, iOS, Android, Desktop, Roku, Kodi, JMP
Community: JellyBook, Symfonium, Jellium, Plappa

One notable omission from the server is book series as unique entities, which didn't make the cut for this release.
If you would like to bridge the gap until they are added, feel free to use the [Folio](https://github.com/dkanada/jellyfin-plugin-folio) plugin to display them as collections.
It functions very similar to the [TMDb Box Sets](https://github.com/jellyfin/jellyfin-plugin-tmdbboxsets) plugin but only applies to eBooks.

Another in-flight feature is audiobook chapters, which are only available from the API at present.
Luckily, this means client support is now possible, so you should see them appear in your favorite audiobook client before our next server release.

> NOTE: The Bookshelf plugin has been deprecated and its features have been merged into server or extracted into the ComicVine and GoogleBooks providers.

### Server Changes

* Bookshelf has been split into separate GoogleBooks and ComicVine providers
* Local book parsing has been improved and is available without plugins
    * Book metadata is extracted directly from OPF and ComicInfo files or ComicBookInfo comments
    * External covers are now supported for audiobook files
    * Posters are generated for EPUBs and all supported comic archives
    * Name, index, year, and series are parsed from book filenames
    * Both volume and chapter will be available in the API when present in comic filenames
    * Page counts are extracted from comic archives and PDFs
    * Creator names from OPF data are normalized to a common format
* A new OpenLibrary plugin has been created for metadata and images
* ISBN external IDs and links are supported
* Chapters are now extracted from audiobooks

### Web Changes

* Modern book library layout has been added with view types and paging
* Books display information about their authors and vice versa
* Playback interface has been redesigned and standardized across all book types
* Progress indicator is enabled again for supported eBooks
* Sorting books by index number, release date, etc is now available
* Font size selection has been improved for EPUB files
* Background audiobook playback is working on iOS devices
* Authors, collections, and folders tabs have been added to book libraries, and audiobooks appear under authors
* Fullscreen behavior is unified across all book players, and PDFs support swipe navigation

## Developers

### API Changes

The API no longer allows the use of deprecated authorization mechanisms by default.
Clients and tooling need to migrate if they haven't done so already. See https://github.com/jellyfin/jellyfin/pull/15559 for details.

There have been a number of other changes to the SDK libraries and API as part of an ongoing effort to better document the API for client use.
Please note the following with regards to API support.
A full explanation of our policy for API changes will be added to the developer documentation in the coming months.

- If an endpoint isn't listed in the OpenAPI specification it should not be used by clients.
    - There are certain endpoints that are still exposed for legacy reasons despite being excluded from the OpenAPI spec.
    - These can be removed in any major release without warning
- If an endpoint or parameter is marked as obsolete in the OpenAPI specification it should not be used by clients.
    - Same explanation as above.
- As a general rule, any deprecations will be marked as such for an entire (major) release cycle before the deprecated endpoint or parameter is liable for removal.

Behavior changes clients should be aware of:

- `GetItems` is now asynchronous and applies `recursive` when filters are requested, limited to requests that include `includeItemTypes`. The same query can return a different result set than it did on 10.11
- `ItemByName` responses are restricted and people are deduplicated
- Newly obsolete but still functional, with replacements:
    - `GetTrailers` -> use `GetItems` with `includeItemTypes=Trailer`
    - `GetArtists` and `GetAlbumArtists` -> use `GetPersons`
    - `GetArtistByName` -> use `GetPerson`
    - `GetMusicGenre` -> use `GetGenre`
    - `GetInstantMixFromMusicGenreById` and `GetInstantMixFromMusicGenreByName` -> use `GetInstantMixFromItem`
    - `GetStartupConfiguration`, `UpdateInitialConfiguration`, and `SetRemoteAccess` -> use the configuration endpoints
    - `GetRecordingsSeries`
    - `UserDto.HasPassword` is marked obsolete and no longer provides useful information
- The HLS controllers are hidden from the specification

### Platform

- The server now targets .NET 10. Plugins have to be retargeted and rebuilt
- Swashbuckle has been updated to v10, which changes the generated OpenAPI document, so SDKs need to be regenerated
- jellyfin-web now builds with Node 24 LTS and npm 11

### Plugin changes

- `ISearchEngine` has been replaced by `ISearchManager`, and `SearchEngine` has been replaced by `SearchManager` together with `SqlSearchProvider`
- Removed: `NowPlayingQueueFullItems`, `DtoExtensions.AddClientFields`, `Jellyfin.Extensions.AlphanumericComparator`, the `ISubtitleWriter` family of subtitle writers, and `SubtitleOptions` with `SubtitleConfigurationFactory`
- `ServerConfiguration.EncoderPreset` is no longer nullable
- `IAuthenticationProvider.HasPassword` has been removed
- `IPasswordResetProvider.StartForgotPasswordProcess` takes the entered username and a nullable user
- `IUserManager`: the `Users` and `UsersIds` properties are now the `GetUsers` and `GetUsersIds` methods, and `RenameUser`, `ResetPassword`, and `ChangePassword` take a user id instead of a `User`. `GetFirstUser` has been added
- Several `IItemRepository` members moved to the new services: item saving and deletion and `UpdateInheritedValues` to `IItemPersistenceService`, counts to `IItemCountService`, and Next Up series keys to `INextUpService`
- `IPeopleRepository.GetPeople` and `ILibraryManager.GetPeopleItems` return a `QueryResult`, and `IDtoService.GetBaseItemDtos` and `ILibraryManager.DeleteItemsUnsafeFast` have new signatures
- `IDirectoryService.GetFilePaths` no longer takes a `sort` argument, and the `IPathManager` subtitle and attachment path getters are now nullable

### New plugin APIs

This release adds several extension points that plugins could not hook into before.

- **Search providers.** Plugins can now take part in search itself rather than only in metadata lookup. `ISearchProvider` exposes `Name`, `Type`, `Priority`, and `CanSearch(SearchProviderQuery)`, with `IInternalSearchProvider` for providers that search the local library and `IExternalSearchProvider` for providers that stream `SearchResult` items from a remote service. Providers are registered through `ISearchManager.AddParts` and are consulted in priority order, so a plugin can extend or take over from the built-in `SqlSearchProvider`
- **Similarity and recommendation providers.** `ISimilarItemsProvider` is split inherited by `ILocalSimilarItemsProvider`, `IRemoteSimilarItemsProvider`, and `IBatchLocalSimilarItemsProvider`, each with a generic variant so a provider can declare the item type it handles. Providers are selected and ordered per library through `LibraryOptions.SimilarItemProviders` and `SimilarItemProviderOrder`, and `ISimilarItemsManager` also pulls movie recommendations. The bundled ListenBrainz provider is built on this
- **Comic metadata providers.** `IComicProvider` (`ReadMetadata` and `HasItemChanged`) lets a plugin supply comic metadata alongside the built-in ComicInfo and ComicBookInfo readers
- **Chapters for any item type.** `IChapterManager.SaveChapters` now takes a `BaseItem` rather than a `Video`, and gained a `Supports(BaseItem)` check. This is what makes audiobook chapters possible, and it lets plugins save chapters for non-video items
- **Password resets for unknown users.** `IPasswordResetProvider.StartForgotPasswordProcess` now receives the entered username along with a nullable user, so a provider can handle a request for a username the server does not know or hand the reset off to an external provider
- **Media segment cleanup.** `IMediaSegmentProvider.CleanupExtractedData` is called when an item's data is pruned, so segment providers can remove their own extracted files
- **Schedules Direct.** `ISchedulesDirectService` exposes available countries, service availability, and the image daily limit state, so Live TV plugins no longer need to reimplement them. `ITunerHostManager.DeleteTunerHost` allows removing a tuner
- **Alternate versions and linked children.** Now that linked children are relational, `ILibraryManager` exposes `ResolveAlternateVersion`, `GetLocalAlternateVersionIds`, `GetLinkedAlternateVersions`, `GetItemIdsWithAlternateVersions`, and `UpsertLinkedChild`. Plugins that manipulated version links through serialized item data need to move to these
- **Batch APIs for bulk work.** `IUserDataManager` gained `GetUserDataBatch`, `GetResumeUserData`, `GetResumeUserDataBatch`, and `ResetPlaybackStreamSelections`. `ILibraryManager` gained `GetPeopleByItems`, `GetPeopleNamesByItems`, and `GetNextUpEpisodesBatch`. `IItemCountService` offers batched child and played/total counts
- **Localization.** `ILocalizationManager.GetServerLocalizedString` and `GetLanguageDisplayName` let plugins localize against the server locale
- `ICollectionManager.GetCollectionsContainingItem` backs the Included In feature, and `IPlaylistManager.AddItemToPlaylistAsync` takes a position so items can be inserted at the top of a playlist

`IHasEmbeddedImage` is also new, but it is only for plugins compiled into the server; external plugins should keep declaring their image with `imagePath` in `meta.json`.

### TLS Configuration

In the previous release notes 10.11.0 we announced the deprecation of the built-in TLS certificate handling for this version. This change has been postponed to a future version.

---

Discuss this release further [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-12-0).

## Changelog (460)

### 🔒 Security
* Potential FFmpeg argument injection via unescaped subtitle file path [[GHSA-wwwm-px48-fpvq](https://github.com/jellyfin/jellyfin/security/advisories/GHSA-wwwm-px48-fpvq)]
### 🌟 Highlights
* Implement multiple versions for episodes. [PR #16828], by @Shadowghost
* Disable legacy authorization methods by default [PR #15559], by @nielsvanvelzen
### 🏗️  Enhancements
* Fix movie recommendations [PR #16856], by @Shadowghost
* Have device deletion take list of ids [PR #12834], by @LePips
* Allow tmdb as an alias for tmdbid provider id [PR #16433], by @theguymadmax
* Fix EPG issues [PR #16220], by @Shadowghost
* Add CACHEDIR.tag support [PR #16478], by @Shadowghost
* Remove global subtitle configuration [PR #14957], by @KGT1
* Fix: normalize punctuation when computing CleanName so searches without punctuation match (closes #1674) [PR #14879], by @audrey-inglish
* refactor(StreamInfo): reorganize subtitle URL logic and conditions [PR #13977], by @sususu98
### 📈 General Changes
* Fix Blu-ray multi-angle concat generation [PR #17824], by @Raspberry-Monster
* Expose optimized ItemCounts for byName items [PR #17821], by @Shadowghost
* Only download missing plugin images [PR #17820], by @Shadowghost
* Apply the resize sharpening kernel directly instead of via SKImageFilter [PR #17775], by @slevin-7
* Share played state across alternate versions [PR #17816], by @Shadowghost
* Fix TMDb search result ranking [PR #17819], by @Shadowghost
* Fix TMDb recommendations [PR #17810], by @Shadowghost
* Better handle timeouts on plugin operations [PR #17794], by @Shadowghost
* Don't dispose application singletons after running a code migration [PR #17791], by @Shadowghost
* Enforce dolby vision transfer check [PR #17806], by @gnattu
* Fix items being lost from the refresh queue and bound the directory service caches [PR #17763], by @Shadowghost
* Fix handling of unordered multi-episode NFOs [PR #17805], by @Shadowghost
* Optimize database after migrations [PR #17786], by @Shadowghost
* Bound change batches during a scan; keep ffprobe and image saves from failing [PR #17762], by @Shadowghost
* Fix PGS subtitles for BDMV with TrueHD [PR #17674], by @Oggeb1
* Probe .idx instead of .sub for external VobSub subtitle language detection [PR #17746], by @kfarnung
* Drop SyncPlay requests from sessions that left the group [PR #17799], by @fmarcac
* Fix Live TV HLS playback: bogus audio encoder and unplayable direct played manifests [PR #17768], by @Shadowghost
* Fix crash when SyncPlay shuffle mode is set to sorted twice [PR #17796], by @fmarcac
* Fix SyncPlay active session counter leaking on rejoin [PR #17800], by @fmarcac
* Fix unit mismatch in the SyncPlay resume delay floor [PR #17798], by @fmarcac
* Add comprehensive logging for post scan tasks [PR #17767], by @Shadowghost
* Fix UI stalls caused by large tag and genre sets [PR #17757], by @felixfoertsch
* Bound the TMDb response cache so a library scan cannot fill it without limit [PR #17764], by @Shadowghost
* fix: return fallback gracefully when requested fallback font is missing [PR #17761], by @zerafachris
* Fix people and artist validator creation and deletion handling [PR #17756], by @Shadowghost
* Add progress logging to data migrations [PR #17743], by @Shadowghost
* Enforce reliable processing order in PeopleValidationTask [PR #17750], by @Shadowghost
* Fix recursive handling for LinkedChildren [PR #17752], by @Shadowghost
* Fix ListenBrainz settings and similar item defaults [PR #17748], by @Shadowghost
* Fix item counts on the by-name endpoints [PR #17724], by @Shadowghost
* Enforce permissions on similar items [PR #17729], by @Shadowghost
* Fix formatting and test [PR #17744], by @Shadowghost
* Filter search candidates by user access in a single query [PR #17739], by @Shadowghost
* Support anime provider ids on season folders [PR #17731], by @Shadowghost
* Count a season's episodes by the season they belong to [PR #17735], by @Shadowghost
* Fix ParentId for episodes in virtual seasons [PR #17719], by @theguymadmax
* Persist the refresh stamp so the people task stops redoing its work [PR #17709], by @Shadowghost
* Fix children count on virtual items [PR #17718], by @Shadowghost
* Delete credits nothing maps to and bound item-by-name folder names [PR #17715], by @Shadowghost
* Build a TMDb series cast from the aggregated credits [PR #17716], by @Shadowghost
* Stop deriving user view ids from their localized name [PR #17714], by @Shadowghost
* Fix IsPlayed and IsUnplayed sorting for shows and collections [PR #17713], by @LTe
* Say which image and item failed instead of logging a blank path [PR #17711], by @Shadowghost
* Fix OMDB People handling [PR #17710], by @Shadowghost
* Fix person metadata not being fetched on demand or by the people task [PR #17702], by @Shadowghost
* Fix series merging leaking across libraries and under-counting merged children [PR #17693], by @Shadowghost
* Fix English metadata blocking localized providers ranked below it [PR #17619], by @Shadowghost
* Look up people by item via the credit map instead of a full scan [PR #17700], by @Shadowghost
* Mark breakOnNonKeyFrames as XMLIgnore [PR #17698], by @Shadowghost
* Fall back to the ancestor filter when a view has no top parents [PR #17691], by @Shadowghost
* Safeguard against invalid provider ids [PR #17584], by @Shadowghost
* Optimize query helper memory [PR #17607], by @Shadowghost
* Allow direct play for HDHomeRun Live TV tuners [PR #17682], by @theguymadmax
* Fix latest items for mixed libraries [PR #17678], by @theguymadmax
* Stop user updates from orphaning permission and preference rows [PR #17645], by @Shadowghost
* More resilient MusicBrainz lookup [PR #17670], by @Shadowghost
* Use client-reported position for idle playback cleanup [PR #17631], by @itsb
* Fix GitHub URL typo in CONTRIBUTORS [PR #17659], by @FirmaSpring
* Fix SQLite variable limit in child count batches [PR #17658], by @martin-77
* Prevent orphaned user permissions and preferences [PR #17643], by @m0g3r
* Fix large playlist persistence with WhereOneOrMany [PR #17655], by @martin-77
* Fix other two unit test for localization of Artists in DE [PR #17637], by @IDisposable
* Recognize WEB-DL release tags in video names [PR #17636], by @st7105
* Fix unit test for localization of Artists in DE [PR #17633], by @IDisposable
* Fix FindArtists [PR #17604], by @theguymadmax
* Fix EF core designer drifts [PR #17570], by @Shadowghost
* Fix missing ItemRemoved events and search fallback after access filtering [PR #17579], by @Shadowghost
* Fix PersonTypes not applied when filtering by person [PR #17597], by @theguymadmax
* Fix master build [PR #17599], by @Shadowghost
* Fix assemblies [PR #17582], by @Shadowghost
* Bugfix: #17547 | Batching MediaSourceCount into one call [PR #17576], by @obiwantoby
* fix: bound remote provider pagination [PR #17590], by @TOomaAh
* fix: correct IsAiring negation to exclude airing items [PR #17588], by @TOomaAh
* Stop image endpoints from upscaling beyond the source resolution [PR #17569], by @vavallee
* Cleanup and simplify query helpers [PR #17563], by @Shadowghost
* Add warning that PessimisticLockBehavior is unsafe [PR #17560], by @IDisposable
* Batch people lookups when building item DTOs [PR #17571], by @obiwantoby
* fix(images): disambiguate progress overlay cache keys [PR #17492], by @GOvEy1nw
* Fix by-name endpoints reporting TotalRecordCount=0 next to a populated Items array [PR #17541], by @vdatanet
* Clear metadata provider cache when provider parts are registered [PR #17525], by @rlauuzo
* Delete old related info in bulk as late as possible in UpdateOrInsertItems [PR #17555], by @IDisposable
* Fix disabled plugins being re-enabled on restart [PR #17521], by @Shadowghost
* Fix captured (and discarded) Execute exceptions [PR #17559], by @IDisposable
* Speed up UpdateOrInsertItems for related information [PR #17554], by @IDisposable
* Switch SQLite connection Cache to Private [PR #17558], by @IDisposable
* Fix concurrent ffmpeg segment racing [PR #17536], by @gnattu
* Parse ReplayGain album gain field [PR #17315], by @Florin-Popescu
* Improve People deduplication, fix search and restrict ItemByName responses [PR #17466], by @Shadowghost
* Fix PCM audio transcoding to wav returning HTTP 500 and headerless output [PR #17537], by @vdatanet
* Revert "Refresh Live TV channel icons on every guide update." [PR #17549], by @theguymadmax
* Keep folder extras with the item that owns the folder [PR #17524], by @Shadowghost
* Only treat series and seasons as resumable folders [PR #17523], by @Shadowghost
* Degrade ForceKeepAlive logs to debug [PR #17528], by @Shadowghost
* Fix extras naming and version assignment [PR #17456], by @Shadowghost
* Allow client-rendered graphical subtitles during remux [PR #17512], by @altqx
* Use CleanName when sorting by name [PR #17503], by @theguymadmax
* Fix AdjacentTo being ignored on non-recursive item queries [PR #17486], by @Shadowghost
* Fix video version links being read from stale serialised item data instead of the LinkedChildren table [PR #17482], by @Shadowghost
* Fix Live TV returning unreachable "server-local" streaming URLs to clients. [PR #17298], by @WizardOfYendor1
* Add Tmdb missing episode provider [PR #17147], by @Shadowghost
* Fix storage info lookup for Windows [PR #17500], by @theguymadmax
* Skip SIDX in fMP4 HLS segments [PR #17501], by @alchemyyy
* Fix (Un)Played filter correctness and performance [PR #17463], by @Shadowghost
* Queue person metadata refresh instead of blocking the item request and fix ItemCounts [PR #17460], by @Shadowghost
* Reevaluate pending migrations after each one instead of per stage [PR #17455], by @Shadowghost
* Allow duplicate LinkedChildren for Playlists [PR #17416], by @Shadowghost
* Implement AudioDb artist search [PR #17424], by @Shadowghost
* Fix 3D format detection when the tag is the last token of the path [PR #17310], by @TowyTowy
* Fix missing collection folder posters after initial scans. [PR #16409], by @elio42
* Fix series merging [PR #17417], by @Shadowghost
* Reduce correlated subqueries to improve query performance [PR #17422], by @Shadowghost
* Fix hyphenated numbers in episode titles parsed as multi-episodes [PR #17442], by @Shadowghost
* Fix incorrect year on local trailers [PR #17399], by @Shadowghost
* remove ogg from video extensions since it should only be used for audio [PR #17437], by @dkanada
* Avoid NRE when sorting by user-dependent keys without a user [PR #17395], by @paoloantinori
* Skip ComicInfo parsing if none exists [PR #17423], by @Shadowghost
* Fix play queue index handling in SyncPlay [PR #17234], by @Eneo-org
* Apply cleaning logic on ForcedSortName [PR #17402], by @Shadowghost
* Check the "name" tag for audio/subtitle probe to fix MP4 not showing correctly - Fixes issue #17418 [PR #17419], by @rwebster85
* Drain stderr and stdout concurrently for encoder validation [PR #17430], by @gnattu
* perf: avoid unnecessary list allocation in CheckForIdlePlayback [PR #17411], by @mbastian77
* Match VobSub MKS subtitle profiles by container [PR #17227], by @altqx
* Improve language filters to only fetch language codes that match the requested items/libraries (follow up to #9787) [PR #16980], by @TheMelmacian
* fix: don't throw ArgumentNullException on partial UpdateItem payloads (#17366) [PR #17370], by @zerafachris
* Prevent unauthenticated re-run of the startup wizard on misconfiguration [PR #17369], by @Shadowghost
* Truncate ISO-639-2 language display names at first delimiter [PR #17160], by @854562
* Fix subtitle encoding for local files [PR #17281], by @Shadowghost
* Backport and extend path traversal fixes [PR #17368], by @Shadowghost
* fix: skip corrupt KeyframeData rows during full system backup [PR #17367], by @zerafachris
* Add XML docs to small model enums and remove CS1591 suppressions [PR #17376], by @mbastian77
* Exempt people from the allowed tags visibility check [PR #17377], by @mbastian77
* extract page count from archives and PDFs [PR #17311], by @dkanada
* Feat (fix) - Skip reprocessing program information when importing XMLTV EPG data [PR #16933], by @WizardOfYendor1
* Fix profile image being impossible to clear when its in-memory key is temporary [PR #17282], by @TowyTowy
* Fix: Fetch the correct row matching the most up to date file [PR #17320], by @jordanmichaelrushing
* Fix race condition in concurrent subtitle conversion [PR #17342], by @LTe
* Make RequestHelpers.GetOrderBy generic and reuse it in ActivityLogController [PR #17324], by @damienmeur
* Add additional attribute aliases and improve attribute detection [PR #17254], by @sjakub
* Fix SchedulesDirect image limit recognition [PR #17347], by @Shadowghost
* Sort trailers for TV Shows [PR #17204], by @theguymadmax
* Add TVDB provider ID support for movies [PR #17255], by @theguymadmax
* Fix artists being displayed with albums [PR #17252], by @theguymadmax
* Remove libpostproc check for ffmpeg version validation [PR #17384], by @gnattu
* Fix linked whitespace after image badges in `README.md` [PR #17382], by @kaunkrishna
* normalize common formats for creator names in OPF data [PR #17291], by @dkanada
* Keep authenticated user entity in sync with persisted login timestamps [PR #17302], by @ElianCodes
* Normalize invalid PTS from containers for Trickplay generation [PR #17304], by @nyanmisaka
* Fix Resume query performance [PR #17365], by @Shadowghost
* Add XML docs to small entity interfaces and remove CS1591 suppressions [PR #17375], by @mbastian77
* Fix Swagger UI auth docs (#12990) [PR #16910], by @cha5u5
* Prevent ffmpeg from hanging extracting subtitles [PR #17297], by @IDisposable
* Show production companies under TV Shows' Studios [PR #17246], by @Rant423
* Fix potential garbled text in FFmpeg logs on Windows [PR #17288], by @nyanmisaka
* Remove PlaybackPositionTicks from MediaSourceInfo [PR #17327], by @Shadowghost
* Fix format negotiation in hybrid SW decode and CUDA tonemap pipeline [PR #17334], by @nyanmisaka
* Fix Identify returning wrong images [PR #17151], by @theguymadmax
* Update season and episode SeriesName when renaming a series [PR #17326], by @theguymadmax
* Remove episode image override hack [PR #17280], by @Shadowghost
* Fix path transversal exposure in Plugins [PR #17191], by @IDisposable
* Revert setting default BaseItemKind for CollectionType [PR #17348], by @theguymadmax
* Add XML docs to small channel types and remove CS1591 suppressions [PR #17343], by @mbastian77
* Add XML docs to small session model types and remove CS1591 suppressions [PR #17344], by @mbastian77
* Add XML docs to small DLNA model types and remove CS1591 suppressions [PR #17340], by @mbastian77
* Add XML docs to provider lookup info types and remove CS1591 suppressions [PR #17339], by @mbastian77
* Add XML docs to DeviceId and remove CS1591 suppression [PR #17338], by @mbastian77
* Limit similar items to user accessible libraries [PR #17337], by @Shadowghost
* Fix max login attempts [PR #17274], by @theguymadmax
* Add Novel job mapping to the Writing department [PR #17248], by @theguymadmax
* Allow SeriesName to be editable from Item Metadata (books) [PR #17250], by @jordanmichaelrushing
* Fix additional parts for non-admins [PR #17266], by @Shadowghost
* Fix incorrect protocol used for subtitle charset detection [PR #17306], by @theguymadmax
* Check numeric rating value after splitting country code [PR #17273], by @theguymadmax
* support external images for audiobooks [PR #17287], by @dkanada
* Fix Greece parental ratings [PR #17268], by @theguymadmax
* Fix actor images not displayed until clicked [PR #16668], by @johnpc
* Don't throw on logout if session does not exist [PR #17228], by @Shadowghost
* Use InvariantCulture when parsing machine-generated dates [PR #17238], by @iderex
* Fixes for multi version handling [PR #17044], by @Shadowghost
* Fix parental rating lookup for multi-rating entries [PR #17239], by @theguymadmax
* Fix ghost entries when deleting library paths [PR #17231], by @theguymadmax
* Allow changing capitalization of usernames [PR #17229], by @Bond-009
* Fix folder view [PR #17222], by @theguymadmax
* Close sessions for lost WebSockets to prevent zombie SyncPlay groups [PR #17079], by @Eneo-org
* Fix Swedish rating [PR #17209], by @theguymadmax
* Fix NullReferenceException in GetStreamingState for closed live streams [PR #17206], by @zachhide
* Use Enumerable.LeftJoin for activity log user query [PR #17175], by @obrenoalvim
* Rework bitrate reporting [PR #17170], by @Shadowghost
* Fix Book collections speed issues [PR #15954], by @IDisposable
* Batch duplicate-cleanup deletes in merge migrations [PR #17162], by @Shadowghost
* Remove orphaned people [PR #17140], by @theguymadmax
* Reject unsafe plugin package names in installer [PR #17013], by @dfederm
* Use Convert.ToHexStringLower for Schedules Direct password hash [PR #17174], by @obrenoalvim
* Live TV: re-fetch channel icons on guide refresh [PR #16914], by @danieltutuianu
* Revamp startup UI for visual style and usability [PR #17154], by @joshuaboniface
* Fix localization lookup [PR #17187], by @Shadowghost
* Fix embedded lyrics not updating on replace all refresh [PR #17134], by @theguymadmax
* Fix Live TV tuner not releasing [PR #17178], by @theguymadmax
* Don't run heavy DB tasks while scan is running [PR #17182], by @Shadowghost
* Fix local Comic book plugin registration [PR #17188], by @Shadowghost
* Fix too many SQL variables in DeleteItem for large batch deletes [PR #17153], by @joshuaboniface
* Fix Identify returning wrong results [PR #17146], by @theguymadmax
* Fix audio sample rate forced to 48 kHz for non-Opus codecs [PR #17090], by @moontwister
* Deprecate the redundant /Trailers endpoint [PR #17094], by @moontwister
* Skip parsing root-level folders in SeriesResolver [PR #17116], by @theguymadmax
* Fixed "Deleting media that is still being watched in SyncPlay results in errors" [PR #14935], by @pokreman06
* Fix series year lost during name parsing [PR #17112], by @theguymadmax
* Fix episode air date offset after initial scan [PR #17121], by @theguymadmax
* Follow native interoperability best practices [PR #17099], by @Bond-009
* improve book resolution from filename [PR #17087], by @dkanada
* Extend TranscodingReason reporting [PR #17106], by @Shadowghost
* Always apply recursive when filters are requested [PR #17088], by @Shadowghost
* Fetch TV Shows creators from TMDB [PR #17107], by @Rant423
* Replace usage of SharpCompress [PR #17089], by @Bond-009
* Fix AlbumIds filtering by Name instead of by Id [PR #17085], by @matt-teahan
* Add support for background images and episode thumbnails from XMLTV [PR #17077], by @SheaSmith
* Fix AudioDb album description not displayed for English (mirror of #16606) [PR #17081], by @Gadnief
* Fix duplicate key collision [PR #17083], by @theguymadmax
* Assign correct season info to new episodes [PR #17051], by @ivanjx
* Fix CleanName and CleanValue refresh [PR #17064], by @Shadowghost
* Fix duplicate trickplay images for interlaced videos [PR #17058], by @nyanmisaka
* migrate local comic providers to server codebase [PR #16444], by @dkanada
* Add code assistance section to PR template [PR #17054], by @nielsvanvelzen
* Prefer local alternate versions when deduplicating linked children [PR #17042], by @Shadowghost
* Media source handling fixes [PR #17041], by @Shadowghost
* Refresh live TV channel image when remapped (alt #7843) (fixes #7834) [PR #10841], by @Bond-009
* Implement search providers [PR #16121], by @Shadowghost
* fix(dto): prefer PlaylistsFolder primary image for playlists tiles [PR #16520], by @beateixeira04
* Fix xUnit1051 in UserManagerLockHelperTests [PR #17043], by @Shadowghost
* Update issue template version to 10.11.11 [PR #17035], by @theguymadmax
* Discover existing trickplay files on scan [PR #16945], by @Shadowghost
* Fix external data pruning on item deletion [PR #16941], by @Shadowghost
* Fix subtitle replacement not invalidating cache [PR #17028], by @Shadowghost
* Fix playlist visibility [PR #17025], by @Shadowghost
* Enforce parental filtering on additional endpoints [PR #17019], by @Shadowghost
* Prefer subtitle extension over codec [PR #16998], by @Bond-009
* Improve Merge Conflict Labeler [PR #17018], by @Bond-009
* Fix season unknown for flat TV structures [PR #16995], by @theguymadmax
* Make EncoderPreset non nullable [PR #17007], by @nyanmisaka
* Only default recursive to true if we have includeItemTypes [PR #16999], by @Shadowghost
* Extract attachments in one ffmpeg command when dumping [PR #16915], by @Shadowghost
* Fix incorrect list capacity [PR #16996], by @theguymadmax
* Trim tags [PR #16994], by @theguymadmax
* Fix recently added episode links and posters [PR #16967], by @Shadowghost
* Write subtitles using SubtitleEdit [PR #16805], by @Bond-009
* Re-disable legacy authorization methods by default [PR #16992], by @theguymadmax
* Only resolve symlinks on playback [PR #16965], by @Shadowghost
* Fix folders being identified as seasons in mixed libraries [PR #16259], by @theguymadmax
* Fix Schedules Direct API Error Codes [PR #16920], by @arazilsongweaver
* Fix similarity [PR #16942], by @Shadowghost
* Fix inaccessible artist when they exist in multiple libraries [PR #16977], by @theguymadmax
* Add support for VobSub subtitle streams [PR #16552], by @altqx
* Compare old file byte-by-byte to new stream [PR #16936], by @IDisposable
* Remove NowPlayingQueueFullItems from session DTOs [PR #16976], by @PCEWLKR
* Use ConfigureAwait(false) in CollectionController [PR #16953], by @PCEWLKR
* Fix CA2007 warnings in InstallationManager [PR #16946], by @jonesy827
* Add a collection API for `Included In` feature [PR #15516], by @XSAM
* Add new viewtypes options [PR #16177], by @theguymadmax
* Fix Merge Conflict Labeler #2 [PR #16963], by @Bond-009
* Fix A/V desync when resuming HLS with video transcode + audio copy [PR #16580], by @LTe
* Improve OriginalLanguage normalization and inheritance [PR #16829], by @Lampan-git
* Update issue template version to 10.11.10 [PR #16927], by @theguymadmax
* Fix inconsistent extradata generated by hevc_vaapi on AMD driver [PR #16913], by @nyanmisaka
* Backport: Fix/user manager collation [PR #16919], by @Bond-009
* fix: suppress repeated PriorityClass warning in MediaEncoder [PR #16872], by @psavarmattas
* Update issue template version to 10.11.9 [PR #16897], by @theguymadmax
* Add support for filtering playlists by parentId [PR #16893], by @Shadowghost
* Fix Merge Conflict Labeler [PR #16892], by @Bond-009
* Add CI format check [PR #15250], by @jakobkukla
* Reorder Migrations and fix failing migration [PR #16861], by @JPVenson
* Add support for filtering boxsets by parentId [PR #16882], by @Shadowghost
* Modernize version display in UI [PR #16862], by @JPVenson
* Fix integrated provider images [PR #16855], by @Shadowghost
* Use --batch --yes for installing jellyfin keyring in devcontainer [PR #16878], by @IDisposable
* Embed external subtitles into MKV when transcoding [PR #16448], by @LTe
* fix: write livetv recording NFO dateadded as UTC [PR #16863], by @tayfun-akguc
* Misc fixes [PR #16837], by @Shadowghost
* fix: add null check for non-existent program in GetProgram [PR #16858], by @BrunoSync
* Fix CA1819 warnings in ChannelFeatures by using IReadOnlyList [PR #16853], by @jtvhd6
* Set max rating for splashscreen to 13 [PR #16852], by @theguymadmax
* New filters for audio and subtitle languages [PR #9787], by @TheMelmacian
* Implement similarity providers [PR #15970], by @Shadowghost
* Add Accept-Language header support and cleanup translations [PR #16488], by @Shadowghost
* Update log for user session related concurrency update fails [PR #16835], by @JPVenson
* return music artists from person endpoints [PR #16721], by @dkanada
* Reference correct .NET version in README [PR #16831], by @Bond-009
* consolidate OpenAPI categories and deprecate startup routes [PR #16757], by @dkanada
* Safeguard against invalid GUIDs [PR #16813], by @Shadowghost
* Use SortName when sorting by name [PR #16804], by @Shadowghost
* Suppress CA2213 false positive on ApplicationHost._pluginManager (#2149) [PR #16792], by @Crystora
* Print warning on invalid Subnets in Network/Proxy configuration [PR #16793], by @Shadowghost
* Add videoRotation profile condition [PR #16803], by @nyanmisaka
* Fix artist duplicates [PR #16807], by @Shadowghost
* IOException with STRM HTTP URLs [PR #16290], by @benbenmoss
* Fix Segment Provider Configuration [PR #16798], by @Shadowghost
* Fix CA1051 and CA1815 warnings, Change public fields to auto properties [PR #14847], by @tjwalkr3
* Add OriginalLanguage as option to PreferredAudioLanguage [PR #12579], by @Lampan-git
* Switch to new version scheme [PR #16758], by @Shadowghost
* fix person type exclusion in api response [PR #16784], by @dkanada
* Fix MusicBrainz test. [PR #16789], by @IDisposable
* Parse provider IDs from season and episode folder/file names [PR #16472], by @IDisposable
* Fix Canadian rating and fallback to unrated if we have a CountryCode but no matching rating [PR #16328], by @Shadowghost
* Fix live stream consumer leak on negative PositionTicks [PR #16321], by @WizardOfYendor1
* Add startup mode to migrate or seed the database on cmd [PR #16319], by @JPVenson
* Remove DigitalOcean from sponsors section [PR #16788], by @theguymadmax
* Ignore season directories with no video for TV Shows [PR #16611], by @LmanTW
* Fix #16308: Community ratings not updating after changing .nfo file. [PR #16466], by @PERSONALPANCHIWIRIS
* Fix unique people response for query if no item ID is supplied [PR #16783], by @Shadowghost
* Fix subtitle save path [PR #16779], by @Shadowghost
* Move MusicBrainz Query client to plugin instance [PR #16780], by @Shadowghost
* Fix UserManager after EFcore refactor (backport #15368) [PR #16782], by @JPVenson
* Add the filename to exceptions in DeserializeFromFile() [PR #16246], by @lcorbasson
* Add different Slovak and Czech translation of Season for parsing [PR #16646], by @Biosias
* Remove unnecessary ToList calls in TrickplayManager [PR #16322], by @poytiis
* Fix rewatch query [PR #16778], by @Shadowghost
* Speed-up LatestItems for Music [PR #16756], by @Shadowghost
* Guard against null-overwrite of saved audio/subtitle track selections [PR #16769], by @llaforest
* Fix use of thread-unsafe List<T>.Sort() [PR #16777], by @gabeluci
* Keep legacy authorization enabled [PR #16754], by @nielsvanvelzen
* Fix dummy chapter handling for videos with a single chapter or short duration. [PR #16695], by @ExpctING
* Honor episode NFO season during metadata merge [PR #16702], by @itz4blitz
* Fix keyframe duration overshoot breaking playback [PR #16704], by @dyld-w
* Implement ignore rule caching [PR #16166], by @Shadowghost
* Fix Playlist and Boxset query, save and count performance [PR #16761], by @Shadowghost
* fix person TotalRecordCount when limit is applied [PR #16616], by @dkanada
* Fix triple digit episode number handling [PR #16475], by @Shadowghost
* Fix FFProbeVideoInfo downloading subtitles without considering internal streams [PR #16747], by @MBR-0001
* Query Performance Improvements [PR #16062], by @Shadowghost
* feat/audiobook_chapters [PR #16518], by @sevenrats
* Avoid SSA to ASS conversion and loss of styles [PR #16744], by @nyanmisaka
* fix: use symmetric 15s default for skip forward/backward lengths [PR #16739], by @tcsenpai
* hide HLS controllers and deprecate unused endpoints [PR #16715], by @dkanada
* Fix IPv6 prefixes not recognized as proxy [PR #16672], by @dwandw
* improve openapi endpoint categorization [PR #16698], by @dkanada
* Fix watched status resetting on re-watch [PR #15762], by @MSalman5230
* Upgrade to xunit v3 [PR #16666], by @Shadowghost
* fix: add image/jpg to MIME type extension lookup [PR #16658], by @jskoetsier
* Remove all JF contributors from Emby list [PR #16694], by @Bond-009
* Skip libraries without enabled subtitle providers in SubtitleScheduledTask [PR #16649], by @MBR-0001
* Include item path in provider error log messages [PR #16667], by @johnpc
* Enable jellyfin.db customized path [PR #15355], by @twsouthwick
* Update to Jellyfin.XmlTv 10.12.0-pre1 [PR #16659], by @Bond-009
* Set XmlTvProgram.IsLive [PR #8890], by @SenorSmartyPants
* Move rename command permission check to script [PR #11231], by @felix920506
* Added Tanzania countries.json [PR #14406], by @ewkonzo
* Don't allow library name with leading or trailing space [PR #13491], by @gnattu
* fix: retain subtitles spanning HLS segment boundaries [PR #16594], by @LiHRaM
* chore(ci): Add permissions grant [PR #13443], by @jsoref
* Fix artist metadata not being fetched on initial library scan [PR #16606], by @theguymadmax
* Fix in-process restart [PR #16482], by @Shadowghost
* add NameStartsWith and NameLessThan filters to Person search [PR #16619], by @dkanada
* Respect EnableSubtitleExtraction setting in subtitle delivery [PR #16380], by @LTe
* Fix language display for ISO 639-2-only codes (e.g. mul, und, mis, zxx) [PR #16567], by @shocklateboy92
* Fix HDR tonemapping for BDMV content [PR #16609], by @ddemarco5
* Fix FolderStorageInfo to show parent filesystem [PR #16456], by @joshuaboniface
* Don't spam debug log with items without rating [PR #16342], by @Bond-009
* Backport security fixes [PR #16577], by @Bond-009
* Update issue template version to 10.11.8 [PR #16573], by @theguymadmax
* Fix BoxSet parentId being ignored in item queries [PR #16490], by @theguymadmax
* Reverse check for track changed [PR #16501], by @bilbofroggins
* Add AlbumNormalizationGain field to BaseItemDto [PR #14745], by @HeroBrine1st
* add StartIndex and ParentId to person search [PR #16397], by @dkanada
* edit openapi files in place with sed [PR #16569], by @dkanada
* fix invalid workflow on openapi report job [PR #16561], by @dkanada
* Fix parental ratings not working on music albums [PR #16553], by @theguymadmax
* Fix UDP Auto-Discovery returning IPv6 for cross-subnet IPv4 requests [PR #15902], by @ZeusCraft10
* fix openapi report and publish workflows [PR #16556], by @dkanada
* Update issue template version to 10.11.7 [PR #16530], by @theguymadmax
* Add callback for segment data pruning to IMediaSegmentProvider [PR #16419], by @Shadowghost
* remove nested directory for openapi workflows [PR #16524], by @dkanada
* Cleanup trickplay cache dir on failure [PR #16365], by @Shadowghost
* Only set IsAvc for video streams [PR #16507], by @Bond-009
* split openapi workflows between pull request and merge [PR #16463], by @dkanada
* recognize underscore and dot separators for multi-version grouping [PR #16465], by @upscaylman
* fix: cap GetVideoBitrateParamValue at 400 Mbps [PR #16467], by @scheilch
* Add ignore patterns for Hungarian sample files [PR #16238], by @furdiburd
* More robust date handling in Library DB migration [PR #16474], by @Shadowghost
* Fix attachment extraction of files without video or audio stream [PR #16312], by @Shadowghost
* Add spec-compliant dvh1 HLS variant for Dolby Vision Profile 5 [PR #16362], by @NoFear0411
* Fix filename truncation when bracketed tags appear mid-filename [PR #16222], by @tyage
* fix crashes on devices that don't support ipv6 [PR #15841], by @JanzenJohn
* Fix int32 overflow in QSV rate-control parameter computation [PR #16376], by @scheilch
* Recognize ".m4b", ".m4a", ".aac", ".flac", ".mp3", and ".opus" as an audio-book formats [PR #15377], by @lousando
* include external IDs and URLs for book providers [PR #15593], by @dkanada
* Fix remote image language priority to prefer English over no-language [PR #16368], by @redinsch
* Respect library country code for parental ratings [PR #16388], by @theguymadmax
* Use generic Enum overloads to resolve CA2263 warnings [PR #16395], by @jaxx2104
* Return BadRequest when an invalid set of filters is given [PR #16398], by @Bond-009
* Fix ItemValues Type checks [PR #16160], by @Shadowghost
* Add missing ProducesResponseType(401) to QuickConnectController.InitiateQuickConnect [PR #16331], by @JuanCalderon-17
* Fix near-1:1 SAR values falsely flagged as anamorphic [PR #16318], by @NoFear0411
* Use artist images for music library thumbnail [PR #16240], by @theguymadmax
* AIFF support: add .aifc as audio file type, remove .aiff as image file type [PR #16274], by @ghost
* Update JetBrains logo link in README.md [PR #16323], by @anthonylavado
* Revise note on hosting web client for development [PR #16281], by @JPVenson
* Fix malformed query string in StreamInfo.ToUrl() causing 500 error via proxies [PR #16255], by @cosu
* Upgrade Swashbuckle to v10 [PR #16256], by @Shadowghost
* Mitigate pull_request_target privilege escalation [PR #16263], by @andrewrabert
* Fix episodes appearing in Season Unknown incorrectly and prevent unnecessary virtual season creation [PR #16236], by @theguymadmax
* TmdbSeriesProvider: Set ProductionYear field [PR #16144], by @DerMaddis
* Add moveToTop option to IPlaylistManager.AddItemToPlaylistAsync [PR #15138], by @kevgrig
* Fix: Add 'Kairon; IRSE!' to artist whitelist [PR #14709], by @loop95
* Fix container and updated [PR #16202], by @JPVenson
* Trim names and roles for people [PR #16181], by @theguymadmax
* Skip validation for empty landing preferences [PR #16178], by @theguymadmax
* Add curly brace and parentheses support for parsing attribute values [PR #14927], by @nileshp87
* Fix TMDB language handling: support full ISO 639-1 + ISO 3166-1 codes (e.g. zh-CN, zh-TW) [PR #16151], by @Daydreamer-riri
* Fix: Resolve CA1849 synchronous IO in EpubImageProvider [PR #16124], by @Gladtbam
* Remove some deprecated API members [PR #16110], by @nielsvanvelzen
* SessionManager: Log when playback is started [PR #15908], by @jpds
* extract local metadata from OPF and EPUB files [PR #15604], by @dkanada
* fix: prevent premature disposal of HTTP subtitle streams [PR #14809], by @lostb1t
* Update issue template version to 10.11.6 [PR #16059], by @theguymadmax
* Fix typos in XML documentation comments [PR #15997], by @vignesh1507
* Fix zh-CN subtitle language display [PR #15947], by @ZeusCraft10
* Update to .NET 10.0 [PR #15475], by @Bond-009
* Refactor HLS transcode seeking [PR #15926], by @abitofevrything
* fix: Handle unknown item types gracefully in DeserializeBaseItem [PR #15956], by @ZeusCraft10
* Add TrueHD and DTS codes string for HLS [PR #15959], by @nyanmisaka
* Fix KeyNotFoundException in CryptographyProvider when iterations parameter is missing [PR #15958], by @ZeusCraft10
* Fix API diff workflow [PR #15888], by @Shadowghost
* Optimize `StringHelper.FirstToUpper()` [PR #15916], by @stevenaw
* Upgrade Swashbuckle and fix OpenAPI spec [PR #15886], by @Shadowghost
* Fixed issue with ABI Compatability - Difference not completing [PR #15924], by @PeachesMLG
* Fix GET MetadataEditor ContentTypeOptions for mixed content [PR #15797], by @Smeagolworms4
* Add myself to CONTRIBUTORS.md [PR #15831], by @allmazz
* Fixed Multi Sort in New ActivityManager [PR #15820], by @bjorntp
* Update issue template version to 10.11.5 [PR #15798], by @theguymadmax
* Library: Async the SaveImages function [PR #15718], by @luigi311
* parse more information from book filenames [PR #15655], by @dkanada
* Optimize GetUniqueFlags<T>() [PR #15774], by @stevenaw
* Remove legacy API route middleware [PR #15669], by @nielsvanvelzen
* Proper pinning of SkiaSharp to prevent accidental updates [PR #15736], by @MarkCiliaVincenti
* avoid Take(0) when Limit == 0 [PR #14608], by @ghost
* Fix typo in CheckOrCreateMarker exception [PR #15341], by @Xinerki
* Add ability to sort and filter activity log entries [PR #15583], by @crobibero
* Locking cleaning [PR #15713], by @MarkCiliaVincenti
* Fix episodes showing up on recently added shows [PR #15433], by @theguymadmax
* Add subtitle extraction timeout configuration option [PR #15538], by @KarkaLT
* Add CPU to issue template [PR #15704], by @theguymadmax
* Remove special client behavior for API response fields [PR #15638], by @nielsvanvelzen
* Add milliseconds to default console output format [PR #15227], by @kevgrig
* Fix TV Series parsing containing only numbers. [PR #14824], by @CodyEngel
* Add support for more embedded metadata tags [PR #15437], by @allmazz
* Deprecate HasPassword property on UserDto [PR #14950], by @nielsvanvelzen
* Add version to StartupUI [PR #15246], by @JPVenson
* Add all 10.11 versions to issue template [PR #15565], by @anthonylavado
* Update Jellyfin Server version in issue template [PR #15398], by @dpieski
* Update CODEOWNERS to capture bump_version [PR #15236], by @joshuaboniface

### v12.0-rc7 (pre-release) - 2026-08-31
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc7

# :rocket: Jellyfin Server 12.0 RC7

We are pleased to announce the seventh release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc7).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc7` or `preview` tags.

## What's Changed (since [`v12.0-rc6`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc6))
* Fix children count on virtual items by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17718
* Fix ParentId for episodes in virtual seasons by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17719
* Support anime provider ids on season folders by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17731
* Count a season's episodes by the season they belong to by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17735
* Filter search candidates by user access in a single query by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17739
* Fix formatting and test by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17744
* Enforce permissions on similar items by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17729
* Fix item counts on the by-name endpoints by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17724
* Fix ListenBrainz settings and similar item defaults by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17748
* Fix recursive handling for LinkedChildren by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17752
* Enforce reliable processing order in PeopleValidationTask by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17750
* Add progress logging to data migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17743


**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc6...v12.0-rc7

### v12.0-rc6 (pre-release) - 2026-08-26
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc6

# :rocket: Jellyfin Server 12.0 RC6

We are pleased to announce the sixth release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc6).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc6` or `preview` tags.

## What's Changed (since [`v12.0-rc5`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc5))
* Update dependency z440.atl.core to 7.16.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17551
* Fix FindArtists by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17604
* Update Microsoft to 10.0.11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17615
* Fix unit test for localization of Artists in DE by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17633
* Fix other two unit test for localization of Artists in DE by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17637
* Recognize WEB-DL release tags in video names by @st7105 in https://github.com/jellyfin/jellyfin/pull/17636
* Update github/codeql-action action to v4.37.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17630
* Update dependency Microsoft.NET.Test.Sdk to 18.9.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17638
* Update dependency dotnet-ef to v10.0.11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17614
* Fix large playlist persistence with WhereOneOrMany by @martin-77 in https://github.com/jellyfin/jellyfin/pull/17655
* Fix SQLite variable limit in child count batches by @martin-77 in https://github.com/jellyfin/jellyfin/pull/17658
* Update Microsoft to 5.9.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17665
* Prevent orphaned user permissions and preferences by @m0g3r in https://github.com/jellyfin/jellyfin/pull/17643
* Fix GitHub URL typo in CONTRIBUTORS by @FirmaSpring in https://github.com/jellyfin/jellyfin/pull/17659
* Use client-reported position for idle playback cleanup by @itsb in https://github.com/jellyfin/jellyfin/pull/17631
* More resilient MusicBrainz lookup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17670
* Stop user updates from orphaning permission and preference rows by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17645
* Fix latest items for mixed libraries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17678
* Allow direct play for HDHomeRun Live TV tuners by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17682
* Fix GHSA-wwwm-px48-fpvq by @crobibero in https://github.com/jellyfin/jellyfin/pull/17685
* Optimize query helper memory by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17607
* Safeguard against invalid provider ids by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17584
* Fall back to the ancestor filter when a view has no top parents by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17691
* Mark breakOnNonKeyFrames as XMLIgnore by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17698
* Look up people by item via the credit map instead of a full scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17700
* Fix English metadata blocking localized providers ranked below it by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17619
* Fix series merging leaking across libraries and under-counting merged children by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17693
* Fix person metadata not being fetched on demand or by the people task by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17702
* Update dependency UTF.Unknown to 2.7.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17697
* Say which image and item failed instead of logging a blank path by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17711
* Fix OMDB People handling by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17710
* Fix IsPlayed and IsUnplayed sorting for shows and collections by @LTe in https://github.com/jellyfin/jellyfin/pull/17713
* Stop deriving user view ids from their localized name by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17714
* Build a TMDb series cast from the aggregated credits by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17716
* Delete credits nothing maps to and bound item-by-name folder names by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17715
* Persist the refresh stamp so the people task stops redoing its work by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17709

## New Contributors
* @st7105 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17636
* @martin-77 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17655
* @m0g3r made their first contribution in https://github.com/jellyfin/jellyfin/pull/17643
* @FirmaSpring made their first contribution in https://github.com/jellyfin/jellyfin/pull/17659
* @itsb made their first contribution in https://github.com/jellyfin/jellyfin/pull/17631

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc5...v12.0-rc6

### v12.0-rc5 (pre-release) - 2026-08-11
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc5

# :rocket: Jellyfin Server 12.0 RC5

We are pleased to announce the fifth release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc5).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc5` or `preview` tags.

## What's Changed (since [`v12.0-rc4`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc4))
* Degrade ForceKeepAlive logs to debug by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17528
* Only treat series and seasons as resumable folders by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17523
* Update github/codeql-action action to v4.37.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17493
* Update dependency SharpCompress to 0.50.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17507
* Keep folder extras with the item that owns the folder by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17524
* Revert "Refresh Live TV channel icons on every guide update." by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17549
* Fix PCM audio transcoding to wav returning HTTP 500 and headerless output by @vdatanet in https://github.com/jellyfin/jellyfin/pull/17537
* Improve People deduplication, fix search and restrict ItemByName responses by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17466
* Parse ReplayGain album gain field by @Florin-Popescu in https://github.com/jellyfin/jellyfin/pull/17315
* Fix concurrent ffmpeg segment racing by @gnattu in https://github.com/jellyfin/jellyfin/pull/17536
* Switch SQLite connection Cache to Private by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17558
* Speed up UpdateOrInsertItems for related information by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17554
* Fix captured (and discarded) Execute exceptions by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17559
* Fix disabled plugins being re-enabled on restart by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17521
* Delete old related info in bulk as late as possible in UpdateOrInsertItems by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17555
* Clear metadata provider cache when provider parts are registered by @rlauuzo in https://github.com/jellyfin/jellyfin/pull/17525
* Fix by-name endpoints reporting TotalRecordCount=0 next to a populated Items array by @vdatanet in https://github.com/jellyfin/jellyfin/pull/17541
* fix(images): disambiguate progress overlay cache keys by @GOvEy1nw in https://github.com/jellyfin/jellyfin/pull/17492
* Batch people lookups when building item DTOs by @obiwantoby in https://github.com/jellyfin/jellyfin/pull/17571
* Add warning that PessimisticLockBehavior is unsafe by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17560
* Cleanup and simplify query helpers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17563
* Stop image endpoints from upscaling beyond the source resolution by @vavallee in https://github.com/jellyfin/jellyfin/pull/17569
* fix: correct IsAiring negation to exclude airing items by @TOomaAh in https://github.com/jellyfin/jellyfin/pull/17588
* fix: bound remote provider pagination by @TOomaAh in https://github.com/jellyfin/jellyfin/pull/17590
* Fix assemblies by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17582
* Fix PersonTypes not applied when filtering by person by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17597
* Bugfix: #17547 | Batching MediaSourceCount into one call by @obiwantoby in https://github.com/jellyfin/jellyfin/pull/17576
* Fix master build by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17599
* Fix missing ItemRemoved events and search fallback after access filtering by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17579
* Fix EF core designer drifts by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17570

## New Contributors
* @vdatanet made their first contribution in https://github.com/jellyfin/jellyfin/pull/17537
* @Florin-Popescu made their first contribution in https://github.com/jellyfin/jellyfin/pull/17315
* @rlauuzo made their first contribution in https://github.com/jellyfin/jellyfin/pull/17525
* @GOvEy1nw made their first contribution in https://github.com/jellyfin/jellyfin/pull/17492
* @obiwantoby made their first contribution in https://github.com/jellyfin/jellyfin/pull/17571
* @vavallee made their first contribution in https://github.com/jellyfin/jellyfin/pull/17569
* @TOomaAh made their first contribution in https://github.com/jellyfin/jellyfin/pull/17588

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc4...v12.0-rc5

### v12.0-rc4 (pre-release) - 2026-08-02
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc4

# :rocket: Jellyfin Server 12.0 RC4

We are pleased to announce the fourth release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc4).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc4` or `preview` tags.

## What's Changed (since [`v12.0-rc3`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc3))
* Update github/codeql-action action to v4.37.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17398
* perf: avoid unnecessary list allocation in CheckForIdlePlayback by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17411
* Drain stderr and stdout concurrently for encoder validation by @gnattu in https://github.com/jellyfin/jellyfin/pull/17430
* Check the "name" tag for audio/subtitle probe to fix MP4 not showing correctly - Fixes issue #17418 by @rwebster85 in https://github.com/jellyfin/jellyfin/pull/17419
* Apply cleaning logic on ForcedSortName by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17402
* Fix play queue index handling in SyncPlay by @Eneo-org in https://github.com/jellyfin/jellyfin/pull/17234
* Skip ComicInfo parsing if none exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17423
* Avoid NRE when sorting by user-dependent keys without a user by @paoloantinori in https://github.com/jellyfin/jellyfin/pull/17395
* remove ogg from video extensions since it should only be used for audio by @dkanada in https://github.com/jellyfin/jellyfin/pull/17437
* Fix incorrect year on local trailers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17399
* Fix hyphenated numbers in episode titles parsed as multi-episodes by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17442
* Update dependency SharpCompress to 0.50.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17443
* Reduce correlated subqueries to improve query performance by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17422
* Fix series merging by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17417
* Fix missing collection folder posters after initial scans. by @elio42 in https://github.com/jellyfin/jellyfin/pull/16409
* Fix 3D format detection when the tag is the last token of the path by @TowyTowy in https://github.com/jellyfin/jellyfin/pull/17310
* Update dependency FsCheck.Xunit.v3 to 3.3.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17448
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.5.11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17459
* Update actions/stale action to v11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17461
* Implement AudioDb artist search by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17424
* Allow duplicate LinkedChildren for Playlists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17416
* Reevaluate pending migrations after each one instead of per stage by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17455
* Queue person metadata refresh instead of blocking the item request and fix ItemCounts by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17460
* Fix (Un)Played filter correctness and performance by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17463
* Skip SIDX in fMP4 HLS segments by @alchemyyy in https://github.com/jellyfin/jellyfin/pull/17501
* Fix storage info lookup for Windows by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17500
* Add Tmdb missing episode provider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17147
* Fix Live TV returning unreachable "server-local" streaming URLs to clients. by @WizardOfYendor1 in https://github.com/jellyfin/jellyfin/pull/17298
* Fix video version links being read from stale serialised item data instead of the LinkedChildren table by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17482
* Fix AdjacentTo being ignored on non-recursive item queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17486
* Use CleanName when sorting by name by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17503
* Allow client-rendered graphical subtitles during remux by @altqx in https://github.com/jellyfin/jellyfin/pull/17512
* Fix extras naming and version assignment by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17456

## New Contributors
* @rwebster85 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17419
* @paoloantinori made their first contribution in https://github.com/jellyfin/jellyfin/pull/17395
* @elio42 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16409
* @alchemyyy made their first contribution in https://github.com/jellyfin/jellyfin/pull/17501

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc3...v12.0-rc4

### v12.0-rc3 (pre-release) - 2026-07-22
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc3

# :rocket: Jellyfin Server 12.0 RC3

We are pleased to announce the third release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc3).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc3` or `preview` tags.

## What's Changed (since [`v12.0-rc2`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc2))
* Fix Book collections speed issues by @IDisposable in https://github.com/jellyfin/jellyfin/pull/15954
* Rework bitrate reporting by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17170
* Use Enumerable.LeftJoin for activity log user query by @obrenoalvim in https://github.com/jellyfin/jellyfin/pull/17175
* Fix NullReferenceException in GetStreamingState for closed live streams by @zachhide in https://github.com/jellyfin/jellyfin/pull/17206
* Fix Swedish rating by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17209
* Close sessions for lost WebSockets to prevent zombie SyncPlay groups by @Eneo-org in https://github.com/jellyfin/jellyfin/pull/17079
* Update Microsoft to 5.6.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17225
* Fix folder view by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17222
* Allow changing capitalization of usernames by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/17229
* Fix ghost entries when deleting library paths by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17231
* Fix parental rating lookup for multi-rating entries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17239
* Fixes for multi version handling by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17044
* Use InvariantCulture when parsing machine-generated dates by @iderex in https://github.com/jellyfin/jellyfin/pull/17238
* Don't throw on logout if session does not exist by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17228
* Fix actor images not displayed until clicked by @johnpc in https://github.com/jellyfin/jellyfin/pull/16668
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17220
* Fix Greece parental ratings by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17268
* support external images for audiobooks by @dkanada in https://github.com/jellyfin/jellyfin/pull/17287
* Check numeric rating value after splitting country code by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17273
* Fix incorrect protocol used for subtitle charset detection by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17306
* Fix additional parts for non-admins by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17266
* Allow SeriesName to be editable from Item Metadata (books) by @jordanmichaelrushing in https://github.com/jellyfin/jellyfin/pull/17250
* Update Microsoft by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17330
* Add Novel job mapping to the Writing department by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17248
* Fix max login attempts by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17274
* Update dependency dotnet-ef to v10.0.10 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17331
* Limit similar items to user accessible libraries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17337
* Add XML docs to DeviceId and remove CS1591 suppression by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17338
* Add XML docs to provider lookup info types and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17339
* Add XML docs to small DLNA model types and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17340
* Add XML docs to small session model types and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17344
* Add XML docs to small channel types and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17343
* Revert setting default BaseItemKind for CollectionType by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17348
* Update github/codeql-action action to v4.37.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17359
* Update actions/setup-dotnet action to v6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17354
* Fix path transversal exposure in Plugins by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17191
* Remove episode image override hack by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17280
* Update season and episode SeriesName when renaming a series by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17326
* Fix Identify returning wrong images by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17151
* Fix format negotiation in hybrid SW decode and CUDA tonemap pipeline by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/17334
* Remove PlaybackPositionTicks from MediaSourceInfo by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17327
* Fix potential garbled text in FFmpeg logs on Windows by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/17288
* Show production companies under TV Shows' Studios by @Rant423 in https://github.com/jellyfin/jellyfin/pull/17246
* Prevent ffmpeg from hanging extracting subtitles by @IDisposable in https://github.com/jellyfin/jellyfin/pull/17297
* Fix Swagger UI auth docs (#12990) by @cha5u5 in https://github.com/jellyfin/jellyfin/pull/16910
* Add XML docs to small entity interfaces and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17375
* Fix Resume query performance by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17365
* Normalize invalid PTS from containers for Trickplay generation by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/17304
* Keep authenticated user entity in sync with persisted login timestamps by @ElianCodes in https://github.com/jellyfin/jellyfin/pull/17302
* normalize common formats for creator names in OPF data by @dkanada in https://github.com/jellyfin/jellyfin/pull/17291
* Fix linked whitespace after image badges in `README.md` by @kaunkrishna in https://github.com/jellyfin/jellyfin/pull/17382
* Remove libpostproc check for ffmpeg version validation by @gnattu in https://github.com/jellyfin/jellyfin/pull/17384
* Update actions/setup-python action to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17386
* Fix artists being displayed with albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17252
* Add TVDB provider ID support for movies by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17255
* Fix SchedulesDirect image limit recognition by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17347
* Sort trailers for TV Shows by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17204
* Add additional attribute aliases and improve attribute detection by @sjakub in https://github.com/jellyfin/jellyfin/pull/17254
* Fix race condition in concurrent subtitle conversion by @LTe in https://github.com/jellyfin/jellyfin/pull/17342
* Make RequestHelpers.GetOrderBy generic and reuse it in ActivityLogController by @damienmeur in https://github.com/jellyfin/jellyfin/pull/17324
* Fix: Fetch the correct row matching the most up to date file by @jordanmichaelrushing in https://github.com/jellyfin/jellyfin/pull/17320
* Fix profile image being impossible to clear when its in-memory key is temporary by @TowyTowy in https://github.com/jellyfin/jellyfin/pull/17282
* Feat (fix) - Skip reprocessing program information when importing XMLTV EPG data by @WizardOfYendor1 in https://github.com/jellyfin/jellyfin/pull/16933
* extract page count from archives and PDFs by @dkanada in https://github.com/jellyfin/jellyfin/pull/17311
* Exempt people from the allowed tags visibility check by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17377
* Add XML docs to small model enums and remove CS1591 suppressions by @mbastian77 in https://github.com/jellyfin/jellyfin/pull/17376
* Update actions/checkout action to v7.0.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17391
* Update dependency SharpCompress to 0.50.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17317
* fix: skip corrupt KeyframeData rows during full system backup by @zerafachris in https://github.com/jellyfin/jellyfin/pull/17367
* Backport and extend path traversal fixes by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17368
* Fix subtitle encoding for local files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17281
* Truncate ISO-639-2 language display names at first delimiter by @854562 in https://github.com/jellyfin/jellyfin/pull/17160
* Prevent unauthenticated re-run of the startup wizard on misconfiguration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17369
* fix: don't throw ArgumentNullException on partial UpdateItem payloads (#17366) by @zerafachris in https://github.com/jellyfin/jellyfin/pull/17370
* Improve language filters to only fetch language codes that match the requested items/libraries (follow up to #9787) by @TheMelmacian in https://github.com/jellyfin/jellyfin/pull/16980
* Match VobSub MKS subtitle profiles by container by @altqx in https://github.com/jellyfin/jellyfin/pull/17227

## New Contributors
* @zachhide made their first contribution in https://github.com/jellyfin/jellyfin/pull/17206
* @Eneo-org made their first contribution in https://github.com/jellyfin/jellyfin/pull/17079
* @iderex made their first contribution in https://github.com/jellyfin/jellyfin/pull/17238
* @jordanmichaelrushing made their first contribution in https://github.com/jellyfin/jellyfin/pull/17250
* @mbastian77 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17338
* @cha5u5 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16910
* @ElianCodes made their first contribution in https://github.com/jellyfin/jellyfin/pull/17302
* @kaunkrishna made their first contribution in https://github.com/jellyfin/jellyfin/pull/17382
* @sjakub made their first contribution in https://github.com/jellyfin/jellyfin/pull/17254
* @damienmeur made their first contribution in https://github.com/jellyfin/jellyfin/pull/17324
* @TowyTowy made their first contribution in https://github.com/jellyfin/jellyfin/pull/17282
* @zerafachris made their first contribution in https://github.com/jellyfin/jellyfin/pull/17367
* @854562 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17160

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc2...v12.0-rc3

### v12.0-rc2 (pre-release) - 2026-06-28
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc2

# :rocket: Jellyfin Server 12.0 RC2

We are pleased to announce the second release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before its final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was. For more information, please see [the RC1 release notes](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1).

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests. You can also [view the Web side changelog here](https://github.com/jellyfin/jellyfin-web/releases/tag/v12.0-rc2).

**Note:** You **must** be on Jellyfin 10.10.7+ or 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail. Ensure you upgrade to one of these versions **first**!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process. You can leverage the (newly improved!) startup UI on your local network to see specific progress, or off-network to see general progress, by visiting the server URL in your web browser during startup.

**Note:** If you install the RC, you should **disable all external plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc2` or `preview` tags.

## What's Changed (since [`v12.0-rc1`](https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1))

* Fix too many SQL variables in DeleteItem for large batch deletes by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/17153
* Don't run heavy DB tasks while scan is running by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17182
* Fix local Comic book plugin registration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17188
* Fix Live TV tuner not releasing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17178
* Fix localization lookup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17187
* Fix embedded lyrics not updating on replace all refresh by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17134
* Revamp startup UI for visual style and usability by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/17154
* Use Convert.ToHexStringLower for Schedules Direct password hash by @obrenoalvim in https://github.com/jellyfin/jellyfin/pull/17174
* Live TV: re-fetch channel icons on guide refresh by @danieltutuianu in https://github.com/jellyfin/jellyfin/pull/16914
* Reject unsafe plugin package names in installer by @dfederm in https://github.com/jellyfin/jellyfin/pull/17013
* Batch duplicate-cleanup deletes in merge migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17162
* Remove orphaned people by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17140
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17176
* Update dependency Microsoft.NET.Test.Sdk to 18.7.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17167
* Update swashbuckle-aspnetcore monorepo to 10.2.3 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17141
* Update actions/checkout action to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/17131

## New Contributors
* @obrenoalvim made their first contribution in https://github.com/jellyfin/jellyfin/pull/17174
* @danieltutuianu made their first contribution in https://github.com/jellyfin/jellyfin/pull/16914

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v12.0-rc1...v12.0-rc2

### v12.0-rc1 (pre-release) - 2026-06-21
Source: https://github.com/jellyfin/jellyfin/releases/tag/v12.0-rc1

# :rocket: Jellyfin Server 12.0 RC1

We are pleased to announce the first release candidate preview release of Jellyfin 12.0! 

This is a **preview** release, intended for those interested in testing 12.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## A note about versioning

Starting with this release, we are **dropping the preceeding `10.` from our versioning**. Thus, `10.11.x` -> `[10.]12.x` = `12.x`. The reason is simple: at this point in the project, we don't envision a hard break in the API like we planned way back in the early days, and this version scheme was causing a lot of confusion amongst users about what a "major" release was.

Thus, we are now on two digits:

* The first digit is the major release. Expect signifiant changes between major releases. Do not ever auto-update to a new major release without first checking the release notes, and always take a backup of your server data and config before a major release upgrade.
* The second digit is the minor release. These are primarily bug and security fix releases, and do not introduce significant feature or functionality changes. You can, usually, safely auto-update between minor releases and should not need a full backup, but it is prudent just in case. You should also ALWAYS strive to run the latest point release as security fixes are embargo'd for at most 2 weeks after the release.

## What's new?

The main goal of this release has been performance. `10.11.0` dropped a **major** backend rewrite, and while it was broadly functional, it had a lot of rough edges. This release seeks to polish out most of those rough edges and bring better performance to all users.

There are many other small fixes, improvements, changes, and translations. [See our draft release notes here](https://notes.jellyfin.org/v12.0_release_notes) or below for the full list of pull requests.

**Note:** <del>You **must** be on Jellyfin 10.11.x (ideally, 10.11.11) before upgrading! If you are not, the upgrade will fail.</del> I have been informed that I was wrong here, and upgrades from 10.10.7 are also possible, same as 10.11.x!

**Note:** The initial load of Jellyfin 12.x will run a few migrations and will take several minutes. Please be patient and do not interrupt the process.

**Note:** If you install the RC, you should **disable all plugins** and reinstall using [the unstable plugin repository](https://jellyfin.org/docs/general/server/plugins/#official-jellyfin-plugin-repositories), or plugins may fail to load and cause unintended side effects.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `12.0-rc1` or `preview` tags.

## What's Changed (since `v10.11.x`)

* Update CODEOWNERS to capture bump_version by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/15236
* Update Jellyfin Server version in issue template by @dpieski in https://github.com/jellyfin/jellyfin/pull/15398
* Add all 10.11 versions to issue template by @anthonylavado in https://github.com/jellyfin/jellyfin/pull/15565
* Add version to StartupUI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/15246
* Disable legacy authorization methods by default by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/15559
* Deprecate HasPassword property on UserDto by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14950
* Add support for more embedded metadata tags by @allmazz in https://github.com/jellyfin/jellyfin/pull/15437
* Fix TV Series parsing containing only numbers. by @CodyEngel in https://github.com/jellyfin/jellyfin/pull/14824
* refactor(StreamInfo): reorganize subtitle URL logic and conditions by @sususu98 in https://github.com/jellyfin/jellyfin/pull/13977
* Add milliseconds to default console output format by @kevgrig in https://github.com/jellyfin/jellyfin/pull/15227
* Remove special client behavior for API response fields by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/15638
* Add subtitle extraction timeout configuration option by @KarkaLT in https://github.com/jellyfin/jellyfin/pull/15538
* Add CPU to issue template by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/15704
* Fix episodes showing up on recently added shows by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/15433
* Fix: normalize punctuation when computing CleanName so searches without punctuation match (closes #1674) by @audrey-inglish in https://github.com/jellyfin/jellyfin/pull/14879
* Locking cleaning by @MarkCiliaVincenti in https://github.com/jellyfin/jellyfin/pull/15713
* Add ability to sort and filter activity log entries by @crobibero in https://github.com/jellyfin/jellyfin/pull/15583
* Fix typo in CheckOrCreateMarker exception by @Xinerki in https://github.com/jellyfin/jellyfin/pull/15341
* avoid Take(0) when Limit == 0 in https://github.com/jellyfin/jellyfin/pull/14608
* Proper pinning of SkiaSharp to prevent accidental updates by @MarkCiliaVincenti in https://github.com/jellyfin/jellyfin/pull/15736
* Optimize GetUniqueFlags<T>() by @stevenaw in https://github.com/jellyfin/jellyfin/pull/15774
* Remove legacy API route middleware by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/15669
* parse more information from book filenames by @dkanada in https://github.com/jellyfin/jellyfin/pull/15655
* Library: Async the SaveImages function by @luigi311 in https://github.com/jellyfin/jellyfin/pull/15718
* Update issue template version to 10.11.5 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/15798
* Fixed Multi Sort in New ActivityManager by @bjorntp in https://github.com/jellyfin/jellyfin/pull/15820
* Add myself to CONTRIBUTORS.md by @allmazz in https://github.com/jellyfin/jellyfin/pull/15831
* Fix GET MetadataEditor ContentTypeOptions for mixed content by @Smeagolworms4 in https://github.com/jellyfin/jellyfin/pull/15797
* Fixed issue with ABI Compatability - Difference not completing by @PeachesMLG in https://github.com/jellyfin/jellyfin/pull/15924
* Upgrade Swashbuckle and fix OpenAPI spec by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/15886
* Optimize `StringHelper.FirstToUpper()` by @stevenaw in https://github.com/jellyfin/jellyfin/pull/15916
* Fix API diff workflow by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/15888
* Fix KeyNotFoundException in CryptographyProvider when iterations parameter is missing by @ZeusCraft10 in https://github.com/jellyfin/jellyfin/pull/15958
* Add TrueHD and DTS codes string for HLS by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/15959
* fix: Handle unknown item types gracefully in DeserializeBaseItem by @ZeusCraft10 in https://github.com/jellyfin/jellyfin/pull/15956
* Update to .NET 10.0 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/15475
* Refactor HLS transcode seeking by @abitofevrything in https://github.com/jellyfin/jellyfin/pull/15926
* Fix zh-CN subtitle language display by @ZeusCraft10 in https://github.com/jellyfin/jellyfin/pull/15947
* Fix typos in XML documentation comments by @vignesh1507 in https://github.com/jellyfin/jellyfin/pull/15997
* Update issue template version to 10.11.6 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16059
* fix: prevent premature disposal of HTTP subtitle streams by @lostb1t in https://github.com/jellyfin/jellyfin/pull/14809
* SessionManager: Log when playback is started by @jpds in https://github.com/jellyfin/jellyfin/pull/15908
* extract local metadata from OPF and EPUB files by @dkanada in https://github.com/jellyfin/jellyfin/pull/15604
* Remove some deprecated API members by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/16110
* Fix: Resolve CA1849 synchronous IO in EpubImageProvider by @Gladtbam in https://github.com/jellyfin/jellyfin/pull/16124
* Fix TMDB language handling: support full ISO 639-1 + ISO 3166-1 codes (e.g. zh-CN, zh-TW) by @Daydreamer-riri in https://github.com/jellyfin/jellyfin/pull/16151
* Add curly brace and parentheses support for parsing attribute values by @nileshp87 in https://github.com/jellyfin/jellyfin/pull/14927
* Skip validation for empty landing preferences by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16178
* Trim names and roles for people by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16181
* Fix container and updated by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16202
* Fix: Add 'Kairon; IRSE!' to artist whitelist by @loop95 in https://github.com/jellyfin/jellyfin/pull/14709
* Add moveToTop option to IPlaylistManager.AddItemToPlaylistAsync by @kevgrig in https://github.com/jellyfin/jellyfin/pull/15138
* TmdbSeriesProvider: Set ProductionYear field by @DerMaddis in https://github.com/jellyfin/jellyfin/pull/16144
* Fix episodes appearing in Season Unknown incorrectly and prevent unnecessary virtual season creation by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16236
* Mitigate pull_request_target privilege escalation by @andrewrabert in https://github.com/jellyfin/jellyfin/pull/16263
* Upgrade Swashbuckle to v10 by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16256
* Fix malformed query string in StreamInfo.ToUrl() causing 500 error via proxies by @cosu in https://github.com/jellyfin/jellyfin/pull/16255
* Revise note on hosting web client for development by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16281
* Update JetBrains logo link in README.md by @anthonylavado in https://github.com/jellyfin/jellyfin/pull/16323
* AIFF support: add .aifc as audio file type, remove .aiff as image file type in https://github.com/jellyfin/jellyfin/pull/16274
* Use artist images for music library thumbnail by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16240
* Fix near-1:1 SAR values falsely flagged as anamorphic by @NoFear0411 in https://github.com/jellyfin/jellyfin/pull/16318
* Add missing ProducesResponseType(401) to QuickConnectController.InitiateQuickConnect by @JuanCalderon-17 in https://github.com/jellyfin/jellyfin/pull/16331
* Fix ItemValues Type checks by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16160
* Return BadRequest when an invalid set of filters is given by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16398
* Use generic Enum overloads to resolve CA2263 warnings by @jaxx2104 in https://github.com/jellyfin/jellyfin/pull/16395
* Respect library country code for parental ratings by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16388
* Fix remote image language priority to prefer English over no-language by @redinsch in https://github.com/jellyfin/jellyfin/pull/16368
* Recognize ".m4b", ".m4a", ".aac", ".flac", ".mp3", and ".opus" as an audio-book formats  by @lousando in https://github.com/jellyfin/jellyfin/pull/15377
* include external IDs and URLs for book providers by @dkanada in https://github.com/jellyfin/jellyfin/pull/15593
* Fix int32 overflow in QSV rate-control parameter computation by @scheilch in https://github.com/jellyfin/jellyfin/pull/16376
* fix crashes on devices that don't support ipv6 by @JanzenJohn in https://github.com/jellyfin/jellyfin/pull/15841
* Fix filename truncation when bracketed tags appear mid-filename by @tyage in https://github.com/jellyfin/jellyfin/pull/16222
* Add spec-compliant dvh1 HLS variant for Dolby Vision Profile 5 by @NoFear0411 in https://github.com/jellyfin/jellyfin/pull/16362
* Fix attachment extraction of files without video or audio stream by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16312
* More robust date handling in Library DB migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16474
* Add ignore patterns for Hungarian sample files by @furdiburd in https://github.com/jellyfin/jellyfin/pull/16238
* fix: cap GetVideoBitrateParamValue at 400 Mbps by @scheilch in https://github.com/jellyfin/jellyfin/pull/16467
* recognize underscore and dot separators for multi-version grouping by @upscaylman in https://github.com/jellyfin/jellyfin/pull/16465
* split openapi workflows between pull request and merge by @dkanada in https://github.com/jellyfin/jellyfin/pull/16463
* Only set IsAvc for video streams by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16507
* Cleanup trickplay cache dir on failure by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16365
* remove nested directory for openapi workflows by @dkanada in https://github.com/jellyfin/jellyfin/pull/16524
* Update issue template version to 10.11.7 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16530
* Add callback for segment data pruning to IMediaSegmentProvider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16419
* fix openapi report and publish workflows by @dkanada in https://github.com/jellyfin/jellyfin/pull/16556
* Fix parental ratings not working on music albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16553
* Fix UDP Auto-Discovery returning IPv6 for cross-subnet IPv4 requests by @ZeusCraft10 in https://github.com/jellyfin/jellyfin/pull/15902
* fix invalid workflow on openapi report job by @dkanada in https://github.com/jellyfin/jellyfin/pull/16561
* edit openapi files in place with sed by @dkanada in https://github.com/jellyfin/jellyfin/pull/16569
* add StartIndex and ParentId to person search by @dkanada in https://github.com/jellyfin/jellyfin/pull/16397
* Add AlbumNormalizationGain field to BaseItemDto by @HeroBrine1st in https://github.com/jellyfin/jellyfin/pull/14745
* Reverse check for track changed by @bilbofroggins in https://github.com/jellyfin/jellyfin/pull/16501
* Fix BoxSet parentId being ignored in item queries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16490
* Update issue template version to 10.11.8 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16573
* Don't spam debug log with items without rating by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16342
* Backport security fixes by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16577
* Fix FolderStorageInfo to show parent filesystem by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/16456
* Fix HDR tonemapping for BDMV content by @ddemarco5 in https://github.com/jellyfin/jellyfin/pull/16609
* Fix language display for ISO 639-2-only codes (e.g. mul, und, mis, zxx) by @shocklateboy92 in https://github.com/jellyfin/jellyfin/pull/16567
* Respect EnableSubtitleExtraction setting in subtitle delivery by @LTe in https://github.com/jellyfin/jellyfin/pull/16380
* add NameStartsWith and NameLessThan filters to Person search by @dkanada in https://github.com/jellyfin/jellyfin/pull/16619
* Fix in-process restart by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16482
* Fix artist metadata not being fetched on initial library scan by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16606
* chore(ci): Add permissions grant by @jsoref in https://github.com/jellyfin/jellyfin/pull/13443
* fix: retain subtitles spanning HLS segment boundaries by @LiHRaM in https://github.com/jellyfin/jellyfin/pull/16594
* Don't allow library name with leading or trailing space by @gnattu in https://github.com/jellyfin/jellyfin/pull/13491
* Added Tanzania countries.json by @ewkonzo in https://github.com/jellyfin/jellyfin/pull/14406
* Move rename command permission check to script by @felix920506 in https://github.com/jellyfin/jellyfin/pull/11231
* Set XmlTvProgram.IsLive by @SenorSmartyPants in https://github.com/jellyfin/jellyfin/pull/8890
* Remove global subtitle configuration by @KGT1 in https://github.com/jellyfin/jellyfin/pull/14957
* Update to Jellyfin.XmlTv 10.12.0-pre1 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16659
* Enable jellyfin.db customized path by @twsouthwick in https://github.com/jellyfin/jellyfin/pull/15355
* Include item path in provider error log messages by @johnpc in https://github.com/jellyfin/jellyfin/pull/16667
* Skip libraries without enabled subtitle providers in SubtitleScheduledTask by @MBR-0001 in https://github.com/jellyfin/jellyfin/pull/16649
* fix: add image/jpg to MIME type extension lookup by @jskoetsier in https://github.com/jellyfin/jellyfin/pull/16658
* Remove all JF contributors from Emby list by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16694
* Upgrade to xunit v3 by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16666
* Fix watched status resetting on re-watch by @MSalman5230 in https://github.com/jellyfin/jellyfin/pull/15762
* improve openapi endpoint categorization by @dkanada in https://github.com/jellyfin/jellyfin/pull/16698
* Fix IPv6 prefixes not recognized as proxy by @dwandw in https://github.com/jellyfin/jellyfin/pull/16672
* hide HLS controllers and deprecate unused endpoints by @dkanada in https://github.com/jellyfin/jellyfin/pull/16715
* fix: use symmetric 15s default for skip forward/backward lengths by @tcsenpai in https://github.com/jellyfin/jellyfin/pull/16739
* Avoid SSA to ASS conversion and loss of styles by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/16744
* feat/audiobook_chapters by @sevenrats in https://github.com/jellyfin/jellyfin/pull/16518
* Query Performance Improvements by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16062
* Fix FFProbeVideoInfo downloading subtitles without considering internal streams by @MBR-0001 in https://github.com/jellyfin/jellyfin/pull/16747
* Fix triple digit episode number handling by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16475
* fix person TotalRecordCount when limit is applied by @dkanada in https://github.com/jellyfin/jellyfin/pull/16616
* Fix Playlist and Boxset query, save and count performance by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16761
* Fix keyframe duration overshoot breaking playback by @dyld-w in https://github.com/jellyfin/jellyfin/pull/16704
* Implement ignore rule caching by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16166
* Honor episode NFO season during metadata merge by @itz4blitz in https://github.com/jellyfin/jellyfin/pull/16702
* Fix dummy chapter handling for videos with a single chapter or short duration. by @ExpctING in https://github.com/jellyfin/jellyfin/pull/16695
* Add CACHEDIR.tag support by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16478
* Keep legacy authorization enabled by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/16754
* Fix use of thread-unsafe List<T>.Sort() by @gabeluci in https://github.com/jellyfin/jellyfin/pull/16777
* Guard against null-overwrite of saved audio/subtitle track selections by @llaforest in https://github.com/jellyfin/jellyfin/pull/16769
* Speed-up LatestItems for Music by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16756
* Fix EPG issues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16220
* Fix rewatch query by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16778
* Remove unnecessary ToList calls in TrickplayManager by @poytiis in https://github.com/jellyfin/jellyfin/pull/16322
* Add different Slovak and Czech translation of Season for parsing by @Biosias in https://github.com/jellyfin/jellyfin/pull/16646
* Add the filename to exceptions in DeserializeFromFile() by @lcorbasson in https://github.com/jellyfin/jellyfin/pull/16246
* Fix UserManager after EFcore refactor (backport #15368) by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16782
* Fix subtitle save path by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16779
* Move MusicBrainz Query client to plugin instance by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16780
* Fix unique people response for query if no item ID is supplied by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16783
* Ignore season directories with no video for TV Shows by @LmanTW in https://github.com/jellyfin/jellyfin/pull/16611
* Fix #16308: Community ratings not updating after changing .nfo file. by @PERSONALPANCHIWIRIS in https://github.com/jellyfin/jellyfin/pull/16466
* Remove DigitalOcean from sponsors section by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16788
* Fix Canadian rating and fallback to unrated if we have a CountryCode but no matching rating by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16328
* Add startup mode to migrate or seed the database on cmd by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16319
* Fix live stream consumer leak on negative PositionTicks by @WizardOfYendor1 in https://github.com/jellyfin/jellyfin/pull/16321
* Parse provider IDs from season and episode folder/file names by @IDisposable in https://github.com/jellyfin/jellyfin/pull/16472
* Fix MusicBrainz test. by @IDisposable in https://github.com/jellyfin/jellyfin/pull/16789
* fix person type exclusion in api response by @dkanada in https://github.com/jellyfin/jellyfin/pull/16784
* Switch to new version scheme by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16758
* Allow tmdb as an alias for tmdbid provider id by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16433
* Add OriginalLanguage as option to PreferredAudioLanguage by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/12579
* Fix CA1051 and CA1815 warnings, Change public fields to auto properties by @tjwalkr3 in https://github.com/jellyfin/jellyfin/pull/14847
* Fix Segment Provider Configuration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16798
* IOException with STRM HTTP URLs by @benbenmoss in https://github.com/jellyfin/jellyfin/pull/16290
* Fix artist duplicates by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16807
* Add videoRotation profile condition by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/16803
* Print warning on invalid Subnets in Network/Proxy configuration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16793
* Suppress CA2213 false positive on ApplicationHost._pluginManager (#2149) by @bittoby in https://github.com/jellyfin/jellyfin/pull/16792
* Use SortName when sorting by name by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16804
* Safeguard against invalid GUIDs by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16813
* consolidate OpenAPI categories and deprecate startup routes by @dkanada in https://github.com/jellyfin/jellyfin/pull/16757
* Reference correct .NET version in README by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16831
* return music artists from person endpoints by @dkanada in https://github.com/jellyfin/jellyfin/pull/16721
* Update log for user session related concurrency update fails by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16835
* Add Accept-Language header support and cleanup translations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16488
* Implement similarity providers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/15970
* Implement multiple versions for episodes. by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16828
* New filters for audio and subtitle languages by @TheMelmacian in https://github.com/jellyfin/jellyfin/pull/9787
* Set max rating for splashscreen to 13 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16852
* Fix CA1819 warnings in ChannelFeatures by using IReadOnlyList by @jtvhd6 in https://github.com/jellyfin/jellyfin/pull/16853
* fix: add null check for non-existent program in GetProgram by @BrunoSync in https://github.com/jellyfin/jellyfin/pull/16858
* Misc fixes by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16837
* fix: write livetv recording NFO dateadded as UTC by @tayfun-akguc in https://github.com/jellyfin/jellyfin/pull/16863
* Embed external subtitles into MKV when transcoding by @LTe in https://github.com/jellyfin/jellyfin/pull/16448
* Use --batch --yes for installing jellyfin keyring in devcontainer by @IDisposable in https://github.com/jellyfin/jellyfin/pull/16878
* Fix integrated provider images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16855
* Modernize version display in UI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16862
* Have device deletion take list of ids by @LePips in https://github.com/jellyfin/jellyfin/pull/12834
* Add support for filtering boxsets by parentId by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16882
* Reorder Migrations and fix failing migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/16861
* Add CI format check by @jakobkukla in https://github.com/jellyfin/jellyfin/pull/15250
* Fix Merge Conflict Labeler by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16892
* Add support for filtering playlists by parentId  by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16893
* Update issue template version to 10.11.9 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16897
* fix: suppress repeated PriorityClass warning in MediaEncoder by @psavarmattas in https://github.com/jellyfin/jellyfin/pull/16872
* Backport: Fix/user manager collation by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16919
* Update issue template version to 10.11.10 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16927
* Fix inconsistent extradata generated by hevc_vaapi on AMD driver by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/16913
* Improve OriginalLanguage normalization and inheritance by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/16829
* Fix movie recommendations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16856
* Fix A/V desync when resuming HLS with video transcode + audio copy by @LTe in https://github.com/jellyfin/jellyfin/pull/16580
* Fix Merge Conflict Labeler #2 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16963
* Add new viewtypes options by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16177
* Add a collection API for `Included In` feature by @XSAM in https://github.com/jellyfin/jellyfin/pull/15516
* Fix CA2007 warnings in InstallationManager by @jonesy827 in https://github.com/jellyfin/jellyfin/pull/16946
* Use ConfigureAwait(false) in CollectionController by @PCEWLKR in https://github.com/jellyfin/jellyfin/pull/16953
* Remove NowPlayingQueueFullItems from session DTOs by @PCEWLKR in https://github.com/jellyfin/jellyfin/pull/16976
* Compare old file byte-by-byte to new stream by @IDisposable in https://github.com/jellyfin/jellyfin/pull/16936
* Add support for VobSub subtitle streams by @altqx in https://github.com/jellyfin/jellyfin/pull/16552
* Fix inaccessible artist when they exist in multiple libraries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16977
* Fix similarity by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16942
* Fix Schedules Direct API Error Codes by @arazilsongweaver in https://github.com/jellyfin/jellyfin/pull/16920
* Fix folders being identified as seasons in mixed libraries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16259
* Only resolve symlinks on playback by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16965
* Re-disable legacy authorization methods by default by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16992
* Write subtitles using SubtitleEdit by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16805
* Fix recently added episode links and posters by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16967
* Trim tags by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16994
* Fix incorrect list capacity by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16996
* Only default recursive to true if we have includeItemTypes by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16999
* Make EncoderPreset non nullable by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/17007
* Extract attachments in one ffmpeg command when dumping by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16915
* Fix season unknown for flat TV structures by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/16995
* Improve Merge Conflict Labeler by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/17018
* Prefer subtitle extension over codec by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/16998
* Enforce parental filtering on additional endpoints by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17019
* Fix playlist visibility by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17025
* Fix subtitle replacement not invalidating cache by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17028
* Fix external data pruning on item deletion by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16941
* Discover existing trickplay files on scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16945
* Update issue template version to 10.11.11 by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17035
* Fix xUnit1051 in UserManagerLockHelperTests by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17043
* fix(dto): prefer PlaylistsFolder primary image for playlists tiles by @beateixeira04 in https://github.com/jellyfin/jellyfin/pull/16520
* Implement search providers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/16121
* Refresh live TV channel image when remapped (alt #7843) (fixes #7834) by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/10841
* Media source handling fixes by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17041
* Prefer local alternate versions when deduplicating linked children by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17042
* Add code assistance section to PR template by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/17054
* migrate local comic providers to server codebase by @dkanada in https://github.com/jellyfin/jellyfin/pull/16444
* Fix duplicate trickplay images for interlaced videos by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/17058
* Fix CleanName and CleanValue refresh by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17064
* Assign correct season info to new episodes by @ivanjx in https://github.com/jellyfin/jellyfin/pull/17051
* Fix duplicate key collision by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17083
* Fix AudioDb album description not displayed for English (mirror of #16606) by @Gadnief in https://github.com/jellyfin/jellyfin/pull/17081
* Add support for background images and episode thumbnails from XMLTV by @SheaSmith in https://github.com/jellyfin/jellyfin/pull/17077
* Fix AlbumIds filtering by Name instead of by Id by @matt-teahan in https://github.com/jellyfin/jellyfin/pull/17085
* Replace usage of SharpCompress by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/17089
* Fetch TV Shows creators from TMDB by @Rant423 in https://github.com/jellyfin/jellyfin/pull/17107
* Always apply recursive when filters are requested by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17088
* Extend TranscodingReason reporting by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/17106
* improve book resolution from filename by @dkanada in https://github.com/jellyfin/jellyfin/pull/17087
* Follow native interoperability best practices by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/17099
* Fix episode air date offset after initial scan by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17121
* Fix series year lost during name parsing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17112
* Fixed "Deleting media that is still being watched in SyncPlay results in errors" by @pokreman06 in https://github.com/jellyfin/jellyfin/pull/14935
* Skip parsing root-level folders in SeriesResolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17116
* Deprecate the redundant /Trailers endpoint by @moontwister in https://github.com/jellyfin/jellyfin/pull/17094
* Fix audio sample rate forced to 48 kHz for non-Opus codecs by @moontwister in https://github.com/jellyfin/jellyfin/pull/17090
* Fix Identify returning wrong results by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/17146

## New Contributors
* @dpieski made their first contribution in https://github.com/jellyfin/jellyfin/pull/15398
* @allmazz made their first contribution in https://github.com/jellyfin/jellyfin/pull/15437
* @CodyEngel made their first contribution in https://github.com/jellyfin/jellyfin/pull/14824
* @kevgrig made their first contribution in https://github.com/jellyfin/jellyfin/pull/15227
* @KarkaLT made their first contribution in https://github.com/jellyfin/jellyfin/pull/15538
* @audrey-inglish made their first contribution in https://github.com/jellyfin/jellyfin/pull/14879
* @Xinerki made their first contribution in https://github.com/jellyfin/jellyfin/pull/15341
* @stevenaw made their first contribution in https://github.com/jellyfin/jellyfin/pull/15774
* @luigi311 made their first contribution in https://github.com/jellyfin/jellyfin/pull/15718
* @bjorntp made their first contribution in https://github.com/jellyfin/jellyfin/pull/15820
* @Smeagolworms4 made their first contribution in https://github.com/jellyfin/jellyfin/pull/15797
* @ZeusCraft10 made their first contribution in https://github.com/jellyfin/jellyfin/pull/15958
* @abitofevrything made their first contribution in https://github.com/jellyfin/jellyfin/pull/15926
* @vignesh1507 made their first contribution in https://github.com/jellyfin/jellyfin/pull/15997
* @jpds made their first contribution in https://github.com/jellyfin/jellyfin/pull/15908
* @Gladtbam made their first contribution in https://github.com/jellyfin/jellyfin/pull/16124
* @Daydreamer-riri made their first contribution in https://github.com/jellyfin/jellyfin/pull/16151
* @nileshp87 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14927
* @loop95 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14709
* @DerMaddis made their first contribution in https://github.com/jellyfin/jellyfin/pull/16144
* @cosu made their first contribution in https://github.com/jellyfin/jellyfin/pull/16255
* @NoFear0411 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16318
* @JuanCalderon-17 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16331
* @jaxx2104 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16395
* @redinsch made their first contribution in https://github.com/jellyfin/jellyfin/pull/16368
* @lousando made their first contribution in https://github.com/jellyfin/jellyfin/pull/15377
* @scheilch made their first contribution in https://github.com/jellyfin/jellyfin/pull/16376
* @JanzenJohn made their first contribution in https://github.com/jellyfin/jellyfin/pull/15841
* @tyage made their first contribution in https://github.com/jellyfin/jellyfin/pull/16222
* @furdiburd made their first contribution in https://github.com/jellyfin/jellyfin/pull/16238
* @upscaylman made their first contribution in https://github.com/jellyfin/jellyfin/pull/16465
* @HeroBrine1st made their first contribution in https://github.com/jellyfin/jellyfin/pull/14745
* @bilbofroggins made their first contribution in https://github.com/jellyfin/jellyfin/pull/16501
* @ddemarco5 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16609
* @shocklateboy92 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16567
* @LTe made their first contribution in https://github.com/jellyfin/jellyfin/pull/16380
* @LiHRaM made their first contribution in https://github.com/jellyfin/jellyfin/pull/16594
* @ewkonzo made their first contribution in https://github.com/jellyfin/jellyfin/pull/14406
* @twsouthwick made their first contribution in https://github.com/jellyfin/jellyfin/pull/15355
* @johnpc made their first contribution in https://github.com/jellyfin/jellyfin/pull/16667
* @jskoetsier made their first contribution in https://github.com/jellyfin/jellyfin/pull/16658
* @MSalman5230 made their first contribution in https://github.com/jellyfin/jellyfin/pull/15762
* @dwandw made their first contribution in https://github.com/jellyfin/jellyfin/pull/16672
* @tcsenpai made their first contribution in https://github.com/jellyfin/jellyfin/pull/16739
* @sevenrats made their first contribution in https://github.com/jellyfin/jellyfin/pull/16518
* @dyld-w made their first contribution in https://github.com/jellyfin/jellyfin/pull/16704
* @itz4blitz made their first contribution in https://github.com/jellyfin/jellyfin/pull/16702
* @ExpctING made their first contribution in https://github.com/jellyfin/jellyfin/pull/16695
* @gabeluci made their first contribution in https://github.com/jellyfin/jellyfin/pull/16777
* @llaforest made their first contribution in https://github.com/jellyfin/jellyfin/pull/16769
* @poytiis made their first contribution in https://github.com/jellyfin/jellyfin/pull/16322
* @Biosias made their first contribution in https://github.com/jellyfin/jellyfin/pull/16646
* @lcorbasson made their first contribution in https://github.com/jellyfin/jellyfin/pull/16246
* @LmanTW made their first contribution in https://github.com/jellyfin/jellyfin/pull/16611
* @PERSONALPANCHIWIRIS made their first contribution in https://github.com/jellyfin/jellyfin/pull/16466
* @WizardOfYendor1 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16321
* @benbenmoss made their first contribution in https://github.com/jellyfin/jellyfin/pull/16290
* @bittoby made their first contribution in https://github.com/jellyfin/jellyfin/pull/16792
* @jtvhd6 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16853
* @BrunoSync made their first contribution in https://github.com/jellyfin/jellyfin/pull/16858
* @tayfun-akguc made their first contribution in https://github.com/jellyfin/jellyfin/pull/16863
* @psavarmattas made their first contribution in https://github.com/jellyfin/jellyfin/pull/16872
* @XSAM made their first contribution in https://github.com/jellyfin/jellyfin/pull/15516
* @jonesy827 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16946
* @PCEWLKR made their first contribution in https://github.com/jellyfin/jellyfin/pull/16953
* @altqx made their first contribution in https://github.com/jellyfin/jellyfin/pull/16552
* @arazilsongweaver made their first contribution in https://github.com/jellyfin/jellyfin/pull/16920
* @beateixeira04 made their first contribution in https://github.com/jellyfin/jellyfin/pull/16520
* @Gadnief made their first contribution in https://github.com/jellyfin/jellyfin/pull/17081
* @SheaSmith made their first contribution in https://github.com/jellyfin/jellyfin/pull/17077
* @matt-teahan made their first contribution in https://github.com/jellyfin/jellyfin/pull/17085
* @Rant423 made their first contribution in https://github.com/jellyfin/jellyfin/pull/17107
* @pokreman06 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14935
* @moontwister made their first contribution in https://github.com/jellyfin/jellyfin/pull/17094

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.11...v12.0-rc1

### v10.11.11 - 2026-06-06
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.11

# :rocket: Jellyfin Server 10.11.11

We are pleased to announce the latest stable release of Jellyfin, version 10.11.11! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-11).

## Changelog (1)

### 📈 General Changes
* Add lockhelper for UserManager [PR #16944], by @JPVenson

### v10.11.10 - 2026-05-24
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.10

# :rocket: Jellyfin Server 10.11.10

We are pleased to announce the latest stable release of Jellyfin, version 10.11.10! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-10).

## Changelog (2)

### 🔒 Security
* Fix GHSA-f47c-m7gr-q92j, by @Shadowghost
* Fix GHSA-jg92-mrxq-vv75, by @Shadowghost
* Fix GHSA-wwwm-px48-fpvq, by @Shadowghost

### 📈 General Changes
* Fix stale UserData cache [PR #15048], by @theguymadmax
* Fix/user manager collation [PR #16906], by @JPVenson

### v10.11.9 - 2026-05-21
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.9

# :rocket: Jellyfin Server 10.11.9

We are pleased to announce the latest stable release of Jellyfin, version 10.11.9! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-9).

## Changelog (5)

### 📈 General Changes
* Fix rate control in av1_amf encoder [PR #16819], by @nyanmisaka
* Fix UserManager after EFcore refactor [PR #15368], by @JPVenson
* Update log for user session related concurrency update fails [PR #16845], by @JPVenson
* Allow HDR10 for VPP tonemapping [PR #16718], by @gnattu
* Use strict QSV CPB size for less powerful H.264 decoder [PR #16743], by @nyanmisaka

### v10.11.8 - 2026-04-05
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.8

# :rocket: Jellyfin Server 10.11.8

We are pleased to announce the latest stable release of Jellyfin, version 10.11.8! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

**Note**: This release fixes several regressions from 10.11.7, with the goal to get people onto an updated release due to the forthcoming (t-minus 9 days) release of the GHSAs/CVEs that were fixed in 10.11.7. Please upgrade to this release as soon as you can.

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-8).

## Changelog (3)

### 📈 General Changes
* Handle folders without associated library in FixLibrarySubtitleDownloadLanguages [PR #16540], by @Shadowghost
* Fix subtitle saving [PR #16539], by @MBR-0001
* Fix querying media with language filters [PR #16538], by @MBR-0001

### v10.11.7 - 2026-03-31
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.7

# :rocket: Jellyfin Server 10.11.7

We are pleased to announce the latest stable release of Jellyfin, version 10.11.7! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

**WARNING**: This release contains several **extremely important security fixes**. These vulnerabilities will be disclosed in **14 days** as per our security policy. Users of **all versions prior to 10.11.7 are advised to upgrade immediately**.

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-7).

## Changelog (29)

### :lock: Security
* Fix for GHSA-j2hf-x4q5-47j3, by @Shadowghost 
* Fix for GHSA-8fw7-f233-ffr8, by @Shadowghost 
* Fix for GHSA-v2jv-54xj-h76w, by @Shadowghost 
* Fix for GHSA-jh22-fw8w-2v9x, by @Shadowghost 

### 📈 General Changes
* Fix CA1810 build error [PR #16522], by @Bond-009
* Fix Null was not checked before using the H264 profile [PR #16519], by @nyanmisaka
* Remove -copyts and add -flush_packets 1 to subtitle extraction [PR #16440], by @Molier
* Fix lint issue [PR #16514], by @theguymadmax
* Fix nullref ex in font handling [PR #16369], by @Bond-009
* Fix restore backup metadata location [PR #16425], by @theguymadmax
* Fix NFO saver using wrong provider ID for collectionnumber [PR #16449], by @theguymadmax
* Fix readrate options in FFmpeg 8.1 [PR #16423], by @nyanmisaka
* Apply analyzeduration and probesize for subtitle streams to improve codec parameter detection [PR #16293], by @IceStormNG
* Fix filter detection in FFmpeg 8.1 [PR #16392], by @nyanmisaka
* Fix subtitle extraction caching empty files [PR #16257], by @lowbit
* Fix hls segment length adjustment for remuxed content [PR #16341], by @crimsonspecter
* Fix broken library subtitle download settings [PR #16204], by @MBR-0001
* Checkpoint WAL before moving library.db in migration [PR #16253], by @theguymadmax
* Fix nullref in Season.GetEpisodes when the season is detached from a series [PR #16150], by @dfederm
* Reattach user data after item removal during library scan [PR #16227], by @dfederm
* Deduplicate provider IDs during MigrateLibraryDb migration [PR #16226], by @dfederm
* Skip image checks for empty folders [PR #16231], by @theguymadmax
* Fix TMDB image URLs missing size parameter [PR #16116], by @saltpi
* Fix random sort returning duplicate items [PR #16098], by @theguymadmax
* Fix SessionInfoWebSocketListener not using SessionInfoDto [PR #16109], by @nielsvanvelzen
* Fix HLS playlist generation for transcodes with fractional framerate [PR #16053], by @IceStormNG
* Rehydrate cached UserData after reattachment [PR #16071], by @MarcoCoreDuo
* Fix TMDB crew department mapping [PR #16066], by @theguymadmax
* Revert hidden directory ignore pattern [PR #16077], by @theguymadmax

### v10.11.6 - 2026-01-19
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.6

# :rocket: Jellyfin Server 10.11.6

We are pleased to announce the latest stable release of Jellyfin, version 10.11.6! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-6).

## Changelog (20)

### 📈 General Changes
* Prioritize better matches on search [PR #15983], by @Shadowghost
* Fix artist display order [PR #15816], by @theguymadmax
* Restore weekly refresh for library folder images [PR #16046], by @theguymadmax
* Be more strict about PersonType assignment [PR #15872], by @Shadowghost
* Fix birthplace not saving correctly [PR #16020], by @theguymadmax
* Trim music artist names [PR #15808], by @theguymadmax
* Add mblink creation logic to library update endpoint. [PR #15965], by @Collin-Swish
* Fix watched state not kept on Media replace/rename [PR #15899], by @MarcoCoreDuo
* Skip hidden directories and .ignore paths in library monitoring [PR #16029], by @theguymadmax
* Revert "always sort season by index number" [PR #15950], by @theguymadmax
* Fix crash when plugin repository has an invalid URL [PR #15961], by @theguymadmax
* Fix tag inheritance for Continue Watching queries [PR #15931], by @theguymadmax
* Fix playlist item de-duplication [PR #15858], by @Collin-Swish
* Prefer US rating on fallback [PR #15793], by @Shadowghost
* Fix missing H.264 and AV1 SDR fallbacks in HLS playlist [PR #15833], by @nyanmisaka
* add CultureDto cache [PR #15826], by @cvium
* Fix the use of HWA in unsupported H.264 Hi422P/Hi444PP [PR #15819], by @nyanmisaka
* Enforce more strict webm check [PR #15807], by @gnattu
* Fix video lacking SAR and DAR are marked as anamorphic [PR #15834], by @nyanmisaka
* Use hvc1 codectag for Dolby Vision 8.4 [PR #15835], by @gnattu

### v10.11.5 - 2025-12-15
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.5

# :rocket: Jellyfin Server 10.11.5

We are pleased to announce the latest stable release of Jellyfin, version 10.11.5! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-5).

## Changelog (17)

### 📈 General Changes
* Fix unnecessary database JOINs in ApplyNavigations [PR #15666], by @andrewrabert
* Skip invalid ignore rules [PR #15746], by @Shadowghost
* Fix backdrop images being deleted when stored with media [PR #15766], by @theguymadmax
* Fix NullReferenceException in ApplyOrder method [PR #15768], by @theguymadmax
* Fix AV1 decoding hang regression on RK3588 [PR #15776], by @nyanmisaka
* Fix collections display order [PR #15767], by @theguymadmax
* Fix parental rating filtering with sub-scores [PR #15786], by @theguymadmax
* Fix case sensitivity edge case [PR #15752], by @Collin-Swish
* Fix trickplay images using wrong item on alternate versions [PR #15757], by @theguymadmax
* Fix blocking in async context in LimitedConcurrencyLibraryScheduler [PR #15662], by @SapientGuardian
* Use original name for MusicAritist matching [PR #15689], by @gnattu
* Backport dependencies [PR #15723], by @Shadowghost
* Fix symlinked file size [PR #15681], by @ivanjx
* Fix ItemAdded event triggering when updating metadata [PR #15680], by @theguymadmax
* Fix: Add .ts fallback for video streams to prevent crash [PR #15690], by @martenumberto
* Fix stack overflow during scan (#15000) [PR #15698], by @myzhysz
* Fix the empty output of trickplay on RK3576 [PR #15670], by @nyanmisaka

### v10.11.4 - 2025-12-01
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.4

# :rocket: Jellyfin Server 10.11.4

We are pleased to announce the latest stable release of Jellyfin, version 10.11.4! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-4).

## Changelog (10)

### 📈 General Changes
* Fix ResolveLinkTarget crashing on exFAT drives [PR #15568], by @theguymadmax
* Cache OpenApi document generation [PR #15672], by @crobibero
* Revert "Localization/iso6392.txt: change pob and pop" [PR #15555], by @MBR-0001
* Add hidden file check in BdInfoDirectoryInfo.cs. [PR #15582], by @QuintonQu
* Fix isMovie filter logic [PR #15594], by @theguymadmax
* Fix locked fields not saving [PR #15564], by @theguymadmax
* Save item to database before providers run to prevent FK errors [PR #15563], by @theguymadmax
* Prevent copying HDR streams when only SDR is supported [PR #15556], by @gnattu
* Fix NullReferenceException in filesystem path comparison [PR #15548], by @theguymadmax
* Restrict first video frame probing to file protocol [PR #15557], by @gnattu

### v10.11.3 - 2025-11-16
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.3

# :rocket: Jellyfin Server 10.11.3

We are pleased to announce the latest stable release of Jellyfin, version 10.11.3! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-3).

## Changelog (25)

### 📈 General Changes
* Fix series DateLastMediaAdded not updating when new episodes are added [PR #15472], by @theguymadmax
* Fix movie titles using folder name when NFO saver is enabled [PR #15529], by @theguymadmax
* Fix tmdbid not detected in single movie folder [PR #14955], by @theguymadmax
* Fix font extraction for certain transcoding settings [PR #15502], by @Iksas
* Fix playlist DateCreated and DateLastMediaAdded not being set [PR #15508], by @theguymadmax
* Add 1 minute tolerance for NFO change detection [PR #15514], by @theguymadmax
* Remove InheritedTags and update tag filtering logic [PR #15493], by @theguymadmax
* Fix .ignore handling for directories [PR #15501], by @theguymadmax
* Fix gitignore-style not working properly on windows. [PR #15487], by @CBPJ
* Improve season folder parsing [PR #15404], by @theguymadmax
* Don't error out when searching for marker files fails [PR #15466], by @Bond-009
* Fix NullReferenceException in GetPathProtocol when path is null [PR #15462], by @theguymadmax
* Resolve symlinks for static media source infos [PR #15263], by @revam
* Check if target exists before trying to follow it [PR #15468], by @Bond-009
* Fix collection grouping in mixed libraries [PR #15373], by @theguymadmax
* Fix AncestorIds not migrating [PR #15446], by @theguymadmax
* Fix System.NullReferenceException when people's role is null (10.11.z) [PR #15441], by @IceStormNG
* Invalidate parent folder's cache on deletion/creation [PR #15423], by @theguymadmax
* Fix name filters to use only SortName [PR #15381], by @theguymadmax
* Don't enforce a minimum amount of free space for the tmp and log dirs [PR #15390], by @Bond-009
* Fixed missing sort argument [PR #15413], by @JPVenson
* Fix item count display for collapsed items [PR #15380], by @theguymadmax
* Update branding in Swagger page [PR #15422], by @nielsvanvelzen
* Fix search terms using diacritics [PR #15435], by @theguymadmax
* feat(sqlite): add timeout config [PR #15369], by @evanreichard

### v10.11.2 - 2025-11-03
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.2

# :rocket: Jellyfin Server 10.11.2

We are pleased to announce the latest stable release of Jellyfin, version 10.11.2! This minor release brings several bugfixes to improve your Jellyfin experience. As always, please ensure you take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-2).

## Changelog (6)

### 🔒 Security
* Update password reset to always return the same response structure [PR #15254], by @thornbill
### 📈 General Changes
* Fix legacy migration file checks [PR #15322], by @crobibero
* Update file size when refreshing metadata [PR #15325], by @vinnyspb
* Skip too large extracted season numbers [PR #15326], by @Shadowghost
* fix: in optimistic locking, key off table is locked [PR #15328], by @evanreichard
* Ignore initial delay in audio-only containers [PR #15247], by @nyanmisaka

### v10.11.1 - 2025-10-27
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.1

# :rocket: Jellyfin Server 10.11.1

We are pleased to announce the latest stable release of Jellyfin, version 10.11.1!

This minor release brings several bugfixes to improve your Jellyfin experience.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-1).

## Changelog (26)

### 📈 General Changes
* Improve symlink handling [PR #15209], by @Shadowghost
* Fix pagination and sorting for folders [PR #15187], by @Shadowghost
* Update dependency z440.atl.core to 7.6.0 [PR #15225], by @Bond-009
* Add season number fallback for OMDB and TMDB plugins [PR #15113], by @ivanjx
* Skip invalid database migration [PR #15212], by @crobibero
* Skip directory entry when restoring from backup [PR #15196], by @crobibero
* Skip extracted files in migration if bad timestamp or no access [PR #15220], by @JJBlue
* Normalize paths in database queries [PR #15217], by @theguymadmax
* Only save chapters that are within the runtime of the video file [PR #15176], by @CeruleanRed
* Filter plugins by id instead of name [PR #15197], by @crobibero
* Play selected song first with instant mix [PR #15133], by @theguymadmax
* Fix Has(Imdb/Tmdb/Tvdb)Id checks [PR #15126], by @MBR-0001
* Skip extracted files in migration if bad timestamp or no access [PR #15112], by @Shadowghost
* Clean up BackupService [PR #15170], by @crobibero
* Initialize transcode marker during startup [PR #15194], by @crobibero
* Make priority class setting more robust [PR #15177], by @gnattu
* Lower required tmp dir size to 512MiB [PR #15098], by @Bond-009
* Fix XmlOutputFormatter [PR #15164], by @crobibero
* Make season paths case-insensitive [PR #15102], by @theguymadmax
* Fix LiveTV images not saving to database [PR #15083], by @theguymadmax
* Speed-up trickplay migration [PR #15054], by @Shadowghost
* Optimize WhereReferencedItemMultipleTypes filtering [PR #15087], by @theguymadmax
* Fix videos with cropping metadata are probed as anamorphic [PR #15144], by @nyanmisaka
* Reject stream copy of HDR10+ video if the client does not support HDR10 [PR #15072], by @nyanmisaka
* Log the message more clear when network manager is not ready [PR #15055], by @gnattu
* Skip invalid keyframe cache data [PR #15032], by @Shadowghost

### v10.11.0 - 2025-10-20
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0

# :rocket: Jellyfin Server 10.11.0

We are pleased to announce the latest stable release of Jellyfin, version 10.11.0!

This major release brings many new features, improvements, and bugfixes to improve your Jellyfin experience.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

**WARNING**: There are **very important release notes** to review before upgrading! Please find all the details in [our blog post on the release](https://jellyfin.org/posts/jellyfin-release-10.11.0).

You can find more details about and discuss this release [on our forums](https://forum.jellyfin.org/t-new-jellyfin-server-web-release-10-11-0).

## Changelog (396)

### 🌟 Highlights
* Add Full system backup feature [PR #13945], by @JPVenson
* Add .gitignore style ignoring [PR #13906], by @Shadowghost
* Add Api and startup check for sufficient storage capacity [PR #13888], by @JPVenson
* Added Setup overlay app to communicate status of startup [PR #12880], by @JPVenson
* Remove the ability to auto port forward [PR #13222], by @Bond-009
* Refactor library.db into jellyfin.db and EFCore [PR #12798], by @JPVenson
### 🏗️  Enhancements
* add xmbc nfo uniqueid type norminalisation [PR #14965], by @KGT1
* Fix CA1051 warning, Change public field to auto-property [PR #14827], by @tjwalkr3
* Offload 1080p+ subtitle scaling to RKRGA [PR #14179], by @nyanmisaka
* Enable OpenCL deinterlacer for AMF on Windows when available [PR #14144], by @nyanmisaka
* Use VBR and MBBRC in QSV encoders for better quality [PR #14079], by @nyanmisaka
* Fix the transparency issue of ASS subtitle rendering in HWA [PR #14024], by @nyanmisaka
* Add DoVi Profile 5 support for Rockchip RKMPP [PR #13911], by @nyanmisaka
* Add ServerName to startup configuration [PR #13901], by @thornbill
* Add missing public properties to SystemInfo response [PR #13822], by @thornbill
* Reduce allocations, simplifed code, faster implementation, included tests - StreamInfo.ToUrl [PR #9369], by @Shadowghost
* Fix only returning one item from /Item/Latest api. [PR #12492], by @scampower3
### 📈 General Changes
* Validate encoder path when saving [PR #14996], by @crobibero
* Handle es-419 in TMDb [PR #14946], by @Lampan-git
* Use TryAdd instead of Add when registering custom OpenAPI responses [PR #14997], by @crobibero
* Fix contributing artist query [PR #14991], by @theguymadmax
* Fix exception when saving user data to NFO files [PR #14993], by @theguymadmax
* Remove chapters on file change [PR #14984], by @Shadowghost
* Fix LUFS detection deadlock per issue #13697 [PR #14960], by @karm235
* Prevent PlaylistsFolder deletion during library removal [PR #14978], by @theguymadmax
* Skip creating Person entities for Artist and AlbumArtist types [PR #14971], by @theguymadmax
* Fix artist external Url [PR #14969], by @theguymadmax
* apply sort on ItemValue query [PR #14976], by @JPVenson
* Fix collections folder duplication [PR #14925], by @theguymadmax
* Improve performance on people query [PR #14963], by @theguymadmax
* Clean up missing image references [PR #14962], by @theguymadmax
* Truncate password reset file on open for writing [PR #14948], by @Bond-009
* Handle xx as TMDb no language for backdrops [PR #14941], by @crobibero
* Fix libraries not loading after startup wizard, Change AddVirtualFolder to validate folders [PR #14942], by @tjwalkr3
* Limit decoder thread count on AMD AMF to save VRAM [PR #14943], by @nyanmisaka
* fix: get total count after grouping [PR #14931], by @lostb1t
* Fix mka-style tagging key [PR #14936], by @gnattu
* Readd wildcard search [PR #14934], by @JPVenson
* Fix BoxSet sorting [PR #14919], by @theguymadmax
* Add check for processing recursive data structures [PR #14897], by @JPVenson
* Fix parental ratings [PR #14909], by @theguymadmax
* Add tag filtering and random sorting to GetSimilarItems [PR #14918], by @theguymadmax
* Add explicit reference check to migration [PR #14887], by @JPVenson
* Fix AddProperParentChildRelationBaseItemWithCascade migration deleting all items [PR #14890], by @nielsvanvelzen
* Only include custom code analysis for debug builds [PR #14883], by @crobibero
* Fixing the UFID field value giving a warning and not being correctly processed [PR #14851], by @teblam
* Restore NFO/import ordering by using ListOrder instead of SortOrder [PR #14873], by @theguymadmax
* Expose ExtractAllExtractableSubtitles [PR #14876], by @Shadowghost
* Add Jellyfin.CodeAnalysis project to abi diff [PR #14875], by @JPVenson
* Fix people deduplication lookup [PR #14864], by @JPVenson
* Fixes FK on unconnected base items [PR #14863], by @JPVenson
* Rollback to last working skiasharp version [PR #14862], by @gnattu
* Add Check for ItemValues [PR #14860], by @JPVenson
* Apply filter server side [PR #14856], by @JPVenson
* Fix people SortOrder [PR #14852], by @theguymadmax
* Include ListOrder on Import [PR #14854], by @JPVenson
* Add People Dedup and multiple progress fixes [PR #14848], by @JPVenson
* Fix collections one-off [PR #14814], by @theguymadmax
* Fix ordering where exists [PR #14843], by @JPVenson
* Add schema to 503 headers [PR #14840], by @crobibero
* Fix Image loading [PR #14842], by @JPVenson
* Fix groupings not applied [PR #14826], by @JPVenson
* fix: add back missing behavior for HasAnyProviderId [PR #14831], by @revam
* Attach before updating/deleting to avoid DbUpdateConcurrencyException [PR #14746], by @evan314159
* Skip removed images when updating images [PR #14823], by @Shadowghost
* Revert limit hack [PR #14820], by @JPVenson
* Make migration handle parent cleanup [PR #14817], by @JPVenson
* Fix root folder not being saved to Db if nessesary [PR #14819], by @JPVenson
* Fix playlist move from smaller to larger index [PR #14794], by @kgarner7
* #14751 Only migrate providerids that match assumption [PR #14810], by @JPVenson
* Temp/options and isplayed [PR #14795], by @JPVenson
* Fix sync disposal of async-created IAsyncDisposable objects [PR #14755], by @evan314159
* Add ec3 to audio file extensions [PR #14799], by @Shadowghost
* Reenable common PRAGMA setters [PR #14791], by @JPVenson
* Fix IsPlayed [PR #14786], by @crobibero
* Allow non-admin users to subscribe to their own Sessions [PR #13767], by @KGT1
* Fix duplicate media entries when sorting [PR #14404], by @theguymadmax
* Avoid constant arrays as arguments [PR #14784], by @Bond-009
* Various cleanups [PR #14785], by @Bond-009
* Fix several Stackoverflows [PR #14783], by @JPVenson
* Add fast path to check for empty ignore files [PR #14782], by @Bond-009
* Never replace BoxSet LinkedChildren on update [PR #14723], by @Shadowghost
* Change Spanish variants order in iso6392.txt to make Castillian the "default" version [PR #14777], by @a-collado
* Improve optimistic locking behavior [PR #14779], by @JPVenson
* Reenable pooling [PR #14778], by @JPVenson
* Add 1-second tolerance to resume playback completion check [PR #14774], by @theguymadmax
* Sort trailers before teasers [PR #14715], by @theguymadmax
* Seal Emby.Naming.Video.StackResolver.StackMetadata to silence a compiler warning [PR #14764], by @varoonp123
* Don't use ffprobe frame options on audio probe [PR #14773], by @Shadowghost
* Additional debug logging for SQLite connections [PR #14753], by @evan314159
* Skip non-media folders in movie resolver [PR #14724], by @theguymadmax
* Preserve 3D format on metadata refresh [PR #14742], by @theguymadmax
* Refactor Display preference manager [PR #14056], by @JPVenson
* Fix latest items grouping by collection type [PR #14736], by @theguymadmax
* Add more robust error handling for AudioNormalizationTask [PR #14728], by @Bond-009
* AudioNormalizationTask db progress saving [PR #14550], by @shanepowell
* Update .Net Core to .Net [PR #14718], by @ShalokShalom
* Correct Album Artists merge logic [PR #14655], by @evan314159
* fix ProbeProvider.HasChanged: if file date OR file size changed [PR #14674], by @evan314159
* Normalizer cleanup [PR #14711], by @IDisposable
* Use existing userData when filtering by IsPlayed [PR #14703], by @crobibero
* Fix GetSimilarItems to exclude the searched for item Id [PR #14686], by @evan314159
* Run background ffmpeg tasks as ProcessPriorityClass.BelowNormal [PR #14651], by @evan314159
* Delay initialization of singleton services during migration CoreInitialisation stage [PR #14653], by @evan314159
* Fix AlbumArtistIds filter to use correct ItemValueType [PR #14641], by @evan314159
* Change Spanish; Latin language code according to BCP 47 specification [PR #14639], by @a-collado
* Fix anamorphic video detection (#14640) [PR #14648], by @GeneMarks
* Fix GetBaseItemDto to return related item counts via SQL count [PR #14634], by @crobibero
* Refactor query from EXISTS to JOIN to avoid API timeouts with large libraries [PR #14557], by @evan314159
* Always save images [PR #14600], by @Shadowghost
* Revert "Merge pull request #13604 from Jxiced/master" [PR #14593], by @Bond-009
* Enhanced HTTP Range request support for. strm file [PR #14021], by @sususu98
* Extract subtitles of MKS aux files if they're extractable. [PR #12718], by @IceStormNG
* Further refinement of BCP 47 language labeling support [PR #14410], by @dyphire
* Improve extra rule resolution and file handling [PR #14540], by @TokerX
* Prevent whitespaces in username during wizard setup [PR #13604], by @Jxiced
* Don't fail image saving on missing BaseItem [PR #14567], by @Shadowghost
* Add extra movflags to fMP4 to take initial audio delay into account [PR #14553], by @nyanmisaka
* Add fallback for keyframe-only trickplay extraction [PR #14467], by @jkhsjdhjs
* Preserve interpunct (·) [PR #14543], by @theguymadmax
* Also migrate IsFolder [PR #14554], by @JPVenson
* fix file modification date comparisons [PR #14503], by @evan314159
* Add progress reporting to AudioNormalizationTask. [PR #14306], by @shanepowell
* Fix allow and block queries [PR #14482], by @theguymadmax
* Ignore directory if empty .ignore file is present [PR #14536], by @piyushrungta25
* Update DateLastSaved after running metadata savers [PR #14531], by @Shadowghost
* Fix trickplay extraction ffmpeg error-handling [PR #14493], by @jkhsjdhjs
* Fix issue with EncodedRecorder streams not showing up under "Active Recordings" [PR #14357], by @theshoeshiner
* Supress transaction [PR #14514], by @JPVenson
* Fix Serbian ISO 639-2 codes [PR #14476], by @theguymadmax
* Clean up and fix backup/restore [PR #14489], by @crobibero
* Use RequestHelpers.GetSession in SessionWebSocketListener [PR #14494], by @nielsvanvelzen
* improve userdata migration [PR #14488], by @JPVenson
* Delete old migrations on restore [PR #14486], by @JPVenson
* ﻿Drawing: make SkiaEncoder more robust when reading image dimensions [PR #14481], by @queukat
* Ensure UserData stays unique on delete [PR #14475], by @sundermann
* Fix refreshing the library cannot delete old attachments [PR #14461], by @nyanmisaka
* Allow loading of Database options for DB provider [PR #14466], by @JPVenson
* vob file support [PR #14471], by @Fjox
* Add SerilogExpressions reference [PR #14438], by @JPVenson
* Added advanced parallel process calculation [PR #14437], by @JPVenson
* Use IDatabaseCreator instead of relying on History repository [PR #14465], by @JPVenson
* Only save images when changed [PR #14425], by @JPVenson
* Only enable VAAPI MJPEG encoder on Intel iHD driver [PR #14433], by @nyanmisaka
* Fix PeopleHelper.AddPerson Exceptions due to bad meta-data extracts. [PR #14309], by @shanepowell
* Fix seasons random (#13224) [PR #14335], by @maxime-en
* Prefer ALBUMARTISTS to ALBUMARTIST when PreferNonstandardArtistsTag set [PR #14413], by @evan314159
* Revert invalid Portuguese translations [PR #14414], by @thornbill
* Fix compiler warning for CodeMigration.cs [PR #14390], by @gnattu
* Fix modification checks and make sure to use UTC [PR #14347], by @Shadowghost
* Fix typo in 503 response for API [PR #14377], by @arch1eOS
* Fix -fps_mode option being applied on input [PR #14379], by @nyanmisaka
* Improve cast and crew handling [PR #14370], by @theguymadmax
* Add migration to migrate disconnected UserData too [PR #14339], by @JPVenson
* Fix issue with syncplay group incorrectly playing content on creation [PR #14360], by @Mason-Weigand
* Adapt LrcLyricParser to new LrcParser version [PR #14263], by @Maxr1998
* Fix missing music genre metadata [PR #14332], by @theguymadmax
* Make keyframe extraction task cancellable [PR #14368], by @Shadowghost
* Cleanup Migration [PR #14341], by @Shadowghost
* Skip missing images when creating collages [PR #14344], by @Shadowghost
* fix(devcontainer): correct apt-packages path [PR #14235], by @spellr
* Don't check dynamic metadata removal for static HDR formats [PR #14322], by @gnattu
* Fix QSV "static surface pool size exceeded" on Windows [PR #14330], by @nyanmisaka
* Add act as a stacking option for music albums [PR #14333], by @theguymadmax
* Use dto instead of db object when returning trickplay [PR #14328], by @crobibero
* Use square root scaling for high framerate videos' bitrate requirements [PR #14314], by @gnattu
* Fix startup logger, startup health check [PR #14327], by @crobibero
* Use proper scheduler that honors the parallel task limit [PR #14281], by @JPVenson
* Always set update action when item does not exist [PR #14304], by @JPVenson
* Only remove image file if it exists [PR #14302], by @Shadowghost
* Add explicit check for placeholder ID [PR #14298], by @JPVenson
* Remove appsettings.json loading component from startup server [PR #14275], by @JPVenson
* Fix People Issues [PR #14284], by @Shadowghost
* Properly handle file access issues in some cases [PR #14272], by @Shadowghost
* Fix UserData cleanup task and queries [PR #14280], by @JPVenson
* Fix schema name on backup [PR #14269], by @JPVenson
* Fix existing media segments not being handled on scan [PR #14218], by @ThunderClapLP
* chore/typo [PR #14264], by @IDisposable
* fix(collection): Do not lock newly created collections [PR #14259], by @darioackermann
* fix(Session): don't query DB if queue hasn't changed [PR #14244], by @Skaytacium
* Feature/persistent watch data [PR #14262], by @JPVenson
* Pin Skiasharp version to 3.116.1 [PR #14255], by @gnattu
* Fix ExcludeItemId, ExcludeProviderIds and HasAnyProviderId filter [PR #14249], by @JPVenson
* Ignore null key virtual folders [PR #14253], by @JPVenson
* util forward headers on startup api [PR #14246], by @JPVenson
* Rework startup topic handling and reenable output to logging framework [PR #14243], by @JPVenson
* Use filename for single videos (non-movie/null collections) in MovieResolver [PR #14162], by @theguymadmax
* Don't attempt to do metadata removal for dovi without fallback [PR #14240], by @gnattu
* Only show log in Local network [PR #14241], by @JPVenson
* Fix search for missing metadata overriding existing metadata [PR #12908], by @scampower3
* Add year parameter to TMDB series cache key [PR #14209], by @theguymadmax
* always sort season by index number [PR #13307], by @qiqian
* Fix source directory for setup template [PR #14228], by @JPVenson
* Fix race condition in SessionManager.GetSessionInfo [PR #14131], by @moalhaddar
* Fix broken chapter image placeholders when no image is present [PR #14230], by @theguymadmax
* Update issue report.yml [PR #14099], by @felix920506
* Fix metadata not refreshing in negative UTC timezones [PR #14225], by @theguymadmax
* Fix DirectoryNotFoundException for backdrop folders in trickplay [PR #14223], by @theguymadmax
* Add support for delete from playlist call with api key [PR #14154], by @sharinganthief
* Add cache-control: no-cache to index.html if selfhosted [PR #14222], by @JPVenson
* Feature/version check in library migration [PR #14105], by @JPVenson
* Migrate all known old migrations even when not applied in migration.xml [PR #14217], by @JPVenson
* Allow custom plugin provided database providers to be loaded [PR #14171], by @JPVenson
* Add declarative backups for migrations [PR #14135], by @JPVenson
* Update XmlTv tests to use UTC date formats [PR #14163], by @telans
* Fix missing logging of connections by disallowed IPs [PR #14011], by @lf-
* Prune trickplay data on regenerate and scan [PR #14085], by @Shadowghost
* Add ExcludeItemIds filtering to UserViewBuilder.Filter [PR #14203], by @shanepowell
* Fix server not auto restarting [PR #14215], by @JPVenson
* Backup MigrationHistory as well [PR #14136], by @JPVenson
* Add multiple options for internal locking [PR #14047], by @JPVenson
* Fix unittests [PR #14202], by @shanepowell
* Localization/iso6392.txt: Correct the Portuguese entries [PR #14030], by @baka0815
* Add partition helper [PR #14039], by @JPVenson
* Round RemoteImage CommunityRating to nearest tenths when sorting [PR #13145], by @SenorSmartyPants
* Add SVG to transparent image types [PR #14160], by @theguymadmax
* Make name sorting case-insensitive [PR #14153], by @theguymadmax
* Ensure subfolders are processed in folders containing one video file [PR #14140], by @theguymadmax
* Fix collection behavior when sorting by rating or runtime [PR #14148], by @theguymadmax
* Fix ArgumentNullException when downloading season logos [PR #14141], by @theguymadmax
* Terminate at null char for audio tags [PR #14100], by @gnattu
* Fix ArgumentNullException in TmdbExternalUrlProvider [PR #14130], by @theguymadmax
* Translate query by AncestorIds correctly [PR #14094], by @allesmi
* Fix extracted data cleanup in cleanup post scan task [PR #14083], by @Shadowghost
* added different countries parental ratings [PR #14069], by @SoumyadipAuddy
* Fix Blu-ray metadata: preserve external streams and language metadata [PR #14077], by @theguymadmax
* Reject invalid replaygain tag value [PR #14082], by @gnattu
* Cleanup external item data cleanup [PR #14072], by @Shadowghost
* Only consider migrations that have key set for migration.xml migration [PR #14061], by @JPVenson
* Add tests for ManagedFileSystem.MoveDirectory [PR #14065], by @Bond-009
* Fix cross filesystem dir moving [PR #14063], by @gnattu
* fix #14034 Readd Context provider on Initialise [PR #14040], by @JPVenson
* Cleanup file related code [PR #14023], by @Bond-009
* Recognize file changes and remove data on change [PR #13839], by @Shadowghost
* Add albumart as recognized filename for music artwork [PR #14048], by @theguymadmax
* Added parental ratings for Indian content [PR #14050], by @SoumyadipAuddy
* Cleanup Tasks and Validators [PR #14028], by @Shadowghost
* Add "part" as possible album prefix for stacking [PR #14022], by @harry-hart
* Fix trickplay directory path construction [PR #14036], by @theguymadmax
* Fix startup logger log file order [PR #14044], by @theguymadmax
* Add new nuget packages to abi diff [PR #14016], by @crobibero
* Fix image extractor with more strict ffmpeg requirement [PR #14013], by @gnattu
* Unified migration handling [PR #13950], by @JPVenson
* Fix distinction queries [PR #14007], by @Shadowghost
* Fix ItemValue query [PR #13939], by @JPVenson
* Don't pass through timestamp for image extractor [PR #13999], by @gnattu
* Optimize migrations [PR #13855], by @Shadowghost
* improved performance of save operations [PR #13889], by @JPVenson
* Create directory before checking for size [PR #13962], by @JPVenson
* Check for path overlaps [PR #12832], by @JPVenson
* Rework chapter management [PR #13847], by @Shadowghost
* Fix IsInMixedFolder not being set for Extras [PR #13536], by @tkloy24
* Only run merge conflict labler action on pull requests [PR #13378], by @felix920506
* Deprecate OnPlaybackXXX API operations in favor of ReportPlaybackXXX [PR #13993], by @nielsvanvelzen
* Remove 10.11.z EFcore migration warnings [PR #13972], by @ferferga
* Fix OverflowException when scanning media with a very short duration [PR #13949], by @Bond-009
* Return SyncPlay group info after creation, add GET group endpoint [PR #13935], by @nielsvanvelzen
* Add port awareness to startup server [PR #13913], by @JPVenson
* Fix SyncPlay WebSocket OpenAPI schemas [PR #13946], by @nielsvanvelzen
* Improve video resolution filtering and classification logic [PR #13332], by @theguymadmax
* Fix thumbnail extraction of mpegts videos in FFmpeg 7.1+ [PR #13942], by @nyanmisaka
* Fix Genre cleanup [PR #13916], by @Shadowghost
* Safeguard against null value trimming in tag results [PR #13908], by @Shadowghost
* Remove the hashed password from startup users response [PR #13904], by @thornbill
* Add polish age ratings [PR #13851], by @relains
* Add Genre cleanup and fix cleanup filter queries [PR #13891], by @Shadowghost
* Only reselect audio streams when user preference is respected [PR #13832], by @gnattu
* Fix negated IP addresses without subnet mask not being parsed correctly [PR #13854], by @mapret
* Fix InheritedParentalRatingSubValue not set [PR #13880], by @JPVenson
* Use Guid for parentPrimaryImageItemId [PR #13874], by @nielsvanvelzen
* Fix seeking beyond EOF again [PR #13871], by @nyanmisaka
* Translate the ISO-639-2/B codes to ISO-639-2/T. [PR #13068], by @baka0815
* Fix the migration as the new constraint now uses Value as unique key [PR #13867], by @JPVenson
* Add API support for ELRC word-based lyrics [PR #12941], by @AlexDalas
* Fix backup not written to correct directory [PR #13853], by @JPVenson
* Fix Genre type [PR #13862], by @Shadowghost
* Send Album Artist and Artist in seperate variables when doing a lyrics search [PR #13852], by @scampower3
* Fix ancestors [PR #13827], by @Shadowghost
* Fix indices and update of ItemValues [PR #13843], by @Shadowghost
* Use subdirectories to organize extracted data [PR #13838], by @Shadowghost
* Make ReadInputAtNativeFramerate configurable for M3U tuner [PR #13773], by @timminator
* Fix ArgumentNullException on playlist creation [PR #13837], by @Bond-009
* Cleanup extracted files [PR #13760], by @Shadowghost
* Only remove keyframe cache dir if it exists [PR #13834], by @Shadowghost
* Trim library names [PR #13828], by @JPVenson
* Import Keyframes into database [PR #13771], by @Shadowghost
* Improve dynamic HDR metadata handling [PR #13277], by @gnattu
* allow admin users to get Splashscreen even when it's disabled [PR #13825], by @KGT1
* Cleanup ItemFields [PR #13818], by @Shadowghost
* Preserve SplashscreenLocation when updating branding config [PR #13756], by @KGT1
* Add Dolby Vision tests for Tizen [PR #12670], by @dmitrylyzo
* Reduce Skia conversions [PR #5366], by @ferferga
* Fix Tmdb external URL generation [PR #13817], by @Shadowghost
* Explicitly set default value for enums used in API models [PR #13821], by @gnattu
* Use pattern matching for null checks [PR #13793], by @Bond-009
* Rework parental ratings [PR #12615], by @Shadowghost
* Fix playlist order [PR #13730], by @quyet-v
* Fix MoveTrickplayFiles migration [PR #13807], by @Shadowghost
* Fix StreamInfo.ToUrl [PR #13808], by @Shadowghost
* Library.db migration impovements [PR #13809], by @JPVenson
* Enable VideoToolbox AV1 decode [PR #13194], by @gnattu
* Fix cleanup of wrong table in migration [PR #13796], by @JPVenson
* feat: allow grouping shows into collections [PR #13236], by @jheuel
* Fix build and tests [PR #13790], by @crobibero
* Add profile condition to limit the number of streams [PR #13583], by @dmitrylyzo
* Fix for Issue #12142: Fix ExtraRuleResolver filtering out top level folders [PR #12170], by @mcmcelro
* Implement limiting caches [PR #13605], by @crobibero
* Improve SkiaEncoder's font handling [PR #13231], by @gnattu
* Add channel queries to series [PR #13356], by @Kevinjil
* Fix Sort by Year Bug (#12101) [PR #13733], by @jjwarrenSEP
* Fix consumer count off by one when closing a browser tab with a livestream that is transcoding [PR #13220], by @timminator
* Fix validation of VAAPI/QSV render node path [PR #13786], by @nyanmisaka
* Include UnratedType in LibraryDb migration query [PR #13783], by @theguymadmax
* Add eac3 as an audio name format [PR #13784], by @theguymadmax
* Add override for migration if library.old aready exists [PR #13779], by @JPVenson
* Extract container, video and audio compatibility checks [PR #12678], by @dmitrylyzo
* Feature/backup on migration [PR #13754], by @JPVenson
* Change the order of the iso6392.txt file [PR #13314], by @baka0815
* Fix Cleanup task not awaiting async methods [PR #13769], by @JPVenson
* [Feature] Database code refactor [PR #13589], by @JPVenson
* Add OpenAPI spec for #12880 [PR #13764], by @JPVenson
* Add ability to provide search pattern to GetFiles [PR #13691], by @NooNameR
* Include PeopleBaseItemMap in GetPeople to inlcude Role and SortOrder [PR #13616], by @Lampan-git
* Disable flaky tests [PR #13765], by @JPVenson
* Add missing singleton [PR #13761], by @Shadowghost
* Fix Invalid Item Queries [PR #13757], by @JPVenson
* Rework season folder parsing [PR #11748], by @Shadowghost
* Remove all DB data on item removal, delete internal trickplay files [PR #13753], by @Shadowghost
* Rename Islamic Republic of Pakistan to Pakistan [PR #13752], by @adiled
* 2x faster library.db migration, reduced memory pressure [PR #13749], by @ferferga
* Fix IMDb URL for People [PR #13724], by @theguymadmax
* Fix OnPlaybackStopped task erroring out when closing a browser tab with a livestream that is transcoding [PR #13226], by @timminator
* Fix subtitle selection to respect preferred language for forced subtitles [PR #13098], by @timminator
* Add fast-path to getting just the SeriesPresentationUniqueKey for NextUp [PR #13687], by @crobibero
* Add start index to /Programs/Recommended endpoint [PR #13696], by @Bond-009
* Fix subnet contains check [PR #13493], by @gnattu
* Fix build and tests [PR #13718], by @Shadowghost
* Migrate to IExternalUrlProvider [PR #13175], by @Shadowghost
* Include CleanName in LibraryDb migration query [PR #13690], by @theguymadmax
* Sort embedded collections in Nfo files [PR #9560], by @IDisposable
* Extract trickplay files into own subdirectory [PR #13406], by @Shadowghost
* Include SortName in LibraryDb migration query [PR #13675], by @te9c
* Fix possible NullReferenceException in playlist warning [PR #13643], by @l2dy
* Don't use RETURNING clause with EFCore [PR #13492], by @gnattu
* Better exception message when folders or folder items are missing [PR #13632], by @IDisposable
* Remove deprecated GetWakeOnLanInfo endpoint [PR #13606], by @nielsvanvelzen
* Revert nullability of MediaStream.IsHearingImpaired [PR #13573], by @crobibero
* Add support for reading and storing Recording MBIDs from file metadata [PR #12173], by @lyarenei
* Don't allow usernames to have leading or trailing spaces [PR #13556], by @Jxiced
* Change BaseItemEntity ChannelId to nullable Guid [PR #13553], by @crobibero
* Disallow incremental updates to JellyfinDbModelSnapshot [PR #13564], by @crobibero
* Make the JsonConverters for delimited arrays more generic [PR #13396], by @Bond-009
* Write only for query columns to EFCore db [PR #13542], by @gnattu
* Fix the issue where the external audio track always defaults. [PR #13132], by @choyakawa
* Simulate old GetItemValueNames behavior [PR #13539], by @gnattu
* Rename CreateOrUpdateItems back to CreateItems [PR #13527], by @Bond-009
* Fix Search results are case-sensitive for people [PR #13516], by @tkloy24
* Handle empty image lists gracefully in SplashscreenPostScanTask [PR #13498], by @gnattu
* Remove check-backport CI action [PR #13523], by @joshuaboniface
* Enable nullable for AuthorizationInfo [PR #13485], by @Bond-009
* Order MediaStream query by StreamIndex [PR #13506], by @gnattu
* Make StartDate/EndDate nullable [PR #13494], by @gnattu
* Fix build after backports due to EFCore change [PR #13488], by @Bond-009
* Removing CollectionFolders from cache when they are deleted on disk. [PR #13315], by @sinterdev
* Fix source typo [PR #13453], by @luzpaz
* Always await instead of directly returning Task [PR #12925], by @Bond-009
* Remove useless checks and dead code [PR #13405], by @Bond-009
* chore(ci): Let CI fail independently on each platform [PR #13446], by @jsoref
* Fix spelling [PR #13444], by @jsoref
* Fix typos [PR #13438], by @luzpaz
* Use MediaTypeNames where possible [PR #13440], by @Bond-009
* Fix various typos [PR #13436], by @luzpaz
* Fix spelling [PR #11103], by @jsoref
* improve documentation for ContainerHelper class [PR #13360], by @reuterma24
* Add ability to remove a ChannelMapping [PR #12970], by @Giermann
* Add option to disable deprecated legacy authorization options [PR #13306], by @nielsvanvelzen
* Fix .gzip handling and URL redirection for XML TV guide parsing [PR #13319], by @theguymadmax
* Prefer ApiKey over api_key in generated URL's [PR #13342], by @nielsvanvelzen
* Migrate rulesets to .editorconf [PR #13195], by @Shadowghost
* move to new System.Threading.Lock type for better performance [PR #13213], by @Ich1goSan
* Determine tv image type by extension if content-type is unavailable [PR #13076], by @theguymadmax
* Removed RemoveOldPlugins configuration flag [PR #13102], by @RealGreenDragon
* Implement TaskTriggerInfoType enum [PR #12783], by @LePips
* Move TV-PG ratings to be in line with PG rating. [PR #12867], by @Dessyreqt
* Added test for ListsingsManager.DeleteListingsProvider(). [PR #12793], by @kennethcochran
* Updated DevContainer to Bookworm Debian [PR #13037], by @JPVenson
* Fix typo in guide info endpoint comment [PR #13117], by @1hitsong
* make playlist creation private by default [PR #12853], by @dkanada
* Fix typo in LibraryOptions [PR #13097], by @nielsvanvelzen
* Fixed segment providers never presented to UI [PR #13060], by @JPVenson
* Add dotnet9 to abi compat workflow [PR #13046], by @crobibero
* Update projects to .NET 9 [PR #13023], by @Bond-009
* Add EpisodeExpression for anime file names [PR #12778], by @TonyBotongChu
* Added + in username regex validator, Test + in username, issue #10414 [PR #12819], by @SethPattee
* Auto update issue template version on new release [PR #12893], by @HadrienPatte
* Update issue template version from 10.9.11 to 10.10.0 [PR #12882], by @HadrienPatte

### v10.11.0-rc9 (pre-release) - 2025-10-13
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc9

# :rocket: Jellyfin Server 10.11.0 RC9

We are pleased to announce the ninth release candidate preview release of Jellyfin 10.11.0! 

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC users should have a seamless upgrade. If you have any questions, please ask in our Matrix chat.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc9` or `preview` tags.

## What's Changed (since RC8)

* Fix parental ratings by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14909
* Add tag filtering and random sorting to GetSimilarItems by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14918
* Add check for processing recursive data structures by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14897
* Fix BoxSet sorting by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14919
* Update peter-evans/find-comment action to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14923
* Readd wildcard search by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14934
* Fix mka-style tagging key by @gnattu in https://github.com/jellyfin/jellyfin/pull/14936
* Update github/codeql-action action to v3.30.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14932
* fix: get total count after grouping by @lostb1t in https://github.com/jellyfin/jellyfin/pull/14931
* Update peter-evans/create-or-update-comment action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14933
* Update dependency Microsoft.NET.Test.Sdk to v18 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14930
* Limit decoder thread count on AMD AMF to save VRAM by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14943
* Fix libraries not loading after startup wizard, Change AddVirtualFolder to validate folders by @tjwalkr3 in https://github.com/jellyfin/jellyfin/pull/14942
* Handle xx as TMDb no language for backdrops by @crobibero in https://github.com/jellyfin/jellyfin/pull/14941
* Update actions/stale action to v10.1.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14940
* Truncate password reset file on open for writing by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14948
* Clean up missing image references by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14962
* Fix collections folder duplication by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14925
* Improve performance on people query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14963
* Fix artist external Url by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14969
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14954
* Update github/codeql-action action to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14959
* Update dependency AsyncKeyedLock to 7.1.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14945
* Update github/codeql-action action to v4.30.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14975
* apply sort on ItemValue query by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14976
* Skip creating Person entities for Artist and AlbumArtist types by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14971
* Prevent PlaylistsFolder deletion during library removal by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14978
* Fix LUFS detection deadlock per issue #13697 by @karm235 in https://github.com/jellyfin/jellyfin/pull/14960
* add xmbc nfo uniqueid type norminalisation by @KGT1 in https://github.com/jellyfin/jellyfin/pull/14965
* Fix contributing artist query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14991
* Fix exception when saving user data to NFO files by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14993
* Remove chapters on file change by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14984
* Handle es-419 in TMDb by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/14946
* Validate encoder path when saving by @crobibero in https://github.com/jellyfin/jellyfin/pull/14996
* Use TryAdd instead of Add when registering custom OpenAPI responses by @crobibero in https://github.com/jellyfin/jellyfin/pull/14997

## New Contributors
* @karm235 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14960

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc8...v10.11.0-rc9

**Previous RC Changelogs**: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc8

### v10.11.0-rc8 (pre-release) - 2025-09-28
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc8

# :rocket: Jellyfin Server 10.11.0 RC8

We are pleased to announce the eighth release candidate preview release of Jellyfin 10.11.0! 

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC users should have a seamless upgrade. If you have any questions, please ask in our Matrix chat.

**CRITICAL BUG FIX - DO NOT RUN RC7, run this instead!** Upgrading from <= RC5 to RC7 will cause a library breakage (#14888, #14894) that this RC8 fixes.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc8` or `preview` tags.

## What's Changed (since RC7)

* Fix AddProperParentChildRelationBaseItemWithCascade migration deleting all items by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14890
* Only include custom code analysis for debug builds by @crobibero in https://github.com/jellyfin/jellyfin/pull/14883
* Add explicit reference check to migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14887 

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc7...v10.11.0-rc8

**Previous RC Changelogs**: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc7

### v10.11.0-rc7 (pre-release) - 2025-09-27
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc7

# :rocket: Jellyfin Server 10.11.0 RC7

We are pleased to announce the seventh release candidate preview release of Jellyfin 10.11.0!

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC users should have a seamless upgrade, though **you should rescan all libraries and run a PeopleRefresh after updating**. If you have any questions, please ask in our Matrix chat.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc7` or `preview` tags.

## What's Changed (since RC6)

* Add Check for ItemValues by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14860
* Rollback to last working skiasharp version by @gnattu in https://github.com/jellyfin/jellyfin/pull/14862
* Fixes FK on unconnected base items by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14863
* Fix people deduplication lookup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14864
* Add Jellyfin.CodeAnalysis project to abi diff by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14875
* Restore NFO/import ordering by using ListOrder instead of SortOrder by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14873
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14855
* Update dependency Polly to 8.6.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14874
* Expose ExtractAllExtractableSubtitles by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14876
* Fixing the UFID field value giving a warning and not being correctly processed by @teblam in https://github.com/jellyfin/jellyfin/pull/14851

## New Contributors
* @teblam made their first contribution in https://github.com/jellyfin/jellyfin/pull/14851

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc6...v10.11.0-rc7

## What's Changed (since RC5, to RC6)

* Fix anamorphic video detection (#14640) by @GeneMarks in https://github.com/jellyfin/jellyfin/pull/14648
* Update github/codeql-action action to v3.29.10 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14670
* Update github/codeql-action action to v3.29.11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14684
* Delay initialization of singleton services during migration CoreInitialisation stage by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14653
* Run background ffmpeg tasks as ProcessPriorityClass.BelowNormal by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14651
* Fix GetSimilarItems to exclude the searched for item Id by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14686
* Update dependency FsCheck.Xunit to 3.3.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14701
* Use existing userData when filtering by IsPlayed by @crobibero in https://github.com/jellyfin/jellyfin/pull/14703
* Normalizer cleanup by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14711
* fix ProbeProvider.HasChanged: if file date OR file size changed by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14674
* Update dependency Svg.Skia to 3.0.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14691
* Update dependency Polly to 8.6.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14690
* Correct Album Artists merge logic by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14655
* Update .Net Core to .Net by @ShalokShalom in https://github.com/jellyfin/jellyfin/pull/14718
* Update dependency NEbml to 1.1.0.5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14732
* Update github/codeql-action action to v3.30.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14730
* Update actions/setup-dotnet action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14738
* AudioNormalizationTask db progress saving by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14550
* Add more robust error handling for AudioNormalizationTask by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14728
* Fix latest items grouping by collection type by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14736
* Update actions/setup-python action to v6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14740
* Update actions/stale action to v10 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14741
* Update github/codeql-action action to v3.30.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14748
* Refactor Display preference manager by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14056
* Preserve 3D format on metadata refresh by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14742
* Skip non-media folders in movie resolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14724
* Additional debug logging for SQLite connections by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14753
* Don't use ffprobe frame options on audio probe by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14773
* Update github/codeql-action action to v3.30.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14767
* Update Microsoft to 9.0.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14769
* Update dependency dotnet-ef to v9.0.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14768
* Seal Emby.Naming.Video.StackResolver.StackMetadata to silence a compiler warning by @varoonp123 in https://github.com/jellyfin/jellyfin/pull/14764
* Sort trailers before teasers  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14715
* Add 1-second tolerance to resume playback completion check by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14774
* Reenable pooling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14778
* Improve optimistic locking behavior by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14779
* Change Spanish variants order in iso6392.txt to make Castillian the "default" version by @a-collado in https://github.com/jellyfin/jellyfin/pull/14777
* Never replace BoxSet LinkedChildren on update by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14723
* Add fast path to check for empty ignore files by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14782
* Fix several Stackoverflows by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14783
* Various cleanups by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14785
* Avoid constant arrays as arguments by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14784
* Fix duplicate media entries when sorting by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14404
* Allow non-admin users to subscribe to their own Sessions by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13767
* Fix IsPlayed by @crobibero in https://github.com/jellyfin/jellyfin/pull/14786
* Reenable common PRAGMA setters by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14791
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.13 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14790
* Add ec3 to audio file extensions by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14799
* Update dependency TMDbLib to 2.3.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14800
* Fix sync disposal of async-created IAsyncDisposable objects by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14755
* Temp/options and isplayed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14795
* Update dependency Newtonsoft.Json to 13.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14807
* Update Microsoft to 4.14.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14808
* #14751 Only migrate providerids that match assumption by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14810
* Fix playlist move from smaller to larger index by @kgarner7 in https://github.com/jellyfin/jellyfin/pull/14794
* Fix root folder not being saved to Db if nessesary by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14819
* Update dependency Svg.Skia to 3.2.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14815
* Make migration handle parent cleanup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14817
* Revert limit hack by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14820
* Skip removed images when updating images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14823
* Update dependency z440.atl.core to 7.5.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14793
* Attach before updating/deleting to avoid DbUpdateConcurrencyException by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14746
* fix: add back missing behavior for HasAnyProviderId by @revam in https://github.com/jellyfin/jellyfin/pull/14831
* Fix groupings not applied by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14826
* Add schema to 503 headers by @crobibero in https://github.com/jellyfin/jellyfin/pull/14840
* Fix Image loading by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14842
* Fix ordering where exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14843
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.15 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14830
* Update skiasharp monorepo by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14849
* Fix CA1051 warning, Change public field to auto-property by @tjwalkr3 in https://github.com/jellyfin/jellyfin/pull/14827
* Fix collections one-off by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14814
* Add People Dedup and multiple progress fixes by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14848
* Include ListOrder on Import by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14854
* Fix people SortOrder by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14852
* Apply filter server side by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14856

## New Contributors
* @GeneMarks made their first contribution in https://github.com/jellyfin/jellyfin/pull/14648
* @ShalokShalom made their first contribution in https://github.com/jellyfin/jellyfin/pull/14718
* @varoonp123 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14764
* @kgarner7 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14794
* @tjwalkr3 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14827

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc5...v10.11.0-rc6


## What's Changed (since RC4; to RC5)
* Update actions/download-artifact action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14590
* Revert "Merge pull request #13604 from Jxiced/master" by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14593
* Update github/codeql-action action to v3.29.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14604
* Update dependency Svg.Skia to 3.0.5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14597
* Update github/codeql-action action to v3.29.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14606
* Update Microsoft to 9.0.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14584
* Update dependency dotnet-ef to 9.0.8 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14583
* Always save images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14600
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14612
* Update dependency z440.atl.core to 7.3.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14615
* Refactor query from EXISTS to JOIN to avoid API timeouts with large libraries by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14557
* Update dependency UTF.Unknown to 2.6.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14599
* Update actions/checkout action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14631
* Update github/codeql-action action to v3.29.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14636
* Fix GetBaseItemDto to return related item counts via SQL count by @crobibero in https://github.com/jellyfin/jellyfin/pull/14634
* Fix GetBaseItemDto to return related item counts via SQL count by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14610
* Change Spanish; Latin language code according to BCP 47 specification by @a-collado in https://github.com/jellyfin/jellyfin/pull/14639
* Fix AlbumArtistIds filter to use correct ItemValueType by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14641

## New Contributors
* @a-collado made their first contribution in https://github.com/jellyfin/jellyfin/pull/14639

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc4...v10.11.0-rc5

## What's Changed (since RC3, to RC4)

* Use IDatabaseCreator instead of relying on History repository by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14465
* vob file support by @Fjox in https://github.com/jellyfin/jellyfin/pull/14471
* Update dependency z440.atl.core to 7.1.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14469
* Allow loading of Database options for DB provider by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14466
* Fix refreshing the library cannot delete old attachments by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14461
* Update dependency Diacritics to 4.0.17 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14477
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14485
* Ensure UserData stays unique on delete by @sundermann in https://github.com/jellyfin/jellyfin/pull/14475
* ﻿Drawing: make SkiaEncoder more robust when reading image dimensions by @queukat in https://github.com/jellyfin/jellyfin/pull/14481
* Delete old migrations on restore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14486
* Update dependency z440.atl.core to 7.2.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14496
* Update dependency NEbml to v1 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14490
* improve userdata migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14488
* Use RequestHelpers.GetSession in SessionWebSocketListener by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14494
* Clean up and fix backup/restore by @crobibero in https://github.com/jellyfin/jellyfin/pull/14489
* Fix Serbian ISO 639-2 codes by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14476
* Update github/codeql-action action to v3.29.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14508
* Supress transaction by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14514
* Update dependency Svg.Skia to 3.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14515
* Fix issue with EncodedRecorder streams not showing up under "Active Recordings" by @theshoeshiner in https://github.com/jellyfin/jellyfin/pull/14357
* Fix trickplay extraction ffmpeg error-handling by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14493
* Update github/codeql-action action to v3.29.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14521
* Update DateLastSaved after running metadata savers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14531
* Ignore directory if empty .ignore file is present by @piyushrungta25 in https://github.com/jellyfin/jellyfin/pull/14536
* Add progress reporting to AudioNormalizationTask. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14306
* Fix allow and block queries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14482
* fix file modification date comparisons by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14503
* Preserve interpunct (·) by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14543
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14530
* Also migrate IsFolder by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14554
* Add fallback for keyframe-only trickplay extraction by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14467
* Add extra movflags to fMP4 to take initial audio delay into account by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14553
* Don't fail image saving on missing BaseItem by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14567
* Prevent whitespaces in username during wizard setup by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13604
* Improve extra rule resolution and file handling by @TokerX in https://github.com/jellyfin/jellyfin/pull/14540
* Further refinement of BCP 47 language labeling support by @dyphire in https://github.com/jellyfin/jellyfin/pull/14410
* Enhanced HTTP Range request support for. strm file by @sususu98 in https://github.com/jellyfin/jellyfin/pull/14021
* Extract subtitles of MKS aux files if they're extractable. by @IceStormNG in https://github.com/jellyfin/jellyfin/pull/12718

## New Contributors
* @Fjox made their first contribution in https://github.com/jellyfin/jellyfin/pull/14471
* @sundermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14475
* @queukat made their first contribution in https://github.com/jellyfin/jellyfin/pull/14481
* @theshoeshiner made their first contribution in https://github.com/jellyfin/jellyfin/pull/14357
* @piyushrungta25 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14536
* @TokerX made their first contribution in https://github.com/jellyfin/jellyfin/pull/14540
* @dyphire made their first contribution in https://github.com/jellyfin/jellyfin/pull/14410
* @sususu98 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14021
* @IceStormNG made their first contribution in https://github.com/jellyfin/jellyfin/pull/12718

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc3...v10.11.0-rc4

## What's Changed (since RC2, to RC3)

* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14316
* Fix startup logger, startup health check by @crobibero in https://github.com/jellyfin/jellyfin/pull/14327
* Use dto instead of db object when returning trickplay by @crobibero in https://github.com/jellyfin/jellyfin/pull/14328
* Add act as a stacking option for music albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14333
* Fix QSV "static surface pool size exceeded" on Windows by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14330
* Update dependency System.Linq.Async to 6.0.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14324
* Don't check dynamic metadata removal for static HDR formats by @gnattu in https://github.com/jellyfin/jellyfin/pull/14322
* Update dependency Polly to 8.6.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14338
* fix(devcontainer): correct apt-packages path by @spellr in https://github.com/jellyfin/jellyfin/pull/14235
* Skip missing images when creating collages by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14344
* Cleanup Migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14341
* Make keyframe extraction task cancellable by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14368
* Fix missing music genre metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14332
* Fix issue with syncplay group incorrectly playing content on creation by @Mason-Weigand in https://github.com/jellyfin/jellyfin/pull/14360
* Add migration to migrate disconnected UserData too by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14339
* Adapt LrcLyricParser to new LrcParser version by @Maxr1998 in https://github.com/jellyfin/jellyfin/pull/14263
* Improve cast and crew handling  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14370
* Fix -fps_mode option being applied on input by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14379
* Fix typo in 503 response for API by @arch1eOS in https://github.com/jellyfin/jellyfin/pull/14377
* Fix modification checks and make sure to use UTC by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14347
* Update github/codeql-action action to v3.29.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14389
* Update dependency BitFaster.Caching to 2.5.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14392
* Fix compiler warning for CodeMigration.cs by @gnattu in https://github.com/jellyfin/jellyfin/pull/14390
* Revert invalid Portuguese translations  by @thornbill in https://github.com/jellyfin/jellyfin/pull/14414
* Update github/codeql-action action to v3.29.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14400
* Fix seasons random (#13224) by @maxime-en in https://github.com/jellyfin/jellyfin/pull/14335
* Prefer ALBUMARTISTS to ALBUMARTIST when PreferNonstandardArtistsTag set by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14413
* Fix PeopleHelper.AddPerson Exceptions due to bad meta-data extracts. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14309
* Update dependency Diacritics to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14418
* Only save images when changed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14425
* Only enable VAAPI MJPEG encoder on Intel iHD driver by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14433
* Update dependency z440.atl.core to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14391
* Update Microsoft to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14441
* Update dependency dotnet-ef to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14440
* Added advanced parallel process calculation by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14437
* Add SerilogExpressions reference by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14438
* Update dependency Polly to 8.6.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14455

## New Contributors
* @spellr made their first contribution in https://github.com/jellyfin/jellyfin/pull/14235
* @Mason-Weigand made their first contribution in https://github.com/jellyfin/jellyfin/pull/14360
* @arch1eOS made their first contribution in https://github.com/jellyfin/jellyfin/pull/14377
* @maxime-en made their first contribution in https://github.com/jellyfin/jellyfin/pull/14335
* @evan314159 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14413

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc2...v10.11.0-rc3

## What's Changed (since RC1, to RC2)
* Only show log in Local network by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14241
* Don't attempt to do metadata removal for dovi without fallback by @gnattu in https://github.com/jellyfin/jellyfin/pull/14240
* Use filename for single videos (non-movie/null collections) in MovieResolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14162
* Rework startup topic handling and reenable output to logging framework by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14243
* util forward headers on startup api by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14246
* Fix ExcludeItemId, ExcludeProviderIds and HasAnyProviderId filter by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14249
* Pin Skiasharp version to 3.116.1 by @gnattu in https://github.com/jellyfin/jellyfin/pull/14255
* Ignore null key virtual folders by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14253
* Feature/persistent watch data by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14262
* fix(collection): Do not lock newly created collections by @darioackermann in https://github.com/jellyfin/jellyfin/pull/14259
* fix(Session): don't query DB if queue hasn't changed by @Skaytacium in https://github.com/jellyfin/jellyfin/pull/14244
* Update dependency z440.atl.core to 6.25.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14257
* chore/typo by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14264
* Fix existing media segments not being handled on scan by @ThunderClapLP in https://github.com/jellyfin/jellyfin/pull/14218
* Fix schema name on backup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14269
* Update Microsoft to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14274
* Update dependency dotnet-ef to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14273
* Update dependency Polly to 8.6.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14279
* Fix UserData cleanup task and queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14280
* Properly handle file access issues in some cases by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14272
* Update github/codeql-action action to v3.29.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14287
* Fix People Issues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14284
* Remove appsettings.json loading component from startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14275
* Add explicit check for placeholder ID by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14298
* Only remove image file if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14302
* Always set update action when item does not exist by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14304
* Use proper scheduler that honors the parallel task limit by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14281
* Update dependency z440.atl.core to 6.26.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14315
* Use square root scaling for high framerate videos' bitrate requirements by @gnattu in https://github.com/jellyfin/jellyfin/pull/14314

## New Contributors
* @darioackermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14259
* @Skaytacium made their first contribution in https://github.com/jellyfin/jellyfin/pull/14244
* @ThunderClapLP made their first contribution in https://github.com/jellyfin/jellyfin/pull/14218

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc1...v10.11.0-rc2

## What's Changed (since 10.10.x, to RC1)
* Update issue template version from 10.9.11 to 10.10.0 by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12882
* Auto update issue template version on new release by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12893
* Update dependency Svg.Skia to 2.0.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/12922
* Added + in username regex validator, Test + in username, issue #10414 by @SethPattee in https://github.com/jellyfin/jellyfin/pull/12819
* Add EpisodeExpression for anime file names by @TonyBotongChu in https://github.com/jellyfin/jellyfin/pull/12778
* Update dependency z440.atl.core to 6.7.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12943
* Update github/codeql-action action to v3.27.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/12992
* Update dependency z440.atl.core to 6.8.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12994
* Update dependency AsyncKeyedLock to 7.1.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13007
* Update dotnet monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12792
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13019
* Update skiasharp monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12986
* Update Microsoft to 8.0.11 by @renovate in https://github.com/jellyfin/jellyfin/pull/13021
* Update projects to .NET 9 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13023
* Add dotnet9 to abi compat workflow by @crobibero in https://github.com/jellyfin/jellyfin/pull/13046
* Update Microsoft to v9 (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13022
* Fixed segment providers never presented to UI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13060
* make playlist creation private by default by @dkanada in https://github.com/jellyfin/jellyfin/pull/12853
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13056
* Update dependency Microsoft.NET.Test.Sdk to 17.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13072
* Update dependency AsyncKeyedLock to 7.1.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13089
* Update dependency Svg.Skia to 2.0.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13100
* Fix typo in LibraryOptions by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13097
* Fix typo in guide info endpoint comment by @1hitsong in https://github.com/jellyfin/jellyfin/pull/13117
* Updated DevContainer to Bookworm Debian by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13037
* Added test for ListsingsManager.DeleteListingsProvider(). by @kennethcochran in https://github.com/jellyfin/jellyfin/pull/12793
* Move TV-PG ratings to be in line with PG rating. by @Dessyreqt in https://github.com/jellyfin/jellyfin/pull/12867
* Update dependency MimeTypes to 2.5.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/11222
* Implement TaskTriggerInfoType enum by @LePips in https://github.com/jellyfin/jellyfin/pull/12783
* Removed RemoveOldPlugins configuration flag by @RealGreenDragon in https://github.com/jellyfin/jellyfin/pull/13102
* Update dependency Xunit.SkippableFact to 1.5.23 by @renovate in https://github.com/jellyfin/jellyfin/pull/13134
* Update dependency z440.atl.core to 6.9.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13141
* Update github/codeql-action action to v3.27.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13152
* Update dependency dotnet-ef to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13024
* Determine tv image type by extension if content-type is unavailable by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13076
* Update dependency Serilog.Settings.Configuration to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13192
* Update github/codeql-action action to v3.27.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13203
* Update github/codeql-action action to v3.27.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13215
* Migrate rulesets to .editorconf by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13195
* Update dependency Serilog.AspNetCore to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13193
* Update actions/upload-artifact action to v4.5.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13248
* Update dependency z440.atl.core to 6.10.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13230
* move to new System.Threading.Lock type for better performance by @Ich1goSan in https://github.com/jellyfin/jellyfin/pull/13213
* Update github/codeql-action action to v3.28.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13258
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13263
* Update dependency z440.atl.core to 6.11.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13272
* Update dependency libse to 4.0.10 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13271
* Update actions/setup-dotnet action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13286
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13291
* Update dependency coverlet.collector to 6.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13304
* Update eps1lon/actions-label-merge-conflict action to v3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13327
* Update dependency xunit to 2.9.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13339
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13347
* Prefer ApiKey over api_key in generated URL's by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13342
* Add option to disable deprecated legacy authorization options by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13306
* Update dependency FsCheck.Xunit to v3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13333
* Update dependency z440.atl.core to 6.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13353
* Update Microsoft to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13373
* Update dependency dotnet-ef to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13374
* Update dependency SharpFuzz to 2.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13354
* Add ability to remove a ChannelMapping by @Giermann in https://github.com/jellyfin/jellyfin/pull/12970
* Update dependency coverlet.collector to 6.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13395
* Update dependency z440.atl.core to 6.13.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13403
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13400
* Fix .gzip handling and URL redirection for XML TV guide parsing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13319
* improve documentation for ContainerHelper class by @reuterma24 in https://github.com/jellyfin/jellyfin/pull/13360
* Update github/codeql-action action to v3.28.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13408
* Update dependency FsCheck.Xunit to 3.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13407
* Refactor library.db into jellyfin.db and EFCore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12798
* Update github/codeql-action action to v3.28.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13410
* Remove the ability to auto port forward by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13222
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/11103
* Fix various typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13436
* Update dependency z440.atl.core to 6.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13431
* Use MediaTypeNames where possible by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13440
* Fix typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13438
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13452
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/13444
* chore(ci): Let CI fail independently on each platform by @jsoref in https://github.com/jellyfin/jellyfin/pull/13446
* Remove useless checks and dead code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13405
* Always await instead of directly returning Task by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/12925
* Fix source typo by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13453
* Update github/codeql-action action to v3.28.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13458
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13460
* Removing CollectionFolders from cache when they are deleted on disk. by @sinterdev in https://github.com/jellyfin/jellyfin/pull/13315
* Update dependency z440.atl.core to 6.15.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13477
* Fix build after backports due to EFCore change by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13488
* Update dependency FsCheck.Xunit to 3.1.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13463
* Make StartDate/EndDate nullable by @gnattu in https://github.com/jellyfin/jellyfin/pull/13494
* Enable nullable for AuthorizationInfo by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13485
* Order MediaStream query by StreamIndex by @gnattu in https://github.com/jellyfin/jellyfin/pull/13506
* Remove check-backport CI action by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/13523
* Handle empty image lists gracefully in SplashscreenPostScanTask by @gnattu in https://github.com/jellyfin/jellyfin/pull/13498
* Update github/codeql-action action to v3.28.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13517
* Update dependency z440.atl.core to 6.16.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13521
* Rename CreateOrUpdateItems back to CreateItems by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13527
* Fix Search results are case-sensitive for people by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13516
* Simulate old GetItemValueNames behavior by @gnattu in https://github.com/jellyfin/jellyfin/pull/13539
* Update dependency dotnet-ef to 9.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13548
* Update Microsoft - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13534
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13528
* Write only for query columns to EFCore db by @gnattu in https://github.com/jellyfin/jellyfin/pull/13542
* Fix the issue where the external audio track always defaults. by @choyakawa in https://github.com/jellyfin/jellyfin/pull/13132
* Make the JsonConverters for delimited arrays more generic by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13396
* Change BaseItemEntity ChannelId to nullable Guid by @crobibero in https://github.com/jellyfin/jellyfin/pull/13553
* Disallow incremental updates to JellyfinDbModelSnapshot by @crobibero in https://github.com/jellyfin/jellyfin/pull/13564
* Revert nullability of MediaStream.IsHearingImpaired by @crobibero in https://github.com/jellyfin/jellyfin/pull/13573
* Update dependency z440.atl.core to 6.17.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13567
* Don't allow usernames to have leading or trailing spaces by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13556
* Update appleboy/ssh-action action to v1.2.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13584
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13603
* Update actions/download-artifact action to v4.1.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13625
* Add support for reading and storing Recording MBIDs from file metadata by @lyarenei in https://github.com/jellyfin/jellyfin/pull/12173
* Better exception message when folders or folder items are missing by @IDisposable in https://github.com/jellyfin/jellyfin/pull/13632
* Remove deprecated GetWakeOnLanInfo endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13606
* Don't use RETURNING clause with EFCore by @gnattu in https://github.com/jellyfin/jellyfin/pull/13492
* Update dependency z440.atl.core to 6.18.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13608
* Fix possible NullReferenceException in playlist warning by @l2dy in https://github.com/jellyfin/jellyfin/pull/13643
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13671
* Update dependency z440.atl.core to 6.19.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13683
* Include SortName in LibraryDb migration query by @te9c in https://github.com/jellyfin/jellyfin/pull/13675
* Extract trickplay files into own subdirectory by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13406
* Include CleanName in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13690
* Sort embedded collections in Nfo files by @IDisposable in https://github.com/jellyfin/jellyfin/pull/9560
* Migrate to IExternalUrlProvider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13175
* Update Microsoft to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13702
* Update dependency dotnet-ef to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13703
* Update dependency python to 3.13 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13701
* Fix build and tests by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13718
* Add start index to /Programs/Recommended endpoint by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13696
* Fix subnet contains check by @gnattu in https://github.com/jellyfin/jellyfin/pull/13493
* Update actions/setup-dotnet action to v4.3.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13727
* Add fast-path to getting just the SeriesPresentationUniqueKey for NextUp by @crobibero in https://github.com/jellyfin/jellyfin/pull/13687
* Fix subtitle selection to respect preferred language for forced subtitles by @timminator in https://github.com/jellyfin/jellyfin/pull/13098
* Update actions/download-artifact action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13734
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13738
* Fix IMDb URL for People by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13724
* Fix OnPlaybackStopped task erroring out when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13226
* 2x faster library.db migration, reduced memory pressure by @ferferga in https://github.com/jellyfin/jellyfin/pull/13749
* Rename Islamic Republic of Pakistan to Pakistan by @adiled in https://github.com/jellyfin/jellyfin/pull/13752
* Remove all DB data on item removal, delete internal trickplay files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13753
* Rework season folder parsing by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/11748
* Added Setup overlay app to communicate status of startup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12880
* Add missing singleton by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13761
* Fix Invalid Item Queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13757
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13759
* Disable flaky tests by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13765
* Add ability to provide search pattern to GetFiles by @NooNameR in https://github.com/jellyfin/jellyfin/pull/13691
* Include PeopleBaseItemMap in GetPeople to inlcude Role and SortOrder by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/13616
* Add OpenAPI spec for #12880 by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13764
* Fix Cleanup task not awaiting async methods by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13769
* [Feature] Database code refactor by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13589
* [NOT MERGED!]Add Postgres SQL support by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13451
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13766
* Feature/backup on migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13754
* Extract container, video and audio compatibility checks by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12678
* Change the order of the iso6392.txt file by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13314
* Fix only returning one item from /Item/Latest api. by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12492
* Add override for migration if library.old aready exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13779
* Add eac3 as an audio name format by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13784
* Include UnratedType in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13783
* Fix consumer count off by one when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13220
* Fix validation of VAAPI/QSV render node path by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13786
* Fix Sort by Year Bug (#12101) by @jjwarrenSEP in https://github.com/jellyfin/jellyfin/pull/13733
* Add channel queries to series by @Kevinjil in https://github.com/jellyfin/jellyfin/pull/13356
* Improve SkiaEncoder's font handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13231
* Implement limiting caches by @crobibero in https://github.com/jellyfin/jellyfin/pull/13605
* Fix for Issue #12142: Fix ExtraRuleResolver filtering out top level folders by @mcmcelro in https://github.com/jellyfin/jellyfin/pull/12170
* Fix build and tests by @crobibero in https://github.com/jellyfin/jellyfin/pull/13790
* Add profile condition to limit the number of streams by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/13583
* Reduce allocations, simplifed code, faster implementation, included tests - StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/9369
* feat: allow grouping shows into collections by @jheuel in https://github.com/jellyfin/jellyfin/pull/13236
* Fix cleanup of wrong table in migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13796
* Enable VideoToolbox AV1 decode by @gnattu in https://github.com/jellyfin/jellyfin/pull/13194
* Library.db migration impovements  by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13809
* Fix StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13808
* Update dependency z440.atl.core to 6.20.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13811
* Fix MoveTrickplayFiles migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13807
* Fix playlist order by @quyet-v in https://github.com/jellyfin/jellyfin/pull/13730
* Rework parental ratings by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/12615
* Use pattern matching for null checks by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13793
* Explicitly set default value for enums used in API models by @gnattu in https://github.com/jellyfin/jellyfin/pull/13821
* Fix Tmdb external URL generation by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13817
* Reduce Skia conversions by @ferferga in https://github.com/jellyfin/jellyfin/pull/5366
* Add Dolby Vision tests for Tizen by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12670
* Preserve SplashscreenLocation when updating branding config by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13756
* Cleanup ItemFields by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13818
* Add missing public properties to SystemInfo response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13822
* allow admin users to get Splashscreen even when it's disabled by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13825
* Improve dynamic HDR metadata handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13277
* Import Keyframes into database by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13771
* Trim library names by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13828
* Only remove keyframe cache dir if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13834
* Cleanup extracted files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13760
* Make ReadInputAtNativeFramerate configurable for M3U tuner by @timminator in https://github.com/jellyfin/jellyfin/pull/13773
* Fix ArgumentNullException on playlist creation by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13837
* Use subdirectories to organize extracted data by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13838
* Fix indices and update of ItemValues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13843
* Fix ancestors by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13827
* Send Album Artist and Artist in seperate variables when doing a lyrics search by @scampower3 in https://github.com/jellyfin/jellyfin/pull/13852
* Fix Genre type by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13862
* Update github/codeql-action action to v3.28.14 by @renovate in https://github.com/jellyfin/jellyfin/pull/13863
* Fix backup not written to correct directory by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13853
* Add API support for ELRC word-based lyrics by @AlexDalas in https://github.com/jellyfin/jellyfin/pull/12941
* Fix the migration as the new constraint now uses Value as unique key by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13867
* Translate the ISO-639-2/B codes to ISO-639-2/T. by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13068
* Update github/codeql-action action to v3.28.15 by @renovate in https://github.com/jellyfin/jellyfin/pull/13869
* Fix seeking beyond EOF again by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13871
* Use Guid for parentPrimaryImageItemId by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13874
* Fix InheritedParentalRatingSubValue not set by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13880
* Update Microsoft to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13878
* Update dependency dotnet-ef to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13879
* Fix negated IP addresses without subnet mask not being parsed correctly by @mapret in https://github.com/jellyfin/jellyfin/pull/13854
* Only reselect audio streams when user preference is respected by @gnattu in https://github.com/jellyfin/jellyfin/pull/13832
* Add Genre cleanup and fix cleanup filter queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13891
* Update dependency Svg.Skia to 2.0.0.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13897
* Update dependency FsCheck.Xunit to 3.2.0 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13898
* Add polish age ratings by @relains in https://github.com/jellyfin/jellyfin/pull/13851
* Add ServerName to startup configuration by @thornbill in https://github.com/jellyfin/jellyfin/pull/13901
* Remove the hashed password from startup users response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13904
* Update dependency AsyncKeyedLock to 7.1.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13905
* Safeguard against null value trimming in tag results by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13908
* Update dependency Svg.Skia to 2.0.0.8 by @renovate in https://github.com/jellyfin/jellyfin/pull/13907
* Add DoVi Profile 5 support for Rockchip RKMPP by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13911
* Fix Genre cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13916
* Update dependency libse to 4.0.12 by @renovate in https://github.com/jellyfin/jellyfin/pull/13928
* Fix thumbnail extraction of mpegts videos in FFmpeg 7.1+ by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13942
* Improve video resolution filtering and classification logic by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13332
* Fix SyncPlay WebSocket OpenAPI schemas by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13946
* Add port awareness to startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13913
* Fix OverflowException when scanning media with a very short duration by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13949
* Return SyncPlay group info after creation, add GET group endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13935
* Add Api and startup check for sufficient storage capacity by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13888
* Update dependency z440.atl.core to 6.21.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13967
* Remove 10.11.z EFcore migration warnings by @ferferga in https://github.com/jellyfin/jellyfin/pull/13972
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13981
* Deprecate OnPlaybackXXX API operations in favor of ReportPlaybackXXX by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13993
* Only run merge conflict labler action on pull requests by @felix920506 in https://github.com/jellyfin/jellyfin/pull/13378
* Fix IsInMixedFolder not being set for Extras by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13536
* Rework chapter management by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13847
* Check for path overlaps by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12832
* Create directory before checking for size by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13962
* improved performance of save operations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13889
* Add .gitignore style ignoring by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13906
* Optimize migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13855
* Don't pass through timestamp for image extractor by @gnattu in https://github.com/jellyfin/jellyfin/pull/13999
* Update dependency z440.atl.core to 6.22.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13995
* Fix distinction queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14007
* Fix ItemValue query by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13939
* Unified migration handling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13950
* Add new nuget packages to abi diff by @crobibero in https://github.com/jellyfin/jellyfin/pull/14016
* Fix image extractor with more strict ffmpeg requirement by @gnattu in https://github.com/jellyfin/jellyfin/pull/14013
* Fix startup logger log file order by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14044
* Cleanup Tasks and Validators by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14028
* Update github/codeql-action action to v3.28.17 by @renovate in https://github.com/jellyfin/jellyfin/pull/14046
* Fix trickplay directory path construction by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14036
* Update dependency z440.atl.core to 6.23.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14045
* Add "part" as possible album prefix for stacking by @harry-hart in https://github.com/jellyfin/jellyfin/pull/14022
* Added parental ratings for Indian content by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14050
* Add albumart as recognized filename for music artwork by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14048
* Fix the transparency issue of ASS subtitle rendering in HWA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14024
* Update dependency Serilog.Sinks.File to v7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14017
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14058
* fix #14034 Readd Context provider on Initialise by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14040
* Cleanup file related code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14023
* Recognize file changes and remove data on change by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13839
* Fix cross filesystem dir moving by @gnattu in https://github.com/jellyfin/jellyfin/pull/14063
* Add tests for ManagedFileSystem.MoveDirectory by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14065
* Only consider migrations that have key set for migration.xml migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14061
* Use VBR and MBBRC in QSV encoders for better quality by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14079
* Cleanup external item data cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14072
* Reject invalid replaygain tag value by @gnattu in https://github.com/jellyfin/jellyfin/pull/14082
* Fix Blu-ray metadata: preserve external streams and language metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14077
* added different countries parental ratings by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14069
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14090
* Fix extracted data cleanup in cleanup post scan task by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14083
* Update appleboy/scp-action action to v1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14012
* Update Microsoft to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14103
* Update dependency dotnet-ef to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14102
* Translate query by AncestorIds correctly by @allesmi in https://github.com/jellyfin/jellyfin/pull/14094
* Update dependency z440.atl.core to 6.24.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14122
* Update github/codeql-action action to v3.28.18 by @renovate in https://github.com/jellyfin/jellyfin/pull/14119
* Update dependency Microsoft.CodeAnalysis.BannedApiAnalyzers to v4 by @renovate in https://github.com/jellyfin/jellyfin/pull/14113
* Fix ArgumentNullException in TmdbExternalUrlProvider by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14130
* Update skiasharp monorepo (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13369
* Add Full system backup feature by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13945
* Terminate at null char for audio tags by @gnattu in https://github.com/jellyfin/jellyfin/pull/14100
* Update dependency Microsoft.NET.Test.Sdk to 17.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14143
* Fix ArgumentNullException when downloading season logos by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14141
* Enable OpenCL deinterlacer for AMF on Windows when available by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14144
* Fix collection behavior when sorting by rating or runtime by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14148
* Ensure subfolders are processed in folders containing one video file by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14140
* Make name sorting case-insensitive by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14153
* Add SVG to transparent image types by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14160
* Update dependency Svg.Skia to 3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13933
* Offload 1080p+ subtitle scaling to RKRGA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14179
* Round RemoteImage CommunityRating to nearest tenths when sorting by @SenorSmartyPants in https://github.com/jellyfin/jellyfin/pull/13145
* Localization/iso6392.txt: Correct the Portuguese entries by @baka0815 in https://github.com/jellyfin/jellyfin/pull/14030
* Fix unittests by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14202
* Update dependency Microsoft.NET.Test.Sdk to 17.14.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14211
* Update github/codeql-action action to v3.28.19 by @renovate in https://github.com/jellyfin/jellyfin/pull/14212
* Add partition helper by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14039
* Add multiple options for internal locking by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14047
* Backup MigrationHistory as well by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14136
* Update dependency FsCheck.Xunit to 3.3.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14216
* Fix server not auto restarting by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14215
* Add ExcludeItemIds filtering to UserViewBuilder.Filter by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14203
* Fix missing logging of connections by disallowed IPs by @lf- in https://github.com/jellyfin/jellyfin/pull/14011
* Prune trickplay data on regenerate and scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14085
* Update XmlTv tests to use UTC date formats by @telans in https://github.com/jellyfin/jellyfin/pull/14163
* Add declarative backups for migrations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14135
* Allow custom plugin provided database providers to be loaded by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14171
* Add cache-control: no-cache to index.html if selfhosted by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14222
* Migrate all known old migrations even when not applied in migration.xml by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14217
* Feature/version check in library migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14105
* Fix DirectoryNotFoundException for backdrop folders in trickplay by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14223
* Fix metadata not refreshing in negative UTC timezones by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14225
* Add support for delete from playlist call with api key by @sharinganthief in https://github.com/jellyfin/jellyfin/pull/14154
* Fix race condition in SessionManager.GetSessionInfo by @moalhaddar in https://github.com/jellyfin/jellyfin/pull/14131
* Update issue report.yml by @felix920506 in https://github.com/jellyfin/jellyfin/pull/14099
* Fix broken chapter image placeholders when no image is present by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14230
* Fix source directory for setup template by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14228
* always sort season by index number by @qiqian in https://github.com/jellyfin/jellyfin/pull/13307
* Add year parameter to TMDB series cache key by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14209
* Fix search for missing metadata overriding existing metadata by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12908

## New Contributors
* @HadrienPatte made their first contribution in https://github.com/jellyfin/jellyfin/pull/12882
* @SethPattee made their first contribution in https://github.com/jellyfin/jellyfin/pull/12819
* @TonyBotongChu made their first contribution in https://github.com/jellyfin/jellyfin/pull/12778
* @kennethcochran made their first contribution in https://github.com/jellyfin/jellyfin/pull/12793
* @Dessyreqt made their first contribution in https://github.com/jellyfin/jellyfin/pull/12867
* @LePips made their first contribution in https://github.com/jellyfin/jellyfin/pull/12783
* @Ich1goSan made their first contribution in https://github.com/jellyfin/jellyfin/pull/13213
* @Giermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/12970
* @reuterma24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13360
* @jsoref made their first contribution in https://github.com/jellyfin/jellyfin/pull/11103
* @sinterdev made their first contribution in https://github.com/jellyfin/jellyfin/pull/13315
* @tkloy24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13516
* @choyakawa made their first contribution in https://github.com/jellyfin/jellyfin/pull/13132
* @Jxiced made their first contribution in https://github.com/jellyfin/jellyfin/pull/13556
* @te9c made their first contribution in https://github.com/jellyfin/jellyfin/pull/13675
* @timminator made their first contribution in https://github.com/jellyfin/jellyfin/pull/13098
* @adiled made their first contribution in https://github.com/jellyfin/jellyfin/pull/13752
* @NooNameR made their first contribution in https://github.com/jellyfin/jellyfin/pull/13691
* @baka0815 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13314
* @jjwarrenSEP made their first contribution in https://github.com/jellyfin/jellyfin/pull/13733
* @Kevinjil made their first contribution in https://github.com/jellyfin/jellyfin/pull/13356
* @mcmcelro made their first contribution in https://github.com/jellyfin/jellyfin/pull/12170
* @jheuel made their first contribution in https://github.com/jellyfin/jellyfin/pull/13236
* @quyet-v made their first contribution in https://github.com/jellyfin/jellyfin/pull/13730
* @KGT1 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13756
* @AlexDalas made their first contribution in https://github.com/jellyfin/jellyfin/pull/12941
* @mapret made their first contribution in https://github.com/jellyfin/jellyfin/pull/13854
* @relains made their first contribution in https://github.com/jellyfin/jellyfin/pull/13851
* @harry-hart made their first contribution in https://github.com/jellyfin/jellyfin/pull/14022
* @SoumyadipAuddy made their first contribution in https://github.com/jellyfin/jellyfin/pull/14050
* @allesmi made their first contribution in https://github.com/jellyfin/jellyfin/pull/14094
* @shanepowell made their first contribution in https://github.com/jellyfin/jellyfin/pull/14202
* @lf- made their first contribution in https://github.com/jellyfin/jellyfin/pull/14011
* @sharinganthief made their first contribution in https://github.com/jellyfin/jellyfin/pull/14154
* @moalhaddar made their first contribution in https://github.com/jellyfin/jellyfin/pull/14131
* @qiqian made their first contribution in https://github.com/jellyfin/jellyfin/pull/13307

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.10.7...v10.11.0-rc1

### v10.11.0-rc6 (pre-release) - 2025-09-25
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc6

# :rocket: Jellyfin Server 10.11.0 RC6

We are pleased to announce the sixth release candidate preview release of Jellyfin 10.11.0!

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC1-5 users should have a seamless upgrade, though **you should rescan all libraries and run a PeopleRefresh after updating**. If you have any questions, please ask in our Matrix chat.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc6` or `preview` tags.

## What's Changed (since RC5)

* Fix anamorphic video detection (#14640) by @GeneMarks in https://github.com/jellyfin/jellyfin/pull/14648
* Update github/codeql-action action to v3.29.10 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14670
* Update github/codeql-action action to v3.29.11 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14684
* Delay initialization of singleton services during migration CoreInitialisation stage by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14653
* Run background ffmpeg tasks as ProcessPriorityClass.BelowNormal by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14651
* Fix GetSimilarItems to exclude the searched for item Id by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14686
* Update dependency FsCheck.Xunit to 3.3.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14701
* Use existing userData when filtering by IsPlayed by @crobibero in https://github.com/jellyfin/jellyfin/pull/14703
* Normalizer cleanup by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14711
* fix ProbeProvider.HasChanged: if file date OR file size changed by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14674
* Update dependency Svg.Skia to 3.0.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14691
* Update dependency Polly to 8.6.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14690
* Correct Album Artists merge logic by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14655
* Update .Net Core to .Net by @ShalokShalom in https://github.com/jellyfin/jellyfin/pull/14718
* Update dependency NEbml to 1.1.0.5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14732
* Update github/codeql-action action to v3.30.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14730
* Update actions/setup-dotnet action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14738
* AudioNormalizationTask db progress saving by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14550
* Add more robust error handling for AudioNormalizationTask by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14728
* Fix latest items grouping by collection type by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14736
* Update actions/setup-python action to v6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14740
* Update actions/stale action to v10 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14741
* Update github/codeql-action action to v3.30.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14748
* Refactor Display preference manager by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14056
* Preserve 3D format on metadata refresh by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14742
* Skip non-media folders in movie resolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14724
* Additional debug logging for SQLite connections by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14753
* Don't use ffprobe frame options on audio probe by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14773
* Update github/codeql-action action to v3.30.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14767
* Update Microsoft to 9.0.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14769
* Update dependency dotnet-ef to v9.0.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14768
* Seal Emby.Naming.Video.StackResolver.StackMetadata to silence a compiler warning by @varoonp123 in https://github.com/jellyfin/jellyfin/pull/14764
* Sort trailers before teasers  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14715
* Add 1-second tolerance to resume playback completion check by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14774
* Reenable pooling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14778
* Improve optimistic locking behavior by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14779
* Change Spanish variants order in iso6392.txt to make Castillian the "default" version by @a-collado in https://github.com/jellyfin/jellyfin/pull/14777
* Never replace BoxSet LinkedChildren on update by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14723
* Add fast path to check for empty ignore files by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14782
* Fix several Stackoverflows by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14783
* Various cleanups by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14785
* Avoid constant arrays as arguments by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14784
* Fix duplicate media entries when sorting by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14404
* Allow non-admin users to subscribe to their own Sessions by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13767
* Fix IsPlayed by @crobibero in https://github.com/jellyfin/jellyfin/pull/14786
* Reenable common PRAGMA setters by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14791
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.13 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14790
* Add ec3 to audio file extensions by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14799
* Update dependency TMDbLib to 2.3.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14800
* Fix sync disposal of async-created IAsyncDisposable objects by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14755
* Temp/options and isplayed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14795
* Update dependency Newtonsoft.Json to 13.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14807
* Update Microsoft to 4.14.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14808
* #14751 Only migrate providerids that match assumption by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14810
* Fix playlist move from smaller to larger index by @kgarner7 in https://github.com/jellyfin/jellyfin/pull/14794
* Fix root folder not being saved to Db if nessesary by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14819
* Update dependency Svg.Skia to 3.2.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14815
* Make migration handle parent cleanup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14817
* Revert limit hack by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14820
* Skip removed images when updating images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14823
* Update dependency z440.atl.core to 7.5.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14793
* Attach before updating/deleting to avoid DbUpdateConcurrencyException by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14746
* fix: add back missing behavior for HasAnyProviderId by @revam in https://github.com/jellyfin/jellyfin/pull/14831
* Fix groupings not applied by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14826
* Add schema to 503 headers by @crobibero in https://github.com/jellyfin/jellyfin/pull/14840
* Fix Image loading by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14842
* Fix ordering where exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14843
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.15 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14830
* Update skiasharp monorepo by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14849
* Fix CA1051 warning, Change public field to auto-property by @tjwalkr3 in https://github.com/jellyfin/jellyfin/pull/14827
* Fix collections one-off by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14814
* Add People Dedup and multiple progress fixes by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14848
* Include ListOrder on Import by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14854
* Fix people SortOrder by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14852
* Apply filter server side by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14856

## New Contributors
* @GeneMarks made their first contribution in https://github.com/jellyfin/jellyfin/pull/14648
* @ShalokShalom made their first contribution in https://github.com/jellyfin/jellyfin/pull/14718
* @varoonp123 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14764
* @kgarner7 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14794
* @tjwalkr3 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14827

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc5...v10.11.0-rc6


## What's Changed (since RC4; to RC5)
* Update actions/download-artifact action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14590
* Revert "Merge pull request #13604 from Jxiced/master" by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14593
* Update github/codeql-action action to v3.29.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14604
* Update dependency Svg.Skia to 3.0.5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14597
* Update github/codeql-action action to v3.29.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14606
* Update Microsoft to 9.0.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14584
* Update dependency dotnet-ef to 9.0.8 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14583
* Always save images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14600
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14612
* Update dependency z440.atl.core to 7.3.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14615
* Refactor query from EXISTS to JOIN to avoid API timeouts with large libraries by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14557
* Update dependency UTF.Unknown to 2.6.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14599
* Update actions/checkout action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14631
* Update github/codeql-action action to v3.29.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14636
* Fix GetBaseItemDto to return related item counts via SQL count by @crobibero in https://github.com/jellyfin/jellyfin/pull/14634
* Fix GetBaseItemDto to return related item counts via SQL count by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14610
* Change Spanish; Latin language code according to BCP 47 specification by @a-collado in https://github.com/jellyfin/jellyfin/pull/14639
* Fix AlbumArtistIds filter to use correct ItemValueType by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14641

## New Contributors
* @a-collado made their first contribution in https://github.com/jellyfin/jellyfin/pull/14639

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc4...v10.11.0-rc5

## What's Changed (since RC3, to RC4)

* Use IDatabaseCreator instead of relying on History repository by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14465
* vob file support by @Fjox in https://github.com/jellyfin/jellyfin/pull/14471
* Update dependency z440.atl.core to 7.1.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14469
* Allow loading of Database options for DB provider by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14466
* Fix refreshing the library cannot delete old attachments by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14461
* Update dependency Diacritics to 4.0.17 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14477
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14485
* Ensure UserData stays unique on delete by @sundermann in https://github.com/jellyfin/jellyfin/pull/14475
* ﻿Drawing: make SkiaEncoder more robust when reading image dimensions by @queukat in https://github.com/jellyfin/jellyfin/pull/14481
* Delete old migrations on restore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14486
* Update dependency z440.atl.core to 7.2.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14496
* Update dependency NEbml to v1 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14490
* improve userdata migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14488
* Use RequestHelpers.GetSession in SessionWebSocketListener by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14494
* Clean up and fix backup/restore by @crobibero in https://github.com/jellyfin/jellyfin/pull/14489
* Fix Serbian ISO 639-2 codes by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14476
* Update github/codeql-action action to v3.29.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14508
* Supress transaction by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14514
* Update dependency Svg.Skia to 3.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14515
* Fix issue with EncodedRecorder streams not showing up under "Active Recordings" by @theshoeshiner in https://github.com/jellyfin/jellyfin/pull/14357
* Fix trickplay extraction ffmpeg error-handling by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14493
* Update github/codeql-action action to v3.29.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14521
* Update DateLastSaved after running metadata savers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14531
* Ignore directory if empty .ignore file is present by @piyushrungta25 in https://github.com/jellyfin/jellyfin/pull/14536
* Add progress reporting to AudioNormalizationTask. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14306
* Fix allow and block queries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14482
* fix file modification date comparisons by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14503
* Preserve interpunct (·) by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14543
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14530
* Also migrate IsFolder by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14554
* Add fallback for keyframe-only trickplay extraction by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14467
* Add extra movflags to fMP4 to take initial audio delay into account by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14553
* Don't fail image saving on missing BaseItem by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14567
* Prevent whitespaces in username during wizard setup by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13604
* Improve extra rule resolution and file handling by @TokerX in https://github.com/jellyfin/jellyfin/pull/14540
* Further refinement of BCP 47 language labeling support by @dyphire in https://github.com/jellyfin/jellyfin/pull/14410
* Enhanced HTTP Range request support for. strm file by @sususu98 in https://github.com/jellyfin/jellyfin/pull/14021
* Extract subtitles of MKS aux files if they're extractable. by @IceStormNG in https://github.com/jellyfin/jellyfin/pull/12718

## New Contributors
* @Fjox made their first contribution in https://github.com/jellyfin/jellyfin/pull/14471
* @sundermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14475
* @queukat made their first contribution in https://github.com/jellyfin/jellyfin/pull/14481
* @theshoeshiner made their first contribution in https://github.com/jellyfin/jellyfin/pull/14357
* @piyushrungta25 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14536
* @TokerX made their first contribution in https://github.com/jellyfin/jellyfin/pull/14540
* @dyphire made their first contribution in https://github.com/jellyfin/jellyfin/pull/14410
* @sususu98 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14021
* @IceStormNG made their first contribution in https://github.com/jellyfin/jellyfin/pull/12718

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc3...v10.11.0-rc4

## What's Changed (since RC2, to RC3)

* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14316
* Fix startup logger, startup health check by @crobibero in https://github.com/jellyfin/jellyfin/pull/14327
* Use dto instead of db object when returning trickplay by @crobibero in https://github.com/jellyfin/jellyfin/pull/14328
* Add act as a stacking option for music albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14333
* Fix QSV "static surface pool size exceeded" on Windows by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14330
* Update dependency System.Linq.Async to 6.0.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14324
* Don't check dynamic metadata removal for static HDR formats by @gnattu in https://github.com/jellyfin/jellyfin/pull/14322
* Update dependency Polly to 8.6.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14338
* fix(devcontainer): correct apt-packages path by @spellr in https://github.com/jellyfin/jellyfin/pull/14235
* Skip missing images when creating collages by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14344
* Cleanup Migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14341
* Make keyframe extraction task cancellable by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14368
* Fix missing music genre metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14332
* Fix issue with syncplay group incorrectly playing content on creation by @Mason-Weigand in https://github.com/jellyfin/jellyfin/pull/14360
* Add migration to migrate disconnected UserData too by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14339
* Adapt LrcLyricParser to new LrcParser version by @Maxr1998 in https://github.com/jellyfin/jellyfin/pull/14263
* Improve cast and crew handling  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14370
* Fix -fps_mode option being applied on input by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14379
* Fix typo in 503 response for API by @arch1eOS in https://github.com/jellyfin/jellyfin/pull/14377
* Fix modification checks and make sure to use UTC by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14347
* Update github/codeql-action action to v3.29.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14389
* Update dependency BitFaster.Caching to 2.5.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14392
* Fix compiler warning for CodeMigration.cs by @gnattu in https://github.com/jellyfin/jellyfin/pull/14390
* Revert invalid Portuguese translations  by @thornbill in https://github.com/jellyfin/jellyfin/pull/14414
* Update github/codeql-action action to v3.29.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14400
* Fix seasons random (#13224) by @maxime-en in https://github.com/jellyfin/jellyfin/pull/14335
* Prefer ALBUMARTISTS to ALBUMARTIST when PreferNonstandardArtistsTag set by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14413
* Fix PeopleHelper.AddPerson Exceptions due to bad meta-data extracts. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14309
* Update dependency Diacritics to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14418
* Only save images when changed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14425
* Only enable VAAPI MJPEG encoder on Intel iHD driver by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14433
* Update dependency z440.atl.core to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14391
* Update Microsoft to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14441
* Update dependency dotnet-ef to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14440
* Added advanced parallel process calculation by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14437
* Add SerilogExpressions reference by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14438
* Update dependency Polly to 8.6.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14455

## New Contributors
* @spellr made their first contribution in https://github.com/jellyfin/jellyfin/pull/14235
* @Mason-Weigand made their first contribution in https://github.com/jellyfin/jellyfin/pull/14360
* @arch1eOS made their first contribution in https://github.com/jellyfin/jellyfin/pull/14377
* @maxime-en made their first contribution in https://github.com/jellyfin/jellyfin/pull/14335
* @evan314159 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14413

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc2...v10.11.0-rc3

## What's Changed (since RC1, to RC2)
* Only show log in Local network by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14241
* Don't attempt to do metadata removal for dovi without fallback by @gnattu in https://github.com/jellyfin/jellyfin/pull/14240
* Use filename for single videos (non-movie/null collections) in MovieResolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14162
* Rework startup topic handling and reenable output to logging framework by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14243
* util forward headers on startup api by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14246
* Fix ExcludeItemId, ExcludeProviderIds and HasAnyProviderId filter by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14249
* Pin Skiasharp version to 3.116.1 by @gnattu in https://github.com/jellyfin/jellyfin/pull/14255
* Ignore null key virtual folders by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14253
* Feature/persistent watch data by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14262
* fix(collection): Do not lock newly created collections by @darioackermann in https://github.com/jellyfin/jellyfin/pull/14259
* fix(Session): don't query DB if queue hasn't changed by @Skaytacium in https://github.com/jellyfin/jellyfin/pull/14244
* Update dependency z440.atl.core to 6.25.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14257
* chore/typo by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14264
* Fix existing media segments not being handled on scan by @ThunderClapLP in https://github.com/jellyfin/jellyfin/pull/14218
* Fix schema name on backup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14269
* Update Microsoft to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14274
* Update dependency dotnet-ef to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14273
* Update dependency Polly to 8.6.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14279
* Fix UserData cleanup task and queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14280
* Properly handle file access issues in some cases by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14272
* Update github/codeql-action action to v3.29.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14287
* Fix People Issues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14284
* Remove appsettings.json loading component from startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14275
* Add explicit check for placeholder ID by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14298
* Only remove image file if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14302
* Always set update action when item does not exist by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14304
* Use proper scheduler that honors the parallel task limit by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14281
* Update dependency z440.atl.core to 6.26.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14315
* Use square root scaling for high framerate videos' bitrate requirements by @gnattu in https://github.com/jellyfin/jellyfin/pull/14314

## New Contributors
* @darioackermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14259
* @Skaytacium made their first contribution in https://github.com/jellyfin/jellyfin/pull/14244
* @ThunderClapLP made their first contribution in https://github.com/jellyfin/jellyfin/pull/14218

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc1...v10.11.0-rc2

## What's Changed (since 10.10.x, to RC1)
* Update issue template version from 10.9.11 to 10.10.0 by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12882
* Auto update issue template version on new release by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12893
* Update dependency Svg.Skia to 2.0.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/12922
* Added + in username regex validator, Test + in username, issue #10414 by @SethPattee in https://github.com/jellyfin/jellyfin/pull/12819
* Add EpisodeExpression for anime file names by @TonyBotongChu in https://github.com/jellyfin/jellyfin/pull/12778
* Update dependency z440.atl.core to 6.7.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12943
* Update github/codeql-action action to v3.27.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/12992
* Update dependency z440.atl.core to 6.8.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12994
* Update dependency AsyncKeyedLock to 7.1.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13007
* Update dotnet monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12792
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13019
* Update skiasharp monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12986
* Update Microsoft to 8.0.11 by @renovate in https://github.com/jellyfin/jellyfin/pull/13021
* Update projects to .NET 9 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13023
* Add dotnet9 to abi compat workflow by @crobibero in https://github.com/jellyfin/jellyfin/pull/13046
* Update Microsoft to v9 (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13022
* Fixed segment providers never presented to UI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13060
* make playlist creation private by default by @dkanada in https://github.com/jellyfin/jellyfin/pull/12853
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13056
* Update dependency Microsoft.NET.Test.Sdk to 17.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13072
* Update dependency AsyncKeyedLock to 7.1.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13089
* Update dependency Svg.Skia to 2.0.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13100
* Fix typo in LibraryOptions by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13097
* Fix typo in guide info endpoint comment by @1hitsong in https://github.com/jellyfin/jellyfin/pull/13117
* Updated DevContainer to Bookworm Debian by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13037
* Added test for ListsingsManager.DeleteListingsProvider(). by @kennethcochran in https://github.com/jellyfin/jellyfin/pull/12793
* Move TV-PG ratings to be in line with PG rating. by @Dessyreqt in https://github.com/jellyfin/jellyfin/pull/12867
* Update dependency MimeTypes to 2.5.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/11222
* Implement TaskTriggerInfoType enum by @LePips in https://github.com/jellyfin/jellyfin/pull/12783
* Removed RemoveOldPlugins configuration flag by @RealGreenDragon in https://github.com/jellyfin/jellyfin/pull/13102
* Update dependency Xunit.SkippableFact to 1.5.23 by @renovate in https://github.com/jellyfin/jellyfin/pull/13134
* Update dependency z440.atl.core to 6.9.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13141
* Update github/codeql-action action to v3.27.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13152
* Update dependency dotnet-ef to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13024
* Determine tv image type by extension if content-type is unavailable by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13076
* Update dependency Serilog.Settings.Configuration to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13192
* Update github/codeql-action action to v3.27.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13203
* Update github/codeql-action action to v3.27.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13215
* Migrate rulesets to .editorconf by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13195
* Update dependency Serilog.AspNetCore to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13193
* Update actions/upload-artifact action to v4.5.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13248
* Update dependency z440.atl.core to 6.10.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13230
* move to new System.Threading.Lock type for better performance by @Ich1goSan in https://github.com/jellyfin/jellyfin/pull/13213
* Update github/codeql-action action to v3.28.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13258
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13263
* Update dependency z440.atl.core to 6.11.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13272
* Update dependency libse to 4.0.10 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13271
* Update actions/setup-dotnet action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13286
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13291
* Update dependency coverlet.collector to 6.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13304
* Update eps1lon/actions-label-merge-conflict action to v3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13327
* Update dependency xunit to 2.9.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13339
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13347
* Prefer ApiKey over api_key in generated URL's by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13342
* Add option to disable deprecated legacy authorization options by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13306
* Update dependency FsCheck.Xunit to v3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13333
* Update dependency z440.atl.core to 6.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13353
* Update Microsoft to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13373
* Update dependency dotnet-ef to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13374
* Update dependency SharpFuzz to 2.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13354
* Add ability to remove a ChannelMapping by @Giermann in https://github.com/jellyfin/jellyfin/pull/12970
* Update dependency coverlet.collector to 6.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13395
* Update dependency z440.atl.core to 6.13.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13403
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13400
* Fix .gzip handling and URL redirection for XML TV guide parsing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13319
* improve documentation for ContainerHelper class by @reuterma24 in https://github.com/jellyfin/jellyfin/pull/13360
* Update github/codeql-action action to v3.28.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13408
* Update dependency FsCheck.Xunit to 3.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13407
* Refactor library.db into jellyfin.db and EFCore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12798
* Update github/codeql-action action to v3.28.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13410
* Remove the ability to auto port forward by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13222
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/11103
* Fix various typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13436
* Update dependency z440.atl.core to 6.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13431
* Use MediaTypeNames where possible by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13440
* Fix typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13438
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13452
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/13444
* chore(ci): Let CI fail independently on each platform by @jsoref in https://github.com/jellyfin/jellyfin/pull/13446
* Remove useless checks and dead code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13405
* Always await instead of directly returning Task by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/12925
* Fix source typo by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13453
* Update github/codeql-action action to v3.28.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13458
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13460
* Removing CollectionFolders from cache when they are deleted on disk. by @sinterdev in https://github.com/jellyfin/jellyfin/pull/13315
* Update dependency z440.atl.core to 6.15.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13477
* Fix build after backports due to EFCore change by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13488
* Update dependency FsCheck.Xunit to 3.1.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13463
* Make StartDate/EndDate nullable by @gnattu in https://github.com/jellyfin/jellyfin/pull/13494
* Enable nullable for AuthorizationInfo by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13485
* Order MediaStream query by StreamIndex by @gnattu in https://github.com/jellyfin/jellyfin/pull/13506
* Remove check-backport CI action by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/13523
* Handle empty image lists gracefully in SplashscreenPostScanTask by @gnattu in https://github.com/jellyfin/jellyfin/pull/13498
* Update github/codeql-action action to v3.28.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13517
* Update dependency z440.atl.core to 6.16.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13521
* Rename CreateOrUpdateItems back to CreateItems by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13527
* Fix Search results are case-sensitive for people by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13516
* Simulate old GetItemValueNames behavior by @gnattu in https://github.com/jellyfin/jellyfin/pull/13539
* Update dependency dotnet-ef to 9.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13548
* Update Microsoft - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13534
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13528
* Write only for query columns to EFCore db by @gnattu in https://github.com/jellyfin/jellyfin/pull/13542
* Fix the issue where the external audio track always defaults. by @choyakawa in https://github.com/jellyfin/jellyfin/pull/13132
* Make the JsonConverters for delimited arrays more generic by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13396
* Change BaseItemEntity ChannelId to nullable Guid by @crobibero in https://github.com/jellyfin/jellyfin/pull/13553
* Disallow incremental updates to JellyfinDbModelSnapshot by @crobibero in https://github.com/jellyfin/jellyfin/pull/13564
* Revert nullability of MediaStream.IsHearingImpaired by @crobibero in https://github.com/jellyfin/jellyfin/pull/13573
* Update dependency z440.atl.core to 6.17.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13567
* Don't allow usernames to have leading or trailing spaces by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13556
* Update appleboy/ssh-action action to v1.2.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13584
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13603
* Update actions/download-artifact action to v4.1.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13625
* Add support for reading and storing Recording MBIDs from file metadata by @lyarenei in https://github.com/jellyfin/jellyfin/pull/12173
* Better exception message when folders or folder items are missing by @IDisposable in https://github.com/jellyfin/jellyfin/pull/13632
* Remove deprecated GetWakeOnLanInfo endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13606
* Don't use RETURNING clause with EFCore by @gnattu in https://github.com/jellyfin/jellyfin/pull/13492
* Update dependency z440.atl.core to 6.18.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13608
* Fix possible NullReferenceException in playlist warning by @l2dy in https://github.com/jellyfin/jellyfin/pull/13643
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13671
* Update dependency z440.atl.core to 6.19.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13683
* Include SortName in LibraryDb migration query by @te9c in https://github.com/jellyfin/jellyfin/pull/13675
* Extract trickplay files into own subdirectory by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13406
* Include CleanName in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13690
* Sort embedded collections in Nfo files by @IDisposable in https://github.com/jellyfin/jellyfin/pull/9560
* Migrate to IExternalUrlProvider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13175
* Update Microsoft to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13702
* Update dependency dotnet-ef to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13703
* Update dependency python to 3.13 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13701
* Fix build and tests by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13718
* Add start index to /Programs/Recommended endpoint by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13696
* Fix subnet contains check by @gnattu in https://github.com/jellyfin/jellyfin/pull/13493
* Update actions/setup-dotnet action to v4.3.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13727
* Add fast-path to getting just the SeriesPresentationUniqueKey for NextUp by @crobibero in https://github.com/jellyfin/jellyfin/pull/13687
* Fix subtitle selection to respect preferred language for forced subtitles by @timminator in https://github.com/jellyfin/jellyfin/pull/13098
* Update actions/download-artifact action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13734
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13738
* Fix IMDb URL for People by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13724
* Fix OnPlaybackStopped task erroring out when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13226
* 2x faster library.db migration, reduced memory pressure by @ferferga in https://github.com/jellyfin/jellyfin/pull/13749
* Rename Islamic Republic of Pakistan to Pakistan by @adiled in https://github.com/jellyfin/jellyfin/pull/13752
* Remove all DB data on item removal, delete internal trickplay files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13753
* Rework season folder parsing by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/11748
* Added Setup overlay app to communicate status of startup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12880
* Add missing singleton by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13761
* Fix Invalid Item Queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13757
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13759
* Disable flaky tests by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13765
* Add ability to provide search pattern to GetFiles by @NooNameR in https://github.com/jellyfin/jellyfin/pull/13691
* Include PeopleBaseItemMap in GetPeople to inlcude Role and SortOrder by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/13616
* Add OpenAPI spec for #12880 by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13764
* Fix Cleanup task not awaiting async methods by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13769
* [Feature] Database code refactor by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13589
* [NOT MERGED!]Add Postgres SQL support by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13451
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13766
* Feature/backup on migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13754
* Extract container, video and audio compatibility checks by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12678
* Change the order of the iso6392.txt file by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13314
* Fix only returning one item from /Item/Latest api. by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12492
* Add override for migration if library.old aready exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13779
* Add eac3 as an audio name format by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13784
* Include UnratedType in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13783
* Fix consumer count off by one when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13220
* Fix validation of VAAPI/QSV render node path by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13786
* Fix Sort by Year Bug (#12101) by @jjwarrenSEP in https://github.com/jellyfin/jellyfin/pull/13733
* Add channel queries to series by @Kevinjil in https://github.com/jellyfin/jellyfin/pull/13356
* Improve SkiaEncoder's font handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13231
* Implement limiting caches by @crobibero in https://github.com/jellyfin/jellyfin/pull/13605
* Fix for Issue #12142: Fix ExtraRuleResolver filtering out top level folders by @mcmcelro in https://github.com/jellyfin/jellyfin/pull/12170
* Fix build and tests by @crobibero in https://github.com/jellyfin/jellyfin/pull/13790
* Add profile condition to limit the number of streams by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/13583
* Reduce allocations, simplifed code, faster implementation, included tests - StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/9369
* feat: allow grouping shows into collections by @jheuel in https://github.com/jellyfin/jellyfin/pull/13236
* Fix cleanup of wrong table in migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13796
* Enable VideoToolbox AV1 decode by @gnattu in https://github.com/jellyfin/jellyfin/pull/13194
* Library.db migration impovements  by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13809
* Fix StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13808
* Update dependency z440.atl.core to 6.20.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13811
* Fix MoveTrickplayFiles migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13807
* Fix playlist order by @quyet-v in https://github.com/jellyfin/jellyfin/pull/13730
* Rework parental ratings by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/12615
* Use pattern matching for null checks by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13793
* Explicitly set default value for enums used in API models by @gnattu in https://github.com/jellyfin/jellyfin/pull/13821
* Fix Tmdb external URL generation by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13817
* Reduce Skia conversions by @ferferga in https://github.com/jellyfin/jellyfin/pull/5366
* Add Dolby Vision tests for Tizen by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12670
* Preserve SplashscreenLocation when updating branding config by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13756
* Cleanup ItemFields by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13818
* Add missing public properties to SystemInfo response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13822
* allow admin users to get Splashscreen even when it's disabled by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13825
* Improve dynamic HDR metadata handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13277
* Import Keyframes into database by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13771
* Trim library names by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13828
* Only remove keyframe cache dir if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13834
* Cleanup extracted files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13760
* Make ReadInputAtNativeFramerate configurable for M3U tuner by @timminator in https://github.com/jellyfin/jellyfin/pull/13773
* Fix ArgumentNullException on playlist creation by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13837
* Use subdirectories to organize extracted data by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13838
* Fix indices and update of ItemValues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13843
* Fix ancestors by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13827
* Send Album Artist and Artist in seperate variables when doing a lyrics search by @scampower3 in https://github.com/jellyfin/jellyfin/pull/13852
* Fix Genre type by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13862
* Update github/codeql-action action to v3.28.14 by @renovate in https://github.com/jellyfin/jellyfin/pull/13863
* Fix backup not written to correct directory by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13853
* Add API support for ELRC word-based lyrics by @AlexDalas in https://github.com/jellyfin/jellyfin/pull/12941
* Fix the migration as the new constraint now uses Value as unique key by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13867
* Translate the ISO-639-2/B codes to ISO-639-2/T. by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13068
* Update github/codeql-action action to v3.28.15 by @renovate in https://github.com/jellyfin/jellyfin/pull/13869
* Fix seeking beyond EOF again by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13871
* Use Guid for parentPrimaryImageItemId by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13874
* Fix InheritedParentalRatingSubValue not set by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13880
* Update Microsoft to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13878
* Update dependency dotnet-ef to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13879
* Fix negated IP addresses without subnet mask not being parsed correctly by @mapret in https://github.com/jellyfin/jellyfin/pull/13854
* Only reselect audio streams when user preference is respected by @gnattu in https://github.com/jellyfin/jellyfin/pull/13832
* Add Genre cleanup and fix cleanup filter queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13891
* Update dependency Svg.Skia to 2.0.0.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13897
* Update dependency FsCheck.Xunit to 3.2.0 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13898
* Add polish age ratings by @relains in https://github.com/jellyfin/jellyfin/pull/13851
* Add ServerName to startup configuration by @thornbill in https://github.com/jellyfin/jellyfin/pull/13901
* Remove the hashed password from startup users response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13904
* Update dependency AsyncKeyedLock to 7.1.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13905
* Safeguard against null value trimming in tag results by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13908
* Update dependency Svg.Skia to 2.0.0.8 by @renovate in https://github.com/jellyfin/jellyfin/pull/13907
* Add DoVi Profile 5 support for Rockchip RKMPP by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13911
* Fix Genre cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13916
* Update dependency libse to 4.0.12 by @renovate in https://github.com/jellyfin/jellyfin/pull/13928
* Fix thumbnail extraction of mpegts videos in FFmpeg 7.1+ by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13942
* Improve video resolution filtering and classification logic by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13332
* Fix SyncPlay WebSocket OpenAPI schemas by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13946
* Add port awareness to startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13913
* Fix OverflowException when scanning media with a very short duration by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13949
* Return SyncPlay group info after creation, add GET group endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13935
* Add Api and startup check for sufficient storage capacity by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13888
* Update dependency z440.atl.core to 6.21.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13967
* Remove 10.11.z EFcore migration warnings by @ferferga in https://github.com/jellyfin/jellyfin/pull/13972
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13981
* Deprecate OnPlaybackXXX API operations in favor of ReportPlaybackXXX by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13993
* Only run merge conflict labler action on pull requests by @felix920506 in https://github.com/jellyfin/jellyfin/pull/13378
* Fix IsInMixedFolder not being set for Extras by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13536
* Rework chapter management by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13847
* Check for path overlaps by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12832
* Create directory before checking for size by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13962
* improved performance of save operations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13889
* Add .gitignore style ignoring by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13906
* Optimize migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13855
* Don't pass through timestamp for image extractor by @gnattu in https://github.com/jellyfin/jellyfin/pull/13999
* Update dependency z440.atl.core to 6.22.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13995
* Fix distinction queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14007
* Fix ItemValue query by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13939
* Unified migration handling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13950
* Add new nuget packages to abi diff by @crobibero in https://github.com/jellyfin/jellyfin/pull/14016
* Fix image extractor with more strict ffmpeg requirement by @gnattu in https://github.com/jellyfin/jellyfin/pull/14013
* Fix startup logger log file order by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14044
* Cleanup Tasks and Validators by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14028
* Update github/codeql-action action to v3.28.17 by @renovate in https://github.com/jellyfin/jellyfin/pull/14046
* Fix trickplay directory path construction by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14036
* Update dependency z440.atl.core to 6.23.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14045
* Add "part" as possible album prefix for stacking by @harry-hart in https://github.com/jellyfin/jellyfin/pull/14022
* Added parental ratings for Indian content by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14050
* Add albumart as recognized filename for music artwork by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14048
* Fix the transparency issue of ASS subtitle rendering in HWA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14024
* Update dependency Serilog.Sinks.File to v7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14017
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14058
* fix #14034 Readd Context provider on Initialise by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14040
* Cleanup file related code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14023
* Recognize file changes and remove data on change by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13839
* Fix cross filesystem dir moving by @gnattu in https://github.com/jellyfin/jellyfin/pull/14063
* Add tests for ManagedFileSystem.MoveDirectory by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14065
* Only consider migrations that have key set for migration.xml migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14061
* Use VBR and MBBRC in QSV encoders for better quality by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14079
* Cleanup external item data cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14072
* Reject invalid replaygain tag value by @gnattu in https://github.com/jellyfin/jellyfin/pull/14082
* Fix Blu-ray metadata: preserve external streams and language metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14077
* added different countries parental ratings by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14069
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14090
* Fix extracted data cleanup in cleanup post scan task by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14083
* Update appleboy/scp-action action to v1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14012
* Update Microsoft to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14103
* Update dependency dotnet-ef to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14102
* Translate query by AncestorIds correctly by @allesmi in https://github.com/jellyfin/jellyfin/pull/14094
* Update dependency z440.atl.core to 6.24.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14122
* Update github/codeql-action action to v3.28.18 by @renovate in https://github.com/jellyfin/jellyfin/pull/14119
* Update dependency Microsoft.CodeAnalysis.BannedApiAnalyzers to v4 by @renovate in https://github.com/jellyfin/jellyfin/pull/14113
* Fix ArgumentNullException in TmdbExternalUrlProvider by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14130
* Update skiasharp monorepo (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13369
* Add Full system backup feature by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13945
* Terminate at null char for audio tags by @gnattu in https://github.com/jellyfin/jellyfin/pull/14100
* Update dependency Microsoft.NET.Test.Sdk to 17.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14143
* Fix ArgumentNullException when downloading season logos by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14141
* Enable OpenCL deinterlacer for AMF on Windows when available by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14144
* Fix collection behavior when sorting by rating or runtime by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14148
* Ensure subfolders are processed in folders containing one video file by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14140
* Make name sorting case-insensitive by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14153
* Add SVG to transparent image types by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14160
* Update dependency Svg.Skia to 3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13933
* Offload 1080p+ subtitle scaling to RKRGA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14179
* Round RemoteImage CommunityRating to nearest tenths when sorting by @SenorSmartyPants in https://github.com/jellyfin/jellyfin/pull/13145
* Localization/iso6392.txt: Correct the Portuguese entries by @baka0815 in https://github.com/jellyfin/jellyfin/pull/14030
* Fix unittests by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14202
* Update dependency Microsoft.NET.Test.Sdk to 17.14.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14211
* Update github/codeql-action action to v3.28.19 by @renovate in https://github.com/jellyfin/jellyfin/pull/14212
* Add partition helper by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14039
* Add multiple options for internal locking by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14047
* Backup MigrationHistory as well by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14136
* Update dependency FsCheck.Xunit to 3.3.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14216
* Fix server not auto restarting by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14215
* Add ExcludeItemIds filtering to UserViewBuilder.Filter by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14203
* Fix missing logging of connections by disallowed IPs by @lf- in https://github.com/jellyfin/jellyfin/pull/14011
* Prune trickplay data on regenerate and scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14085
* Update XmlTv tests to use UTC date formats by @telans in https://github.com/jellyfin/jellyfin/pull/14163
* Add declarative backups for migrations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14135
* Allow custom plugin provided database providers to be loaded by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14171
* Add cache-control: no-cache to index.html if selfhosted by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14222
* Migrate all known old migrations even when not applied in migration.xml by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14217
* Feature/version check in library migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14105
* Fix DirectoryNotFoundException for backdrop folders in trickplay by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14223
* Fix metadata not refreshing in negative UTC timezones by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14225
* Add support for delete from playlist call with api key by @sharinganthief in https://github.com/jellyfin/jellyfin/pull/14154
* Fix race condition in SessionManager.GetSessionInfo by @moalhaddar in https://github.com/jellyfin/jellyfin/pull/14131
* Update issue report.yml by @felix920506 in https://github.com/jellyfin/jellyfin/pull/14099
* Fix broken chapter image placeholders when no image is present by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14230
* Fix source directory for setup template by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14228
* always sort season by index number by @qiqian in https://github.com/jellyfin/jellyfin/pull/13307
* Add year parameter to TMDB series cache key by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14209
* Fix search for missing metadata overriding existing metadata by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12908

## New Contributors
* @HadrienPatte made their first contribution in https://github.com/jellyfin/jellyfin/pull/12882
* @SethPattee made their first contribution in https://github.com/jellyfin/jellyfin/pull/12819
* @TonyBotongChu made their first contribution in https://github.com/jellyfin/jellyfin/pull/12778
* @kennethcochran made their first contribution in https://github.com/jellyfin/jellyfin/pull/12793
* @Dessyreqt made their first contribution in https://github.com/jellyfin/jellyfin/pull/12867
* @LePips made their first contribution in https://github.com/jellyfin/jellyfin/pull/12783
* @Ich1goSan made their first contribution in https://github.com/jellyfin/jellyfin/pull/13213
* @Giermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/12970
* @reuterma24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13360
* @jsoref made their first contribution in https://github.com/jellyfin/jellyfin/pull/11103
* @sinterdev made their first contribution in https://github.com/jellyfin/jellyfin/pull/13315
* @tkloy24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13516
* @choyakawa made their first contribution in https://github.com/jellyfin/jellyfin/pull/13132
* @Jxiced made their first contribution in https://github.com/jellyfin/jellyfin/pull/13556
* @te9c made their first contribution in https://github.com/jellyfin/jellyfin/pull/13675
* @timminator made their first contribution in https://github.com/jellyfin/jellyfin/pull/13098
* @adiled made their first contribution in https://github.com/jellyfin/jellyfin/pull/13752
* @NooNameR made their first contribution in https://github.com/jellyfin/jellyfin/pull/13691
* @baka0815 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13314
* @jjwarrenSEP made their first contribution in https://github.com/jellyfin/jellyfin/pull/13733
* @Kevinjil made their first contribution in https://github.com/jellyfin/jellyfin/pull/13356
* @mcmcelro made their first contribution in https://github.com/jellyfin/jellyfin/pull/12170
* @jheuel made their first contribution in https://github.com/jellyfin/jellyfin/pull/13236
* @quyet-v made their first contribution in https://github.com/jellyfin/jellyfin/pull/13730
* @KGT1 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13756
* @AlexDalas made their first contribution in https://github.com/jellyfin/jellyfin/pull/12941
* @mapret made their first contribution in https://github.com/jellyfin/jellyfin/pull/13854
* @relains made their first contribution in https://github.com/jellyfin/jellyfin/pull/13851
* @harry-hart made their first contribution in https://github.com/jellyfin/jellyfin/pull/14022
* @SoumyadipAuddy made their first contribution in https://github.com/jellyfin/jellyfin/pull/14050
* @allesmi made their first contribution in https://github.com/jellyfin/jellyfin/pull/14094
* @shanepowell made their first contribution in https://github.com/jellyfin/jellyfin/pull/14202
* @lf- made their first contribution in https://github.com/jellyfin/jellyfin/pull/14011
* @sharinganthief made their first contribution in https://github.com/jellyfin/jellyfin/pull/14154
* @moalhaddar made their first contribution in https://github.com/jellyfin/jellyfin/pull/14131
* @qiqian made their first contribution in https://github.com/jellyfin/jellyfin/pull/13307

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.10.7...v10.11.0-rc1

### v10.11.0-rc5 (pre-release) - 2025-08-13
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc5

# :rocket: Jellyfin Server 10.11.0 RC5

We are pleased to announce the fifth release candidate preview release of Jellyfin 10.11.0!

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC1-4 users should have a seamless upgrade. If you have any questions, please ask in our Matrix chat.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc5` or `preview` tags.

## What's Changed (since RC4)
* Update actions/download-artifact action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14590
* Revert "Merge pull request #13604 from Jxiced/master" by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14593
* Update github/codeql-action action to v3.29.6 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14604
* Update dependency Svg.Skia to 3.0.5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14597
* Update github/codeql-action action to v3.29.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14606
* Update Microsoft to 9.0.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14584
* Update dependency dotnet-ef to 9.0.8 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14583
* Always save images by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14600
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14612
* Update dependency z440.atl.core to 7.3.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14615
* Refactor query from EXISTS to JOIN to avoid API timeouts with large libraries by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14557
* Update dependency UTF.Unknown to 2.6.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14599
* Update actions/checkout action to v5 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14631
* Update github/codeql-action action to v3.29.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14636
* Fix GetBaseItemDto to return related item counts via SQL count by @crobibero in https://github.com/jellyfin/jellyfin/pull/14634
* Fix GetBaseItemDto to return related item counts via SQL count by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14610
* Change Spanish; Latin language code according to BCP 47 specification by @a-collado in https://github.com/jellyfin/jellyfin/pull/14639
* Fix AlbumArtistIds filter to use correct ItemValueType by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14641

## New Contributors
* @a-collado made their first contribution in https://github.com/jellyfin/jellyfin/pull/14639

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc4...v10.11.0-rc5

## What's Changed (since RC3, to RC4)

* Use IDatabaseCreator instead of relying on History repository by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14465
* vob file support by @Fjox in https://github.com/jellyfin/jellyfin/pull/14471
* Update dependency z440.atl.core to 7.1.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14469
* Allow loading of Database options for DB provider by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14466
* Fix refreshing the library cannot delete old attachments by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14461
* Update dependency Diacritics to 4.0.17 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14477
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14485
* Ensure UserData stays unique on delete by @sundermann in https://github.com/jellyfin/jellyfin/pull/14475
* ﻿Drawing: make SkiaEncoder more robust when reading image dimensions by @queukat in https://github.com/jellyfin/jellyfin/pull/14481
* Delete old migrations on restore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14486
* Update dependency z440.atl.core to 7.2.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14496
* Update dependency NEbml to v1 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14490
* improve userdata migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14488
* Use RequestHelpers.GetSession in SessionWebSocketListener by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14494
* Clean up and fix backup/restore by @crobibero in https://github.com/jellyfin/jellyfin/pull/14489
* Fix Serbian ISO 639-2 codes by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14476
* Update github/codeql-action action to v3.29.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14508
* Supress transaction by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14514
* Update dependency Svg.Skia to 3.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14515
* Fix issue with EncodedRecorder streams not showing up under "Active Recordings" by @theshoeshiner in https://github.com/jellyfin/jellyfin/pull/14357
* Fix trickplay extraction ffmpeg error-handling by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14493
* Update github/codeql-action action to v3.29.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14521
* Update DateLastSaved after running metadata savers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14531
* Ignore directory if empty .ignore file is present by @piyushrungta25 in https://github.com/jellyfin/jellyfin/pull/14536
* Add progress reporting to AudioNormalizationTask. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14306
* Fix allow and block queries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14482
* fix file modification date comparisons by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14503
* Preserve interpunct (·) by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14543
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14530
* Also migrate IsFolder by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14554
* Add fallback for keyframe-only trickplay extraction by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14467
* Add extra movflags to fMP4 to take initial audio delay into account by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14553
* Don't fail image saving on missing BaseItem by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14567
* Prevent whitespaces in username during wizard setup by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13604
* Improve extra rule resolution and file handling by @TokerX in https://github.com/jellyfin/jellyfin/pull/14540
* Further refinement of BCP 47 language labeling support by @dyphire in https://github.com/jellyfin/jellyfin/pull/14410
* Enhanced HTTP Range request support for. strm file by @sususu98 in https://github.com/jellyfin/jellyfin/pull/14021
* Extract subtitles of MKS aux files if they're extractable. by @IceStormNG in https://github.com/jellyfin/jellyfin/pull/12718

## New Contributors
* @Fjox made their first contribution in https://github.com/jellyfin/jellyfin/pull/14471
* @sundermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14475
* @queukat made their first contribution in https://github.com/jellyfin/jellyfin/pull/14481
* @theshoeshiner made their first contribution in https://github.com/jellyfin/jellyfin/pull/14357
* @piyushrungta25 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14536
* @TokerX made their first contribution in https://github.com/jellyfin/jellyfin/pull/14540
* @dyphire made their first contribution in https://github.com/jellyfin/jellyfin/pull/14410
* @sususu98 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14021
* @IceStormNG made their first contribution in https://github.com/jellyfin/jellyfin/pull/12718

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc3...v10.11.0-rc4

## What's Changed (since RC2, to RC3)

* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14316
* Fix startup logger, startup health check by @crobibero in https://github.com/jellyfin/jellyfin/pull/14327
* Use dto instead of db object when returning trickplay by @crobibero in https://github.com/jellyfin/jellyfin/pull/14328
* Add act as a stacking option for music albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14333
* Fix QSV "static surface pool size exceeded" on Windows by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14330
* Update dependency System.Linq.Async to 6.0.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14324
* Don't check dynamic metadata removal for static HDR formats by @gnattu in https://github.com/jellyfin/jellyfin/pull/14322
* Update dependency Polly to 8.6.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14338
* fix(devcontainer): correct apt-packages path by @spellr in https://github.com/jellyfin/jellyfin/pull/14235
* Skip missing images when creating collages by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14344
* Cleanup Migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14341
* Make keyframe extraction task cancellable by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14368
* Fix missing music genre metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14332
* Fix issue with syncplay group incorrectly playing content on creation by @Mason-Weigand in https://github.com/jellyfin/jellyfin/pull/14360
* Add migration to migrate disconnected UserData too by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14339
* Adapt LrcLyricParser to new LrcParser version by @Maxr1998 in https://github.com/jellyfin/jellyfin/pull/14263
* Improve cast and crew handling  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14370
* Fix -fps_mode option being applied on input by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14379
* Fix typo in 503 response for API by @arch1eOS in https://github.com/jellyfin/jellyfin/pull/14377
* Fix modification checks and make sure to use UTC by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14347
* Update github/codeql-action action to v3.29.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14389
* Update dependency BitFaster.Caching to 2.5.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14392
* Fix compiler warning for CodeMigration.cs by @gnattu in https://github.com/jellyfin/jellyfin/pull/14390
* Revert invalid Portuguese translations  by @thornbill in https://github.com/jellyfin/jellyfin/pull/14414
* Update github/codeql-action action to v3.29.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14400
* Fix seasons random (#13224) by @maxime-en in https://github.com/jellyfin/jellyfin/pull/14335
* Prefer ALBUMARTISTS to ALBUMARTIST when PreferNonstandardArtistsTag set by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14413
* Fix PeopleHelper.AddPerson Exceptions due to bad meta-data extracts. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14309
* Update dependency Diacritics to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14418
* Only save images when changed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14425
* Only enable VAAPI MJPEG encoder on Intel iHD driver by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14433
* Update dependency z440.atl.core to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14391
* Update Microsoft to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14441
* Update dependency dotnet-ef to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14440
* Added advanced parallel process calculation by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14437
* Add SerilogExpressions reference by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14438
* Update dependency Polly to 8.6.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14455

## New Contributors
* @spellr made their first contribution in https://github.com/jellyfin/jellyfin/pull/14235
* @Mason-Weigand made their first contribution in https://github.com/jellyfin/jellyfin/pull/14360
* @arch1eOS made their first contribution in https://github.com/jellyfin/jellyfin/pull/14377
* @maxime-en made their first contribution in https://github.com/jellyfin/jellyfin/pull/14335
* @evan314159 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14413

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc2...v10.11.0-rc3

## What's Changed (since RC1, to RC2)
* Only show log in Local network by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14241
* Don't attempt to do metadata removal for dovi without fallback by @gnattu in https://github.com/jellyfin/jellyfin/pull/14240
* Use filename for single videos (non-movie/null collections) in MovieResolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14162
* Rework startup topic handling and reenable output to logging framework by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14243
* util forward headers on startup api by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14246
* Fix ExcludeItemId, ExcludeProviderIds and HasAnyProviderId filter by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14249
* Pin Skiasharp version to 3.116.1 by @gnattu in https://github.com/jellyfin/jellyfin/pull/14255
* Ignore null key virtual folders by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14253
* Feature/persistent watch data by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14262
* fix(collection): Do not lock newly created collections by @darioackermann in https://github.com/jellyfin/jellyfin/pull/14259
* fix(Session): don't query DB if queue hasn't changed by @Skaytacium in https://github.com/jellyfin/jellyfin/pull/14244
* Update dependency z440.atl.core to 6.25.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14257
* chore/typo by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14264
* Fix existing media segments not being handled on scan by @ThunderClapLP in https://github.com/jellyfin/jellyfin/pull/14218
* Fix schema name on backup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14269
* Update Microsoft to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14274
* Update dependency dotnet-ef to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14273
* Update dependency Polly to 8.6.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14279
* Fix UserData cleanup task and queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14280
* Properly handle file access issues in some cases by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14272
* Update github/codeql-action action to v3.29.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14287
* Fix People Issues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14284
* Remove appsettings.json loading component from startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14275
* Add explicit check for placeholder ID by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14298
* Only remove image file if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14302
* Always set update action when item does not exist by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14304
* Use proper scheduler that honors the parallel task limit by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14281
* Update dependency z440.atl.core to 6.26.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14315
* Use square root scaling for high framerate videos' bitrate requirements by @gnattu in https://github.com/jellyfin/jellyfin/pull/14314

## New Contributors
* @darioackermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14259
* @Skaytacium made their first contribution in https://github.com/jellyfin/jellyfin/pull/14244
* @ThunderClapLP made their first contribution in https://github.com/jellyfin/jellyfin/pull/14218

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc1...v10.11.0-rc2

## What's Changed (since 10.10.x, to RC1)
* Update issue template version from 10.9.11 to 10.10.0 by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12882
* Auto update issue template version on new release by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12893
* Update dependency Svg.Skia to 2.0.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/12922
* Added + in username regex validator, Test + in username, issue #10414 by @SethPattee in https://github.com/jellyfin/jellyfin/pull/12819
* Add EpisodeExpression for anime file names by @TonyBotongChu in https://github.com/jellyfin/jellyfin/pull/12778
* Update dependency z440.atl.core to 6.7.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12943
* Update github/codeql-action action to v3.27.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/12992
* Update dependency z440.atl.core to 6.8.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12994
* Update dependency AsyncKeyedLock to 7.1.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13007
* Update dotnet monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12792
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13019
* Update skiasharp monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12986
* Update Microsoft to 8.0.11 by @renovate in https://github.com/jellyfin/jellyfin/pull/13021
* Update projects to .NET 9 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13023
* Add dotnet9 to abi compat workflow by @crobibero in https://github.com/jellyfin/jellyfin/pull/13046
* Update Microsoft to v9 (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13022
* Fixed segment providers never presented to UI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13060
* make playlist creation private by default by @dkanada in https://github.com/jellyfin/jellyfin/pull/12853
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13056
* Update dependency Microsoft.NET.Test.Sdk to 17.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13072
* Update dependency AsyncKeyedLock to 7.1.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13089
* Update dependency Svg.Skia to 2.0.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13100
* Fix typo in LibraryOptions by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13097
* Fix typo in guide info endpoint comment by @1hitsong in https://github.com/jellyfin/jellyfin/pull/13117
* Updated DevContainer to Bookworm Debian by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13037
* Added test for ListsingsManager.DeleteListingsProvider(). by @kennethcochran in https://github.com/jellyfin/jellyfin/pull/12793
* Move TV-PG ratings to be in line with PG rating. by @Dessyreqt in https://github.com/jellyfin/jellyfin/pull/12867
* Update dependency MimeTypes to 2.5.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/11222
* Implement TaskTriggerInfoType enum by @LePips in https://github.com/jellyfin/jellyfin/pull/12783
* Removed RemoveOldPlugins configuration flag by @RealGreenDragon in https://github.com/jellyfin/jellyfin/pull/13102
* Update dependency Xunit.SkippableFact to 1.5.23 by @renovate in https://github.com/jellyfin/jellyfin/pull/13134
* Update dependency z440.atl.core to 6.9.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13141
* Update github/codeql-action action to v3.27.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13152
* Update dependency dotnet-ef to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13024
* Determine tv image type by extension if content-type is unavailable by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13076
* Update dependency Serilog.Settings.Configuration to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13192
* Update github/codeql-action action to v3.27.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13203
* Update github/codeql-action action to v3.27.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13215
* Migrate rulesets to .editorconf by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13195
* Update dependency Serilog.AspNetCore to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13193
* Update actions/upload-artifact action to v4.5.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13248
* Update dependency z440.atl.core to 6.10.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13230
* move to new System.Threading.Lock type for better performance by @Ich1goSan in https://github.com/jellyfin/jellyfin/pull/13213
* Update github/codeql-action action to v3.28.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13258
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13263
* Update dependency z440.atl.core to 6.11.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13272
* Update dependency libse to 4.0.10 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13271
* Update actions/setup-dotnet action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13286
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13291
* Update dependency coverlet.collector to 6.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13304
* Update eps1lon/actions-label-merge-conflict action to v3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13327
* Update dependency xunit to 2.9.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13339
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13347
* Prefer ApiKey over api_key in generated URL's by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13342
* Add option to disable deprecated legacy authorization options by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13306
* Update dependency FsCheck.Xunit to v3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13333
* Update dependency z440.atl.core to 6.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13353
* Update Microsoft to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13373
* Update dependency dotnet-ef to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13374
* Update dependency SharpFuzz to 2.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13354
* Add ability to remove a ChannelMapping by @Giermann in https://github.com/jellyfin/jellyfin/pull/12970
* Update dependency coverlet.collector to 6.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13395
* Update dependency z440.atl.core to 6.13.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13403
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13400
* Fix .gzip handling and URL redirection for XML TV guide parsing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13319
* improve documentation for ContainerHelper class by @reuterma24 in https://github.com/jellyfin/jellyfin/pull/13360
* Update github/codeql-action action to v3.28.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13408
* Update dependency FsCheck.Xunit to 3.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13407
* Refactor library.db into jellyfin.db and EFCore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12798
* Update github/codeql-action action to v3.28.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13410
* Remove the ability to auto port forward by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13222
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/11103
* Fix various typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13436
* Update dependency z440.atl.core to 6.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13431
* Use MediaTypeNames where possible by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13440
* Fix typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13438
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13452
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/13444
* chore(ci): Let CI fail independently on each platform by @jsoref in https://github.com/jellyfin/jellyfin/pull/13446
* Remove useless checks and dead code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13405
* Always await instead of directly returning Task by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/12925
* Fix source typo by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13453
* Update github/codeql-action action to v3.28.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13458
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13460
* Removing CollectionFolders from cache when they are deleted on disk. by @sinterdev in https://github.com/jellyfin/jellyfin/pull/13315
* Update dependency z440.atl.core to 6.15.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13477
* Fix build after backports due to EFCore change by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13488
* Update dependency FsCheck.Xunit to 3.1.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13463
* Make StartDate/EndDate nullable by @gnattu in https://github.com/jellyfin/jellyfin/pull/13494
* Enable nullable for AuthorizationInfo by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13485
* Order MediaStream query by StreamIndex by @gnattu in https://github.com/jellyfin/jellyfin/pull/13506
* Remove check-backport CI action by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/13523
* Handle empty image lists gracefully in SplashscreenPostScanTask by @gnattu in https://github.com/jellyfin/jellyfin/pull/13498
* Update github/codeql-action action to v3.28.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13517
* Update dependency z440.atl.core to 6.16.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13521
* Rename CreateOrUpdateItems back to CreateItems by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13527
* Fix Search results are case-sensitive for people by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13516
* Simulate old GetItemValueNames behavior by @gnattu in https://github.com/jellyfin/jellyfin/pull/13539
* Update dependency dotnet-ef to 9.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13548
* Update Microsoft - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13534
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13528
* Write only for query columns to EFCore db by @gnattu in https://github.com/jellyfin/jellyfin/pull/13542
* Fix the issue where the external audio track always defaults. by @choyakawa in https://github.com/jellyfin/jellyfin/pull/13132
* Make the JsonConverters for delimited arrays more generic by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13396
* Change BaseItemEntity ChannelId to nullable Guid by @crobibero in https://github.com/jellyfin/jellyfin/pull/13553
* Disallow incremental updates to JellyfinDbModelSnapshot by @crobibero in https://github.com/jellyfin/jellyfin/pull/13564
* Revert nullability of MediaStream.IsHearingImpaired by @crobibero in https://github.com/jellyfin/jellyfin/pull/13573
* Update dependency z440.atl.core to 6.17.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13567
* Don't allow usernames to have leading or trailing spaces by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13556
* Update appleboy/ssh-action action to v1.2.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13584
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13603
* Update actions/download-artifact action to v4.1.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13625
* Add support for reading and storing Recording MBIDs from file metadata by @lyarenei in https://github.com/jellyfin/jellyfin/pull/12173
* Better exception message when folders or folder items are missing by @IDisposable in https://github.com/jellyfin/jellyfin/pull/13632
* Remove deprecated GetWakeOnLanInfo endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13606
* Don't use RETURNING clause with EFCore by @gnattu in https://github.com/jellyfin/jellyfin/pull/13492
* Update dependency z440.atl.core to 6.18.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13608
* Fix possible NullReferenceException in playlist warning by @l2dy in https://github.com/jellyfin/jellyfin/pull/13643
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13671
* Update dependency z440.atl.core to 6.19.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13683
* Include SortName in LibraryDb migration query by @te9c in https://github.com/jellyfin/jellyfin/pull/13675
* Extract trickplay files into own subdirectory by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13406
* Include CleanName in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13690
* Sort embedded collections in Nfo files by @IDisposable in https://github.com/jellyfin/jellyfin/pull/9560
* Migrate to IExternalUrlProvider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13175
* Update Microsoft to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13702
* Update dependency dotnet-ef to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13703
* Update dependency python to 3.13 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13701
* Fix build and tests by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13718
* Add start index to /Programs/Recommended endpoint by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13696
* Fix subnet contains check by @gnattu in https://github.com/jellyfin/jellyfin/pull/13493
* Update actions/setup-dotnet action to v4.3.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13727
* Add fast-path to getting just the SeriesPresentationUniqueKey for NextUp by @crobibero in https://github.com/jellyfin/jellyfin/pull/13687
* Fix subtitle selection to respect preferred language for forced subtitles by @timminator in https://github.com/jellyfin/jellyfin/pull/13098
* Update actions/download-artifact action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13734
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13738
* Fix IMDb URL for People by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13724
* Fix OnPlaybackStopped task erroring out when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13226
* 2x faster library.db migration, reduced memory pressure by @ferferga in https://github.com/jellyfin/jellyfin/pull/13749
* Rename Islamic Republic of Pakistan to Pakistan by @adiled in https://github.com/jellyfin/jellyfin/pull/13752
* Remove all DB data on item removal, delete internal trickplay files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13753
* Rework season folder parsing by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/11748
* Added Setup overlay app to communicate status of startup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12880
* Add missing singleton by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13761
* Fix Invalid Item Queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13757
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13759
* Disable flaky tests by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13765
* Add ability to provide search pattern to GetFiles by @NooNameR in https://github.com/jellyfin/jellyfin/pull/13691
* Include PeopleBaseItemMap in GetPeople to inlcude Role and SortOrder by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/13616
* Add OpenAPI spec for #12880 by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13764
* Fix Cleanup task not awaiting async methods by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13769
* [Feature] Database code refactor by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13589
* [NOT MERGED!]Add Postgres SQL support by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13451
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13766
* Feature/backup on migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13754
* Extract container, video and audio compatibility checks by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12678
* Change the order of the iso6392.txt file by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13314
* Fix only returning one item from /Item/Latest api. by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12492
* Add override for migration if library.old aready exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13779
* Add eac3 as an audio name format by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13784
* Include UnratedType in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13783
* Fix consumer count off by one when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13220
* Fix validation of VAAPI/QSV render node path by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13786
* Fix Sort by Year Bug (#12101) by @jjwarrenSEP in https://github.com/jellyfin/jellyfin/pull/13733
* Add channel queries to series by @Kevinjil in https://github.com/jellyfin/jellyfin/pull/13356
* Improve SkiaEncoder's font handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13231
* Implement limiting caches by @crobibero in https://github.com/jellyfin/jellyfin/pull/13605
* Fix for Issue #12142: Fix ExtraRuleResolver filtering out top level folders by @mcmcelro in https://github.com/jellyfin/jellyfin/pull/12170
* Fix build and tests by @crobibero in https://github.com/jellyfin/jellyfin/pull/13790
* Add profile condition to limit the number of streams by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/13583
* Reduce allocations, simplifed code, faster implementation, included tests - StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/9369
* feat: allow grouping shows into collections by @jheuel in https://github.com/jellyfin/jellyfin/pull/13236
* Fix cleanup of wrong table in migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13796
* Enable VideoToolbox AV1 decode by @gnattu in https://github.com/jellyfin/jellyfin/pull/13194
* Library.db migration impovements  by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13809
* Fix StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13808
* Update dependency z440.atl.core to 6.20.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13811
* Fix MoveTrickplayFiles migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13807
* Fix playlist order by @quyet-v in https://github.com/jellyfin/jellyfin/pull/13730
* Rework parental ratings by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/12615
* Use pattern matching for null checks by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13793
* Explicitly set default value for enums used in API models by @gnattu in https://github.com/jellyfin/jellyfin/pull/13821
* Fix Tmdb external URL generation by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13817
* Reduce Skia conversions by @ferferga in https://github.com/jellyfin/jellyfin/pull/5366
* Add Dolby Vision tests for Tizen by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12670
* Preserve SplashscreenLocation when updating branding config by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13756
* Cleanup ItemFields by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13818
* Add missing public properties to SystemInfo response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13822
* allow admin users to get Splashscreen even when it's disabled by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13825
* Improve dynamic HDR metadata handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13277
* Import Keyframes into database by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13771
* Trim library names by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13828
* Only remove keyframe cache dir if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13834
* Cleanup extracted files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13760
* Make ReadInputAtNativeFramerate configurable for M3U tuner by @timminator in https://github.com/jellyfin/jellyfin/pull/13773
* Fix ArgumentNullException on playlist creation by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13837
* Use subdirectories to organize extracted data by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13838
* Fix indices and update of ItemValues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13843
* Fix ancestors by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13827
* Send Album Artist and Artist in seperate variables when doing a lyrics search by @scampower3 in https://github.com/jellyfin/jellyfin/pull/13852
* Fix Genre type by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13862
* Update github/codeql-action action to v3.28.14 by @renovate in https://github.com/jellyfin/jellyfin/pull/13863
* Fix backup not written to correct directory by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13853
* Add API support for ELRC word-based lyrics by @AlexDalas in https://github.com/jellyfin/jellyfin/pull/12941
* Fix the migration as the new constraint now uses Value as unique key by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13867
* Translate the ISO-639-2/B codes to ISO-639-2/T. by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13068
* Update github/codeql-action action to v3.28.15 by @renovate in https://github.com/jellyfin/jellyfin/pull/13869
* Fix seeking beyond EOF again by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13871
* Use Guid for parentPrimaryImageItemId by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13874
* Fix InheritedParentalRatingSubValue not set by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13880
* Update Microsoft to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13878
* Update dependency dotnet-ef to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13879
* Fix negated IP addresses without subnet mask not being parsed correctly by @mapret in https://github.com/jellyfin/jellyfin/pull/13854
* Only reselect audio streams when user preference is respected by @gnattu in https://github.com/jellyfin/jellyfin/pull/13832
* Add Genre cleanup and fix cleanup filter queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13891
* Update dependency Svg.Skia to 2.0.0.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13897
* Update dependency FsCheck.Xunit to 3.2.0 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13898
* Add polish age ratings by @relains in https://github.com/jellyfin/jellyfin/pull/13851
* Add ServerName to startup configuration by @thornbill in https://github.com/jellyfin/jellyfin/pull/13901
* Remove the hashed password from startup users response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13904
* Update dependency AsyncKeyedLock to 7.1.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13905
* Safeguard against null value trimming in tag results by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13908
* Update dependency Svg.Skia to 2.0.0.8 by @renovate in https://github.com/jellyfin/jellyfin/pull/13907
* Add DoVi Profile 5 support for Rockchip RKMPP by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13911
* Fix Genre cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13916
* Update dependency libse to 4.0.12 by @renovate in https://github.com/jellyfin/jellyfin/pull/13928
* Fix thumbnail extraction of mpegts videos in FFmpeg 7.1+ by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13942
* Improve video resolution filtering and classification logic by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13332
* Fix SyncPlay WebSocket OpenAPI schemas by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13946
* Add port awareness to startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13913
* Fix OverflowException when scanning media with a very short duration by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13949
* Return SyncPlay group info after creation, add GET group endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13935
* Add Api and startup check for sufficient storage capacity by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13888
* Update dependency z440.atl.core to 6.21.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13967
* Remove 10.11.z EFcore migration warnings by @ferferga in https://github.com/jellyfin/jellyfin/pull/13972
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13981
* Deprecate OnPlaybackXXX API operations in favor of ReportPlaybackXXX by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13993
* Only run merge conflict labler action on pull requests by @felix920506 in https://github.com/jellyfin/jellyfin/pull/13378
* Fix IsInMixedFolder not being set for Extras by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13536
* Rework chapter management by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13847
* Check for path overlaps by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12832
* Create directory before checking for size by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13962
* improved performance of save operations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13889
* Add .gitignore style ignoring by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13906
* Optimize migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13855
* Don't pass through timestamp for image extractor by @gnattu in https://github.com/jellyfin/jellyfin/pull/13999
* Update dependency z440.atl.core to 6.22.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13995
* Fix distinction queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14007
* Fix ItemValue query by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13939
* Unified migration handling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13950
* Add new nuget packages to abi diff by @crobibero in https://github.com/jellyfin/jellyfin/pull/14016
* Fix image extractor with more strict ffmpeg requirement by @gnattu in https://github.com/jellyfin/jellyfin/pull/14013
* Fix startup logger log file order by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14044
* Cleanup Tasks and Validators by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14028
* Update github/codeql-action action to v3.28.17 by @renovate in https://github.com/jellyfin/jellyfin/pull/14046
* Fix trickplay directory path construction by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14036
* Update dependency z440.atl.core to 6.23.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14045
* Add "part" as possible album prefix for stacking by @harry-hart in https://github.com/jellyfin/jellyfin/pull/14022
* Added parental ratings for Indian content by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14050
* Add albumart as recognized filename for music artwork by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14048
* Fix the transparency issue of ASS subtitle rendering in HWA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14024
* Update dependency Serilog.Sinks.File to v7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14017
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14058
* fix #14034 Readd Context provider on Initialise by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14040
* Cleanup file related code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14023
* Recognize file changes and remove data on change by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13839
* Fix cross filesystem dir moving by @gnattu in https://github.com/jellyfin/jellyfin/pull/14063
* Add tests for ManagedFileSystem.MoveDirectory by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14065
* Only consider migrations that have key set for migration.xml migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14061
* Use VBR and MBBRC in QSV encoders for better quality by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14079
* Cleanup external item data cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14072
* Reject invalid replaygain tag value by @gnattu in https://github.com/jellyfin/jellyfin/pull/14082
* Fix Blu-ray metadata: preserve external streams and language metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14077
* added different countries parental ratings by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14069
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14090
* Fix extracted data cleanup in cleanup post scan task by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14083
* Update appleboy/scp-action action to v1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14012
* Update Microsoft to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14103
* Update dependency dotnet-ef to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14102
* Translate query by AncestorIds correctly by @allesmi in https://github.com/jellyfin/jellyfin/pull/14094
* Update dependency z440.atl.core to 6.24.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14122
* Update github/codeql-action action to v3.28.18 by @renovate in https://github.com/jellyfin/jellyfin/pull/14119
* Update dependency Microsoft.CodeAnalysis.BannedApiAnalyzers to v4 by @renovate in https://github.com/jellyfin/jellyfin/pull/14113
* Fix ArgumentNullException in TmdbExternalUrlProvider by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14130
* Update skiasharp monorepo (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13369
* Add Full system backup feature by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13945
* Terminate at null char for audio tags by @gnattu in https://github.com/jellyfin/jellyfin/pull/14100
* Update dependency Microsoft.NET.Test.Sdk to 17.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14143
* Fix ArgumentNullException when downloading season logos by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14141
* Enable OpenCL deinterlacer for AMF on Windows when available by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14144
* Fix collection behavior when sorting by rating or runtime by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14148
* Ensure subfolders are processed in folders containing one video file by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14140
* Make name sorting case-insensitive by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14153
* Add SVG to transparent image types by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14160
* Update dependency Svg.Skia to 3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13933
* Offload 1080p+ subtitle scaling to RKRGA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14179
* Round RemoteImage CommunityRating to nearest tenths when sorting by @SenorSmartyPants in https://github.com/jellyfin/jellyfin/pull/13145
* Localization/iso6392.txt: Correct the Portuguese entries by @baka0815 in https://github.com/jellyfin/jellyfin/pull/14030
* Fix unittests by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14202
* Update dependency Microsoft.NET.Test.Sdk to 17.14.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14211
* Update github/codeql-action action to v3.28.19 by @renovate in https://github.com/jellyfin/jellyfin/pull/14212
* Add partition helper by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14039
* Add multiple options for internal locking by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14047
* Backup MigrationHistory as well by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14136
* Update dependency FsCheck.Xunit to 3.3.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14216
* Fix server not auto restarting by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14215
* Add ExcludeItemIds filtering to UserViewBuilder.Filter by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14203
* Fix missing logging of connections by disallowed IPs by @lf- in https://github.com/jellyfin/jellyfin/pull/14011
* Prune trickplay data on regenerate and scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14085
* Update XmlTv tests to use UTC date formats by @telans in https://github.com/jellyfin/jellyfin/pull/14163
* Add declarative backups for migrations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14135
* Allow custom plugin provided database providers to be loaded by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14171
* Add cache-control: no-cache to index.html if selfhosted by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14222
* Migrate all known old migrations even when not applied in migration.xml by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14217
* Feature/version check in library migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14105
* Fix DirectoryNotFoundException for backdrop folders in trickplay by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14223
* Fix metadata not refreshing in negative UTC timezones by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14225
* Add support for delete from playlist call with api key by @sharinganthief in https://github.com/jellyfin/jellyfin/pull/14154
* Fix race condition in SessionManager.GetSessionInfo by @moalhaddar in https://github.com/jellyfin/jellyfin/pull/14131
* Update issue report.yml by @felix920506 in https://github.com/jellyfin/jellyfin/pull/14099
* Fix broken chapter image placeholders when no image is present by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14230
* Fix source directory for setup template by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14228
* always sort season by index number by @qiqian in https://github.com/jellyfin/jellyfin/pull/13307
* Add year parameter to TMDB series cache key by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14209
* Fix search for missing metadata overriding existing metadata by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12908

## New Contributors
* @HadrienPatte made their first contribution in https://github.com/jellyfin/jellyfin/pull/12882
* @SethPattee made their first contribution in https://github.com/jellyfin/jellyfin/pull/12819
* @TonyBotongChu made their first contribution in https://github.com/jellyfin/jellyfin/pull/12778
* @kennethcochran made their first contribution in https://github.com/jellyfin/jellyfin/pull/12793
* @Dessyreqt made their first contribution in https://github.com/jellyfin/jellyfin/pull/12867
* @LePips made their first contribution in https://github.com/jellyfin/jellyfin/pull/12783
* @Ich1goSan made their first contribution in https://github.com/jellyfin/jellyfin/pull/13213
* @Giermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/12970
* @reuterma24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13360
* @jsoref made their first contribution in https://github.com/jellyfin/jellyfin/pull/11103
* @sinterdev made their first contribution in https://github.com/jellyfin/jellyfin/pull/13315
* @tkloy24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13516
* @choyakawa made their first contribution in https://github.com/jellyfin/jellyfin/pull/13132
* @Jxiced made their first contribution in https://github.com/jellyfin/jellyfin/pull/13556
* @te9c made their first contribution in https://github.com/jellyfin/jellyfin/pull/13675
* @timminator made their first contribution in https://github.com/jellyfin/jellyfin/pull/13098
* @adiled made their first contribution in https://github.com/jellyfin/jellyfin/pull/13752
* @NooNameR made their first contribution in https://github.com/jellyfin/jellyfin/pull/13691
* @baka0815 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13314
* @jjwarrenSEP made their first contribution in https://github.com/jellyfin/jellyfin/pull/13733
* @Kevinjil made their first contribution in https://github.com/jellyfin/jellyfin/pull/13356
* @mcmcelro made their first contribution in https://github.com/jellyfin/jellyfin/pull/12170
* @jheuel made their first contribution in https://github.com/jellyfin/jellyfin/pull/13236
* @quyet-v made their first contribution in https://github.com/jellyfin/jellyfin/pull/13730
* @KGT1 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13756
* @AlexDalas made their first contribution in https://github.com/jellyfin/jellyfin/pull/12941
* @mapret made their first contribution in https://github.com/jellyfin/jellyfin/pull/13854
* @relains made their first contribution in https://github.com/jellyfin/jellyfin/pull/13851
* @harry-hart made their first contribution in https://github.com/jellyfin/jellyfin/pull/14022
* @SoumyadipAuddy made their first contribution in https://github.com/jellyfin/jellyfin/pull/14050
* @allesmi made their first contribution in https://github.com/jellyfin/jellyfin/pull/14094
* @shanepowell made their first contribution in https://github.com/jellyfin/jellyfin/pull/14202
* @lf- made their first contribution in https://github.com/jellyfin/jellyfin/pull/14011
* @sharinganthief made their first contribution in https://github.com/jellyfin/jellyfin/pull/14154
* @moalhaddar made their first contribution in https://github.com/jellyfin/jellyfin/pull/14131
* @qiqian made their first contribution in https://github.com/jellyfin/jellyfin/pull/13307

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.10.7...v10.11.0-rc1

### v10.11.0-rc4 (pre-release) - 2025-08-03
Source: https://github.com/jellyfin/jellyfin/releases/tag/v10.11.0-rc4

# :rocket: Jellyfin Server 10.11.0 RC4

We are pleased to announce the fourth release candidate preview release of Jellyfin 10.11.0!

This is a **preview** release, intended for those interested in testing 10.11.0 before it's final public release. We welcome testers to help find as many bugs as we can before the final release.

As always, please ensure you stop your Jellyfin server and take a full backup before upgrading!

## Important Notes & Features

Please see the WIP release notes here for now: https://notes.jellyfin.org/v10.11.0_features

**PLEASE READ THOSE NOTES THOROUGHLY BEFORE UPGRADING**; current RC1-3 users should have a seamless upgrade. If you have any questions, please ask in our Matrix chat.

## Installing

This preview release is distributed in all our traditional forms, though not automatically via our Apt repository or `latest` tag.

* For all non-Docker environments, you can find the files for manual download in [our repository](https://repo.jellyfin.org/?path=/server) by selecting "Stable Preview" for your OS.
* For Docker, you can pull the `10.11.0-rc4` or `preview` tags.

## What's Changed (since RC3)

* Use IDatabaseCreator instead of relying on History repository by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14465
* vob file support by @Fjox in https://github.com/jellyfin/jellyfin/pull/14471
* Update dependency z440.atl.core to 7.1.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14469
* Allow loading of Database options for DB provider by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14466
* Fix refreshing the library cannot delete old attachments by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14461
* Update dependency Diacritics to 4.0.17 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14477
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.9 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14485
* Ensure UserData stays unique on delete by @sundermann in https://github.com/jellyfin/jellyfin/pull/14475
* ﻿Drawing: make SkiaEncoder more robust when reading image dimensions by @queukat in https://github.com/jellyfin/jellyfin/pull/14481
* Delete old migrations on restore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14486
* Update dependency z440.atl.core to 7.2.0 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14496
* Update dependency NEbml to v1 - autoclosed by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14490
* improve userdata migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14488
* Use RequestHelpers.GetSession in SessionWebSocketListener by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/14494
* Clean up and fix backup/restore by @crobibero in https://github.com/jellyfin/jellyfin/pull/14489
* Fix Serbian ISO 639-2 codes by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14476
* Update github/codeql-action action to v3.29.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14508
* Supress transaction by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14514
* Update dependency Svg.Skia to 3.0.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14515
* Fix issue with EncodedRecorder streams not showing up under "Active Recordings" by @theshoeshiner in https://github.com/jellyfin/jellyfin/pull/14357
* Fix trickplay extraction ffmpeg error-handling by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14493
* Update github/codeql-action action to v3.29.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14521
* Update DateLastSaved after running metadata savers by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14531
* Ignore directory if empty .ignore file is present by @piyushrungta25 in https://github.com/jellyfin/jellyfin/pull/14536
* Add progress reporting to AudioNormalizationTask. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14306
* Fix allow and block queries by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14482
* fix file modification date comparisons by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14503
* Preserve interpunct (·) by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14543
* Update CI dependencies by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14530
* Also migrate IsFolder by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14554
* Add fallback for keyframe-only trickplay extraction by @jkhsjdhjs in https://github.com/jellyfin/jellyfin/pull/14467
* Add extra movflags to fMP4 to take initial audio delay into account by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14553
* Don't fail image saving on missing BaseItem by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14567
* Prevent whitespaces in username during wizard setup by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13604
* Improve extra rule resolution and file handling by @TokerX in https://github.com/jellyfin/jellyfin/pull/14540
* Further refinement of BCP 47 language labeling support by @dyphire in https://github.com/jellyfin/jellyfin/pull/14410
* Enhanced HTTP Range request support for. strm file by @sususu98 in https://github.com/jellyfin/jellyfin/pull/14021
* Extract subtitles of MKS aux files if they're extractable. by @IceStormNG in https://github.com/jellyfin/jellyfin/pull/12718

## New Contributors
* @Fjox made their first contribution in https://github.com/jellyfin/jellyfin/pull/14471
* @sundermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14475
* @queukat made their first contribution in https://github.com/jellyfin/jellyfin/pull/14481
* @theshoeshiner made their first contribution in https://github.com/jellyfin/jellyfin/pull/14357
* @piyushrungta25 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14536
* @TokerX made their first contribution in https://github.com/jellyfin/jellyfin/pull/14540
* @dyphire made their first contribution in https://github.com/jellyfin/jellyfin/pull/14410
* @sususu98 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14021
* @IceStormNG made their first contribution in https://github.com/jellyfin/jellyfin/pull/12718

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc3...v10.11.0-rc4

## What's Changed (since RC2, to RC3)

* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.8 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14316
* Fix startup logger, startup health check by @crobibero in https://github.com/jellyfin/jellyfin/pull/14327
* Use dto instead of db object when returning trickplay by @crobibero in https://github.com/jellyfin/jellyfin/pull/14328
* Add act as a stacking option for music albums by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14333
* Fix QSV "static surface pool size exceeded" on Windows by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14330
* Update dependency System.Linq.Async to 6.0.3 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14324
* Don't check dynamic metadata removal for static HDR formats by @gnattu in https://github.com/jellyfin/jellyfin/pull/14322
* Update dependency Polly to 8.6.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14338
* fix(devcontainer): correct apt-packages path by @spellr in https://github.com/jellyfin/jellyfin/pull/14235
* Skip missing images when creating collages by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14344
* Cleanup Migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14341
* Make keyframe extraction task cancellable by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14368
* Fix missing music genre metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14332
* Fix issue with syncplay group incorrectly playing content on creation by @Mason-Weigand in https://github.com/jellyfin/jellyfin/pull/14360
* Add migration to migrate disconnected UserData too by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14339
* Adapt LrcLyricParser to new LrcParser version by @Maxr1998 in https://github.com/jellyfin/jellyfin/pull/14263
* Improve cast and crew handling  by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14370
* Fix -fps_mode option being applied on input by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14379
* Fix typo in 503 response for API by @arch1eOS in https://github.com/jellyfin/jellyfin/pull/14377
* Fix modification checks and make sure to use UTC by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14347
* Update github/codeql-action action to v3.29.1 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14389
* Update dependency BitFaster.Caching to 2.5.4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14392
* Fix compiler warning for CodeMigration.cs by @gnattu in https://github.com/jellyfin/jellyfin/pull/14390
* Revert invalid Portuguese translations  by @thornbill in https://github.com/jellyfin/jellyfin/pull/14414
* Update github/codeql-action action to v3.29.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14400
* Fix seasons random (#13224) by @maxime-en in https://github.com/jellyfin/jellyfin/pull/14335
* Prefer ALBUMARTISTS to ALBUMARTIST when PreferNonstandardArtistsTag set by @evan314159 in https://github.com/jellyfin/jellyfin/pull/14413
* Fix PeopleHelper.AddPerson Exceptions due to bad meta-data extracts. by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14309
* Update dependency Diacritics to v4 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14418
* Only save images when changed by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14425
* Only enable VAAPI MJPEG encoder on Intel iHD driver by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14433
* Update dependency z440.atl.core to v7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14391
* Update Microsoft to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14441
* Update dependency dotnet-ef to 9.0.7 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14440
* Added advanced parallel process calculation by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14437
* Add SerilogExpressions reference by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14438
* Update dependency Polly to 8.6.2 by @renovate[bot] in https://github.com/jellyfin/jellyfin/pull/14455

## New Contributors
* @spellr made their first contribution in https://github.com/jellyfin/jellyfin/pull/14235
* @Mason-Weigand made their first contribution in https://github.com/jellyfin/jellyfin/pull/14360
* @arch1eOS made their first contribution in https://github.com/jellyfin/jellyfin/pull/14377
* @maxime-en made their first contribution in https://github.com/jellyfin/jellyfin/pull/14335
* @evan314159 made their first contribution in https://github.com/jellyfin/jellyfin/pull/14413

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc2...v10.11.0-rc3

## What's Changed (since RC1, to RC2)
* Only show log in Local network by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14241
* Don't attempt to do metadata removal for dovi without fallback by @gnattu in https://github.com/jellyfin/jellyfin/pull/14240
* Use filename for single videos (non-movie/null collections) in MovieResolver by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14162
* Rework startup topic handling and reenable output to logging framework by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14243
* util forward headers on startup api by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14246
* Fix ExcludeItemId, ExcludeProviderIds and HasAnyProviderId filter by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14249
* Pin Skiasharp version to 3.116.1 by @gnattu in https://github.com/jellyfin/jellyfin/pull/14255
* Ignore null key virtual folders by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14253
* Feature/persistent watch data by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14262
* fix(collection): Do not lock newly created collections by @darioackermann in https://github.com/jellyfin/jellyfin/pull/14259
* fix(Session): don't query DB if queue hasn't changed by @Skaytacium in https://github.com/jellyfin/jellyfin/pull/14244
* Update dependency z440.atl.core to 6.25.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14257
* chore/typo by @IDisposable in https://github.com/jellyfin/jellyfin/pull/14264
* Fix existing media segments not being handled on scan by @ThunderClapLP in https://github.com/jellyfin/jellyfin/pull/14218
* Fix schema name on backup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14269
* Update Microsoft to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14274
* Update dependency dotnet-ef to 9.0.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14273
* Update dependency Polly to 8.6.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14279
* Fix UserData cleanup task and queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14280
* Properly handle file access issues in some cases by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14272
* Update github/codeql-action action to v3.29.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14287
* Fix People Issues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14284
* Remove appsettings.json loading component from startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14275
* Add explicit check for placeholder ID by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14298
* Only remove image file if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14302
* Always set update action when item does not exist by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14304
* Use proper scheduler that honors the parallel task limit by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14281
* Update dependency z440.atl.core to 6.26.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14315
* Use square root scaling for high framerate videos' bitrate requirements by @gnattu in https://github.com/jellyfin/jellyfin/pull/14314

## New Contributors
* @darioackermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/14259
* @Skaytacium made their first contribution in https://github.com/jellyfin/jellyfin/pull/14244
* @ThunderClapLP made their first contribution in https://github.com/jellyfin/jellyfin/pull/14218

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.11.0-rc1...v10.11.0-rc2

## What's Changed (since 10.10.x, to RC1)
* Update issue template version from 10.9.11 to 10.10.0 by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12882
* Auto update issue template version on new release by @HadrienPatte in https://github.com/jellyfin/jellyfin/pull/12893
* Update dependency Svg.Skia to 2.0.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/12922
* Added + in username regex validator, Test + in username, issue #10414 by @SethPattee in https://github.com/jellyfin/jellyfin/pull/12819
* Add EpisodeExpression for anime file names by @TonyBotongChu in https://github.com/jellyfin/jellyfin/pull/12778
* Update dependency z440.atl.core to 6.7.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12943
* Update github/codeql-action action to v3.27.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/12992
* Update dependency z440.atl.core to 6.8.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/12994
* Update dependency AsyncKeyedLock to 7.1.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13007
* Update dotnet monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12792
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13019
* Update skiasharp monorepo by @renovate in https://github.com/jellyfin/jellyfin/pull/12986
* Update Microsoft to 8.0.11 by @renovate in https://github.com/jellyfin/jellyfin/pull/13021
* Update projects to .NET 9 by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13023
* Add dotnet9 to abi compat workflow by @crobibero in https://github.com/jellyfin/jellyfin/pull/13046
* Update Microsoft to v9 (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13022
* Fixed segment providers never presented to UI by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13060
* make playlist creation private by default by @dkanada in https://github.com/jellyfin/jellyfin/pull/12853
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13056
* Update dependency Microsoft.NET.Test.Sdk to 17.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13072
* Update dependency AsyncKeyedLock to 7.1.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13089
* Update dependency Svg.Skia to 2.0.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13100
* Fix typo in LibraryOptions by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13097
* Fix typo in guide info endpoint comment by @1hitsong in https://github.com/jellyfin/jellyfin/pull/13117
* Updated DevContainer to Bookworm Debian by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13037
* Added test for ListsingsManager.DeleteListingsProvider(). by @kennethcochran in https://github.com/jellyfin/jellyfin/pull/12793
* Move TV-PG ratings to be in line with PG rating. by @Dessyreqt in https://github.com/jellyfin/jellyfin/pull/12867
* Update dependency MimeTypes to 2.5.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/11222
* Implement TaskTriggerInfoType enum by @LePips in https://github.com/jellyfin/jellyfin/pull/12783
* Removed RemoveOldPlugins configuration flag by @RealGreenDragon in https://github.com/jellyfin/jellyfin/pull/13102
* Update dependency Xunit.SkippableFact to 1.5.23 by @renovate in https://github.com/jellyfin/jellyfin/pull/13134
* Update dependency z440.atl.core to 6.9.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13141
* Update github/codeql-action action to v3.27.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13152
* Update dependency dotnet-ef to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13024
* Determine tv image type by extension if content-type is unavailable by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13076
* Update dependency Serilog.Settings.Configuration to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13192
* Update github/codeql-action action to v3.27.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13203
* Update github/codeql-action action to v3.27.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13215
* Migrate rulesets to .editorconf by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13195
* Update dependency Serilog.AspNetCore to v9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13193
* Update actions/upload-artifact action to v4.5.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13248
* Update dependency z440.atl.core to 6.10.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13230
* move to new System.Threading.Lock type for better performance by @Ich1goSan in https://github.com/jellyfin/jellyfin/pull/13213
* Update github/codeql-action action to v3.28.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13258
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13263
* Update dependency z440.atl.core to 6.11.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13272
* Update dependency libse to 4.0.10 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13271
* Update actions/setup-dotnet action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13286
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13291
* Update dependency coverlet.collector to 6.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13304
* Update eps1lon/actions-label-merge-conflict action to v3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13327
* Update dependency xunit to 2.9.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13339
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13347
* Prefer ApiKey over api_key in generated URL's by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13342
* Add option to disable deprecated legacy authorization options by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13306
* Update dependency FsCheck.Xunit to v3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13333
* Update dependency z440.atl.core to 6.12.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13353
* Update Microsoft to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13373
* Update dependency dotnet-ef to 9.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13374
* Update dependency SharpFuzz to 2.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13354
* Add ability to remove a ChannelMapping by @Giermann in https://github.com/jellyfin/jellyfin/pull/12970
* Update dependency coverlet.collector to 6.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13395
* Update dependency z440.atl.core to 6.13.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13403
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13400
* Fix .gzip handling and URL redirection for XML TV guide parsing by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13319
* improve documentation for ContainerHelper class by @reuterma24 in https://github.com/jellyfin/jellyfin/pull/13360
* Update github/codeql-action action to v3.28.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13408
* Update dependency FsCheck.Xunit to 3.0.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13407
* Refactor library.db into jellyfin.db and EFCore by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12798
* Update github/codeql-action action to v3.28.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13410
* Remove the ability to auto port forward by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13222
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/11103
* Fix various typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13436
* Update dependency z440.atl.core to 6.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13431
* Use MediaTypeNames where possible by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13440
* Fix typos by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13438
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13452
* Fix spelling by @jsoref in https://github.com/jellyfin/jellyfin/pull/13444
* chore(ci): Let CI fail independently on each platform by @jsoref in https://github.com/jellyfin/jellyfin/pull/13446
* Remove useless checks and dead code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13405
* Always await instead of directly returning Task by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/12925
* Fix source typo by @luzpaz in https://github.com/jellyfin/jellyfin/pull/13453
* Update github/codeql-action action to v3.28.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13458
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13460
* Removing CollectionFolders from cache when they are deleted on disk. by @sinterdev in https://github.com/jellyfin/jellyfin/pull/13315
* Update dependency z440.atl.core to 6.15.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13477
* Fix build after backports due to EFCore change by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13488
* Update dependency FsCheck.Xunit to 3.1.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13463
* Make StartDate/EndDate nullable by @gnattu in https://github.com/jellyfin/jellyfin/pull/13494
* Enable nullable for AuthorizationInfo by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13485
* Order MediaStream query by StreamIndex by @gnattu in https://github.com/jellyfin/jellyfin/pull/13506
* Remove check-backport CI action by @joshuaboniface in https://github.com/jellyfin/jellyfin/pull/13523
* Handle empty image lists gracefully in SplashscreenPostScanTask by @gnattu in https://github.com/jellyfin/jellyfin/pull/13498
* Update github/codeql-action action to v3.28.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13517
* Update dependency z440.atl.core to 6.16.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13521
* Rename CreateOrUpdateItems back to CreateItems by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13527
* Fix Search results are case-sensitive for people by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13516
* Simulate old GetItemValueNames behavior by @gnattu in https://github.com/jellyfin/jellyfin/pull/13539
* Update dependency dotnet-ef to 9.0.2 by @renovate in https://github.com/jellyfin/jellyfin/pull/13548
* Update Microsoft - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13534
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13528
* Write only for query columns to EFCore db by @gnattu in https://github.com/jellyfin/jellyfin/pull/13542
* Fix the issue where the external audio track always defaults. by @choyakawa in https://github.com/jellyfin/jellyfin/pull/13132
* Make the JsonConverters for delimited arrays more generic by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13396
* Change BaseItemEntity ChannelId to nullable Guid by @crobibero in https://github.com/jellyfin/jellyfin/pull/13553
* Disallow incremental updates to JellyfinDbModelSnapshot by @crobibero in https://github.com/jellyfin/jellyfin/pull/13564
* Revert nullability of MediaStream.IsHearingImpaired by @crobibero in https://github.com/jellyfin/jellyfin/pull/13573
* Update dependency z440.atl.core to 6.17.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13567
* Don't allow usernames to have leading or trailing spaces by @Jxiced in https://github.com/jellyfin/jellyfin/pull/13556
* Update appleboy/ssh-action action to v1.2.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13584
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13603
* Update actions/download-artifact action to v4.1.9 by @renovate in https://github.com/jellyfin/jellyfin/pull/13625
* Add support for reading and storing Recording MBIDs from file metadata by @lyarenei in https://github.com/jellyfin/jellyfin/pull/12173
* Better exception message when folders or folder items are missing by @IDisposable in https://github.com/jellyfin/jellyfin/pull/13632
* Remove deprecated GetWakeOnLanInfo endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13606
* Don't use RETURNING clause with EFCore by @gnattu in https://github.com/jellyfin/jellyfin/pull/13492
* Update dependency z440.atl.core to 6.18.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13608
* Fix possible NullReferenceException in playlist warning by @l2dy in https://github.com/jellyfin/jellyfin/pull/13643
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13671
* Update dependency z440.atl.core to 6.19.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13683
* Include SortName in LibraryDb migration query by @te9c in https://github.com/jellyfin/jellyfin/pull/13675
* Extract trickplay files into own subdirectory by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13406
* Include CleanName in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13690
* Sort embedded collections in Nfo files by @IDisposable in https://github.com/jellyfin/jellyfin/pull/9560
* Migrate to IExternalUrlProvider by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13175
* Update Microsoft to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13702
* Update dependency dotnet-ef to 9.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13703
* Update dependency python to 3.13 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13701
* Fix build and tests by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13718
* Add start index to /Programs/Recommended endpoint by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13696
* Fix subnet contains check by @gnattu in https://github.com/jellyfin/jellyfin/pull/13493
* Update actions/setup-dotnet action to v4.3.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/13727
* Add fast-path to getting just the SeriesPresentationUniqueKey for NextUp by @crobibero in https://github.com/jellyfin/jellyfin/pull/13687
* Fix subtitle selection to respect preferred language for forced subtitles by @timminator in https://github.com/jellyfin/jellyfin/pull/13098
* Update actions/download-artifact action to v4.2.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13734
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13738
* Fix IMDb URL for People by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13724
* Fix OnPlaybackStopped task erroring out when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13226
* 2x faster library.db migration, reduced memory pressure by @ferferga in https://github.com/jellyfin/jellyfin/pull/13749
* Rename Islamic Republic of Pakistan to Pakistan by @adiled in https://github.com/jellyfin/jellyfin/pull/13752
* Remove all DB data on item removal, delete internal trickplay files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13753
* Rework season folder parsing by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/11748
* Added Setup overlay app to communicate status of startup by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12880
* Add missing singleton by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13761
* Fix Invalid Item Queries by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13757
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/13759
* Disable flaky tests by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13765
* Add ability to provide search pattern to GetFiles by @NooNameR in https://github.com/jellyfin/jellyfin/pull/13691
* Include PeopleBaseItemMap in GetPeople to inlcude Role and SortOrder by @Lampan-git in https://github.com/jellyfin/jellyfin/pull/13616
* Add OpenAPI spec for #12880 by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13764
* Fix Cleanup task not awaiting async methods by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13769
* [Feature] Database code refactor by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13589
* [NOT MERGED!]Add Postgres SQL support by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13451
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13766
* Feature/backup on migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13754
* Extract container, video and audio compatibility checks by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12678
* Change the order of the iso6392.txt file by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13314
* Fix only returning one item from /Item/Latest api. by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12492
* Add override for migration if library.old aready exists by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13779
* Add eac3 as an audio name format by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13784
* Include UnratedType in LibraryDb migration query by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13783
* Fix consumer count off by one when closing a browser tab with a livestream that is transcoding by @timminator in https://github.com/jellyfin/jellyfin/pull/13220
* Fix validation of VAAPI/QSV render node path by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13786
* Fix Sort by Year Bug (#12101) by @jjwarrenSEP in https://github.com/jellyfin/jellyfin/pull/13733
* Add channel queries to series by @Kevinjil in https://github.com/jellyfin/jellyfin/pull/13356
* Improve SkiaEncoder's font handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13231
* Implement limiting caches by @crobibero in https://github.com/jellyfin/jellyfin/pull/13605
* Fix for Issue #12142: Fix ExtraRuleResolver filtering out top level folders by @mcmcelro in https://github.com/jellyfin/jellyfin/pull/12170
* Fix build and tests by @crobibero in https://github.com/jellyfin/jellyfin/pull/13790
* Add profile condition to limit the number of streams by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/13583
* Reduce allocations, simplifed code, faster implementation, included tests - StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/9369
* feat: allow grouping shows into collections by @jheuel in https://github.com/jellyfin/jellyfin/pull/13236
* Fix cleanup of wrong table in migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13796
* Enable VideoToolbox AV1 decode by @gnattu in https://github.com/jellyfin/jellyfin/pull/13194
* Library.db migration impovements  by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13809
* Fix StreamInfo.ToUrl by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13808
* Update dependency z440.atl.core to 6.20.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13811
* Fix MoveTrickplayFiles migration by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13807
* Fix playlist order by @quyet-v in https://github.com/jellyfin/jellyfin/pull/13730
* Rework parental ratings by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/12615
* Use pattern matching for null checks by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13793
* Explicitly set default value for enums used in API models by @gnattu in https://github.com/jellyfin/jellyfin/pull/13821
* Fix Tmdb external URL generation by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13817
* Reduce Skia conversions by @ferferga in https://github.com/jellyfin/jellyfin/pull/5366
* Add Dolby Vision tests for Tizen by @dmitrylyzo in https://github.com/jellyfin/jellyfin/pull/12670
* Preserve SplashscreenLocation when updating branding config by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13756
* Cleanup ItemFields by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13818
* Add missing public properties to SystemInfo response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13822
* allow admin users to get Splashscreen even when it's disabled by @KGT1 in https://github.com/jellyfin/jellyfin/pull/13825
* Improve dynamic HDR metadata handling by @gnattu in https://github.com/jellyfin/jellyfin/pull/13277
* Import Keyframes into database by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13771
* Trim library names by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13828
* Only remove keyframe cache dir if it exists by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13834
* Cleanup extracted files by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13760
* Make ReadInputAtNativeFramerate configurable for M3U tuner by @timminator in https://github.com/jellyfin/jellyfin/pull/13773
* Fix ArgumentNullException on playlist creation by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13837
* Use subdirectories to organize extracted data by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13838
* Fix indices and update of ItemValues by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13843
* Fix ancestors by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13827
* Send Album Artist and Artist in seperate variables when doing a lyrics search by @scampower3 in https://github.com/jellyfin/jellyfin/pull/13852
* Fix Genre type by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13862
* Update github/codeql-action action to v3.28.14 by @renovate in https://github.com/jellyfin/jellyfin/pull/13863
* Fix backup not written to correct directory by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13853
* Add API support for ELRC word-based lyrics by @AlexDalas in https://github.com/jellyfin/jellyfin/pull/12941
* Fix the migration as the new constraint now uses Value as unique key by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13867
* Translate the ISO-639-2/B codes to ISO-639-2/T. by @baka0815 in https://github.com/jellyfin/jellyfin/pull/13068
* Update github/codeql-action action to v3.28.15 by @renovate in https://github.com/jellyfin/jellyfin/pull/13869
* Fix seeking beyond EOF again by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13871
* Use Guid for parentPrimaryImageItemId by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13874
* Fix InheritedParentalRatingSubValue not set by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13880
* Update Microsoft to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13878
* Update dependency dotnet-ef to 9.0.4 by @renovate in https://github.com/jellyfin/jellyfin/pull/13879
* Fix negated IP addresses without subnet mask not being parsed correctly by @mapret in https://github.com/jellyfin/jellyfin/pull/13854
* Only reselect audio streams when user preference is respected by @gnattu in https://github.com/jellyfin/jellyfin/pull/13832
* Add Genre cleanup and fix cleanup filter queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13891
* Update dependency Svg.Skia to 2.0.0.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/13897
* Update dependency FsCheck.Xunit to 3.2.0 - autoclosed by @renovate in https://github.com/jellyfin/jellyfin/pull/13898
* Add polish age ratings by @relains in https://github.com/jellyfin/jellyfin/pull/13851
* Add ServerName to startup configuration by @thornbill in https://github.com/jellyfin/jellyfin/pull/13901
* Remove the hashed password from startup users response by @thornbill in https://github.com/jellyfin/jellyfin/pull/13904
* Update dependency AsyncKeyedLock to 7.1.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/13905
* Safeguard against null value trimming in tag results by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13908
* Update dependency Svg.Skia to 2.0.0.8 by @renovate in https://github.com/jellyfin/jellyfin/pull/13907
* Add DoVi Profile 5 support for Rockchip RKMPP by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13911
* Fix Genre cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13916
* Update dependency libse to 4.0.12 by @renovate in https://github.com/jellyfin/jellyfin/pull/13928
* Fix thumbnail extraction of mpegts videos in FFmpeg 7.1+ by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/13942
* Improve video resolution filtering and classification logic by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/13332
* Fix SyncPlay WebSocket OpenAPI schemas by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13946
* Add port awareness to startup server by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13913
* Fix OverflowException when scanning media with a very short duration by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/13949
* Return SyncPlay group info after creation, add GET group endpoint by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13935
* Add Api and startup check for sufficient storage capacity by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13888
* Update dependency z440.atl.core to 6.21.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13967
* Remove 10.11.z EFcore migration warnings by @ferferga in https://github.com/jellyfin/jellyfin/pull/13972
* Update CI dependencies by @renovate in https://github.com/jellyfin/jellyfin/pull/13981
* Deprecate OnPlaybackXXX API operations in favor of ReportPlaybackXXX by @nielsvanvelzen in https://github.com/jellyfin/jellyfin/pull/13993
* Only run merge conflict labler action on pull requests by @felix920506 in https://github.com/jellyfin/jellyfin/pull/13378
* Fix IsInMixedFolder not being set for Extras by @tkloy24 in https://github.com/jellyfin/jellyfin/pull/13536
* Rework chapter management by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13847
* Check for path overlaps by @JPVenson in https://github.com/jellyfin/jellyfin/pull/12832
* Create directory before checking for size by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13962
* improved performance of save operations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13889
* Add .gitignore style ignoring by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13906
* Optimize migrations by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13855
* Don't pass through timestamp for image extractor by @gnattu in https://github.com/jellyfin/jellyfin/pull/13999
* Update dependency z440.atl.core to 6.22.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/13995
* Fix distinction queries by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14007
* Fix ItemValue query by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13939
* Unified migration handling by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13950
* Add new nuget packages to abi diff by @crobibero in https://github.com/jellyfin/jellyfin/pull/14016
* Fix image extractor with more strict ffmpeg requirement by @gnattu in https://github.com/jellyfin/jellyfin/pull/14013
* Fix startup logger log file order by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14044
* Cleanup Tasks and Validators by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14028
* Update github/codeql-action action to v3.28.17 by @renovate in https://github.com/jellyfin/jellyfin/pull/14046
* Fix trickplay directory path construction by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14036
* Update dependency z440.atl.core to 6.23.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14045
* Add "part" as possible album prefix for stacking by @harry-hart in https://github.com/jellyfin/jellyfin/pull/14022
* Added parental ratings for Indian content by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14050
* Add albumart as recognized filename for music artwork by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14048
* Fix the transparency issue of ASS subtitle rendering in HWA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14024
* Update dependency Serilog.Sinks.File to v7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14017
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.6 by @renovate in https://github.com/jellyfin/jellyfin/pull/14058
* fix #14034 Readd Context provider on Initialise by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14040
* Cleanup file related code by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14023
* Recognize file changes and remove data on change by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/13839
* Fix cross filesystem dir moving by @gnattu in https://github.com/jellyfin/jellyfin/pull/14063
* Add tests for ManagedFileSystem.MoveDirectory by @Bond-009 in https://github.com/jellyfin/jellyfin/pull/14065
* Only consider migrations that have key set for migration.xml migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14061
* Use VBR and MBBRC in QSV encoders for better quality by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14079
* Cleanup external item data cleanup by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14072
* Reject invalid replaygain tag value by @gnattu in https://github.com/jellyfin/jellyfin/pull/14082
* Fix Blu-ray metadata: preserve external streams and language metadata by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14077
* added different countries parental ratings by @SoumyadipAuddy in https://github.com/jellyfin/jellyfin/pull/14069
* Update danielpalme/ReportGenerator-GitHub-Action action to v5.4.7 by @renovate in https://github.com/jellyfin/jellyfin/pull/14090
* Fix extracted data cleanup in cleanup post scan task by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14083
* Update appleboy/scp-action action to v1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14012
* Update Microsoft to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14103
* Update dependency dotnet-ef to 9.0.5 by @renovate in https://github.com/jellyfin/jellyfin/pull/14102
* Translate query by AncestorIds correctly by @allesmi in https://github.com/jellyfin/jellyfin/pull/14094
* Update dependency z440.atl.core to 6.24.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14122
* Update github/codeql-action action to v3.28.18 by @renovate in https://github.com/jellyfin/jellyfin/pull/14119
* Update dependency Microsoft.CodeAnalysis.BannedApiAnalyzers to v4 by @renovate in https://github.com/jellyfin/jellyfin/pull/14113
* Fix ArgumentNullException in TmdbExternalUrlProvider by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14130
* Update skiasharp monorepo (major) by @renovate in https://github.com/jellyfin/jellyfin/pull/13369
* Add Full system backup feature by @JPVenson in https://github.com/jellyfin/jellyfin/pull/13945
* Terminate at null char for audio tags by @gnattu in https://github.com/jellyfin/jellyfin/pull/14100
* Update dependency Microsoft.NET.Test.Sdk to 17.14.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14143
* Fix ArgumentNullException when downloading season logos by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14141
* Enable OpenCL deinterlacer for AMF on Windows when available by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14144
* Fix collection behavior when sorting by rating or runtime by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14148
* Ensure subfolders are processed in folders containing one video file by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14140
* Make name sorting case-insensitive by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14153
* Add SVG to transparent image types by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14160
* Update dependency Svg.Skia to 3.0.3 by @renovate in https://github.com/jellyfin/jellyfin/pull/13933
* Offload 1080p+ subtitle scaling to RKRGA by @nyanmisaka in https://github.com/jellyfin/jellyfin/pull/14179
* Round RemoteImage CommunityRating to nearest tenths when sorting by @SenorSmartyPants in https://github.com/jellyfin/jellyfin/pull/13145
* Localization/iso6392.txt: Correct the Portuguese entries by @baka0815 in https://github.com/jellyfin/jellyfin/pull/14030
* Fix unittests by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14202
* Update dependency Microsoft.NET.Test.Sdk to 17.14.1 by @renovate in https://github.com/jellyfin/jellyfin/pull/14211
* Update github/codeql-action action to v3.28.19 by @renovate in https://github.com/jellyfin/jellyfin/pull/14212
* Add partition helper by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14039
* Add multiple options for internal locking by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14047
* Backup MigrationHistory as well by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14136
* Update dependency FsCheck.Xunit to 3.3.0 by @renovate in https://github.com/jellyfin/jellyfin/pull/14216
* Fix server not auto restarting by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14215
* Add ExcludeItemIds filtering to UserViewBuilder.Filter by @shanepowell in https://github.com/jellyfin/jellyfin/pull/14203
* Fix missing logging of connections by disallowed IPs by @lf- in https://github.com/jellyfin/jellyfin/pull/14011
* Prune trickplay data on regenerate and scan by @Shadowghost in https://github.com/jellyfin/jellyfin/pull/14085
* Update XmlTv tests to use UTC date formats by @telans in https://github.com/jellyfin/jellyfin/pull/14163
* Add declarative backups for migrations by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14135
* Allow custom plugin provided database providers to be loaded by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14171
* Add cache-control: no-cache to index.html if selfhosted by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14222
* Migrate all known old migrations even when not applied in migration.xml by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14217
* Feature/version check in library migration by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14105
* Fix DirectoryNotFoundException for backdrop folders in trickplay by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14223
* Fix metadata not refreshing in negative UTC timezones by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14225
* Add support for delete from playlist call with api key by @sharinganthief in https://github.com/jellyfin/jellyfin/pull/14154
* Fix race condition in SessionManager.GetSessionInfo by @moalhaddar in https://github.com/jellyfin/jellyfin/pull/14131
* Update issue report.yml by @felix920506 in https://github.com/jellyfin/jellyfin/pull/14099
* Fix broken chapter image placeholders when no image is present by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14230
* Fix source directory for setup template by @JPVenson in https://github.com/jellyfin/jellyfin/pull/14228
* always sort season by index number by @qiqian in https://github.com/jellyfin/jellyfin/pull/13307
* Add year parameter to TMDB series cache key by @theguymadmax in https://github.com/jellyfin/jellyfin/pull/14209
* Fix search for missing metadata overriding existing metadata by @scampower3 in https://github.com/jellyfin/jellyfin/pull/12908

## New Contributors
* @HadrienPatte made their first contribution in https://github.com/jellyfin/jellyfin/pull/12882
* @SethPattee made their first contribution in https://github.com/jellyfin/jellyfin/pull/12819
* @TonyBotongChu made their first contribution in https://github.com/jellyfin/jellyfin/pull/12778
* @kennethcochran made their first contribution in https://github.com/jellyfin/jellyfin/pull/12793
* @Dessyreqt made their first contribution in https://github.com/jellyfin/jellyfin/pull/12867
* @LePips made their first contribution in https://github.com/jellyfin/jellyfin/pull/12783
* @Ich1goSan made their first contribution in https://github.com/jellyfin/jellyfin/pull/13213
* @Giermann made their first contribution in https://github.com/jellyfin/jellyfin/pull/12970
* @reuterma24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13360
* @jsoref made their first contribution in https://github.com/jellyfin/jellyfin/pull/11103
* @sinterdev made their first contribution in https://github.com/jellyfin/jellyfin/pull/13315
* @tkloy24 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13516
* @choyakawa made their first contribution in https://github.com/jellyfin/jellyfin/pull/13132
* @Jxiced made their first contribution in https://github.com/jellyfin/jellyfin/pull/13556
* @te9c made their first contribution in https://github.com/jellyfin/jellyfin/pull/13675
* @timminator made their first contribution in https://github.com/jellyfin/jellyfin/pull/13098
* @adiled made their first contribution in https://github.com/jellyfin/jellyfin/pull/13752
* @NooNameR made their first contribution in https://github.com/jellyfin/jellyfin/pull/13691
* @baka0815 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13314
* @jjwarrenSEP made their first contribution in https://github.com/jellyfin/jellyfin/pull/13733
* @Kevinjil made their first contribution in https://github.com/jellyfin/jellyfin/pull/13356
* @mcmcelro made their first contribution in https://github.com/jellyfin/jellyfin/pull/12170
* @jheuel made their first contribution in https://github.com/jellyfin/jellyfin/pull/13236
* @quyet-v made their first contribution in https://github.com/jellyfin/jellyfin/pull/13730
* @KGT1 made their first contribution in https://github.com/jellyfin/jellyfin/pull/13756
* @AlexDalas made their first contribution in https://github.com/jellyfin/jellyfin/pull/12941
* @mapret made their first contribution in https://github.com/jellyfin/jellyfin/pull/13854
* @relains made their first contribution in https://github.com/jellyfin/jellyfin/pull/13851
* @harry-hart made their first contribution in https://github.com/jellyfin/jellyfin/pull/14022
* @SoumyadipAuddy made their first contribution in https://github.com/jellyfin/jellyfin/pull/14050
* @allesmi made their first contribution in https://github.com/jellyfin/jellyfin/pull/14094
* @shanepowell made their first contribution in https://github.com/jellyfin/jellyfin/pull/14202
* @lf- made their first contribution in https://github.com/jellyfin/jellyfin/pull/14011
* @sharinganthief made their first contribution in https://github.com/jellyfin/jellyfin/pull/14154
* @moalhaddar made their first contribution in https://github.com/jellyfin/jellyfin/pull/14131
* @qiqian made their first contribution in https://github.com/jellyfin/jellyfin/pull/13307

**Full Changelog**: https://github.com/jellyfin/jellyfin/compare/v10.10.7...v10.11.0-rc1