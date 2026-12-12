# Mastodon upstream notes

Fetched 2026-12-12T20:26:35.078Z. Cite the Source URL of the section you used, never this file.

## https://github.com/mastodon/mastodon

### v5.0.1 - 2026-12-10
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.1

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

This release features various bugfixes and a few user interface tweaks. We are aware that there is more to do, and we are working on it.

### Security

- Fix open redirect ([GHSA-38fc-4fgh-83hr](https://github.com/mastodon/mastodon/security/advisories/GHSA-38fc-4fgh-83hr), low severity, #42218 by @ClearlyClaire)
- Update dependencies

### Addded

- Add vendored file for VCDI 2.0 JSON-LD context (#42144 by @ClearlyClaire)

### Fixed

- Fix missing navigation link to Wrapstodon (#42256 by @ChaosExAnima)
- Fix single-column width limit not applying to menu items (#42034 by @mjankowski)
- Fix account handles appearing reversed in right-to-left languages (#42143 by @ijeffreyboyi-dot)
- Fix non-functional users being allowed to change quote interaction policies and revoke existing quotes (#42215 and #42231 by @ClearlyClaire and @RealThanhNguyxn)
- Fix mascot overlaping with controls in standalone composer (#42208 by @ChaosExAnima)
- Fix content warning/filter toggle keyboard shortcut (`x`) (#42213 by @ChaosExAnima)
- Fix inserting emojis in empty profile fields (#42207 by @ChaosExAnima)
- Fix profile field values suggested length limit being used as a hard limit (#42199 by @mjankowski)
- Fix conversations not always being sorted consistently (#42073 by @ChaosExAnima)
- Fix lost focus after mobile menu actions (#42182 by @rollecode)
- Fix the link to view all followed tags (#42179 by @CyberTailor)
- Fix `recommended` label in form component (#42120 by @mjankowski)
- Fix error when Redis password or username contains `/`, `?` or `#` (#42142 by @ClearlyClaire)
- Fix "0 unread" count on notifications page when "Mark as read" is available (#42141 by @diondiondion)
- Fix boost menu not allowing quote of posts received through public timeline streaming (#42096 by @FFederi)
- Fix some buttons shifting slightly when loading (#42119 by @diondiondion)
- Fix page scrolling to top when opening inline search (#42110 by @diondiondion)
- Fix invisible navigation sidebar on iPad Mini (#42105 and #42118 by @diondiondion)
- Fix long e-mail addresses overflowing in about page (#42076 by @mjankowski)

### Changed

- Change alt text modal to autofocus text entry (#42241 by @ChaosExAnima)
- Change icon and label of the “Share” button when it offers copying (#42190 by @ChaosExAnima)
- Change order of moderation/administration sidebar links and add them to the collapsed sidebar (#42140 by @ClearlyClaire)
- Change keyboard shortcuts (`/` or `s`) to open inline search (#42117 by @diondiondion)

## Upgrade notes

To get the code for v5.0.1, use `git fetch && git checkout v5.0.1`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v5.0.0.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 5.0.0.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [5.0.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v5.0.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.7.8 - 2026-12-10
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.8

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix open redirect ([GHSA-38fc-4fgh-83hr](https://github.com/mastodon/mastodon/security/advisories/GHSA-38fc-4fgh-83hr), low severity, #42218 by @ClearlyClaire)
- Update dependencies

### Addded

- Add vendored file for VCDI 2.0 JSON-LD context (#42144 by @ClearlyClaire)
- Add forwarding of activities with FEP-8b32 Object Integrity Proofs (#41856 by @ClearlyClaire)

### Fixed

- Fix non-functional users being allowed to change quote interaction policies and revoke existing quotes (#42215 and #42231 by @ClearlyClaire and @RealThanhNguyxn)

## Upgrade notes

To get the code for v4.7.8, use `git fetch && git checkout v4.7.8`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.7.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.14 - 2026-12-10
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.14

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix open redirect ([GHSA-38fc-4fgh-83hr](https://github.com/mastodon/mastodon/security/advisories/GHSA-38fc-4fgh-83hr), #42218 by @ClearlyClaire)
- Update dependencies

### Addded

- Add vendored file for VCDI 2.0 JSON-LD context (#42144 by @ClearlyClaire)

### Fixed

- Fix non-functional users being allowed to change quote interaction policies and revoke existing quotes (#42215 and #42231 by @ClearlyClaire and @RealThanhNguyxn)

## Upgrade notes

To get the code for v4.6.14, use `git fetch && git checkout v4.6.14`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.13.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.24 - 2026-12-10
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.24

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.5 until 2027-02-20, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix open redirect ([GHSA-38fc-4fgh-83hr](https://github.com/mastodon/mastodon/security/advisories/GHSA-38fc-4fgh-83hr), #42218 by @ClearlyClaire)
- Update dependencies

### Addded

- Add vendored file for VCDI 2.0 JSON-LD context (#42144 by @ClearlyClaire)

### Fixed

- Fix non-functional users being allowed to change quote interaction policies and revoke existing quotes (#42215 and #42231 by @ClearlyClaire and @RealThanhNguyxn)

## Upgrade notes

To get the code for v4.5.24, use `git fetch && git checkout v4.5.24`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.23.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.4.31 - 2026-12-10
Source: https://github.com/mastodon/mastodon/releases/tag/v4.4.31

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.4 until 2026-12-17, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix open redirect ([GHSA-38fc-4fgh-83hr](https://github.com/mastodon/mastodon/security/advisories/GHSA-38fc-4fgh-83hr), #42218 by @ClearlyClaire)
- Update dependencies

## Upgrade notes

To get the code for v4.4.31, use `git fetch && git checkout v4.4.31`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.4.1:

- Ruby: 3.2 or newer
- PostgreSQL: 13 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 6.2 or newer
- Node: 20 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.4.30.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.4.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.4.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v5.0.0 - 2026-12-02
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Security

- Fix LD-Signature verification bypass ([GHSA-5j82-r5fw-73xp](https://github.com/mastodon/mastodon/security/advisories/GHSA-5j82-r5fw-73xp))

### Added

- **Add creator controls for relays** (#41636 by @Gargron)
  - When your admin has configured opt-in relays on your server, you can decide whether to share your public posts with them using the controls in the "Privacy and reach" area of the settings. You can change your choice at any time. If you stop sharing, the relay is notified via a block activity so it can clean up data if needed.
  - For setup steps and a list of suggested relays, see additional guidance [in new Relays documentation page](https://docs.joinmastodon.org/admin/relays/)
- Add `ES_API_KEY` environment variable for authenticating to Elasticsearch with an API key (#41836 by @e-nomem)
- Add forwarding of activities with FEP-8b32 Object Integrity Proofs (#41856 by @ClearlyClaire)
- Add ability to opt out of interaction stats in feeds (#41561 by @ClearlyClaire)
- Add admin setting for customizing robots.txt, and add more AI user agents to the default one (#41496 by @Gargron)
- Add [schema.org](http://schema.org/) markup to SEO-enabled profiles and replies (#41505 and #41656 by @Gargron)
- Add collection limits to `/api/v2/instance` (#41680 by @oneiros)
- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101, #41282, #41792, #41750 and #41943 by @jhbabon and @mjankowski)
  - Includes a new API endpoint: `/api/v2/admin/server_checks`
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix search not resolving URLs with an uppercase scheme (#42017 by @lazerg)
- Fix filter combination logic on admin emojis listing (#41925 by @mjankowski)
- Fix handling of missing admin name and email on about page (#41830 by @mjankowski)
- Fix styling of landing page setting in branding admin settings (#41887 by @mjankowski)
- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix JS error on Terms of Service admin index page date formatting (#41857 by @mjankowski)
- Fix media privacy server check ignoring `S3_ENDPOINT` (#41834 by @lazerg)
- Fix error when “redirect” pages are requested with JSON format (#41761 by @mjankowski)
- Fix image thumbnail URLs in RSS feed items (#40964 by @cweiske)
- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- **Change relay setup** (#41636 by @Gargron)
  - Instead of enabling a relay by pasting its "inbox URL" you can now enable it by using the relay's fediverse handle. You also gain additional options, such as controlling whether the relay can send you posts (bidirectional) or only accept them from you (broadcast-only), and whether all users' public posts are sent to the relay by default or they must opt-in to it first.
- **Change the moderation account and report actions** to unify them and add new quick actions (#41558, #41666, and #41902 by @arte7)
- Change Terms of Service interstitial to format `time` (#41860 by @mjankowski)
- Change `standard_locale_name` helper to support regional locales (#41767 by @mjankowski)
- Change accounts moderation actions page, use new layout and dynamic inputs (#41409 by @arte7)
- Change 2FA to allow Webauthn without requiring TOTP (#41608 by @nicolastemciuc, @santiagorodriguez96 and @ClearlyClaire)
- Change moderation report quick actions (#41346 by @arte7)
- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove deprecated collection alpha routes (#41870 by @oneiros)
- Remove redundant database index on `fasp_capabilities` (#41788 by @mjankowski)
- Remove `vapid_key` from `Application` REST API entity (#41859 by @e-nomem)
- Remove system checks from admin dashboard (#41854 by @jhbabon)
- Remove old routes for profile updates settings/featured_tags create/destroy actions (#41814 and #41815 by @mjankowski)
  - This may cause an error for people in the middle of updating their profiles when a server is updated from pre-4.6 Mastodon to Mastodon 5.0
- Remove reference to deprecated TOR setup in docker compose (#41559 by @mjankowski)
- Remove vagrant support (#41519 by @mjankowski)
- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0, use `git fetch && git checkout v5.0.0`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.6 or any 5.0 pre-release.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv` and are updating from a version of Mastodon prior to 4.7.6, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v4.7.7 - 2026-12-02
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.7

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix LD-Signature verification bypass ([GHSA-5j82-r5fw-73xp](https://github.com/mastodon/mastodon/security/advisories/GHSA-5j82-r5fw-73xp))

### Fixed

- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix remote profile fields being ignored when `attachment` is a single object (#41659 by @lazerg)

## Upgrade notes

To get the code for v4.7.7, use `git fetch && git checkout v4.7.7`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.6.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.13 - 2026-12-02
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.13

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix LD-Signature verification bypass ([GHSA-5j82-r5fw-73xp](https://github.com/mastodon/mastodon/security/advisories/GHSA-5j82-r5fw-73xp))

### Fixed

- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix remote profile fields being ignored when `attachment` is a single object (#41659 by @lazerg)

## Upgrade notes

To get the code for v4.6.13, use `git fetch && git checkout v4.6.13`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.12.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.23 - 2026-12-02
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.23

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.5 until 2027-02-20, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix LD-Signature verification bypass ([GHSA-5j82-r5fw-73xp](https://github.com/mastodon/mastodon/security/advisories/GHSA-5j82-r5fw-73xp))

### Fixed

- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix remote profile fields being ignored when `attachment` is a single object (#41659 by @lazerg)

## Upgrade notes

To get the code for v4.5.23, use `git fetch && git checkout v4.5.23`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.22.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.4.30 - 2026-12-02
Source: https://github.com/mastodon/mastodon/releases/tag/v4.4.30

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.4 until 2026-12-17, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix LD-Signature verification bypass ([GHSA-5j82-r5fw-73xp](https://github.com/mastodon/mastodon/security/advisories/GHSA-5j82-r5fw-73xp))

### Fixed

- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix remote profile fields being ignored when `attachment` is a single object (#41659 by @lazerg)

## Upgrade notes

To get the code for v4.4.30, use `git fetch && git checkout v4.4.30`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.4.1:

- Ruby: 3.2 or newer
- PostgreSQL: 13 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 6.2 or newer
- Node: 20 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.4.29.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.4.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.4.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v5.0.0-rc.3 (pre-release) - 2026-11-30
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0-rc.3

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
This is a pre-release! This has not been as widely tested as regular releases, although it is still tested on mastodon.social and some other servers. If you update to this release, you will not be able to safely downgrade to the existing stable releases. You will, however, be able to upgrade to later nightly releases or pre-releases, as well as the upcoming 5.0.0 stable release.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog (v5.0.0-rc.3)

### Added

- Add a way to edit the audio alt text (#41996 by @ChaosExAnima)
- Add `ES_API_KEY` environment variable for authenticating to Elasticsearch with an API key (#41836 by @e-nomem)
- Add new `/api/v2/admin/server_checks` endpoint (#41943 by @jhbabon)

### Fixed

- Fix missing access to search page when logged out on servers with Trends disabled (#41999 by @diondiondion)
- Fix app error on non-IP-address search query on admin page (#41894 by @mjankowski)
- Fix redirecting to message thread on “View Full Post” (#41958 by @cacheflow)
- Fix post composer input scrolling out of view on iOS (#41953 by @ChaosExAnima)
- Fix remote profile fields being ignored when `attachment` is a single object (#41659 by @lazerg)
- Fix moderation actions on statuses failing without “Include reported posts in the e-mail” (#41945 by @ClearlyClaire)
- Fix statuses not having an edit indicator (#41934 by @ChaosExAnima)
- Fix composer animations not respecting reduced motion preferences (#41931 by @ChaosExAnima)
- Fix overflowing buttons in mute, block, and other modals (#41919 by @diondiondion)
- Fix filter combination logic on admin emojis listing (#41925 by @mjankowski)

## Changelog (v5.0.0-rc.2)

### Fixed

- Fix broken navigation by reverting "Fix extra history entries left behind after closing composer and bottom sheets” (#41920 by @diondiondion)

## Changelog (v5.0.0-rc.1)

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- **Add creator controls for relays** (#41636 by @Gargron)
  - When your admin has configured opt-in relays on your server, you can decide whether to share your public posts with them using the controls in the "Privacy and reach" area of the settings. You can change your choice at any time. If you stop sharing, the relay is notified via a block activity so it can clean up data if needed.
- Add forwarding of activities with FEP-8b32 Object Integrity Proofs (#41856 by @ClearlyClaire)

### Fixed

- Fix extra history entries left behind after closing composer and bottom sheets (#41908 by @diondiondion)
- Fix erratic scrolling on page change in advanced UI (#41904 by @diondiondion)
- Fix interaction stats not appearing for logged out users (#41903 by @ChaosExAnima)
- Fix composer not opening from collection dialog (#41901 by @diondiondion)
- Fix server thumbnail preview border radius (#41896 by @mjankowski)
- Fix posts with quotes crashing in old browsers (#41889 by @renchap)
- Fix styling of landing page setting in branding admin settings (#41887 by @mjankowski)
- Fix minimised composer button colour, confirm before closing composer when minimised (#41885 by @diondiondion)
- Fix your own Messages not being filtered from Home and profile (#41884 by @ChaosExAnima)
- Fix “sign up” button showing up in mobile logged-out banner when registrations are closed (#41879 by @diondiondion)
- Fix “Read More” not taking quoted post size into account (#41871 by @ChaosExAnima)
- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix feed scrolling back in Safari (#41868 by @rollecode)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix JS error on Terms of Service admin index page date formatting (#41857 by @mjankowski)
- Fix media privacy server check ignoring `S3_ENDPOINT` (#41834 by @lazerg)
- Fix default posting settings displaying old UI for default privacy and discoverable (#41840 by @ClearlyClaire)
- Fix error when “redirect” pages are requested with JSON format (#41761 by @mjankowski)
- Fix input area for poll options (#41660 by @zunda)
- Fix incorrect post media size for smaller screens (#41768 by @ChaosExAnima)

### Changed

- **Change relay setup** (#41636 by @Gargron)
  - Instead of enabling a relay by pasting its "inbox URL" you can now enable it by using the relay's fediverse handle. You also gain additional options, such as controlling whether the relay can send you posts (bidirectional) or only accept them from you (broadcast-only), and whether all users' public posts are sent to the relay by default or they must opt-in to it first.
- **Change the moderation account and report actions** to unify them and add new quick actions (#41558, #41666, and #41902 by @arte7)
- Change custom message registration textarea size in admin settings (#41886 by @mjankowski)
- Change admin relays page layout for consistency (#41793 by @mjankowski)
- Change preview card layout (#41790 and #41766 by @ChaosExAnima and @ClearlyClaire)
- Change server rules layout in admin area to align controls (#41716 by @mjankowski)
- Change admin dashboard breakpoint after sidebar/layout changes (#41773 by @mjankowski)
- Change boost icon in preferences page to match UI (#41824 by @mjankowski)
- Change language detection library for better accuracy in composer (#41847 by @ChaosExAnima)
- Align setup/ignore buttons on admin server checks page (#41750 by @mjankowski)
- Add formatted `time` to TOS interstitial (#41860 by @mjankowski)
- Handle missing admin name and email on about page (#41830 by @mjankowski)
- Add missing page title to server health admin page (#41792 by @mjankowski)
- Support regional locales in `standard_locale_name` helper (#41767 by @mjankowski)
- Change accounts moderation actions page, use new layout and dynamic inputs (#41409 by @arte7)
- Increase size of buttons on profile page (#41781 by @diondiondion)
- Offer "Add to custom feed" option in profile menu after follow request (#41780 by @diondiondion)
- Remove unneeded vertical scroll gutter in multi-column layout (#41779 by @diondiondion)
- Remove column bottom spacing after composer change (#41771 by @diondiondion)
- Improve focus handling of the navigation's search field (#41747 by @diondiondion)
- Increase hit area of small buttons (#41763 by @diondiondion)

### Removed

- Remove deprecated collection alpha routes (#41870 by @oneiros)
- Remove redundant database index on `fasp_capabilities` (#41788 by @mjankowski)
- Remove `vapid_key` from `Application` REST API entity (#41859 by @e-nomem)
- Remove system checks from admin dashboard (#41854 by @jhbabon)
- Remove old routes for profile updates settings/featured_tags create/destroy actions (#41814 and #41815 by @mjankowski)
  - This may cause an error for people in the middle of updating their profiles when a server is updated from pre-4.6 Mastodon to Mastodon 5.0

## Changelog (v5.0.0-beta.2)

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- Add ability to opt out of interaction stats in feeds (#41561 by @ClearlyClaire)
- Add admin setting for customizing robots.txt, and add more AI user agents to the default one (#41496 by @Gargron)
- Add [schema.org](http://schema.org/) markup to SEO-enabled profiles and replies (#41505 and #41656 by @Gargron)
- Add collection limits to `/api/v2/instance` (#41680 by @oneiros)
- Add ability to collapse the navigation sidebar (#41730 by @diondiondion)
- Add inline search to navigation sidebar (#41686 by @diondiondion)
- Add animations for the Boost and Like buttons (#41574, #41573, and #41625 by @rollecode)
- Added back the ability to expand all Content Warnings in a thread at once (#41741 by @ChaosExAnima)

### Changed

- Change 2FA to allow Webauthn without requiring TOTP (#41608 by @nicolastemciuc, @santiagorodriguez96 and @ClearlyClaire)
- Change settings, admin and log-in pages to match the new design (#41690 and #41745 by @diondiondion and @mjankowski)
- Change the composer interface to always feature the “Content Warning” input (#41721 and #41738 by @ChaosExAnima and @ClearlyClaire)
- Change the composer to open in a centered modal (#41715 by @ChaosExAnima)
- Change the navigation sidebar layout (#41667, #41669, and #41682 by @diondiondion)
- Change browser back button to close mobile navigation, bottom sheets, and composer (#41544 and #41598 by @diondiondion)
- Change the Unfollow button on the profile page to be more obvious (#41630 by @diondiondion)
- Replace scroll gradient with shadow, replace "scroll to top" button with glow effect (#41614 by @diondiondion)
- Change moderation report quick actions (#41346 by @arte7)
- Change composer language hint to be dismissed temporarily and not permanently (#41601 by @ChaosExAnima)
- Change alt text hint to only be displayed when warning setting is enabled (#41606 by @ChaosExAnima)

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix private message sometimes showing in Home feed (#41633 by @diondiondion)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)
- Fix missing dropdown label in admin audit log (#41301 by @e-nomem)
- Fix image thumbnail URLs in RSS feed items (#40964 by @cweiske)
- Fixes read more showing on Safari (#41742 by @ChaosExAnima)
- Fix compatibility with iOS 15.6 (#41722 by @ChaosExAnima)
- Fix poll option length limit ignoring server configuration (#41713 by @lazerg)
- Fix compatibility with some browser translation tools (#41646 by @ChaosExAnima)
- Fix search category not being preserved across queries (#41600 by @ChaosExAnima)
- Fix error when muting conversations (#41599 by @ChaosExAnima)
- Fix CW input to avoid keyboard action while composing (#41580 by @zunda)
- Fix composer suggestions covering the typed line in replies (#41587 by @rollecode)
- Fix composer incorrectly treating non-empty posts as empty (#41524 by @ChaosExAnima)

### Removed

- Remove reference to deprecated TOR setup in docker compose (#41559 by @mjankowski)
- Remove vagrant support (#41519 by @mjankowski)
- Remove “Use content warnings by default” setting introduced in 5.0.0-beta.1 (#41743 by @ClearlyClaire)

## Changelog (v5.0.0-beta.1)

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Added

- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101 and #41282 by @jhbabon)
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0-rc.3, use `git fetch && git checkout v5.0.0-rc.3`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.6, 5.0.0-beta.1, 5.0.0-beta.2, 5.0.0-rc.1 or 5.0.0-rc.2.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v5.0.0-rc.2 (pre-release) - 2026-11-26
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0-rc.2

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
This is a pre-release! This has not been as widely tested as regular releases, although it is still tested on mastodon.social and some other servers. If you update to this release, you will not be able to safely downgrade to the existing stable releases. You will, however, be able to upgrade to later nightly releases or pre-releases, as well as the upcoming 5.0.0 stable release.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Known issues

- The “Mark as sensitive” and “Delete content” moderation actions do not work unless the “Include reported posts in the e-mail” option is checked
- The post composer input may scroll out of view on iOS 

## Changelog (v5.0.0-rc.2)

### Fixed

- Fix broken navigation by reverting "Fix extra history entries left behind after closing composer and bottom sheets” (#41920 by @diondiondion)

## Changelog (v5.0.0-rc.1)

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- **Add creator controls for relays** (#41636 by @Gargron)
  - When your admin has configured opt-in relays on your server, you can decide whether to share your public posts with them using the controls in the "Privacy and reach" area of the settings. You can change your choice at any time. If you stop sharing, the relay is notified via a block activity so it can clean up data if needed.
- Add forwarding of activities with FEP-8b32 Object Integrity Proofs (#41856 by @ClearlyClaire)

### Fixed

- Fix extra history entries left behind after closing composer and bottom sheets (#41908 by @diondiondion)
- Fix erratic scrolling on page change in advanced UI (#41904 by @diondiondion)
- Fix interaction stats not appearing for logged out users (#41903 by @ChaosExAnima)
- Fix composer not opening from collection dialog (#41901 by @diondiondion)
- Fix server thumbnail preview border radius (#41896 by @mjankowski)
- Fix posts with quotes crashing in old browsers (#41889 by @renchap)
- Fix styling of landing page setting in branding admin settings (#41887 by @mjankowski)
- Fix minimised composer button colour, confirm before closing composer when minimised (#41885 by @diondiondion)
- Fix your own Messages not being filtered from Home and profile (#41884 by @ChaosExAnima)
- Fix “sign up” button showing up in mobile logged-out banner when registrations are closed (#41879 by @diondiondion)
- Fix “Read More” not taking quoted post size into account (#41871 by @ChaosExAnima)
- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix feed scrolling back in Safari (#41868 by @rollecode)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix JS error on Terms of Service admin index page date formatting (#41857 by @mjankowski)
- Fix media privacy server check ignoring `S3_ENDPOINT` (#41834 by @lazerg)
- Fix default posting settings displaying old UI for default privacy and discoverable (#41840 by @ClearlyClaire)
- Fix error when “redirect” pages are requested with JSON format (#41761 by @mjankowski)
- Fix input area for poll options (#41660 by @zunda)
- Fix incorrect post media size for smaller screens (#41768 by @ChaosExAnima)

### Changed

- **Change relay setup** (#41636 by @Gargron)
  - Instead of enabling a relay by pasting its "inbox URL" you can now enable it by using the relay's fediverse handle. You also gain additional options, such as controlling whether the relay can send you posts (bidirectional) or only accept them from you (broadcast-only), and whether all users' public posts are sent to the relay by default or they must opt-in to it first.
- **Change the moderation account and report actions** to unify them and add new quick actions (#41558, #41666, and #41902 by @arte7)
- Change custom message registration textarea size in admin settings (#41886 by @mjankowski)
- Change admin relays page layout for consistency (#41793 by @mjankowski)
- Change preview card layout (#41790 and #41766 by @ChaosExAnima and @ClearlyClaire)
- Change server rules layout in admin area to align controls (#41716 by @mjankowski)
- Change admin dashboard breakpoint after sidebar/layout changes (#41773 by @mjankowski)
- Change boost icon in preferences page to match UI (#41824 by @mjankowski)
- Change language detection library for better accuracy in composer (#41847 by @ChaosExAnima)
- Align setup/ignore buttons on admin server checks page (#41750 by @mjankowski)
- Add formatted `time` to TOS interstitial (#41860 by @mjankowski)
- Handle missing admin name and email on about page (#41830 by @mjankowski)
- Add missing page title to server health admin page (#41792 by @mjankowski)
- Support regional locales in `standard_locale_name` helper (#41767 by @mjankowski)
- Change accounts moderation actions page, use new layout and dynamic inputs (#41409 by @arte7)
- Increase size of buttons on profile page (#41781 by @diondiondion)
- Offer "Add to custom feed" option in profile menu after follow request (#41780 by @diondiondion)
- Remove unneeded vertical scroll gutter in multi-column layout (#41779 by @diondiondion)
- Remove column bottom spacing after composer change (#41771 by @diondiondion)
- Improve focus handling of the navigation's search field (#41747 by @diondiondion)
- Increase hit area of small buttons (#41763 by @diondiondion)

### Removed

- Remove deprecated collection alpha routes (#41870 by @oneiros)
- Remove redundant database index on `fasp_capabilities` (#41788 by @mjankowski)
- Remove `vapid_key` from `Application` REST API entity (#41859 by @e-nomem)
- Remove system checks from admin dashboard (#41854 by @jhbabon)
- Remove old routes for profile updates settings/featured_tags create/destroy actions (#41814 and #41815 by @mjankowski)
  - This may cause an error for people in the middle of updating their profiles when a server is updated from pre-4.6 Mastodon to Mastodon 5.0

## Changelog (v5.0.0-beta.2)

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- Add ability to opt out of interaction stats in feeds (#41561 by @ClearlyClaire)
- Add admin setting for customizing robots.txt, and add more AI user agents to the default one (#41496 by @Gargron)
- Add [schema.org](http://schema.org/) markup to SEO-enabled profiles and replies (#41505 and #41656 by @Gargron)
- Add collection limits to `/api/v2/instance` (#41680 by @oneiros)
- Add ability to collapse the navigation sidebar (#41730 by @diondiondion)
- Add inline search to navigation sidebar (#41686 by @diondiondion)
- Add animations for the Boost and Like buttons (#41574, #41573, and #41625 by @rollecode)
- Added back the ability to expand all Content Warnings in a thread at once (#41741 by @ChaosExAnima)

### Changed

- Change 2FA to allow Webauthn without requiring TOTP (#41608 by @nicolastemciuc, @santiagorodriguez96 and @ClearlyClaire)
- Change settings, admin and log-in pages to match the new design (#41690 and #41745 by @diondiondion and @mjankowski)
- Change the composer interface to always feature the “Content Warning” input (#41721 and #41738 by @ChaosExAnima and @ClearlyClaire)
- Change the composer to open in a centered modal (#41715 by @ChaosExAnima)
- Change the navigation sidebar layout (#41667, #41669, and #41682 by @diondiondion)
- Change browser back button to close mobile navigation, bottom sheets, and composer (#41544 and #41598 by @diondiondion)
- Change the Unfollow button on the profile page to be more obvious (#41630 by @diondiondion)
- Replace scroll gradient with shadow, replace "scroll to top" button with glow effect (#41614 by @diondiondion)
- Change moderation report quick actions (#41346 by @arte7)
- Change composer language hint to be dismissed temporarily and not permanently (#41601 by @ChaosExAnima)
- Change alt text hint to only be displayed when warning setting is enabled (#41606 by @ChaosExAnima)

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix private message sometimes showing in Home feed (#41633 by @diondiondion)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)
- Fix missing dropdown label in admin audit log (#41301 by @e-nomem)
- Fix image thumbnail URLs in RSS feed items (#40964 by @cweiske)
- Fixes read more showing on Safari (#41742 by @ChaosExAnima)
- Fix compatibility with iOS 15.6 (#41722 by @ChaosExAnima)
- Fix poll option length limit ignoring server configuration (#41713 by @lazerg)
- Fix compatibility with some browser translation tools (#41646 by @ChaosExAnima)
- Fix search category not being preserved across queries (#41600 by @ChaosExAnima)
- Fix error when muting conversations (#41599 by @ChaosExAnima)
- Fix CW input to avoid keyboard action while composing (#41580 by @zunda)
- Fix composer suggestions covering the typed line in replies (#41587 by @rollecode)
- Fix composer incorrectly treating non-empty posts as empty (#41524 by @ChaosExAnima)

### Removed

- Remove reference to deprecated TOR setup in docker compose (#41559 by @mjankowski)
- Remove vagrant support (#41519 by @mjankowski)
- Remove “Use content warnings by default” setting introduced in 5.0.0-beta.1 (#41743 by @ClearlyClaire)

## Changelog (v5.0.0-beta.1)

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Added

- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101 and #41282 by @jhbabon)
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0-rc.2, use `git fetch && git checkout v5.0.0-rc.2`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.6, 5.0.0-beta.1, 5.0.0-beta.2 or 5.0.0-rc.1.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v5.0.0-rc.1 (pre-release) - 2026-11-25
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0-rc.1

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
This is a pre-release! This has not been as widely tested as regular releases, although it is still tested on mastodon.social and some other servers. If you update to this release, you will not be able to safely downgrade to the existing stable releases. You will, however, be able to upgrade to later nightly releases or pre-releases, as well as the upcoming 5.0.0 stable release.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog (v5.0.0-rc.1)

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- **Add creator controls for relays** (#41636 by @Gargron)
  - When your admin has configured opt-in relays on your server, you can decide whether to share your public posts with them using the controls in the "Privacy and reach" area of the settings. You can change your choice at any time. If you stop sharing, the relay is notified via a block activity so it can clean up data if needed.
- Add forwarding of activities with FEP-8b32 Object Integrity Proofs (#41856 by @ClearlyClaire)

### Fixed

- Fix extra history entries left behind after closing composer and bottom sheets (#41908 by @diondiondion)
- Fix erratic scrolling on page change in advanced UI (#41904 by @diondiondion)
- Fix interaction stats not appearing for logged out users (#41903 by @ChaosExAnima)
- Fix composer not opening from collection dialog (#41901 by @diondiondion)
- Fix server thumbnail preview border radius (#41896 by @mjankowski)
- Fix posts with quotes crashing in old browsers (#41889 by @renchap)
- Fix styling of landing page setting in branding admin settings (#41887 by @mjankowski)
- Fix minimised composer button colour, confirm before closing composer when minimised (#41885 by @diondiondion)
- Fix your own Messages not being filtered from Home and profile (#41884 by @ChaosExAnima)
- Fix “sign up” button showing up in mobile logged-out banner when registrations are closed (#41879 by @diondiondion)
- Fix “Read More” not taking quoted post size into account (#41871 by @ChaosExAnima)
- Fix REST API serving suspended user’s collections (#41869 by @oneiros)
- Fix feed scrolling back in Safari (#41868 by @rollecode)
- Fix trend FASPs being notified of non-public posts (#41867 by @oneiros)
- Fix JS error on Terms of Service admin index page date formatting (#41857 by @mjankowski)
- Fix media privacy server check ignoring `S3_ENDPOINT` (#41834 by @lazerg)
- Fix default posting settings displaying old UI for default privacy and discoverable (#41840 by @ClearlyClaire)
- Fix error when “redirect” pages are requested with JSON format (#41761 by @mjankowski)
- Fix input area for poll options (#41660 by @zunda)
- Fix incorrect post media size for smaller screens (#41768 by @ChaosExAnima)

### Changed

- **Change relay setup** (#41636 by @Gargron)
  - Instead of enabling a relay by pasting its "inbox URL" you can now enable it by using the relay's fediverse handle. You also gain additional options, such as controlling whether the relay can send you posts (bidirectional) or only accept them from you (broadcast-only), and whether all users' public posts are sent to the relay by default or they must opt-in to it first.
- **Change the moderation account and report actions** to unify them and add new quick actions (#41558, #41666, and #41902 by @arte7)
- Change custom message registration textarea size in admin settings (#41886 by @mjankowski)
- Change admin relays page layout for consistency (#41793 by @mjankowski)
- Change preview card layout (#41790 and #41766 by @ChaosExAnima and @ClearlyClaire)
- Change server rules layout in admin area to align controls (#41716 by @mjankowski)
- Change admin dashboard breakpoint after sidebar/layout changes (#41773 by @mjankowski)
- Change boost icon in preferences page to match UI (#41824 by @mjankowski)
- Change language detection library for better accuracy in composer (#41847 by @ChaosExAnima)
- Align setup/ignore buttons on admin server checks page (#41750 by @mjankowski)
- Add formatted `time` to TOS interstitial (#41860 by @mjankowski)
- Handle missing admin name and email on about page (#41830 by @mjankowski)
- Add missing page title to server health admin page (#41792 by @mjankowski)
- Support regional locales in `standard_locale_name` helper (#41767 by @mjankowski)
- Change accounts moderation actions page, use new layout and dynamic inputs (#41409 by @arte7)
- Increase size of buttons on profile page (#41781 by @diondiondion)
- Offer "Add to custom feed" option in profile menu after follow request (#41780 by @diondiondion)
- Remove unneeded vertical scroll gutter in multi-column layout (#41779 by @diondiondion)
- Remove column bottom spacing after composer change (#41771 by @diondiondion)
- Improve focus handling of the navigation's search field (#41747 by @diondiondion)
- Increase hit area of small buttons (#41763 by @diondiondion)

### Removed

- Remove deprecated collection alpha routes (#41870 by @oneiros)
- Remove redundant database index on `fasp_capabilities` (#41788 by @mjankowski)
- Remove `vapid_key` from `Application` REST API entity (#41859 by @e-nomem)
- Remove system checks from admin dashboard (#41854 by @jhbabon)
- Remove old routes for profile updates settings/featured_tags create/destroy actions (#41814 and #41815 by @mjankowski)
  - This may cause an error for people in the middle of updating their profiles when a server is updated from pre-4.6 Mastodon to Mastodon 5.0

## Changelog (v5.0.0-beta.2)

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- Add ability to opt out of interaction stats in feeds (#41561 by @ClearlyClaire)
- Add admin setting for customizing robots.txt, and add more AI user agents to the default one (#41496 by @Gargron)
- Add [schema.org](http://schema.org/) markup to SEO-enabled profiles and replies (#41505 and #41656 by @Gargron)
- Add collection limits to `/api/v2/instance` (#41680 by @oneiros)
- Add ability to collapse the navigation sidebar (#41730 by @diondiondion)
- Add inline search to navigation sidebar (#41686 by @diondiondion)
- Add animations for the Boost and Like buttons (#41574, #41573, and #41625 by @rollecode)
- Added back the ability to expand all Content Warnings in a thread at once (#41741 by @ChaosExAnima)

### Changed

- Change 2FA to allow Webauthn without requiring TOTP (#41608 by @nicolastemciuc, @santiagorodriguez96 and @ClearlyClaire)
- Change settings, admin and log-in pages to match the new design (#41690 and #41745 by @diondiondion and @mjankowski)
- Change the composer interface to always feature the “Content Warning” input (#41721 and #41738 by @ChaosExAnima and @ClearlyClaire)
- Change the composer to open in a centered modal (#41715 by @ChaosExAnima)
- Change the navigation sidebar layout (#41667, #41669, and #41682 by @diondiondion)
- Change browser back button to close mobile navigation, bottom sheets, and composer (#41544 and #41598 by @diondiondion)
- Change the Unfollow button on the profile page to be more obvious (#41630 by @diondiondion)
- Replace scroll gradient with shadow, replace "scroll to top" button with glow effect (#41614 by @diondiondion)
- Change moderation report quick actions (#41346 by @arte7)
- Change composer language hint to be dismissed temporarily and not permanently (#41601 by @ChaosExAnima)
- Change alt text hint to only be displayed when warning setting is enabled (#41606 by @ChaosExAnima)

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix private message sometimes showing in Home feed (#41633 by @diondiondion)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)
- Fix missing dropdown label in admin audit log (#41301 by @e-nomem)
- Fix image thumbnail URLs in RSS feed items (#40964 by @cweiske)
- Fixes read more showing on Safari (#41742 by @ChaosExAnima)
- Fix compatibility with iOS 15.6 (#41722 by @ChaosExAnima)
- Fix poll option length limit ignoring server configuration (#41713 by @lazerg)
- Fix compatibility with some browser translation tools (#41646 by @ChaosExAnima)
- Fix search category not being preserved across queries (#41600 by @ChaosExAnima)
- Fix error when muting conversations (#41599 by @ChaosExAnima)
- Fix CW input to avoid keyboard action while composing (#41580 by @zunda)
- Fix composer suggestions covering the typed line in replies (#41587 by @rollecode)
- Fix composer incorrectly treating non-empty posts as empty (#41524 by @ChaosExAnima)

### Removed

- Remove reference to deprecated TOR setup in docker compose (#41559 by @mjankowski)
- Remove vagrant support (#41519 by @mjankowski)
- Remove “Use content warnings by default” setting introduced in 5.0.0-beta.1 (#41743 by @ClearlyClaire)

## Changelog (v5.0.0-beta.1)

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Added

- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101 and #41282 by @jhbabon)
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0-rc.1, use `git fetch && git checkout v5.0.0-rc.1`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.6, 5.0.0-beta.1, or 5.0.0-beta.2.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v5.0.0-beta.2 (pre-release) - 2026-11-19
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0-beta.2

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
This is a pre-release! This has not been as widely tested as regular releases, although it is still tested on mastodon.social and some other servers. If you update to this release, you will not be able to safely downgrade to the existing stable releases. You will, however, be able to upgrade to later nightly releases or pre-releases, as well as the upcoming 5.0.0 stable release.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog (v5.0.0-beta.2)

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### New web interface changes

We have been hard at work iterating on user feedback on the redesign of the Mastodon web interface. As a result, there have been many changes to the user interface since beta.1, and this changelog is not exhaustive.

### Added

- Add ability to opt out of interaction stats in feeds (#41561 by @ClearlyClaire)
- Add admin setting for customizing robots.txt, and add more AI user agents to the default one (#41496 by @Gargron)
- Add [schema.org](http://schema.org/) markup to SEO-enabled profiles and replies (#41505 and #41656 by @Gargron)
- Add collection limits to `/api/v2/instance` (#41680 by @oneiros)
- Add ability to collapse the navigation sidebar (#41730 by @diondiondion)
- Add inline search to navigation sidebar (#41686 by @diondiondion)
- Add animations for the Boost and Like buttons (#41574, #41573, and #41625 by @rollecode)
- Added back the ability to expand all Content Warnings in a thread at once (#41741 by @ChaosExAnima)

### Changed

- Change 2FA to allow Webauthn without requiring TOTP (#41608 by @nicolastemciuc, @santiagorodriguez96 and @ClearlyClaire)
- Change settings, admin and log-in pages to match the new design (#41690 and #41745 by @diondiondion and @mjankowski)
- Change the composer interface to always feature the “Content Warning” input (#41721 and #41738 by @ChaosExAnima and @ClearlyClaire)
- Change the composer to open in a centered modal (#41715 by @ChaosExAnima)
- Change the navigation sidebar layout (#41667, #41669, and #41682 by @diondiondion)
- Change browser back button to close mobile navigation, bottom sheets, and composer (#41544 and #41598 by @diondiondion)
- Change the Unfollow button on the profile page to be more obvious (#41630 by @diondiondion)
- Replace scroll gradient with shadow, replace "scroll to top" button with glow effect (#41614 by @diondiondion)
- Change moderation report quick actions (#41346 by @arte7)
- Change composer language hint to be dismissed temporarily and not permanently (#41601 by @ChaosExAnima)
- Change alt text hint to only be displayed when warning setting is enabled (#41606 by @ChaosExAnima)

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix private message sometimes showing in Home feed (#41633 by @diondiondion)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)
- Fix missing dropdown label in admin audit log (#41301 by @e-nomem)
- Fix image thumbnail URLs in RSS feed items (#40964 by @cweiske)
- Fixes read more showing on Safari (#41742 by @ChaosExAnima)
- Fix compatibility with iOS 15.6 (#41722 by @ChaosExAnima)
- Fix poll option length limit ignoring server configuration (#41713 by @lazerg)
- Fix compatibility with some browser translation tools (#41646 by @ChaosExAnima)
- Fix search category not being preserved across queries (#41600 by @ChaosExAnima)
- Fix error when muting conversations (#41599 by @ChaosExAnima)
- Fix CW input to avoid keyboard action while composing (#41580 by @zunda)
- Fix composer suggestions covering the typed line in replies (#41587 by @rollecode)
- Fix composer incorrectly treating non-empty posts as empty (#41524 by @ChaosExAnima)

### Removed

- Remove reference to deprecated TOR setup in docker compose (#41559 by @mjankowski)
- Remove vagrant support (#41519 by @mjankowski)
- Remove “Use content warnings by default” setting introduced in 5.0.0-beta.1 (#41743 by @ClearlyClaire)

## Changelog (v5.0.0-beta.1)

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Added

- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101 and #41282 by @jhbabon)
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0-beta.2, use `git fetch && git checkout v5.0.0-beta.2`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.5 or 5.0.0-beta.1.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v4.7.6 - 2026-11-19
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.6

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

This release is made primarily to update Ruby in our docker container images to fix [multiple critical security issues](https://www.ruby-lang.org/en/news/2026/11/18/multiple-vulnerabilities-in-regexp-and-string/). It is critical to update if you use our docker container images.

If you are not using our docker container images, please make sure you use Ruby 4.0.10, 3.4.13, 3.3.14 or newer.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)
- Fix missing dropdown label in admin audit log (#41301 by @e-nomem)

## Upgrade notes

To get the code for v4.7.6, use `git fetch && git checkout v4.7.6`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.5.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.12 - 2026-11-19
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.12

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

This release is made primarily to update Ruby in our docker container images to fix [multiple critical security issues](https://www.ruby-lang.org/en/news/2026/11/18/multiple-vulnerabilities-in-regexp-and-string/). It is critical to update if you use our docker container images.

If you are not using our docker container images, please make sure you use Ruby 4.0.10, 3.4.13, 3.3.14 or newer.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

### Fixed

- Fix missing `featuredCollections` definition to JSON-LD context (#41728 by @oneiros)
- Fix improper use of translation strings in email notification unsubscription page (#41555 by @ClearlyClaire)

## Upgrade notes

To get the code for v4.6.12, use `git fetch && git checkout v4.6.12`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.11.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.


1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.22 - 2026-11-19
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.22

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.5 until 2027-02-20, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

This release is made primarily to update Ruby in our docker container images to fix [multiple critical security issues](https://www.ruby-lang.org/en/news/2026/11/18/multiple-vulnerabilities-in-regexp-and-string/). It is critical to update if you use our docker container images.

If you are not using our docker container images, please make sure you use Ruby 3.4.13, 3.3.14 or newer.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

## Upgrade notes

To get the code for v4.5.22, use `git fetch && git checkout v4.5.22`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.21.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.4.29 - 2026-11-19
Source: https://github.com/mastodon/mastodon/releases/tag/v4.4.29

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.4 until 2026-12-17, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

This release is made primarily to update Ruby in our docker container images to fix [multiple critical security issues](https://www.ruby-lang.org/en/news/2026/11/18/multiple-vulnerabilities-in-regexp-and-string/). It is critical to update if you use our docker container images.

If you are not using our docker container images, please make sure you use Ruby 3.4.13, 3.3.14 or newer.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Updated dependencies `ruby`, `puma`, `rails`, `sanitize`, `msgpack` and `omniauth`

## Upgrade notes

To get the code for v4.4.29, use `git fetch && git checkout v4.4.29`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.4.1:

- Ruby: 3.2 or newer
- PostgreSQL: 13 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 6.2 or newer
- Node: 20 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.4.28.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.4.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.4.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v5.0.0-beta.1 (pre-release) - 2026-11-08
Source: https://github.com/mastodon/mastodon/releases/tag/v5.0.0-beta.1

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
This is a pre-release! This has not been as widely tested as regular releases, although it is still tested on mastodon.social and some other servers. If you update to this release, you will not be able to safely downgrade to the existing stable releases. You will, however, be able to upgrade to later nightly releases or pre-releases, as well as the upcoming 5.0.0 stable release.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation\
ℹ️ Requires streaming server restart\
ℹ️ Requires database migrations

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### New web interface

**Mastodon has a new look!**

This version contains a redesign of Mastodon's web interface. This includes a refreshed visual design (with a new color theme setting to personalise it further), a new page layout and a new composer.

This is only the start of the journey and this version is laying out the basis for many new things to come.

You can read all about it in our [dedicated blog post](https://blog.joinmastodon.org/2026/10/5.0-a-closer-look/).

### Added

- Add a setting to pick a color theme for the web interface (#41088, #41094, #41153 by @diondiondion and @ClearlyClaire)
- Add a user setting to have the Content Warning field on by default (#40824 by @ClearlyClaire)
- Add a user setting to hide your own posts and boosts (#40813 and #40867 by @arte7)
  - Your own boosts are now hidden by default.
- Add ability to follow hashtag from the menu (#40640 by @ChaosExAnima)
- **Add new Server Health admin page** (#41101 and #41282 by @jhbabon)
- **Add bloom filters to limit which servers account deletion notices are sent to** (#40283 by @ClearlyClaire)
  - This heavily reduces the number of deletion notices sent to other servers by storing the list of servers which fetched an account in a bloom filter. This is strongly recommended on large servers which regularly delete many accounts as it heavily decreases the number of federation Delete activities. This feature introduces a new setting to require signed requests for accounts in order to know where the request comes from.
- Add server setting to postpone confirmation emails after accounts are approved (#40690, #40702, #41099 by @ClearlyClaire)
- Add `DISABLE_ANNOUNCEMENT_REACTIONS` environment variable to disable emoji reactions in announcements (#40931 by @ClearlyClaire)
- Add `RACK_COMPRESS` env to enable `Rack::Deflater` middleware (#39927 by @shleeable)
- Add server directory and default server opt-in options (#40750 by @arte7)
- Add new tab to server settings for external discovery (#40768 by @arte7)
- Add moderation domain block/allow list synchronization feature (#40136, #41349 by @ClearlyClaire and @zunda)
  - In this version, this is behind an experimental feature flag to allow us to gather feedback and test it in the real world. We expect this to be stable and enabled for all servers in our next release.
- Add the app used for registration in the moderation view of an account (#40567 by @jhbabon)
- Add canned response (formerly warning presets) categories to restrict them to a specific action (#41092, #41264 by @arte7)
- Add information about who handled an appeal in moderation interface (#41186, #41427 by @arte7 and @ClearlyClaire)
- Add information about trends and follow recommendation blocks in the account moderation page (#40398 by @jhbabon)
- Add support for verifying ML-DSA-44 HTTP Message Signatures (#41119 by @ClearlyClaire)
- Add support for signing-up through the OAuth flow (#40659 by @ClearlyClaire)
  - You can read more about the new flow [in our documentation](https://docs.joinmastodon.org/methods/oauth/#authorize). The previous registration flow (`POST /api/v1/accounts`) is deprecated and will be removed in a future version.
- Add `allow_nonfunctional` parameter to `GET /api/v1/accounts/verify_credentials` (#40803 by @ClearlyClaire)
- Add server-side filtering to home feed endpoint (#40468, #41031 by @ClearlyClaire and @cacheflow)
- Add counters to track which features result in users following each other (#40226, #40258, #40340 by @Gargron)

### Fixed

- Fix terms of service and privacy policy API failing on percent signs (#41343 by @dualfroz)
- Fix size of date-of-birth input fields (#41021 by @ClearlyClaire)
- Fix invisible links in server announcements (#40949 by @diondiondion)
- Fixes infinite requests loop on hovering over broken emojis (#40884 by @FFederi)
- Fix HTTP 200 response code on paths to remote accounts that don't exist (#40341 by @Gargron)
- Fix performance of media attachment queries in admin instance page (#40515 by @crafkaz)
- Fix deprecated nginx HTTP/2 directive (#36149 by @sirodoht)
- Fix typo in new locales for admin account trending info (#40438 by @jhbabon)
- Fix follows and followers pages to show "Today" instead of hours (#40367 by @FFederi)
- Fix long dropdown menus being cut off on smaller screens (#41026 by @diondiondion)
- Fix the moderation interface to allow seeing media reports of suspended accounts (#40274 by @jhbabon)

### Changed

- Change authentication errors to return HTTP 422 instead of HTTP 200 (#41503 by @ClearlyClaire)
- Change account confirmation e-mail to not redirect to app (#41066 and #41181 by @ClearlyClaire and @oneiros)
- Change empty search requests to return a HTTP 400 error (#40196 and #40214 by @Gargron)
- Change warning presets to canned responses and move the navigation item (#41045 by @arte7)
- Change FASP configuration to individual toggles for capabilities (#40764 and #40787 by @oneiros)
- Change the web interface to check media attachment size limit before uploading (#30475 by @rgroothuijsen)

### Removed

- Remove discovery area in settings (#41258 by @ChaosExAnima)
- Remove deprecated `tootctl accounts fix-duplicate` command (#40232 by @ClearlyClaire)
- Remove support for node version 22 (#41152 by @mjankowski)
- Remove support for ruby 3.3 and 3.4, only support a single version (#40603 by @mjankowski)
- Remove support for pre-4.7 zero-downtime migrations (#40235 by @ClearlyClaire)

## Upgrade notes

To get the code for v5.0.0-beta.1, use `git fetch && git checkout v5.0.0-beta.1`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have changed since v4.7.0, with new Ruby, Node and Redis version requirements.

- Ruby: 4.0
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.2 or newer
- Node: 24 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Zero-downtime migrations

Zero-downtime migrations to Mastodon 5.0 are only possible coming from Mastodon 4.7. Please update to 4.7 before 5.0 if you want to perform zero-downgrade updates.

### Update steps

The following instructions are for updating from 4.7.5.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `SKIP_POST_DEPLOYMENT_MIGRATIONS=true RAILS_ENV=production bundle exec rails db:migrate`
5. Restart all Mastodon processes.
6. Run the *post-deployment* database migrations: `RAILS_ENV=production bundle exec rails db:migrate`

### When using Docker

1. Run the *pre-deployment* database migrations by specifying the `SKIP_POST_DEPLOYMENT_MIGRATIONS=true` environment variable: `docker-compose run --rm -e SKIP_POST_DEPLOYMENT_MIGRATIONS=true web bundle exec rails db:migrate`
2. Restart all Mastodon processes.
3. Run the *post-deployment* database migrations: `docker-compose run --rm web bundle exec rails db:migrate`

### v4.7.5 - 2026-11-03
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.5

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix password authentication bypass for inactive accounts ([GHSA-3xjw-gv43-3w62](https://github.com/mastodon/mastodon/security/advisories/GHSA-3xjw-gv43-3w62))
- Fix DoS through JSON-LD compaction (#41482 by @ClearlyClaire, [GHSA-cf49-73r7-rxj6](https://github.com/mastodon/mastodon/security/advisories/GHSA-cf49-73r7-rxj6))
- Fix `Forwarded` header taking precedence over `X-Forwarded-For` (#41481 by @ClearlyClaire, [GHSA-qp4r-p842-mw5c](https://github.com/mastodon/mastodon/security/advisories/GHSA-qp4r-p842-mw5c))
  - If your reverse-proxy setup uses `Forwarded` instead of `X-Forwarded-For`, please make sure it ignores user-provided `X-Forwarded-For` headers.
  - If you are using our provided `nginx.conf`, please consider updating it.
- Updated dependencies, in particular to address security advisories in `addressable`, `loofah`, `rack`, and `rails-html-sanitizer`

### Changed

- Change invites use counts to not decrease if an invited user deletes their account (#41458 by @ClearlyClaire)

## Upgrade notes

To get the code for v4.7.5, use `git fetch && git checkout v4.7.5`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.4.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.11 - 2026-11-03
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.11

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Changelog

### Security

- Fix DoS through JSON-LD compaction (#41482 by @ClearlyClaire, [GHSA-cf49-73r7-rxj6](https://github.com/mastodon/mastodon/security/advisories/GHSA-cf49-73r7-rxj6))
- Fix `Forwarded` header taking precedence over `X-Forwarded-For` (#41481 by @ClearlyClaire, [GHSA-qp4r-p842-mw5c](https://github.com/mastodon/mastodon/security/advisories/GHSA-qp4r-p842-mw5c))
  - If your reverse-proxy setup uses `Forwarded` instead of `X-Forwarded-For`, please make sure it ignores user-provided `X-Forwarded-For` headers.
  - If you are using our provided `nginx.conf`, please consider updating it.
- Updated dependencies, in particular to address security advisories in `addressable`, `loofah`, `rack`, and `rails-html-sanitizer`

### Changed

- Change invites use counts to not decrease if an invited user deletes their account (#41458 by @ClearlyClaire)

## Upgrade notes

To get the code for v4.6.11, use `git fetch && git checkout v4.6.11`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.10.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.21 - 2026-11-03
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.21

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.5 until 2027-02-20, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix DoS through JSON-LD compaction (#41482 by @ClearlyClaire, [GHSA-cf49-73r7-rxj6](https://github.com/mastodon/mastodon/security/advisories/GHSA-cf49-73r7-rxj6))
- Fix `Forwarded` header taking precedence over `X-Forwarded-For` (#41481 by @ClearlyClaire, [GHSA-qp4r-p842-mw5c](https://github.com/mastodon/mastodon/security/advisories/GHSA-qp4r-p842-mw5c))
  - If your reverse-proxy setup uses `Forwarded` instead of `X-Forwarded-For`, please make sure it ignores user-provided `X-Forwarded-For` headers.
  - If you are using our provided `nginx.conf`, please consider updating it.
- Updated dependencies, in particular to address security advisories in `addressable`, `loofah`, `rack`, and `rails-html-sanitizer`

### Changed

- Change invites use counts to not decrease if an invited user deletes their account (#41458 by @ClearlyClaire)

## Upgrade notes

To get the code for v4.5.21, use `git fetch && git checkout v4.5.21`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.20.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.4.28 - 2026-11-03
Source: https://github.com/mastodon/mastodon/releases/tag/v4.4.28

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.4 until 2026-12-17, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Changelog

### Security

- Fix DoS through JSON-LD compaction (#41482 by @ClearlyClaire, [GHSA-cf49-73r7-rxj6](https://github.com/mastodon/mastodon/security/advisories/GHSA-cf49-73r7-rxj6))
- Fix `Forwarded` header taking precedence over `X-Forwarded-For` (#41481 by @ClearlyClaire, [GHSA-qp4r-p842-mw5c](https://github.com/mastodon/mastodon/security/advisories/GHSA-qp4r-p842-mw5c))
  - If your reverse-proxy setup uses `Forwarded` instead of `X-Forwarded-For`, please make sure it ignores user-provided `X-Forwarded-For` headers.
  - If you are using our provided `nginx.conf`, please consider updating it.
- Updated dependencies, in particular to address security advisories in `addressable`, `loofah`, `rack`, and `rails-html-sanitizer`

### Changed

- Change invites use counts to not decrease if an invited user deletes their account (#41458 by @ClearlyClaire)

## Upgrade notes

To get the code for v4.4.28, use `git fetch && git checkout v4.4.28`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.4.1:

- Ruby: 3.2 or newer
- PostgreSQL: 13 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 6.2 or newer
- Node: 20 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.4.27.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.4.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.4.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.7.4 - 2026-10-29
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.4

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated
ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Fix insufficient ActivityPub identifier verification ([GHSA-288h-6j8h-6x5j](https://github.com/mastodon/mastodon/security/advisories/GHSA-288h-6j8h-6x5j))
- Added security challenge e-mail to users that try to log in after long period of inactivity (#40745 by @jhbabon)
- Updated dependencies, in particular to address security advisories in Ruby, NodeJS, `excon`, `css_parser`, `pghero`, and `sanitize`

### Fixed

- Fix inefficiency in some hashtag timeline queries (#41132 by @hugogameiro)
- Fix minor inefficiency in timeline deliveries (#41079 by @isidzukuri)
- Fix account timeline with `exclude_direct` also excluding followers-only posts for non-followed users (#41019 by @ClearlyClaire)
- Fix error in `dev:populate_sample_data` task (#40995 and #41051 by @isidzukuri and @mjankowski)
- Fix local collection item revocation not being properly federated (#40930 by @oneiros)

## Upgrade notes

To get the code for v4.7.4, use `git fetch && git checkout v4.7.4`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.3.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.10 - 2026-10-29
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.10

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated
ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Fix insufficient ActivityPub identifier verification ([GHSA-288h-6j8h-6x5j](https://github.com/mastodon/mastodon/security/advisories/GHSA-288h-6j8h-6x5j))
- Updated dependencies, in particular to address security advisories in Ruby, NodeJS, `excon`, `css_parser`, `pghero`, and `sanitize`

### Fixed

- Fix inefficiency in some hashtag timeline queries (#41132 by @hugogameiro)
- Fix minor inefficiency in timeline deliveries (#41079 by @isidzukuri)
- Fix account timeline with `exclude_direct` also excluding followers-only posts for non-followed users (#41019 by @ClearlyClaire)
- Fix error in `dev:populate_sample_data` task (#40995 and #41051 by @isidzukuri and @mjankowski)
- Fix local collection item revocation not being properly federated (#40930 by @oneiros)

## Upgrade notes

To get the code for v4.6.10, use `git fetch && git checkout v4.6.10`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.9.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
4. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.20 - 2026-10-29
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.20

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.5 until 2027-02-20, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Fix insufficient ActivityPub identifier verification ([GHSA-288h-6j8h-6x5j](https://github.com/mastodon/mastodon/security/advisories/GHSA-288h-6j8h-6x5j))
- Updated dependencies, in particular to address security advisories in Ruby, NodeJS, and `sanitize`

### Fixed

- Fix inefficiency in some hashtag timeline queries (#41132 by @hugogameiro)
- Fix error in `dev:populate_sample_data` task (#40995 and #41051 by @isidzukuri and @mjankowski)

## Upgrade notes

To get the code for v4.5.20, use `git fetch && git checkout v4.5.20`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.19.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.4.27 - 2026-10-29
Source: https://github.com/mastodon/mastodon/releases/tag/v4.4.27

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

> [!WARNING]
> While we do our best to support Mastodon 4.4 until 2026-12-17, there are known security issues in some of the dependencies we use.
> We recommend administrators to update to a newer Mastodon version when they can, especially if you use OpenStack Swift for object storage.

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Default Ruby version has been updated

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Fix insufficient ActivityPub identifier verification ([GHSA-288h-6j8h-6x5j](https://github.com/mastodon/mastodon/security/advisories/GHSA-288h-6j8h-6x5j))
- Updated dependencies, in particular to address security advisories in Ruby, NodeJS, and `sanitize`

## Upgrade notes

To get the code for v4.4.27, use `git fetch && git checkout v4.4.27`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.4.1:

- Ruby: 3.2 or newer
- PostgreSQL: 13 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 6.2 or newer
- Node: 20 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.4.26.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.4.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.4.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. If you are using `rbenv`, [update the list of available versions](https://github.com/rbenv/ruby-build/wiki#updating-ruby-build) and install the proper Ruby version by doing `RUBY_CONFIGURE_OPTS=--with-jemalloc rbenv install` in the Mastodon install directory (e.g. `/home/mastodon/live`)
2. Install dependencies with `bundle install` and `yarn install --immutable`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.7.3 - 2026-10-01
Source: https://github.com/mastodon/mastodon/releases/tag/v4.7.3

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Update dependencies

### Added

- Add logging of account data removal (#40572 by @ClearlyClaire)
- Add link to homepage to 404 error page (#40369 by @diondiondion)

### Changed

- Change account self-deletion page to always ask to confirm username (#40576 and #40733 by @ClearlyClaire)

### Fixed

- Fix error handling for malformed webfinger subjects (#40731 by @ClearlyClaire)
- Fix threads leak by updating dependency aws-sdk-s3
- Fix occasional installation-time error by updating dependency yarn to v4.18.1 (#40722 by @renovate[bot])
- Fix inconsistent horizontal page padding between profile and profile editor (#40700 by @diondiondion)
- Fix server error on registration for wrong DOB (#40607 by @sudeeptarlekar)
- Fix quotes disclaimer disappearing on posts with no quote (#40587 by @crafkaz)
- Fix `POST /api/v1/accounts` still being accessible when `SSO_ACCOUNT_SIGN_UP` is set (#40681 by @ClearlyClaire)
- Fix reported statuses not being deleted after account deletion (#40650 by @ClearlyClaire)
- Fix mobile navigation covering up "Next step" button during onboarding (#40634 by @diondiondion)
- Fix rate limits not normalizing submitted e-mail addresses (#40658 by @Gargron)
- Fix moderators being able to issue a warning on moderators of higher position (#40646 by @ClearlyClaire)
- Fix deleted-because-of-suspension accounts being marked as manually deleted (#40645 by @ClearlyClaire)
- Fix description text overflowing on Overview landing page (#40272 by @diondiondion)
- Fix account avatar and header descriptions not being deleted when an account is deleted (#40621 by @ClearlyClaire)
- Fix deleted accounts not being removed from featured collections (#40623 by @ClearlyClaire)
- Fix `PreviewCardsStatus` records not being deleted on account deletion (#40624 by @ClearlyClaire)
- Fix z-index of PIP video player to be above the side panel (#40484 by @tribela)
- Fix replies order (#40481 by @OmmyZhang)
- Fix missing confirmation when leaving with an unsent post (#40478 by @crafkaz)
- Fix email footer spacing around custom footer text (#40440 by @mjankowski)

## Upgrade notes

To get the code for v4.7.3, use `git fetch && git checkout v4.7.3`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.7.2.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.7.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.7.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.6.9 - 2026-10-01
Source: https://github.com/mastodon/mastodon/releases/tag/v4.6.9

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Update dependencies

### Added

- Add logging of account data removal (#40572 by @ClearlyClaire)

### Changed

- Change account self-deletion page to always ask to confirm username (#40576 and #40733 by @ClearlyClaire)

### Fixed

- Fix threads leak by updating dependency aws-sdk-s3
- Fix inconsistent horizontal page padding between profile and profile editor (#40700 by @diondiondion)
- Fix server error on registration for wrong DOB (#40607 by @sudeeptarlekar)
- Fix quotes disclaimer disappearing on posts with no quote (#40587 by @crafkaz)
- Fix `POST /api/v1/accounts` still being accessible when `SSO_ACCOUNT_SIGN_UP` is set (#40681 by @ClearlyClaire)
- Fix reported statuses not being deleted after account deletion (#40650 by @ClearlyClaire)
- Fix mobile navigation covering up "Next step" button during onboarding (#40634 by @diondiondion)
- Fix rate limits not normalizing submitted e-mail addresses (#40658 by @Gargron)
- Fix moderators being able to issue a warning on moderators of higher position (#40646 by @ClearlyClaire)
- Fix description text overflowing on Overview landing page (#40272 by @diondiondion)
- Fix account avatar and header descriptions not being deleted when an account is deleted (#40621 by @ClearlyClaire)
- Fix deleted accounts not being removed from featured collections (#40623 by @ClearlyClaire)
- Fix `PreviewCardsStatus` records not being deleted on account deletion (#40624 by @ClearlyClaire)
- Fix replies order (#40481 by @OmmyZhang)
- Fix missing confirmation when leaving with an unsent post (#40478 by @crafkaz)

## Upgrade notes

To get the code for v4.6.9, use `git fetch && git checkout v4.6.9`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.6.0.

- Ruby: 3.3 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 22 or newer
- libvips: 8.13 or newer
- FFMpeg: 5.1 or newer

### Update steps

The following instructions are for updating from 4.6.8.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.6.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.6.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.

### v4.5.19 - 2026-10-01
Source: https://github.com/mastodon/mastodon/releases/tag/v4.5.19

<h1><picture>
  <source media="(prefers-color-scheme: dark)" srcset="./lib/assets/wordmark.dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="./lib/assets/wordmark.light.png?raw=true">
  <img alt="Mastodon" src="./lib/assets/wordmark.light.png?raw=true" height="34">
</picture></h1>

## Upgrade overview

This release contains upgrade notes that deviate from the norm:

ℹ️ Requires assets recompilation

For more information, view the complete release notes and scroll down to the upgrade instructions section.

## Changelog

### Security

- Update dependencies

### Added

- Add logging of account data removal (#40572 by @ClearlyClaire)

### Changed

- Change account self-deletion page to always ask to confirm username (#40576 and #40733 by @ClearlyClaire)

### Fixed

- Fix stuck sidekiq jobs by updating dependency sidekiq
- Fix server error on registration for wrong DOB (#40607 by @sudeeptarlekar)
- Fix quotes disclaimer disappearing on posts with no quote (#40587 by @crafkaz)
- Fix `POST /api/v1/accounts` still being accessible when `SSO_ACCOUNT_SIGN_UP` is set (#40681 by @ClearlyClaire)
- Fix reported statuses not being deleted after account deletion (#40650 by @ClearlyClaire)
- Fix rate limits not normalizing submitted e-mail addresses (#40658 by @Gargron)
- Fix moderators being able to issue a warning on moderators of higher position (#40646 by @ClearlyClaire)
- Fix `PreviewCardsStatus` records not being deleted on account deletion (#40624 by @ClearlyClaire)
- Fix replies order (#40481 by @OmmyZhang)

## Upgrade notes

To get the code for v4.5.19, use `git fetch && git checkout v4.5.19`.

> [!NOTE]
> As always, make sure you have backups of the database before performing any upgrades. If you are using docker-compose, this is how a backup command might look: `docker exec mastodon_db_1 pg_dump -Fc -U postgres postgres > name_of_the_backup.dump`

### Dependencies

External dependencies have not changed since v4.5.0.

- Ruby: 3.2 or newer
- PostgreSQL: 14 or newer
- Elasticsearch (recommended, for full-text search): 7.x (OpenSearch should also work)
- LibreTranslate (optional, for translations): 1.3.3 or newer
- Redis: 7.0 or newer
- Node: 20.19 or newer
- libvips (optional, instead of ImageMagick): 8.13 or newer
- ImageMagick (optional if using libvips): 6.9.7-7 or newer

### Update steps

The following instructions are for updating from 4.5.18.

If you are upgrading directly from an earlier release, please carefully read the upgrade notes for the skipped releases as well, as they often require extra steps such as database migrations. In particular, it is very important to read the [4.5.0 release notes](https://github.com/mastodon/mastodon/releases/tag/v4.5.0).

### Non-Docker

> [!TIP]
> The `charlock_holmes` gem may fail to build on some systems with recent versions of gcc.
If you run into this issue, try `BUNDLE_BUILD__CHARLOCK_HOLMES="--with-cxxflags=-std=c++17" bundle install`.

1. Install dependencies with `bundle install` and `yarn install --immutable`
2. Precompile the assets: `RAILS_ENV=production bundle exec rails assets:precompile`
3. Restart all Mastodon processes.

### When using Docker

1. Restart all Mastodon processes.