# navidrome upstream notes

Fetched 2026-12-26T11:27:00.287Z. Cite the Source URL of the section you used, never this file.

## https://github.com/navidrome/navidrome

### v0.66.0 - 2026-12-22
Source: https://github.com/navidrome/navidrome/releases/tag/v0.66.0

This release fixes **nine security vulnerabilities** reported through our GitHub Security Advisory program, two of them rated High, so please upgrade as soon as you can.

It also brings **single sign-on through plugins**: a plugin can now add a "Sign in with X" button to the login page, and the new [OIDC Login plugin](https://github.com/navidrome/oidc-plugin) uses it to connect Navidrome to any OpenID Connect provider (Authelia, Authentik, Keycloak, Nextcloud and others). Two new options go with it: `HidePasswordLogin` and `AutoCreateUsers`. Plugins also get their own **private SQLite database**, and admins can now **limit the hosts each plugin can reach**. Deezer now supplies **album covers**, M3U playlist imports are much faster on large libraries, and there is a new **FreeBSD** binary. There are also many fixes across the scanner, transcoding, the Jellyfin API and the UI, and more progress on the experimental API v1.

## ⚠️ Heads-up: Deezer may close its public API

Deezer [said](https://en.deezercommunity.com/features-feedback-44/permission-to-use-deezer-30-second-previews-in-a-music-quiz-game-app-not-video-83699) that it is reviewing access to its public API, and users report that it may close as soon as January 2027. Navidrome's `deezer` agent uses this API, and it is first in the default `Agents` list. If Deezer closes it, Navidrome will no longer get artist images, album covers, artist biographies, similar artists or top songs from Deezer. The rest of Navidrome keeps working.

- ListenBrainz (in the default `Agents`) still gives similar artists and top songs.
- Last.fm gives album covers and artist biographies, if your API key still has metadata access. Add `lastfm` to `Agents` to use it.
- No built-in agent gives artist images without Deezer. Put an `artist.*` image in each artist folder, or use a metadata plugin.

We will follow this and update Navidrome when Deezer shares more details.

## ⚠️ Breaking Changes / Migration Notes

- **The database stores all dates in a new format.** The first start after the upgrade converts every timestamp to UTC, which fixes date filters and sorts that were off by the server's UTC offset. This can take some seconds on a large library. Back up your database first: older versions cannot read the converted database. ([#6706](https://github.com/navidrome/navidrome/pull/6706))
- **Run a full scan to get all the fixes in this release.** A full scan fixes artist sizes that were counted once per role ([#6354](https://github.com/navidrome/navidrome/pull/6354)), and stores the right codec names for Matroska files and a bit depth of 0 for AAC and WMA files ([#6756](https://github.com/navidrome/navidrome/pull/6756)). Tags that are not valid UTF-8 are now read as Windows-1252, so `Beyonc�` becomes `Beyoncé`. After a full scan, artists and albums without MusicBrainz IDs whose names had a `�` get new IDs, so stars and ratings on those artists are lost ([#6701](https://github.com/navidrome/navidrome/pull/6701)).
- **Smart playlists may change order.** Smart playlists sorted by title, album, artist, album artist or date added now use the same sort as the song list: sort tags, and case-insensitive. A descending album sort (`-album`) also reverses the disc and track order inside each album. ([#6673](https://github.com/navidrome/navidrome/pull/6673))
- **`EnableDownloads = false` now also blocks downloads in the Jellyfin API.** Feishin in Jellyfin mode plays untranscoded songs from the download route, so with downloads off it cannot play them. Turn on transcoding in Feishin, or use its Navidrome mode. ([#6643](https://github.com/navidrome/navidrome/pull/6643))
- **Windows: `PlaylistsPath` patterns now work as on Linux.** `\` separators now work, but `*` and `Playlists*` now match only one folder level. Use `**` to include subfolders. In `navidrome.ini`, put quotes around a `PlaylistsPath` that has `;` or ends with `\`. ([#6281](https://github.com/navidrome/navidrome/pull/6281))
- **Behind a reverse proxy, `X-Forwarded-For` now wins** over `X-Real-IP` and `True-Client-IP`, and `X-Real-IP` wins over `True-Client-IP`. If your proxy sets only one of these headers, set the new `ClientIPHeader` option to that header. ([#6809](https://github.com/navidrome/navidrome/pull/6809), [#6811](https://github.com/navidrome/navidrome/pull/6811))
- **Remote artwork and plugins can no longer reach CGNAT addresses (`100.64.0.0/10`, used by Tailscale)** or other addresses that are not routable on the internet. ([#6813](https://github.com/navidrome/navidrome/pull/6813))
- **Subsonic `getAlbumList`, `getAlbumList2`, `getRandomSongs` and `getSongsByGenre` return an empty list for a `size` of 0 or less.** Before, they returned every row. `getTopSongs` now returns at most 500 songs. ([#6810](https://github.com/navidrome/navidrome/pull/6810))
- **Deezer placeholder images.** Artists that already have a Deezer silhouette image, and albums with no external cover found, do not look again by themselves. Run `navidrome artwork reprocess --all`, or refresh each item. ([#6691](https://github.com/navidrome/navidrome/pull/6691))
- **`navidrome plugin edit --users` stored the wrong values in older versions.** If you used it to give a plugin access to users, run the command again. ([#6793](https://github.com/navidrome/navidrome/pull/6793))

## Security

This release fixes several reported vulnerabilities. We thank the security researchers who responsibly disclosed them.

- **Unauthenticated memory exhaustion through the Subsonic login limiter.** The limiter kept an entry for every username or API key it saw, valid or not, so a client sending many unique keys could make the server run out of memory. The table is now bounded, and successful logins use no memory. High, CVSS 7.5. ([GHSA-v77x-wpcv-x3r2](https://github.com/navidrome/navidrome/security/advisories/GHSA-v77x-wpcv-x3r2), [#6824](https://github.com/navidrome/navidrome/pull/6824)) Reported by [@ItzExotical](https://github.com/ItzExotical).
- **Unauthenticated memory exhaustion through compressed responses.** Each gzip response held its own writer of about 1 MB, with no limit on how many ran at once, also on routes that need no login. At most 32 gzip writers now run at once; other responses go out uncompressed. Event streams are no longer compressed, and `deflate` is no longer offered. High, CVSS 7.5. ([GHSA-gh69-92hg-2p5f](https://github.com/navidrome/navidrome/security/advisories/GHSA-gh69-92hg-2p5f), [#6823](https://github.com/navidrome/navidrome/pull/6823)) Reported by [@ItzExotical](https://github.com/ItzExotical).
- **Login rate limit bypass through a trusted reverse proxy.** Some proxies pass the client's own `X-Real-IP` or `True-Client-IP` header through unchanged, so a client could pick a new IP for each login attempt. `X-Forwarded-For` now wins, and the new `ClientIPHeader` option pins the one header to trust. Medium, CVSS 6.5. ([GHSA-rcmw-mcxr-x445](https://github.com/navidrome/navidrome/security/advisories/GHSA-rcmw-mcxr-x445), [#6809](https://github.com/navidrome/navidrome/pull/6809), [#6811](https://github.com/navidrome/navidrome/pull/6811)) Reported by [@ItzExotical](https://github.com/ItzExotical).
- **Memory exhaustion through large Jellyfin `/Items` pages.** A signed-in user could ask for a huge page window and make one request read whole tables into memory. A negative `StartIndex` could also crash the server. Page windows are now capped. Subsonic list endpoints also got the same limits. Medium, CVSS 6.5. ([GHSA-7rcv-fh2v-66r5](https://github.com/navidrome/navidrome/security/advisories/GHSA-7rcv-fh2v-66r5), [#6810](https://github.com/navidrome/navidrome/pull/6810)) Reported by [@qrn12580](https://github.com/qrn12580).
- **Memory exhaustion through large native API request bodies.** Any signed-in user could send a very large body to a native REST `POST` or `PUT` route, and the server held all of it in memory. These routes are now limited to 1 MiB, and the ListenBrainz link route to 64 KiB. Medium, CVSS 6.5. ([GHSA-p6hg-f9j6-2x8x](https://github.com/navidrome/navidrome/security/advisories/GHSA-p6hg-f9j6-2x8x), [#6814](https://github.com/navidrome/navidrome/pull/6814)) Reported by [@immanuwell](https://github.com/immanuwell).
- **Arbitrary file read through a symlinked lyrics file.** A lyrics file such as `song.lrc` that was a link to any file on the server was read and returned by `getLyricsBySongId`. Lyrics files must now resolve to a file inside the library. Medium, CVSS 5.3. ([GHSA-4f2p-2qw9-f6pr](https://github.com/navidrome/navidrome/security/advisories/GHSA-4f2p-2qw9-f6pr), [#6812](https://github.com/navidrome/navidrome/pull/6812)) Reported by [@GPLaider](https://github.com/GPLaider).
- **Arbitrary file read through a symlinked playlist image.** An M3U `#EXTALBUMARTURL` image or a playlist sidecar image that was a link could return any file on the server through `getCoverArt`. Playlist images must now resolve to a file inside the library. Medium, CVSS 5.3. ([GHSA-49hx-2hqj-3r35](https://github.com/navidrome/navidrome/security/advisories/GHSA-49hx-2hqj-3r35), [#6812](https://github.com/navidrome/navidrome/pull/6812)) Reported by [@IranianGhost](https://github.com/IranianGhost).
- **Plugin host guard bypass with IPv6 zones.** An IPv6 address with a zone suffix (for example `[::1%25lo]`) got past the plugin HTTP and WebSocket address checks, so a plugin could reach the server's loopback. Medium, CVSS 4.4. ([GHSA-rp5p-r4m3-67p5](https://github.com/navidrome/navidrome/security/advisories/GHSA-rp5p-r4m3-67p5), [39962aa14](https://github.com/navidrome/navidrome/commit/39962aa14)) Reported by [@mega-wave-inc](https://github.com/mega-wave-inc).
- **Outbound address guard allowed non-public ranges.** Remote artwork fetches and plugin requests could reach CGNAT addresses, and IPv6 forms such as 6to4 and NAT64 that carry a private IPv4 address. Only globally routable addresses are allowed now. Medium, CVSS 4.2. ([GHSA-689c-cmq8-32jv](https://github.com/navidrome/navidrome/security/advisories/GHSA-689c-cmq8-32jv), [#6813](https://github.com/navidrome/navidrome/pull/6813)) Reported by [@wyx98765](https://github.com/wyx98765).
- Stop plugins with read-only library access from emptying or creating files in the library. ([#6601](https://github.com/navidrome/navidrome/pull/6601) by [@deluan](https://github.com/deluan))

> **Note:** The advisories linked above are still in **draft** on GitHub at the time of writing. Their links will become publicly accessible once the advisories are published. The fixes themselves are already included in this release.

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `HidePasswordLogin` | Hide the username and password form on the login page, for setups that use only plugin logins. It does not block password logins through the API, and `/app/#/login?password` still shows the form. ([#6766](https://github.com/navidrome/navidrome/pull/6766)) | `false` |
| New | `AutoCreateUsers` | Let plugin logins and `ExtAuth` create users that do not exist yet. Set to `false` to allow only existing users. ([#6772](https://github.com/navidrome/navidrome/pull/6772)) | `true` |
| New | `ClientIPHeader` | The one header to read the client IP from, when the request comes from a proxy in `ExtAuth.TrustedSources`. Empty uses `X-Forwarded-For`, then `X-Real-IP`, then `True-Client-IP`. ([#6811](https://github.com/navidrome/navidrome/pull/6811)) | `""` |
| New | `EnableReportRealPaths` | Set to `false` to stop the Subsonic API from sending real file paths to non-admin users, even when their player has "Report Real Path" on. ([#6710](https://github.com/navidrome/navidrome/pull/6710)) | `true` |
| New | `Tags.<name>.Browsable` | Whether API v1 lists the values of this tag. Experimental. ([#6738](https://github.com/navidrome/navidrome/pull/6738)) | per tag |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Plugins
- Add the `Auth` capability, so a plugin can add a "Sign in with X" login to the login page. On the plugin page, admins choose if the plugin can link existing users and create new ones (both off by default). The first plugin to use it is the [OIDC Login plugin](https://github.com/navidrome/oidc-plugin). ([#6763](https://github.com/navidrome/navidrome/pull/6763), [#6764](https://github.com/navidrome/navidrome/pull/6764), [#6783](https://github.com/navidrome/navidrome/pull/6783) by [@deluan](https://github.com/deluan))
- Give each plugin a private SQLite database, with a size limit that the admin sets. ([#6798](https://github.com/navidrome/navidrome/pull/6798) by [@deluan](https://github.com/deluan))
- Let admins limit the hosts a plugin can reach over HTTP and WebSocket, on the plugin page, in the native API or with `navidrome plugin edit --allowed-hosts`. It is off by default. Turned on with an empty list, it blocks all network access. ([#6784](https://github.com/navidrome/navidrome/pull/6784) by [@deluan](https://github.com/deluan), based on a prototype by [@IanHollow](https://github.com/IanHollow))
- Fix `navidrome plugin edit --users`, which stored the names given instead of user IDs. It now accepts usernames or IDs, and saves nothing when a user does not exist. ([#6793](https://github.com/navidrome/navidrome/pull/6793) by [@deluan](https://github.com/deluan))
- Show an error on a plugin setting list only once. ([#6762](https://github.com/navidrome/navidrome/pull/6762) by [@deluan](https://github.com/deluan))

## Authentication
- Add the `AutoCreateUsers` option, to stop plugin logins and `ExtAuth` from creating new users. ([#6772](https://github.com/navidrome/navidrome/pull/6772) by [@deluan](https://github.com/deluan))
- Add the `HidePasswordLogin` option, to hide the password form on the login page. ([#6766](https://github.com/navidrome/navidrome/pull/6766) by [@deluan](https://github.com/deluan))
- Don't ask for the current password on the user page when the password was generated by Navidrome, as for SSO users. ([#6773](https://github.com/navidrome/navidrome/pull/6773) by [@deluan](https://github.com/deluan))
- Send the user back to the login provider when an `ExtAuth` proxy session expires, instead of showing a network error. This needs `ExtAuth.LogoutURL`. ([#5459](https://github.com/navidrome/navidrome/pull/5459) by [@deluan](https://github.com/deluan))
- Create `ExtAuth` users in one locked step, so two first logins at the same time cannot both become admin, and a database error cannot make a new user admin. ([#6802](https://github.com/navidrome/navidrome/pull/6802) by [@deluan](https://github.com/deluan))

## UI
- Show the sample rate and bit depth of lossless tracks in the Quality column and the player, as in `FLAC 96/24`. ([#6027](https://github.com/navidrome/navidrome/pull/6027) by [@danielbanariba](https://github.com/danielbanariba))
- Start the share player at `DefaultUIVolume`, and remember the visitor's volume. ([#6647](https://github.com/navidrome/navidrome/pull/6647) by [@deluan](https://github.com/deluan))
- Keep the web player volume after logout. ([#6670](https://github.com/navidrome/navidrome/pull/6670) by [@deluan](https://github.com/deluan))
- Fix a queue that played to the end starting to play again after a page reload. ([#6744](https://github.com/navidrome/navidrome/pull/6744) by [@deluan](https://github.com/deluan))
- Show a new rating in the playlist view right away. ([#6661](https://github.com/navidrome/navidrome/pull/6661) by [@deluan](https://github.com/deluan))
- Fix the About dialog crashing the page when the server version is not known yet. ([#6303](https://github.com/navidrome/navidrome/pull/6303) by [@junkerderprovinz](https://github.com/junkerderprovinz))
- Make links in the login welcome message use the theme's text colour, so they are readable on dark themes. ([#6775](https://github.com/navidrome/navidrome/pull/6775) by [@tcarrondo](https://github.com/tcarrondo))
- Remove a duplicate web app manifest link from the page. ([#6623](https://github.com/navidrome/navidrome/pull/6623) by [@cevdetch](https://github.com/cevdetch))

## Scanner
- Store a codec for every track. Before, most FLAC, Opus, Vorbis, WAV and other tracks had none. Codecs are now in lowercase, and smart playlist `codec` rules match in any case. ([#6756](https://github.com/navidrome/navidrome/pull/6756) by [@deluan](https://github.com/deluan))
- Read tag text that is not valid UTF-8 as Windows-1252, instead of showing `�`. ([#6701](https://github.com/navidrome/navidrome/pull/6701) by [@deluan](https://github.com/deluan))
- Keep the "Disappeared on" date of a missing track when its folder is scanned again. ([#6789](https://github.com/navidrome/navidrome/pull/6789) by [@kris-anderson](https://github.com/kris-anderson))
- Count each file once in artist size stats, when the artist has several roles on the same file. ([#6354](https://github.com/navidrome/navidrome/pull/6354) by [@deluan](https://github.com/deluan))
- Keep watching a library that has a subfolder Navidrome cannot read, such as `lost+found`. ([#6726](https://github.com/navidrome/navidrome/pull/6726) by [@deluan](https://github.com/deluan))
- Fix the file watcher on Windows when the library or plugins folder is a symlink. ([#6664](https://github.com/navidrome/navidrome/pull/6664) by [@deluan](https://github.com/deluan))
- Fix the file watcher on Windows scanning the wrong folder, and ignoring `.ndignore` files. ([#5923](https://github.com/navidrome/navidrome/pull/5923) by [@junkerderprovinz](https://github.com/junkerderprovinz))

## Playlists
- Delete synced playlists whose file is gone, when `Scanner.PurgeMissing` is `always`, or `full` during a full scan. Smart playlists from `.nsp` files are included. ([#6628](https://github.com/navidrome/navidrome/pull/6628) by [@junkerderprovinz](https://github.com/junkerderprovinz))
- Speed up M3U playlist imports on large libraries. Since 0.63.0, each 100 playlist lines read the whole track table. A 1,000-track import in a 500,000-song library now takes 25 ms instead of 904 ms. ([#6654](https://github.com/navidrome/navidrome/pull/6654) by [@deluan](https://github.com/deluan))
- Import smart playlists on Windows when `PlaylistsPath` uses `\` separators, and ignore a trailing separator on all systems. ([#6281](https://github.com/navidrome/navidrome/pull/6281) by [@mvanhorn](https://github.com/mvanhorn))

## Artwork
- Get album covers from Deezer, up to 1000x1000, and skip Deezer's placeholder pictures for artists and albums. ([#6691](https://github.com/navidrome/navidrome/pull/6691) by [@deluan](https://github.com/deluan))
- Serve the real cover right after a track file is renamed or moved, instead of a placeholder that clients could cache. ([#6713](https://github.com/navidrome/navidrome/pull/6713) by [@deluan](https://github.com/deluan))
- Keep covers working without errors after a library path changes. ([#6751](https://github.com/navidrome/navidrome/pull/6751) by [@deluan](https://github.com/deluan))
- Find artist images for artists whose albums are in more than one library. ([#6687](https://github.com/navidrome/navidrome/pull/6687) by [@deluan](https://github.com/deluan))
- Log a missing Deezer image at debug level, instead of one warning for each artist or album. ([#6716](https://github.com/navidrome/navidrome/pull/6716) by [@deluan](https://github.com/deluan))

## Transcoding and Streaming
- Limit FLAC transcodes to 8 channels and AAC to 6, so ffmpeg can encode multichannel sources such as 7.1.4. ([#6676](https://github.com/navidrome/navidrome/pull/6676) by [@deluan](https://github.com/deluan))
- Use a sample rate that the Opus encoder accepts, when a client limits the sample rate. ([#6678](https://github.com/navidrome/navidrome/pull/6678) by [@deluan](https://github.com/deluan))

## Subsonic API
- Return an empty list from `getArtists` and `getIndexes` when there are no artists, instead of error 70. ([#6636](https://github.com/navidrome/navidrome/pull/6636) by [@deluan](https://github.com/deluan))
- Encode large JSON responses faster and with less memory. ([#6653](https://github.com/navidrome/navidrome/pull/6653) by [@deluan](https://github.com/deluan))

## Jellyfin API
- Honor `EnableDownloads = false`: the download route now returns 403. ([#6643](https://github.com/navidrome/navidrome/pull/6643) by [@deluan](https://github.com/deluan))
- Return 429 instead of 500 when the transcoding limit is reached. ([#6644](https://github.com/navidrome/navidrome/pull/6644) by [@deluan](https://github.com/deluan))
- Return 403 instead of 500 when a user who does not own a playlist changes its cover. ([#6641](https://github.com/navidrome/navidrome/pull/6641) by [@deluan](https://github.com/deluan))
- Report a playlist as editable only to its owner and admins. ([#6642](https://github.com/navidrome/navidrome/pull/6642) by [@deluan](https://github.com/deluan))

## API v1 (Experimental)

The new Navidrome API v1 now covers the music library. It adds endpoints for tracks, releases (albums), artists, genres and tag values. Lists can be filtered, sorted, paged, searched by text with `q`, and grouped into sections with facet counts. It is still off by default, behind `DevAPIv1`, and it can change before it is final. See the [API v1 documentation](https://www.navidrome.org/docs/developers/api-v1/). ([#6673](https://github.com/navidrome/navidrome/pull/6673), [#6696](https://github.com/navidrome/navidrome/pull/6696), [#6719](https://github.com/navidrome/navidrome/pull/6719), [#6722](https://github.com/navidrome/navidrome/pull/6722), [#6723](https://github.com/navidrome/navidrome/pull/6723), [#6729](https://github.com/navidrome/navidrome/pull/6729), [#6736](https://github.com/navidrome/navidrome/pull/6736), [#6737](https://github.com/navidrome/navidrome/pull/6737), [#6738](https://github.com/navidrome/navidrome/pull/6738), [#6752](https://github.com/navidrome/navidrome/pull/6752), [#6753](https://github.com/navidrome/navidrome/pull/6753), [#6788](https://github.com/navidrome/navidrome/pull/6788), [#6792](https://github.com/navidrome/navidrome/pull/6792))

## Scrobbling and Metadata
- Keep the now-playing entries of different users apart, when their players send the same client ID or none. ([#6801](https://github.com/navidrome/navidrome/pull/6801) by [@deluan](https://github.com/deluan))
- Use much less memory in `getTopSongs` and `getSimilarSongs`. ([#6662](https://github.com/navidrome/navidrome/pull/6662) by [@deluan](https://github.com/deluan), [#6671](https://github.com/navidrome/navidrome/pull/6671) by [@pcc0x](https://github.com/pcc0x))
- Fix the song matcher picking a different song when titles are in Japanese, Cyrillic or other non-Latin scripts. ([#6786](https://github.com/navidrome/navidrome/pull/6786) by [@deluan](https://github.com/deluan))
- Stop fetching external images and biographies for `[Unknown Artist]`. ([#6699](https://github.com/navidrome/navidrome/pull/6699) by [@deluan](https://github.com/deluan))

## Lyrics
- Fix Apple Music TTML lyrics getting more and more out of sync. ([#6745](https://github.com/navidrome/navidrome/pull/6745) by [@WeslleyDorta](https://github.com/WeslleyDorta))

## Server
- Always list libraries sorted by name, in the UI, Subsonic `getMusicFolders`, the Jellyfin API and plugins. ([#6715](https://github.com/navidrome/navidrome/pull/6715) by [@deluan](https://github.com/deluan))
- Name single-song downloads `Artist - Title`, so two songs with the same title get different names. ([#6743](https://github.com/navidrome/navidrome/pull/6743) by [@Zweisteinium](https://github.com/Zweisteinium))
- Hide library and server file paths from non-admin users in the native API and the Jellyfin API, in playlists, error messages and scan status. The new `EnableReportRealPaths` option also hides them in the Subsonic API. ([#6710](https://github.com/navidrome/navidrome/pull/6710), [#6712](https://github.com/navidrome/navidrome/pull/6712), [#6645](https://github.com/navidrome/navidrome/pull/6645) by [@deluan](https://github.com/deluan))
- Use less memory and CPU for log redaction. ([#6827](https://github.com/navidrome/navidrome/pull/6827) by [@deluan](https://github.com/deluan))
- Fix song lists with more than 50,000 songs failing when sorted by some fields, or skipping and repeating songs when sorted by starred, rating or play count. ([#6289](https://github.com/navidrome/navidrome/pull/6289) by [@deluan](https://github.com/deluan))
- Fix native API filters failing with repeated parameters, JSON values, or fields that two tables share. ([#6626](https://github.com/navidrome/navidrome/pull/6626) by [@deluan](https://github.com/deluan))
- Keep a user's creation date, and the owners of players and shares, when they are edited through the native API. ([#6621](https://github.com/navidrome/navidrome/pull/6621) by [@deluan](https://github.com/deluan))
- Show a clear startup error when `MusicFolder` is already used by another library. ([#6589](https://github.com/navidrome/navidrome/pull/6589) by [@deluan](https://github.com/deluan))

## Database
- Store all dates as UTC, so date filters and sorts are correct in every time zone and around daylight saving changes. ([#6706](https://github.com/navidrome/navidrome/pull/6706) by [@deluan](https://github.com/deluan))
- Speed up artist stats refreshes after a scan, about 2x faster. ([#6794](https://github.com/navidrome/navidrome/pull/6794) by [@deluan](https://github.com/deluan))
- Add indexes that make track deletes and moves faster, and drop unused indexes. ([#6663](https://github.com/navidrome/navidrome/pull/6663) by [@deluan](https://github.com/deluan))
- Speed up searches by MusicBrainz ID. ([#6754](https://github.com/navidrome/navidrome/pull/6754) by [@deluan](https://github.com/deluan))

## Packaging
- Add a FreeBSD amd64 binary to each release. It needs FreeBSD 14 or newer. ([#6648](https://github.com/navidrome/navidrome/pull/6648) by [@deluan](https://github.com/deluan))

## Translations
- Add Khmer. ([#6705](https://github.com/navidrome/navidrome/pull/6705) by [@deluan](https://github.com/deluan))
- Update German, Greek, Estonian, Finnish, Galician, Hungarian, Dutch, Russian, Slovak and Traditional Chinese. ([#6222](https://github.com/navidrome/navidrome/pull/6222) by [@deluan](https://github.com/deluan))

## New Contributors

- [@pcc0x](https://github.com/pcc0x) made their first contribution in [#6671](https://github.com/navidrome/navidrome/pull/6671)
- [@Zweisteinium](https://github.com/Zweisteinium) made their first contribution in [#6743](https://github.com/navidrome/navidrome/pull/6743)
- [@WeslleyDorta](https://github.com/WeslleyDorta) made their first contribution in [#6745](https://github.com/navidrome/navidrome/pull/6745)
- [@cevdetch](https://github.com/cevdetch) made their first contribution in [#6623](https://github.com/navidrome/navidrome/pull/6623)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.65.0...v0.66.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://opencollective.com/navidrome), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute](https://github.com/navidrome/navidrome/blob/master/CONTRIBUTING.md).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods?run=navidrome) or [Zenith](https://zenith.hosting/host/navidrome?ref=navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.65.0 - 2026-11-29
Source: https://github.com/navidrome/navidrome/releases/tag/v0.65.0

This release fixes **ten security vulnerabilities** reported through our GitHub Security Advisory program, so please upgrade as soon as you can. Docker images now also have an official home on Docker Hub: **`navidrome/navidrome`**. The `deluan/navidrome` and GHCR images are still published with the same tags, so you can switch whenever you like.

This release also adds **OpenSubsonic API key authentication**, so clients can sign in with a revocable per-player key instead of your password, and **per-library Persistent ID settings**, so each library can group albums its own way without re-tagging. Albums in Recently Added are now ordered by when Navidrome first found them, and plugins get **streams** for working with large files and HTTP bodies without loading them into memory. There are also three new themes, a Date Format setting, internet radio in the Jellyfin API, and many fixes across transcoding, playlists, search and the UI.

## ⚠️ Breaking Changes / Migration Notes

- **Last.fm is no longer a default metadata agent.** The default `Agents` value is now `deezer,listenbrainz`, because Last.fm is changing its API so that free API keys can only scrobble. Last.fm scrobbling is not affected. If your API key still has metadata access, add `lastfm` back to `Agents`. ([#6571](https://github.com/navidrome/navidrome/pull/6571))
- **Recently Added now uses the scan time by default.** Before, an album's "date added" was the oldest birth time of its files, so albums with old files that were only recently added did not show at the top. The new `RecentlyAddedBy` option (`scan`, `birth` or `modtime`) controls this for albums and songs, and for the Subsonic and Jellyfin `created` timestamps. `RecentlyAddedByModTime` is deprecated: `true` maps to `modtime`. ([#6545](https://github.com/navidrome/navidrome/pull/6545))
- **New default album Persistent ID, for new libraries only.** The default `PID.Album` no longer includes `releasedate`, so albums that mix M4A or WMA files with MP3 or FLAC files are no longer split in two. Existing libraries keep the old spec as a per-library override, so their album IDs do not change. To regroup a library with mixed formats, clear its "Album grouping" override in the library settings. This starts a full rescan of that library. ([#6473](https://github.com/navidrome/navidrome/pull/6473))
- **Movement number and count need a full scan.** They are now read from ID3 `MVIN` and MP4 tags, but existing files only get them after a full scan. ([#6357](https://github.com/navidrome/navidrome/pull/6357))
- **`setRating` rejects values outside 0 to 5,** as the Subsonic spec says. Before, any integer was stored and could skew the average rating other users see. ([#6413](https://github.com/navidrome/navidrome/pull/6413) by [@ump45nose](https://github.com/ump45nose))

## Security

This release fixes several reported vulnerabilities. We thank the security researchers who responsibly disclosed them.

- **Reverse-proxy authentication accepted on cross-site requests.** With `ExtAuth` enabled, any web page the user visited could send requests that the proxy signed in, so it could create admin accounts and read data through Subsonic JSONP. The native and Subsonic APIs now ignore the proxy user header on requests started by another site, and the Subsonic API also ignores it for JSONP. Medium, CVSS 6.8. ([GHSA-3hm7-69hm-4hf2](https://github.com/navidrome/navidrome/security/advisories/GHSA-3hm7-69hm-4hf2), [af8d557b9](https://github.com/navidrome/navidrome/commit/af8d557b9)) Reported by [@dylanzonix](https://github.com/dylanzonix).
- **Stored XSS through non-image artwork files.** A cover or artist image in the music folder that was really HTML or SVG was served with a type the browser could run as a page in the Navidrome origin. Artwork responses now keep the content type only when it is an image, and send a sandbox Content Security Policy. Medium, CVSS 6.8. ([GHSA-p925-5546-cm9h](https://github.com/navidrome/navidrome/security/advisories/GHSA-p925-5546-cm9h), [3238825c8](https://github.com/navidrome/navidrome/commit/3238825c8)) Reported by [@fonsow](https://github.com/fonsow).
- **SQL injection through an admin-created user ID.** Creating a user kept a client-supplied `id`, and some queries placed the logged-in user's ID directly in the SQL text. The server now always generates user IDs, and those queries bind the IDs as SQL arguments. Medium, CVSS 6.5. ([GHSA-gx9x-2w9v-v2xp](https://github.com/navidrome/navidrome/security/advisories/GHSA-gx9x-2w9v-v2xp), [5bcd989bc](https://github.com/navidrome/navidrome/commit/5bcd989bc)) Reported by [@espro](https://github.com/espro).
- **Memory exhaustion through M3U playlist import.** A playlist upload had no size or entry limit, so one large file could make the server run out of memory. Uploads are now limited to 32 MiB and 50,000 entries. Other playlist endpoints and JSON request bodies (play queue, Quick Connect, admin routes) are also bounded now. Medium, CVSS 6.5. ([GHSA-m3j8-3976-825c](https://github.com/navidrome/navidrome/security/advisories/GHSA-m3j8-3976-825c), [a0c0992b4](https://github.com/navidrome/navidrome/commit/a0c0992b4), [#6505](https://github.com/navidrome/navidrome/pull/6505), [#6506](https://github.com/navidrome/navidrome/pull/6506)) Reported by [@hwi-yong](https://github.com/hwi-yong).
- **No message size limit on the Jellyfin API WebSocket.** A signed-in user could send very large messages to `/socket` and exhaust server memory. Messages are now limited to 64 KiB. Medium, CVSS 6.5. ([GHSA-gp4g-w3gv-xx8j](https://github.com/navidrome/navidrome/security/advisories/GHSA-gp4g-w3gv-xx8j), [74f60e987](https://github.com/navidrome/navidrome/commit/74f60e987)) Reported by [@chrisdebian](https://github.com/chrisdebian).
- **Arbitrary file read and deletion through the radio image field.** An admin could set a radio station's image to a path outside the image folder. Replacing or deleting that image removed the target file, and before 0.64.1 its cover art request returned the content of the file. The radio REST API no longer lets clients set the uploaded image path. Medium, CVSS 6.7. ([GHSA-qr9q-rh4p-x3wh](https://github.com/navidrome/navidrome/security/advisories/GHSA-qr9q-rh4p-x3wh), [fb93a4cfa](https://github.com/navidrome/navidrome/commit/fb93a4cfa)) Reported by [@thaidn](https://github.com/thaidn).
- **Non-admin users could change radio cover images.** The admin check ran after the image file was already written or deleted. The check now runs first. Medium, CVSS 4.3. ([GHSA-8957-8hcp-m77v](https://github.com/navidrome/navidrome/security/advisories/GHSA-8957-8hcp-m77v), [fb93a4cfa](https://github.com/navidrome/navidrome/commit/fb93a4cfa)) Reported by [@senti-man](https://github.com/senti-man).
- **Jukebox skipped the per-user library filter.** With the jukebox enabled for non-admin users, tracks from libraries the user cannot see could be loaded, exposing their metadata. Tracks are now loaded with the requesting user's library access. Low, CVSS 3.1. ([GHSA-mr2v-g4gx-px4m](https://github.com/navidrome/navidrome/security/advisories/GHSA-mr2v-g4gx-px4m), [afaabcba9](https://github.com/navidrome/navidrome/commit/afaabcba9)) Reported by [@d3do-23](https://github.com/d3do-23).
- **`getAvatar` exposed other users' Gravatar hashes.** With `EnableGravatar` on, it redirected to Gravatar for any username, which leaked the email hash and confirmed that the username exists. It now answers only for the logged-in user. Medium, CVSS 4.3. ([GHSA-p6mr-46rr-2q46](https://github.com/navidrome/navidrome/security/advisories/GHSA-p6mr-46rr-2q46), [62256712f](https://github.com/navidrome/navidrome/commit/62256712f)) Reported by [@Hama1cco](https://github.com/Hama1cco).
- **Plugin storage limit ignored key size.** A plugin could store many keys with empty values and grow its storage past `maxSize`. Keys now count toward the limit. Low, CVSS 2.3. ([GHSA-f5v9-r3r2-225c](https://github.com/navidrome/navidrome/security/advisories/GHSA-f5v9-r3r2-225c), [f4cc73396](https://github.com/navidrome/navidrome/commit/f4cc73396)) Reported and fixed by [@kgarner7](https://github.com/kgarner7).
- Limit sidecar lyrics files to 1 MiB, so a huge `.lrc` file next to a song can no longer make the server run out of memory. Larger files are ignored with a warning. ([#6576](https://github.com/navidrome/navidrome/pull/6576) by [@deluan](https://github.com/deluan))
- Apply the library scope to every artist search path, so `search3` with `musicFolderId` no longer returns artists that exist only in another library. ([#6415](https://github.com/navidrome/navidrome/pull/6415) by [@ump45nose](https://github.com/ump45nose))
- Redact the Last.fm API key and secret and the Prometheus password in the debug configuration dump. ([#6233](https://github.com/navidrome/navidrome/pull/6233) by [@deluan](https://github.com/deluan))

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `RecentlyAddedBy` | Which date sets "recently added" for albums and songs: `scan`, `birth` or `modtime`. ([#6545](https://github.com/navidrome/navidrome/pull/6545)) | `scan` |
| New | `UIAppendRemixers` | Show remixers after the track artists in the UI Artist column. Set to `false` to hide them. ([#6504](https://github.com/navidrome/navidrome/pull/6504)) | `true` |
| New | `Scanner.RespectNoMedia` | Skip folders (and their subfolders) that contain a `.nomedia` file. ([#6139](https://github.com/navidrome/navidrome/pull/6139)) | `false` |
| New | `LastFM.MinScrobbleDuration` | Songs at or below this duration are not scrobbled to Last.fm. `0` scrobbles all songs. ([#5992](https://github.com/navidrome/navidrome/pull/5992)) | `30s` |
| New | `Plugins.MaxTaskDuration` | Upper limit for the run time of a plugin task. ([#6546](https://github.com/navidrome/navidrome/pull/6546)) | `1h` |
| Changed | `Agents` | `lastfm` is removed from the default. ([#6571](https://github.com/navidrome/navidrome/pull/6571)) | `deezer,listenbrainz` |
| Changed | `PID.Album` | `releasedate` is removed from the default, for new libraries only. ([#6473](https://github.com/navidrome/navidrome/pull/6473)) | `musicbrainz_albumid\|albumartistid,album,albumversion` |
| Deprecated | `RecentlyAddedByModTime` | Use `RecentlyAddedBy`. `true` maps to `modtime`. ([#6545](https://github.com/navidrome/navidrome/pull/6545)) | - |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## UI
- Add a "Played" filter to the album list. ([#6207](https://github.com/navidrome/navidrome/pull/6207) by [@daviddavo](https://github.com/daviddavo))
- Add Solarized Light and Solarized Dark themes. ([#6280](https://github.com/navidrome/navidrome/pull/6280) by [@Rucolastico](https://github.com/Rucolastico))
- Add the Cave theme. ([#6374](https://github.com/navidrome/navidrome/pull/6374) by [@tcarrondo](https://github.com/tcarrondo))
- Add a Date Format setting, to show dates in the format of the UI language or of the browser. ([#6263](https://github.com/navidrome/navidrome/pull/6263) by [@deluan](https://github.com/deluan))
- Add a volume control to the share player. ([#6451](https://github.com/navidrome/navidrome/pull/6451) by [@deluan](https://github.com/deluan))
- Add the `UIAppendRemixers` option, to hide remixers from the Artist column. ([#6504](https://github.com/navidrome/navidrome/pull/6504) by [@deluan](https://github.com/deluan))
- Show each performer sub-role (for example, each instrument) on its own row in Get Info. ([#6526](https://github.com/navidrome/navidrome/pull/6526) by [@deluan](https://github.com/deluan))
- Show read-only values in edit forms as dimmed inputs that match the theme. ([#6238](https://github.com/navidrome/navidrome/pull/6238) by [@deluan](https://github.com/deluan))
- Fix the saved queue not playing after reopening the browser. ([#6524](https://github.com/navidrome/navidrome/pull/6524) by [@deluan](https://github.com/deluan))
- Remember the player play mode across reloads. ([#6433](https://github.com/navidrome/navidrome/pull/6433) by [@deluan](https://github.com/deluan))
- Fix an unwanted seek when the progress bar handle gets focus, and a play/pause edge case in the player. ([#6416](https://github.com/navidrome/navidrome/pull/6416) by [@deluan](https://github.com/deluan), [#6510](https://github.com/navidrome/navidrome/pull/6510) by [@alannnna](https://github.com/alannnna))
- Skip the login form when you are already signed in. ([#6459](https://github.com/navidrome/navidrome/pull/6459) by [@kris-anderson](https://github.com/kris-anderson))
- Show the song list "Date added" column with the same date the list sorts by. ([#6555](https://github.com/navidrome/navidrome/pull/6555) by [@deluan](https://github.com/deluan))
- Honor `EnableCoverAnimation` for theme cover animations. ([#6234](https://github.com/navidrome/navidrome/pull/6234) by [@mvanhorn](https://github.com/mvanhorn))
- Fix the playlist list crashing when rows lose their record, and overflowing on mobile. ([#6250](https://github.com/navidrome/navidrome/pull/6250), [#6376](https://github.com/navidrome/navidrome/pull/6376) by [@deluan](https://github.com/deluan))
- Make the playlist toggle switches visible in all themes. ([#6277](https://github.com/navidrome/navidrome/pull/6277) by [@deluan](https://github.com/deluan))
- Make the Undo and AMusic theme Save buttons readable. ([#6249](https://github.com/navidrome/navidrome/pull/6249) by [@deluan](https://github.com/deluan))
- Highlight the current page in the Dark and Ligera theme paginators. ([#6565](https://github.com/navidrome/navidrome/pull/6565) by [@deluan](https://github.com/deluan))
- Show 1 MB instead of 1024 KB for file sizes. ([#6469](https://github.com/navidrome/navidrome/pull/6469) by [@SwastikTripathi](https://github.com/SwastikTripathi))
- Stop the user edit form from saying that libraries can be left empty. ([#6539](https://github.com/navidrome/navidrome/pull/6539) by [@deluan](https://github.com/deluan))

## Scanner
- Add per-library Persistent ID settings. Each library can override the global `PID.Album` and `PID.Track` in the library edit screen (Use global, Folder or Custom). Only a library whose setting changes gets a full rescan. ([#6252](https://github.com/navidrome/navidrome/pull/6252) by [@deluan](https://github.com/deluan))
- Add the `Scanner.RespectNoMedia` option, to skip folders that contain a `.nomedia` file. Adding or removing a `.nomedia` file needs a manual scan. ([#6139](https://github.com/navidrome/navidrome/pull/6139) by [@deluan](https://github.com/deluan))
- Speed up the lookup for tracks moved between libraries. ([#6463](https://github.com/navidrome/navidrome/pull/6463) by [@deluan](https://github.com/deluan))
- Respect `Scanner.FollowSymlinks` in scans started by the file watcher. ([#6293](https://github.com/navidrome/navidrome/pull/6293) by [@deluan](https://github.com/deluan))
- Map TagLib's `initialkey` tag (MP3 `TKEY`, M4A and FLAC `INITIALKEY`) to the `key` tag. ([c9c70c952](https://github.com/navidrome/navidrome/commit/c9c70c952) by Pujitha Paladugu)
- Register `.webm` files as `audio/webm`. ([#6230](https://github.com/navidrome/navidrome/pull/6230) by [@deluan](https://github.com/deluan))

## Transcoding and Streaming
- Cap DSD transcoded to FLAC or WAV at 88.2kHz for clients that do not declare a sample rate limit, because many clients cannot play 352.8kHz. Also fix probed DSD files that came out at 44.1kHz. ([#6367](https://github.com/navidrome/navidrome/pull/6367) by [@junkerderprovinz](https://github.com/junkerderprovinz))
- Declare the duration in uncached MP3 transcodes, so players do not have to guess it. ([#6218](https://github.com/navidrome/navidrome/pull/6218) by [@deluan](https://github.com/deluan))
- Fix broken downloads when an uncached transcode sends an estimated `Content-Length`, and return 200 on `HEAD` requests. ([#6449](https://github.com/navidrome/navidrome/pull/6449) by [@deluan](https://github.com/deluan))
- Honor an explicitly requested lossless format for lossy files. ([#6472](https://github.com/navidrome/navidrome/pull/6472) by [@deluan](https://github.com/deluan))
- Honor an explicit download format over the player's transcoding settings. ([#6446](https://github.com/navidrome/navidrome/pull/6446) by [@deluan](https://github.com/deluan))
- Use a sample rate that the MP3 and AAC encoders accept. ([#6518](https://github.com/navidrome/navidrome/pull/6518) by [@deluan](https://github.com/deluan))
- Reuse cached transcodes for share streams and zip downloads. ([#6262](https://github.com/navidrome/navidrome/pull/6262) by [@deluan](https://github.com/deluan))

## Subsonic API
- Add the OpenSubsonic API key authentication extension. Each player can have its own key, which you can revoke at any time. ([#6219](https://github.com/navidrome/navidrome/pull/6219) by [@deluan](https://github.com/deluan), based on earlier work by [@amCap1712](https://github.com/amCap1712))
- Fix `search3` returning short pages of artists for users who cannot see every library. ([#6542](https://github.com/navidrome/navidrome/pull/6542) by [@deluan](https://github.com/deluan))
- Fix artist song and album counts in library-scoped searches, which were summed across all libraries. ([#6434](https://github.com/navidrome/navidrome/pull/6434) by [@deluan](https://github.com/deluan))
- Keep the current track of a saved play queue when earlier tracks are no longer available. ([#6299](https://github.com/navidrome/navidrome/pull/6299) by [@deluan](https://github.com/deluan))
- Omit image URLs for similar artists that are not in the library, instead of sending URLs that always fail. ([#6538](https://github.com/navidrome/navidrome/pull/6538) by [@kris-anderson](https://github.com/kris-anderson))

## Jellyfin API
- Expose internet radio stations as Live TV radio channels. ([#6528](https://github.com/navidrome/navidrome/pull/6528) by [@deluan](https://github.com/deluan))
- Honor the `likes` flag on `/Rating`, instead of clearing the rating, and add the `POST .../UserData` endpoints. ([#6315](https://github.com/navidrome/navidrome/pull/6315) by [@deluan](https://github.com/deluan))
- List the user's libraries at the `/Items` user root. ([#6214](https://github.com/navidrome/navidrome/pull/6214) by [@zapisanchez](https://github.com/zapisanchez))
- Honor every value of repeated list parameters. ([#6414](https://github.com/navidrome/navidrome/pull/6414) by [@ump45nose](https://github.com/ump45nose))
- Fix `PlaybackInfo` stalling on slow lyrics plugins. ([97df50888](https://github.com/navidrome/navidrome/commit/97df50888) by duongynhi000005-oss)
- Fix a server error when `/Items` gets a negative `StartIndex`. ([#6366](https://github.com/navidrome/navidrome/pull/6366) by [@santhiprakash](https://github.com/santhiprakash))

## Playlists
- Drop unknown track IDs when adding tracks to a playlist. ([#6313](https://github.com/navidrome/navidrome/pull/6313) by [@deluan](https://github.com/deluan))
- Map removal indexes onto the visible track list, so the right song is removed. ([#6468](https://github.com/navidrome/navidrome/pull/6468) by [@chrisdebian](https://github.com/chrisdebian))
- Include co-credited album artists when adding an artist to a playlist. ([#6241](https://github.com/navidrome/navidrome/pull/6241) by [@DawidKrynski](https://github.com/DawidKrynski))
- Keep empty nested groups in smart playlist rules. ([#6438](https://github.com/navidrome/navidrome/pull/6438) by [@kukirin-ui](https://github.com/kukirin-ui))
- Honor `AlbumPlayCountMode` when smart playlists filter by `albumPlayCount`. ([#6554](https://github.com/navidrome/navidrome/pull/6554) by [@ump45nose](https://github.com/ump45nose))

## Scrobbling and Metadata
- Add the `LastFM.MinScrobbleDuration` option. ([#5992](https://github.com/navidrome/navidrome/pull/5992) by [@timonet7](https://github.com/timonet7))
- Unlink a Last.fm account when Last.fm rejects its session key, so the user can link it again. ([#5876](https://github.com/navidrome/navidrome/pull/5876) by [@quepasaquepasa](https://github.com/quepasaquepasa))
- Record the local play count even when external scrobbling is off for the player. ([#6387](https://github.com/navidrome/navidrome/pull/6387) by [@kgarner7](https://github.com/kgarner7))
- Keep the ListenBrainz retry queue when a plugin named `listenbrainz` is removed. ([#6479](https://github.com/navidrome/navidrome/pull/6479) by [@deluan](https://github.com/deluan))
- Log a failed now-playing update once, as a warning. ([#6530](https://github.com/navidrome/navidrome/pull/6530) by [@kris-anderson](https://github.com/kris-anderson))
- Stop refreshing artist and album info right after it is fetched for the first time. ([#6527](https://github.com/navidrome/navidrome/pull/6527) by [@deluan](https://github.com/deluan))

## Lyrics
- Cache plugin lyrics lookups for all APIs, so clients that ask for the lyrics of a full album do not call the plugin again for each track. ([#6465](https://github.com/navidrome/navidrome/pull/6465) by [@deluan](https://github.com/deluan))
- Speed up lyrics requests. The scanner now records which external lyrics files each folder has, so a request no longer tries to open every possible lyrics file name. ([#6535](https://github.com/navidrome/navidrome/pull/6535) by [@mrsobakin](https://github.com/mrsobakin))
- Match external lyrics files whose names use a different Unicode normalization. ([#6062](https://github.com/navidrome/navidrome/pull/6062) by [@56steve](https://github.com/56steve))

## Plugins
- Add streams for plugins. A plugin can read or write a file or an HTTP body in small pieces, so its memory stays flat even for very large data. New host functions: `Storage.Open`, `Storage.Create` and `HTTP.Execute`. ([#6546](https://github.com/navidrome/navidrome/pull/6546), [#6562](https://github.com/navidrome/navidrome/pull/6562), [#6570](https://github.com/navidrome/navidrome/pull/6570) by [@deluan](https://github.com/deluan))
- Pass the requesting username to similar-songs requests, so plugins can give personal recommendations. ([#6514](https://github.com/navidrome/navidrome/pull/6514) by [@mrsobakin](https://github.com/mrsobakin))
- Free host response memory in the generated Go and Rust clients, so plugins that make many host calls no longer grow in memory. ([#6547](https://github.com/navidrome/navidrome/pull/6547) by [@deluan](https://github.com/deluan))
- Stop updating the users' last access time for internal plugin calls. ([#6501](https://github.com/navidrome/navidrome/pull/6501) by [@nenadjokic](https://github.com/nenadjokic))
- Skip the startup plugin error reset when no plugin has an error. ([#6223](https://github.com/navidrome/navidrome/pull/6223) by [@deluan](https://github.com/deluan))

## Server
- Add the folder cover image to downloaded zips. ([#6224](https://github.com/navidrome/navidrome/pull/6224) by [@deluan](https://github.com/deluan))
- Report more anonymous Insights data: Jellyfin API use, ffmpeg and mpv versions, database size, scan timing and library totals. ([#6581](https://github.com/navidrome/navidrome/pull/6581) by [@deluan](https://github.com/deluan))
- Give admins every library and every genre, even when their library assignments are missing. Before, `getMusicFolders`, `getArtists` and `getGenres` could return nothing for them. ([#6503](https://github.com/navidrome/navidrome/pull/6503), [#6502](https://github.com/navidrome/navidrome/pull/6502) by [@deluan](https://github.com/deluan))
- Fix albums tagged with only a date or year sorting at one end of the list when sorted by release date. ([#6577](https://github.com/navidrome/navidrome/pull/6577) by [@deluan](https://github.com/deluan))
- Send `Content-Length` on artwork responses, and abort truncated artwork responses so clients do not cache a broken image. ([#6556](https://github.com/navidrome/navidrome/pull/6556) by [@avdept](https://github.com/avdept), [#6572](https://github.com/navidrome/navidrome/pull/6572) by [@deluan](https://github.com/deluan))
- Keep covers current when image files change while the artwork worker reads them. ([#6557](https://github.com/navidrome/navidrome/pull/6557) by [@deluan](https://github.com/deluan))
- Exit with an error code when the server fails to start, so service managers can restart it. ([#6236](https://github.com/navidrome/navidrome/pull/6236) by [@deluan](https://github.com/deluan))
- Fix startup failing with `database is locked` when another process holds the write lock. ([#6457](https://github.com/navidrome/navidrome/pull/6457) by [@deluan](https://github.com/deluan))
- Don't crash the server when a playlist's tracks cannot be loaded for its cover. ([#6267](https://github.com/navidrome/navidrome/pull/6267) by [@deluan](https://github.com/deluan))
- Give same-named albums their own folder in artist zips. ([#6225](https://github.com/navidrome/navidrome/pull/6225) by [@deluan](https://github.com/deluan))
- Skip the HTTP response cache for non-GET requests. ([#6531](https://github.com/navidrome/navidrome/pull/6531) by [@kris-anderson](https://github.com/kris-anderson))
- Keep the player IP when the remote address has no port. ([#6464](https://github.com/navidrome/navidrome/pull/6464) by [@Makario1337](https://github.com/Makario1337))
- Show clear errors for invalid library paths. ([#5919](https://github.com/navidrome/navidrome/pull/5919) by [@junkerderprovinz](https://github.com/junkerderprovinz))
- Refuse to restore a backup file that is not a Navidrome database. ([#6296](https://github.com/navidrome/navidrome/pull/6296) by [@DawidKrynski](https://github.com/DawidKrynski))

## Packaging
- Publish Docker images to the new official `navidrome/navidrome` repository on Docker Hub. `deluan/navidrome` and GHCR still get the same images and tags. ([#6327](https://github.com/navidrome/navidrome/pull/6327) by [@deluan](https://github.com/deluan))
- Skip the `/etc/skel` copy when the Linux packages create the `navidrome` user, to prevent SELinux denials. ([#6364](https://github.com/navidrome/navidrome/pull/6364) by [@santhiprakash](https://github.com/santhiprakash))

## Translations
- Update Basque. ([#6133](https://github.com/navidrome/navidrome/pull/6133) by [@xabirequejo](https://github.com/xabirequejo))
- Update French. ([#6350](https://github.com/navidrome/navidrome/pull/6350) by [@Surfoo](https://github.com/Surfoo))
- Update Turkish. ([#6412](https://github.com/navidrome/navidrome/pull/6412) by [@CoffeemanHell](https://github.com/CoffeemanHell))
- Update Traditional Chinese. ([#6430](https://github.com/navidrome/navidrome/pull/6430) by [@IEEE-754](https://github.com/IEEE-754))
- Update Portuguese (Brazil). ([a4034da7a](https://github.com/navidrome/navidrome/commit/a4034da7a) by [@deluan](https://github.com/deluan))

## Experimental Features
- Add the first parts of the new Navidrome API v1: an OpenAPI-first `/api/v1` with authentication through revocable grants. It is off by default, behind `DevAPIv1`, and subject to change, as it is a Work In Progress. See the [API v1 documentation](https://www.navidrome.org/docs/developers/api-v1/). ([#6227](https://github.com/navidrome/navidrome/pull/6227), [#6245](https://github.com/navidrome/navidrome/pull/6245) by [@deluan](https://github.com/deluan))

## New Contributors

- [@timonet7](https://github.com/timonet7) made their first contribution in [#5992](https://github.com/navidrome/navidrome/pull/5992)
- [@quepasaquepasa](https://github.com/quepasaquepasa) made their first contribution in [#5876](https://github.com/navidrome/navidrome/pull/5876)
- [@56steve](https://github.com/56steve) made their first contribution in [#6062](https://github.com/navidrome/navidrome/pull/6062)
- [@daviddavo](https://github.com/daviddavo) made their first contribution in [#6207](https://github.com/navidrome/navidrome/pull/6207)
- [@mvanhorn](https://github.com/mvanhorn) made their first contribution in [#6234](https://github.com/navidrome/navidrome/pull/6234)
- [@DawidKrynski](https://github.com/DawidKrynski) made their first contribution in [#6241](https://github.com/navidrome/navidrome/pull/6241)
- [@Rucolastico](https://github.com/Rucolastico) made their first contribution in [#6280](https://github.com/navidrome/navidrome/pull/6280)
- [@raphmim](https://github.com/raphmim) made their first contribution in [#6300](https://github.com/navidrome/navidrome/pull/6300)
- [@tcarrondo](https://github.com/tcarrondo) made their first contribution in [#6374](https://github.com/navidrome/navidrome/pull/6374)
- [@Surfoo](https://github.com/Surfoo) made their first contribution in [#6350](https://github.com/navidrome/navidrome/pull/6350)
- [@santhiprakash](https://github.com/santhiprakash) made their first contribution in [#6366](https://github.com/navidrome/navidrome/pull/6366)
- [@CoffeemanHell](https://github.com/CoffeemanHell) made their first contribution in [#6412](https://github.com/navidrome/navidrome/pull/6412)
- [@ump45nose](https://github.com/ump45nose) made their first contribution in [#6413](https://github.com/navidrome/navidrome/pull/6413)
- [@kukirin-ui](https://github.com/kukirin-ui) made their first contribution in [#6438](https://github.com/navidrome/navidrome/pull/6438)
- [@kris-anderson](https://github.com/kris-anderson) made their first contribution in [#6459](https://github.com/navidrome/navidrome/pull/6459)
- [@Makario1337](https://github.com/Makario1337) made their first contribution in [#6464](https://github.com/navidrome/navidrome/pull/6464)
- [@SwastikTripathi](https://github.com/SwastikTripathi) made their first contribution in [#6469](https://github.com/navidrome/navidrome/pull/6469)
- [@chrisdebian](https://github.com/chrisdebian) made their first contribution in [#6468](https://github.com/navidrome/navidrome/pull/6468)
- [@mrsobakin](https://github.com/mrsobakin) made their first contribution in [#6514](https://github.com/navidrome/navidrome/pull/6514)
- [@avdept](https://github.com/avdept) made their first contribution in [#6556](https://github.com/navidrome/navidrome/pull/6556)
- Pujitha Paladugu made their first contribution in [c9c70c952](https://github.com/navidrome/navidrome/commit/c9c70c952)
- duongynhi000005-oss made their first contribution in [97df50888](https://github.com/navidrome/navidrome/commit/97df50888)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.64.2...v0.65.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods?run=navidrome) or [Zenith](https://zenith.hosting/host/navidrome?ref=navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.64.2 - 2026-09-24
Source: https://github.com/navidrome/navidrome/releases/tag/v0.64.2

This is a bug fix release. The main fix is for users on slow storage (USB disks, remote drives), who have seen floods of `database is locked` errors, UI freezes and failed full scans since 0.64.0. Scans now cause much less lock contention: the artwork worker pauses while a scan runs, and `ANALYZE` no longer holds the write lock for a long time. It also fixes scans that always failed on 32-bit builds (armv5/6/7, 386) when a file had a broken track or disc number.

## Security
- Sanitize user-controlled names (playlists, albums, artists, track titles) in the `Content-Disposition` header of downloads, so a crafted name cannot change the name of the downloaded file. ([#5895](https://github.com/navidrome/navidrome/pull/5895) by [@zapisanchez](https://github.com/zapisanchez))
- Stop writing the admin password to the log when the initial admin user cannot be created. ([#5897](https://github.com/navidrome/navidrome/pull/5897) by [@zapisanchez](https://github.com/zapisanchez))

## Scanner
- Fix `database is locked` errors, UI freezes and failed scans on slow storage. The artwork worker now pauses during scans, `ANALYZE` runs one index at a time, `@eaDir` thumbnail folders are ignored, and folder saves are retried when the database is busy. ([#6201](https://github.com/navidrome/navidrome/pull/6201) by [@deluan](https://github.com/deluan))
- Fix scans failing with `value out of range` on 32-bit builds when a file has an invalid track number, disc number or BPM. A migration resets existing invalid values. ([#6202](https://github.com/navidrome/navidrome/pull/6202) by [@deluan](https://github.com/deluan))

## Server
- Fix a failed initial admin creation that marked the initial setup as done, leaving the server without an admin user. Also fix invalid JSON in some delete responses and the missing `Content-Type` on shared playlist (M3U) downloads. ([#5897](https://github.com/navidrome/navidrome/pull/5897) by [@zapisanchez](https://github.com/zapisanchez))

## Jellyfin API
- Honor the `IsPublic` flag when creating a playlist. Before, all playlists created through the Jellyfin API were private. ([#6204](https://github.com/navidrome/navidrome/pull/6204) by [@deluan](https://github.com/deluan))

## New Contributors

- [@zapisanchez](https://github.com/zapisanchez) made their first contribution in [#5895](https://github.com/navidrome/navidrome/pull/5895)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.64.1...v0.64.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods?run=navidrome) or [Zenith](https://zenith.hosting/host/navidrome?ref=navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.64.1 - 2026-09-21
Source: https://github.com/navidrome/navidrome/releases/tag/v0.64.1

This is a security release. It fixes five vulnerabilities reported through our GitHub Security Advisory program, covering Subsonic authentication, artwork fetching, playlist cover images, player ownership, and per-user library filtering. Upgrade as soon as you can. Thanks to the researchers credited below for reporting them privately.

The release also improves Jellyfin client support, with both Manet and JellyBox tested and validated against live servers. Manet used to abort its entire library sync on a single missing field and show an empty library. It now syncs end to end. JellyBox got stuck on the login screen. It now signs in and plays, confirmed on Android. Navidrome also reports itself as Jellyfin 12.1.0, accepts Quick Connect sign-in, and can announce itself on your local network so clients find it without you typing an address.

Smart playlists can reference another playlist by path, and the web UI now formats dates using the language you picked in Personal settings.

## Security

- **Unauthenticated password brute-force through the Subsonic API.** Failed Subsonic logins were never throttled, so an attacker could guess passwords at full speed. Navidrome now rate limits failed authentication attempts. High, CVSS 7.4. ([GHSA-p994-r776-mw52](https://github.com/navidrome/navidrome/security/advisories/GHSA-p994-r776-mw52), [#6185](https://github.com/navidrome/navidrome/pull/6185)) Reported by [@osageling](https://github.com/osageling).
- **Authenticated SSRF through M3U external album artwork.** A playlist could point `#EXTALBUMARTURL` at a private or loopback address, turning the server into a probe for internal network services. Navidrome now blocks private and loopback addresses in remote image fetches. Medium, CVSS 6.5. ([GHSA-8hjf-6h34-82hr](https://github.com/navidrome/navidrome/security/advisories/GHSA-8hjf-6h34-82hr), [#6181](https://github.com/navidrome/navidrome/pull/6181)) Reported by [@kaardeco](https://github.com/kaardeco).
- **Cross-library file read through the M3U playlist cover.** `#EXTALBUMARTURL` also accepted a local path, so a playlist could serve any file the server can read as its cover image. Only real image files are accepted as local artwork sources now. Medium, CVSS 6.5. ([GHSA-vwq6-xrw5-phpg](https://github.com/navidrome/navidrome/security/advisories/GHSA-vwq6-xrw5-phpg), [#6180](https://github.com/navidrome/navidrome/pull/6180)) Reported by [@qrn12580](https://github.com/qrn12580).
- **Player takeover by any authenticated user.** Creating a player could overwrite an existing record and reassign its owner, and device registration reused another user's player without an ownership check. Both paths now check the owner. Medium, CVSS 6.4. ([GHSA-37h4-53gj-cw8m](https://github.com/navidrome/navidrome/security/advisories/GHSA-37h4-53gj-cw8m), [#6184](https://github.com/navidrome/navidrome/pull/6184)) Reported by [@RealFakeAccount](https://github.com/RealFakeAccount) and [@qrn12580](https://github.com/qrn12580).
- **Library filter skipped on bookmarks, playlist tracks and now-playing.** These three endpoints ignored the libraries a user is allowed to see, leaking track metadata from other libraries. The filter now applies to all of them. Medium, CVSS 4.3. ([GHSA-pcjv-h48m-833g](https://github.com/navidrome/navidrome/security/advisories/GHSA-pcjv-h48m-833g), [#6179](https://github.com/navidrome/navidrome/pull/6179)) Reported by [@sondt99](https://github.com/sondt99).

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `Jellyfin.AutoDiscovery` | Answers Jellyfin's UDP discovery broadcasts, so clients find the server on the local network. ([#6169](https://github.com/navidrome/navidrome/pull/6169)) | `false` |
| New | `Jellyfin.QuickConnect` | Allows Quick Connect sign-in, where a client shows a code you approve from a session that is already signed in. ([#6174](https://github.com/navidrome/navidrome/pull/6174)) | `true` |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Jellyfin API

- Add Quick Connect sign-in. The client shows a short code, and you approve it from a session that is already signed in, so the client never sees your password. ([#6174](https://github.com/navidrome/navidrome/pull/6174) by [@deluan](https://github.com/deluan))
- Add opt-in LAN auto-discovery, so Jellyfin clients find the server without you typing its address. Docker users need host networking for the UDP broadcast to reach the container. ([#6169](https://github.com/navidrome/navidrome/pull/6169) by [@deluan](https://github.com/deluan))
- Report Jellyfin 12.1.0 and add the 12.x features clients check for, including `fillWidth` and `fillHeight` image sizing. ([#6163](https://github.com/navidrome/navidrome/pull/6163) by [@deluan](https://github.com/deluan))
- Match Jellyfin's item payloads, so clients that decode strictly can finish a sync instead of erroring out. ([#6151](https://github.com/navidrome/navidrome/pull/6151) by [@deluan](https://github.com/deluan))
- Match Jellyfin on login `SessionInfo`, item types and universal streams. ([#6161](https://github.com/navidrome/navidrome/pull/6161) by [@deluan](https://github.com/deluan))

## UI

- Format dates using the language selected in Personal settings, instead of always following the browser locale. ([#6160](https://github.com/navidrome/navidrome/pull/6160) by [@deluan](https://github.com/deluan))

## Smart Playlists

- Reference another playlist by its path in a smart playlist rule, instead of by id. ([#5187](https://github.com/navidrome/navidrome/pull/5187) by [@davidvedvick](https://github.com/davidvedvick))

## Subsonic API

- Log a warning when a `nowPlaying` scrobble sends more than one id, which the API does not allow. ([6b3938b5b](https://github.com/navidrome/navidrome/commit/6b3938b5b) by [@deluan](https://github.com/deluan))

## Server

- Fix the ExtAuth logout redirect on unauthenticated page loads, and stop the warning spam from untrusted sources. ([#6176](https://github.com/navidrome/navidrome/pull/6176) by [@deluan](https://github.com/deluan))
- Return 404 instead of 500 when a native API resource does not exist. ([#6131](https://github.com/navidrome/navidrome/pull/6131) by [@deluan](https://github.com/deluan))

## Artwork

- Report a failure when the Last.fm artist page has no image. Last.fm now answers non-browser clients with a bot challenge page, which Navidrome read as "this artist has no image" and recorded as final, with nothing in the log. It now logs a warning and retries, and the other image agents still get their turn. ([#6198](https://github.com/navidrome/navidrome/pull/6198) by [@deluan](https://github.com/deluan))
- Store artwork files as group-readable (mode `0640`) instead of owner-only, so other services on the same host can read the image cache. ([#6189](https://github.com/navidrome/navidrome/pull/6189) by [@kwo](https://github.com/kwo))

## Scanner

- Update go-taglib to fix "permission denied" errors on shared hosts. ([d00c84716](https://github.com/navidrome/navidrome/commit/d00c84716) by [@deluan](https://github.com/deluan))

## Scrobbling

- Double-encode plus signs in artist and track names sent to Last.fm, so tracks with a `+` in the name scrobble correctly. ([#6158](https://github.com/navidrome/navidrome/pull/6158) by [@deluan](https://github.com/deluan))

## Packaging

- Repair root-owned artwork and plugins folders on upgrade. Installs affected by this could not write their own cache. ([#6143](https://github.com/navidrome/navidrome/pull/6143) by [@deluan](https://github.com/deluan))

## Translations

- Update Finnish and Dutch translations from POEditor. ([#6148](https://github.com/navidrome/navidrome/pull/6148) by [@deluan](https://github.com/deluan))
- Update missing German translations. ([#6146](https://github.com/navidrome/navidrome/pull/6146) by [@strecke](https://github.com/strecke))
- Improve the Swedish translation. ([#6177](https://github.com/navidrome/navidrome/pull/6177) by [@NickWick13](https://github.com/NickWick13))
- Update Chinese Simplified translations. ([#6152](https://github.com/navidrome/navidrome/pull/6152) by [@fxj368](https://github.com/fxj368))
- Update Portuguese (Brazil) translations from POEditor. ([#6197](https://github.com/navidrome/navidrome/pull/6197) by [@deluan](https://github.com/deluan))

## New Contributors

- [@davidvedvick](https://github.com/davidvedvick) made their first contribution in [#5187](https://github.com/navidrome/navidrome/pull/5187)
- [@strecke](https://github.com/strecke) made their first contribution in [#6146](https://github.com/navidrome/navidrome/pull/6146)
- [@NickWick13](https://github.com/NickWick13) made their first contribution in [#6177](https://github.com/navidrome/navidrome/pull/6177)
- [@kwo](https://github.com/kwo) made their first contribution in [#6189](https://github.com/navidrome/navidrome/pull/6189)
- [@aerusso](https://github.com/aerusso) made their first contribution in [#6190](https://github.com/navidrome/navidrome/pull/6190)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.64.0...v0.64.1

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods?run=navidrome) or [Zenith](https://zenith.hosting/host/navidrome?ref=navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.64.0 - 2026-09-12
Source: https://github.com/navidrome/navidrome/releases/tag/v0.64.0

This release brings an **experimental Jellyfin Music API**, so Jellyfin-compatible music clients like Finamp and Jellify can now connect to Navidrome. Artwork got a **new background pipeline** with blurred low-quality placeholders and a diagnostic CLI. Under the hood, all IDs move to a **uniform canonical 128-bit format**, genre and artist filtering is now index-backed, and playlist import on large libraries is dramatically faster. There is also natural sort order, playlist favourites, Refresh Metadata actions, new Catppuccin themes, and many fixes across scanning, transcoding and scrobbling.

## ⚠️ Breaking Changes / Migration Notes

- **All internal IDs are re-encoded** to a single canonical 128-bit base62 format. The migration touches every table, so **back up your database before upgrading**. Clients that cache item IDs (for example, offline downloads) may need to re-sync. ([#5824](https://github.com/navidrome/navidrome/pull/5824))
- **Plugin authors: Extism's built-in HTTP is disabled.** Calls through `pdk.NewHTTPRequest` (Go), `http::request` (Rust) or the equivalent in other PDKs now fail with `HTTP request ... is not allowed`. Plugins must use the host HTTP service instead: `host.HTTPSend` (Go) or `nd_pdk::host::http::send` (Rust). Also, plugin HTTP and WebSocket connections to private or loopback addresses are now blocked for named hosts; to reach a LAN service, list its IP or CIDR in the manifest's `requiredHosts`, or use a bare `"*"`. ([1a8463f7d](https://github.com/navidrome/navidrome/commit/1a8463f7d), [276d767ce](https://github.com/navidrome/navidrome/commit/276d767ce))
- **Shares are always owned by the user who creates them.** Admins can no longer create shares on behalf of another user via `userId`. ([1a8463f7d](https://github.com/navidrome/navidrome/commit/1a8463f7d))
- **Configuration durations are now validated.** Negative values are rejected at startup. ([#6002](https://github.com/navidrome/navidrome/pull/6002))
- Navidrome now **warns about unrecognized options** in the config file, so typos no longer fail silently. ([#5870](https://github.com/navidrome/navidrome/pull/5870))

## Security

This release fixes several reported vulnerabilities. We thank the security researchers who responsibly disclosed them.

- Fix SQL injection via the artist `role` sort and filter parameters in the Native API by validating the role against the known list. ([4168377b6](https://github.com/navidrome/navidrome/commit/4168377b6), [GHSA-hm54-32q6-3rcr](https://github.com/navidrome/navidrome/security/advisories/GHSA-hm54-32q6-3rcr), reported and fixed by [@Sudo-Ivan](https://github.com/Sudo-Ivan))
- Fix share-ownership spoofing (IDOR) that let a client-supplied `userId` on share creation expose other users' private libraries, and fix a plugin HTTP client SSRF guard bypass via DNS names and redirects by disabling Extism's built-in HTTP and checking the resolved IP at dial time. ([1a8463f7d](https://github.com/navidrome/navidrome/commit/1a8463f7d), [GHSA-82gh-4ggp-gfg5](https://github.com/navidrome/navidrome/security/advisories/GHSA-82gh-4ggp-gfg5), reported by [@gigioneggiando](https://github.com/gigioneggiando))
- Fix the same SSRF bypass in the plugin WebSocket host service by adding the private-address guard it was missing. ([276d767ce](https://github.com/navidrome/navidrome/commit/276d767ce), [GHSA-pr2j-mfc8-qjcc](https://github.com/navidrome/navidrome/security/advisories/GHSA-pr2j-mfc8-qjcc), reported by [@qrn12580](https://github.com/qrn12580))
- Fix login rate limit bypass via spoofed `X-Forwarded-For`, `X-Real-IP` and `True-Client-IP` headers by keying the limit on the trust-aware client IP. ([#6124](https://github.com/navidrome/navidrome/pull/6124), [GHSA-f295-6wp9-qqfg](https://github.com/navidrome/navidrome/security/advisories/GHSA-f295-6wp9-qqfg), reported by [@gehan-psbc](https://github.com/gehan-psbc) and [@skarn958](https://github.com/skarn958))
- Fix memory exhaustion via a negative `size` parameter on `getCoverArt` and share images, which bypassed the artwork size clamp, by rejecting negative and oversized dimensions before decoding. ([#5847](https://github.com/navidrome/navidrome/pull/5847), [GHSA-f22h-6qxh-rqq2](https://github.com/navidrome/navidrome/security/advisories/GHSA-f22h-6qxh-rqq2), reported by [@arpitjain099](https://github.com/arpitjain099))
- Enforce track membership on public share streams so a share can only stream the tracks it contains. ([#5769](https://github.com/navidrome/navidrome/pull/5769) by [@deluan](https://github.com/deluan))
- Validate every resource ID in a share, load share metadata as the owner, cap login request bodies, create the log file with mode 0600, and stop logging the Last.fm auth token. ([#6098](https://github.com/navidrome/navidrome/pull/6098) by [@deluan](https://github.com/deluan))
- Confine plugin filesystem mounts to their root and reject plugin IDs that are unusable as directory names. ([#5881](https://github.com/navidrome/navidrome/pull/5881), [#5886](https://github.com/navidrome/navidrome/pull/5886) by [@deluan](https://github.com/deluan))
- Redact sensitive auth headers from request logs. ([82b9a44a1](https://github.com/navidrome/navidrome/commit/82b9a44a1) by [@deluan](https://github.com/deluan))

> **Note:** Several of the advisories linked above are still in **draft** on GitHub at the time of writing. Their links will become publicly accessible once the advisories are published. The fixes themselves are already included in this release.

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `Jellyfin.Enabled` | Enable the experimental Jellyfin Music API. ([#5730](https://github.com/navidrome/navidrome/pull/5730)) | `false` |
| New | `Jellyfin.ServerName` | Server name advertised to Jellyfin clients. ([#5730](https://github.com/navidrome/navidrome/pull/5730)) | `Navidrome <version>` |
| New | `Jellyfin.ExposedPublicUsers` | Comma-separated usernames advertised on the unauthenticated public users endpoint. ([#5730](https://github.com/navidrome/navidrome/pull/5730)) | `""` |
| New | `Jellyfin.MaxConcurrentStreams` | Bounds how many Jellyfin collection responses can stream at once. ([#5783](https://github.com/navidrome/navidrome/pull/5783)) | `max(2, MaxOpenConns/2)` |
| New | `EnableNaturalSorting` | Sort names and titles naturally (e.g. "Track 2" before "Track 10"). ([#6015](https://github.com/navidrome/navidrome/pull/6015)) | `false` |
| New | `MaxImageSize` | Cap on the size of artwork images Navidrome will decode. ([#5931](https://github.com/navidrome/navidrome/pull/5931)) | `20MB` |
| New | `EnableScheduledDBAnalyze` | Periodically run a full `ANALYZE` to keep query planner statistics fresh. ([#5740](https://github.com/navidrome/navidrome/pull/5740)) | `true` |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Jellyfin API (Experimental)

- Add an experimental Jellyfin Music API, enabling Jellyfin-compatible music clients to connect to Navidrome. Enable it with `Jellyfin.Enabled = true`. ([#5730](https://github.com/navidrome/navidrome/pull/5730) by [@deluan](https://github.com/deluan))
- Supports library browsing, search, favorites and ratings, playlists, lyrics, Instant Mix (album, playlist and genre sources), ReplayGain normalization, and filtering by year and record label. ([#5791](https://github.com/navidrome/navidrome/pull/5791), [#5948](https://github.com/navidrome/navidrome/pull/5948), [#5815](https://github.com/navidrome/navidrome/pull/5815), [#5817](https://github.com/navidrome/navidrome/pull/5817) by [@deluan](https://github.com/deluan), [#5809](https://github.com/navidrome/navidrome/pull/5809) by [@kgarner7](https://github.com/kgarner7))
- Jellyfin clients get sonic similarity features (similar tracks, sonic path) when a sonic similarity plugin is installed, backed by the same engine already exposed over the Subsonic API. ([#5782](https://github.com/navidrome/navidrome/pull/5782) by [@deluan](https://github.com/deluan))
- Jellyfin tokens never expire, are scoped to the Jellyfin API, and are revoked when the user changes their password. ([#6013](https://github.com/navidrome/navidrome/pull/6013) by [@deluan](https://github.com/deluan))

## Artwork

- New artwork pipeline: artwork resolves in the background and pages show a blurred Low Quality Image Placeholder until the real image arrives. External providers are rate-limited and guarded by a circuit breaker, and missing artwork is rechecked slowly instead of on every request. ([#5847](https://github.com/navidrome/navidrome/pull/5847) by [@deluan](https://github.com/deluan))
- Make the artwork image size cap configurable. ([#5931](https://github.com/navidrome/navidrome/pull/5931) by [@deluan](https://github.com/deluan))
- Fix artist folder being promoted to album folder. ([#5856](https://github.com/navidrome/navidrome/pull/5856) by [@kgarner7](https://github.com/kgarner7))
- Fix Deezer picking the wrong artist among same-name matches, and treat an exhausted Deezer quota as a throttle instead of a missing artist. ([#5808](https://github.com/navidrome/navidrome/pull/5808), [#6068](https://github.com/navidrome/navidrome/pull/6068) by [@deluan](https://github.com/deluan))

## UI

- Add Refresh Metadata action to album and artist pages and context menus. ([#6036](https://github.com/navidrome/navidrome/pull/6036), [#6078](https://github.com/navidrome/navidrome/pull/6078) by [@deluan](https://github.com/deluan))
- Add playlist favourites: heart button, list filter, and a sidebar favourites-only toggle. ([#5805](https://github.com/navidrome/navidrome/pull/5805) by [@deluan](https://github.com/deluan))
- Add Catppuccin Mocha and Frappé themes, and update Macchiato to match the official palette. ([#5835](https://github.com/navidrome/navidrome/pull/5835) by [@cmyksoda](https://github.com/cmyksoda))
- Add Artists, Songs, Playlists and Radio to the Default View options. ([#5754](https://github.com/navidrome/navidrome/pull/5754), [#5801](https://github.com/navidrome/navidrome/pull/5801) by [@deluan](https://github.com/deluan))
- Add Share and Download actions to the Artist detail page. ([#5944](https://github.com/navidrome/navidrome/pull/5944) by [@deluan](https://github.com/deluan))
- Show translation completion percentage in the language selector. ([#5979](https://github.com/navidrome/navidrome/pull/5979) by [@deluan](https://github.com/deluan))
- Remember the "items per page" selection across sessions. ([#5819](https://github.com/navidrome/navidrome/pull/5819) by [@deluan](https://github.com/deluan))
- Give visual feedback when downloading from a share. ([#5865](https://github.com/navidrome/navidrome/pull/5865) by [@deluan](https://github.com/deluan))
- Fix logins sometimes showing the wrong user. ([#5882](https://github.com/navidrome/navidrome/pull/5882) by [@deluan](https://github.com/deluan), [#5767](https://github.com/navidrome/navidrome/pull/5767) by [@apkatsikas](https://github.com/apkatsikas))
- Fix each page's scroll position not being restored when navigating back. ([#5892](https://github.com/navidrome/navidrome/pull/5892) by [@deluan](https://github.com/deluan))
- Fix playback starting when closing the disc cover lightbox. ([#5901](https://github.com/navidrome/navidrome/pull/5901) by [@deluan](https://github.com/deluan))
- Fix playlist not reloading after rating or loving a track. ([#6009](https://github.com/navidrome/navidrome/pull/6009) by [@polybjorn](https://github.com/polybjorn))
- Fix the album grid resizing in Safari when top menus open. ([#6125](https://github.com/navidrome/navidrome/pull/6125) by [@york9675](https://github.com/york9675))
- Fix the album grid hover overlay corners in the Nautiline theme. ([#6115](https://github.com/navidrome/navidrome/pull/6115) by [@deluan](https://github.com/deluan))
- Fix transcoding Default Bit Rate not accepting 0. ([8d77a49b3](https://github.com/navidrome/navidrome/commit/8d77a49b3) by [@deluan](https://github.com/deluan))
- Fix the Last.fm link not always showing on the artist details page. ([b0e1943d8](https://github.com/navidrome/navidrome/commit/b0e1943d8) by [@deluan](https://github.com/deluan))

## Playlists & Smart Playlists

- Add album-level fields for sorting and filtering in smart playlists. ([#5899](https://github.com/navidrome/navidrome/pull/5899) by [@deluan](https://github.com/deluan))
- Add per-playlist `refreshDelay` for stable daily or weekly smart playlists. ([#5790](https://github.com/navidrome/navidrome/pull/5790) by [@deluan](https://github.com/deluan))
- Store playlist stars and ratings per user. ([#5749](https://github.com/navidrome/navidrome/pull/5749) by [@deluan](https://github.com/deluan))
- Make playlist import much faster on large libraries. ([#6055](https://github.com/navidrome/navidrome/pull/6055) by [@deluan](https://github.com/deluan))
- Fix in-place playlist edits not being detected by the scanner. ([#5914](https://github.com/navidrome/navidrome/pull/5914) by [@junkerderprovinz](https://github.com/junkerderprovinz))
- Fix track edits being allowed on synced playlists via some APIs. ([#5984](https://github.com/navidrome/navidrome/pull/5984) by [@deluan](https://github.com/deluan))
- Fix smart playlist song count being lost on re-import. ([#5908](https://github.com/navidrome/navidrome/pull/5908) by [@deluan](https://github.com/deluan))
- Fix deleting many tracks from a playlist at once failing. ([#5977](https://github.com/navidrome/navidrome/pull/5977) by [@deluan](https://github.com/deluan))
- Fix the `changed` timestamp not being updated when renaming a smart playlist. ([#6082](https://github.com/navidrome/navidrome/pull/6082) by [@deluan](https://github.com/deluan))

## Scanner

- Add optional natural sort order for names and titles. ([#6015](https://github.com/navidrome/navidrome/pull/6015) by [@deluan](https://github.com/deluan))
- Support the `[bg:]` tag and skip unknown tags in LRC lyrics files. ([#5966](https://github.com/navidrome/navidrome/pull/5966) by [@deluan](https://github.com/deluan))
- Fix album tags being sorted alphabetically instead of keeping the order from the files. ([#5872](https://github.com/navidrome/navidrome/pull/5872) by [@deluan](https://github.com/deluan))
- Fix file creation time not being read on Linux. ([#6046](https://github.com/navidrome/navidrome/pull/6046) by [@deluan](https://github.com/deluan))

## Subsonic API

- Implement the OpenSubsonic `topSongsByArtistId` extension. ([#5853](https://github.com/navidrome/navidrome/pull/5853) by [@kgarner7](https://github.com/kgarner7))
- Fix `createShare` ignoring `DefaultDownloadableShare`. ([#6121](https://github.com/navidrome/navidrome/pull/6121) by [@deluan](https://github.com/deluan))
- Fix double brackets when appending subtitle or version to titles. ([#5832](https://github.com/navidrome/navidrome/pull/5832) by [@deluan](https://github.com/deluan))

## Transcoding & Streaming

- Fix sources already in the player's forced format being re-encoded, and make piped FLAC transcodes seekable. ([#6105](https://github.com/navidrome/navidrome/pull/6105) by [@deluan](https://github.com/deluan))
- Fix truncated transcoded streams being delivered as complete. ([#6035](https://github.com/navidrome/navidrome/pull/6035) by [@deluan](https://github.com/deluan))
- Fix AAC streams being reported as `audio/mp4` instead of `audio/aac`. ([#5998](https://github.com/navidrome/navidrome/pull/5998) by [@justadityaraj](https://github.com/justadityaraj))
- Fix bit depth being reported for lossy transcode targets. ([#5768](https://github.com/navidrome/navidrome/pull/5768) by [@deluan](https://github.com/deluan))

## Scrobbling

- Add a per-user scrobble filter. ([#5964](https://github.com/navidrome/navidrome/pull/5964) by [@deluan](https://github.com/deluan))
- Add a scrobble history Native API. ([#5761](https://github.com/navidrome/navidrome/pull/5761) by [@kgarner7](https://github.com/kgarner7))
- Use exponential backoff for scrobble retries during provider outages, and honor a provider's request to back off. ([#5818](https://github.com/navidrome/navidrome/pull/5818), [#6028](https://github.com/navidrome/navidrome/pull/6028) by [@deluan](https://github.com/deluan))
- Fix out-of-order playback reports being rejected. ([#5793](https://github.com/navidrome/navidrome/pull/5793) by [@deluan](https://github.com/deluan))

## Plugins

- Add plugin-specific storage. ([#5839](https://github.com/navidrome/navidrome/pull/5839) by [@kgarner7](https://github.com/kgarner7))
- Add scrobble access to the plugin SDK. ([#5795](https://github.com/navidrome/navidrome/pull/5795) by [@kgarner7](https://github.com/kgarner7))
- Surface the valid agent names in logs and the Plugins UI. ([#5910](https://github.com/navidrome/navidrome/pull/5910) by [@deluan](https://github.com/deluan))
- Fix plugin agents not being loaded in CLI commands. ([#5959](https://github.com/navidrome/navidrome/pull/5959) by [@deluan](https://github.com/deluan))
- Fix public URLs built by plugins pointing at localhost instead of the caller's address. ([#6059](https://github.com/navidrome/navidrome/pull/6059) by [@deluan](https://github.com/deluan))

## CLI

- Add an `artwork` command group (`explain`, `refresh`, `cancel`) for diagnosing and re-driving artwork resolution. ([#5957](https://github.com/navidrome/navidrome/pull/5957) by [@deluan](https://github.com/deluan))
- Add `missing list` and `missing fix` subcommands to deal with files that moved. ([#5928](https://github.com/navidrome/navidrome/pull/5928) by [@zerovox](https://github.com/zerovox))
- Add `doctor` and `search rebuild` commands to detect and recover from search index corruption. ([#6069](https://github.com/navidrome/navidrome/pull/6069) by [@deluan](https://github.com/deluan))
- Fix `restore` wiping the database when the backup file does not exist. ([#6085](https://github.com/navidrome/navidrome/pull/6085) by [@Huang-404-Q](https://github.com/Huang-404-Q))
- Fix selective scan `--target` rejecting absolute paths. ([#5947](https://github.com/navidrome/navidrome/pull/5947) by [@deluan](https://github.com/deluan))
- Fix `pls -p` writing playlist output to stderr instead of stdout. ([#5996](https://github.com/navidrome/navidrome/pull/5996) by [@deluan](https://github.com/deluan))

## Server

- Make genre and artist filtering much faster across all APIs by using indexed join tables. ([#5940](https://github.com/navidrome/navidrome/pull/5940), [#5930](https://github.com/navidrome/navidrome/pull/5930) by [@deluan](https://github.com/deluan))
- Report the app store or hosting platform via `ND_PLATFORM` in insights. ([#5956](https://github.com/navidrome/navidrome/pull/5956) by [@deluan](https://github.com/deluan))
- Send the Navidrome User-Agent in all outgoing requests. ([#6020](https://github.com/navidrome/navidrome/pull/6020) by [@mintsoft](https://github.com/mintsoft))
- Fix `getScanStatus` reporting `count=0` for scans not started through the API, fix the folder watcher hanging when it cannot start, and fix startup failing when `MusicFolder` contains a single quote. ([#6098](https://github.com/navidrome/navidrome/pull/6098) by [@deluan](https://github.com/deluan))

## Database

- Periodically run a full `ANALYZE` to keep query planner statistics trustworthy. ([#5740](https://github.com/navidrome/navidrome/pull/5740) by [@deluan](https://github.com/deluan))

## Packaging & Build

- Upgrade to Go 1.27. ([#5990](https://github.com/navidrome/navidrome/pull/5990) by [@deluan](https://github.com/deluan))
- Upgrade the Docker base image to Alpine 3.22, and add `curl` to the container image. ([#6048](https://github.com/navidrome/navidrome/pull/6048) by [@deluan](https://github.com/deluan), [#6116](https://github.com/navidrome/navidrome/pull/6116) by [@miguelallopes](https://github.com/miguelallopes))
- Bump TagLib to 2.3.2. ([#6088](https://github.com/navidrome/navidrome/pull/6088) by [@deluan](https://github.com/deluan))
- Windows MSI: remember install properties across upgrades. ([#5333](https://github.com/navidrome/navidrome/pull/5333) by [@mintsoft](https://github.com/mintsoft))
- Fix a missing hyphen in the OpenRC script that caused crashes on startup. ([#5906](https://github.com/navidrome/navidrome/pull/5906) by [@alinxviso](https://github.com/alinxviso))
- Fix a typo in the `--prometheus.enabled` description. ([#5878](https://github.com/navidrome/navidrome/pull/5878) by [@0mp](https://github.com/0mp))

## Translations

- Update Chinese (Simplified) translation. ([#5779](https://github.com/navidrome/navidrome/pull/5779), [#5873](https://github.com/navidrome/navidrome/pull/5873) by [@fxj368](https://github.com/fxj368))
- Update Italian translation. ([#5848](https://github.com/navidrome/navidrome/pull/5848) by [@McCio](https://github.com/McCio))
- Update Japanese translation. ([#6080](https://github.com/navidrome/navidrome/pull/6080) by [@karigane-cha](https://github.com/karigane-cha))
- Update German, Greek, Finnish, Galician, Polish, Portuguese (BR), Thai, Ukrainian and Chinese (Traditional) translations from POEditor. ([#5833](https://github.com/navidrome/navidrome/pull/5833), [#6128](https://github.com/navidrome/navidrome/pull/6128) by [@deluan](https://github.com/deluan))

## New Contributors

- [@McCio](https://github.com/McCio) made their first contribution in [#5848](https://github.com/navidrome/navidrome/pull/5848)
- [@0mp](https://github.com/0mp) made their first contribution in [#5878](https://github.com/navidrome/navidrome/pull/5878)
- [@alinxviso](https://github.com/alinxviso) made their first contribution in [#5906](https://github.com/navidrome/navidrome/pull/5906)
- [@IgorPolyakov](https://github.com/IgorPolyakov) made their first contribution in [#5867](https://github.com/navidrome/navidrome/pull/5867)
- [@junkerderprovinz](https://github.com/junkerderprovinz) made their first contribution in [#5916](https://github.com/navidrome/navidrome/pull/5916)
- [@justadityaraj](https://github.com/justadityaraj) made their first contribution in [#5998](https://github.com/navidrome/navidrome/pull/5998)
- [@polybjorn](https://github.com/polybjorn) made their first contribution in [#6009](https://github.com/navidrome/navidrome/pull/6009)
- [@karigane-cha](https://github.com/karigane-cha) made their first contribution in [#6080](https://github.com/navidrome/navidrome/pull/6080)
- [@Shxiao101](https://github.com/Shxiao101) made their first contribution in [#6097](https://github.com/navidrome/navidrome/pull/6097)
- [@cmyksoda](https://github.com/cmyksoda) made their first contribution in [#5835](https://github.com/navidrome/navidrome/pull/5835)
- [@miguelallopes](https://github.com/miguelallopes) made their first contribution in [#6116](https://github.com/navidrome/navidrome/pull/6116)
- [@Huang-404-Q](https://github.com/Huang-404-Q) made their first contribution in [#6085](https://github.com/navidrome/navidrome/pull/6085)
- [@zerovox](https://github.com/zerovox) made their first contribution in [#5928](https://github.com/navidrome/navidrome/pull/5928)
- [@Sudo-Ivan](https://github.com/Sudo-Ivan) made their first contribution in [4168377b6](https://github.com/navidrome/navidrome/commit/4168377b6)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.63.2...v0.64.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods?run=navidrome) or [Zenith](https://zenith.hosting/host/navidrome?ref=navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.63.2 - 2026-07-11
Source: https://github.com/navidrome/navidrome/releases/tag/v0.63.2

## Changelog
### Bug fixes
* 205c85da5523338807808202d8877ccaa6e82776: fix(plugins): surface host service failures when loading plugins (#5756) (@deluan)
* 7fa13761d734159e2f0a502a31affacc88e66d37: fix(scanner): resolve file symlinks with the production local storage FS (#5755) (@deluan)
* e91687e760a8b4e19dc74b6a9b1ff7f3674565ce: fix(smartplaylist): reject NSP mixing top-level 'any' and 'all' (#5759) (@deluan)
### Build process updates
* be10f89c117925fabf10394b8d2962a370108b97: ci: don't skip release jobs after the DB migration check on tag pushes (#5760) (@deluan)
* 4381366e663b4647cfec1eb5597c39c3c42e9d7a: ci: validate DB migration order on pull requests (#5750) (@deluan)
### Other work
* 116a4407184b6f21221a6aa7702fb738a3915773: test(scanner): fix flaky Windows search_normalized rescan test (#5758) (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.63.1...v0.63.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) or [Danian](https://danian.co/navidrome?nd) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.63.1 - 2026-07-09
Source: https://github.com/navidrome/navidrome/releases/tag/v0.63.1

## Changelog
### Bug fixes
* 052f10fd68984a01cc2c87eee9edcc16dbfa6ad5: fix(build): prevent 32-bit startup crash (segfault/SIGILL) in downloads binaries (#5739) (@deluan)
* f48943c05873dad7cab4e159747453a5d7677f74: fix(plugins): discard buffered scrobbles when a plugin is removed (#5737) (@deluan)
* 4652b4660205abf38a484a2dc7856b4f6d5c24aa: fix(plugins): populate username for buffered plugin scrobbles (#5736) (@deluan)
* 42d4363f6135167b7fce5c8fd9070a25fab10172: fix(service): rewrite systemd service template for kardianos/service v1.3.0 (#5743) (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.63.0...v0.63.1

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) or [Danian](https://danian.co/navidrome?nd) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.63.0 - 2026-07-08
Source: https://github.com/navidrome/navidrome/releases/tag/v0.63.0

Navidrome 0.63 brings a long-awaited upgrade to lyrics: full support for synced sidecar lyrics in multiple formats (TTML, ELRC, SRT, YAML and LRC), including word-by-word karaoke timing and multi-voice (agent) layers, exposed to clients through the new OpenSubsonic v2 lyrics extensions. A huge shoutout to [@ranokay](https://github.com/ranokay), who not only contributed the code for these lyrics enhancements, but also helped shape the OpenSubsonic extension specification behind them. Search also gets noticeably smarter: exact matches now rank above prefix matches (searching for "MØ" brings MØ to the top instead of burying it), and artists with short or non-ASCII names that were previously unfindable now show up correctly.

The other big theme of this release is performance for large libraries and offline-first clients. Full-library synchronization via `search3` (the way clients like Symfonium mirror the whole library) is now flat at every offset instead of degrading with depth, roughly 30-50x faster at deep offsets and about 20x faster for a complete sync on a ~1M-track library, and a related pagination-integrity fix eliminates the duplicate and short pages that could corrupt those syncs. Alongside it, `getRandomSongs` is about 13x faster on the same library size, and a batch of database improvements (annotation-index-friendly smart playlist filters, leaner list-count queries, and new composite indexes for album/artist song sorts) makes everyday operations anywhere from ~9x to ~160x faster. Finally, a heads-up on a behavior change: sharing is now enabled by default, and can be turned off with `EnableSharing=false`.

## Security

- Enforce per-library access on playlist import and sharing paths. In multi-library setups, three read paths did not consistently apply per-library restrictions: M3U import path resolution, shared-playlist track loading, and public share-scoped streams. A user with access to only some libraries could resolve or be served tracks from libraries they weren't assigned to. All three now respect the user's (or share owner's) library access. ([#5640](https://github.com/navidrome/navidrome/pull/5640) by [@deluan](https://github.com/deluan))
- Resolve symlinks to their real target when classifying files during scan, preventing symlinked entries from being misclassified. ([ecba19a08](https://github.com/navidrome/navidrome/commit/ecba19a08) by [@deluan](https://github.com/deluan))

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `Scanner.ArtistSplitExceptions` | List of artist names that must never be split by tag separators (e.g. "Tyler, The Creator"). ([#5701](https://github.com/navidrome/navidrome/pull/5701)) | `[]` (empty) |
| New | `Scanner.IgnoreDotFolders` | Whether to skip folders whose name starts with a dot when scanning. Set to `false` to index dot-prefixed folders. ([#5568](https://github.com/navidrome/navidrome/pull/5568)) | `true` |
| Changed | `EnableSharing` | Sharing is now enabled by default. Set to `false` to restore the previous behavior. ([#5714](https://github.com/navidrome/navidrome/pull/5714)) | `true` |
| Changed | `LyricsPriority` | New sidecar lyrics formats added to the default priority list. ([#5076](https://github.com/navidrome/navidrome/pull/5076)) | `.ttml,.yaml,.yml,.elrc,.lrc,.srt,.txt,embedded` |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Lyrics

- Add structured sidecar lyrics support with OpenSubsonic v2 karaoke cues and agent layers: TTML, ELRC, SRT and YAML sidecar files are now parsed with word-by-word timing and multi-voice information. ([#5076](https://github.com/navidrome/navidrome/pull/5076) by [@ranokay](https://github.com/ranokay))
- Allow lyrics plugins to return lyrics in any supported format, not just LRC. ([#5632](https://github.com/navidrome/navidrome/pull/5632) by [@deluan](https://github.com/deluan))
- Keep the player's lyrics in sync on track change and seek, so the previous song's lyrics no longer linger. ([7303c9ca4](https://github.com/navidrome/navidrome/commit/7303c9ca4) by [@deluan](https://github.com/deluan))

## Search

- Rank exact matches above prefix matches in search results. ([#5704](https://github.com/navidrome/navidrome/pull/5704) by [@deluan](https://github.com/deluan))
- Fix artists with short or non-ASCII names being unfindable after the FTS5 search migration. ([#5703](https://github.com/navidrome/navidrome/pull/5703) by [@deluan](https://github.com/deluan))

## UI

- Add Rosé Pine themes. ([#5664](https://github.com/navidrome/navidrome/pull/5664) by [@draconivis](https://github.com/draconivis))
- Fix transient jump to a wrong song when switching tracks in the web player. ([#5676](https://github.com/navidrome/navidrome/pull/5676) by [@deluan](https://github.com/deluan))
- Fix profile self-edits not reporting success or failure. ([#5699](https://github.com/navidrome/navidrome/pull/5699) by [@deluan](https://github.com/deluan))
- Fix Nautiline theme font and width on mobile devices. ([#5590](https://github.com/navidrome/navidrome/pull/5590) by [@devBoi76](https://github.com/devBoi76))
- Fix `DefaultLanguage` not being applied on app startup. ([#4000](https://github.com/navidrome/navidrome/pull/4000) by [@deluan](https://github.com/deluan))

## Scanner

- Add `Scanner.ArtistSplitExceptions` to protect artist names from being split by tag separators. ([#5701](https://github.com/navidrome/navidrome/pull/5701) by [@deluan](https://github.com/deluan))
- Add `Scanner.IgnoreDotFolders` to allow indexing dot-prefixed folders. ([#5568](https://github.com/navidrome/navidrome/pull/5568) by [@deluan](https://github.com/deluan))
- Fix playlists not being imported when the first scan runs before any admin user exists. ([#5609](https://github.com/navidrome/navidrome/pull/5609) by [@deluan](https://github.com/deluan))

## Subsonic API

- Add OpenSubsonic work and movement attributes, improving classical music metadata for compatible clients. ([#5659](https://github.com/navidrome/navidrome/pull/5659) by [@deluan](https://github.com/deluan))
- Speed up `getRandomSongs` on large libraries with two-phase random selection, about 13x faster on a 1M-track library. ([#5618](https://github.com/navidrome/navidrome/pull/5618) by [@deluan](https://github.com/deluan))
- Speed up artist `search3` pagination at deep offsets, roughly 5-8x faster on a 300K-artist library. ([#5620](https://github.com/navidrome/navidrome/pull/5620) by [@deluan](https://github.com/deluan))
- Speed up `search3` empty-query (browse-all) pagination: response times are now flat at any offset, 30-50x faster at deep offsets, making a full ~1M-track library sync about 20x faster overall. ([#5601](https://github.com/navidrome/navidrome/pull/5601) by [@deluan](https://github.com/deluan))
- Make "recently added" album order reproducible and consistent with the `RecentlyAddedByModTime` setting. ([#5678](https://github.com/navidrome/navidrome/pull/5678) by [@deluan](https://github.com/deluan))

## Smart Playlists

- Extend `isMissing`/`isPresent` operators to BPM, bit depth and many text fields. ([#5603](https://github.com/navidrome/navidrome/pull/5603) by [@deluan](https://github.com/deluan))
- Speed up smart playlists that filter on play count, rating or loved status, up to ~14x faster end-to-end (the underlying query alone is over 300x faster). ([#5662](https://github.com/navidrome/navidrome/pull/5662) by [@deluan](https://github.com/deluan))
- Speed up smart playlists with many negated artist/tag rules, ~160x faster on a real-world case with 120 rules on a 323K-track library. ([#5607](https://github.com/navidrome/navidrome/pull/5607) by [@deluan](https://github.com/deluan))
- Fix `isMissing`/`isPresent` operators on ReplayGain fields. ([#5585](https://github.com/navidrome/navidrome/pull/5585) by [@deluan](https://github.com/deluan))

## Recommendations

- Match similar and top songs across all artists credited on a track, improving results for collaborations. ([#5668](https://github.com/navidrome/navidrome/pull/5668) by [@deluan](https://github.com/deluan))
- Match ListenBrainz top songs for collaborations using all credited artist MBIDs. ([#5670](https://github.com/navidrome/navidrome/pull/5670) by [@deluan](https://github.com/deluan))
- Speed up top/similar song matching with batched lookups, up to ~14x faster on large batches. ([#5635](https://github.com/navidrome/navidrome/pull/5635) by [@deluan](https://github.com/deluan))
- Fix song matching to use artist credits, so artist-MBID specificity works and collaborators match correctly. ([#5637](https://github.com/navidrome/navidrome/pull/5637) by [@deluan](https://github.com/deluan))

## Plugins

- Add a `navidrome plugin` CLI for managing and inspecting plugins. ([#5682](https://github.com/navidrome/navidrome/pull/5682) by [@deluan](https://github.com/deluan))
- Expose the song Matcher as a host service for plugins. ([#5643](https://github.com/navidrome/navidrome/pull/5643) by [@deluan](https://github.com/deluan))
- Share plugin DTOs via a common types package, simplifying plugin development. ([#5655](https://github.com/navidrome/navidrome/pull/5655) by [@deluan](https://github.com/deluan))

## Artwork

- Speed up image resizing and WebP encoding/decoding, up to ~30% faster with far fewer allocations. ([#5652](https://github.com/navidrome/navidrome/pull/5652) by [@deluan](https://github.com/deluan))
- Fix artist folder images being incorrectly served as album art. ([#5596](https://github.com/navidrome/navidrome/pull/5596) by [@deluan](https://github.com/deluan))
- Fix WebP crash on 32-bit ARM; WebP encoding is now disabled by default in Docker images. ([#5606](https://github.com/navidrome/navidrome/pull/5606) by [@deluan](https://github.com/deluan))

## Transcoding

- Preserve source metadata when transcoding downloads. ([#5628](https://github.com/navidrome/navidrome/pull/5628) by [@deluan](https://github.com/deluan))
- Enforce server-side player `MaxBitRate` on all stream paths. ([#5611](https://github.com/navidrome/navidrome/pull/5611) by [@deluan](https://github.com/deluan))
- Honor the player's forced transcoding format in the web UI playback flow. ([#5613](https://github.com/navidrome/navidrome/pull/5613) by [@deluan](https://github.com/deluan))
- Fix partially-written transcodes being served from the cache after a server crash. ([#5657](https://github.com/navidrome/navidrome/pull/5657) by [@deluan](https://github.com/deluan))

## Server

- Enable sharing by default. ([#5714](https://github.com/navidrome/navidrome/pull/5714) by [@deluan](https://github.com/deluan))
- Fix direct `log.Log` calls not honoring `DevLogLevels`. ([#5700](https://github.com/navidrome/navidrome/pull/5700) by [@kgarner7](https://github.com/kgarner7))

## Database

- Speed up song sorting by album and artist with new sort-order indexes, ~19x faster on large libraries on a cold cache. ([#5706](https://github.com/navidrome/navidrome/pull/5706) by [@deluan](https://github.com/deluan))
- Skip library filtering when a non-admin user has access to all libraries, making song counts ~19x faster on a 920K-track database. ([#5696](https://github.com/navidrome/navidrome/pull/5696) by [@deluan](https://github.com/deluan))
- Skip unnecessary annotation joins when counting items, up to ~9x faster list counts, with even larger gains on a cold cache. ([#5694](https://github.com/navidrome/navidrome/pull/5694) by [@deluan](https://github.com/deluan))
- Make `PRAGMA optimize` errors non-fatal at startup. ([bd3192be0](https://github.com/navidrome/navidrome/commit/bd3192be0) by [@deluan](https://github.com/deluan))

## Translations

- Update Turkish translations. ([#5685](https://github.com/navidrome/navidrome/pull/5685) by [@deluan](https://github.com/deluan))

## New Contributors

- [@ranokay](https://github.com/ranokay) made their first contribution in [#5076](https://github.com/navidrome/navidrome/pull/5076)
- [@devBoi76](https://github.com/devBoi76) made their first contribution in [#5590](https://github.com/navidrome/navidrome/pull/5590)
- [@draconivis](https://github.com/draconivis) made their first contribution in [#5664](https://github.com/navidrome/navidrome/pull/5664)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.62.0...v0.63.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) or [Danian](https://danian.co/navidrome?nd) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.62.0 - 2026-06-08
Source: https://github.com/navidrome/navidrome/releases/tag/v0.62.0

This release introduces support for the OpenSubsonic **`sonicSimilarity`** extension, enabling audio-based similarity through the plugin system: when a plugin provides the capability, the new `getSonicSimilarTracks` and `findSonicPath` endpoints unlock smarter, sound-based recommendations and playlists. One plugin that implements it is [AudioMuse-AI](https://github.com/NeptuneHub/AudioMuse-AI-NV-plugin). It also brings a major overhaul to playback reporting and the **Now Playing** experience — the UI now uses the new OpenSubsonic `playbackReport` extension, replacing the old scrobble flow with a redesigned panel and configurable reporting interval. On the security front, it hardens the server with stronger ownership and authorization checks across shares, players, and transcoding endpoints, caps concurrent transcodes to prevent ffmpeg-based denial of service, and adds an option to refuse to run as root. Smart playlists gain ReplayGain fields and new `isMissing`/`isPresent` operators, and there are five new UI themes to choose from.

## Security

This release fixes several reported vulnerabilities. We thank the security researchers who responsibly disclosed them.

- Fix cross-account disclosure of other users' shares (incl. share tokens) by enforcing per-user ownership on share reads. ([1e7996f5d](https://github.com/navidrome/navidrome/commit/1e7996f5d), [GHSA-3g4p-jhv2-xrxf](https://github.com/navidrome/navidrome/security/advisories/GHSA-3g4p-jhv2-xrxf), reported by [@Wernerina](https://github.com/Wernerina))
- Fix cross-tenant player takeover and share-update IDOR by enforcing ownership atomically on player and share updates. ([#5563](https://github.com/navidrome/navidrome/pull/5563), [GHSA-x65f-m8x9-pjxm](https://github.com/navidrome/navidrome/security/advisories/GHSA-x65f-m8x9-pjxm) reported by [@tonghuaroot](https://github.com/tonghuaroot); [GHSA-58gr-c777-g23p](https://github.com/navidrome/navidrome/security/advisories/GHSA-58gr-c777-g23p) reported by [@lighthousekeeper1212](https://github.com/lighthousekeeper1212); [GHSA-wx2c-q8g7-4q5p](https://github.com/navidrome/navidrome/security/advisories/GHSA-wx2c-q8g7-4q5p) reported by [@CE2Sec](https://github.com/CE2Sec))
- Fix unauthenticated Last.fm scrobble session hijack (IDOR) by requiring a signed state token on the link callback. ([#5521](https://github.com/navidrome/navidrome/pull/5521), [GHSA-8jrh-w926-8rvw](https://github.com/navidrome/navidrome/security/advisories/GHSA-8jrh-w926-8rvw), reported by [@geo-chen](https://github.com/geo-chen))
- Fix JWT expiration bypass on public share stream endpoints by validating token expiration and share existence. ([#5426](https://github.com/navidrome/navidrome/pull/5426), [GHSA-3rfj-qx9q-jghx](https://github.com/navidrome/navidrome/security/advisories/GHSA-3rfj-qx9q-jghx), reported by [@wooseokdotkim](https://github.com/wooseokdotkim))
- Fix disclosure of admin-only transcoding configuration to non-admin users by restricting transcoding config reads to admins. ([#5564](https://github.com/navidrome/navidrome/pull/5564), [GHSA-4p3r-6362-833w](https://github.com/navidrome/navidrome/security/advisories/GHSA-4p3r-6362-833w), reported by [@DavidCarliez](https://github.com/DavidCarliez))
- Fix missing admin authorization on internet radio station management endpoints by requiring admin access for Subsonic management endpoints. ([#5510](https://github.com/navidrome/navidrome/pull/5510), [GHSA-jw24-qqrj-633c](https://github.com/navidrome/navidrome/security/advisories/GHSA-jw24-qqrj-633c), reported by [@osageling](https://github.com/osageling))
- Cap concurrent transcodes to prevent an ffmpeg-based denial of service, with new per-server and per-user limits. ([#5522](https://github.com/navidrome/navidrome/pull/5522) by [@deluan](https://github.com/deluan))
- Add `EnforceNonRootUser` option to exit early if Navidrome is started as root. ([#5373](https://github.com/navidrome/navidrome/pull/5373) by [@kopf](https://github.com/kopf))
- Split HTML sanitization from plaintext handling. ([7e083e079](https://github.com/navidrome/navidrome/commit/7e083e079) by [@deluan](https://github.com/deluan))

> **Note:** Several of the advisories linked above are still in **draft/triage** on GitHub at the time of writing. Their links will become publicly accessible once the advisories are published. The fixes themselves are already included in this release.

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `EnforceNonRootUser` | Exit early on startup if Navidrome is running as root (ignored on Windows). ([#5373](https://github.com/navidrome/navidrome/pull/5373)) | `false` |
| New | `Transcoding.MaxConcurrent` | Maximum number of concurrent transcodes server-wide (0 = unlimited). ([#5522](https://github.com/navidrome/navidrome/pull/5522)) | `0` |
| New | `Transcoding.MaxConcurrentPerUser` | Maximum number of concurrent transcodes per user (0 = unlimited). ([#5522](https://github.com/navidrome/navidrome/pull/5522)) | `0` |
| New | `Matcher.PreferStarred` | Bias the fuzzy matcher toward starred/high-rated tracks. ([#5387](https://github.com/navidrome/navidrome/pull/5387)) | `true` |
| New | `UIPlaybackReportInterval` | How often the UI reports playback progress. ([#5448](https://github.com/navidrome/navidrome/pull/5448)) | `1m` |
| Deprecated | `EnableTranscodingCancellation` → `Transcoding.EnableCancellation` | Renamed and moved under the new `Transcoding` section. ([#5523](https://github.com/navidrome/navidrome/pull/5523)) | `false` |
| Deprecated | `SimilarSongsMatchThreshold` → `Matcher.FuzzyThreshold` | Renamed and moved under the new `Matcher` section. ([#5387](https://github.com/navidrome/navidrome/pull/5387)) | `85` |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## UI

- Replace UI scrobble with `reportPlayback` and redesign the Now Playing panel. ([#5448](https://github.com/navidrome/navidrome/pull/5448) by [@deluan](https://github.com/deluan))
- Add Tokyo Night theme. ([#5497](https://github.com/navidrome/navidrome/pull/5497) by [@Metalhearf](https://github.com/Metalhearf))
- Add Catppuccin Latte theme. ([#5250](https://github.com/navidrome/navidrome/pull/5250) by [@lov3b](https://github.com/lov3b))
- Add Moonbase themes (Alpha light + Bravo dark). ([#5243](https://github.com/navidrome/navidrome/pull/5243) by [@craiglush](https://github.com/craiglush))
- Add a "Not Starred" filter option. ([#5362](https://github.com/navidrome/navidrome/pull/5362) by [@danielbanariba](https://github.com/danielbanariba))
- Add a Rescan button to the plugin list empty state. ([#5471](https://github.com/navidrome/navidrome/pull/5471) by [@deluan](https://github.com/deluan))
- Suppress capitalization and autocorrection for login on mobile keyboards. ([#3783](https://github.com/navidrome/navidrome/pull/3783) by [@bdefore](https://github.com/bdefore))
- Show album tile actions on keyboard focus. ([#5434](https://github.com/navidrome/navidrome/pull/5434) by [@danielbanariba](https://github.com/danielbanariba))
- Start a new album from track 1 after closing the player. ([#5441](https://github.com/navidrome/navidrome/pull/5441) by [@deluan](https://github.com/deluan))
- Prevent autoplay when clearing the play queue. ([#5430](https://github.com/navidrome/navidrome/pull/5430) by [@deluan](https://github.com/deluan))
- Fix Gruvbox Dark colors. ([#5553](https://github.com/navidrome/navidrome/pull/5553) by [@Tal0na](https://github.com/Tal0na))
- Update the AMusic theme to use the correct text color for primary confirmation buttons. ([#5509](https://github.com/navidrome/navidrome/pull/5509) by [@VirtualWolf](https://github.com/VirtualWolf))

## Smart Playlists

- Add ReplayGain fields to the criteria system. ([d9dac4445](https://github.com/navidrome/navidrome/commit/d9dac4445) by [@deluan](https://github.com/deluan))
- Add `isMissing` and `isPresent` operators. ([#5436](https://github.com/navidrome/navidrome/pull/5436) by [@deluan](https://github.com/deluan))
- Relax playlist visibility in `inPlaylist`/`notInPlaylist` rules. ([#5411](https://github.com/navidrome/navidrome/pull/5411) by [@deluan](https://github.com/deluan))
- Optimize smart playlist performance for role and tag criteria. ([#5515](https://github.com/navidrome/navidrome/pull/5515) by [@deluan](https://github.com/deluan))
- Coerce string booleans in smart playlist rules. ([#5450](https://github.com/navidrome/navidrome/pull/5450) by [@deluan](https://github.com/deluan))

## Subsonic API

- Implement the `playbackReport` OpenSubsonic extension. ([#5442](https://github.com/navidrome/navidrome/pull/5442) by [@deluan](https://github.com/deluan))
- Add the `sonicSimilarity` extension as a plugin capability. ([#5419](https://github.com/navidrome/navidrome/pull/5419) by [@deluan](https://github.com/deluan))
- Add a `groupings` field to the OpenSubsonic Child response. ([f12e75aa1](https://github.com/navidrome/navidrome/commit/f12e75aa1) by [@deluan](https://github.com/deluan))
- Use SQLite `RANDOM()` sorting in `getRandomSongs` for faster results. ([cf1f190bb](https://github.com/navidrome/navidrome/commit/cf1f190bb) by [@deluan](https://github.com/deluan))
- Mark `AlbumID3` `songCount` and `created` as required. ([8897ec918](https://github.com/navidrome/navidrome/commit/8897ec918) by [@deluan](https://github.com/deluan))
- Normalize non-NFKD Unicode letters (ø, æ, œ, ß) in search. ([#5413](https://github.com/navidrome/navidrome/pull/5413) by [@deluan](https://github.com/deluan))

## Transcoding

- Place `-ss` before `-i` for fast input seeking. ([#5492](https://github.com/navidrome/navidrome/pull/5492) by [@deluan](https://github.com/deluan))
- Don't apply server-side override on `getTranscodeDecision`. ([#5473](https://github.com/navidrome/navidrome/pull/5473) by [@deluan](https://github.com/deluan))
- Log a warning for invalid or stale transcode tokens. ([9a2eb483e](https://github.com/navidrome/navidrome/commit/9a2eb483e) by [@deluan](https://github.com/deluan))

## Scanner

- Respect tag-split config when multiple frames map to the same tag. ([#5193](https://github.com/navidrome/navidrome/pull/5193) by [@trek-e](https://github.com/trek-e))
- Fix error when importing playlists without an admin user. ([5b85b2839](https://github.com/navidrome/navidrome/commit/5b85b2839) by [@deluan](https://github.com/deluan))

## Artwork

- Fix stale cache and top-level album artwork for multi-disc albums. ([#5457](https://github.com/navidrome/navidrome/pull/5457) by [@deluan](https://github.com/deluan))
- Prefer album-root images over disc-subfolder images for multi-disc albums. ([#5451](https://github.com/navidrome/navidrome/pull/5451) by [@deluan](https://github.com/deluan))
- Return the correct timestamp when disc or album cover art changes. ([#5378](https://github.com/navidrome/navidrome/pull/5378) by [@bobo-xxx](https://github.com/bobo-xxx))

## Server

- Prevent artwork throttle token starvation on slow clients. ([#5472](https://github.com/navidrome/navidrome/pull/5472) by [@deluan](https://github.com/deluan))
- Proxy NowPlaying even when `ignoreScrobble` is set. ([#5559](https://github.com/navidrome/navidrome/pull/5559) by [@deluan](https://github.com/deluan))
- Make the `/api/song` path filter work and use `startsWith`. ([#5566](https://github.com/navidrome/navidrome/pull/5566) by [@deluan](https://github.com/deluan))
- Preserve unchanged fields on partial REST playlist updates. ([#5542](https://github.com/navidrome/navidrome/pull/5542) by [@deluan](https://github.com/deluan))
- Allow toggling playlist auto-import and avoid unnecessary artwork reloads. ([#5421](https://github.com/navidrome/navidrome/pull/5421) by [@deluan](https://github.com/deluan))

## Matcher

- Add `Matcher.PreferStarred` option to bias the fuzzy matcher toward starred/high-rated tracks. ([#5387](https://github.com/navidrome/navidrome/pull/5387) by [@deluan](https://github.com/deluan))

## Plugins

- Add `PlaybackReport` to the scrobbler capability. ([#5452](https://github.com/navidrome/navidrome/pull/5452) by [@deluan](https://github.com/deluan))
- Add `LibraryID` to `TrackInfo`. ([fd930eefd](https://github.com/navidrome/navidrome/commit/fd930eefd) by [@deluan](https://github.com/deluan))

## CLI

- Add `pls export`/`import` subcommands for bulk playlist management. ([#5412](https://github.com/navidrome/navidrome/pull/5412) by [@deluan](https://github.com/deluan))
- Restore int cast for `syscall.Stdin` on Windows. ([e75ab3b03](https://github.com/navidrome/navidrome/commit/e75ab3b03) by [@deluan](https://github.com/deluan))

## Build & Dependencies

- Improve Windows support: the Go test suite now runs on Windows CI, with previously-skipped Subsonic, artwork, watcher, and scheduler tests enabled and fixed. ([#5380](https://github.com/navidrome/navidrome/pull/5380), [#5427](https://github.com/navidrome/navidrome/pull/5427), [#5416](https://github.com/navidrome/navidrome/pull/5416) by [@deluan](https://github.com/deluan))
- Upgrade Go to 1.26. ([#5361](https://github.com/navidrome/navidrome/pull/5361) by [@deluan](https://github.com/deluan))
- Enable native libwebp encoding in the Docker image. ([#5350](https://github.com/navidrome/navidrome/pull/5350) by [@deluan](https://github.com/deluan))
- Update TagLib to 2.3. ([e55a35544](https://github.com/navidrome/navidrome/commit/e55a35544) by [@deluan](https://github.com/deluan))

## Translations

- Add Estonian translation. ([725f6ab34](https://github.com/navidrome/navidrome/commit/725f6ab34) by [@deluan](https://github.com/deluan))
- Update Indonesian translations from POEditor. ([#5575](https://github.com/navidrome/navidrome/pull/5575) by [@deluan](https://github.com/deluan))
- Update Spanish translations and add missing gain keys. ([#5433](https://github.com/navidrome/navidrome/pull/5433) by [@danielbanariba](https://github.com/danielbanariba))
- Update Basque localisation. ([#5364](https://github.com/navidrome/navidrome/pull/5364) by [@xabirequejo](https://github.com/xabirequejo))
- Update German, Finnish, Galician, Dutch, Slovak, Thai, and Chinese (traditional) translations from POEditor. ([#5351](https://github.com/navidrome/navidrome/pull/5351) by [@deluan](https://github.com/deluan))
- Update Serbian translation. ([#5444](https://github.com/navidrome/navidrome/pull/5444) by [@nenadjokic](https://github.com/nenadjokic))
- Update Traditional Chinese translation. ([#5470](https://github.com/navidrome/navidrome/pull/5470) by [@IEEE-754](https://github.com/IEEE-754))
- Complete Italian translation. ([#5407](https://github.com/navidrome/navidrome/pull/5407) by [@DanieleMassa](https://github.com/DanieleMassa))

## New Contributors

- [@bdefore](https://github.com/bdefore) made their first contribution in [#3783](https://github.com/navidrome/navidrome/pull/3783)
- [@craiglush](https://github.com/craiglush) made their first contribution in [#5243](https://github.com/navidrome/navidrome/pull/5243)
- [@lov3b](https://github.com/lov3b) made their first contribution in [#5250](https://github.com/navidrome/navidrome/pull/5250)
- [@danielbanariba](https://github.com/danielbanariba) made their first contribution in [#5362](https://github.com/navidrome/navidrome/pull/5362)
- [@kopf](https://github.com/kopf) made their first contribution in [#5373](https://github.com/navidrome/navidrome/pull/5373)
- [@bobo-xxx](https://github.com/bobo-xxx) made their first contribution in [#5378](https://github.com/navidrome/navidrome/pull/5378)
- [@DanieleMassa](https://github.com/DanieleMassa) made their first contribution in [#5407](https://github.com/navidrome/navidrome/pull/5407)
- [@nenadjokic](https://github.com/nenadjokic) made their first contribution in [#5444](https://github.com/navidrome/navidrome/pull/5444)
- [@IEEE-754](https://github.com/IEEE-754) made their first contribution in [#5470](https://github.com/navidrome/navidrome/pull/5470)
- [@Metalhearf](https://github.com/Metalhearf) made their first contribution in [#5497](https://github.com/navidrome/navidrome/pull/5497)
- [@VirtualWolf](https://github.com/VirtualWolf) made their first contribution in [#5509](https://github.com/navidrome/navidrome/pull/5509)
- [@Tal0na](https://github.com/Tal0na) made their first contribution in [#5553](https://github.com/navidrome/navidrome/pull/5553)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.61.2...v0.62.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) or [Danian](https://danian.co/navidrome?nd) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.61.2 - 2026-04-12
Source: https://github.com/navidrome/navidrome/releases/tag/v0.61.2

Another round of bugfixes. Transcoding now properly clamps target channels to codec limits, WAV files play directly in browsers without unnecessary transcoding, and the scanner picks up `ORIGYEAR` tags for VorbisComment and MP4 formats. Cover art handling got a few fixes too, including configurable max upload size. Plugin developers now get the file path in TrackInfo for Scrobbler and Lyrics plugins.

## Configuration Changes

| Status | Option | Description | Default |
|--------|--------|-------------|---------|
| New | `MaxImageUploadSize` | Maximum allowed size for uploaded cover art images. Accepts human-readable values like '10MB', '1GB'. ([#5335](https://github.com/navidrome/navidrome/pull/5335)) | `10MB` |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## UI
- Prevent theme CSS filters from affecting disc cover art. ([c91721363](https://github.com/navidrome/navidrome/commit/c91721363) by [@deluan](https://github.com/deluan))
- Refine image filters for playing and paused states in SquiddiesGlass theme. ([4570dec67](https://github.com/navidrome/navidrome/commit/4570dec67) by [@deluan](https://github.com/deluan))
- Update Chinese (Simplified) translation. ([#5323](https://github.com/navidrome/navidrome/pull/5323) by [@fxj368](https://github.com/fxj368))
- Update Russian translations. ([#5329](https://github.com/navidrome/navidrome/pull/5329) by [@amakeenk](https://github.com/amakeenk))

## Scanner
- Map ORIGYEAR tag for VorbisComment and MP4 formats, bringing them in line with ID3. ([#5303](https://github.com/navidrome/navidrome/pull/5303) by [@obskyr](https://github.com/obskyr))
- Fix issue with empty ID3v2 frames in go-taglib. ([1de4e43d2](https://github.com/navidrome/navidrome/commit/1de4e43d2) by [@deluan](https://github.com/deluan))

## Subsonic API
- Always emit required `created` field on AlbumID3 responses. ([#5340](https://github.com/navidrome/navidrome/pull/5340) by [@deluan](https://github.com/deluan))

## Artwork
- Make max image upload size configurable. ([#5335](https://github.com/navidrome/navidrome/pull/5335) by [@m8tec](https://github.com/m8tec))
- Allow shared disc art from unnumbered filenames in single-folder albums. ([#5344](https://github.com/navidrome/navidrome/pull/5344) by [@deluan](https://github.com/deluan))

## Transcoding
- Clamp target channels to codec limit, fixing issues with codecs that don't support high channel counts. ([#5345](https://github.com/navidrome/navidrome/pull/5345) by [@deluan](https://github.com/deluan))
- Play WAV files directly in browsers instead of transcoding. ([#5309](https://github.com/navidrome/navidrome/pull/5309) by [@deluan](https://github.com/deluan))
- Include ffprobe in MSI installer and fall back gracefully when absent. ([#5326](https://github.com/navidrome/navidrome/pull/5326) by [@deluan](https://github.com/deluan))

## Plugins
- Add file path to Scrobbler and Lyrics plugin TrackInfo. ([#5339](https://github.com/navidrome/navidrome/pull/5339) by [@J0R6IT0](https://github.com/J0R6IT0))
- Fix race condition between KVStore cleanup goroutine and Close. ([478845bc5](https://github.com/navidrome/navidrome/commit/478845bc5) by [@deluan](https://github.com/deluan))

## Server
- Honor path component of ShareURL config. ([d7baf6ee7](https://github.com/navidrome/navidrome/commit/d7baf6ee7) by [@deluan](https://github.com/deluan))
- Surface real SQLite error when backup step fails. ([1f3a7efa7](https://github.com/navidrome/navidrome/commit/1f3a7efa7) by [@deluan](https://github.com/deluan))
- Improve error handling in configuration validation. ([1988a4162](https://github.com/navidrome/navidrome/commit/1988a4162) by [@deluan](https://github.com/deluan))
- Reduce hot-path heap escapes from value-param pointer aliasing. ([#5342](https://github.com/navidrome/navidrome/pull/5342) by [@deluan](https://github.com/deluan))

## Database
- Resolve schema inconsistencies in library_artist and scrobble_buffer tables. ([#5047](https://github.com/navidrome/navidrome/pull/5047) by [@bvdwalt](https://github.com/bvdwalt))

## New Contributors

- [@m8tec](https://github.com/m8tec) made their first contribution in [#5335](https://github.com/navidrome/navidrome/pull/5335)
- [@J0R6IT0](https://github.com/J0R6IT0) made their first contribution in [#5339](https://github.com/navidrome/navidrome/pull/5339)
- [@obskyr](https://github.com/obskyr) made their first contribution in [#5303](https://github.com/navidrome/navidrome/pull/5303)
- [@bvdwalt](https://github.com/bvdwalt) made their first contribution in [#5047](https://github.com/navidrome/navidrome/pull/5047)
- [@amakeenk](https://github.com/amakeenk) made their first contribution in [#5329](https://github.com/navidrome/navidrome/pull/5329)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.61.1...v0.61.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.61.1 - 2026-04-05
Source: https://github.com/navidrome/navidrome/releases/tag/v0.61.1

This patch release addresses a WebP performance regression on low-power hardware introduced in v0.61.0, adds a new `EnableWebPEncoding` config option and a configurable UI cover art size, and includes several Subsonic API and translation fixes.

## Configuration Changes

| Status | Option | Description                                                                                                                                                                                                                                                                                                                                                                                         | Default |
|--------|--------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| New | `EnableWebPEncoding` | Opt-in to WebP encoding for resized artwork. When `false` (default), Navidrome uses JPEG/PNG (preserving the original source format), avoiding the WebP WASM encoder overhead that caused slow image processing on low-power hardware in v0.61.0. Set to `true` to re-enable WebP output. Replaces the internal `DevJpegCoverArt` flag. ([#5286](https://github.com/navidrome/navidrome/pull/5286)) | `false` |
| New | `UICoverArtSize` | Size (in pixels, 200–1200) of cover art requested by the web UI. It was increased from 300px to 600px in 0.61.0; now configurable and defaulting to 300px to reduce image encoding load on low-power hardware. Users on capable hardware can raise it for sharper thumbnails. ([#5286](https://github.com/navidrome/navidrome/pull/5286))                                                           | `300` |
| Changed | `DevArtworkMaxRequests` | Default lowered from `max(4, NumCPU)` to `max(2, NumCPU/2)` to reduce load on low-power hardware. ([#5286](https://github.com/navidrome/navidrome/pull/5286)). (Note: this is an internal configuration and can be removed in future releases)                                                                                                                                                      | `max(2, NumCPU/2)` |
| Removed | `DevJpegCoverArt` | Replaced by the user-facing `EnableWebPEncoding` option. ([#5286](https://github.com/navidrome/navidrome/pull/5286))                                                                                                                                                                                                                                                                                | — |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Server
- Add missing viper defaults for `MPVPath`, `ArtistImageFolder`, and `Plugins.LogLevel` so they can be overridden via environment variables and config files. ([220019a9f](https://github.com/navidrome/navidrome/commit/220019a9f) by [@deluan](https://github.com/deluan))
- Update `go-sqlite3` to v1.14.38 and `go-toml` to v2.3.0. ([6109bf519](https://github.com/navidrome/navidrome/commit/6109bf519) by [@deluan](https://github.com/deluan))

## Artwork
- Address WebP performance regression on low-power hardware by preserving original image format when WebP encoding is disabled, and adding encoder/decoder selection logging. ([#5286](https://github.com/navidrome/navidrome/pull/5286) by [@deluan](https://github.com/deluan))
- Preserve animation for square thumbnails with animated images. ([4030bfe06](https://github.com/navidrome/navidrome/commit/4030bfe06) by [@deluan](https://github.com/deluan))

## Smart Playlists
- Add `sampleRate`, `codec`, and `missing` fields for smart playlist criteria. ([80c1e6025](https://github.com/navidrome/navidrome/commit/80c1e6025) by [@deluan](https://github.com/deluan))

## Subsonic API
- Strip OpenSubsonic extensions from playlists for legacy clients to improve compatibility. ([23f355637](https://github.com/navidrome/navidrome/commit/23f355637) by [@deluan](https://github.com/deluan))
- Return proper artwork ID format in `getInternetRadioStations`. ([c60637de2](https://github.com/navidrome/navidrome/commit/c60637de2) by [@deluan](https://github.com/deluan))

## Translations
- Update Esperanto and Dutch translations from POEditor. ([#5301](https://github.com/navidrome/navidrome/pull/5301) by [@deluan](https://github.com/deluan))
- Update Basque localisation. ([#5278](https://github.com/navidrome/navidrome/pull/5278) by [@xabirequejo](https://github.com/xabirequejo))

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.61.0...v0.61.1


## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.61.0 - 2026-03-31
Source: https://github.com/navidrome/navidrome/releases/tag/v0.61.0

This version brings a comprehensive **Artwork overhaul**, with per-disc cover art, artist image uploads, animated image preservation, and a faster image pipeline powered by WebP encoding. You can now upload custom artwork for playlists, artists, and internet radios directly from the UI, and multi-disc albums will automatically pick up disc-specific cover images.

**Search** has been completely rebuilt on top of SQLite FTS5 with two-phase BM25 ranking, delivering faster and more accurate results across your entire library.

**Transcoding** is now fully server-managed: Navidrome detects client codecs, applies format-aware bitrate defaults, and implements the [OpenSubsonic Transcoding extension](https://opensubsonic.netlify.app/docs/extensions/transcoding/), so clients no longer need to guess what format to request.

The **Plugin System** continues to mature with new host services for HTTP requests, persistent task queues, lyrics providers, and key-value storage with TTL support, giving plugin developers more tools to build powerful integrations.

## Security
- Bump `golang.org/x/image` to v0.38.0 to address CVE-2026-33809. ([#5268](https://github.com/navidrome/navidrome/pull/5268))
- Add ownership checks to share Delete and Update operations, preventing unauthorized access to other users' shares. ([#5189](https://github.com/navidrome/navidrome/pull/5189) by [@deluan](https://github.com/deluan))
- Clear server-managed fields in savePlaylist to prevent field injection via REST API. ([f102036dc](https://github.com/navidrome/navidrome/commit/f102036dc) by [@deluan](https://github.com/deluan))

## ⚠️ Breaking Changes
- Remove built-in Spotify integration. The `Spotify.ID` and `Spotify.Secret` configuration options are no longer supported. Use the Last.fm or Deezer agents, or a plugin for similar functionality, like the new [Apple Music Plugin](https://github.com/navidrome/apple-music-plugin). ([#5197](https://github.com/navidrome/navidrome/pull/5197) by [@deluan](https://github.com/deluan))

## Configuration Changes

| Status  | Option                                 | Description                                                                                                                                                                       | Default                                                              |
|---------|----------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------|
| New     | `EnableArtworkUpload`                  | Enable uploading custom artwork for playlists and artists. ([#5110](https://github.com/navidrome/navidrome/pull/5110), [#5198](https://github.com/navidrome/navidrome/pull/5198)) | `true`                                                               |
| New     | `EnableM3UExternalAlbumArt`            | Enable fetching album art URLs from `#EXTALBUMARTURL` directives in M3U playlists. ([#5131](https://github.com/navidrome/navidrome/pull/5131))                                    | `false`                                                              |
| New     | `DiscArtPriority`                      | Priority list for disc-level cover art sources. ([#5182](https://github.com/navidrome/navidrome/pull/5182))                                                                       | `disc*.*, cd*.*, cover.*, folder.*, front.*, discsubtitle, embedded` |
| New     | `ArtistImageFolder`                    | Folder name to search for artist images within the library. ([#5198](https://github.com/navidrome/navidrome/pull/5198))                                                           | —                                                                    |
| New     | `Search.Backend`                       | Search backend to use (`fts` for FTS5 full-text search). ([#5079](https://github.com/navidrome/navidrome/pull/5079))                                                              | `fts`                                                                |
| New     | `ExtAuth.LogoutURL`                    | URL to redirect to when logging out with external authentication. ([#5074](https://github.com/navidrome/navidrome/pull/5074))                                                     | `""`                                                                 |
| New     | `Subsonic.AppendAlbumVersion`          | Append album version/edition to album names in Subsonic API responses. ([#5111](https://github.com/navidrome/navidrome/pull/5111))                                                | `true`                                                               |
| New     | `UISearchDebounceMs`                   | Debounce delay for the UI search field. ([#5079](https://github.com/navidrome/navidrome/pull/5079))                                                                               | —                                                                    |
| Changed | `CoverJpegQuality` → `CoverArtQuality` | Renamed for clarity. Old name still works. ([#5181](https://github.com/navidrome/navidrome/pull/5181))                                                                            | `75`                                                                 |
| CHanged | `SearchFullString`                     | Use `Search.FullString` instead. ([#5079](https://github.com/navidrome/navidrome/pull/5079))                                                                                      | —                                                                    |
| Removed | `Spotify.ID`, `Spotify.Secret`         | Spotify integration has been removed. ([#5197](https://github.com/navidrome/navidrome/pull/5197))                                                                                 | —                                                                    |

For a complete list of all configuration options, see the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation.

## Artwork
- Add per-disc cover art support, with configurable `DiscArtPriority`. ([#5182](https://github.com/navidrome/navidrome/pull/5182) by [@deluan](https://github.com/deluan))
- Add artist image uploads and image-folder artwork source. ([#5198](https://github.com/navidrome/navidrome/pull/5198) by [@deluan](https://github.com/deluan))
- Preserve animated image artwork (GIF, APNG, animated WebP) during resize. ([#5184](https://github.com/navidrome/navidrome/pull/5184) by [@deluan](https://github.com/deluan))
- Improve image serving performance with WebP encoding and optimized pipeline. ([#5181](https://github.com/navidrome/navidrome/pull/5181) by [@deluan](https://github.com/deluan))
- Increase cover art size to 600px and use CatmullRom scaling for sharper images. ([cb396f3db](https://github.com/navidrome/navidrome/commit/cb396f3db) by [@deluan](https://github.com/deluan))
- Fallback mediafile cover art to disc artwork before album. ([#5216](https://github.com/navidrome/navidrome/pull/5216) by [@deluan](https://github.com/deluan))
- Refresh stale artist image URLs on expiry. ([#5267](https://github.com/navidrome/navidrome/pull/5267) by [@deluan](https://github.com/deluan))
- Validate ffmpeg pipe before returning in cover art fallback. ([420d2c8e5](https://github.com/navidrome/navidrome/commit/420d2c8e5) by [@deluan](https://github.com/deluan))
- Search parent folders for album cover art in multi-disc layouts. ([#5157](https://github.com/navidrome/navidrome/pull/5157) by [@deluan](https://github.com/deluan))

## UI
- Add custom playlist cover art upload. ([#5110](https://github.com/navidrome/navidrome/pull/5110) by [@adrbn](https://github.com/adrbn))
- Add cover art support for internet radio stations. ([#5229](https://github.com/navidrome/navidrome/pull/5229) by [@deluan](https://github.com/deluan))
- Add Dracula theme. ([#5023](https://github.com/navidrome/navidrome/pull/5023) by [@Saulimedes](https://github.com/Saulimedes))
- Add Nutball theme. ([#4544](https://github.com/navidrome/navidrome/pull/4544) by [@cafecitopuro](https://github.com/cafecitopuro))
- Add tooltips for long playlist and album names. ([#5070](https://github.com/navidrome/navidrome/pull/5070) by [@sfredo](https://github.com/sfredo))
- Add download link for config TOML and disable clipboard copy when unavailable. ([#5035](https://github.com/navidrome/navidrome/pull/5035) by [@kgarner7](https://github.com/kgarner7))
- Add `path` field as optional column in library list for desktop view. ([4e34d3ac1](https://github.com/navidrome/navidrome/commit/4e34d3ac1) by [@deluan](https://github.com/deluan))
- Integrate server-managed transcoding decisions into web player. ([#5155](https://github.com/navidrome/navidrome/pull/5155) by [@deluan](https://github.com/deluan))
- Improve browser codec detection. ([#5171](https://github.com/navidrome/navidrome/pull/5171) by [@deluan](https://github.com/deluan))
- Allow `DefaultTheme="Auto"` from config. ([#5190](https://github.com/navidrome/navidrome/pull/5190) by [@trek-e](https://github.com/trek-e))
- Fix search focus after clearing search field. ([#4932](https://github.com/navidrome/navidrome/pull/4932) by [@borisrorsvort](https://github.com/borisrorsvort))
- Fix "Play Next" from restarting playback at top of queue. ([#5049](https://github.com/navidrome/navidrome/pull/5049) by [@alannnna](https://github.com/alannnna))
- Fix toggle switches not visible in Gruvbox Dark theme. ([#5064](https://github.com/navidrome/navidrome/pull/5064) by [@deluan](https://github.com/deluan))
- Fix delete button contrast in AMusic theme. ([51c48bcac](https://github.com/navidrome/navidrome/commit/51c48bcac) by [@deluan](https://github.com/deluan))
- Cancel in-flight image requests on pagination, cache across remounts. ([#5249](https://github.com/navidrome/navidrome/pull/5249) by [@deluan](https://github.com/deluan))
- Prevent mobile touch events from triggering playback after lightbox close. ([197d357f0](https://github.com/navidrome/navidrome/commit/197d357f0) by [@deluan](https://github.com/deluan))
- Prevent duplicate getCoverArt requests on artist page. ([549b81263](https://github.com/navidrome/navidrome/commit/549b81263) by [@deluan](https://github.com/deluan))

## Search
- Implement FTS5-based full-text search for faster and more accurate results. ([#5079](https://github.com/navidrome/navidrome/pull/5079) by [@deluan](https://github.com/deluan))
- Improve FTS queries with two-phase BM25 ranking for Subsonic's `search3` endpoint. ([#5086](https://github.com/navidrome/navidrome/pull/5086) by [@deluan](https://github.com/deluan))

## Transcoding
- Implement server-managed transcoding. ([#4990](https://github.com/navidrome/navidrome/pull/4990) by [@deluan](https://github.com/deluan))
- Add player MaxBitRate cap, format-aware defaults, and browser profile filtering. ([#5165](https://github.com/navidrome/navidrome/pull/5165) by [@deluan](https://github.com/deluan))
- Improve transcoding failure diagnostics and error responses. ([#5227](https://github.com/navidrome/navidrome/pull/5227) by [@deluan](https://github.com/deluan))
- Use ADTS for AAC transcoding. ([#5167](https://github.com/navidrome/navidrome/pull/5167) by [@deluan](https://github.com/deluan))
- Implement fallback to DefaultDownsamplingFormat for unknown formats. ([5ecbe31a0](https://github.com/navidrome/navidrome/commit/5ecbe31a0) by [@deluan](https://github.com/deluan))
- Prevent raw file being returned when explicit transcode format is requested. ([053a0fd6c](https://github.com/navidrome/navidrome/commit/053a0fd6c) by [@deluan](https://github.com/deluan))

## Subsonic API
- Implement OpenSubsonic `transcoding` extension. ([#4990](https://github.com/navidrome/navidrome/pull/4990) by [@deluan](https://github.com/deluan))
- Append album version to names in Subsonic API responses. ([#5111](https://github.com/navidrome/navidrome/pull/5111) by [@deluan](https://github.com/deluan))
- Add coverArt to internetRadioStation response. ([03608d3ee](https://github.com/navidrome/navidrome/commit/03608d3ee) by [@deluan](https://github.com/deluan))
- Add per-disc cover art support. ([#5182](https://github.com/navidrome/navidrome/pull/5182) by [@deluan](https://github.com/deluan))
- Never omit duration for AlbumID3. ([#5217](https://github.com/navidrome/navidrome/pull/5217) by [@kgarner7](https://github.com/kgarner7))
- Always return required playqueue fields. ([#5172](https://github.com/navidrome/navidrome/pull/5172) by [@kgarner7](https://github.com/kgarner7))
- Always include mandatory title field in Child responses. ([a887521d7](https://github.com/navidrome/navidrome/commit/a887521d7) by [@deluan](https://github.com/deluan))
- Restore `public` attribute for playlists in XML responses. ([0c3cc8653](https://github.com/navidrome/navidrome/commit/0c3cc8653) by [@deluan](https://github.com/deluan))

## Scanner
- Add MKA/Matroska audio file support via TagLib 2.2. ([#5071](https://github.com/navidrome/navidrome/pull/5071) by [@deluan](https://github.com/deluan))
- Exclude Vorbis VERSION from albumversion tag mapping. ([#5194](https://github.com/navidrome/navidrome/pull/5194) by [@trek-e](https://github.com/trek-e))
- Widen WASM panic recovery to cover tag/property reading. ([#5223](https://github.com/navidrome/navidrome/pull/5223) by [@deluan](https://github.com/deluan))
- Prevent duplicate tracks when multiple missing files match same target. ([#5183](https://github.com/navidrome/navidrome/pull/5183) by [@deluan](https://github.com/deluan))
- Prevent ScanOnStartup when scanner is disabled. ([1cf3fd916](https://github.com/navidrome/navidrome/commit/1cf3fd916) by [@deluan](https://github.com/deluan))
- Increase watcher channel buffers to prevent dropped filesystem events. ([0790f6662](https://github.com/navidrome/navidrome/commit/0790f6662) by [@deluan](https://github.com/deluan))

## Playlists / Smart Playlists
- Support `#EXTALBUMARTURL` directive and sidecar images for playlist cover art. ([#5131](https://github.com/navidrome/navidrome/pull/5131) by [@deluan](https://github.com/deluan))
- Add percentage-based limits to smart playlists. ([#5144](https://github.com/navidrome/navidrome/pull/5144) by [@deluan](https://github.com/deluan))
- Make album and artist fields available to smart playlist queries. ([#4927](https://github.com/navidrome/navidrome/pull/4927) by [@ulfurinn](https://github.com/ulfurinn))
- Add `averageRating` as a smart playlist field. ([#5092](https://github.com/navidrome/navidrome/pull/5092) by [@Lokke](https://github.com/Lokke))

## Server
- Add ExtAuth logout URL configuration. ([#5074](https://github.com/navidrome/navidrome/pull/5074) by [@deluan](https://github.com/deluan))
- Accept `ND_`-prefixed environment variable names in config files. ([#5258](https://github.com/navidrome/navidrome/pull/5258) by [@deluan](https://github.com/deluan))
- Add syslog priority prefixes for systemd-journald. ([#5192](https://github.com/navidrome/navidrome/pull/5192) by [@trek-e](https://github.com/trek-e))
- Require additional variable to enable systemd logging. ([#5222](https://github.com/navidrome/navidrome/pull/5222) by [@kgarner7](https://github.com/kgarner7))
- Add crontab(5) random `~` syntax support for schedule expressions. ([#5233](https://github.com/navidrome/navidrome/pull/5233) by [@deluan](https://github.com/deluan))
- Preserve `created_at` when moving songs between libraries. ([#5055](https://github.com/navidrome/navidrome/pull/5055) by [@deluan](https://github.com/deluan))
- Increase SSE writeTimeout to exceed keepAlive period. ([#5054](https://github.com/navidrome/navidrome/pull/5054) by [@rcatolino](https://github.com/rcatolino))
- Use `http.TimeFormat` for Last-Modified header. ([#5219](https://github.com/navidrome/navidrome/pull/5219) by [@SimonTeixidor](https://github.com/SimonTeixidor))
- Return correct scanType in startScan response. ([#5159](https://github.com/navidrome/navidrome/pull/5159) by [@deluan](https://github.com/deluan))
- Return 404 instead of 500 for non-existent playlists. ([b64d8ad33](https://github.com/navidrome/navidrome/commit/b64d8ad33) by [@deluan](https://github.com/deluan))
- Normalize timestamps and fix recently added album sorting. ([#5176](https://github.com/navidrome/navidrome/pull/5176) by [@deluan](https://github.com/deluan))

## Plugins
- Add HTTP host service for plugin HTTP requests. ([#5095](https://github.com/navidrome/navidrome/pull/5095) by [@deluan](https://github.com/deluan))
- Add TaskQueue host service for persistent background task queues. ([#5116](https://github.com/navidrome/navidrome/pull/5116) by [@deluan](https://github.com/deluan))
- Add lyrics provider plugin capability. ([#5126](https://github.com/navidrome/navidrome/pull/5126) by [@deluan](https://github.com/deluan))
- Add TTL support, batch operations, and hardening to kvstore. ([#5127](https://github.com/navidrome/navidrome/pull/5127) by [@deluan](https://github.com/deluan))
- Allow mounting library directories as read-write. ([#5122](https://github.com/navidrome/navidrome/pull/5122) by [@deluan](https://github.com/deluan))
- Change websockets Data field type to `[]byte` for binary support. ([6fd044fb0](https://github.com/navidrome/navidrome/commit/6fd044fb0) by [@deluan](https://github.com/deluan))
- Clear plugin errors on startup to allow retrying. ([27a83547f](https://github.com/navidrome/navidrome/commit/27a83547f) by [@deluan](https://github.com/deluan))

## Translations
- Add Slovak language translation. ([#5231](https://github.com/navidrome/navidrome/pull/5231) by [@JRoshthen1](https://github.com/JRoshthen1))
- Update Chinese Simplified translation. ([#5025](https://github.com/navidrome/navidrome/pull/5025) by [@fxj368](https://github.com/fxj368))
- Update Basque translation. ([#5038](https://github.com/navidrome/navidrome/pull/5038) by [@xabirequejo](https://github.com/xabirequejo))
- Update Hungarian translation. ([#5041](https://github.com/navidrome/navidrome/pull/5041), [#5263](https://github.com/navidrome/navidrome/pull/5263) by [@ChekeredList71](https://github.com/ChekeredList71))
- Update Bulgarian, Catalan, Danish, German, Greek, Spanish, Finnish, French, Galician, Portuguese (BR), Russian, Slovenian, Swedish, Thai, Ukrainian, Chinese (Traditional) translations. ([#5044](https://github.com/navidrome/navidrome/pull/5044), [#5039](https://github.com/navidrome/navidrome/pull/5039), [#5218](https://github.com/navidrome/navidrome/pull/5218), [#5260](https://github.com/navidrome/navidrome/pull/5260))

## New Contributors

- [@cafecitopuro](https://github.com/cafecitopuro) made their first contribution in [#4544](https://github.com/navidrome/navidrome/pull/4544)
- [@Saulimedes](https://github.com/Saulimedes) made their first contribution in [#5023](https://github.com/navidrome/navidrome/pull/5023)
- [@fxj368](https://github.com/fxj368) made their first contribution in [#5025](https://github.com/navidrome/navidrome/pull/5025)
- [@rcatolino](https://github.com/rcatolino) made their first contribution in [#5054](https://github.com/navidrome/navidrome/pull/5054)
- [@sfredo](https://github.com/sfredo) made their first contribution in [#5070](https://github.com/navidrome/navidrome/pull/5070)
- [@adrbn](https://github.com/adrbn) made their first contribution in [#5110](https://github.com/navidrome/navidrome/pull/5110)
- [@trek-e](https://github.com/trek-e) made their first contribution in [#5190](https://github.com/navidrome/navidrome/pull/5190)
- [@SimonTeixidor](https://github.com/SimonTeixidor) made their first contribution in [#5219](https://github.com/navidrome/navidrome/pull/5219)
- [@JRoshthen1](https://github.com/JRoshthen1) made their first contribution in [#5231](https://github.com/navidrome/navidrome/pull/5231)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.60.3...v0.61.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.60.3 - 2026-02-10
Source: https://github.com/navidrome/navidrome/releases/tag/v0.60.3

## Changelog
### New Features
* 34c6f12aeeb11144100d764b06248e0a40ccb126: feat(server): add explicit status support in smart playlists (#5031) (@kgarner7)
### Bug fixes
* 408aa78ed53f0299d35e758cd422fd0b9dfe93a3: fix(scanner): log warning when metadata extraction fails (@deluan)
* ed79a8897bc16602ebadb4e3a253d87f1599642f: fix(scanner): pass filename hint to gotaglib's OpenStream for format detection (#5012) (@deluan)
* fd09ca103fd9fd14f5d0ecd3df6efd839a9df560: fix(scanner): resolve data race on conf.Server access in getScanner (@deluan)
* 0a4722802af833caa8dd794fa8c25f8d0a97dd06: fix(subsonic): validate JSONP callback parameter (@deluan)
* eb9ebc3fba6545334c2c13d778273c1bd55135ee: fix(ui): add missing keys in Danish translation (#5011) (@denisarissa)
* 62f9c3a458bd101df1d059eeaf8bce43e7c97c21: fix: linux service should restart when upgrading (#5001) (@mintsoft)
* e05a7e230f7a72b6c2e7d789006df63b688c30e2: fix: prevent data race on conf.Server during cleanup in e2e tests (@deluan)
* bee0305831a76c49a46e7a6b0cbe09fd865abebc: fix: split reflex -R flags to preserve directory exclusion optimization (@deluan)
### Other work
* 302d99aa8b17e381cbd5a6c78d58125a9e0d6755: chore(deps): update dependencies in go.mod and go.sum (@deluan)
* c80ef8ae41d692f971baf2ebab1a710a3182108f: chore: ignore _test.go files in reflex conf (@deluan)
* 8319905d2c913b817a896a0b79a44b6b1cffe8c9: test(subsonic): add comprehensive e2e test suite for Subsonic API (#5003) (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.60.2...v0.60.3

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.60.2 - 2026-02-07
Source: https://github.com/navidrome/navidrome/releases/tag/v0.60.2

This release expands ListenBrainz integration with artist URLs and top/similar songs, adds OpenSubsonic readonly and validUntil properties for playlists, and includes several bug fixes for the UI, scanner, and plugin system.

## Added

- Backend Features:
  - Add artist URL, top songs, and similar songs support to the ListenBrainz agent. ([#4934](https://github.com/navidrome/navidrome/pull/4934) by [@kgarner7](https://github.com/kgarner7))

- API Features:
  - Add OpenSubsonic `readonly` and `validUntil` properties to playlists. ([#4993](https://github.com/navidrome/navidrome/pull/4993) by [@kgarner7](https://github.com/kgarner7))

- Plugin Features:
  - Add `CallRaw` method to SubsonicAPI host function with support for binary responses. ([#4982](https://github.com/navidrome/navidrome/pull/4982) by [@deluan](https://github.com/deluan))

## Fixed

- UI:
  - Fix Last.fm URL handling and Biographies rendering on artist page. ([#4980](https://github.com/navidrome/navidrome/pull/4980) by [@kgarner7](https://github.com/kgarner7))
  - Fix Nautiline theme font path. ([#4983](https://github.com/navidrome/navidrome/pull/4983) by [@borisrorsvort](https://github.com/borisrorsvort))

- Scanner:
  - Preserve first line in parentheses in lyrics. ([#4985](https://github.com/navidrome/navidrome/pull/4985) by [@deluan](https://github.com/deluan))

- Server:
  - Clean up Last.fm content by removing "Read more" links from descriptions and bios. ([e11206f0e](https://github.com/navidrome/navidrome/commit/e11206f0e) by [@deluan](https://github.com/deluan))
  - Handle WASM runtime panics in gotaglib openFile function. ([4e720ee93](https://github.com/navidrome/navidrome/commit/4e720ee93) by [@deluan](https://github.com/deluan))

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.60.0...v0.60.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.60.0 - 2026-02-03
Source: https://github.com/navidrome/navidrome/releases/tag/v0.60.0

## Plugins

This release introduces a major rewrite of the experimental **Plugin System**, now with multi-language PDK support, enabling developers to extend Navidrome's functionality using WebAssembly-based plugins written in Go, Rust, Python or JavaScript. Plugins run in a secure sandbox and can provide additional metadata sources, custom integrations, and server-side enhancements. Users can now easily configure plugins directly from the UI through a new JSONForms-based configuration interface.

A couple of working plugins are already available:

- [AudioMuse-AI integration](https://github.com/NeptuneHub/AudioMuse-AI-NV-plugin)
- [ListenBrainz Daily Playlist Importer](https://github.com/kgarner7/navidrome-listenbrainz-daily-playlist)
- [Discord Rich Presence](https://github.com/navidrome/discord-rich-presence-plugin)

For more plugins, keep an eye on the tag [navidrome-plugins](https://github.com/topics/navidrome-plugin) in GitHub.

More details and instructions on how to use and manage plugins can be found in our [documentation](https://www.navidrome.org/docs/usage/features/plugins/).
New documentation will soon be added with details on how to create new plugins.

## Metadata Extraction

Additionally, this version includes a **pure-Go metadata extractor** built on top of the new `go-taglib` library. This is a significant step toward removing the C++ TagLib dependency, which will simplify cross-platform builds and packaging in future releases. The new extractor is activated by default, but in case of any issues you can revert to the previous implementation by setting `Scanner.Extractor="legacy-taglib"` configuration option.

## Instant Mix

The Instant Mix feature generates a playlist of similar songs based on a selected track. By default, it retrieves similar songs from Last.fm (if configured with an API key) or falls back to Deezer. It can also be configured to use external plugins, like [AudioMuse-AI](https://github.com/NeptuneHub/AudioMuse-AI-NV-plugin) for sonic analysis-based similarity recommendations.

## New and Changed Configuration Options

### Plugin System Options

| Option               | Default   | Description                                                   |
|----------------------|-----------|---------------------------------------------------------------|
| `Plugins.Enabled`    | `true`    | Enable/disable the plugin system                              |
| `Plugins.Folder`     | `""`      | Path to the plugins directory. Default: `$DataFolder/Plugins` |
| `Plugins.CacheSize`  | `"200MB"` | Maximum cache size for storing compiled plugin WASM modules   |
| `Plugins.AutoReload` | `false`   | Automatically detect new/changed/removed plugins              |
| `Plugins.LogLevel`   | `""`      | Override log level for plugin-related messages                |

### Subsonic API Options

| Option                         | Default | Description                                                                                                                    |
|--------------------------------|---------|--------------------------------------------------------------------------------------------------------------------------------|
| `Subsonic.MinimalClients`      | `""`    | Comma-separated list of clients that receive reduced API responses (useful for resource-constrained devices like smartwatches) |
| `Subsonic.EnableAverageRating` | `true`  | Include average rating in API responses                                                                                        |

### Metadata & Matching Options

| Option                       | Default | Description                                                                                        |
|------------------------------|---------|----------------------------------------------------------------------------------------------------|
| `SimilarSongsMatchThreshold` | `85`    | Minimum similarity score (0-100) for matching similar songs from external sources to local library |
| `LastFM.Language`            | `"en"`  | Now supports comma-separated list of languages (e.g., `"de,fr,en"`) for metadata fallback          |
| `Deezer.Language`            | `"en"`  | Now supports comma-separated list of languages for metadata fallback                               |

### Renamed Options (Deprecation Notice)

The following options have been renamed. The old names still work but will be removed in a future release:

| Old Name                                      | New Name                   |
|-----------------------------------------------|----------------------------|
| `HTTPSecurityHeaders.CustomFrameOptionsValue` | `HTTPHeaders.FrameOptions` |

## Security

- Fix potential XSS vulnerability by sanitizing user-supplied data before rendering ([GHSA-rh3r-8pxm-hg4w](https://github.com/navidrome/navidrome/security/advisories/GHSA-rh3r-8pxm-hg4w)). ([d7ec735](https://github.com/navidrome/navidrome/commit/d7ec7355c) by [@AlexGustafsson](https://github.com/AlexGustafsson))
- Fix potential DoS vulnerability in cover art upscaling by clamping requested square size to original dimensions ([GHSA-hrr4-3wgr-68x3](https://github.com/navidrome/navidrome/security/advisories/GHSA-hrr4-3wgr-68x3)). ([77367548](https://github.com/navidrome/navidrome/commit/77367548f) by [@deluan](https://github.com/deluan)). Thanks to [@yunfachi](https://github.com/yunfachi)

## Added

- Plugins:
    - Add new WebAssembly-based plugin system with multi-language PDK support (Go, Rust, Python). ([#4833](https://github.com/navidrome/navidrome/pull/4833) by [@deluan](https://github.com/deluan))
    - Add JSONForms-based plugin configuration UI. ([#4911](https://github.com/navidrome/navidrome/pull/4911) by [@deluan](https://github.com/deluan))
    - Add similar songs retrieval functions to plugins API. ([#4933](https://github.com/navidrome/navidrome/pull/4933) by [@deluan](https://github.com/deluan))

- Server:
    - Add pure-Go metadata extractor (`go-taglib`) as alternative to FFmpeg-based extraction. ([#4902](https://github.com/navidrome/navidrome/pull/4902) by [@deluan](https://github.com/deluan))
    - Add support for reading embedded images using the new taglib extractor by default. ([66474fc](https://github.com/navidrome/navidrome/commit/66474fc9f) by [@deluan](https://github.com/deluan)) 
    - Add Instant Mix (song-based Similar Songs) functionality with MBID, ISRC and Title/Artist fuzzy matching. ([#4919](https://github.com/navidrome/navidrome/pull/4919), [#4946](https://github.com/navidrome/navidrome/pull/4946) by [@deluan](https://github.com/deluan))
    - Add support for multiple languages when fetching metadata from Last.fm and Deezer. ([#4952](https://github.com/navidrome/navidrome/pull/4952) by [@deluan](https://github.com/deluan))
    - Add `Subsonic.MinimalClients` configuration option for improved compatibility with minimal Subsonic clients. Default list is `"SubMusic"` ([#4850](https://github.com/navidrome/navidrome/pull/4850) by [@typhoon2099](https://github.com/typhoon2099))
    - Add support for public/private playlists in NSP import. ([c5447a6](https://github.com/navidrome/navidrome/commit/c5447a637) by [@deluan](https://github.com/deluan))
    - Add RISCV64 builds. ([#4949](https://github.com/navidrome/navidrome/pull/4949) by [@MichaIng](https://github.com/MichaIng))

- UI Features:
    - Add composer field to table views. ([#4857](https://github.com/navidrome/navidrome/pull/4857) by [@AlexGustafsson](https://github.com/AlexGustafsson))
    - Add prompt before closing window if music is playing. ([#4899](https://github.com/navidrome/navidrome/pull/4899) by [@alannnna](https://github.com/alannnna))
    - Add Nautiline-like theme. ([#4909](https://github.com/navidrome/navidrome/pull/4909) by [@borisrorsvort](https://github.com/borisrorsvort))
    - Add multiline support and resizing for playlist comment input. ([6fce30c](https://github.com/navidrome/navidrome/commit/6fce30c13) by [@deluan](https://github.com/deluan))

- Subsonic API:
    - Add `avgRating` field from Subsonic spec. ([#4900](https://github.com/navidrome/navidrome/pull/4900) by [@terry90](https://github.com/terry90))

- Insights:
    - Add insights collection for Scanner.Extractor configuration to measure go-taglib usage. ([63517e9](https://github.com/navidrome/navidrome/commit/63517e904) by [@deluan](https://github.com/deluan))
    - Add file suffix counting to insights. ([0473c50](https://github.com/navidrome/navidrome/commit/0473c50b4) by [@deluan](https://github.com/deluan))

## Changed

- Optimize cross-library move detection for single-library setups. ([#4888](https://github.com/navidrome/navidrome/pull/4888) by [@deluan](https://github.com/deluan))
- Improve Deezer artist search ranking. ([a081569](https://github.com/navidrome/navidrome/commit/a081569ed) by [@deluan](https://github.com/deluan))
- Rename `HTTPSecurityHeaders.CustomFrameOptionsValue` to `HTTPHeaders.FrameOptions`. ([7ccf44b](https://github.com/navidrome/navidrome/commit/7ccf44b8e) by [@deluan](https://github.com/deluan))
- Update translations: Bulgarian, Catalan, German, Greek, Spanish, Finnish, French, Galician, Indonesian, Dutch, Polish, Russian, Slovenian, Swedish, Thai by [POEditor contributors](https://www.navidrome.org/docs/developers/translations/).
- Update Spanish translations. ([#4904](https://github.com/navidrome/navidrome/pull/4904) by [@abrugues](https://github.com/abrugues))
- Update Basque translation. ([#4815](https://github.com/navidrome/navidrome/pull/4815) by [@xabirequejo](https://github.com/xabirequejo))

## Fixed

- Playlists:
    - Fix M3U playlist import failing for paths with different UTF/Unicode representations (NFC/NFD normalization). ([#4890](https://github.com/navidrome/navidrome/pull/4890) by [@deluan](https://github.com/deluan))
    - Fix playlist name sorting to be case-insensitive. ([#4845](https://github.com/navidrome/navidrome/pull/4845) by [@deluan](https://github.com/deluan))

- UI:
    - Fix various UI issues and improve styling coherence. ([#4910](https://github.com/navidrome/navidrome/pull/4910) by [@borisrorsvort](https://github.com/borisrorsvort))
    - Fix AMusic theme player buttons and delete button color. ([#4797](https://github.com/navidrome/navidrome/pull/4797) by [@dragonish](https://github.com/dragonish))
    - Fix export missing files showing only first 1000 results. ([017676c](https://github.com/navidrome/navidrome/commit/017676c45) by [@deluan](https://github.com/deluan))

- Scanner:
    - Fix `FullScanInProgress` not reflecting current scan request during interrupted scans. ([8c80be5](https://github.com/navidrome/navidrome/commit/8c80be56d) by [@deluan](https://github.com/deluan))
    - Fix "Expression tree is too large" error by executing GetFolderUpdateInfo in batches. ([cde5992](https://github.com/navidrome/navidrome/commit/cde5992c4) by [@deluan](https://github.com/deluan))
    - Fix stale role associations when artist role changes. ([2d7b716](https://github.com/navidrome/navidrome/commit/2d7b71683) by [@deluan](https://github.com/deluan))
    - Fix infinite recursion in PID configuration. ([1c4a7e8](https://github.com/navidrome/navidrome/commit/1c4a7e855) by [@deluan](https://github.com/deluan))
    - Fix default PIDs not being set for Album and Track. In some circumstances it could lead to empty PIDs ([71f549a](https://github.com/navidrome/navidrome/commit/71f549afb) by [@deluan](https://github.com/deluan))
    - Fix error when watcher detected too many folder changes, causing the scan to fail. ([9ed309a](https://github.com/navidrome/navidrome/commit/9ed309ac8) by [@deluan](https://github.com/deluan))
    - Show scan errors in the UI more consistently. ([ebbc31f](https://github.com/navidrome/navidrome/commit/ebbc31f1a) by [@deluan](https://github.com/deluan))


- Subsonic API:
    - Fix username parameter validation for `getUser` endpoint. ([6ed6524](https://github.com/navidrome/navidrome/commit/6ed652475) by [@deluan](https://github.com/deluan))
    - Fix `getNowPlaying` endpoint to always be enabled regardless of configuration. ([603cccd](https://github.com/navidrome/navidrome/commit/603cccde1) by [@deluan](https://github.com/deluan))

- Server:
    - Fix JWT-related errors being exposed on share page. ([#4892](https://github.com/navidrome/navidrome/pull/4892) by [@AlexGustafsson](https://github.com/AlexGustafsson))
    - Fix user context not preserved in async NowPlaying dispatch. ([396eee4](https://github.com/navidrome/navidrome/commit/396eee48c) by [@deluan](https://github.com/deluan))
    - Fix environment variable configuration loading not being logged when no config file is found. ([51ca2de](https://github.com/navidrome/navidrome/commit/51ca2dee6) by [@deluan](https://github.com/deluan))
    - Fix items with no annotation not being included for `starred=false` filter, handle `has_rating=false`. ([#4921](https://github.com/navidrome/navidrome/pull/4921) by [@kgarner7](https://github.com/kgarner7))
    - Last.fm's `scrobble` and `updateNowPlaying` methods should send parameters in request body. ([51026de](https://github.com/navidrome/navidrome/commit/51026de80) by [@deluan](https://github.com/deluan))

## New Contributors

- [@alannnna](https://github.com/alannnna) made their first contribution in [#4899](https://github.com/navidrome/navidrome/pull/4899)
- [@abrugues](https://github.com/abrugues) made their first contribution in [#4904](https://github.com/navidrome/navidrome/pull/4904)
- [@AlexGustafsson](https://github.com/AlexGustafsson) made their first contribution in [#4857](https://github.com/navidrome/navidrome/pull/4857)
- [@borisrorsvort](https://github.com/borisrorsvort) made their first contribution in [#4909](https://github.com/navidrome/navidrome/pull/4909)
- [@dragonish](https://github.com/dragonish) made their first contribution in [#4797](https://github.com/navidrome/navidrome/pull/4797)
- [@MichaIng](https://github.com/MichaIng) made their first contribution in [#4949](https://github.com/navidrome/navidrome/pull/4949)
- [@terry90](https://github.com/terry90) made their first contribution in [#4900](https://github.com/navidrome/navidrome/pull/4900)
- [@typhoon2099](https://github.com/typhoon2099) made their first contribution in [#4850](https://github.com/navidrome/navidrome/pull/4850)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.59.0...v0.60.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.59.0 - 2025-12-06
Source: https://github.com/navidrome/navidrome/releases/tag/v0.59.0

This release brings significant improvements and new features:

- **Scanner Improvements**: Selective folder scanning and enhancements to the file system watcher for better performance and reliability.
- **Scrobble History**: Native scrobble/listen history tracking, allowing Navidrome to keep a record of your listening habits. This will be used in future visualizations and features (Navidrome Wrapped maybe?).
- **User Administration**: New CLI commands for user management, making it easier to handle user accounts from the terminal.
- **New Themes**: Two new themes have been added: SquiddiesGlass and AMusic (Apple Music inspired).
- **General**: Numerous bug fixes, translation updates, and configuration options for advanced use cases.


## Added

- UI Features:
  - Add AMusic (Apple Music inspired) theme. ([#4723](https://github.com/navidrome/navidrome/pull/4723) by [@metalheim](https://github.com/metalheim))
  - Add SquiddiesGlass Theme. ([#4632](https://github.com/navidrome/navidrome/pull/4632) by [@rendergraf](https://github.com/rendergraf))
  - Add loading state to artist action buttons for improved user experience. ([f6b2ab572](https://github.com/navidrome/navidrome/commit/f6b2ab572) by [@deluan](https://github.com/deluan))
  - Add SizeField to display total size in LibraryList. ([73ec89e1a](https://github.com/navidrome/navidrome/commit/73ec89e1a) by [@deluan](https://github.com/deluan))
  - Update totalSize formatting to display two decimal places. ([c3e8c6711](https://github.com/navidrome/navidrome/commit/c3e8c6711) by [@deluan](https://github.com/deluan))

- Backend Features:
  - Track scrobble/listens history. Note that for music added before this version, the count of scrobbles per song will not necessarily equal the song playcount. ([#4770](https://github.com/navidrome/navidrome/pull/4770) by [@deluan](https://github.com/deluan))
  - Add user administration to CLI. ([#4754](https://github.com/navidrome/navidrome/pull/4754) by [@kgarner7](https://github.com/kgarner7))
  - Make Unicode handling in external API calls configurable, with `DevPreserveUnicodeInExternalCalls` (default `false`). ([#4277](https://github.com/navidrome/navidrome/pull/4277) by [@deluan](https://github.com/deluan))
  - Rename "reverse proxy authentication" to "external authentication". ([#4418](https://github.com/navidrome/navidrome/pull/4418) by [@crazygolem](https://github.com/crazygolem))
  - Add configurable transcoding cancellation, with `EnableTranscodingCancellation` (default `false`). ([#4411](https://github.com/navidrome/navidrome/pull/4411) by [@deluan](https://github.com/deluan))
  - Add `Rated At` field. ([#4660](https://github.com/navidrome/navidrome/pull/4660) by [@zacaj](https://github.com/zacaj))
  - Add `DevOptimizeDB` flag to control whether apply SQLite optimization (default `true`). ([ca83ebbb5](https://github.com/navidrome/navidrome/commit/ca83ebbb5) by [@deluan](https://github.com/deluan))

- Scanner Features:
  - Implement selective folder scanning and file system watcher improvements. ([#4674](https://github.com/navidrome/navidrome/pull/4674) by [@deluan](https://github.com/deluan))
  - Improve error messages for cleanup operations in annotations, bookmarks, and tags. ([36fa86932](https://github.com/navidrome/navidrome/commit/36fa86932) by [@deluan](https://github.com/deluan))

- Plugins:
  - Add artist bio, top tracks, related artists and language support (Deezer). ([#4720](https://github.com/navidrome/navidrome/pull/4720) by [@deluan](https://github.com/deluan))

## Changed

- UI:
  - Update Bulgarian, Esperanto, Finnish, Galician, Dutch, Norwegian, Turkish translations. ([#4760](https://github.com/navidrome/navidrome/pull/4760) and [#4773](https://github.com/navidrome/navidrome/pull/4773) by [@deluan](https://github.com/deluan))
  - Update Danish, German, Greek, Spanish, French, Japanese, Polish, Russian, Swedish, Thai, Ukrainian translations. ([#4687](https://github.com/navidrome/navidrome/pull/4687) by [@deluan](https://github.com/deluan))
  - Update Basque translation. ([#4670](https://github.com/navidrome/navidrome/pull/4670) by [@xabirequejo](https://github.com/xabirequejo))
  - New Hungarian strings and updates. ([#4703](https://github.com/navidrome/navidrome/pull/4703) by [@ChekeredList71](https://github.com/ChekeredList71))

- Server:
  - Make NowPlaying dispatch asynchronous with worker pool. ([#4757](https://github.com/navidrome/navidrome/pull/4757) by [@deluan](https://github.com/deluan))
  - Enables quoted `;` as values in ini files. ([c21aee736](https://github.com/navidrome/navidrome/commit/c21aee736) by [@deluan](https://github.com/deluan))
  - Fix Navidrome build issues in VS Code dev container. ([#4750](https://github.com/navidrome/navidrome/pull/4750) by [@floatlesss](https://github.com/floatlesss))

## Fixed

- UI:
  - Improve playlist bulk action button contrast on dark themes. ([86f929499](https://github.com/navidrome/navidrome/commit/86f929499) by [@deluan](https://github.com/deluan))
  - Increase contrast of button text in the Dark theme. ([f939ad84f](https://github.com/navidrome/navidrome/commit/f939ad84f) by [@deluan](https://github.com/deluan))
  - Sync body background color with theme. ([9f0d3f3cf](https://github.com/navidrome/navidrome/commit/9f0d3f3cf) by [@deluan](https://github.com/deluan))
  - Allow scrolling in shareplayer queue by adding delay. ([#4748](https://github.com/navidrome/navidrome/pull/4748) by [@floatlesss](https://github.com/floatlesss))
  - Fix translation display for library list terms. ([#4712](https://github.com/navidrome/navidrome/pull/4712) by [@dongeunm](https://github.com/dongeunm))
  - Fix library selection state for single-library users. ([#4686](https://github.com/navidrome/navidrome/pull/4686) by [@deluan](https://github.com/deluan))
  - Adjust margins for bulk actions buttons in Spotify-ish and Ligera. ([9b3bdc8a8](https://github.com/navidrome/navidrome/commit/9b3bdc8a8) by [@deluan](https://github.com/deluan))

- Scanner:
  - Handle cross-library relative paths in playlists. ([#4659](https://github.com/navidrome/navidrome/pull/4659) by [@deluan](https://github.com/deluan))
  - Defer artwork PreCache calls until after transaction commits. ([67c4e2495](https://github.com/navidrome/navidrome/commit/67c4e2495) by [@deluan](https://github.com/deluan))
  - Specify exact table to use for missing mediafile filter. ([#4689](https://github.com/navidrome/navidrome/pull/4689) by [@kgarner7](https://github.com/kgarner7))
  - Refactor legacyReleaseDate logic and add tests for date mapping. ([d57a8e6d8](https://github.com/navidrome/navidrome/commit/d57a8e6d8) by [@deluan](https://github.com/deluan))

- Server:
  - `Lastfm.ScrobbleFirstArtistOnly` also only scrobbles the first artist of the album. ([#4762](https://github.com/navidrome/navidrome/pull/4762) by [@maya-doshi](https://github.com/maya-doshi))
  - Log warning when no config file is found. ([142a3136d](https://github.com/navidrome/navidrome/commit/142a3136d) by [@deluan](https://github.com/deluan))
  - Retry insights collection when no admin user available. ([#4746](https://github.com/navidrome/navidrome/pull/4746) by [@deluan](https://github.com/deluan))
  - Improve error message for encrypted TLS private keys. ([#4742](https://github.com/navidrome/navidrome/pull/4742) by [@deluan](https://github.com/deluan))
  - Apply library filter to smart playlist track generation. ([#4739](https://github.com/navidrome/navidrome/pull/4739) by [@deluan](https://github.com/deluan))
  - Prioritize artist base image filenames over numeric suffixes. ([bca76069c](https://github.com/navidrome/navidrome/commit/bca76069c) by [@deluan](https://github.com/deluan))
  - Prefer `cover.jpg` over `cover.1.jpg`. ([#4684](https://github.com/navidrome/navidrome/pull/4684) by [@deluan](https://github.com/deluan))
  - Ignore artist placeholder image in LastFM. ([353aff2c8](https://github.com/navidrome/navidrome/commit/353aff2c8) by [@deluan](https://github.com/deluan))

- Plugins:
  - Avoid Chi RouteContext pollution by using http.NewRequest. ([#4713](https://github.com/navidrome/navidrome/pull/4713) by [@deluan](https://github.com/deluan))

## New Contributors

- [@floatlesss](https://github.com/floatlesss) made their first contribution in [#4750](https://github.com/navidrome/navidrome/pull/4750)
- [@maya-doshi](https://github.com/maya-doshi) made their first contribution in [#4762](https://github.com/navidrome/navidrome/pull/4762)
- [@rendergraf](https://github.com/rendergraf) made their first contribution in [#4632](https://github.com/navidrome/navidrome/pull/4632)
- [@zacaj](https://github.com/zacaj) made their first contribution in [#4660](https://github.com/navidrome/navidrome/pull/4660)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.58.5...v0.59.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.58.5 - 2025-11-09
Source: https://github.com/navidrome/navidrome/releases/tag/v0.58.5

This release focuses on stability improvements and bug fixes, with several important fixes for UI themes, translations, database operations, and scanner functionality. Notable improvements include fixes for ARM64 crashes, playlist sorting, and new Bosnian translation.

## Added

- UI Features:
  - Add Genre column as optional field in playlist table view. ([aff9c7120](https://github.com/navidrome/navidrome/commit/aff9c7120) by [@deluan](https://github.com/deluan))
  - Add new Bosnian translation. ([#4399](https://github.com/navidrome/navidrome/pull/4399) by [@MuxBH28](https://github.com/MuxBH28))

- Subsonic API:
  - Implement indexBasedQueue extension for better queue management. ([#4244](https://github.com/navidrome/navidrome/pull/4244) by [@kgarner7](https://github.com/kgarner7))
  - Populate Folder field with user's accessible library IDs. ([94d2696c8](https://github.com/navidrome/navidrome/commit/94d2696c8) by [@deluan](https://github.com/deluan))

- Insights:
  - Detecting packaging method. ([#3841](https://github.com/navidrome/navidrome/pull/3841) by [@mintsoft](https://github.com/mintsoft))

## Changed

- Scanner:
  - Optimize update artist's statistics using normalized media_file_artists table. ([#4641](https://github.com/navidrome/navidrome/pull/4641) by [@deluan](https://github.com/deluan))

## Fixed

- UI:
  - Resolve transparent dropdown background in Ligera theme. ([#4665](https://github.com/navidrome/navidrome/pull/4665) by [@deluan](https://github.com/deluan))
  - Fix Ligera theme's RaPaginationActions contrast. ([0bdd3e6f8](https://github.com/navidrome/navidrome/commit/0bdd3e6f8) by [@deluan](https://github.com/deluan))
  - Fix color of MuiIconButton in Gruvbox Dark theme. ([#4585](https://github.com/navidrome/navidrome/pull/4585) by [@konstantin-morenko](https://github.com/konstantin-morenko))
  - Correct track ordering when sorting playlists by album. ([#4657](https://github.com/navidrome/navidrome/pull/4657) by [@deluan](https://github.com/deluan))
  - Allow scrolling in play queue by adding delay. ([#4562](https://github.com/navidrome/navidrome/pull/4562) by [@pca006132](https://github.com/pca006132))
  - Fix Playlist Italian translation. ([#4642](https://github.com/navidrome/navidrome/pull/4642) by [@nagiqui](https://github.com/nagiqui))
  - Update Galician, Dutch, Thai translations from POEditor. ([#4416](https://github.com/navidrome/navidrome/pull/4416) by [@deluan](https://github.com/deluan))
  - Update Korean translation. ([#4443](https://github.com/navidrome/navidrome/pull/4443) by [@DDinghoya](https://github.com/DDinghoya))
  - Update Traditional Chinese translation. ([#4454](https://github.com/navidrome/navidrome/pull/4454) by [@york9675](https://github.com/york9675))
  - Update Chinese simplified translation. ([#4403](https://github.com/navidrome/navidrome/pull/4403) by [@yanggqi](https://github.com/yanggqi))
  - Update Deutsch, Galego, Italiano translations. ([#4394](https://github.com/navidrome/navidrome/pull/4394) by [@fuxii](https://github.com/fuxii))

- Scanner:
  - Restore basic tag extraction fallback mechanism for improved metadata parsing. ([#4401](https://github.com/navidrome/navidrome/pull/4401) by [@deluan](https://github.com/deluan))

- Server:
  - Album statistics not updating after deleting missing files. ([#4668](https://github.com/navidrome/navidrome/pull/4668) by [@deluan](https://github.com/deluan))
  - Qualify user id filter to avoid ambiguous column. ([#4511](https://github.com/navidrome/navidrome/pull/4511) by [@deluan](https://github.com/deluan))
  - Enable multi-valued releasetype in smart playlists. ([#4621](https://github.com/navidrome/navidrome/pull/4621) by [@deluan](https://github.com/deluan))
  - Handle UTF BOM in lyrics and playlist files. ([#4637](https://github.com/navidrome/navidrome/pull/4637) by [@deluan](https://github.com/deluan))
  - Slice share content label by UTF-8 runes. ([#4634](https://github.com/navidrome/navidrome/pull/4634) by [@beer-psi](https://github.com/beer-psi))
  - Update wazero dependency to resolve ARM64 SIGILL crash. ([#4655](https://github.com/navidrome/navidrome/pull/4655) by [@deluan](https://github.com/deluan))

- Database:
  - Make playqueue position field an integer. ([#4481](https://github.com/navidrome/navidrome/pull/4481) by [@kgarner7](https://github.com/kgarner7))

- Docker:
  - Use standalone wget instead of the busybox one. ([#4473](https://github.com/navidrome/navidrome/pull/4473) by [@daniele-athome](https://github.com/daniele-athome))

## New Contributors

- [@konstantin-morenko](https://github.com/konstantin-morenko) made their first contribution in [#4585](https://github.com/navidrome/navidrome/pull/4585)
- [@nagiqui](https://github.com/nagiqui) made their first contribution in [#4642](https://github.com/navidrome/navidrome/pull/4642)
- [@beer-psi](https://github.com/beer-psi) made their first contribution in [#4634](https://github.com/navidrome/navidrome/pull/4634)
- [@fuxii](https://github.com/fuxii) made their first contribution in [#4394](https://github.com/navidrome/navidrome/pull/4394)
- [@daniele-athome](https://github.com/daniele-athome) made their first contribution in [#4473](https://github.com/navidrome/navidrome/pull/4473)
- [@pca006132](https://github.com/pca006132) made their first contribution in [#4562](https://github.com/navidrome/navidrome/pull/4562)
- [@MuxBH28](https://github.com/MuxBH28) made their first contribution in [#4399](https://github.com/navidrome/navidrome/pull/4399)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.58.0...v0.58.5

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.58.0 - 2025-07-28
Source: https://github.com/navidrome/navidrome/releases/tag/v0.58.0

# Navidrome v0.58.0 Release Notes

Navidrome v0.58.0 introduces [**Multi-library Support**](https://www.navidrome.org/docs/usage/multi-library/), a major architectural enhancement that enables users to organize and manage multiple music collections with proper permission controls and complete UI integration. This long-requested feature allows you to create separate libraries for different music collections (e.g., personal music, family music, audiobooks) while maintaining proper access controls and data isolation.

For full documentation on how to use it, see the new [Multi-library](https://www.navidrome.org/docs/usage/multi-library/) page in the documentation website.

## ⚠️ Important

### Full Scan

Although this release does not force a full scan on upgrade, you should do it as soon as possible. This is because the multi-library changes affect the move/rename/retag detection and can potentially make you lose annotations (stars, playcounts, playlist references). During the full scan, it will duplicate all your albums, but that's expected. It will remove the duplicates at the end of the scan.

### Database Migration Warning

**This release includes database schema changes that are NOT reversible by simply downgrading to a previous version of Navidrome.**

### Before installing this version:

1. **BACKUP YOUR DATABASE** - Create a complete backup of your `navidrome.db` file
2. **TEST ON A COPY FIRST** - If possible, test this version on a copy of your data before upgrading your main installation

### If you need to rollback:

- Stop Navidrome
- Restore your database backup
- Reinstall the previous version

## Added

### Multi-Library Support

#### Create and manage multiple music libraries with separate music folders. ([#4181](https://github.com/navidrome/navidrome/pull/4181) by [@deluan](https://github.com/deluan))

- **Library-aware permission system**: Users can be assigned access to specific libraries with proper data isolation.
- **Admin interface for library management**: Complete CRUD operations for libraries including creation, editing, and deletion.
- **Library selector in UI**: Users can switch between accessible libraries using the sidebar library selector.
- **Per-library statistics**: Artist and tag statistics are now calculated per library with proper counting.
- **Cross-library playlist support**: Playlists can contain songs from multiple libraries, filtered by user access.

### UI Features

- **Hindi language translation**: Complete Hindi language support for the user interface. ([#4390](https://github.com/navidrome/navidrome/pull/4390) by [@nerkoux](https://github.com/nerkoux))
- **Activity panel improvements**: Reset activity panel error icon to normal state when clicked. ([#4379](https://github.com/navidrome/navidrome/pull/4379) by [@deluan](https://github.com/deluan))
- **Translation updates**: Updated Polish translations. ([#4384](https://github.com/navidrome/navidrome/pull/4384) by [@deluan](https://github.com/deluan))
- **Translation updates**: Updated Danish, German, Greek, Spanish, Finnish, French, Indonesian, Russian, Slovenian, Swedish, Turkish, Ukrainian translations. ([#4326](https://github.com/navidrome/navidrome/pull/4326) by [@deluan](https://github.com/deluan))
- **Translation updates**: Updated Hungarian translations. ([#4375](https://github.com/navidrome/navidrome/pull/4375) by [@ChekeredList71](https://github.com/ChekeredList71) and [#4291](https://github.com/navidrome/navidrome/pull/4291) by [@ChekeredList71](https://github.com/ChekeredList71))
- **Translation updates**: Updated Basque translation. ([#4309](https://github.com/navidrome/navidrome/pull/4309) by [@xabirequejo](https://github.com/xabirequejo))

### Plugin Features

- **Plugin scheduler enhancement**: Add TimeNow function to SchedulerService for better plugin capabilities. ([#4337](https://github.com/navidrome/navidrome/pull/4337) by [@deluan](https://github.com/deluan))
- **Plugin insights**: Add plugin and multi-library information to insights endpoint. ([#4391](https://github.com/navidrome/navidrome/pull/4391) by [@deluan](https://github.com/deluan))

### API Features

- **Multi-library API support**: All Subsonic endpoints now respect library permissions with proper filtering. ([#4181](https://github.com/navidrome/navidrome/pull/4181) by [@deluan](https://github.com/deluan))
- **Enhanced search capabilities**: Search endpoints are library-aware and filter results by user access. ([#4181](https://github.com/navidrome/navidrome/pull/4181) by [@deluan](https://github.com/deluan))
- **Music folder endpoints**: Return user-accessible libraries through music folder API. ([#4181](https://github.com/navidrome/navidrome/pull/4181) by [@deluan](https://github.com/deluan))

## Changed

- **Agents logic streamlining**: Remove unnecessary caching and streamline metadata agents logic. ([#4298](https://github.com/navidrome/navidrome/pull/4298) by [@deluan](https://github.com/deluan))
- **Dependency updates**: Update Go dependencies to latest versions. ([#6722af50e](https://github.com/navidrome/navidrome/commit/6722af50e) by [@deluan](https://github.com/deluan))

## Fixed

### UI

- **Playlist menu interaction**: Prevent disabled "Show in Playlist" menu item from triggering actions. ([#4356](https://github.com/navidrome/navidrome/pull/4356) by [@deluan](https://github.com/deluan))
- **Year display**: Don't show year "0" in the interface. ([#3c1e5603d](https://github.com/navidrome/navidrome/commit/3c1e5603d) by [@deluan](https://github.com/deluan))
- **ReplayGain support**: Fix replaygain for Artist Radio and Top Songs. ([#4328](https://github.com/navidrome/navidrome/pull/4328) by [@deluan](https://github.com/deluan))

### Scanner

- **Apple Music playlists import**: Fix playlist import for songs with accented characters. ([#4385](https://github.com/navidrome/navidrome/pull/4385) by [@deluan](https://github.com/deluan))
- **Foreign key constraint errors**: Prevent errors in album participant insertion. ([#4373](https://github.com/navidrome/navidrome/pull/4373) by [@deluan](https://github.com/deluan))
- **Tag UpdateCounts errors**: Prevent foreign key constraint errors in tag UpdateCounts. ([#4370](https://github.com/navidrome/navidrome/pull/4370) by [@deluan](https://github.com/deluan))
- **Custom tag configuration**: Fix misleading custom tag split config log message. ([#be83d6895](https://github.com/navidrome/navidrome/commit/be83d6895) by [@deluan](https://github.com/deluan))
- **Lyrics tag parsing**: Properly handle both ID3 and aliased tags for lyrics. ([#4310](https://github.com/navidrome/navidrome/pull/4310) by [@kgarner7](https://github.com/kgarner7))
- **Cover art reading**: Read cover art from DSF, WavPack files and fix WMA test. ([#4296](https://github.com/navidrome/navidrome/pull/4296) by [@kgarner7](https://github.com/kgarner7))

### Server

- **URL path handling**: Improve URL path handling in local storage for special characters. ([#4378](https://github.com/navidrome/navidrome/pull/4378) by [@deluan](https://github.com/deluan))
- **Dockerfile typo**: Fix typo in Dockerfile. ([#4363](https://github.com/navidrome/navidrome/pull/4363) by [@emmmm](https://github.com/emmmm))

### Subsonic API

- **Genre search filtering**: Only use genre tag when searching by genre. ([#4361](https://github.com/navidrome/navidrome/pull/4361) by [@kgarner7](https://github.com/kgarner7))

### Plugins

- **Plugin warnings**: Silence plugin warnings and folder creation when plugins disabled. ([#4297](https://github.com/navidrome/navidrome/pull/4297) by [@deluan](https://github.com/deluan))
- **Metrics reporting**: Report metrics for all plugin types, not only MetadataAgents. ([#4303](https://github.com/navidrome/navidrome/pull/4303) by [@deluan](https://github.com/deluan))
- **Metrics improvements**: Add metrics on callbacks and improve plugin method calling. ([#4304](https://github.com/navidrome/navidrome/pull/4304) by [@deluan](https://github.com/deluan))
- **Reverse proxy authentication**: Don't log "no proxy IP found" when using Subsonic API in plugins with reverse proxy auth. ([#4388](https://github.com/navidrome/navidrome/pull/4388) by [@kgarner7](https://github.com/kgarner7))
- **Plugin initialization**: Correct error handling in plugin initialization. ([#4311](https://github.com/navidrome/navidrome/pull/4311) by [@deluan](https://github.com/deluan))
- **Race condition prevention**: Prevent race condition in plugin tests and manager registration. ([#9fcc99633](https://github.com/navidrome/navidrome/commit/9fcc99633) and [#adef0ea1e](https://github.com/navidrome/navidrome/commit/adef0ea1e) by [@deluan](https://github.com/deluan))
- **Error handling enhancement**: Enhance error handling in checkErr function. ([#1166a0fab](https://github.com/navidrome/navidrome/commit/1166a0fab) by [@deluan](https://github.com/deluan))
- **Discord Rich Presence documentation**: Fix README.md for Discord Rich Presence plugin. ([#4387](https://github.com/navidrome/navidrome/pull/4387) by [@Cristiandis](https://github.com/Cristiandis))

### Testing

- **MPV tests**: Fix MPV tests on systems without /bin/bash installed. ([#4302](https://github.com/navidrome/navidrome/pull/4302) by [@tebriel](https://github.com/tebriel))
- **Test cleanup**: Suppress console.log output in eventStream test and general test cleanup. ([#e8a3495c7](https://github.com/navidrome/navidrome/commit/e8a3495c7) and [#9f0059e13](https://github.com/navidrome/navidrome/commit/9f0059e13) by [@deluan](https://github.com/deluan))

### Code Quality

- **Typo fixes**: Fix typos in comments and logs. ([#4333](https://github.com/navidrome/navidrome/pull/4333) by [@bytesingsong](https://github.com/bytesingsong))
- **Function documentation**: Fix function name/description in comment. ([#4325](https://github.com/navidrome/navidrome/pull/4325) by [@bytetigers](https://github.com/bytetigers))
- **CSS cleanup**: Remove unused CSS class in SongContextMenu. ([#089dbe949](https://github.com/navidrome/navidrome/commit/089dbe949) by [@deluan](https://github.com/deluan))

## New Contributors

- [@nerkoux](https://github.com/nerkoux) made their first contribution in [#4390](https://github.com/navidrome/navidrome/pull/4390)
- [@bytesingsong](https://github.com/bytesingsong) made their first contribution in [#4333](https://github.com/navidrome/navidrome/pull/4333)
- [@bytetigers](https://github.com/bytetigers) made their first contribution in [#4325](https://github.com/navidrome/navidrome/pull/4325)
- [@Cristiandis](https://github.com/Cristiandis) made their first contribution in [#4387](https://github.com/navidrome/navidrome/pull/4387)
- [@tebriel](https://github.com/tebriel) made their first contribution in [#4302](https://github.com/navidrome/navidrome/pull/4302)
- [@emmmm](https://github.com/emmmm) made their first contribution in [#4391](https://github.com/navidrome/navidrome/pull/4391)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.57.0...v0.58.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.57.0 - 2025-07-01
Source: https://github.com/navidrome/navidrome/releases/tag/v0.57.0

A big thank you to all the contributors who made this release possible!

## Added

- **UI Features**:
  - Added "Artist Radio" and "Shuffle" options to the artist page. ([#4186](https://github.com/navidrome/navidrome/pull/4186) by [@deluan](https://github.com/deluan))
  - Added a "Play Artist's Top Songs" button. ([#4204](https://github.com/navidrome/navidrome/pull/4204) by [@deluan](https://github.com/deluan))
  - Added "Love" and "Rating" functionality to songs within a playlist view. ([#4134](https://github.com/navidrome/navidrome/pull/4134) by [@deluan](https://github.com/deluan))
  - New "Add to Playlist" dialog, with improved UX. ([#4156](https://github.com/navidrome/navidrome/pull/4156) by [@deluan](https://github.com/deluan))
  - Added a "Now Playing" panel for administrators to monitor active streams, with configurable `EnableNowPlaying` option (default true). ([#4209](https://github.com/navidrome/navidrome/pull/4209), [#4219](https://github.com/navidrome/navidrome/pull/4219) by [@deluan](https://github.com/deluan))
  - Added a context menu option to "Show in Playlist". ([#4139](https://github.com/navidrome/navidrome/pull/4139) by [@deluan](https://github.com/deluan))
  - Added RecentlyAddedByModTime support for tracks. ([#4046](https://github.com/navidrome/navidrome/pull/4046), [#4279](https://github.com/navidrome/navidrome/pull/4279) by [@deluan](https://github.com/deluan))
  - Added a configuration tab in the About dialog. ([#4142](https://github.com/navidrome/navidrome/pull/4142) by [@deluan](https://github.com/deluan))
- **Experimental Plugin Support**: Added experimental support for plugins, allowing for greater extensibility and customization. See details in the [PR description]((https://github.com/navidrome/navidrome/pull/3998))  ([#3998](https://github.com/navidrome/navidrome/pull/3998), [#4260](https://github.com/navidrome/navidrome/pull/4260) by [@deluan](https://github.com/deluan))
- **Scanner Accuracy**: Implemented folder hashing for smarter and more accurate quick scans, significantly improving detection of library changes. ([#4220](https://github.com/navidrome/navidrome/pull/4220) by [@deluan](https://github.com/deluan))
- **MBID Search**: Added functionality to search for albums, artists, and songs by their MusicBrainz ID (MBID). ([#4286](https://github.com/navidrome/navidrome/pull/4286) by [@deluan](https://github.com/deluan))
- **Smart Playlists**:
  - Added support for sorting smart playlists by multiple fields. ([#4214](https://github.com/navidrome/navidrome/pull/4214) by [@deluan](https://github.com/deluan))
  - Added support for MBIDs in smart playlists. ([`4096760bd`](https://github.com/navidrome/navidrome/commit/4096760b674c4e596ce24360478d5469d7d055d2) by [@deluan](https://github.com/deluan))
- **Deezer Agent**: Added a new agent to fetch artist images from the Deezer API. ([#4180](https://github.com/navidrome/navidrome/pull/4180) by [@bplaat](https://github.com/bplaat))
- **API Features**:
  - Added new endpoints to the native API for updating, clearing, and managing the play queue by index. ([#4210](https://github.com/navidrome/navidrome/pull/4210), [#4215](https://github.com/navidrome/navidrome/pull/4215) by [@deluan](https://github.com/deluan))
  - Added `main credit` stat to reflect only album artist/artist credit. ([#4268](https://github.com/navidrome/navidrome/pull/4268) by [@kgarner7](https://github.com/kgarner7))
- **Monitoring**: Added new Prometheus metrics to the Subsonic API and Plugins. ([#4266](https://github.com/navidrome/navidrome/pull/4266) by [@kgarner7](https://github.com/kgarner7))

## Changed

- **Docker**: Downgraded the Alpine base image in the Dockerfile to oldest supported version 3.19 for smaller images. ([`7928adb3d`](https://github.com/navidrome/navidrome/commit/7928adb3d) by [@deluan](https://github.com/deluan))
- **Dependencies**: Updated TagLib to version 2.1.1. ([#4281](https://github.com/navidrome/navidrome/pull/4281) by [@deluan](https://github.com/deluan))

## Fixed

- **UI**:
  - Fixed an issue where the playlist page was not resetting to page 1 when changing playlists. ([#4154](https://github.com/navidrome/navidrome/pull/4154) by [@strider-](https://github.com/strider-))
- **Scanner**:
  - Ensured that full scans always update the database. ([#4252](https://github.com/navidrome/navidrome/pull/4252) by [@deluan](https://github.com/deluan))
  - Fixed an issue where artist statistics were not refreshing during quick scans. ([#4269](https://github.com/navidrome/navidrome/pull/4269) by [@deluan](https://github.com/deluan))
- **Server**:
  - Fixed an issue to ensure a single play queue record is used per user. ([`f7e005a99`](https://github.com/navidrome/navidrome/commit/f7e005a99) by [@deluan](https://github.com/deluan))
  - Enhanced artist folder detection with directory traversal. ([#4151](https://github.com/navidrome/navidrome/pull/4151) by [@deluan](https://github.com/deluan))
- **Subsonic API**:
  - Fixed an issue where clearing a playlist's `comment` and `public` status was not working. ([#4258](https://github.com/navidrome/navidrome/pull/4258) by [@deluan](https://github.com/deluan))
  - Fixed `JukeboxRole` logic in `getUser` to respect `AdminOnly` setting. ([#4170](https://github.com/navidrome/navidrome/pull/4170) by [@deluan](https://github.com/deluan))
  - Fixed loading lyrics from external files when the embedded lyrics was empty. ([#4232](https://github.com/navidrome/navidrome/pull/4232) by [@wilywyrm](https://github.com/wilywyrm))
  - Fixed lyrics detection when the there are multiple instances of the same song. ([#4237](https://github.com/navidrome/navidrome/pull/4237) by [@kgarner7](https://github.com/kgarner7))
- **Database**:
  - Fixed an issue where dangling music entries were not being cleared after upgrading to recent versions (0.55+). ([#4262](https://github.com/navidrome/navidrome/pull/4262) by [@deluan](https://github.com/deluan))
  - Allow for nullable ReplayGain values. ([#4239](https://github.com/navidrome/navidrome/pull/4239) by [@kgarner7](https://github.com/kgarner7))
  - Auto clean-up annotation table when removing user. ([#4211](https://github.com/navidrome/navidrome/pull/4211) by [@kgarner7](https://github.com/kgarner7))
- **Jukebox**: Fixed issues with `mpv` command and template parsing, and ensured the `MusicFolder` is included. ([#4162](https://github.com/navidrome/navidrome/pull/4162) by [@deluan](https://github.com/deluan), [#4067](https://github.com/navidrome/navidrome/pull/4067) by [@patso23](https://github.com/patso23))

Note: For those waiting for the Multi-Library feature, it is still in progress and will be released in the next version. You can follow its development in the [Multi-Library PR](https://github.com/navidrome/navidrome/pull/4181). It is a complex feature that requires significant changes to the codebase, so it's taking a bit longer than expected. Thank you for your patience and continuous support!

## New Contributors
* @Keviannn made their first contribution in https://github.com/navidrome/navidrome/pull/4146
* @strider- made their first contribution in https://github.com/navidrome/navidrome/pull/4154
* @patso23 made their first contribution in https://github.com/navidrome/navidrome/pull/4067
* @wilywyrm made their first contribution in https://github.com/navidrome/navidrome/pull/4232
* @emmanuel-ferdman made their first contribution in https://github.com/navidrome/navidrome/pull/4234
* @bplaat made their first contribution in https://github.com/navidrome/navidrome/pull/4180

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.56.1...v0.57.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.56.1 - 2025-05-29
Source: https://github.com/navidrome/navidrome/releases/tag/v0.56.1

## Changelog

Quick fix for Artists not showing up in Subsonic clients, See #4140

### Bug fixes
* fa2cf362457166e25867f5f96b8452adb42f25b0: fix(subsonic): change role filter logic (@deluan) (#4140)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.56.0...v0.56.1

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!



## Changelog
### Bug fixes
* fa2cf362457166e25867f5f96b8452adb42f25b0: fix(subsonic): change role filter logic (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.56.0...v0.56.1

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.56.0 - 2025-05-28
Source: https://github.com/navidrome/navidrome/releases/tag/v0.56.0

We're excited to announce Navidrome v0.56.0, a major release packed with new features, important bug fixes, and significant improvements to the user experience. This release includes **81 commits** with contributions from our amazing community!

## 🔒 SECURITY UPDATES

- **SQL Injection Prevention**: Fixed potential SQL injection vulnerability in artist role filtering. CVE will be published soon - _@4rdr_ / _@caiocotts_ [(Advisory](https://github.com/navidrome/navidrome/security/advisories/GHSA-5wgp-vjxm-3x2r))
- **Transcoding Security**: Transcoding configuration changes are now restricted to admin users only - _@lujiefsi_ ([#4096](https://github.com/navidrome/navidrome/pull/4096)) [(Advisory](https://github.com/navidrome/navidrome/security/advisories/GHSA-f238-rggp-82m3))

## 🎉 Major New Features

### Missing Files Management

- **Remove All Missing Files**: New bulk action to clean up missing files from your library - _@deluan_ ([#4108](https://github.com/navidrome/navidrome/pull/4108))
- **Scanner.PurgeMissing Configuration**: New config option to automatically purge missing files during scans - _@deluan_ ([#4107](https://github.com/navidrome/navidrome/pull/4107))
- **Missing Artists**: Hide missing artists from the UI and Subsonic API, and add admin-only "missing" filters - _@deluan_ ([#4092](https://github.com/navidrome/navidrome/pull/4092))

### Playlist Enhancements

- **M3U File Downloads & Unified Export Logic**: Downloaded playlists now include M3U files for better compatibility with external players - _@deluan_
- **Playlist Cover Art**: Playlists now display their cover art in the UI - _@deluan_
- **Save Queue to Playlist**: Easily save your current playback queue as a new playlist - _@deluan_ ([#4110](https://github.com/navidrome/navidrome/pull/4110))

### Enhanced User Interface

- **Smooth Image Transitions**: Smooth transitions for album and artist artwork - _@deluan_ ([#4120](https://github.com/navidrome/navidrome/pull/4120))
- **Scan Progress & Status Improvements**: Real-time scan progress, error reporting, and elapsed time - _@deluan_ ([#4094](https://github.com/navidrome/navidrome/pull/4094), [#4115](https://github.com/navidrome/navidrome/pull/4115))
- **Sample Rate Display**: View sample rate information in the song info dialog - _@gqgs_ ([#3960](https://github.com/navidrome/navidrome/pull/3960))
- **Genre and Mood Fields**: Added genre and mood fields to the AlbumSongs component - _@deluan_
- **Internationalization Improvements**: Updated translations for [multiple languages](https://www.navidrome.org/docs/developers/translations/)

### Scanner and Metadata Improvements

- **Filesystem Lyrics Support (only for Subsonic clients)**: Support for reading lyrics (.lrc) directly from filesystem files - _@kgarner7_ ([#2897](https://github.com/navidrome/navidrome/pull/2897), [#3997](https://github.com/navidrome/navidrome/pull/3997))
- **Symlink Support**: New `Scanner.FollowSymlinks` option (default `true`)to allow disabling symbolic links following - _@deluan_ ([#4061](https://github.com/navidrome/navidrome/pull/4061))
- **ISRC Support**: Added ISRC (International Standard Recording Code) support for OpenSubsonic - _@deluan_ ([#4088](https://github.com/navidrome/navidrome/pull/4088))
- **Artist/AlbumArtist Filtering**: New filter options for media files - _@kgarner7_ ([#4001](https://github.com/navidrome/navidrome/pull/4001))
- **Scanner Optimizations**: Improved refresh performance and missing flag update logic - _@deluan_ ([#4059](https://github.com/navidrome/navidrome/pull/4059))

### Other Notable Features

- **Default Share Expiration**: New `DefaultShareExpiration` configuration option - _@caiocotts_ ([#4082](https://github.com/navidrome/navidrome/pull/4082))
- **Scrobble First Artist Only**: New option `Lastfm.ScrobbleFirstArtistOnly` to send only the first artist when scrobbling - _@deluan_ ([#4131](https://github.com/navidrome/navidrome/pull/4131))

## 🐛 Critical Bug Fixes

### Performance and Memory

- **Memory Leak Fix**: Resolved memory leak in cache warmer that could affect long-running instances - _@deluan_ ([#4095](https://github.com/navidrome/navidrome/pull/4095))

### Database and Data Integrity

- **User Deletion Fix**: Fixed issue preventing deletion of users who have shares - _@kgarner7_ ([#4098](https://github.com/navidrome/navidrome/pull/4098))
- **Smart Playlist Fixes**: Fixed numeric comparisons for float custom tags and albumtype handling - _@deluan_ ([#4116](https://github.com/navidrome/navidrome/pull/4116))

### Media Handling

- **Multi-disc Artwork**: Always select cover art from the first disc in multi-disc albums - _@deluan_ ([#3950](https://github.com/navidrome/navidrome/pull/3950))
- **AIFF/WMA Cover Art**: Fixed cover art detection for AIFF and WMA files - _@kgarner7_ ([#3996](https://github.com/navidrome/navidrome/pull/3996))
- **Track Ordering**: Albums now always order tracks by disc and track number correctly - _@deluan_ ([#3975](https://github.com/navidrome/navidrome/pull/3975))

### User Interface Fixes

- **Share Image Aspect**: Fixed share image aspect ratios by forcing square dimensions - _@kgarner7_ ([#4122](https://github.com/navidrome/navidrome/pull/4122))
- **UI Display Improvements**: Enhanced external link display, artist link rendering, and button styles - _@deluan_
- **Page Titles**: Updated titles for radios, shares and show pages - _@deluan_ ([#4128](https://github.com/navidrome/navidrome/pull/4128))


## 🔧 Technical Improvements

### Development and Build

- **Go 1.24.2**: Updated to Go version 1.24.2 - _@deluan_
- **Dependency Updates**: Updated both Go and JavaScript dependencies, including golangci-lint - _@deluan_ ([#3937](https://github.com/navidrome/navidrome/pull/3937))
- **Automated Dependency Updates**: eslint-config-prettier and golangci-lint-action updates - _@dependabot_ ([#4077](https://github.com/navidrome/navidrome/pull/4077), [#4035](https://github.com/navidrome/navidrome/pull/4035))
- **golangci-lint Integration**: Added automatic installation and improved Makefile setup - _@deluan_
- **Demo URLs Update**: Updated Makefile with new demo URLs - _@caiocotts_ ([#4080](https://github.com/navidrome/navidrome/pull/4080))

### Code Quality

- **External Metadata Refactoring**: Refactored external*metadata to external.Provider - *@deluan\_ ([#3903](https://github.com/navidrome/navidrome/pull/3903))
- **Documentation**: Added code guidelines, copilot instructions, and scanner overview - _@deluan_
- **Cleanup**: Removed unused files and improved code organization - _@deluan_

## 📚 Documentation and Developer Experience

- **Documentation Updates**: Added code guidelines, copilot instructions, and scanner overview - _@deluan_
- **Test Infrastructure**: Enhanced test reliability and added new test coverage - _@deluan_


**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.55.2...v0.56.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.55.2 - 2025-04-05
Source: https://github.com/navidrome/navidrome/releases/tag/v0.55.2

## Bugfix release
A few more bug fixes and improvements.

## Changelog
### New Features
* 1c691ac0e6d4b30feb0e491d1268988180877558: feat(docker): automatically loads a navidrome.toml file from /data, if available (@deluan)
* 57e0f6d3ea2212650c4716836d06fbc29d26405e: feat(server): custom ArtistJoiner config (#3873) (@deluan)
* 112ea281d94d75036f82a2e75d95e4f21da864a4: feat(ui): add Greek translation (#3892) (@Michatec)
* 339458041389219279f2519205c25d4dcc0e0940: feat(ui): add Norwegian translation (@deluan)
* 73eb0e254b190705e24285ff8badb0192963eadd: feat(ui): add mood column to Album and Song list views (#3925) (@deluan)
* 46a2ec0ba195183419e3836de7d2f41f96061d92: feat(ui): hide absolute paths from regular users (@deluan)
* 296259d781ff2ff12b9dbed3231164ad19fe4004: feat(ui): show bitDepth in song info dialog (@deluan)
### Bug fixes
* 55ce28b2c63599c38bd0eae066caa457b6605129: fix(bfr): force upgrade to read all folders. (#3871) (@deluan)
* ee2c2b19e95917dc20c1b086d2a90baccafdb232: fix(dockerfile): remove the healthcheck, it gives more headaches than benefits. (@deluan)
* 1ed893010756be1efbaac4dff52b29d56107d4a3: fix(msi): don't override custom ini config (#3836) (@mintsoft)
* be7cb59dc5255b845f491326ce936e7ab6165819: fix(scanner): allow disabling splitting with the `Tags` config option (#3869) (@deluan)
* b386981b7f06b00ab154ba2136d4a316c6a08558: fix(scanner): better log message when AutoImportPlaylists is disabled (@deluan)
* 3a0ce6aafa53f87b29e82ff526785215e41c86d8: fix(scanner): elapsed time for folder processing is wrong in the logs (@deluan)
* 2adb098f3232f4597f404ce9f5bdac7c3c5e26b5: fix(scanner): fix displayArtist logic (#3835) (@deluan)
* 491210ac1207239292181c31fdaf1b5b00fb48c2: fix(scanner): ignore NaN ReplayGain values (@deluan)
* cd552a55efc812a2bc9b3302125146f9a7171e66: fix(scanner): pass datafolder and cachefolder to scanner subprocess (@deluan)
* 3f9d17349594042997dd33835bf51552680b29ce: fix(scanner): support ID3v2 embedded images in WAV files (@deluan)
* 59ece403931373a085378537da904a5d162b488f: fix(server): better embedded artwork extraction with ffmpeg (#3860) (@deluan)
* 264d73d73e2169b2e865e123ec52997593ce6492: fix(server): don't break if the ND_CONFIGFILE does not exist (@deluan)
* f9081bbe6b0cd10c972592a936d07f9e41f90d11: fix(server): first user created should be admin, when using reverse proxy (#3920) (@deluan)
* d78c6f6a04df4f8c2b6758d0991c894e859852cc: fix(subsonic): ArtistID3 should contain list of AlbumID3 (@deluan)
* 212887214c823c72d90bef3501d75c38acb9f118: fix(ui): minor icon inconsistencies and "no missing files" translation (#3837) (@kgarner7)
* 651ce163c70fee1141b3d75aea289ca54655bb3e: fix(ui): sort playlist by `album_artist`, `bpm` and `channels` (@deluan)
* d331ee904b06fbc7ef4ecc54044f0f2ad3a61c9d: fix(ui): sort playlist by `year` (@deluan)
* 1e1dce92b6a2a508f35a30d8ff8ac60274a780ce: fix(ui): update Basque translation (#3864) (@xabirequejo)
* 63dc0e2062723171d2b54de3b7a232f5f6b6fb16: fix(ui): update Français, reorder translation according to en.json template (#3839) (@kalon33)
* c837838d58c03e7dc0ed6e24736623d7b3b277d4: fix(ui): update French, Polish, Turkish translations from POEditor (#3834) (@deluan)
* a057a680f1782de2080045ddbf711f5b68b0fe31: fix(ui): update Greek, Esperanto, Polish, Russian, Turkish translations from POEditor (#3894) (@deluan)
* 9e9465567d4e4cd1e18a09d99786e1c91ee64178: fix(ui): update Italian translations (#3885) (@matteo00gm)
* 2b84c574ba56882aaeea3b6bca69b7d94c04a7a4: fix: restore old date display/sort behaviour (#3862) (@deluan)
### Other work
* b04647309f6a32a19716ba4a9b0c4796b308b7f9: chore(deps): upgrade to Go 1.24.1 (#3851) (@deluan)
* 0147bb5f12a659daea8abeeee445788de25e4e04: chore(deps): upgrade viper to 1.20.0, add tests for the supported config formats (@deluan)
* 5ab345c83ed8af92f95e4131299d879b18a1f37f: chore(server): add more info to scrobble errors logs (#3889) (@deluan)
* e457f2130632aa745ef4942b7686792d36742ed1: chore(server): show square flag in resize artwork logs (@deluan)
* cf100c4eb422c63aca3121d541263c811bced527: chore(subsonic): update snapshot tests to use version 1.16.1 (@deluan)
* 1806552ef67994ddbf79ca35c223a1739bfb3a81: chore: remove more outdated TODOs (@deluan)
* 223e88d481b4b302b15bdccc464bf5615600e54f: chore: remove some BFR-related TODOs that are not valid anymore (@deluan)
* 88f87e6c4fb7ae805908fc39b62c0c3169e61416: chore: replace album placeholder (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.55.1...v0.55.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.55.1 - 2025-03-15
Source: https://github.com/navidrome/navidrome/releases/tag/v0.55.1

## Bugfix release

A bunch of bug fixes, and a couple of improvements.

Thanks you all for the feedback!

## Changelog
### New Features
* 2838ac36df72fefbe796e0fa88316ea6d7f106f9: feat(scanner): allow disabling tags with `Tags.<tag>.Ignore=true` (@deluan)
* beb768cd9cd00f01581fe190a345ccf8617950db: feat(server): add Role filters to albums (#3829) (@deluan)
### Bug fixes
* b952672877be6f927a0c0a44b84b3415e243fd13: fix(scanner): add back the Scanner.GenreSeparators as a deprecated option (@deluan)
* 226be78bf538b2bd025d4ad5b683d6368683c695: fix(scanner): full_text not being updated on scan (@deluan)
* 938c3d44ccb96c2f0f1751d2b07f8ae29c4f061c: fix(scanner): restore setsubtitle as discsubtitle for non-WMA (#3821) (@kgarner7)
* 5fb1db60314ee800cb6ead9a9f7100da3c206661: fix(scanner): watcher not working with relative MusicFolder (@deluan)
* 2a15a217deb49f6838bed6634f81c49e5a4f43da: fix(server): db migration does not work for MusicFolders ending with a trailing slash. (#3797) (@deluan)
* 5c67297dcef63bef4a52b506ebcc55d670f34867: fix(server): panic when logging tag type. Fix #3790 (@deluan)
* 5c0b6fb9b7363582e351f90e594ef5e17f5e50d9: fix(server): skip non-UTF encoding during the database migration. (#3803) (@deluan)
* ed1109ddb232184d69e655b72a2a44f9c1033e5b: fix(subsonic): fix albumCount in artists (#3827) (@kgarner7)
* 7c1387807567519e588c398ec94d74b3041fa1af: fix(subsonic): getRandomSongs with `genre` filter (@deluan)
* a28462a7abd2d4e26c4fc44ea51065ab8338922a: fix(ui): fix `make dev` (#3795) (@kgarner7)
* 70f536e04df0e7603a68ce1a9f7bb60c35873e4c: fix(ui): skip missing files in bulk operations (#3807) (@deluan)
* 0bb4b881e905a2ffa07aef1dbb7308a1ddae141d: fix(ui): update Español translation (#3805) (@RigleGit)
### Documentation updates
* 98808e4b6dd7c2f6af82cf1dbeeb847f67c47538: docs(scanner): clarifies the purpose of the mappings.yaml file for regular users (@deluan)
### Other work
* 422ba2284e4baa45ed939505b12fcd378e6e339a: chore(scanner): add logs to .ndignore processing (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.55.0...v0.55.1

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.55.0 - 2025-03-09
Source: https://github.com/navidrome/navidrome/releases/tag/v0.55.0

## Navidrome 0.55.0 - Big Refactor (BFR) Release Notes

### Overview
Navidrome 0.55.0 introduces the highly anticipated Big Refactor (BFR), significantly enhancing core functionalities,
and introducing robust new features. This release brings substantial improvements in handling file management and 
metadata usage and customization.

### New Features
- **Multiple Artists in Albums and Songs**: Navidrome now supports albums and tracks with multiple artists, allowing
  users to group tracks with different artists under a single album. This feature enhances the organization of
  compilation albums and multi-artist collaborations.

- **Contributors and Performers**: Composer, conductor, and other contributors can now be added to tracks, providing
  detailed information about the creators and performers involved in the music production process.

- **Album Versions**: Support for `ALBUMVERSION` tag has been added, enabling users to differentiate between standard
  releases, deluxe editions, remasters, and other versions of the same album. This feature enhances album categorization
  and provides a more comprehensive music library experience.

- **Multi-valued Tags**: Support for multi-valued tags has been improved, allowing users to store multiple values for
  any single tag. This feature enhances metadata flexibility and enables more detailed categorization.

- **Custom Tags**: Support for user-defined custom tags has been added, allowing enhanced metadata flexibility and
  personalized categorization. [Learn more](https://www.navidrome.org/docs/usage/customtags/).

- **Smart Playlists Enhancements**: Smart Playlists supports all newly added tags, including multiple artists,
  contributors, performers, and album versions, as well as custom tags. It also behaves better with multi-valued tags.
  [Learn more](https://www.navidrome.org/docs/usage/smartplaylists/).

- **Persistent IDs**: Tracks and albums now use persistent IDs (PIDs), ensuring stability in playlists, favorites,
  and external integrations, even if your files move or are renamed. PIDs can also be configured to change the way
  Navidrome disambiguates albums and tracks. It is now also possible to group albums by folder, 
  bay setting `PID.Album="folder"`. [Learn more](https://www.navidrome.org/docs/usage/pids/).

- **Scanner Improvements**: Optimized file scanning, with improved handling of file moves and retagging, "watcher" mode
  for real-time updates, resumable scans and enhanced performance during library updates.

- **Improved Handling of Missing Files**: Enhanced mechanisms for managing missing files ensure better accuracy and
  easier troubleshooting. [Learn more](https://www.navidrome.org/docs/usage/missing-files/).

- **Beginner-Friendly Tagging Guidelines**: A comprehensive tagging guide has been introduced to assist new users in
  properly tagging their music collections. [Learn more](https://www.navidrome.org/docs/usage/tagging-guidelines/).

### New configuration options

- `PID.Album`                      
- `PID.Track`                      
- `Scanner.Enabled`                
- `Scanner.Schedule`               
- `Scanner.WatcherWait`            
- `Scanner.ScanOnStartup`          
- `Subsonic.AppendSubtitle`        
- `Subsonic.ArtistParticipations`  
- `Subsonic.DefaultReportRealPath` 
- `Subsonic.LegacyClients`         
- `Tags`

Check the [Config Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation to learn more.

### Deprecated/Changed configuration options:
- `ScanSchedule` was renamed to `Scanner.Schedule`
- `Scanner.Extractor` was removed. `ffmpeg` extractor is not supported anymore and Navidrome will now always use TagLib for metadata extraction.
- `Scanner.GenreSeparators` was removed. Use `Tags.genre.Split` instead. Check the [Custom Tags][custom-tags] documentation for more information.
- `Scanner.GroupAlbumReleases` was removed. Use `PID.Album` instead.

Check the [Configuration Options](https://www.navidrome.org/docs/usage/configuration-options/) documentation for
more information.

### Breaking Changes
- Artist favourites and artist ratings will be lost after the upgrade.
- Albums may move around (change grouping), as the default disambiguation logic is slightly different than the previous version. If you want to keep the same behaviour as before, add this line to your configuration _before_ upgrading:
```toml
PID.Album = "album_legacy"
```
 or as env var
```shell
ND_PID_ALBUM=album_legacy
```

### Upgrade Instructions

1. **Backup Database**: Before upgrading, create a backup of your current Navidrome database.
2. **Stop Navidrome**: Ensure Navidrome is not running before proceeding.
3. **Replace Binary**: Download and replace the existing Navidrome binary with the latest version (0.55.0).
   If using docker, pull the `latest` image.
4. **Start Navidrome**: Restart Navidrome to automatically migrate the database schema. The upgrade process
   will trigger a full scan of your library, which may take some time depending on the size of your collection. While
   this full scan is in progress, please avoid using Navidrome, as the data will be unstable until the process finishes.
   **Please don't report any bugs until this full scan is complete (check the logs)**

For detailed discussions and comprehensive insights into this update, refer to
our [Big Refactor announcement](https://github.com/navidrome/navidrome/discussions/3676) and the original [BFR Pull Request](https://github.com/navidrome/navidrome/pull/2709)

We appreciate your ongoing support and feedback. Make sure you read the linked new documentation pages and enjoy the 
enhanced Navidrome experience!

## Changelog
### New Features
* c795bcfcf7471c244b0735e990fe8ccd0252d0c8: feat(bfr): Big Refactor: new scanner, lots of new fields and tags, improvements and DB schema changes (#2709) (@deluan)
* 453873fa26e057c984ed577f8aad36aeadb89fee: feat(insights): send scanner options (@deluan)
* c37583fa9f3c4068bf051b5f38f1567db3c1e85e: feat(server): create M3Us from shares (#3652) (@deluan)
* 21a5528f5ed789c05436476019326b49373ae2c2: feat(server): deprecate `Scanner.GroupAlbumReleases` config option (@deluan)
* 8ab2a11d227ded45be4d19e266c8eefc2675f4e7: feat(server): group Subsonic config options together (@deluan)
* dc4e091622ed41b1bea9f2bb2cf1aaf6e6c73beb: feat(server): make appending subtitle to song title configurable (@deluan)
* 74348a340f5e7692dcc0c3ccb55abbcfcf00443e: feat(server): new option to set the default for ReportRealPath on new players (@deluan)
* 637c909e9384e2787576cb3f9090a6224c62002f: feat(server): removed `GenreSeparator`, replaced with `Tag.Genre.Split` (@deluan)
* de37e0f720512496d6b7b972f362362063531f80: feat(server): rename ScanSchedule conf to Scanner.Schedule, for consistency (@deluan)
* f3cb85cb0da139789296ffb6ba7db5ff6b6f81b5: feat(server): warn users of ffmpeg extractor that it is not available anymore (@deluan)
* 57d3be8604014324013d7044ec1c5024b80452dc: feat(subsonic): rename AppendSubtitle conf to Subsonic.AppendSubtitle, for consistency (@deluan)
* 5869f7caaf6c2ac22800de6152d031730949a98c: feat(subsonic): set sortName for OS AlbumList (#3776) (@kgarner7)
* aee19e747cec38d8093f67a76df6fb699ea94ea8: feat(ui): Improve Artist Album pagination (#3748) (@kgarner7)
* f6eee65955040d9262951789796239fc9a6149c9: feat(ui): Show performer subrole(s) where possible (#3747) (@kgarner7)
* f34f15ba1c65351168470cc0cc45d84c8ced72a7: feat(ui): make need for refresh more visible when upgrading server (@deluan)
* 31e003e6f343ffd5f831e25425b9d4533bb07c43: feat(ui): use webp for login backgrounds (@deluan)
### Security updates
* 09ae41a2da66264c60ef307882362d2e2d8d8b89: sec(subsonic): authentication bypass in Subsonic API with non-existent username (@deluan)
### Bug fixes
* 36ed880e61ad45d89f1c5f3e04c18bebc3b1bf2c: fix(scanner): always refresh folder image time when adding first image (#3764) (@kgarner7)
* d4147c23303b07093c2495e01abbb716b979f207: fix(scanner): improve refresh artists stats query (@deluan)
* 9d86f63f15b64505d052cb75c78b34d2040602ac: fix(server): add logs to public image endpoint (@deluan)
* 8732fc7226bd6a2937a6f5b441b67e03c46bf1f3: fix(server): change log level for some unimportant messages (@deluan)
* 365df5220be27e343896e94028ba53f736f3b2db: fix(server): db migration not working when MusicFolder is a relative path (#3766) (@deluan)
* 15a3d2ca66b5270ed862837b47990053ad1eebe9: fix(server): disallow search engine crawlers in robots.txt (@deluan)
* 47e3fdb1b8e0ad795485a615dde7865c45e65dfb: fix(server): do not try to validate credentials if the request is canceled (#3650) (@deluan)
* 0c4c223127863fb743a18df397f7247eff1f342f: fix(server): import absolute paths in m3u (#3756) (@deluan)
* 0372339e1b24d80183f1407c3cd2eb03094493a3: fix(server): only build core.Agents once (@deluan)
* 1468a56808dcadfce9aee8fc24c4f55a95aeb457: fix(server): reduce SQLite "database busy" errors (#3760) (@deluan)
* a04167672caa116cd3f4fb372278124dcf64dd81: fix(server): remove misleading "Agent not available" warning. (@deluan)
* 5ad9f546b2b3404507b97a724444a21b74a8c990: fix(server): role filters in Smart Playlists. (@deluan)
* 20297c2aea89ba558a6f747048b02bf17b0e001e: fix(server): send artist mbids when scrobbling to ListenBrainz (@deluan)
* d6ec52b9d41f1812e7c525e4644c413104b566a0: fix(subsonic): check errors before setting headers for getCoverArt (@deluan)
* ee18489b8598caa4d13664598e36cf993f8031b8: fix(subsonic): don't return empty disctitles for a single disc album (@deluan)
* 98a681939056d5db1738a5ea11bcf0142dadaa44: fix(ui): disable bulk action buttons if transcoding edit is disabled (@deluan)
* 70487a09f4e202dce34b3d0253137f25402495d4: fix(ui): paginate albums in artist page when needed (@deluan)
* dd4802c0c6a9bc227f6652e9c67747c8fc2d5ecf: fix(ui): remove unused term (@deluan)
* 1c192d8a6daef05e269257f3665d7ea5ac3cbe90: fix(ui): replace bulk "delete" label with "remove" in playlists (@deluan)
* 6cc95d53a96d491bb1f02caa482b63f886117b0b: fix(ui): update Basque translation (#3666) (@xabirequejo)
* 3892f70c35356db6ca7fce0c3d162e5503c2da44: fix(ui): update Deutsch, Español, Euskara, Galego, Bahasa Indonesia, 日本語, Português, Pусский, Türkçe translations from POEditor (#3681) (@deluan)
* 195ae5600152f4ace84d6ef5f917adf49b5df5ee: fix(ui): Update Russian translation (#3678) (@mstefarov)
* b2b5c00331c9d89492fd46dcd626a6a6ea3f6483: fix(ui): update Finnish, Hungarian, Russian, Ukrainian translations from POEditor (#3780) (@deluan)
* 46a963a02ae6b3fe5e10e539178a5a8bd2a076c4: fix(ui): update Spanish translation (#3682) (@RTapeLoadingError)
* f9db449e7ee53ffcd3e19a80294de4c6dfabb134: fix(ui): update ไทย translations from POEditor (#3662) (@deluan)
* e467e32c06a94135109b22e7a061464a250c09b3: fix(ui): updated Hungarian translation for BFR (#3773) (@ChekeredList71)
* 657fe11f5327ff7a3cb6aa9308b0bb7c71eea5c6: fix: remove `Access-Control-Allow-Origin`. closes #3660 (@deluan)
### Build process updates
* 415660215862ca76780adbf3cb0b85a09cc4ac53: build(ci): show English names for changed languages in POEditor PRs (@deluan)
### Other work
* fac01ccecbe6fc97c45d143387ad45aee6922a02: chore(deps): bump Go dependencies (@deluan)
* 2171c445039da00d0441970dd4190c71dfa48752: chore(deps): bump JS dependencies (@deluan)
* a1a6047c372f3a378e8bc79743168a3d396367fb: chore(deps): bump Vite version (@deluan)
* efed7f1b40e51d28d944105f95e89aed5b02f0a6: chore(deps): bump go dependencies (@deluan)
* 0d42b9a4a5436f65142b97ba2619f411219785e7: chore(deps): bump more JS dependencies (@deluan)
* 5fa19f9cfa6ca6faa5490b1abcdb4addefdc8ae0: chore(server): add logs to begin/end transaction (@deluan)
* efab198d4ae686417f72086551cb5cb2b919d62e: test(server): validate play tracker participants, scrobble buffer (#3752) (@kgarner7)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.54.4...v0.55.0

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

[custom-tags]:          /docs/usage/customtags
[pids]:                 /docs/usage/pids
[cronspec]:             https://en.wikipedia.org/wiki/Cron#CRON_expression
[opensubsonic]:         https://opensubsonic.netlify.app/

### v0.54.5 - 2025-02-21
Source: https://github.com/navidrome/navidrome/releases/tag/v0.54.5

## This is an important security fix. Please update ASAP. 

Security Advisory: https://github.com/navidrome/navidrome/security/advisories/GHSA-c3p4-vm8f-386p

## Changelog
### Security updates
* 287079a9e409fb6b9708ca384d7daa7b5185c1a0: sec(subsonic): authentication bypass in Subsonic API with non-existent username (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.54.4...v0.54.5

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.54.4 - 2025-01-15
Source: https://github.com/navidrome/navidrome/releases/tag/v0.54.4

## Changelog
### New Features
* d60e83176ca797a2aa4d8d6027fc5eaf9057f4ec: feat(cli): support getting playlists via cli (#3634) (@kgarner7)
### Bug fixes
* 31799662706fedddf5bcc1a76b50409d1f91d327: fix(metrics): write system metrics on start (#3641) (@kgarner7)
* acce3c97d5dcf22a005a46d855bb1763a8bb8b66: fix(release): make binaries executable before packaging (@deluan)
* beff1afad7c639ddcd6c34b4ad8174ba8e3343da: fix(subsonic): make Share's lastVisited optional (@deluan)
* f1478d40f50e43384cad2a65b8f999df1b3e0c08: fix(ui): fix for typo in hu.json (#3635) (@ChekeredList71)
* 920fd53e582d09f66f10b55b1072e932296c7117: fix(ui): remove index.html from service worker cache after creating admin user (#3642) (@kgarner7)
* 73ccfbd8399024bffba65cf2dfbb558a3eb6e16f: fix(ui): update Türkçe translations from POEditor (#3636) (@deluan)
### Other work
* 537e2fc033b71a4a69190b74f755ebc352bb4196: chore(deps): bump go dependencies (@deluan)
* ba2623e3f18128db1946be84b0f4b51511a31ea1: chore(server): add more logs to backup (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.54.3...v0.54.4

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.54.3 - 2024-12-29
Source: https://github.com/navidrome/navidrome/releases/tag/v0.54.3

## Changelog
### Bug fixes
* 1eedee9086e5a61b9ef3c9d2402252bc6207e846: fix(insights): add more linux fs types (@deluan)
* 51eed74a0efd58a2062a502fe16e65bf6acfc47a: fix(release): change owner of cache to Navidrome user (#3599) (@kgarner7)
* 0299e488b5d28f08daf42eb02aa3d2fd03477d3a: fix(server): backup and restore issues from the cli (#3579) (@deluan)
* 630c3040805fa53d653ad8792d13991510659d76: fix(server): typo in backup prune message (#3582) (@whorfin)
* f0302525a700d801864c41cfbbe016ba5cf75f97: fix(server): use cancellable context instead of Sleep for initial insights delay (#3593) (@kgarner7)
* 734eb30ac5f0a370d332b836a096c2e6bfab7598: fix(ui): update Suomi, Polski, Türkçe translations from POEditor (#3592) (@deluan)
### Build process updates
* 0bebd396dfa143fc46df1041bcf7f2908ec1474a: build(ci): use the head commit sha in PR versions (@deluan)
### Other work
* 3942275689b3044de8fb68379f2fa3e78516ca88: chore(deps): bump github.com/andybalholm/cascadia from 1.3.2 to 1.3.3 (@deluan)
* 98b038c1fbc6b8b78b22a98923e167579a1b421f: chore(deps): upgrade golang.org/x/net (CVE-2024-45338) (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.54.2...v0.54.3

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.54.2 - 2024-12-21
Source: https://github.com/navidrome/navidrome/releases/tag/v0.54.2

## Changelog
### Bug fixes
* 99dfb832eb679d230f1b22d96edc86bf88055a7a: fix(insights): get Windows version (@deluan)
* c8f174ea8477047ea7c5c4165f0f5b376e367cc1: fix(server): change log level for some last.fm warnings (@deluan)
* 8880f6703585bb7eb7794a0b60383f3d75dddb76: fix(ui): update Español, Français, Svenska translations from POEditor (#3576) (@deluan)
* 972229d1e8a7bda984d9a1c7f0080ef6f1d2b598: fix(ui): update Hungarian translation (#3574) (@ChekeredList71)
### Build process updates
* d4dc8180a26e8d567c3edff4a9f959dcb758312e: build(ci): fix release version label and package names (#3573) (@deluan)
* 0b184893278620bb421a85c8b47df36900cd4df7: build(poeditor): change commit message for translation update PRs (@deluan)
### Other work
* 51c16aa69fa91cea4d00d648bbe1599a45e3533e: chore: add PikaPods to release notes (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.54.1...v0.54.2

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan), or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Host Navidrome on [PikaPods](https://www.pikapods.com/pods/navidrome) for a simple cloud solution.
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.54.1 - 2024-12-21
Source: https://github.com/navidrome/navidrome/releases/tag/v0.54.1

We are thrilled to announce the release of **Navidrome version 0.54.1**! This update introduces several new features, enhancements, and important bug fixes to elevate your music streaming experience. (Yes, ChatGPT is our new Public Relations intern 😄)

## 🔐 Important Security Bugfix

**JWT secrets are now stored encrypted in the Database**. A CVE Advisory will be published soon.

## 🎉 Noteworthy New Features

### 📊 Anonymous Usage Data Collection
As discussed with the community (in Discord and Reddit), Navidrome now includes **anonymous usage data collection** (opt-out) to help us understand how you interact with the application. This data assists in improving features and performance while ensuring your privacy is respected. For details on what is collected and how, read [this](https://www.navidrome.org/docs/getting-started/insights/). 

For the TL;DR opt-out instructions, set the new config option `EnableInsightsCollector` (or `ND_ENABLEINSIGHTSCOLLECTOR` env var) to `false` (but we really hope you consider leaving it enabled — your participation will be much appreciated).

### 🖥️ Enhanced Packaging Support
**New MSI Installer**: Thanks to @mintsoft for creating a MSI installer, for a smoother and more reliable installation process on Windows platforms.

**Linux Package Installer**: And thanks to @kgarner7, we now distribute `.deb` and `.rpm` packages for Navidrome, which automatically install it as a service on compatible Linux distributions.

**Apple Silicon Binaries**: We finally offer ARM builds for macOS, optimized for the Apple processors.

### 🔄 Native Backup and Restore
Introducing a **native automatic backup mechanism** (thanks again, @kgarner7), making it easier than ever to safeguard your music library. Check the backup options in the [configuration documentation](https://www.navidrome.org/docs/usage/configuration-options/). More documentation to follow.

### 🎨 Artists from Last.fm
Navidrome now also fetches **artist images directly from Last.fm**. No need to create a Spotify account anymore :)

### 🎧 User Interface Improvements
**Drag-and-Drop Playlists**: You can now **drag and drop song titles** from the player directly to the sidebar playlist, making playlist management more intuitive and efficient.

### 🌟 Navidrome Guru on Gurubase.io
We’ve partnered with [Gurubase.io](https://gurubase.io/) to bring you [Navidrome Guru](https://gurubase.io/g/navidrome). Now you can chat with an AI that is (almost) expert on Navidrome configuration and issues. More information is being added to it everyday, so it will only get better. Give it a try and let us what is missing and how it can improve.

### ⚙️ Other Improvements 

And as usual, lots of bug fix and improvements. For more details look at the complete changelog.

## Changelog
### New Features
* 8e2052ff95d5695a79f139793ae9b2bfeefe03f5: feat(Insights): add anonymous usage data collection (#3543) (@deluan)
* 9c3b4561652a15846993d477003e111f0df0c585: feat(build): MSI installer improvements (#3376) (@mintsoft)
* 8fb09e71b6c982a9650e352fdc2a665a687b368a: feat(server): get artist images from Last.fm (@deluan)
* 55730514ea59d5f1d0b8e3f8745569c29bdbf7b4: feat(server): provide native backup/restore mechanism  (#3194) (@kgarner7)
* 06c9c1e64a14d31d971339217d0940199b46d81f: feat(server): require explicitly enabling reverse proxy auth for unix sockets (#3062) (@crazygolem)
* 0a650de357babdcc8ce910fe37fee84acf4ed2fe: feat(subsonic): add MusicBrainz ID and Sort Name to getArtists (@kgarner7)
* 23bebe4e06124becf1000e88472ae71a6ca7de4c: feat(subsonic): getOpenSubsonicExtensions is now public (@deluan)
* 8b5af676474871508dc73ff4e60b625705ac3dfa: feat(subsonic): support OS clearing play queue (#3399) (@deluan)
* 0281d06b011d29962d210cdb0f11fb5c6197dabc: feat(ui): Allow drag-and-drop song title from player to sidebar playlist (#2435) (@Egor3f)
* a9334b7787bd4cfe18bb329654e28b0702004127: feat(ui): show user's lastAccess (#3342) (@deluan)
* 768160b05e9929bf5d82359b7768e67ffffeb9b6: feat: Windows MSI installer and service support (#3125) (@mintsoft)
* 9ae898d071e32cf56261f3b13a639fd01092c201: feat: add Navidrome Guru on Gurubase.io (#3491) (@kursataktas)
* cd0cf7c12be08d8035c038138d25e3f6431df021: feat: cache login background images (#3462) (@deluan)
### Bug fixes
* 851f54ea5741990d7df359a3f9df6fb7a91a084c: fix(ci): fix linux packages upload (#3569) (@deluan)
* 6bc4c0317f024fbc6cb8ce056e04fad567d9d2c7: fix(insights): better status (@deluan)
* 906ac635c296acacd9e560409c09236ca3d64aaa: fix(insights): check if running in a container (@deluan)
* 6c11649b06afdf0bc9b8303c8c791ae5aecc698c: fix(insights): fix issues and improve reports (#3558) (@deluan)
* 82633d7490df13b825a01164afe1be4f7d2d0a66: fix(playlists): make the m3u parser case-insensitive again #3410 (@caiocotts)
* 92a1f19271ded3cb363b228f0a850a7205e81cf4: fix(scanner): make activity panel update rate configurable (@deluan)
* 28668782c61b85f6f6f08ff7b57f7a8e2c8c08d0: fix(server): FFmpegPath can contain spaces (@deluan)
* 627417dae33eda27e1dcc3072bde832c2bb4061e: fix(server): add disc number to fake path. (@deluan)
* 8808eadddaa517ab58ce33a70d08f37b0ffdef0e: fix(server): allow extra spaces in transcoding commands (@deluan)
* 9cbdb20a318a49daf95888b1fd207d4d729b55f1: fix(server): don't try to save JWT if it fails to encrypt (@deluan)
* 7f030b0859653593fd2ac0df69f4a313f9caf9ff: fix(server): encrypt jwt secret at rest (@deluan)
* fcb5e1b80624ecb8b7e1d80656f799f0cb2b80f9: fix(server): fix case-insensitive sort order and add indexes to improve performance (#3425) (@deluan)
* 177a1f853f1e1fe55f2b951873a12c634fa851ce: fix(server): more race conditions when updating artist/album from external sources (@deluan)
* 2b0bfbd75addb2ba7480ef9e7398c64738c29614: fix(server): race condition when updating artist/album from external sources (@deluan)
* 3e47819f7abbc6e14409e855a9f1cbc62dc69e30: fix(server): reduce album placeholder image size by converting it to webp (@deluan)
* 3fda7445b02bc54302295d9a78bf604fdac641bc: fix(server): try to find proper embedded front cover - only for vorbis comments for now (#3348) (@deluan)
* b7285b28cf7118165dea732a4077ad53f800d0ac: fix(test): vitest was hanging due to vite-plugin-eslint plugin (@deluan)
* cbf5e3d51b27aa01b802e436272d5be9de713b78: fix(ui): PWA not updating properly in new Vite config (#3493) (@deluan)
* dcc84e29d962820efd219ec4e7d2ad1b50c6e022: fix(ui): Update Chinese (simplified) Translation (#3490) (@qx100)
* 32afe9698cc51e815939b0377dff3ba215b63274: fix(ui): completed the translation of zh-Hant and zh-Hans (#3450) (@york9675)
* 2d8507cfd72656609d3b38487dc6053f4090ed3d: fix(ui): don't hide Last.fm scrobble switch (#3561) (@deluan)
* 4f8cd5307cf5f387bbf14bd4647ef3324facc90f: fix(ui): fix play queue for play button and context menus (#3559) (@caiocotts)
* 1a36f06147628e3b1f976135c300d16305dc9371: fix(ui): service worker crashing on precacheAndRoute (#3528) (@kgarner7)
* 0232afd98d3d40f42a0bf3aed64f736bb0308666: fix(ui): service worker does not load new version of ui (#3402) (@deluan)
* 04f296cc734cd99707e9cb0060dbc9a4dee5e8c5: fix(ui): show last.fm api-key missing in a `FormHelperText` (@deluan)
* 0d520dea2d117e014979c44257b94d3e3713d292: fix(ui): update Basque (#3542) (@xabirequejo)
* de04393b47ff65acce629bb25b3aa77859cd1bcd: fix(ui): update German translation (#3345) (@Lokke)
* 640a734896fd255fce8b751c9465c4397413a0c0: fix(ui): update Hungarian translation (#3346) (@ChekeredList71)
* a358d107aaaa1143947a5708ca27d9e472c9e6c5: fix(ui): update Serbian translation  (#3361) (@eevan78)
* 3e7c4b6f70ea0e8b75912490e7e3585e4a86abd8: fix(ui): update Turkish, Galician and Polish translations from POEditor (#3426) (@deluan)
* 3713032f57eea19ffb2ce96bacb497e471b8f395: fix(ui): update translations from POEditor (#3349) (@deluan)
* 72a0f59be316df7e0b4c7be91a82e277552a55ac: fix(ui): update translations from POEditor (#3568) (@deluan)
* ae6499b941542964ed41743e4edd03f5ff50a7d3: fix: PRs should not try to push to docker (#3393) (@deluan)
* 16d1314a680bff39641e76f3b8f8e9f7c00f9020: fix: do not add nil filters (#3394) (@deluan)
* 943b456d3f3f34bd8b39c5a398c2862733f10fd9: fix: do not try to push to ghcr.io without proper permissions (#3395) (@deluan)
* 6c6223f2f9db2c8c253e0d40a192e3519c9037d1: fix: forcing transcoding when client does not specify transcoding options (#3455) (@deluan)
* ccce1c0f6dbff1497fb76b830f92654e1a386458: fix: pre-cache square images, or else they are not useful for the Album Grid (@deluan)
* 9c46e2b2622e7ed4fb3a068f92e98efe928fe0dd: fix: use docker buildx, as required by Linux (@deluan)
* 00c6a0ed1f3c7a27f3d3a027c4a2723b1f3f7fc4: fix: use target platform to build final image (#3397) (@deluan)
* bbb3182bc97605020af5b4a76efc58a3cf2a7b88: refactor(server): remove ffmpeg unused code (@deluan)
### Documentation updates
* 21dd04cb7db557f2d7e44c50f1b467fe04c8feec: docs: set org.opencontainers.image.source label in Dockerfile (#3564) (@dmarcoux)
### Build process updates
* af1add43121937cc0520e910b0b569c9cc09bd32: Revert "build: new pipeline, new way to cross-compile and build docker images locally. (#3383)" (@deluan)
* d9fa19dab32e2c177a18956dbf51c7c4934e0337: build(ci): bump goreleaser to 2.3.2 (@deluan)
* 9e5849e4dc9852f18cae5746f1ba647619054420: build(dependabot):  add docker configuration (@deluan)
* 69e2a6d6209487903dd8b6cb0119c9e1cfa2cf7d: build(netgo): make sure the project is always compiled with `netgo` build tag (#3428) (@deluan)
* fcdd30ba8fbba7ed296d6ab003396103481d5110: build(ui): migrate from CRA/Jest to Vite/Vitest (#3311) (@deluan)
* 154e13f7c910cbf429daef1c1049c3b75478d9c7: build: add packages for deb and rpm to release (#3202) (@kgarner7)
* 5f6a90e5aa66103d74397e89c0a3205995fdbf58: build: fix build on FreeBSD (#3403) (@jan666)
* b14c7906411b896f507181ac9e53c57b6920152a: build: new pipeline, new way to cross-compile and build docker images locally. (#3383) (@deluan)
* 214287e00dd64f31f6ab24b940f5d9e057a7c647: build: new pipeline, new way to cross-compile and build docker images locally. (#3388) (@deluan)
* 9d8c49750e7800208482bd11478cbda411ce4bbf: ci: ignore refactor commits in release notes (@deluan)
### Other work
* 297f72ff1a679d1308e7b733be649ab2795bdcf7: chore(deps): bump Alpine version (@deluan)
* 6e5eea980d35934f76516c23ed5ad404df26e352: chore(deps): bump Go dependencies (@deluan)
* faed2ea8d765f5b152ee3ad43e07dcf90f6bb51f: chore(deps): bump Go dependencies (@deluan)
* 181c29613f55c9e92370503b87d3ca5ce43d9fca: chore(deps): bump Go dependencies (@deluan)
* 2bb918f8a117cc3f527198e781b1becc13f6f6d5: chore(deps): bump Go dependencies (@deluan)
* 3671598121742c1263dd2818c55bb3e8cc89f519: chore(deps): bump Go dependencies (@deluan)
* 94bc1a1d4138572f38364f9313158d1bce1b1c0b: chore(deps): bump Go dependencies (@deluan)
* eab6aadc0f83f65cf6537e80e61de97907e88672: chore(deps): bump Go to 1.23.2 (@deluan)
* 6ff7ab52f4a62e65d59b6c6eb9b9f47eb976c43b: chore(deps): bump JS dependencies (@deluan)
* 1c0ebb946076a9c3ed018f1cb2c5ffc6135cff46: chore(deps): bump JS dependencies (@deluan)
* c952dc343afb7e9e64acaf1a1b64d87ac13a57cf: chore(deps): bump JS dependencies (@deluan)
* 44bc70b26953e896fd33fcad3ec854bb95d096df: chore(deps): bump JS dependencies (@deluan)
* 6040a502976a86db87096b5d64e4d7de9966cf72: chore(deps): bump alpine from 3.18 to 3.20 in /.github/workflows (#3326) (@dependabot[bot])
* dd48a23f92530646415c24f6c9ee9a29f61bcdee: chore(deps): bump github.com/unrolled/secure from 1.15.0 to 1.16.0 (#3327) (@dependabot[bot])
* 075a7e26404fab17ad4d67a81f5b38cf28b22d2d: chore(deps): bump go dependencies (@deluan)
* cf69df877a713608a2a67644dbbe9e05cebdb43b: chore(deps): bump js dependencies (@deluan)
* 270ae3549df165e7dd4b465e0ba2f6b2944aa954: chore(deps): bump peter-evans/create-pull-request from 6 to 7 (@deluan)
* bc3576e092597b2f3c9ef28483e892f17b2d81ae: chore(deps): bump prettier (@deluan)
* ed3ab5385dd867fb0394c95dcce8aa8bfd7f5551: chore(deps): bump rollup from 2.79.1 to 2.79.2 in /ui (@deluan)
* a9b301dfc50910b0ab426cd40a03cd163c111725: chore(deps-dev): bump @testing-library/jest-dom in /ui (#3418) (@dependabot[bot])
* 936af2d895e34bab6c675bcde8204ed6e855c020: chore(deps-dev): bump @types/node from 22.6.1 to 22.7.4 in /ui (#3335) (@dependabot[bot])
* bc4aa55de3cce310ef14f1e33d627a06a53600cd: chore(deps-dev): bump @types/node from 22.7.4 to 22.7.5 in /ui (#3378) (@dependabot[bot])
* b86a69567d25f1390dda04972b6cb3d49d804000: chore(deps-dev): bump @types/node from 22.7.6 to 22.7.7 in /ui (#3417) (@dependabot[bot])
* 67474b776cf01f9b15eea05b3e9b49fb0211d63c: chore(deps-dev): bump @vitejs/plugin-react from 4.3.2 to 4.3.3 in /ui (#3415) (@dependabot[bot])
* b2eb5330826177978770a278ba617ac430878f7f: chore(deps-dev): bump @vitejs/plugin-react-swc in /ui (#3339) (@dependabot[bot])
* fd81039f1b76db2f082766d82c6bd1ab73c51aa1: chore(deps-dev): bump @vitest/coverage-v8 from 2.1.1 to 2.1.3 in /ui (#3379) (@dependabot[bot])
* 15b2dc6b486acb7938b6060aad8449b039a3409b: chore(deps-dev): bump eslint-plugin-jsx-a11y in /ui (#3416) (@dependabot[bot])
* 5e8085bf3ce85a3bf7b46065585449c53593ca10: chore(deps-dev): bump eslint-plugin-react from 7.36.1 to 7.37.0 in /ui (#3334) (@dependabot[bot])
* ff79ac4336b6d6a5ded313539381e83d2d1c715f: chore(deps-dev): bump eslint-plugin-react from 7.37.0 to 7.37.1 in /ui (#3362) (@dependabot[bot])
* 8d37781a47d22a5da6cb2ac550afa29aeaca68c5: chore(deps-dev): bump eslint-plugin-react-hooks in /ui (#3381) (@dependabot[bot])
* 1c48a5575920ca66fc19e08ca0579f4b939ad748: chore(deps-dev): bump eslint-plugin-react-refresh in /ui (#3419) (@dependabot[bot])
* a6fb7fd705e337f7d3b5fda162da8950f8233964: chore(deps-dev): bump typescript from 5.6.2 to 5.6.3 in /ui (#3380) (@dependabot[bot])
* b1c18a428bea161c9abc31fa3a4fadf068a292e3: chore(deps-dev): bump vite from 5.4.7 to 5.4.8 in /ui (#3340) (@dependabot[bot])
* 6ec6ac1595e7b3ce77bf18ffe9fbdbdceaddd859: chore(deps-dev): bump vite from 5.4.8 to 5.4.9 in /ui (#3382) (@dependabot[bot])
* 1fac9cc3ee2c4168f96e582b941c46b63cd270a2: chore: add poeditor logo to readme (#3329) (@deluan)
* 054946dc42304edbbc25b64f602da43998cced57: chore: update sanitize with updated diacritics (@deluan)
* 97c06aba1a49cb51836aa73227c175deafada405: perf(server): add index for sort tags. (@deluan)
* 3982ba725883e71d4e3e618c61d5140eeb8d850a: revert: separation of write and read DBs (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.53.3...v0.54.1

## Helping out

This release was only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan) or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!

### v0.53.3 - 2024-09-27
Source: https://github.com/navidrome/navidrome/releases/tag/v0.53.3

## Changelog
### Bug fixes
* 76614b8f1611731ab222fb907ebd47ac34e53528: fix(scanner): update lib.LastScanAt on each rescan (#3313) (@deluan)
* 5be73d404f897892b4fad98248c52d1eabd73e7a: fix(server): allow changing local login background url (@deluan)
* 13af8ed43ac42cfbcc19588c39ad0e65c7733bc6: fix(server): preserve m3u file order on import (#3314) (@kgarner7)
* 80acfc103f72ed810014713a96e7e807a8e0bc19: fix(server): throttle events sent to UI when scanning. Relates to #1511 (@deluan)
* d31952f46941adfa692525066d62474a16c64f00: fix(ui): avoid invalid requests after logoff (@deluan)
* 782cd26b3dbcff06cd2eb3a9b71c1d67c4b74913: fix(ui): save play mode for player (#3315) (@kgarner7)
* 32d2d7c15b64d1749ab543659ddc4e17fd52deae: fix(ui): update Basque translation (#3306) (@xabirequejo)
* 1fa245d141852d26837acd1c7fcf9dca0bd36174: fix(ui): update Swedish translation (#3316) (@andylundqvist)
### Other work
* 84dc10529d3194505b173c582e3015dc9c47f414: chore(deps): bump github.com/prometheus/client_golang from 1.20.3 to 1.20.4 (#3301) (@dependabot[bot])
* 6031d97c9da58a6b4c54f74e6d674d7cb07c6683: chore(deps): bump rollup from 2.79.1 to 2.79.2 in /ui (#3319) (@dependabot[bot])
* 24d911744e606b7cb5bbf3d2ccd4f56df1db8747: chore(deps): bump github.com/pressly/goose/v3 from 3.22.0 to 3.22.1 (#3302) (@dependabot[bot])
* 825cbcbf5380a487bcbab93b5a7d2b3b1673774c: chore(readme): reddit badge is working again. (@deluan)
* 669c8f4c49a7ef51ac9a53c725097943f67219eb: refactor(server): replace RangeByChunks with Go 1.23 iterators (#3292) (@deluan)
* 10a1b5faf88289a6e2e236b20cbd28c0e0a70eaf: test(scanner): remove redundant fixture file (@deluan)

**Full Changelog**: https://github.com/navidrome/navidrome/compare/v0.53.2...v0.53.3

## Helping out

This release is only possible thanks to the support of some **awesome people**!

Want to be one of them?
You can [sponsor](https://github.com/sponsors/deluan), pay me a [Ko-fi](https://ko-fi.com/deluan) or [contribute with code](https://www.navidrome.org/docs/developers/).

## Where to go next?

* Read installation instructions on our [website](https://www.navidrome.org/docs/installation/).
* Reach out on [Discord](https://discord.gg/xh7j7yF), [Reddit](https://www.reddit.com/r/navidrome/) and [Twitter](https://twitter.com/navidrome)!