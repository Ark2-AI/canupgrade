# Nginx Proxy Manager upstream notes

Fetched 2026-12-26T11:26:55.525Z. Cite the Source URL of the section you used, never this file.

## https://github.com/NginxProxyManager/nginx-proxy-manager

### v2.17.1 - 2026-11-19
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.17.1

<p>
  <img src="https://img.shields.io/badge/openresty-1.31.9.1-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.10.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.3.2-00A8DE.svg?style=for-the-badge">
</p>

> [!WARNING]
> Certbot has been updated. Exercise caution with this upgrade as your DNS plugins may not work as expected and require tweaks to dependencies.  See the [Certbot Doc](https://nginxproxymanager.com/certbot/) for more info.

## Changes

- Uses updated base OpenResty image with [nginx2root](https://nginx2root.com/) backported fixes (thanks @TKlerx)
- Fix: SSL toggles reset to off when requesting a new certificate on host creation (thanks @adman234)
- Moved nginx variables to their own include file, re-added `forward_host` variable (thanks @Dv2Corn)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-ddccef5311d962ce733bc3439f9efdc11f167888804e60c5912f8a37ecdc5d52)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-ddccef5311d962ce733bc3439f9efdc11f167888804e60c5912f8a37ecdc5d52)
- [jc21/nginx-proxy-manager:2.17.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.17.1/images/sha256-ddccef5311d962ce733bc3439f9efdc11f167888804e60c5912f8a37ecdc5d52)

UPDATE: this release has been rebuilt with OpenResty v1.31.9.1 after initial release

### v2.17.0 - 2026-11-12
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.17.0

<p>
  <img src="https://img.shields.io/badge/openresty-1.31.8.1-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.9.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.3.2-00A8DE.svg?style=for-the-badge">
</p>

The dark mode interface has changed colour due to the Tabler theme updates

> [!WARNING]
> Certbot has been updated. Exercise caution with this upgrade as your DNS plugins may not work as expected and require tweaks to dependencies.  See the [Certbot Doc](https://nginxproxymanager.com/certbot/) for more info.
>
> EdgeDNS, Beget and Infomaniak DNS plugins have breaking changes. Consider creating new DNS SSL Certificates using these providers and remove the old ones.

## Changes

- Add certbot plugin for Scaleway DNS (thanks @seaeagle1)
- Added ip-projects certbot definitions (thanks @capitain-schos)
- Update Hetzner certbot plugin to v4.0.0 (thanks @lsr0)
- Update infomaniak certbot plugin to 0.3.3 (thanks @Alexis-Loskoutoff)
- Changed target plugin for Beget (thanks @l1n-x)
- Update package name and version for Baidu DNS plugin (thanks @chenghaopeng)
- Update dns-multi plugin version to 5.6.0 (thanks @wikrie)
- Update Akamai Edge DNS plugin and credentials for v0.3.0 (thanks @jeezat)
- fix: only chown /data/keys.json if necessary (thanks @xJayMorex)
- fix: omit certificate_key from certificate API responses (thanks @Amitind)
- Don't start IP ranges renewal timer when fetching is disabled (thanks @PrassanthVG)
- Fix access list rules and SSL missing from re-rendered host configs
- Require authentication to validate certificates (thanks @Alexis-Loskoutoff)
- Remove a certificate's certbot files on delete even when revoking fails (thanks @mikeyhenein)
- Show certbot's failure reason in the UI instead of "Internal Error" (thanks @mikeyhenein)
- Reject unknown keys in PUT /api/users/:id/permissions (an extra key crashes the backend) (thanks @mikeyhenein)
- Backend: refresh yarn.lock within the declared ranges (fixes 15 of 16 advisories, incl. body-parser DoS) (thanks @mikeyhenein)
- s6-overlay 3.2.3.2 (thanks @mikeyhenein)
- Frontend tests: disable Node's built-in localStorage so vitest works on Node 25+ (thanks @mikeyhenein)
- Frontend: refresh dependencies (thanks @mikeyhenein)
- Show certificate details in host tables (thanks @SebZar)
- Rremove stale nginx pid file before starting nginx (thanks @Rip-07)
- Prevent data loss when dismissing unsaved forms (thanks @mirfalltnixein)
- Skip propagation seconds option for Route 53 DNS challenge (thanks @junkerderprovinz)
- Apply the HSTS sub-domains setting per host (thanks @Juice-de-Orange)
- Fix nginx reload after certificate renewal (thanks @Waterman1997)
- Preserve hostname keys in HTTP certificate test results (thanks @hafizahmedzia)
- Preserve client ports in forwarded Host headers (thanks @lennondotw)
- Update Korean translation (thanks @StopDragon)
- Rate limit auth endpoints and scope user proxy host permissions (thanks @auzcoder)
- Fix authentication oracle (thanks @Alexis-Loskoutoff)
- Updated Add missing German (de) and Italian (it) translations (thanks @Juice-de-Orange)
- 🇹🇼 Add Traditional Chinese (Taiwan) translation (thanks @occultsound)
- 🇻🇳 Updated Vietnamese locale (thanks @nglinh28)
- 🇳🇱 Updated Netherlands locale (thanks @Stephan-P)
- 🇫🇷 Updated french translations (thanks @Alexis-Loskoutoff)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-577fe4e54c99309ed7a3a998b8e1c3a8e01c0f600c538582b8a0ff5986c270ba)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-577fe4e54c99309ed7a3a998b8e1c3a8e01c0f600c538582b8a0ff5986c270ba)
- [jc21/nginx-proxy-manager:2.17.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.17.0/images/sha256-577fe4e54c99309ed7a3a998b8e1c3a8e01c0f600c538582b8a0ff5986c270ba)

### v2.16.0 - 2026-09-24
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.16.0

<p>
  <img src="https://img.shields.io/badge/openresty-1.31.1.1-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.8.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.3.0-00A8DE.svg?style=for-the-badge">
</p>

> [!WARNING]
> Certbot has been updated. Exercise caution with this upgrade as your DNS plugins may not work as expected and require tweaks to dependencies.  See the [Certbot Doc](https://nginxproxymanager.com/certbot/) for more info.


## New Features

- Add a Logs viewer to the UI (thanks @carlosalbertorg)
- Per-path access lists in Proxy Host modal (thanks @drakhaw)


## Changes

- Add reuseport to improve performance and reduce packet drops (thanks @7heMech)
- Update s6 overlay to support podman socket activation (thanks @fo5for)
- Changed order of escape to prevent RCE (thanks @Yasha-ops)
- Fix missing new on PermissionError so denied requests return 403, not 404 (thanks @timothestoifl24)
- Fix Insufficient private key permissions (thanks @vgoer)
- Use local QR code generation to prevent leaking 2FA keys to third-parties (thanks @vgoer)
- Fix Tencent Cloud apex and wildcard certificate issuance (thanks @xzy103)
- Collapse custom locations into a filterable list (thanks @fatihemre)
- Fix config changes not taking effect (thanks @vgoer)
- Fixed Estonian flag bug (thanks @quokkawiki)
- Keep the failed nginx config as a .conf.err file (thanks @vzagorovskiy)
- Invalidate tokens issued before a password change (thanks @jmrplens)
- Remove broken sorting from Audit Logs (thanks @12LuA)
- Redirect authenticated login visits to dashboard (thanks @hulkbig)
- Remove DNS provider credentials from disk after certbot runs (thanks @shawnhank)
- Use the row's own model and host type in regenerate-config (thanks @vzagorovskiy)
- Fix streams bracket IPv6 forward host for valid nginx upstream (thanks @addielaruee)
- Add LWS DNS certbot plugin (thanks @zergflag)
- Add Tencent Cloud EdgeOne DNS certbot plugin (thanks @hurole)
- Updated Timeweb Cloud certbot plugin (thanks @frenck)
- Updated Websupport DNS plugin (thanks @setrin)
- Updated Azure DNS certbot plugin to certbot-dns-azure-modern (thanks @cloudchristoph)
- 🇦🇿 Add Azerbaijani locale (thanks @jamalkamaladdin)
- 🇺🇦 Add Ukrainian locale (thanks @tapacko88)
- 🇮🇷 Add Persian locale (thanks @zalaghi)
- 🇩🇪 Updated German locale (thanks @CallMeLeon167)
- 🇪🇪 Updated Estonian locale (thanks @siimaarmaa)
- 🇹🇷 Updated Turkish locale (thanks @qwist1233-cpu)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-57d85bffc776c01909c7b24e127a69a72b7d8c75d387e6cb26c762978fc43e4c)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-57d85bffc776c01909c7b24e127a69a72b7d8c75d387e6cb26c762978fc43e4c)
- [jc21/nginx-proxy-manager:2.16.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.16.0/images/sha256-57d85bffc776c01909c7b24e127a69a72b7d8c75d387e6cb26c762978fc43e4c)

### v2.15.1 - 2026-06-03
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.15.1

<p>
  <img src="https://img.shields.io/badge/openresty-1.29.2.5-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.6.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>


## Changes

- Base image reverts to Lua v5.1.5
- Fix #5611 when internal nginx conf files are over mounted

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-99a885f56ca2203a2eb352a5f9e2cd5c1e25786508debd725ad48ebe955d114f)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-99a885f56ca2203a2eb352a5f9e2cd5c1e25786508debd725ad48ebe955d114f)
- [jc21/nginx-proxy-manager:2.15.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.15.1/images/sha256-99a885f56ca2203a2eb352a5f9e2cd5c1e25786508debd725ad48ebe955d114f)

### v2.15.0 - 2026-05-31
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.15.0

<p>
  <img src="https://img.shields.io/badge/openresty-1.29.2.5-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.6.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

> [!WARNING]
> Major update: Debian Trixie base image, OpenResty, Certbot and Python have been updated. Exercise caution with this upgrade as your DNS plugins may not work as expected and require tweaks to dependencies.  See the new [Certbot Doc](https://nginxproxymanager.com/certbot/) for more info.

## Changes

- Updated OpenResty to address CVE-2026-42945 / CVE-2026-8711 / CVE-2026-9256
- Certbot DNS plugin installs are tested in CI now; but usage of them for requesting certs is not
- Fix SQLLite issue with NOW()
- Regenerate configs improvements
- Lots of Node dep updates
- Fix incorrect html description
- Various Cypress improvements
- Fix silent nginx config corruption in 50-ipv6.sh (thanks @bill-mahoney)
- Added PUT and DELETE method to Access-Control-Allow-Methods field (thanks @MBulli)
- Adds column sorting to Nginx tables (thanks @clementfavre)
- fix Nginx Proxy Manager allows any authenticated user to modify their own roles field through the PUT (thanks @Zoey2936)
- Fix translation in streams table ignoring current enable/disable state (thanks @tomas-bara)
- Add SECURITY.md for security policy and reporting (thanks @jcarvajalantigua)
- Fix Undefined Variable next Referenced in Route Error Handler (thanks @barttran2k)
- Fix grammar and clarity issues in README.md (thanks @Arihant101)
- Access list clients ordered insert (thanks @edklesel)
- Docs: Fix PostgreSQL volume mapping to prevent data loss (thanks @fankes)
- Docs: add NPM Auth Gateway to third-party integrations (thanks @Mark0025)
- Docs: add selfhosting.sh guide to third-party list (thanks @roundone)
- Adds host info to proxy host delete confirmation modal (thanks @clementfavre)
- fix: omit "Access rules" directives if no rules configured (thanks @Matthew-Kilpatrick)
- Add hoster.by certbot plugin (thanks @butalex11)
- Add RcodeZero certbot plugin (thanks @Ludo-code)
- Updated deSec certbot plugin (thanks @MichaelJanssenNesai)
- Add Hostinger certbot plugin (thanks @rfos)
- Updated EuroDNS certbot plugin (thanks @DaanSelen)
- 🇳🇴 Add Norwegian locale (thanks @biodland)
- 🇪🇪 Add Estonia locale (thanks @siimaarmaa)
- 🇷🇺 Updated Russian locale (thanks @kraineff)
- 🇮🇪 Updated Irish locale (thanks @eren-karakus0)
- 🇫🇷 Updated French locale (thanks @Flop2691)
- 🇫🇷 Updated French locale (thanks @MarioGervais)
- 🇳🇱 Updated Dutch locale (thanks @Stephan-P)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-dd5c130caff2ec3bd9c8dfa6aff54cef3be5d9119f42c5e154f4ba916a26c7c1)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-dd5c130caff2ec3bd9c8dfa6aff54cef3be5d9119f42c5e154f4ba916a26c7c1)
- [jc21/nginx-proxy-manager:2.15.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.15.0/images/sha256-dd5c130caff2ec3bd9c8dfa6aff54cef3be5d9119f42c5e154f4ba916a26c7c1)

### v2.14.0 - 2026-02-17
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.14.0

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.3.1-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

> [!WARNING]
> As of this version, this project no longer builds for armv7/armhf architectures.

## Changes

- Add "Trust Upstream Forwarded Proto Headers" advanced proxy host config (thanks @jerry-yuan)
- Fix disabling 2fa (thanks @7heMech)
- Added DNS plugin for ArvanCloud provider (thanks @kiaxseventh)
- Update Slovak translation (thanks @dodog)
- Fix uploading of custom certificates (thanks @Tech-no-1)
- Massive amount of dependency updates

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-a142e4adf94638fe4f2a28fa1bae87ca590e11010bf1ec5babf8b06d54fb1d1c)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-a142e4adf94638fe4f2a28fa1bae87ca590e11010bf1ec5babf8b06d54fb1d1c)
- [jc21/nginx-proxy-manager:2.14.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.14.0/images/sha256-a142e4adf94638fe4f2a28fa1bae87ca590e11010bf1ec5babf8b06d54fb1d1c)

### v2.13.7 - 2026-02-05
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.7

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.3.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- 🇫🇷 Add French locale (thanks @GedasMirak)
- 🇹🇷 Add Turkish locale (thanks @orhnplt)
- 🇭🇺 Add Hungarian locale (thanks @toviszsolt)
- 🇵🇹 Add Portuguese (thanks @maghuro)
- 🇩🇪 Updated German locale (thanks @blinkerfluessigkeit)
- Fix #5216 https-only redirection loop behind another proxy (thanks @jerry-yuan)
- Updated Cloudns certbot plugin (thanks @xJayMorex)
- Add Dependabot config (thanks @Lokowitz)
- Updated a tonne of dependencies
- Changed sqlite3 package to better-sqlite3
- Fix bug with 2fa recovery codes not being valid

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-6154294e72efd11cbf3a07a8df79df3a94e36d2bebb34206d3d3c54836060bd9)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-6154294e72efd11cbf3a07a8df79df3a94e36d2bebb34206d3d3c54836060bd9)
- [jc21/nginx-proxy-manager:2.13.7](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.7/images/sha256-6154294e72efd11cbf3a07a8df79df3a94e36d2bebb34206d3d3c54836060bd9)

### v2.13.6 - 2026-01-14
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.6

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.2.2-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- Add TOTP-based two-factor authentication (thanks @piotrfx)
- Add option to select RSA or ECDSA key type when creating certificates (thanks @KalebCheng)
- Added logging for streams based on port (thanks @Shotz5)
- Increase max propagation seconds to 7200 (thanks @7heMech)
- Added Glesys certbot plugin (thanks @alatalo)
- Added Hurricane Electric DDNS plugin configuration (thanks @dupsatou)
- Added DNS plugin for All-Inkl provider (thanks @mobilandi)
- Added support for DNS challenges with Simply.com (thanks @manisto)
- Changed visibility to permission_visibility in report.js (thanks @bzuro)
- Bumped react to 19.2.3 to fix CVE-2025-55182 (thanks @lacamera)
- Improved date/times display with the selected locale
- 🇧🇬 Add Bulgarian locale (thanks @Bare7a)
- 🇮🇩 Add Indonesia locale (thanks @teguh02)
- 🇮🇪 Add Irish locale (thanks @aindriu80)
- 🇰🇷 Add Korean locale (thanks @abinas-hdb)
- 🇩🇪 Updated German locale title from 'German' to 'Deutsch' (thanks @CamelT0E)
- 🇯🇵 Updated Japanese locale (thanks @vtj-mizuno)
- 🇮🇹 Updated Italian locale (thanks @archettitechnology)
- 🇵🇱 Updated Polish locale (thanks @zdzichu6969)
- 🇻🇳 Update Vietnamese flag (thanks @luyentm)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-a047f943b8544502417ad58b33f2468dea0eee46370fbccae3c14522e01fc17c)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-a047f943b8544502417ad58b33f2468dea0eee46370fbccae3c14522e01fc17c)
- [jc21/nginx-proxy-manager:2.13.6](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.6/images/sha256-a047f943b8544502417ad58b33f2468dea0eee46370fbccae3c14522e01fc17c)

### v2.13.5 - 2025-11-18
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.5

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- 🇻🇳 Add Vietnamese locale (thanks @dominhhieu1405)
- 🇮🇹 Add Italian locale (thanks @archettitechnology)
- 🇳🇱 Add Dutch locale (thanks @Jelcoo)
- 🇵🇱 Updated Polish locale (thanks @zdzichu6969)
- 🇷🇺 Updated Russian locale (thanks @kraineff)
- 🇸🇰 Updated Slovak locale (thanks @dodog)
- 🇨🇳 Updated Chinese locale (thanks @gjssss)
- Fix web crashes when viewing Custom Certificates (thanks @bentschrader)
- Added translations ("Allow" / "Deny") in Access List > Rules tab (thanks @vsc55)
- Fix translation text spacing issues (thanks @vsc55)
- Available upgrade notification (thanks @sopex)
- UI/UX improvements for mobile (thanks @7heMech)
- Bump certbot-azure-dns version (thanks @fhennig42)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-cf1f941f3e2e4f15d80c2856974e75e30689264127f54b971619805cfe897be4)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-cf1f941f3e2e4f15d80c2856974e75e30689264127f54b971619805cfe897be4)
- [jc21/nginx-proxy-manager:2.13.5](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.5/images/sha256-cf1f941f3e2e4f15d80c2856974e75e30689264127f54b971619805cfe897be4)

### v2.13.4 - 2025-11-12
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.4

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- 🇵🇱 Add Polish locale (thanks @zdzichu6969)
- 🇸🇰 Add Slovak locale (thanks @dodog)
- 🇨🇳 Add Chinese locale (thanks @Firfr)
- 🇩🇪 Add German locale (thanks @lastsamurai26)
- 🇯🇵 Add Japanese locale (thanks @Oka-Tak)
- 🇪🇸 Add Spanish locale (thanks @TeenBiscuits)
- 🇷🇺 Add Russian locale (thanks @kraineff)
- Add scheme back in destination column (thanks @7heMech)
- Fix wrong translation for new custom cert modal title (thanks @lastsamurai26)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-9007eee0ae91ef3c53b0a52f7725315b12d2b46f9b60951e91f867759d576e61)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-9007eee0ae91ef3c53b0a52f7725315b12d2b46f9b60951e91f867759d576e61)
- [jc21/nginx-proxy-manager:2.13.4](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.4/images/sha256-9007eee0ae91ef3c53b0a52f7725315b12d2b46f9b60951e91f867759d576e61)

### v2.13.3 - 2025-11-11
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.3

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- Fix redirection hosts scheme option mismatching
- Adds missing redirection hosts http code option
- Update _access.conf to fix access_list.pass_auth logic (thanks @eduardpaul)
- Add MC-HOST24 DNS plugin (thanks @mamasch19)
- Bump certbot-dns-leaseweb to 1.0.3 (thanks @prospo)
- Fix initial setup user bug (thanks @zuptalo)
- Fix hamburger menu on mobile (thanks @7heMech)

## Upgrade path notes:
This adds a migration file, so please backup your database and /data mountpoint prior to upgrading.

You will not be able to _easily_ go back to an earlier version after this migration is applied!

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-407122cc88bddcf93a07dfc780d93fc7edd5955270e03edab4e6f6ace172bbae)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-407122cc88bddcf93a07dfc780d93fc7edd5955270e03edab4e6f6ace172bbae)
- [jc21/nginx-proxy-manager:2.13.3](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.3/images/sha256-407122cc88bddcf93a07dfc780d93fc7edd5955270e03edab4e6f6ace172bbae)

### v2.13.2 - 2025-11-09
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.2

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- Improve race condition with database connections
- Safer handling of different api date formats in the frontend, preventing unhandled ui crashes
- Remove pebble CA certs from final image

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-c51d56430b0cc9faed1a94b1ef72f7c1c71a8bc4f749d0fcf031ceb6f0a0dad5)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-c51d56430b0cc9faed1a94b1ef72f7c1c71a8bc4f749d0fcf031ceb6f0a0dad5)
- [jc21/nginx-proxy-manager:2.13.2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.2/images/sha256-c51d56430b0cc9faed1a94b1ef72f7c1c71a8bc4f749d0fcf031ceb6f0a0dad5)

### v2.13.1 - 2025-11-05
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.1

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- Remove user name column from audit log
- Fix missing translation for renew cert dialog
- Fix #4828 showing incorrect certificate value
- Fix #4837 for those with older config
- Fix #4838 when showing avatars of deleted users
- Fix #4833 supports the usual proxy env vars for outgoing admin related web requests

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-07a8675189879fe02dc70cf4796ca13aa7d32776fd7ff5bd90b764c3636f18fd)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-07a8675189879fe02dc70cf4796ca13aa7d32776fd7ff5bd90b764c3636f18fd)
- [jc21/nginx-proxy-manager:2.13.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.1/images/sha256-07a8675189879fe02dc70cf4796ca13aa7d32776fd7ff5bd90b764c3636f18fd)

### v2.13.0 - 2025-11-04
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.13.0

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-5.1.0-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- 🚀 5 years overdue, a new React interface with updated Tabler UI
- ✌️ 5 years overdue, also, backend refactor from CommonJS to ESM
- 🥳 New setup wizard; no more default initial user (but keeps the env vars for advanced users)
- 🙈 Use biomejs for linting instead of eslint
- 👍 Refactor backend to async/await functions
- 🌎 Proper and complete translation support, see the [documentation](https://github.com/NginxProxyManager/nginx-proxy-manager/blob/develop/frontend/src/locale/README.md) and [example PR](https://github.com/NginxProxyManager/nginx-proxy-manager/pull/4823) to contribute
- 🌗 Light/Dark mode
- 👾 Syntax highlighting for text inputs for Nginx/HTML etc
- ✅ Removed the Let's Encrypt email and TOS agreement from certificate requests

## Other Changes

- Fix remote execution bug where email address can contain malicious code
- Fix initial email with uppercase (thanks @JMDirksen)
- Update PostgreSQL volume path in setup documentation for 18+ (thanks @vlauciani)
- Add Hetzner Cloud certbot dns (thanks @potatojuicemachine)
- Add basic MySQL TLS support (thanks @Johno-ACSLive)

## Upgrade path notes:
- No changes to Database
- No changes to Nginx/Openresty
- No changes to Nginx template engine
- Certbot is upgraded to v5.1.0 in the base image, expect some DNS provider problems for outdated plugins.

Big thanks to @sopex and @lastsamurai26 for testing the React branch!

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-2dfd58b1b4665e3afeb5e353710160e017b65200395f1cbaca75c181874b4090)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-2dfd58b1b4665e3afeb5e353710160e017b65200395f1cbaca75c181874b4090)
- [jc21/nginx-proxy-manager:2.13.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.13.0/images/sha256-2dfd58b1b4665e3afeb5e353710160e017b65200395f1cbaca75c181874b4090)

### v2.12.6 - 2025-07-09
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.6

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-4.1.1-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

Fixes #4629 - Improved startup file ownership script with new env var to skip certbot folders, choose your flavour:
```
SKIP_CERTBOT_OWNERSHIP=true
SKIP_CERTBOT_OWNERSHIP=yes
SKIP_CERTBOT_OWNERSHIP=1
SKIP_CERTBOT_OWNERSHIP=on
```

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-dc9ccd92d8c534a4b9da7283c1b28f57b76d7980a45583270e5da492819f47c2)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-dc9ccd92d8c534a4b9da7283c1b28f57b76d7980a45583270e5da492819f47c2)
- [jc21/nginx-proxy-manager:2.12.6](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.6/images/sha256-dc9ccd92d8c534a4b9da7283c1b28f57b76d7980a45583270e5da492819f47c2)

### v2.12.5 - 2025-07-09
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.5

<p>
  <img src="https://img.shields.io/badge/openresty-1.27.1.2-00DED7.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/certbot-4.1.1-00C6DE.svg?style=for-the-badge">
  <img src="https://img.shields.io/badge/s6overlay-3.2.1.0-00A8DE.svg?style=for-the-badge">
</p>

## Changes

- Revert cloudflare dns plugin change. All Certbot DNS changes now require 2 verifications from the community
- Updated Certbot, and applied legacy fixes to support old certbot plugins
- Added env var support for `SKIP_CERTBOT_OWNERSHIP=true` for advanced users who _may_ want this
- Updated s6-overlay

> [!WARNING]
> If you currently use a `S6_STAGE2_HOOK` environment variable, remove it. Otherwise, you're going to have a bad time. See #4629

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)
- [jc21/nginx-proxy-manager:2.12.5](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.4/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)

### v2.12.4 - 2025-07-01
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.4

## Changes

- API Schema Improvements (thanks @Sander0542)
- Update copyright year to 2025 (thanks @mordyovits)
- Fix Incorrect Api status codes (thanks @h33n0k)
- Fix Streams incorrect swagger/openapi schema
- Make textarea font monospace (thanks @1ukastesar)
- Optimize certbot ownership script to reduce container startup time (thanks @addievo)
- Added IP_RANGES_FETCH_ENABLED environment variable (thanks @cg-zhou)
- Fixed an issue with the 500 error code on the Stream list page (thanks @ZeroDeng01)
- Fixed error in sqlite installation compose file (thanks @wisewtf)

## Certbot Plugins
- Add First Domains DNS Provider (thanks @hatharry)
- Add Baidu as DNS provider (thanks @chenghaopeng)
- Add CDMon DNS provider (thanks @aitor422)
- Add Selectel v2 DNS provider (thanks @spions)
- Add Spaceship DNS provider (thanks @gustavfroding)
- Add nic.ru DNS provider (thanks @vzagorovskiy)
- Add DDNSS DNS Provider (thanks @astamminger)
- Add cpanel_api_token entry to credentials check (thanks @godsgood33)
- Fix DomainOffensive certbot plugin (thanks @chindocaine)
- Update certbot-dns-cpanel version (thanks @pustekuchen91)
- Update 'global/certbot-dns-plugins.json' to apply SSL certs for CloudFlare (thanks @tom-kst)
- Update strato plugin (thanks @MinhPho)
- Update Gandi plugin (thanks @amateescu)
- Updates Active24 plugin (thanks @foxtrotcz)
- Update cloudflare plugin (thanks @henmohr)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)
- [jc21/nginx-proxy-manager:2.12.4](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.4/images/sha256-971e6eaf71419d26d65b17bca8bca803439520de33f4b129a4f8f52341d6e04d)

### v2.12.3 - 2025-02-06
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.3

## Changes

- Adds SSL support to Streams (big thanks to @jbowring)
- [Postgres] fix error in access_list get (thanks @Dim145)
- SSL Certificates: Show if cert is in use on host (thanks @badkeyy)
- Change htpasswd to openssl (thanks @icaksh)
- Fix schema type for token.expires (thanks @Sander0542)
- Add ZoneEdit certbot plugin (thanks @badkeyy)
- Add Gcore DNS Provider (thanks @GergelyGombai)
- Update mijn-host certbot plugin configuration (thanks @nwagenmakers)
- Update DomainOffensive certbot plugin (thanks @FabianK3)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/repository/docker/jc21/nginx-proxy-manager/tags/latest/sha256-b2e60751962b1f0cd8be09493c70cb5e95566e2ecf58bd0194d0d40d5df028d2)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/repository/docker/jc21/nginx-proxy-manager/tags/2/sha256-b2e60751962b1f0cd8be09493c70cb5e95566e2ecf58bd0194d0d40d5df028d2)
- [jc21/nginx-proxy-manager:2.12.3](https://hub.docker.com/repository/docker/jc21/nginx-proxy-manager/tags/2.12.3/sha256-b2e60751962b1f0cd8be09493c70cb5e95566e2ecf58bd0194d0d40d5df028d2)

### v2.12.2 - 2024-12-29
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.2

## Changes

- Add Postgres support and docs (thanks @jeffreysjauwmook and @Dim145)
- Add leaseweb to certbot-dns-plugin (thanks @prospo)
- Add hostingnl DNS Challenge provider (thanks @TECH7Fox)
- Add Beget DNS provider (thanks @Medan-rfz)
- Add woff2 format to assets.conf for Cache Assets (thanks @irexyc)
- Add custom configuration to 404 hosts (thanks @miguelangel-nubla)
- Update certbot-dns-aliyun (thanks @bigcat26)
- Update certbot-dns-porkbun (thanks @andrew-codechimp)
- Enforce email format when editing user (thanks @badkeyy)
- Fix Container Bootloop if Stream is used for http/https ports (thanks @Jasparigus)
- Fix entries of a deleted user breaking the UI (thanks @kerstenremco)
- Fix proxy_pass resolution issues (thanks @mitossoft-rd)
- Fix http2 directive (thanks @dreik)
- Fix access list update without password (thanks @chrismaffey)
- Fix nginx access conf (thanks @chrismaffey)
- Return generic auth error (thanks @tametsi)
- Minor code formatting (thanks @Guiorgy)
- Updated docs (thanks @ttodua, @jonasrdl and @muescha)

To apply some of these updates to existing hosts, simply Edit them and Save them. New nginx configurations will be written as a result.

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-ae083ba8caec991a6cfbd0bfbf4822bc0c1cb30d23a3055c71901dd7341a8dcd)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-ae083ba8caec991a6cfbd0bfbf4822bc0c1cb30d23a3055c71901dd7341a8dcd)
- [jc21/nginx-proxy-manager:2.12.2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.2/images/sha256-ae083ba8caec991a6cfbd0bfbf4822bc0c1cb30d23a3055c71901dd7341a8dcd)

### v2.12.1 - 2024-10-17
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.1

## Changes

- Fixes saving default site settings and auto scheme redirects (thanks @Nephiel)
- Adds test suite for settings
- Some schema fixes

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-b9af35a6dcf397ab6c93a73d97d9ba6b3b93fc9689f655ff6096e9dd1ff194d2?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-b9af35a6dcf397ab6c93a73d97d9ba6b3b93fc9689f655ff6096e9dd1ff194d2?context=explore)
- [jc21/nginx-proxy-manager:2.12.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.1/images/sha256-b9af35a6dcf397ab6c93a73d97d9ba6b3b93fc9689f655ff6096e9dd1ff194d2?context=explore)

### v2.12.0 - 2024-10-16
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.12.0

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.11.3`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs manually
6. Check some or all of your hosts for expected behaviour

## Changes

- Fix [CVE-2024-46256](https://github.com/advisories/GHSA-mhxx-5693-798f) and [CVE-2024-46257](https://github.com/advisories/GHSA-5rqg-4vpc-fpm2)
- Reworked API Schema and validation, full openapi/swagger spec can be fetched from `/api/schema` endpoint
- ⚠️ Boolean fields in API responses are actual booleans now, not 0/1
- API correctly returns 404 for operations on incorrect objects
- Vastly improved API Cypress test suite, spins up local acme server for DNS certificate testing
- Updated security deps
- Add mijn.host dns plugin (thanks @RafaelSchridi)
- Added active24 DNS provider (thanks @vggscqq)
- swap mysql library and knex client for mysql2 (thanks @nlynzaad)
- Add set directives for proxied paths to keep nginx from crashing if upstream is down (thanks @ddshd)
- Fix app not restarting after log rotate (thanks @cqhtyi)
- Add rockenstein AG DNS Plugin (thanks @rag-franky)
- Add Edge DNS by Akamai (thanks @egobude)
- fixed wedos password description (thanks @Hadatko)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-8ae693a9f923f62d7f7c0fdad4e4500867f69bb64673c319133494f58a921d44?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-8ae693a9f923f62d7f7c0fdad4e4500867f69bb64673c319133494f58a921d44?context=explore)
- [jc21/nginx-proxy-manager:2.12.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.12.0/images/sha256-8ae693a9f923f62d7f7c0fdad4e4500867f69bb64673c319133494f58a921d44?context=explore)

Should you encounter problems, use the docker tag `2.11.3` to downgrade.

### v2.11.3 - 2024-07-01
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.11.3

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.11.3`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs manually
6. Check some or all of your hosts for expected behaviour

## Changes

- #3764 Fix Cloudflare DNS Auth (thanks @ransbachm)
- #3729 Move advanced_config section to top of default config (thanks @clhey)
- #3815 Add Hover.com DNS plugin (thanks @alexjsp)
- #3810 Changing log_format proxy default location (thanks @Brendon-Mendicino)
- #3843 Fix syntax that causes errors (generateKeys log) (thanks @jay-lab)
- #3790 Read initial admin email and password from env vars (thanks @DavidLievrouw)
- #3781 Remove spaces around Cloudflare API Credential (thanks @jinhei)
- #3766 Add include for root_top.conf in the nginx.conf (thanks @kroegerama)
- #3662 Fix command injection when passing bash commands into the DNS provider config (thanks @IgorDuino)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-35eeaef786f56f5d4ee309c8b98c11393f20da15d2de488a377536635062dd60?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-35eeaef786f56f5d4ee309c8b98c11393f20da15d2de488a377536635062dd60?context=explore)
- [jc21/nginx-proxy-manager:2.11.3](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.11.3/images/sha256-35eeaef786f56f5d4ee309c8b98c11393f20da15d2de488a377536635062dd60?context=explore)

### v2.11.2 - 2024-05-02
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.11.2

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.11.2`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs manually
6. Check some or all of your hosts for expected behaviour

## Changes

- Update certbot-dns-infomaniak (thanks @Fuechslein)
- update certbot-dns-strato to latest version (thanks @jdolderer)
- Add DNS multi (thanks @starsoccer)
- update certbot-dns-transip to latest version (thanks @leinelissen)
- Update certbot-dns-goddaddy (thanks @wolviex)
- replaced chown with find -not -user -execdir chown (thanks @woodmichl)
- Update certbot-dns-duckdns version (thanks @sdaqo)
- Access-List fix so that nginx config is loaded after configuration happens (thanks @timob)
- Update README.md to support Podman (thanks @michto01)
- Fix: increase max number of domains to 100 (match with Let's Encrypt) (thanks @davidindra)
- Adding easyDNS provider (thanks @drachul)
- Add FreeDNS certbot plugin (thanks @bricas)
- Add DNS Provider TimeWeb Cloud (thanks @hywax)
- Updated certbot-dns-websupport plugin to 2.0.1 (thanks @setrin)

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-8ec4f0e1db33f45949662a7aab46028c882bc8855deecd220d495ef4f2d9dacb?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-8ec4f0e1db33f45949662a7aab46028c882bc8855deecd220d495ef4f2d9dacb?context=explore)
- [jc21/nginx-proxy-manager:2.11.2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.11.2/images/sha256-8ec4f0e1db33f45949662a7aab46028c882bc8855deecd220d495ef4f2d9dacb?context=explore)

### v2.11.1 - 2024-01-21
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.11.1

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.11.1`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs manually
6. Check some or all of your hosts for expected behaviour

## Changes

- Fix startup hanging for instances where there are SSL certs but none of them are DNS challenges

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-eaf323dedb5ddedecd6cc3831048809e4ea15ee6b7f414554ab755794656f642?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-eaf323dedb5ddedecd6cc3831048809e4ea15ee6b7f414554ab755794656f642?context=explore)
- [jc21/nginx-proxy-manager:2.11.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.11.1/images/sha256-eaf323dedb5ddedecd6cc3831048809e4ea15ee6b7f414554ab755794656f642?context=explore)

### v2.11.0 - 2024-01-19
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.11.0

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.11.0`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs manually
6. Check some or all of your hosts for expected behaviour

## Changes

- Use nginxproxymanager/nginx-full image base #3444
  - debian bookworm
  - python v3.11
  - certbot v2.8.0
- Refactor certbot plugins install, updated some plugins, remove packages that don't exist anymore
- Update mariadb example to auto upgrade from latest image
- @FibreTTP: Make logrotate use the proper user and group #3219
- @AngusC222: minimum/maximum ports added on frontend #3188
- @benhubert: added support for dns.he.net certbot plugin #2153
- @devedse: Added force renewal + --dns-duckdns-no-txt-restore #3155
- @OpenSourceSimon: Add robots noindex meta tag to prevent indexing #3190
- @zhzy0077: certbot-dns-tencentcloud should be 2.0.2 or above. #3194
- @FlixMa: Strato Certbot Plugin: 2FA and International Site Support #3212
- @xiaoxinpro: Replace the description string on the default-site page with i18n #3293 
- @AngusC222: min/max ports added for Streams #3312
- @jlesage: Fixed issue where the HTTP2 support was always enabled in nginx config #3377
- @r3na: fix: increasing maxOptions (amount of domains) to 30 #3382
- @clord: bump version of vultr certbot #3387
- @jlesage: Fixes for the server reachability test #3388
- @JeremieA: Update certbot-dns-plugins.js for gandi #3401
- @arussell: Add support for certbot-dns-plesk #3408
- @Encephala: Add documentation on customising logrotate config #3422
- @Encephala: Update year to 2024 in footer #3427
- @DarioViva42: only add hsts header with https. #3360
- @timob: Improve container startup time #3361
- @Encephala: Fix typo in logrotate config path #3437
- @ej52: update Proxmox Scripts link #3367
- @benhubert: added support for dns.he.net certbot plugin #2153 #2924
- @tilalx: Update the vuepress config.js to fix #3395 #3445
- @tilalx: upgrade docs to vuepress v2.0.0-rc and implement dark mode #3395
- @stevecrozz: Make auto-renew use built-in renew function #3392
- @existful: certbot-dns-cloudns update 0.6.0 #3459
- @iBobik: Removed /etc/letsencrypt from explicit volumes #3258

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-a3a54016e85fd56823cebf4015bef5cada617328bf5e66b80459a4e438ba828f?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-a3a54016e85fd56823cebf4015bef5cada617328bf5e66b80459a4e438ba828f?context=explore)
- [jc21/nginx-proxy-manager:2.11.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.11.0/images/sha256-a3a54016e85fd56823cebf4015bef5cada617328bf5e66b80459a4e438ba828f?context=explore)

### v2.10.4 - 2023-08-02
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.10.4

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.10.4`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs
6. Check some or all of your hosts for expected behaviour

## Changes

- Add bunny.net DNS to DNS challenges (thanks @deftdawg)
- Prevent excessive disk writes by only adding frontend service when in development (thanks @6twenty)
- update year 2022 -> 2023 in footer (thanks @lug-gh)
- Fix device or resource busy when patching IPv6 settings (thanks @xrh0905)
- Add support for nginx 444 default response (thanks @wrouesnel)
- Fix for ignored ssl_protocols and ssl_ciphers directive (thanks @nietzscheanic)
- Add strato.de to certbot dns plugins (thanks @FlixMa)
- Corrected docker-compose.yml in docs (thanks @andycandy-de)
- drop --user on pip install dns plugin (thanks @wolviex and everyone who tested it)
- Updated dependencies

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-dd549a8779b34c6f8a027494078779830969d3738a33d29efccc242181c01eca?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-dd549a8779b34c6f8a027494078779830969d3738a33d29efccc242181c01eca?context=explore)
- [jc21/nginx-proxy-manager:2.10.4](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.10.4/images/sha256-dd549a8779b34c6f8a027494078779830969d3738a33d29efccc242181c01eca?context=explore)

### v2.10.3 - 2023-05-10
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.10.3

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.10.3`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs
6. Check some or all of your hosts for expected behaviour

## Changes

- Improved startup scripts, hopefully prevent failure on startup for more systems
- Updated s6-overlay
- Fix for certbot plugin install problems with new pip version

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-6d854b678025781c142952a49d1378789e566b92674180cafab20210a2cae9d6?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-6d854b678025781c142952a49d1378789e566b92674180cafab20210a2cae9d6?context=explore)
- [jc21/nginx-proxy-manager:2.10.3](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.10.3/images/sha256-6d854b678025781c142952a49d1378789e566b92674180cafab20210a2cae9d6?context=explore)

### v2.10.2 - 2023-03-31
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.10.2

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.10.2`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs
6. Check some or all of your hosts for expected behaviour

## Changes

- Partial revert of user/group changes, allows processes to run as root (pre 2.10 behaviour) while keeping support for PUID/PGID env vars to run processes and file ownership as a defined user/group. On some systems, non-root user can't open privileged ports.

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-1e1fc14c70f7299a11391945025e36ec393b9edbed38e3df8c28dedf749ba240?context=repo)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-1e1fc14c70f7299a11391945025e36ec393b9edbed38e3df8c28dedf749ba240?context=repo)
- [jc21/nginx-proxy-manager:2.10.2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.10.2/images/sha256-1e1fc14c70f7299a11391945025e36ec393b9edbed38e3df8c28dedf749ba240?context=repo)

### v2.10.1 - 2023-03-28
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.10.1

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.10.1`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs
6. Check some or all of your hosts for expected behaviour

## Changes

- Fixes services not starting on some platforms due to changing ownership of files at startup

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-d28d52d2bff0f579b5b0653d50f524fc10b31ed5dbfc43d885de1f4845858a24?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-d28d52d2bff0f579b5b0653d50f524fc10b31ed5dbfc43d885de1f4845858a24?context=explore)
- [jc21/nginx-proxy-manager:2.10.1](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.10.1/images/sha256-d28d52d2bff0f579b5b0653d50f524fc10b31ed5dbfc43d885de1f4845858a24?context=explore)

### v2.10.0 - 2023-03-27
Source: https://github.com/NginxProxyManager/nginx-proxy-manager/releases/tag/v2.10.0

⚠️ This release has changes that may adversely affect you, please pin your docker tag to the previous release `2.9.22` and upgrade after you conduct a full backup.

**Important: Back up your entire instance before using this new version! As with any new version, there may be breaking changes.**
1. Bring your docker instance down
2. Zip or copy your `data` and `letsencrypt` folders 
3. Pull this new image `jc21/nginx-proxy-manager:2.10.0`
4. Bring up your docker stack and check for any problems in the logs
5. Renew your DNS certs
6. Check some or all of your hosts for expected behaviour

## Changes

Adds support to run processes as a user/group, defined with `PUID` and `PGID` environment variables
- Detects if image is run with a user in docker command and fails if so
- Adds s6 prepare scripts for adding a 'npmuser'
- Split up and refactor the s6 prepare scripts
- Runs nginx and backend node as 'npmuser'
- Changes ownership of files required at startup

Refactor configuration
- No longer use config npm package
- Prefer config from env vars, though still has support for config file
- No longer writes a config file for database config
- Writes keys to a new file in /data folder
- Removes a lot of cruft and improves config understanding

## Docker images

- [jc21/nginx-proxy-manager:latest](https://hub.docker.com/layers/jc21/nginx-proxy-manager/latest/images/sha256-7c3efbe501f94e3ee46a9b9387cf491a114412685185201af6e1c58653ca058a?context=explore)
- [jc21/nginx-proxy-manager:2](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2/images/sha256-7c3efbe501f94e3ee46a9b9387cf491a114412685185201af6e1c58653ca058a?context=explore)
- [jc21/nginx-proxy-manager:2.10.0](https://hub.docker.com/layers/jc21/nginx-proxy-manager/2.10.0/images/sha256-7c3efbe501f94e3ee46a9b9387cf491a114412685185201af6e1c58653ca058a?context=explore)