# umami upstream notes

Fetched 2027-01-02T11:58:02.461Z. Cite the Source URL of the section you used, never this file.

## https://github.com/umami-software/umami

### v3.6.0 - 2027-01-01
Source: https://github.com/umami-software/umami/releases/tag/v3.6.0

Umami `v3.6.0` brings a **redesigned interface**, a new **AI traffic report**, and settings that follow you across devices, along with security, tracking, and reporting fixes. All self-hosted users should upgrade.

## New features

### Redesigned interface

<img width="49%" alt="Website overview in light mode" src="https://github.com/user-attachments/assets/9762b6e3-2cea-489f-b336-dc7793249ae3" /> <img width="49%" alt="Website overview in dark mode" src="https://github.com/user-attachments/assets/391125ac-60f7-4f71-8bfd-94ab2a3bdb64" />

- New navigation with a collapsible sidebar, breadcrumbs, and dedicated pages for expanded metrics, event activity, event properties, and session properties
- Choose a base color and an accent color, and follow your device's light or dark mode
- Rebuilt charts with a bar/line toggle across reports
- Card views for websites, sessions, events, funnels, and goals
- Loading placeholders that keep pages from jumping around
- Redesigned replay player, realtime, revenue, UTM, attribution, performance, and error pages
- Better mobile layouts for replays, heatmaps, filters, and report tables

### AI traffic report

<img width="100%" alt="AI traffic report with visits by provider" src="https://github.com/user-attachments/assets/94e28ec3-6a04-42de-a733-87105f3c8b26" />

See which AI assistants send you visitors, including ChatGPT, Claude, Gemini, Copilot, Perplexity, DeepSeek, and Grok.

- Visits by provider over time, with landing pages and how each visit was identified
- Pick an event to see conversions from AI traffic
- Recognizes assistant links tagged with a UTM source when the referrer is missing

### Settings that follow you

Your theme, language, timezone, default date range, and other preferences are now saved to your account instead of the browser. Existing browser settings are uploaded for the first user who signs in on that browser.

### Boards

<img width="100%" alt="Board component picker with live preview and settings" src="https://github.com/user-attachments/assets/6ffa92a2-b15d-4596-9ab3-2e46725a4748" />

- Redesigned editor with a searchable component picker, live previews, and a settings panel
- Choose the board's website, pixel, or link from the board itself
- Panel badges link to the website, pixel, or link they show #4862

### Installation page

Admins can check the installed version, look for updates, and see record counts under **Admin → Installation**.

## Reporting improvements

- Funnel steps support built-in filters such as country, device, and referrer #4915 #4920
- Break down goals and funnels by screen, language, region, city, referrer, hostname, and UTM source, medium, or campaign
- Compare any key metric against another period on the Compare chart
- Search session properties and filter by their values
- New Host path view that counts page views by hostname and path
- New weekly traffic chart with a visitors/views toggle
- Faster ClickHouse queries when hourly rollups can be used, and faster event stats #4795
- Added Tajik, and improved Chinese, Japanese, Korean, Persian, and Russian translations #4814 #4037 #4846 #4871 #4909 #4698

## Security

- Upgraded Next.js to `16.5.3` (from `16.4.6` in v3.5.1).
- The Docker image now uses Node.js `24.24.0`. Rebuild or re-pull your images to pick this up.
- Shared pages enforce their Sessions and Filters settings on all analytics requests, and show Distinct IDs only when Sessions is shared.
- Share links stop working when their website, link, or pixel is deleted, and website share slugs are returned only to signed-in users.
- Board components accept only the settings their editor offers.
- Tightened API key route checks and team access code visibility.
- Made website domain validation faster, limited how long regex filters can run on PostgreSQL, and disallowed back references in them.
- Heatmap previews load only from the website's own origin.
- Spreadsheet formulas are escaped in dashboard CSV downloads.
- Recordings skip hidden inputs and leave query strings and fragments out of page URLs.
- Raised the security floors for vulnerable transitive dependencies. #4845

## Fixes

**Tracking**
- The tracker starts once the page is parsed instead of waiting for every image, so quick visits are no longer missed #4953
- Correct URLs after relative history navigation #4937
- Pages without layout shifts report a CLS of 0 instead of no data #4899
- Error reports respect `data-fetch-credentials` #4902
- NUL characters are removed from collected data before it is stored #4880

**Reports and filters**
- A single event can no longer satisfy consecutive funnel steps #4893
- Repeated steps in journeys no longer push out later steps #4955
- Date filters use the same timezone as the chart, including timezones with sub-hour offsets #5035 #5036
- Filter values containing commas, or values such as `t.co`, match correctly #4926 #5002
- Segments, filters, and table searches no longer override each other #4869
- Realtime counts each visitor once across the time span #4927
- Numeric event properties keep their decimals #5030
- Heatmap clicks line up with the page preview #4841 #4765
- Website list charts respect the website's reset date and end at the current time #4900 #4691

**Everything else**
- Reports on team websites are kept when their creator is deleted #5000
- Taken slugs for links, pixels, and shares show a clear error #4959
- Website domains accept IPv4 addresses #4945
- The GeoIP database loads only once when many requests arrive at startup, avoiding memory spikes #4988
- Docker containers start about 10 seconds sooner and respect a configured bind address #4774 #4767
- Podman passes `API_URL` and `TWO_FACTOR_ENCRYPTION_KEY` to the container #4934
- App icons and the manifest respect the base path #4925
- MCP date-only end dates include the whole day, and page metrics are labeled as visitors #5018 #5019

## API updates

- New endpoints for AI traffic, user settings, stats series, and goal and funnel overviews
- Refreshed API client types

## Upgrade notes

- The theme follows your device by default. Choose Light or Dark in your preferences to keep it fixed.
- Events and session data keep at most 50 properties, matching the documented limit. Extra properties are dropped.
- Shared pages that need to show Distinct IDs must include the Sessions section.
- Some visits may move to the AI channel from Direct or Referral, including in past date ranges, because AI sources are now recognized more accurately.
- Building from source needs at least 4 GiB of available memory. On smaller servers, use the prebuilt Docker image. #4944

This release includes database migrations:

- PostgreSQL: `28_add_user_config`, `29_add_ai_requests`

## Thanks

@GuangminJu @AdityaPagare619 @anvme @thiteswapnil1212-hue @jonhvito @arnavsharma93 @wangentong50-cmyk @Tsfuture2 @rafiferdos @mdtbmw @rajvveer @zuromu @jkugsiya @Yashh56 @rodrigomcps @IbrahimHafez1 @searchformyusername @nishchayg9775 @reslear @God-2077 @Prezto5 @ashudhanda @VitorCoelho @mohammad-modares @hendraaagil @davidcelekli @CokeRoach @JomGeorge66 @lumpen-mya @KPuetten @nabeel-ncz @drlecks @gweber @iammerlijn @giorgiomonticelli @ismoil77 @evnchn @FrancocDev @AryaKesharwani @MatHoyer @mckoss @LZWcc @szerintedmi @farisbasha @pcbeingused33 @sanderbongers @birkskyum @rogervokma-stack

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.5.1...v3.6.0

### v3.5.1 - 2026-12-02
Source: https://github.com/umami-software/umami/releases/tag/v3.5.1

Umami v3.5.1 is a maintenance release with funnel and goal improvements, a new Event properties board component, network-based traffic filtering, and security, tracking, and reporting fixes.

## Updates
- Added a strict order option to funnels, so each step must be the very next page view or event. Funnel steps now match only page views or only custom events, based on the step type.
- Added maximized funnel and goal views with a conversion summary, time between steps, breakdowns by session attribute, and conversion over time. #4568
- Added an Event properties board component that breaks down a custom event by one of its properties, with an Other slice for values past the top 100. #4803 #4813 #4816
- Added `IGNORE_ASN` to exclude traffic from specific networks, for example `IGNORE_ASN=45102,AS132203`. The GeoLite2-ASN database is now downloaded at build time; if the download fails, the build continues without it.
- On touch screens, the first tap on a chart bar shows its value and a second tap zooms into its date range. #4802
- Dashboard routes now show a recoverable error state instead of failing to render. #4494 #4753

## Security
- Upgraded Next.js to 16.4.6 (from 16.4.2 in v3.5.0).
- Bumped the Docker base image to Node 22.23.5 for the November Node.js security release. Rebuild or re-pull your images to pick this up.
- Re-scope board share tokens to the board's current entities on each request, and never expose session data through board shares.
- Require current website access to open saved reports.
- Require a signed-in user's own access to list shares for boards, links, and pixels.
- Apply the global user role to update, delete, team member removal, team deletion, and website transfer permission checks.
- Normalize request paths before checking whether an API key is allowed on a route.
- Tightened link destination URL validation.
- Raised the security floors for vulnerable transitive dependencies.

## Fixes
- Tracker records page views on browser back/forward navigation, ignores hash-only changes, and keeps the referrer intact. #4787 #4788
- Tracked link clicks no longer wait for the collector to respond; they wait only for an async `beforeSend`, including promise-like results.
- Custom events now count toward visit duration, so a single-page visit with a custom event is no longer a bounce. #3518
- Filtered revenue referrers and channels are credited to the first event matching the traffic-source filters, and PostgreSQL no longer counts a session's revenue more than once. #4808
- Funnel step times are now measured between matched events.
- Property filters keep trailing digits in property names. #4822
- Website domains accept single-label hostnames. #4828
- Removed the Distinct ID column from replay tables.
- Extra date labels on single-day Search charts.
- Update notice banner display.
- Date formatting for Galician, Urdu, and Sinhala, and the Russian translation of "Breakdown". #4643 #4789 #4635

## API updates
- New saved funnel chart, breakdown, and times endpoints, and goal chart, breakdown, and summary endpoints
- `strict` parameter for funnels
- Event data values responses include a `grandTotal` of all values before the top-100 limit
- Refreshed API client types

## Thanks
@pcbeingused33 @goranai @shondsouza @Till3005 @SudeepGowda55 @RealAdii @xlb3055 @savinmikhail

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.5.0...v3.5.1

### v3.5.0 - 2026-11-12
Source: https://github.com/umami-software/umami/releases/tag/v3.5.0

Umami `v3.5.0` adds **browser error tracking**, improved replay navigation, and fixes across tracking, reporting, and sharing.

## New features

### Browser error tracking

Capture JavaScript errors alongside your analytics and investigate affected visits.

- Automatically capture uncaught exceptions and unhandled promise rejections with `data-errors="true"`
- Capture handled errors with `umami.captureException()`
- Group errors into issues with stack traces, occurrence counts, and session details
- Resolve, ignore, and reopen issues
- Search and filter by release, environment, browser, and page path

### Replays and navigation

- Previous/next replay controls with left/right arrow keyboard shortcuts
- Distinct visitor IDs in replay lists
- Team websites available in the website switcher outside a team
- Dashboard access from mobile navigation

### Tracking and preferences

- Configure the tracker and recorder through `window.umamiConfig`, with script attributes taking precedence
- Optional client-provided session salts and hourly, daily, weekly, or monthly tracker salt rotation, enabled server-side with `ENABLE_CLIENT_SALT`
- Expanded server-side `SALT_ROTATION` options, including fixed salts
- `TRUSTED_PROXIES` configuration for client IP detection behind multiple proxies
- A 12/24-hour clock preference

## Reporting improvements

- Click a website chart bar to zoom into its date range
- Select custom date ranges in a single two-month calendar
- Compare an ongoing period against the equivalent elapsed portion of the previous period
- Improved comparison chart alignment, timezone handling, and daylight-saving transitions
- Retention cell shading relative to the highest visible value
- Session referrers in Session Overview and active visitor indicators in the realtime log
- Faster attribution, funnel, and paginated queries

## Security

- Require changing the seeded administrator password before continuing
- Enforce required two-factor enrollment on the server and harden verification against concurrent attempts and code reuse
- Revalidate share tokens against current share settings so deletion and permission changes take effect
- Restrict board shares from exposing raw event, session, revenue, and realtime activity data
- Tighten team permissions, password updates, and API key route checks
- Validate link destinations and collection input more strictly

## Fixes

- Session resets, identity attribution, and concurrent anonymous-session claims
- Redis-backed login sessions expiring during active use
- Stale website, link, and pixel caches after updates or deletion
- Background-tab and prerendered-page performance measurements
- Heatmap overlays in Safari, snapshot sizing, and tracking inside preview frames
- Retention cohort dates, full-month navigation, and invalid custom date selections
- Search text being overwritten by delayed navigation
- Custom wildcard selections and missing values in negative filters
- Board ownership when transferring websites
- Docker/Podman server binding
- Translation, accessibility, and responsive layout issues

## API updates

- Optional `period` parameters on analytics endpoints, including `today`, `24h`, `7d`, and `30d`
- `visitId` in website event responses
- New error tracking endpoints and refreshed API client types
- Corrected event-filter handling in MCP tools

## Upgrade notes

- **`APP_SECRET` must be set explicitly.** Falling back to `DATABASE_URL` is no longer supported.
- Node.js **20.19+** is required; Node.js 22 LTS is recommended.
- Password changes are now under **Settings → Security**.
- The public `/api/config` endpoint has been removed.

This release includes database migrations:

- PostgreSQL: `27_add_error_tracking`

**Full Changelog:** [v3.4.1…v3.5.0](https://github.com/umami-software/umami/compare/v3.4.1...v3.5.0)

## Thanks

@anandghegde @Na5co @SulimanAbdulrazzaq @lidarbtc @4RH1T3CT0R7 @pOwn3d @Yashh56 @basstiekema @rubenmarcus @GalletitaDeAnis @sviat-barbutsa @zi0r @lemonteaau @maxence-cebios @sahil2448 @drakeo338 @TupiC @Enesuygurs @Vishesh-Verma-07 @CloudCorpRecords @Virako @twiesing @christianhuth @ghazy2001 @pcbeingused333 @Debasishhh @GhaithZamrik @Karanvir1729

### v3.4.1 - 2026-10-23
Source: https://github.com/umami-software/umami/releases/tag/v3.4.1

Umami `v3.4.1` is mainly a **security hotfix**. It updates vulnerable dependencies and the Docker base image. All self-hosted users should upgrade.

## Security

- Upgraded Next.js to `16.4.2` (from `16.3.4` in v3.4.0). This fixes a critical RCE in `next/og`, SSRF in image optimization, cache poisoning, and an information disclosure issue. #4645
- Upgraded React and React DOM to `19.3.1`.
- Pinned the Docker base image to Node `22.23.4-alpine`, which includes the October 2026 Node.js security fixes. Rebuild or re-pull your images to pick this up. #4657
- Upgraded `@modelcontextprotocol/server` to `2.3.1` and `@modelcontextprotocol/client` to `^2.3.1`. This fixes an OAuth credential leak (GHSA-6qxp-vccf-f47h) along with other advisories. #4645 #4661
- Raised the security floors for vulnerable transitive dependencies: `vite`, `undici`, `sharp`, `shell-quote`, `brace-expansion`, `fast-uri`, `postcss-selector-parser`, and `source-map-js`. #4645 #4661

## Other

- CI now runs the required checks for pull requests from forks, and the Gitleaks scan still works when the previous commit is not available. #4663

## Migrations

None.

## Thanks

@LJC-god

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.4.0...v3.4.1

### v3.4.0 - 2026-09-17
Source: https://github.com/umami-software/umami/releases/tag/v3.4.0

Umami `v3.4.0` is here with new **Annotations**, **MCP support**, API key management, a typed API client, session property segments, and security, analytics, and UI improvements.

## New features

### Annotations

Add dated notes to your website charts to keep launches, campaigns, and other important events alongside your analytics.

- Chart markers for website annotations
- Create, edit, and delete annotations
- All-day and time-specific notes
- Annotation management and date picker improvements

### Model Context Protocol (MCP)

Connect MCP-compatible assistants to Umami to explore your analytics with read-only tools.

- Tools for traffic, events, sessions, funnels, goals, journeys, retention, attribution, revenue, performance, segments, and annotations
- Remote HTTP endpoint and local stdio support through `@umami/mcp`
- API key authentication with existing user and team permissions
- Self-hosted endpoint disabled by default; set `MCP_ENABLED=1` to enable `/mcp`

See the [MCP setup guide](https://github.com/umami-software/umami/blob/v3.4.0/packages/mcp/README.md) for configuration and examples.

### API keys and typed API client

- Create and revoke account API keys under **Settings → API keys**
- New `@umami/api-client` TypeScript package generated from Umami's OpenAPI contracts
- Typed request parameters and responses, structured errors, and ESM/CommonJS support
- Generated OpenAPI documentation with endpoint and field descriptions

### Analytics APIs

- Website-scoped GET endpoints for analytics queries
- Dedicated saved funnel and goal resources and stats endpoints
- Separate performance stats, chart, and metrics datasets
- Dedicated UTM metrics endpoint
- Legacy report APIs preserved through compatibility handlers

See the [report API migration guide](https://github.com/umami-software/umami/blob/v3.4.0/docs/report-api-migration.md) for endpoint mappings and compatibility details.

### Segments and tracking

- Save session property filters in segments and combine them with active filters. #4507
- Set a visitor identity through the tracker `data-distinct-id` attribute. #4421
- Added New Taiwan Dollar (TWD) and Icelandic Króna (ISK) revenue currencies. #4444 #4516
- Added Georgian and Azerbaijani translations. #4495 #4520

## Security

- Reject partial 2FA tokens for authenticated API access
- Bind authenticated sessions to password fingerprints
- Exclude deleted teams from access checks and invalidate their join codes
- Prevent website reassignment when updating reports
- Added Gitleaks secret scanning and refreshed security dependency overrides

## Migrations

This release includes schema migrations for annotations and API keys:

- `prisma/migrations/25_add_annotation`
- `prisma/migrations/26_add_api_key`

Migrations run automatically during the build process. Existing saved report definitions and IDs are retained by the analytics API changes.

## Fixes

- PostgreSQL and ClickHouse timezone inconsistencies. #4541 #3810
- Identified visitors sharing an IP address and user agent now receive separate sessions by distinct ID
- PostgreSQL session activity queries use correlated `EXISTS` to improve query behavior. #4528
- Removed unnecessary sorting from PostgreSQL visitor count queries. #4523
- API client path parameter handling
- Commas in regular-expression filter values are preserved. #4496
- Filter values stay in sync when operators change
- Custom page selector values. #4490
- Wildcard controls in goal and funnel forms
- Creating a board without a description. #4469
- Board handling when a referenced website has been deleted
- Pasting one-time passwords on mobile. #4465
- Fullscreen date filter dropdown on mobile
- Manage teams navigation respects the configured base path. #4502
- Hidden sidebar scrollbar when collapsed. #4472
- Full path metric label tooltips. #4533
- Website selector behavior, event detail wrapping, and chart tooltip styling

## Updates

- Next.js `16.3.4`
- Prisma `7.10.0`
- React `19.3.0`
- React Zen component library upgrades and shared theme tokens
- Refined team navigation and top navigation selectors
- API integration coverage for PostgreSQL and ClickHouse
- OpenAPI and generated client validation in CI
- Runtime, frontend, build tooling, and security dependency updates

## Thanks

@Alphapin @GroophyLifefor @JoeJoeflyn @MontejoJorge @bm1016bm-svg @brantsrasmus @dongwonmoon @flamelin @franciscao633 @jamalkamaladdin @justadityaraj @luca-seemann @lukkshh @nicolas2601

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.3.1...v3.4.0

### v3.3.1 - 2026-08-20
Source: https://github.com/umami-software/umami/releases/tag/v3.3.1

Umami `v3.3.1` is a maintenance release focused on safer upgrades, tracking correctness, analytics accuracy, and UI fixes.

## Updates

- Hardened two-factor authentication when **TWO_FACTOR_ENCRYPTION_KEY** is missing or invalid, with safer API enforcement and clearer configuration feedback. #4443
- Preserved the root path when **REMOVE_TRAILING_SLASH** is enabled and reset tracker visit state when a session drifts. #4152
- Fixed event property filtering so fields and values respect the selected event name. #4461
- Preserved events without matching session records and stabilized relational event pagination. #4462
- Improved expanded metrics query performance and fixed funnel steps containing null event values.
- Preserved zero and false values in website value responses.
- Improved handling of username conflicts involving deleted users.
- Added broader coverage for 2FA status, setup, verification, disable, admin, team, and login flows.
- Preserved menu item actions in admin dropdowns. #4453
- Fixed expanded-menu spacing and realtime search bar styling.
- Added missing 2FA translations and polished Traditional Chinese 2FA copy.

## Migrations

- Added prisma/migrations/24_lowercase_username to normalize usernames from pre-3.2 installations while safely handling conflicts with soft-deleted accounts.

## Thanks

@nrps9909 @tomazic89 @NoiceHax

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.3.0...v3.3.1

### v3.3.0 - 2026-08-12
Source: https://github.com/umami-software/umami/releases/tag/v3.3.0

Umami `v3.3.0` is here with new **Two-Factor Authentication**, session identity stitching, property filtering, board cloning, sparklines, improved bounce detection, and a large set of security, performance, and UI fixes.

## New features

### Two-Factor Authentication (2FA)

<img width="600px" alt="image" src="https://github.com/user-attachments/assets/8fe7eae6-e8c6-47a6-9af1-f60989ea144d" />

Umami now supports TOTP-based two-factor authentication for self-hosted installs.

- 2FA setup with QR code and manual key entry
- Backup codes for account recovery
- 2FA step integrated into the login flow
- User security settings page
- Team-level 2FA enforcement settings
- Admin security settings and 2FA reset for users
- Rate limiting with `429` responses on repeated failed attempts
- Transactional backup code handling to prevent double-use race conditions

### Session identity stitching

<img width="800px" alt="image" src="https://github.com/user-attachments/assets/91febf4b-c8d9-4170-928d-0e5205953ce9" />

Sessions are now stitched together when a visitor is identified, giving you a complete view of activity across devices and visits.

- Identified sessions are linked for post-identify reads
- Linked ID displayed in the session profile
- Session delete feature for relational databases #2940
- Session modals use full-height layouts with improved mobile behavior

### Session and event property filtering

<img alt="image" src="https://github.com/user-attachments/assets/d3c15514-2416-4662-8fa5-b6fe8b9865e3" />

Filter your data using session and event properties. #2945 #4008

- Property filters across session and event data views
- Unique session data entries enforced at the database level
- Duplicate data types resolved using dominant type logic
- Performance improvements for session activity queries

### Board cloning

Boards can now be cloned, making it easy to duplicate and iterate on dashboards.

### Sparklines

<img alt="image" src="https://github.com/user-attachments/assets/fa333079-bede-48f4-a399-4ddaf8c1ffc0" />

Website, Link, and Pixel tables now display sparklines for a quick visual overview of activity.

### Tracking code workflow

Adding a new website now walks you through installing the tracking code.

### Bounce detection

- Simplified bounce definition for SPA websites
- Optimized bounce detection queries

### Tracker and API improvements

- Tracker build converted to TypeScript with published type definitions
- `recorder.js` CORS header support #4426
- Punycode domain support #2170
- Same-domain referrers are no longer saved and path-only referrers resolve correctly
- IRR (Iranian Rial) added to supported currencies
- Improved Persian (fa-IR) support and Hebrew RTL support
- Organic Facebook traffic channel attribution #4297
- Web app manifest fetched with credentials

## Security

- Server-side validation for website name and domain input
- Hardened event data deletion #4435
- Hardened report references in boards
- Minimum 8-character slug enforced on share link create/update #4376
- Channel metrics literals escaped in queries
- Docker runtime image CVE fixes and bundled npm removed
- 2FA encryption key validation and transactional OTP handling

## Migrations

This release includes schema migrations for session linking, 2FA, and session data:

- `prisma/migrations/21_add_session_link`
- `prisma/migrations/22_add_2fa`
- `prisma/migrations/23_update_session_data`

Migrations run automatically during the build process.

## Fixes

- Funnel validation #4434
- Revenue query filtering #4286
- Board funnel and goal preview
- ComboBox and MultiSelect issues #4355
- Session modal issues on mobile #4358
- Session modals dismiss when clicking outside
- Dashboard empty-state Edit label
- `formatLongNumber` billions calculation
- Custom `CLIENT_IP_HEADER` not parsing `x-forwarded-for` chains
- `GROUP BY` error in event data queries on PostgreSQL
- Identified session ID generation
- Session 404 handling with added test coverage
- Heatmap and session replay mobile layouts #4417
- Heatmap iframe alignment and viewport clipping
- Website transfer state bug
- Dialog context error in language popover
- Docker `ALLOWED_FRAME_URLS` resolved from the runtime environment
- Docker server runs as PID 1 to drop idle launcher processes
- Website events query performance and activity search persistence
- Sidebar navigation accessibility and layout improvements
- Themed overlay scroll areas replacing global scrollbars
- Missing translations for Russian, Korean, Spanish, German, and European Portuguese

## Updates

- Next.js `16.3.0`
- Prisma `7.9.1`
- React Zen component library upgrades
- Tracker type checking added to the build
- Runtime, frontend, and security dependency updates

## Thanks

@boutterudy @Yashh56 @sushant-kataria @maxiride @Niki2k1 @mamal72 @m0sth8 @Sagittarius @luca-seemann @brantsrasmus @imparpaulo01 @sarmah-rup @rogerhmar @ShubhamPathak1 @leonacostaok @Kopaev @daeho-ro @PeterUstinox @Sebasmzt @sebiweise @anvme

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.2.0...v3.3.0

### v3.2.0 - 2026-06-24
Source: https://github.com/umami-software/umami/releases/tag/v3.2.0

Umami `v3.2.0` is here with new **Heatmaps**, improved properties reporting, better Session Replay controls, revenue report improvements, and a large set of security, performance, and UI fixes.

## New features

### Heatmaps

<img width="1272" height="966" alt="image" src="https://github.com/user-attachments/assets/69839459-3dd9-4dc6-9056-0b63d17bdb75" />


Heatmaps are now available as a first-class website report. Use click and scroll heatmaps to understand where visitors interact with each page, with overlays rendered from captured replay snapshots.

- Click and scroll heatmap reports
- Snapshot-based rendering with iframe previews
- Page path filtering
- Screen-width grouping for responsive layouts
- Depth labels and improved overlay scaling
- Self-hosted heatmap recording and storage support

### Session Replay improvements

Session Replay received a round of reliability, filtering, and playback improvements.

- Replay filters for finding sessions faster
- Fragmented replay events are normalized for playback
- Full rrweb snapshots are handled as separate replay chunks
- Replay payloads are chunked and oversized payloads are rejected
- Replay events flush on `pagehide` with a shorter interval
- Mobile layout and modal styling improvements

### Event and session property reporting

<img width="1331" height="1009" alt="image" src="https://github.com/user-attachments/assets/d8afe33f-fa6b-434a-9b38-a73ad78f1a2e" />

Property reports now support richer data types and reusable charting across both event data and session data.

- Event data filters for booleans, dates, and arrays
- Event data charts for arrays, booleans, dates, and numeric values
- Session data screens with filtering, pivot tables, and property charts
- Property filter UI shared across event and session data
- Query optimizations for session property filters

### Revenue reporting

Revenue reports have been split into focused APIs and views for better performance and flexibility.

- Cumulative mode for revenue charts
- Separate revenue chart, metrics, stats, and session queries
- Revenue metrics table and metrics bar
- Improved realtime report UI

### DataGrid and table improvements

- Manual table/card view toggle for DataGrid
- Sorting on non-analytics tables, including websites, boards, links, pixels, teams, and admin tables
- Horizontal scrolling for overflowing tables
- Stable event chart colors across date range changes
- Hidden events stay hidden when the date range changes

### Tracker and API improvements

- `data-auto-pageview` tracker attribute to suppress SPA pageview tracking when auto-pageview is disabled
- Tracker click handling for annotated containers
- Graceful handling for invalid `pushState` URLs
- URL query values included in pages report display
- LLM channel logic
- URL pageview metric and expanded metric support
- Configurable internal API URL handling

### Sharing

- Share page options for filtering and theme enforcement
- Share-token permissions for websites, boards, links, and pixels
- Board share entity authorization fixes
- Unrestricted access for share tokens without section flags

## Security

- Invalidates authenticated sessions after password changes
- Sanitizes sensitive data in logs
- Hides internal Prisma and database errors from API responses
- Hardens analytics writes and avoids leaking internal server errors to clients
- Validates SSO redirect URLs before setting auth tokens
- Restricts team owner assignment to admins
- Enforces team role hierarchy on user updates and removals
- Fixes share token confusion vulnerabilities
- Tightens API access checks by website section and share permissions
- Sanitizes CSV exports against formula injection
- Limits batch API payloads to 500 items
- Uses authenticated Redis keys on logout

## Migrations

This release includes schema migrations for Heatmaps and event/session data pivot support:

- `prisma/migrations/20_add_heatmap`

Migrations run automatically during the build process.

## Fixes

- Retention report completeness
- Dashboard and Board editing in Firefox #4168
- Funnel alias issues #4144
- Ambiguous query errors #4176
- Username login case-insensitivity #3981
- Redirect logged-in users away from the login page
- Active users indicator realtime link
- Website selector dropdown limit increased from 10 to 100
- DataGrid pagination preserving query params
- Long URLs in Links table pushing action buttons off-screen
- Long distinct IDs in session info
- Invalid dates causing Firefox event chart errors
- NaN timestamps breaking event charts in Firefox
- Pages report `url_query` display
- Empty and null value handling
- Malformed client IP handling in `/api/send`
- Invalid IP and localhost lookup failures in location detection
- Channel metrics queries
- Column alias collisions in session filters
- Pie chart rendering without a default height
- Broken demo link in the README
- Missing translations and consistency updates across multiple locales
- Country and flag data updates

## Updates

- Next.js `16.2.6`
- Prisma `7.8.0`
- Cypress and Jest test suites migrated to Playwright and Vitest
- GitHub workflows migrated to Blacksmith runners
- Runtime, frontend, and security dependency updates

## Thanks

@nurlennart @IEBqp @Maxime-J @Karthited @Nirator78 @manuelfesantos @JLUpengjiaji @yhyasyrian @tairosonloa @c0ball @anvme @yancat160 @seojcarlos @God-2077 @sputnik-mac @avasis-ai @SAYOUNCDR @nielskaspers @AymanAlSuleihi @gputier @ElfenB @ip00 @swayam-mishra @mturac @KadirFiratFTW @Kyzenkms

**Full Changelog**: https://github.com/umami-software/umami/compare/v3.1.0...v3.2.0

### v3.1.0 - 2026-04-16
Source: https://github.com/umami-software/umami/releases/tag/v3.1.0

Umami `v3.1.0` is here with a ton of new features, including the much-anticipated **Boards** and **Session Replay**. This release also brings Web Vitals performance tracking, a redesigned share page, and hundreds of fixes and improvements.

## New features

### Boards

<img width="2048" height="1088" alt="image" src="https://github.com/user-attachments/assets/92f55a0b-96ca-4084-af5c-7dfb5f7805b1" />

Boards are here! Create your own custom dashboards by composing components on a flexible row/column canvas. Pick from charts, tables, and metric components, bind them to any website, and share the finished board with your team.

- Row/column layout editor with resize, reorder, and remove controls
- Per-component website binding and live preview
- Free-form `TextBlock` components for notes and section headers
- Board sharing, duplication, and table-level edit/delete actions
- Dashboard-wide date range and filter controls

### Session Replay

<img alt="image" src="https://github.com/user-attachments/assets/0b66c0d4-b0f6-4529-8e5e-95bad76fcc03" />

Watch real user sessions replayed in the browser. Session Replay is built on [rrweb](https://www.rrweb.io/) and works alongside your existing tracker.

- Configurable masking levels for privacy (defaults to *moderate*)
- Per-visit recording so replays stay short and focused
- Filterable replays table with event-level filtering
- Replay modal with mobile-friendly playback

### Web Vitals performance tracking

<img alt="image" src="https://github.com/user-attachments/assets/afe6f5a2-8b3c-42cf-926a-3c3b42a8eb63" />

Track Core Web Vitals (LCP, INP, CLS, FCP, TTFB) from your visitors' browsers. The redesigned Performance page shows industry-standard calculations with rating badges for each metric.

### Redesigned share page

<img width="400" alt="image" src="https://github.com/user-attachments/assets/589983c5-5e63-447f-add2-3dfadf831d7f" />

Share pages have a fresh look with full mobile support, a collapsible sidenav, and per-share display options. You can now:

- Name each share link
- Choose which sections visitors can see (overview, events, etc.)
- Apply filtered navigation so visitors only see what you want

### Filters, segments, and cohorts

- **OR logic** across filters, segments, and cohorts
- **Regex operators** for more powerful matching
- **Multiselect** on equals/not-equals operators
- UTM filters and fields exposed throughout the app
- **Exclude bounces** toggle with filter-form integration

### Funnels

- Per-step event property filters in both funnel creation and overview
- Wildcard support in the goals report

### Other improvements

- Custom slug support for Links
- Pixel and Link detail pages with sharing
- `MetricsBar` added to the Events page
- Event type filter on Journeys
- Time unit selector (hour/day/month)
- Distinct ID available as a filter and metric dimension
- Cache-control headers on `GET` responses
- `SKIP_BUILD_GEO` env variable to skip geo DB build
- Configurable salt rotation period via env vars
- EdgeOne geolocation headers
- Version endpoint and settings display
- Download for breakdown reports
- Pagination limit on event charts, metrics tables, and UTM reports

### Admin & internationalization

- Migrated from `react-intl` to `next-intl` with all 51 locale files translated
- Adopted the [`react-zen`](https://zen.umami.is) design system across the app
- Consolidated top navigation with embedded selectors for websites, boards, links, and pixels
- Team validation and redirect for invalid teams
- Team-gated feature resolution via Redis

## Security

- Fixed IDOR vulnerabilities in reports and segments
- Blocked share tokens from all editing permissions and API modifications
- Restricted `x-umami-client-*` headers to cloud mode
- Various dependency vulnerability fixes (tar, ajv, jws, brace-expansion, next)

## Migrations

This release includes schema migrations for Boards, Shares, Session Replay, and board duplicate-key handling. Migrations run automatically during the build process.

## Fixes

- PostgreSQL 12/13 syntax error in Journeys #3970
- Implicit alias syntax error in Postgres session and event queries #4147
- `name` alias compatibility for Postgres 12 relational queries #3970
- Table alias missing in `filterQuery` #3869
- Timezone not applied to relational queries #3975
- Revenue chart timezone mismatch #4107
- Ambiguous `session_id` errors in SQL queries
- Breakdown alias column not found
- `www.` prefix not stripped during hostname comparison #3256
- Minute label formatting #3088
- Website select page size limited to 10 #3913
- Deleted website visibility #3865
- `BASE_PATH` support #4064
- Pixel event tracking #4028
- Pagination issues #4029
- Login email case-sensitivity #3981
- Tracker double-initialization when script injected more than once
- Tracker fetch priority now set to low #3642
- `robots.txt` fixes #3996
- Goals wildcard support #4086
- MetricsBar on Events page #3830
- Distinct ID in filters / expanded metrics #3861
- Team admin workflow for team members #2767
- Event type filter for Journeys #2803
- Salt rotation configurable via env #3427
- Share token allowing access to pages with undefined share params
- Fix #4058 (pixel tracking null referrer)
- Autofill background color in forms
- Denied storage access in tracker
- Prisma session race condition
- Docker Prisma migrate and stray query log
- Monthly truncation timezone issue
- Share page retention and logo margins
- Filters persisting across website change
- "All time" filter on websites with no data
- Japanese translation for "breakdown" label
- UAE emirate names in `iso-3166-2.json`
- IPv6 handling for client IP detection
- Numerous mobile UI fixes across admin, nav, share, and team screens

## Updates

- Next.js `16.2.4`
- Prisma `7.6.0`
- Minimum Node.js version bumped to `22` (Prisma 7 requirement)

## Thanks

@Yashh56 @boutterudy @AymanAlSuleihi @juanisidoro @cryst-hq @RaenonX @PaiJi @Gouttfi @AlejandroGispert @lawrence3699 @kkhys @journry789 @sputnik-mac @sbozh @Mintimate @Mravuri96 @maphubs @maennenajere @XahidEx @IndraGunawan @GochoMugo @FEgor04 @Nayrode @diogotcorreia @dyanakiev @fauzora @BrentRobert @hilja

### v3.0.3 - 2025-12-12
Source: https://github.com/umami-software/umami/releases/tag/v3.0.3

Patch release for the latest Next.js security issue. See https://nextjs.org/blog/security-update-2025-12-11

### v2.20.2 - 2025-12-12
Source: https://github.com/umami-software/umami/releases/tag/v2.20.2

Patch release for the latest Next.js security issue. See https://nextjs.org/blog/security-update-2025-12-11

### v2.20.1 - 2025-12-07
Source: https://github.com/umami-software/umami/releases/tag/v2.20.1

This is a patch release to address the Next.js [CVE](https://nextjs.org/blog/CVE-2025-66478). The previous release did not update the affected React versions, only Next.js. This release also fixes some Docker build issues.

### v2.20.0 - 2025-12-05
Source: https://github.com/umami-software/umami/releases/tag/v2.20.0

This release is only to address the the Next.js [CVE](https://nextjs.org/blog/CVE-2025-66478) for v2.

### v3.0.2 - 2025-12-04
Source: https://github.com/umami-software/umami/releases/tag/v3.0.2

This is a patch release to address the Next.js [CVE](https://nextjs.org/blog/CVE-2025-66478) and fixes many bugs.

## Fixes
- Nextjs/RSC critical vulnerability #3829
- Time range selection back and forward arrows not jumping with correct steps #3828
- Links and Pixels are prefetched on dashboard #3814
- In the chart legend, when the URL is too long, the legend extends beyond the container boundaries, disrupting the page layout. #3813
- User is not able to switch back to My Account after switching to the Team #3802
- Reset of website stats is not possible after entries in Revenue table #3798
- Team workspace is not selectable after login #3796
- Error with long UTM parameters and click IDs #3790
- Direct visitors are missing on Channels (3.0.1) #3789
- "Last seen" - "First seen" fields broken since 3.0.1 #3775
- Tests are failing in 3.0.1 #3773
- Revenue sums not showing in 3.0.1 #3769
- Read-only prevents user from joining team #3764
- Regression: URL theme and lang parameters no longer work for public share links #3754

## Updates
- Next.js `15.5.7`
- Prisma `6.19.0`

## Thanks
@Lokimorty @imsyedabdullah @RaenonX @IndraGunawan

### v3.0.1 - 2025-11-18
Source: https://github.com/umami-software/umami/releases/tag/v3.0.1

This is a patch release that fixes many bugs.

## Fixes
- Password managers unable to detect email field on login form #3735
- Support local timezone for date period #3733
- Event data raw query failure #3732
- Website Stats API Call returns null in some fields #3712
- Loop when login page not accessed directly #3703
- Geo-location tracking (Country) broken in v3.0, showing "Unknown" for majority of visitors #3701 
- UX – Prevent exporting empty datasets #3699
- Events view for "Today" doesn't show all hourly columns #3697
- Realtime activity view basically unusable on mobile #3694
- No Revenue showing after update to 3.0.0 #3692
- Deprecated timezone 'Asia/Saigon' causes PostgreSQL error in Umami (chart shows empty) #3691
- Support local timezone for date period #3733
- Long links are cut off #3680
- Queries fail with Asia/Calcutta timezone → Postgres 22023 / Prisma P2010 (Umami 2.19.0) #3660
- Location statistics broken when tracking IPv6 clients #3616
- Invalid reference to FROM-clause entry for table "session_data" at character 362 #3545

## Thanks
@Maxime-J @Mintimate @prince0xdev @mathis5711

### v3.0.0 - 2025-11-07
Source: https://github.com/umami-software/umami/releases/tag/v3.0.0

We are excited to announce the release of Umami v3! This release comes with a new interface, lots of new features and enhancements and lays the groundwork for the future of the application. Read more about it on our [blog post](https://umami.is/blog/umami-v3).

## New features and improvements

### Updated UI

We've updated the UI to be more user friendly and help you see all your data at a glance. With the new navigation bar you can quickly see all your website content and even easily switch between websites with the embedded dropdown.

Additionally, all the previous reports have been separated out into individual pages for easier access.

<img width="1696" height="1442" alt="image" src="https://github.com/user-attachments/assets/f9d7405c-f5fb-4970-8d1f-0c4561301533" />

### Improved filters

Filters are now applied universally everywhere in the application via the query string. That means you can copy the URL to share with your team and it will remember what filters were applied.

We've also enhanced the filter form so that you can add and edit multiple filters at once.

<img width="853" height="761" alt="image" src="https://github.com/user-attachments/assets/0a171372-4e44-43bd-9e3c-14cc92996f47" />

### Segments and cohorts

Segments are a set of filters that you can save to use for later. For example, you can create a segment called *Windows users from the United States*, and apply it to your data via the filter form.

A cohort is a group of users who share a common event or experience during a specific time period, and are then tracked over time. For example, you can create a cohort called *Users who signed up in November*. You can then analyze retention or behavior over time. Just like segments, cohorts can be applied as a filter parameter.

### Links and pixels

Umami v3 introduces two additional elements you can use for tracking, links and pixels. Links are simply short URLs that redirect to another URL. You can use links to measure how often users are clicking on certain links or as download links to a file to see how many downloads
it received.

Pixels are invisible images your can embed elsewhere to measure traffic. For example, on external websites where you can't install a website tracker but can post images. You can also embed pixels into your emails to measure open rates, for example in a monthly newsletter to members.

Both links and pixels have their own stats pages just like websites.

### New admin page

There is a new dedicated admin page for admin users. You can view and make changes to all the users, websites and teams in the system.

<img width="1551" height="466" alt="image" src="https://github.com/user-attachments/assets/c035e560-fea1-4ed4-9934-5703d3e94403" />

### Coming soon

One feature that unfortunately didn't make it into this release was Boards. With boards, you would be able to create your own dashboards and components to display your data however you like. We're still hard at work on it and it will be available in the next release.

## Breaking changes

Umami v3 no longer supports MySQL as a database option, only PostgreSQL. If you want to migrate your data over we've written a [guide](https://umami.is/docs/guides/migrate-mysql-postgresql) to help you migrate.

## Updates
- Next `v15.5.3`
- Prisma `v6.18.0`

## Thanks

@mdotme @mcnaveen @kronthto @malwarepad @nickcmaynard @andreynering @matiasfacello @halkeye @fauzora @0xflotus @badmike @fnwbr @markkuhar

### v2.19.0 - 2025-07-27
Source: https://github.com/umami-software/umami/releases/tag/v2.19.0

Today we're excited to release Umami `v2.19.0`! This will likely be the final release of the `v2` series as we prepare for `v3`. In this release, we are preparing the underlying tables for the v3 migration.

## Features

### Data export

You can now export data directly from the UI. On the overview page, there is a download button that will get all the stats from the current page.

<img width="1395" height="668" alt="image" src="https://github.com/user-attachments/assets/cbe6d3c9-204b-4036-aacf-c747738cd26c" />

Additionally, you can download individual stats from different sections and from reports. All data returned is in CSV format.

<img width="1370" height="587" alt="image" src="https://github.com/user-attachments/assets/f2e2fdc2-bd2e-4149-8049-53202bf4e916" />


### Event properties chart/table view

You can now view custom event properties as a chart or as a table.

<img width="1334" height="629" alt="image" src="https://github.com/user-attachments/assets/3166a66b-95f7-4069-b2bb-6b2a069a5430" />

## Migrations

This release includes a migration to create a new table for holding revenue data.

If you have any revenue data, you will need to run the migration under `scripts/data-migrations/populate-revenue-table.sql`.


## Fixes
- Fixed environment variables so they work in Docker at runtime #3412
- Fixed malformed frameAncestors #3494
- Added keepalive to tracker fetch #3489
- Improved performance of send #3469
- URL hash is not included in record #3445

## Updates

- Language updates: Vietnamese, Arabic
- Upgraded Next to `15.3.3`
- Upgrade Prisma to `6.7.0`

## Thanks

@vedantbhavsar26 @sancho1952007 @sufyanfa @eoussama @abcsnoob @basbroek @vicke4 @AlexEscalante @alasjo @Sov3rain @KrakenWagen @querry43 @Nambers @ruchernchong @monyasau

### v2.18.1 - 2025-05-12
Source: https://github.com/umami-software/umami/releases/tag/v2.18.1

## Fixes
- Incorrect Channel Metrics caused by missing ReferrerQuery data #3403
- BASE_PATH issue with set-routes-manifest.js #3402
- Migrate data script for postgresql fails #3401
- Minutes not showing on realtime graph #3396
- Identify returns a 400 #3409

## Thanks
@tsykin @Maxime-J

### v2.18.0 - 2025-05-08
Source: https://github.com/umami-software/umami/releases/tag/v2.18.0

## Features

### Attribution report

The new Attribution report allows you to trace the source origin of a user so that you can measure the effectiveness of your ad campaigns and optimize your spend. This report also integrates revenue data so you can see which channels contribute the most to your sales.

Read [docs](https://umami.is/docs/reports/report-attribution).

![image](https://github.com/user-attachments/assets/be8de1d0-9547-4200-b445-ebbbd3a4622c)

### Distinct ID

We are introducing a new property for sessions called the **distinct ID**. This is a new parameter that lets you assign a ID to a session to help you identify a user later. 

To set a distinct ID, use the `umami.identify` method from the tracker.

```js
umami.identify('bob@aol.com');
```

In a server environment, you would send an event payload with a `id` parameter.

```json
{
  "payload": {
    "hostname": "your-hostname",
    "language": "en-US",
    "referrer": "",
    "screen": "1920x1080",
    "title": "dashboard",
    "url": "/",
    "website": "your-website-id",
    "id": "bob@aol.com"
  },
  "type": "event"
}
```

You can then search the distinct ID from the Sessions screen.

![image](https://github.com/user-attachments/assets/c4e6f6bc-2d61-40cb-bea2-31bce8204872)

Read [docs](https://umami.is/docs/distinct-ids).

### data-before-send attribute

We are introducing a new tracker attribute **`data-before-send`** that let's you define a function that will be called before data is sent. You can then inspect and modify the payload or cancel the send entirely. The function will take two parameters, `type` and `payload`. To continue with sending, you return a payload object. To cancel the send, return a false-y value.

First, define the function to be called.

```js
function beforeSendHandler(type, payload) {
  if (checkPayload(payload)) {
    return payload;
  }
  return false;
}
```

Then pass the name of the function using the `data-before-send` attribute.

```html
<script defer
  src="/script.js"
  data-website-id="7801d46c-afd2-424c-8680-4ea713b2002a"
  data-before-send="beforeSendHandler"></script>
```

### Events chart filtering

You can now filter custom events by clicking on an item in the events table.

![umami2](https://github.com/user-attachments/assets/0b3a8c13-ca56-4ffb-adbb-094079bf20b4)

### Alternative host for icons

The default host we use for displaying website favicons is `icons.duckduckgo.com`. Now you can use an alternative host with the environment variable `FAVICON_URL`. You need to pass a string with a token to replace the domain name. For example:

`https://icons.duckduckgo.com/ip3/{{domain}}.ico`

Some alternatives you can use:

`https://www.google.com/s2/favicons?domain={{domain}}`
`https://logo.clearbit.com/{{domain}}`

## Migrations

This release includes some database migrations that add new columns for handling UTM parameters. The migrations will
automatically run during the build process.

The migrations will only apply the new schema but not do any migration of old data.  The reason for this is we didn't 
want to hang up the build process for users with lots of data. Instead we will be providing scripts that you can run to migrate your
data separately.

To migrate your data for this release, use the SQL for your database from [here](https://raw.githubusercontent.com/umami-software/umami/901a6c558a7630df8fc33af4fad96f397e964474/scripts/data-migrations/convert-utm-clid-columns.sql)

## Fixes
- Empty event search #3329
- Realtime activity details not listed from newest to oldest #3330
- POST /api/auth/very Method not allowed | Outdated documentation? #3339
- Null region breaks Insights Report #3344
- Docker middleware #3357 
- CORS errors in Docker #3307 
- API requests are ignored if User-Agent is empty #3337
- Referrer data displayed in every table #3284
- Realtime View Graph and Activity are not in sync #3244

## Updates
- Upgraded Next to `15.3.1`
- Upgraded Prisma to `6.7.0`

## Thanks

@harryo @Cibiyanna26 @YoSev @Maxime-J @perso182 @astappiev @thomasdn @YektaDev @gjelbrim

### v2.17.0 - 2025-03-08
Source: https://github.com/umami-software/umami/releases/tag/v2.17.0

## Features

### Batch send

You can now send data in batches, for example when trying to import a lot of data through the API. Instead of sending a single payload object, you would send an array of objects. It will be processed by the same logic from `/api/send`. To use this feature, you would make a `POST` request to `/api/batch`.

### Payload overrides

When you send a request to `/api/send`, Umami pulls data from the request such as user-agent and IP address. Now you can provide your own values in the payload. This is useful when you're sending from a server or mobile environment where you are not using a web browser. The values you can provide are:

- **ip**: IP address. Note that when you send a custom IP address, the normal geo headers from hosts like Vercel and Cloudflare are ignored and a local lookup will be made to get the country and city data.
- **userAgent**: User agent string. Note this must be in a valid format or your request might be flagged as a bot.
- **timestamp**: UNIX timestamp in seconds. If passed in, Umami will record the data with the given timestamp instead of the current time.

### Do Not Track

You can respect users DNT setting by adding the parameter `data-do-not-track=true` on your tracker script.

## Fixes
- Error when filtering using referrer #3255 
- CORS headers missing from custom endpoints. #3281 
- Journey report regression #3268
- Hostname is not allowed 127.0.0.1 #3279 
- Grouped referrers shows incorrect values #3257

## Updates
- Improved paid ad channel detection #3270 

## Thanks

@shrutesh1 @harryo @zeroCoder1 @Maxime-J

### v2.16.1 - 2025-02-22
Source: https://github.com/umami-software/umami/releases/tag/v2.16.1

## Fixes

- Create user error #3247
- Channels not working #3245

## Updates
- Updated languages: Indonesian

## Thanks
@Rikthepixel @Dexalt142 @zcraber

### v2.16 - 2025-02-21
Source: https://github.com/umami-software/umami/releases/tag/v2.16

## Features

### Channels

We added a new view called Channels which shows you how your traffic is divided up. This is also where you can see your direct traffic (no referrer).

![image](https://github.com/user-attachments/assets/e9b6ea2b-12fb-474b-af90-286964a410ca)

### Grouped referrers

There is also a new view for seeing grouped referrers. So domains like `google.com`, `google.es`, `google.co.uk` all get grouped under the category Google.

![image](https://github.com/user-attachments/assets/135bcf2a-5080-40ec-b8bf-421a66935b66)

### Ignore URL hashes

If you don't want to track hash values in the URL, you can now set an attribute on the tracker tag, `data-exclude-hash=true`.

## Updates
- Language updates: Mongolian, Persian (Farsi), Spanish
- Prisma upgraded to `v6.1.0`

## Fixes
- Event tracking on links with target=_top are broken #3187 
- Custom filtering triggers invalid query #3154 
- Issue with User Role in Redis Authentication #3213
- Session creation soft-lock #3188 
- Funnel report does not work for events with spaces in their name #3171 

## Thanks

@mamal72 @appuchias @iffa @bilguun0203 @harryo @ahocevar @murtazabaanihali

### v2.15.1 - 2024-12-15
Source: https://github.com/umami-software/umami/releases/tag/v2.15.1

This is a hotfix release for MySQL and ARM users. If `v2.15.0` is working for you, you don't need this.

## Fixes
- Fixed OpenSSL issue with Prisma #3107 #3115 
- Fixed charts not rendering in MySQL #3114

### v2.15.0 - 2024-12-13
Source: https://github.com/umami-software/umami/releases/tag/v2.15.0

## Features

The funnel report now allows partial matching for URLs. You can add `*` to the start and/or end of the text. In this example, we're seeing if users triggered ANY event with "button" in the name. 

![image](https://github.com/user-attachments/assets/ec2abbd9-11a1-48f8-8964-dd92e7e5c14e)

You can now properly search on city, region and country names. Before you had to lookup by ISO codes because that is what is stored in the database. 

![image](https://github.com/user-attachments/assets/e9ba4554-346a-4789-a575-0ff15dfc9182)

It even works with localized names.

![image](https://github.com/user-attachments/assets/ba3521e9-5c18-4569-b601-7a19e3750721)


## Fixes
- Fixed unicode characters in location names #3106 
- Fixed `websiteId` missing error #2614 
- Fixed favicon issue with www subdomains #3073 

## Updates
- Language updates: Chinese, Japanese, Norweigan
- Upgraded Next to `v15.0.4`
- Upgraded Prisma to `v5.22.0`

## Thank you

@Maxime-J @bparmentier @ccrvlh @mxbeer @PeterDaveHello @God-2077 @Kilian @blt950 @pawelromanskidajar @milk1000cc

### v2.14.0 - 2024-11-22
Source: https://github.com/umami-software/umami/releases/tag/v2.14.0

## Features

### Revenue report

We added a new report that allows you to track revenue. Simply send a custom event with revenue data and it will start tracking. [Learn more](https://umami.is/docs/reports/report-revenue).

![image](https://github.com/user-attachments/assets/51fb6167-8e6f-4638-ac3d-87c20396a47c)

### Improved dashboard

In the dashboard, you are now able to select which websites you want to appear, not just the order. Simply toggle the ones you want visible and the rest will be hidden. If none are toggled then all the websites will appear just like before. We also fixed an issue where you couldn't see all your websites if you had too many. Additionally you can now search for websites on the dashboard edit screen.

![image](https://github.com/user-attachments/assets/4dbee4b3-1529-40ce-adb0-aa5c2976f982)

### Hash based routing support

We now record hashes in URLs for websites that use hashed based routing.

### Redirect to team

Umami now redirects to your last selected team on login.

## Fixes
- Fixed dashboard editing #3048
- Fixed unknown countries #3054
- Fixed mobile display issue #3039 
- Fixed wrong events count #2980 
- Fixed display of event properties #2928 
- Fixed session data not deleting #2915

## Updates
- Language updates (German, French, Russian, Czech, German - Switzerland)
- Added minor version tags to Docker images
- Allow underscores in subdomains
- Added cache control headers for tracker script

## Thank you
@quiple @konstantintutsch @Quadrubo @xuserz @peter-kuhmann @yArna @Brawl345 @fra-iesus @ZerGo0 @rafaelschranz @DDDDD12138 @ruchernchong @SigmazZ @michaelpayne02 @chelsey-g @mooxl @eremannisto

### v2.13.2 - 2024-08-28
Source: https://github.com/umami-software/umami/releases/tag/v2.13.2

## Fixes
- Fixed incorrect referrer #2765 
- Fixed chart rendering issues #2918 
- Fixed metrics changes not appearing on dashboard #2902
- Fixed strings #2914 

## Updates
- Language updates: German, Catalan, Korean

## Thank you
@konstantintutsch @gerardnll @quiple

### v2.13.1 - 2024-08-24
Source: https://github.com/umami-software/umami/releases/tag/v2.13.1

## Fixes
- Fixed incomplete chart data #2902 
- Fixed error with custom event properties #2901 
- Fixed date sorting issues #2899 

## Updates
- Updated ca-ES language #2900

### v2.13.0 - 2024-08-23
Source: https://github.com/umami-software/umami/releases/tag/v2.13.0

## Features

This release brings you two new screens, **Events** and **Sessions** giving you more insight into your visitors and activity, custom session data, bug fixes and much more!

### New Events screen

The events screen displays information related to your custom events and custom data. The events chart and metrics table have been moved here from the over overview screen. Below is a new table showing all your event activity and who performed the event. Each avatar represents a unique visitor.

![image](https://github.com/user-attachments/assets/6c1775be-6bd5-4cdb-a393-85c9d7738a85)

The old event data screen has been deprecated. Now your custom data can be accessed under the **Properties** tab on the events screen. This section will show you all the custom data properties you saved as well as a breakdown of all the values. To learn more about custom events, see our [documentation](https://umami.is/docs/track-events).

![image](https://github.com/user-attachments/assets/bcb97d2b-7467-4a4b-b298-4017578db7cc)

### New Sessions screen

The sessions screen displays information about your visitors. We are also introducing a brand new component showing you an hourly traffic breakdown during a given week. Now you can tell when your website is the most busy.

![image](https://github.com/user-attachments/assets/be3cd13b-d494-4b71-b3d3-475c39886c1d)

### Visitor profile

Clicking on any of the avatars in the activity table bring you to a new page showing details about a particular visitor. It also shows their activity history over time.

![image](https://github.com/user-attachments/assets/5675087c-fe8f-4a87-bfcf-403c40816e17)

### Session data

We now support saving session data. It works very similarly to custom event data. You would call the **identity** function from the tracker script to save data about the current session.

```javascript
umami.identify({ email: "bob@aol.com" });
```

Saved session data will appear in the new session profile page under Properties.

![image](https://github.com/user-attachments/assets/42b0a88e-27d7-4b16-b09c-17abb4126349)

## We want your feedback!
Please take 30 seconds to fill out this [short survey](https://docs.google.com/forms/d/e/1FAIpQLScHb1vdxMq7e22Sn-X3WWWnGOSdnm37Ouw-4HoPZIahwEZivA/viewform?usp=sf_link). Thank you!

## Fixes
- Fixed PORT variable being ignored #2880 
- Fixed search box disappearing #2879 

## Updates
- NextJS upgraded to `v14.2.5`
- Prisma upgraded to `v5.17.0`
- Allow team managers to transfer websites to teams #2873 
- Language updates: Catalan (Spain), Korean, Polish, Chinese, German, Khmer, Belarusian, Japanese

## Thank you
@IvanGnusarkov @ccbikai @mho22 @gerardnll @mobeicanyue @RikoDEV @konstantintutsch @Manethpak @Cuzart @eagleon @Feuerhamster @israelozarate7 @beforetech @lsvs @RayeEvtuch @wjsoj @err931

### v2.12.1 - 2024-06-25
Source: https://github.com/umami-software/umami/releases/tag/v2.12.1

## Fixes
- Fixed team settings not showing #2799 
- Fixed error in event data page #2798 
- Fixed text overflow on user journey #2802

### v2.12.0 - 2024-06-21
Source: https://github.com/umami-software/umami/releases/tag/v2.12.0

## Features

### User Journey Report

First up, we have the long-awaited User Journey report which lets you visually see how users navigate through your website. You can configure whether you want to see all user paths or start/end with a certain page or action.

![image](https://github.com/umami-software/umami/assets/477975/59ed2f34-481d-403d-9139-0b85ff650f5e)

### Goals Report

Then we have the new Goals report. With this report you can set goals for pageviews, events and even event data.

![image](https://github.com/umami-software/umami/assets/477975/b35d13f0-1f0b-4385-a7b6-6427823f9e1d)

### Insights report

The Insights report now displays columns for **Visits**, **Bounce rate**, and **Visit duration**.

![image](https://github.com/umami-software/umami/assets/477975/baf5eaec-9a20-438f-8189-229d7070aa57)

### Collapse menu

On all reports, there is a new tab in the reports menu that lets you collapse the menu so you have more room to view your reports.

![image](https://github.com/umami-software/umami/assets/477975/6aca12f5-4a7e-4911-838a-88ebb63115fa)

### Comparison Mode

We added a new mode to the details screen which let's you compare metrics across two date periods. You will see the data overlayed over each other so you can observe trends occurring in your traffic.

![image](https://github.com/umami-software/umami/assets/477975/bc83e952-00e6-4005-8a19-a82b67b8d29d)

Additionally you can view the changes across all your different metrics.

![image](https://github.com/umami-software/umami/assets/477975/0276e3c0-9b85-4287-bd63-0a4a27eff334)

### Updated Metrics Header

We've made a few cosmetic changes to the website header. Now all the change stats are listed as percentages with an arrow to clearly indicate the change direction. You can still hover over the percent value to get the actual change value.

![image](https://github.com/umami-software/umami/assets/477975/c3673936-abaf-4c2b-8574-56267c4aff5e)

### Entry/Exit URLs

You can now view which pages a user started and ended their visit on.

![image](https://github.com/umami-software/umami/assets/477975/0a76c2dd-a3b1-4270-9bab-e256151f4a6f)

### Hosts Filtering

For users who track stats across multiple domains or subdomains, you can now filter by hostname.

<img src="https://github.com/umami-software/umami/assets/477975/657c71d0-2416-444f-b5fd-3e62ff880afa" width="600" />

## Fixes
- Fixed issue with metrics not filtering #2737 
- Fixed issue with `offset` query parameter #2752 
- Fixed issue payload size in realtime page #2747
- Refactored realtime page to be more accurate #2754
- Ensure websiteId is always sent from tracker #2614

## Updates
- Language updates: Ukrainian, Bulgarian, Brazilian Portuguese, Polish

## Thank you
@giuseongit @leits @frontedu @shubhusion @abahchevanov @frantic