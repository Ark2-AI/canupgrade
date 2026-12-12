# Uptime Kuma upstream notes

Fetched 2026-12-12T20:26:41.448Z. Cite the Source URL of the section you used, never this file.

## https://github.com/louislam/uptime-kuma

### 3.0.0-beta.4 (pre-release) - 2026-12-01
Source: https://github.com/louislam/uptime-kuma/releases/tag/3.0.0-beta.4

### 🐞 Bug Fixes
- #8308 fix(smsmanager): encode the message and number in the request URL (Thanks @yuvrajtiwary-bitmesraece)
- #8304 fix(auth): use MariaDB SSL options for the better-auth pool (Thanks @MayankTripathi033)
- #8290 fix(docker): clean unused Chromium libs on arm64 as well as amd64 (Thanks @rasty94)
- #8289 fix(docker): rename pr-test2 stage and references to pr-test3 (Thanks @rasty94)
- #8278 fix: store 2FA backup codes in a long enough column 
- #8277 fix: unify MariaDB collations before the better-auth foreign keys 
- #8270 fix: initialized stats cache at creation of monitor (Thanks @StahlOtto)
- #8224 fix(conditions): report an unknown operator instead of a TypeError (Thanks @yuvrajtiwary-bitmesraece)

### 🦎 Translation Contributions
- #8235 chore: Translations Update from Weblate (Thanks @Aluisio @anbecodes @AnnAngela @AntonPalmqvist @cyril59310 @dodog @Gringit @helakostain)

### 2.5.13 - 2026-12-01
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.13

### 🐞 Bug Fixes
- #8070 fix: correct SNMPv3 session and username persistence (Thanks @PSBsrl)

### ⬆️ Security Fixes
- #8293 #8226 #8201 chore: Update dependencies 
- [Docker] Update Chromium to reject the eMudhra cert (Mainly affected real browser monitors)

### 3.0.0-beta.3 (pre-release) - 2026-11-26
Source: https://github.com/louislam/uptime-kuma/releases/tag/3.0.0-beta.3

### 🆕 New Features
- #8227 feat: add kwtSMS notification provider (Thanks @boxlinknet)

### 🐞 Bug Fixes
- #8258 fix(api-keys): separate legacy API keys and format key dates 
- #8253 fix: backport node-ping and fix ping ipv6 issue 
- #8234 fix: Disable Auth doesn't migrate correctly 
- #8155 fix: uptime distortion (Thanks @StahlOtto)

### ⬆️ Security Fixes
- #8225 chore: Update dependencies 

### 🦎 Translation Contributions
- #8220 chore: Translations Update from Weblate (Thanks @anbecodes)

### 3.0.0-beta.2 (pre-release) - 2026-11-22
Source: https://github.com/louislam/uptime-kuma/releases/tag/3.0.0-beta.2

### 🐞 Bug Fixes
- #8216 fix: disable multiple same params in api 
- #8214 fix: better-auth issues 
- #8213 fix(settings): use the server's 365-day default for keepDataPeriodDays (Thanks @auwardak)
- #8206 fix: better-auth issue on MySQL with lower_case_table_names=1 

### ⬆️ Security Fixes
- #8215 chore: Update dependencies 

### 🦎 Translation Contributions
- #8219 feat: add Catalan (ca) language to language list (Thanks @anbecodes)

### 3.0.0-beta.1 (pre-release) - 2026-11-17
Source: https://github.com/louislam/uptime-kuma/releases/tag/3.0.0-beta.1

Now Uptime Kuma should be able to handle more monitors!

<img width="973" height="290" alt="image" src="https://github.com/user-attachments/assets/77728078-ae82-4f9c-8308-4733f25dde68" />


> [!WARNING]
> **`3.0.0-beta.1` is a beta release.**
>
> Migration Guide from v2: https://github.com/louislam/uptime-kuma/wiki/Migration-From-v2-To-v3
>
> This is a major version update. It has breaking changes. Read this guide first.
>
> - (Non-Docker) Start with `node --run start`. Plain `node server/server.js` no longer works.
> - (Non-Docker) PM2 users should use `pm2 start` instead of `pm2 start server/server.js`.


### 🆕 New Features
- #8056 feat: create the initial admin user from environment variables 
- #7034 feat: add SFTP monitor type with password and private key authentication (Thanks @eXtgmA)
- #8178 feat: add Trigv notification provider (Thanks @hchouhan)
- #8142 feat: add OpsiMate notification provider (Thanks @idanlodzki)
- #7948 feat: add Microsoft Graph email notification provider (Thanks @hajekj)
- #7846 feat: add Indigo notification provider (Thanks @simons-plugins)
- #7801 feat(notification): add Signalgrid as notification provider (Thanks @signalgridco)
- #7740 feat: add Notify! notification provider (Thanks @simplytoast1)
- #7720 feat: add SMS Gateway notification provider (Thanks @mattboston)
- #7719 feat: add Amoot SMS notification provider (Thanks @sina3sd)
- #7677 feat: Add ClickUp notification provider (Thanks @nTraum)
- #7640 feat: add TurboSMTP email notification provider (Thanks @NewtTheWolf)
- #7638 feat(notification): add BearSMS SMS provider for Israel (Thanks @nitay12)
- #7632 feat: Add Pinglet notification provider (Thanks @TheGlenn88)
- #7609 feat: add Milky as Notification Provider (Thanks @nope-e)
- #7555 feat: Add openwa notification (Thanks @ron007d)
- #8072 feat: api & mcp skeleton (as alpha) 

### 💇‍♀️ Improvements
- #7409 chore: [3.0.X] Update Node.js to 26
- #6276 feat: Better Auth Implementation
- #7568 fix: [3.0.X] Migrate to better-sqlite
- #8030 chore: improve dashboard performance + add more tests 
- #7672 feat(auth): hide/show password toggle in login page (Thanks @kilian-nagel)
- #7551 feat: migrate to better auth api key 
- #8039 chore: bump Playwright to 1.64.1 and warn about Browserless version compatibility 
- #7936 chore(apprise): install upstream Apprise 2.0.1 via uv 
- #7102 chore: remove @aws-sdk, @azure packages [3.0.X]

### 🐞 Bug Fixes
- #8174 fix(smsmanager): send the configured gateway type (Thanks @yuvrajtiwary-bitmesraece)
- #8173 fix(signl4): use the monitor ID as the external ID of the alert (Thanks @yuvrajtiwary-bitmesraece)
- #8169 fix: regression - revert the monitor logic back like 2.5.x 
- #8163 fix: regression: push monitors doesn't update live data 
- #8149 fix: regression: uptime percentages don't update 
- #8141 fix: regression - incorrect uptime badge color in status pages 
- #8139 fix: update PM2 ecosystem config for v3 
- #8136 fix: better-auth 1.7.x and promisify-child-process regessions  
- #8123 fix: the dev frontend connection issue 
- #8083 fix: ping mojibake on non-English Windows 
- #8048 fix: Docker verification check sometimes not catching invalid responses (Thanks @Abestanis)
- #8046 fix: dashboard live updates issues 
- #8041 fix: reduce cpu usage, disable the /metrics endpoint by default 
- #7985 fix: resolve issue 5115 - Correct filter and monitor count (Thanks @klor-01)
- #7982 fix: reject malformed migration filename prefixes (Thanks @kuxiaowo)
- #7966 fix: honor DOCKER_TLS_DIR_PATH (Thanks @Jared-Goodlow)
- #7965 fix: more 3.0 bugs 
- #7947 fix: skip HIBP check when migrating a v2 user 
- #7945 fix: remove all unnecessary permission controls 
- #7935 fix: temporarily disable better user management api 
- #7865 Use correct Better Auth MariaDB config fields 
- #7864 fix: Fix close-incorrect-issue script for @actions/github v9 exports 
- #7856 fix(i18n): translate close button label in incident modal (Thanks @Juice-de-Orange)
- #7855 fix: better auth register issue 
- #7820 fix(real-browser): always close browser context (Thanks @EmptyPerson)
- #7787 fix: iOS PWA icon has black background (Thanks @konstantintutsch)
- #7754 fix: release with wrong version number 
- #7739 fix: the two ping timeout ceilings were swapped in the monitor form (Thanks @evnchn)
- #7729 fix: analytics_type's enum check was not removed, even the data type changed to string on SQLite 
- #7718 fix:  move afterCreate to initial mariadb pool config (Thanks @otbutz)
- #7702 fix(radius): treat Access-Challenge as successful response (#7700) (Thanks @rikkova)
- #7690 fix: accepted status codes custom range discarded on tag creation (Thanks @AmanUllah687)
- #7637 fix: omit content headers from cached 304 responses (Thanks @cyphercodes)
- #6595 fix: Explicitly pushing status=down now bypasses retry logic and goes directly to `DOWN`

### ⬆️ Security Fixes
- #8110 fix: ignore client-supplied X-Forwarded-For when Trust Proxy is off 
- #8090 fix: make session cookies Secure on HTTPS 
- #7838 fix: bump jsonata to 2.2.2 (CVE-2026-77415) (Thanks @Fierygit @cursoragent)
- #8137 #8101 #8088 #8065 #8058 #7900 #7845 #7837 #7806 #7763 #7759 #7647 chore: Update dependencies 

### 🦎 Translation Contributions
- #8194 #8134 #8100 #7997 #7959 #7834 #7812 #7757 #7715 #7646 chore: Translations Update from Weblate (Thanks @12LuA @31124ya @aindriu80 @Aluisio @andibing @AndreC10002 @AnnAngela @AntonPalmqvist @ATLWongsatorn @bezyrex @ComputerEndProgram @Cutlets @cyril59310 @DJEDIVER @dodog @dukkk2 @EkaterinePapava @Gringit @helakostain @husodrn46 @ivanbratovic @jamalkamaladdin @jntm7 @kaindlnetwork @Kodashas @krikoio @LiteApplication @Lynilia @manuelmovilla @mcasellas @misaka10843 @MrEddX @nadkaro @olafrv @OnyxOracle @Programmeur2030 @raulmouzo @Regard1ess @sebastiaanspeck @SeconderYT @steliosk98 @syzyrk @vikrantkorde @WoutNerd @xavivars @yeonzi @ylfeid @zazuu0)

### Others
- #8148 test: make the IPv6 bracket ping test pass on machines with IPv6 (Thanks @yuvrajtiwary-bitmesraece)
- #8128 chore: replace sass with sass-embedded for faster frontend builds (Thanks @magurotuna)
- #8060 chore: combine modifed node-ping and make monitor standalone 
- #8040 chore: reduce Docker image size, fix real browser and embedded MariaDB

### 2.5.12 - 2026-11-17
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.12

### ⬆️ Security Fixes
- #8187 fix: sandbox a dangerous library 
- #8167 chore: Update dependencies

### 2.5.11 - 2026-11-12
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.11

### ⬆️ Security Fixes
- #8094 chore: Update dependencies 
- GHSA-437w-j82f-9vjh fix: [Admin Only] RCE via an upstream package's regression (Details will be revealed after 7 days) (Thanks @Tomer-PL)

### 2.5.10 - 2026-11-12
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.10

### 🐞 Bug Fixes

- #8138 fix: reset password for embedded MariaDB 

### ⬆️ Security Fixes

- [Docker] Update Node.js to 22.23.5 - Upstream high severity issues could possibly affect Uptime Kuma (Read more: https://nodejs.org/en/blog/vulnerability/november-2026-security-releases)

PS: For non-Docker, you should update your Node.js to the patched version too.

### 2.5.9 - 2026-10-31
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.9

### 🐞 Bug Fixes

- #8082 fix: runtime timeout fallback used milliseconds for a seconds field 
- #8081 fix: reset push monitor retries from the last stored heartbeat 
- #8079 fix: remove duplicated refresh timer on status page 
- #8064 fix: display recurring maintenance in its configured timezone (Thanks @kuxiaowo)

### ⬆️ Security Fixes

- GHSA-86ch-2247-gr56 fix: RSS cache poisoning (Thanks @the-arma-of-owl)
- #8080 chore: drop outdated apicache, migrate to http-cache-semantics (related to the above issue)
- #8050 chore: Update dependencies

### 2.5.8 - 2026-10-26
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.8

### 🐞 Bug Fixes
- #8049 fix: Docker verification check sometimes not catching invalid responses (2.5.X backport) (Thanks @Abestanis)
- #8038 fix: add `next-slim-rootless` docker tag
- #8028 fix: drop TLS support for the TCP Port monitor (It never worked as expected and very buggy, all existing monitors will become normal TCP monitors)

### ⬆️ Security Fixes

- GHSA-v2p3-6f5h-6hhf [Admin Only] Authenticated RCE via Apprise CLI Argument Injection (Thanks @Sami111-Afk)

### Others
- #8037 revert: hide/show password toggle in login page (#7672) (Because the height is inconsistent)

### 2.5.7 - 2026-10-23
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.7

### 🐞 Bug Fixes
- #7989 fix: retries ignored by TCP Port monitor with SSL/STARTTLS

### ⬆️ Security Fixes
- [Docker] Images bumped to Node.js 22.23.4, now it rejects the leaked eMudhra 384 bit CA: `00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:00:04`. (Thanks @veteranbv)

### 2.5.6 - 2026-10-09
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.6

### 🐞 Bug Fixes
- #7886 fix: use UptimeCalculator for avg-response badge endpoint 

### ⬆️ Security Fixes
- #7858 chore: Update dependencies

### 2.5.5 - 2026-09-16
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.5

### 🐞 Bug Fixes
- #7848 fix: Memory leak from tcp monitor

### 2.5.4 - 2026-09-11
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.4

### 🆕 New Features
- #7801 feat(notification): add Signalgrid as notification provider (Thanks @signalgridco)
- #7740 feat: add Notify! notification provider (Thanks @simplytoast1)
- #7719 feat: add Amoot SMS notification provider (Thanks @sina3sd)
- #7637 fix: omit content headers from cached 304 responses (Thanks @cyphercodes)
- #7034 feat: add SFTP monitor type with password and private key authentication (Thanks @eXtgmA)

### 💇‍♀️ Improvements
- #7672 feat(auth): hide/show password toggle in login page (Thanks @kilian-nagel)

### 🐞 Bug Fixes
- #7820 fix(real-browser): always close browser context (Thanks @EmptyPerson)
- #7787 fix: iOS PWA icon has black background (Thanks @konstantintutsch)
- #7739 fix: the two ping timeout ceilings were swapped in the monitor form (Thanks @evnchn)
- #7718 fix:  move afterCreate to initial mariadb pool config (Thanks @otbutz)
- #7690 fix: accepted status codes custom range discarded on tag creation (Thanks @AmanUllah687)

### ⬆️ Security Fixes
- #7838 fix: bump jsonata to 2.2.2 (CVE-2026-77415) (Thanks @Fierygit @cursoragent)
- GHSA-wf2j-5mc7-5c4w DoS weakness

### 🦎 Translation Contributions
- #7812 #7757 chore: Translations Update from Weblate (Thanks @12LuA @aindriu80 @Aluisio @AnnAngela @AntonPalmqvist @cyril59310 @dodog @Gringit @helakostain @jamalkamaladdin @Kodashas @mcasellas @ueskici @xavivars)

### 2.5.3 - 2026-08-22
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.3

### 🐞 Bug Fixes
- #7754 fix: release with wrong version number 

Read more in 2.5.1 changelog: https://github.com/louislam/uptime-kuma/releases/tag/2.5.1

### 2.5.2 - 2026-08-22
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.2

### 🐞 Bug Fixes

Fix: Non-docker installation was broken in 2.5.1 (issue: #7752)

### 2.5.1 - 2026-08-22
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.1

### 🆕 New Features
- #7720 feat: add SMS Gateway notification provider (Thanks @mattboston)
- #7677 feat: Add ClickUp notification provider (Thanks @nTraum)
- #7640 feat: add TurboSMTP email notification provider (Thanks @NewtTheWolf)
- #7638 feat(notification): add BearSMS SMS provider for Israel (Thanks @nitay12)
- #7632 feat: Add Pinglet notification provider (Thanks @TheGlenn88)
- #7609 feat: add Milky as Notification Provider (Thanks @nope-e)
- #7555 feat: Add openwa notification (Thanks @ron007d)

### 🐞 Bug Fixes
- #7729 fix: analytics_type's enum check was not removed, even the data type changed to string on SQLite 
- #7702 fix(radius): treat Access-Challenge as successful response (#7700) (Thanks @rikkova)

### 🦎 Translation Contributions
- #7715 #7646 chore: Translations Update from Weblate (Thanks @Aluisio @AntonPalmqvist @ATLWongsatorn @Cutlets @cyril59310 @DJEDIVER @dodog @dukkk2 @Gringit @helakostain @kaindlnetwork @misaka10843 @olafrv @raulmouzo @Regard1ess @steliosk98 @WoutNerd @yeonzi @zazuu0)

### 2.5.0 - 2026-08-01
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.5.0

## 2.5.0

### Uncategorized

### 🆕 New Features
- #7645 Add `next-rootless` docker tag 
- #7607 feat: allow unlimited interval rather than 24 days 
- #7597 feat: add voice call option to Plivo notification provider (Thanks @sarveshpatil-plivo)
- #7584 feat: add Plivo SMS notification provider (Thanks @sarveshpatil-plivo)
- #7571 feat: add Ooredoo (Maldives) SMS notification provider (Thanks @islandboymv)
- #7569 feat: Add WxPusher SPT (WxPusher simple push token) notification provider (Thanks @zjiecode)
- #7546 feat: add Flowtriq DDoS detection notification provider (Thanks @jacob-masse @FlyingDove2493)
- #7525 feat: add tracking support on status pages for rybbit analytics (Thanks @DanielOberlechner)
- #7506 feat(notification): add additional headers option for SMTP (Thanks @dnagy)
- #7214 feat: add NTP monitor type for network time protocol monitoring (Thanks @henricook)
- #7114 feat(system-service): add PM2 picker and platform selection (Thanks @KraoESPfan1n)

### 💇‍♀️ Improvements

### 🐞 Bug Fixes
- #7654 fix: correct 12 spelling errors across codebase (Thanks @jannikbx)
- #7641 fix: RSS service status description is wrong 
- #7618 fix: widen stat_daily up/down columns from SMALLINT to unsigned INTEGER (Thanks @kushiemoon-dev)
- #7599 fix: reduce rate-limit log spam when quota is healthy (Thanks @hexonal)
- #7590 fix: double // in badgeUrl breaking Badge generator functionality (Thanks @jaimeagudo)
- #7588 fix(domain-expiry): clarify unsupported RDAP warning (Thanks @arturict)
- #7542 fix: resolve Steam monitor hostnames (Thanks @yuminn-k)
- #7520 fix(discord): timezone with `dayjs.utc()` (Thanks @skkzsh)
- #7516 fix: omit resolver port from DNS monitor service URL (Thanks @skkzsh)
- #7515 fix(monitor): screenshot_delay not saved when editing browser engine monitor (Thanks @GhadiSaab)
- #7472 fix: add timeout functionality to kafka (Thanks @jfgsilva)
- #7465 fix: preserve saved protocol when loading Globalping ping monitor (Thanks @titojuanc)
- #7460 fix: prevent tags dropdown from overflowing viewport (Thanks @Subrat-Dwivedi-22)
- #7290 fix: allow mqtts:// in MQTT monitor (Thanks @Mrstragr @chennin)

### ⬆️ Security Fixes
- #7538 #7349 chore: Update dependencies 
- #7508 chore: Set 14 days cooldown for npm update to mininize the supply-chain-attack 

### 🦎 Translation Contributions
- #7521 #7477 chore: Translations Update from Weblate (Thanks @aindriu80 @Aluisio @andibing @AnnAngela @AntonPalmqvist @arcanjobr @bill162 @ctih1 @cyril59310 @dodog @firedur @Goudarz @Gringit @helakostain @ivanbratovic @kamine81 @kiznick @Mr-Mmmc @MrEddX @OnyxOracle @PolarniMeda @ramazansancar @samsilveira @superpep)

### Others
- #7544 chore: change analytics_type to string type from enum 
- #7543 chore: add build "pr-test" workflow, add a message for testing to new pr. 
- #7541 chore: Add an ability to enable node.js inspector 
- #7535 chore: Remove meaningless entries from en.json 
- #7496 chore: Login form minor changes

### 2.4.0 - 2026-05-31
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.4.0

### 🆕 New Features
- #7434 feat(notification): add EgoSMS SMS provider for Uganda (Thanks @kristianinc @cursoragent)
- #7420 feat: Add incidents to RSS (Thanks @dj-tuxis)
- #7365 feat: Add VKTeams bot notification provider (Thanks @aleshasam)

### 💇‍♀️ Improvements
- #7433 feat: add optional token field for gamedig monitors (Thanks @aminoacidity)
- #7415 feat: Adding bearer token  (Thanks @aminoacidity @nyeswant)
- #7431 fix: Add bearer token support to WebSocket upgrade monitor (Thanks @aminoacidity @nyeswant)
- #7373 fix: update link to documentation about API keys (Thanks @eleanordoesntcode)

### 🐞 Bug Fixes
- ~#7453 fix(docker-only): add Let's Encrypt Gen Y root certificates~ (Please ignore this change)
- #7451 fix: handling npm 11.16.0 
- #7351 fix: NTLM monitor over plain HTTP fails with 400 Bad Request (Thanks @karzac)

### ⬆️ Security Fixes
-  (Admin only/Authenticated only) Fix: LiquidJS is Vulnerable to Remote Code Execution, a vulnerability from an upstream dependency. In Uptime Kuma, LiquidJS should be used in notification template. (https://github.com/advisories/GHSA-gf2q-c269-pqgc)

### 🦎 Translation Contributions
- #7366 #7353 chore: Translations Update from Weblate (Thanks @aindriu80 @Aluisio @andibing @AnnAngela @Arden-Ahmad @bartoostveen @cyril59310 @dodog @Gringit @helakostain @ivanbratovic @Jumala9163 @Kf637 @master3395 @MrEddX @OnyxOracle @PolarniMeda @samsilveira @toniv90 @ttymayor @Virenbar @xuantan97)

### Others
- #7432 chore: Implement dev data directory handling for non-master branches 
- #7390 fix: normalize hidden log level lookup (Thanks @aqilaziz)

### 2.3.2 - 2026-05-03
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.3.2

### 🐞 Bug Fixes
- #7346 fix: Revert back from multiple connection to single connection for SQLite by default

### 2.3.1 - 2026-05-03
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.3.1

### 🐞 Bug Fixes
- #7307 fix: Add `busy_timeout` to sqlite to avoid error `SQLITE_BUSY: database is locked` (Thanks @wagnerand)

### Others
- #7340 chore: Update dependencies 
- #7345 chore: update to 2.3.1
- #7344 fix(push): use multi-arch Node base in push image Dockerfile (Thanks @herwinz)

### 2.3.0 - 2026-05-01
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.3.0

### ⚠️ Breaking changes
- #7194 fix: Revert "add sorting to status pages"
  - No more sorting feature in status pages.
  - Due to bad performance.
- #7312 fix(database): add `UPTIME_KUMA_SQLITE_SINGLE_CONNECTION`
  - For Raspberry Pi users, you may have to set it to `true` to avoid SQLite locking issues. 
  - Mainly affected Raspberry Pi users only, you can ignore it if you are not using devices like Raspberry Pi.

### 🆕 New Features
- #7304 feat: websocket improve to fix issue #7268 including support authentication (Thanks @sofia-fernandez-six)
- #7207 feat(notification): add custom message template support for Evolution provider (Thanks @kbrianps)
- #7201 feat: add Telnyx messaging provider (Thanks @LuvForAirplanes)
- #7182 feat: Add VK notification provider (Thanks @FunNikita)
- #7160 feat: Add MAX messenger notification provider (Thanks @Redleks)
- #7156 feat: add OracleDB monitor (Thanks @sitiom)
- #7154 feat: add collapsible groups to status page (Thanks @marco-carvalho)

### 💇‍♀️ Improvements

- #7303 feat(ui): add a helptext that RTT for the ping monitor is not avaliable on linux (Thanks @stchigel)
- #7300 feat(ux): changed warning msg (Thanks @hemanth5544)
- #7128 fix: Update Home Assistant notification help text for HA 2024 Services→Actions rename (Thanks @tr4nt0r)

### 🐞 Bug Fixes

- #7248 fix(notification): check for monitorJSON in Stackfield provider (Thanks @jlbrt)
- #7166 fix: Handle SSL in setup database temp server 
- #7235 fix(uptime): ensure correct handling of missing time buckets in uptime calculations (Thanks @adrianceding)
- #7221 fix(notification): ensure applyExisting is not saved to database 
- #7198 fix: Domain expiry doesn't seem to update #7189 (Thanks @shanto)
- #7155 fix: propagate create errors (Thanks @otbutz)
- #7159 fix: monitor graph gaps for sub-millisecond TCP pings (Thanks @0xRozier)
- #7125 fix: prometheus metrics have two series for a single monitor when that monitor has tags (Thanks @nicjansma)

### 🦎 Translation Contributions
- #7108 feat: Add English (United Kingdom) language support (Thanks @andibing)
- #7292 #7197 #7132 chore: Translations Update from Weblate (Thanks @aindriu80 @Ale1x @Aluisio @andibing @AnnAngela @CammarataLudovico @cyril59310 @dodog @efenow @fcordeiro @firedur @FunNikita @Gringit @Hamstio1 @helakostain @ivanbratovic @kevinheyer-dev @mlopezcoria @Mo7amm1d @MrEddX @numarkpro @Redleks @rodis120 @samsilveira @thisisjaymehta @ttymayor @Virenbar @wibe01204 @Zeromskas)

### Others
- #7317 #7195 #7133 chore: Update dependencies 
- #7204 chore: Add agents.md - anti AI slop 
- #7146 chore: Add monthly workflow to build `push` Docker image

### 2.2.1 - 2026-03-10
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.2.1

### 🆕 New Features
- #7109 feat: fluxer notification provider (Thanks @letruxux)
- #7096 feat: set process.title to uptime-kuma (Thanks @Hill-98)

### 🐞 Bug Fixes
- #7121 fix: isParentActive return type to boolean (Thanks @terisikk)
- #7110 fix(ui): fix fluxer input styling; make discord input hidden (Thanks @letruxux)
- #6915 fix: removal of uptime ratio and avg. response time from prometheus metrics (Thanks @tr4nt0r)
- #7101 fix: revert: remove @aws-sdk, @azure packages 

### ⬆️ Security Fixes
GHSA-v832-4r73-wx5j - Another Server-side Template Injection (SSTI) in Notification Templates Allows Arbitrary File Read (fixed in upstream dependency LiquidJS, also see: https://github.com/harttle/liquidjs/security/advisories/GHSA-wmfp-5q7x-987x)

### 🦎 Translation Contributions
- #7119 #7099 chore: Translations Update from Weblate (Thanks @aindriu80 @Aluisio @cyril59310 @dodog @fabianovich @krmu @letruxux @maxisimonazzi @MrEddX)

### Others
- #7120 #7100 chore: Update dependencies

### 2.2.0 - 2026-03-05
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.2.0

### 🆕 New Features
- #7088 feat(proxy): allow socks proxy for the notifications (Thanks @ASLanin)
- #7046 feat: add whatsApp (360messenger) notification provider (Thanks @WaMessenger)
- #6989 feat: allow templating in the Signal notificaiton provider (Thanks @karthikeya-333)

### 💇‍♀️ Improvements
- #6979 refactor: improve SQLite multiple connections 

### 🐞 Bug Fixes
- #7019 fix: Uptime Kuma is not able to start on older version of Node.js 20 (~20.17.0) 
- #7076 fix(monitor-list): cannot display monitor name in full width 
- #7069 fix(monitor-list): tag list do not update 
- #7056 fix(globalping): retry creating the measurement on status 500 (Thanks @radulucut)
- #7055 fix(globalping): show error message when using multiple locations (Thanks @radulucut)
- #7048 fix: Fix domain validation not allowing for PTR DNS records (Thanks @sgdc3)
- #7045 fix: Remove forced DOWN status in group monitor (Thanks @MayMeow)
- #7043 fix: Setting Status Page Analytics Type to "None" fails with SQLite constraint violation 
- #7011 fix(edit-monitor): several issues in edit page 
- #7010 fix(edit-monitor): url validation is incorrect 
- #6999 fix: show actual bind address in startup logs (Thanks @mixelburg)
- #6994 fix: preserve Domain Name Expiry Notification setting when editing monitor (Thanks @RohitDarekar816)
- #6984 fix: show certificate expiry on status page for TCP monitors (Thanks @mixelburg)

### ⬆️ Security Fixes
- GHSA-c7hf-c5p5-5g6h Missing Authorization Check on Ping Badge Endpoint Leaks Ping times of montors (Thanks @kuranikaran)

### 🦎 Translation Contributions
- #7072 #7007 chore: Translations Update from Weblate (Thanks @2000Arion @abcsnoob @aindriu80 @Aluisio @AnnAngela @AntonPalmqvist @BelenCaSa @cyril59310 @dodog @florian-berger @helakostain @ivanbratovic @kiznick @LovesAsuna @mariogarridopt @MrDariusz @MrEddX @robertcoroianu @Virenbar)

### Others

- #7015 chore: follow up #7013 
- #7013 chore: add PR description template check workflow 
- #5179 feat: structured logging (JSON) (Thanks @SapphicCode)
- #7092 chore: update to 2.2.0 
- #7071 #6991 chore: Update dependencies 
- #7032 chore: remove @aws-sdk, @azure packages 
- #7077 chore: generate package-lock.json from scratch to ensure accuracy 
- #7058 chore: improve changelog generator

### 2.1.3 - 2026-02-19
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.3

### 🐞 Bug Fixes
- #6981 fix: rdap data is not actually cached

### 2.1.2 - 2026-02-19
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.2

### 🆕 New Features
- #6952 feat: Notification provider Teltonika RUTxxx SMS gateway (Thanks @unixerius)
- #6939 feat: add tags to teams notifications (Thanks @thelfensdrfer)
- #6850 feat: add DNS support via Globalping (Thanks @radulucut)

### 💇‍♀️ Improvements
- #6971 refactor: improve dynamic RDAP DNS data 

### 🐞 Bug Fixes
- #6933 fix: Clear 2.1.0 frontend PWA cache 
- #6978 fix: Add helptext about usage to expiry checkboxes 
- #6977 fix: handle undefined monitor name in PagerDuty notification summary (Thanks @mixelburg)
- #6960 fix: typo in DNS monitor error message (specifiy → specify) (Thanks @redbasecap-buiss)
- #6897 fix: clearing heartbeats on paused monitors leaves them paused (Thanks @bruce691)

### 🦎 Translation Contributions
- #6945 chore: Translations Update from Weblate (Thanks @2000Arion @Aluisio @cyril59310 @DJEDIVER @dodog @florian-berger @hernikplays @Kf637 @MrEddX @thelfensdrfer @VeerGosai)

### Others
- #6969 chore: Add automated npm dependency update workflow 
- #6968 chore: Update dependencies 
- #6963 chore: Update pull request template with AI usage warning 
- #6951 chore: Update PR template with AI usage warning 
- #6948 fix: Restrict scheduled workflows to upstream repository 
- #6970 fix: npm dependency update GitHub workflow

### 2.1.1 - 2026-02-13
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.1

### 💇‍♀️ Improvements
- #6899 feat: add customizable matrix notifications (Thanks @namatery)
- #6868 feat: Add Group Name column to the Monitors table on dashboard page (Thanks @evolvomind)

### 🐞 Bug Fixes
- #6923 fix: Gamedig unable to resolve SRV records by removing redundant DNS resolution in GameDigMonitorType 
- #6907 fix: Remove vite-plugin-pwa, avoid this plugin caches files unexpectedly 
- #6894 fix: discord notification timestamp & update notification message (Thanks @ryangurn)
- #6887 fix(dashboard): add scroll bar to tags dropdown (Thanks @smartcoder0777)
- #6884 fix(domain-expiry): only enable domain expiry notification when TLD has RDAP support (Thanks @BitWise-0x)

### 🦎 Translation Contributions
- #6878 #6853 chore: Translations Update from Weblate (Thanks @2000Arion @alihatamitajik @Aluisio @AnnAngela @cyril59310 @dodog @florian-berger @jochemp264 @JWeinelt @Kf637 @michi-onl @MrEddX @Saibamen @simonghpub @tvpetersen)

### Others
- Other small changes, code refactoring and comment/doc updates in this repo:
- #6927 chore: Update dependencies 
- #6877 chore: npm update 
- #6925 chore: Update security policy and reporting guidelines 
- #6890 chore(generate-changelog): Fix Translation PRs did not merge together 
- #6875 chore: Update final release workflow 
- #6879 chore: update to 2.1.0

### 2.1.0 - 2026-02-07
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.0

Changelog:

All beta changes are also included in this release.
Please go throught them too, in total this relase had 250 PRs merged.
https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.0
https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.1
https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.2
https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.3

### 🆕 New Features
- #6830 feat(notification): add Jira Service Management as a notification provider (Thanks @jankal)
- #6777 feat: add google sheets notification provider (Thanks @dharunashokkumar)

### 💇‍♀️ Improvements
- #6843 feat(discord): add custom message and format presets for notifications (Thanks @epifeny)
- #6804 feat(ntfy): add custom title and message templates for notifications (Thanks @epifeny)

### 🐞 Bug Fixes
- #6845 fix: certificate expiry (use Settings.set instead of Settings.setSetting) (Thanks @epifeny)
- #6841 fix: weblate conflict (Thanks @Aluisio @AnnAngela @cyril59310 @dodog @FunNikita @Kf637 @kurama @mafen @michi-onl @MrEddX @pmontp19)
- #6835 feat(slack): Add option to include monitor group name in notifications (Thanks @dovansy1998)
- #6822 fix: improve monitor list selection behavior (Thanks @frozenflux2)
- #6805 fix: RSS pubDate timezone issue with backend test (#6422) (Thanks @Aqudi)
- #6795 fix: monitor names hidden by tags (Thanks @bittoby)
- #6792 fix: expand/collapse all groups now works with nested groups (Thanks @kurama)
- #6791 Fix bot filtering in generate-changelog.mjs 
- #6789 fix: Add input validation for monitor ID in badge endpoints (Thanks @Angel98518)
- #6783 fix: improve RADIUS client error handling and socket cleanup (Thanks @dive2tech)
- #6778 fix: MongoDB monitor JSON.parse error handling (Thanks @Angel98518)

### ⬆️ Security Fixes

### 🦎 Translation Contributions
- #6853 chore: Translations Update from Weblate (Thanks @2000Arion @Aluisio @AnnAngela @cyril59310 @dodog @jochemp264 @Kf637 @michi-onl @MrEddX)
- #6834 feat(i18n): Add Bavarian German language support 
- #6817 Translations Update from Weblate (Thanks @Aluisio @AnnAngela @dodog @FunNikita @Kf637 @kurama @mafen @michi-onl @MrEddX @pmontp19)
- #6597 chore: Translations Update from Weblate (Thanks @101br03k @2000Arion @aindriu80 @Aluisio @AndyLCQ @AnnAngela @atriwidada @bkzspam @Buchtic @cyril59310 @dodog @Donglingfeng @hackerpro17s @IsayIsee @isfan14 @ivanbratovic @JavierLuna @JWeinelt @Kodashas @michi-onl @MrEddX @simonghpub @superpep @tony-chompoo @Virenbar)
- #6163 feat: add Globalping support (Thanks @radulucut)


### Others
- #6877 chore: npm update 
- #6875 chore: Update final release workflow 
- #6849 feat: Adding monitor_id and heartbeat_id to HaloPSA (Thanks @Yasindu20)
- #6814 chore: Revert "feat: added monitoring for postgres query result" 
- #6787 chore: update to 2.1.0-beta.3

### 2.1.0-beta.3 (pre-release) - 2026-01-22
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.3

# Changelog

## 🆕 New Features
- #6777 feat:  add Google Sheets notification provider (Thanks @dharunashokkumar @autofix-ci[bot])
- #6766 feat(ntfy): include tag values in ntfy tags array (Thanks @epifeny)
- #6762 feat(ntfy): add monitor metadata to notification messages for automation (Thanks @epifeny)
- #6758 feat(notification): add WeCom mentioned mobile list support (Thanks @ChenJBBB @autofix-ci[bot])
- #6753 feat:  add screenshot delay option for Browser Engine monitor (Thanks @bitloi @autofix-ci[bot])
- #6743 feat(dashboard): add expand/collapse all groups button (Thanks @kurama)
- #6736 feat: added monitoring for Postgres query result (Thanks @daltonpearson)
- #6718 feat(maintenance): add quick duration buttons and pre-fill datetime fields (Thanks @kurama @autofix-ci[bot])
- #6717 feat(notification): Discord suppress notifications (Thanks @yashikota)
- #6670 feat: add path to socket for external MariaDB database (Thanks @UnwishingMoon @autofix-ci[bot])
- #6552 feat(snmp): add SNMPv3 noAuthNoPriv support with backend test (Thanks @querysmith-sys @autofix-ci[bot] @dipok-1)
- #6469 feat: implement incident history (Thanks @aluminyoom @autofix-ci[bot])

## 💇‍♀️ Improvements
- #6749 refactor: simplify filters components (Thanks @kurama @autofix-ci[bot])
- #6747 fix: clarify the help text that markdown is supported with a warning about HTML indentation (Thanks @iyawnnn)
- #6727 chore(deps): bump vue-i18n for smoother pluralization (Thanks @autofix-ci[bot] @kurama)
- #6724 chore(i18n): improve some of the punctuation related issues (Thanks @autofix-ci[bot])
- #6723 fix(domain-expiry): move logging out of checkSupport to separate logic to reduce to half the amount of domain expiry logs (Thanks @aviralgarg05 @autofix-ci[bot])

## 🐞 Bug Fixes
- #6778 fix: MongoDB monitor JSON. parse error handling (Thanks @Angel98518 @autofix-ci[bot])
- #6770 fix: add option to disable STARTTLS for SMTP servers without TLS support (Thanks @dharunashokkumar @autofix-ci[bot])
- #6769 fix(domain_expiry): include static RDAP DNS data with auto-updates instead of dynamically requesting it (Thanks @app/copilot-swe-agent)
- #6767 fix: JSON parse crashes in monitor model with safe parsing (Thanks @dharunashokkumar @autofix-ci[bot])
- #6757 fix: cancel multiple in-progress tests
- #6752 fix: handle multi-level public suffixes in RDAP lookup (Thanks @josephadamsdev)
- #6751 fix(ui): refreshing the page if pressing enter in the search, horizontal scrolling the monitor list on mobile/tablets and aligning items in the monitor list (Thanks @maybe-but-fly)
- #6711 fix: allow for private domains like example.local and others (Thanks @iotux @autofix-ci[bot])
- #6713 fix: final fix of beta workflow

## ⬆️ Security Fixes

## 🦎 Translation Contributions

## Others
- Other small changes, code refactoring and comment/doc updates in this repo: 
  - #6755 chore: fix typos in comments (Thanks @NAM-MAN)
  - #6741 chore: add manual workflow for building Docker base images (Thanks @app/copilot-swe-agent)
  - #6735 chore(ci): fix a missing `--repo` in the labeling automation
  - #6732 chore: fix permissions for the draft labeling automation
  - #6731 chore(deps): bump postcss-* dependencies
  - #6730 fix: automate mark as draft
  - #6729 chore:  automate marking as draft on requesting changes
  - #6725 chore(release): ignore autofix as an author in the changelog
  - #6721 chore: update to 2.1.0-beta.2 (Thanks @app/github-actions @github-actions[bot])

### 2.1.0-beta.2 (pre-release) - 2026-01-14
Source: https://github.com/louislam/uptime-kuma/releases/tag/2.1.0-beta.2

### 🆕 New Features
- #6690 feat(notification): expose path vars and improve Slack rich message (Thanks @tellorian)
- #6687 feat: Add option to retry only on status code failure for JSON Query monitors (#5693) (Thanks @0xsid0703 @autofix-ci[bot])
- #6684 feat: Add configurable response data storage for notifications (Thanks @codercms @autofix-ci[bot])
- #6677 feat(nostr): switch to gift-wrapped events (Thanks @tionis @autofix-ci[bot])
- #6676 feat: Rework how selected actions to perform pause, resume work and add a bulk-delete option (Thanks @hemanth5544 @autofix-ci[bot])
- #6671 feat(setup-database): Add SSL authentication method for database setup (Thanks @nilanjan-debnath @autofix-ci[bot])
- #6665 chore: Add scheduled workflow for nightly Docker image releases
- #6640 feat: Adds support for ntfy's phone call feature (Thanks @erik-ff)
- #6629 feat: add `UPTIME_KUMA_DB_PASSWORD_FILE` and `UPTIME_KUMA_DB_USERNAME_FILE` for docker secrets control (Thanks @leonace924)
- #6616 feat(ui): group notification services into categories in dropdown (Thanks @DanielDerefaka)
- #6610 feat(serwersms): add group messaging support (Thanks @MkDev11)
- #6606 feat: allow maintenance without affected monitors (Thanks @MkDev11 @autofix-ci[bot])
- #6601 feat: extract MySQL/MariaDB monitor to its own monitor-type and enable support conditions (Thanks @leonace924)
- #6593 feat: add conditions support for MQTT monitor type (Thanks @MkDev11)
- #6592 feat: add rss title field and handle rss link from request (Thanks @leonace924)
- #6588 feat: add monitored URL link to Google Chat notifications (Thanks @MkDev11)
- #6587 feat: the option to expect a certain TLS error for the TCP monitor (Thanks @MkDev11)
- #6560 feat: add Halo PSA webhook notification provider (Thanks @Yasindu20)
- #6524 feat: DNS monitor multi IP address and hostname support for Resolver Servers (Thanks @PoleTransformer @autofix-ci[bot])
- #5506 feat: add `monitor_uptime_ratio` and `monitor_response_time_seconds` prometheus metric (Thanks @honoref @autofix-ci[bot])
- #5362 feat: Add new monitor type - SIP Options Reply Ping (Thanks @edman80 @eddie-planetnet)

### 💇‍♀️ Improvements
- #6699 fix(ui): improve monitor list readability on mobile (Thanks @AnuragEkkati @autofix-ci[bot])
- #6685 feat: don't show a retry interval without retries enabled
- #6664 fix: Expand the logging around AggregateError (Thanks @AnuragEkkati @autofix-ci[bot])
- #6651 chore: make the monitors consistently log using this.name where appropriate (Thanks @autofix-ci[bot])
- #6645 chore: improve misc i18n things
- #6642 feat: Add prettier and configure autofix to use it
- #6638 fix: Proper processing of date fields (Domain Expiry) with cleanup of unnecessary Date comparison functions (Thanks @shanto @autofix-ci[bot])
- #6637 fix: noisy domain expiry checks in monitor editor and missing debuggability (Thanks @josephadamsdev @autofix-ci[bot])
- #6628 chore: Add validation for retryInterval in Monitor.validate() (Thanks @Angel98518)
- #6626 fix: standardize password fields to use HiddenInput component for con… (Thanks @Angel98518)
- #6625 chore: made code more robust to undefined expiry
- #6623 chore: improve some domain expiry logs
- #6614 feat: Added a translation key for “Password is too weak” (Thanks @cyril59310 @autofix-ci[bot])
- #6605 Implement message sanitization for Aliyun SMS (Thanks @IsayIsee @autofix-ci[bot])
- #6599 fix: rename Badge Generator to Badge Link Generator and add help text (Thanks @leonace924)

### 🐞 Bug Fixes
- #6696 fix: handle existing release branch in beta-release workflow (Thanks @app/copilot-swe-agent)
- #6668 fix: Ensure ping can handle pings larger than 24 days by changing INT to BIGINT and FLOAT(8,2) to FLOAT(20,2) (Thanks @app/copilot-swe-agent)
- #6662 fix: idn ping errors (Thanks @iotux @autofix-ci[bot])
- #6658 fix: Allow setting heartbeat interval below 20 seconds (Thanks @vishalvignesh)
- #6650 fix: webhook method is undefined on older notification providers
- #6646 fix: RabbitMQ monitor to more properly handle all nodes failure (Thanks @Angel98518)
- #6636 fix: make including `msg` optional for alyun and clarify the carrier restrictions (Thanks @IsayIsee @autofix-ci[bot])
- #6620 fix: Clarify domain expiry warning for TLDs without RDAP endpoints (Thanks @app/copilot-swe-agent)
- #6617 fix: add error logging to cloudflared socket handler empty catch blocks (Thanks @Angel98518)
- #6612 fix(mysql): fix domain_expiry migration for MySQL 8.0 compatibility (Thanks @app/copilot-swe-agent)
- #6611 fix: add descriptive alt text to images in README for accessibility (Thanks @Angel98518)
- #6602 fix: allow querying the root DNS zone (Thanks @leonace924)
- #6600 fix(test): retry check() sets status to UP for XMPP server with valid certificate (STARTTLS)
- #6584 fix(docker): make docker more robust towards pausing, restarts, missing healthchecks and missing container states (Thanks @autofix-ci[bot])

### 🦎 Translation Contributions
- #6529 Translations Update from Weblate (Thanks @aindriu80 @Aluisio @AnnAngela @appelmoesgg @atriwidada @Buchtic @cyril59310 @dodog @EkaterinePapava @GitClo @Gringit @jochemp264 @kurama @marco-doerig @MrEddX @pikq114 @Virenbar)

### Others
- Other small changes, code refactoring and comment/doc updates in this repo:
- #6692 chore: Add automated beta release workflow (Thanks @app/copilot-swe-agent)
- #6691 chore: preemptively reduce the cost to store the responses by lowering the limit and changing the on disk compression format
- #6689 chore: autofix tsc compilation (Thanks @autofix-ci[bot])
- #6686 chore: make the logging of uptime_calc more consistent with the rest of the logs
- #6683 chore: rework the new contributor workflow
- #6681 chore: add a test case so that substantive placeholder changes are apparent to contributors (Thanks @autofix-ci[bot])
- #6675 chore: fix new contributor pr message failing due to required, unused parameters
- #6674 chore: remove timeouts from our unittests
- #6672 chore: add a comment on first time contributors PRs instead of bloating the PR template
- #6656 chore: fix tab width in the prettier config being different from previously causing hard merges (Thanks @autofix-ci[bot])
- #6655 chore: enable formatting over the entire codebase in CI (Thanks @autofix-ci[bot])
- #6654 chore: format the .github folder
- #6653 chore: add an action that ensures the PR title is valid
- #6632 chore(ci): try using the `spec` test reporter instead of `tab`
- #6631 chore: remove unused jest config
- #6622 fix(ci): make wss not depend on external dependencies (Thanks @autofix-ci[bot])
- #6589 chore: no unused maintenance details and other `v-if="false"`
- #6583 Update to 2.1.0-beta.1