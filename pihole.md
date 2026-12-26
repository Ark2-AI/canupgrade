# Pi-hole (Docker image) upstream notes

Fetched 2026-12-26T11:26:56.570Z. Cite the Source URL of the section you used, never this file.

## https://github.com/pi-hole/docker-pi-hole

### 2026.12.0 - 2026-12-20
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.12.0

## Security

This release includes FTL v6.9.1, Core v6.7 and Web v6.6.2. Together with the fix to the image itself, they address 21 security advisories (credit to the reporters named):

**High**
- **FTL: unauthenticated crash through deeply nested JSON** ([GHSA-x9cg-8x46-m9cp](https://github.com/pi-hole/FTL/security/advisories/GHSA-x9cg-8x46-m9cp), CVSS 7.5): every API request body was parsed as JSON before the login check, and the parser could nest deeper than a web server worker thread's stack allowed. One request from anyone who could reach the web port stopped DNS, DHCP and the web interface together. The worker stack is now 1 MiB. Reported by [@DakshRocks21](https://github.com/DakshRocks21).
- **FTL: session IDs in the debug log** ([GHSA-6c3v-crx4-3m84](https://github.com/pi-hole/FTL/security/advisories/GHSA-6c3v-crx4-3m84), CVSS 7.5): with `debug.api` enabled, session IDs and CSRF tokens were written to `FTL.log` and the web server log, which any authenticated session, including a read-only app session, could read through the API and use to take over an admin session. They are no longer logged. Found by [@DL6ER](https://github.com/DL6ER).
- **FTL: root following a symlink in `/etc/pihole`** ([GHSA-6pg7-pmq5-4h96](https://github.com/pi-hole/FTL/security/advisories/GHSA-6pg7-pmq5-4h96), CVSS 7.3): `pihole-FTL --config`, run as root, wrote `dnsmasq.conf.temp` and `custom.list.tmp` by path in a directory the `pihole` user owns, so a planted symlink made root overwrite any file. FTL now creates these files without following symlinks. Reported by [@xingmuse](https://github.com/xingmuse).
- **Core: `pihole -up` running git as root in a path the `pihole` user controls** ([GHSA-w7rx-qw93-3qff](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-w7rx-qw93-3qff), CVSS 7.3): `pihole -up`, `-r` and uninstall ran git as root in the web interface directory named in `pihole.toml`, so a planted repository could run a command as root. Core now requires a root-owned web interface checkout first. Reported by [@fizzbeom](https://github.com/fizzbeom).
- **Core: command execution through a Teleporter `gravity.db`** ([GHSA-f93f-5q2v-8j5p](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-f93f-5q2v-8j5p), CVSS 7.2): an imported list type that was not a number was evaluated by bash arithmetic in `gravity.sh`, which ran commands as `pihole` for anyone with an admin session or a restored backup. `gravity.sh` now skips lists with a non-numeric ID or type. Reported by [@DogukanK](https://github.com/DogukanK).
- **Core: the `files.gravity` fix in v6.6 was incomplete** ([GHSA-vr2p-4hp8-g79m](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-vr2p-4hp8-g79m), CVSS 7.2): a path derived from `files.gravity` was still put unescaped into two `sed` scripts, which could run a command as `pihole`. The paths are now replaced as plain text. Reported by [@pmagayon](https://github.com/pmagayon).
- **Docker: root writing through a symlink in the weekly gravity job** ([GHSA-hpcg-cr66-qwx8](https://github.com/pi-hole/docker-pi-hole/security/advisories/GHSA-hpcg-cr66-qwx8), CVSS 7.1): the image's root crontab opened its gravity log in a directory owned by `pihole`, so a planted symlink made root truncate and overwrite a file once a week. The job now runs as `pihole`. Reported by [@xingmuse](https://github.com/xingmuse).

**Medium**
- **FTL: heap overflow when rewriting a blocked CNAME reply** ([GHSA-98xj-5r5x-f23f](https://github.com/pi-hole/FTL/security/advisories/GHSA-98xj-5r5x-f23f), CVSS 5.9): a malicious upstream, or an attacker able to answer a forwarded query, could make FTL write past its packet buffer when it replaced a blocked CNAME in an EDNS0 reply. The rewritten reply now gets a pseudoheader of its own. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **FTL: log path under `/proc/self/root` bypassing the web root check** ([GHSA-rq38-vgp4-7mff](https://github.com/pi-hole/FTL/security/advisories/GHSA-rq38-vgp4-7mff), CVSS 6.6): a client that could write the configuration could point `files.log.ftl` at a not yet created path under `/proc/self/root`, have the file created inside the web root and run it as Lua, which is root command execution when FTL runs as root. The existing part of a path is now resolved before the check. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **FTL: shared memory exhausted by deep CNAME inspection** ([GHSA-6xgq-xmm6-w3c4](https://github.com/pi-hole/FTL/security/advisories/GHSA-6xgq-xmm6-w3c4), CVSS 4.3): an unauthenticated client could make each answer create up to ten domain records that stayed for 24 hours, until a shared memory resize failed and FTL exited. Shared memory is now kept from running full. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **FTL: crash on a `;reply=CNAME` regex answer** ([GHSA-26pj-8pxh-x5rj](https://github.com/pi-hole/FTL/security/advisories/GHSA-26pj-8pxh-x5rj), CVSS 5.9): FTL v6.7 to v6.9 kept the target of such a reply as a pointer into memory that could move before the reply was built, so ordinary queries could crash FTL. The target is now copied under the lock. This only affects installs with a regex filter that has a `;reply=CNAME,` target. Reported by [@010011110](https://github.com/010011110).
- **Core: `pihole -r` and `-up` resetting the web directory named in `pihole.toml`** ([GHSA-v533-5hm8-mf45](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-v533-5hm8-mf45), CVSS 6.7): both ran `git reset --hard` and `chmod -R` as root in that directory without checking it was the web interface. Core now checks first. Reported by [@pmagayon](https://github.com/pmagayon).
- **Core: `pihole -d` still reading configured log paths as root** ([GHSA-x2mh-9q5v-9x64](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-x2mh-9q5v-9x64), CVSS 5.0): the v6.6 fix for GHSA-jvg9 missed log paths outside `/var/log/pihole`. They are now read as `pihole`. Reported by [@pmagayon](https://github.com/pmagayon).
- **Core: the SysV init script giving FTL's capabilities to every local user** ([GHSA-83v3-2gr8-2982](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-83v3-2gr8-2982), CVSS 4.4): on hosts without systemd or OpenRC, the capabilities were set as file capabilities on a world-executable binary. FTL is now started through `setpriv` with ambient capabilities instead. Reported by [@setiabudhi21](https://github.com/setiabudhi21).

**Low**
- **FTL: custom DNS list created world-writable on SysV installs** ([GHSA-gf3w-7wxc-j4qx](https://github.com/pi-hole/FTL/security/advisories/GHSA-gf3w-7wxc-j4qx), CVSS 2.5): in daemon mode FTL cleared the umask, so a local user could add forged DNS records. FTL keeps the umask it was started with. Reported by [@setiabudhi21](https://github.com/setiabudhi21).
- **FTL: Teleporter import ignoring `misc.readOnly`** ([GHSA-vq9w-xj6w-rh9q](https://github.com/pi-hole/FTL/security/advisories/GHSA-vq9w-xj6w-rh9q), CVSS 3.8): a v5 archive could replace a configuration that was meant to be read-only. The import is now refused in read-only mode. Reported by [@010011110](https://github.com/010011110).
- **FTL: no lockout for 2FA codes** ([GHSA-p3p4-4hfw-mmww](https://github.com/pi-hole/FTL/security/advisories/GHSA-p3p4-4hfw-mmww), CVSS 3.3): someone who knew the password could keep guessing codes. Logins are now locked after ten invalid codes. Reported by [@010011110](https://github.com/010011110).
- **FTL: a login racing a password change** ([GHSA-g8j4-29cw-fhvc](https://github.com/pi-hole/FTL/security/advisories/GHSA-g8j4-29cw-fhvc), CVSS 3.1): a login being checked while the password changed could still get a session for the old password. Such a login is now refused. Reported by [@010011110](https://github.com/010011110).
- **FTL: password hashes in the log** ([GHSA-mr56-6wh4-727j](https://github.com/pi-hole/FTL/security/advisories/GHSA-mr56-6wh4-727j), CVSS 3.1): with `debug.api` enabled, hashes and salts were logged and readable by read-only app sessions. They are no longer logged. Reported by [@010011110](https://github.com/010011110).
- **Web: HTML injection in the version footer and the DHCP leases table** ([GHSA-hvwr-4qf7-6223](https://github.com/pi-hole/web/security/advisories/GHSA-hvwr-4qf7-6223), [GHSA-g47g-4gqx-cmf6](https://github.com/pi-hole/web/security/advisories/GHSA-g47g-4gqx-cmf6), CVSS 2.8 each): a local `pihole` user could plant HTML in the version strings or a lease name and have it rendered in the admin's browser. Both are now escaped. Reported by [@setiabudhi21](https://github.com/setiabudhi21).

## What's Changed (Docker Specific)
* ci: run lightweight workflows on ubuntu-slim by @luc122c in https://github.com/pi-hole/docker-pi-hole/pull/2104
* ci: add zizmor workflow and fix its findings by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2106
* build(deps): Bump alpine from 3.24.3 to 3.24.4 in /src by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2107
* build(deps): Bump docker/github-builder/.github/workflows/build.yml from 1.18.1 to 1.19.0 in the github_action-dependencies group across 1 directory by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2108
* ci: enable BuildKit SBOM attestations for Docker images by @sweepies in https://github.com/pi-hole/docker-pi-hole/pull/2109
* build(deps): Bump the github_action-dependencies group across 1 directory with 2 updates by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2110
* build(deps): Bump docker/github-builder/.github/workflows/build.yml from 1.20.0 to 1.21.0 in the github_action-dependencies group across 1 directory by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2111
* build(deps): Bump alpine from 3.24.4 to 3.25.0 in /src by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2112
* Add the default adlist to the gravity database on fresh volumes by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2115
* build(deps): Bump alpine from 3.25.0 to 3.25.1 in /src by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2116

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.11.0...2026.12.0

## Component Releases

Release notes for the components included in this image:

- [Pi-hole FTL v6.9.1](https://github.com/pi-hole/FTL/releases/tag/v6.9.1)
- [Pi-hole Web v6.6.2](https://github.com/pi-hole/web/releases/tag/v6.6.2)
- [Pi-hole Core v6.7](https://github.com/pi-hole/pi-hole/releases/tag/v6.7)

### 2026.11.0 - 2026-11-11
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.11.0

## What's Changed (Docker Specific)
* Schedule logrotate directly in the container crontab by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2093
* Drop the no-op config read at the start of ftl_config by @010011110 in https://github.com/pi-hole/docker-pi-hole/pull/2094
* ci: remove layer cache from image builds by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2095
* Depend on `setpriv` instead of `sudo` by @darkexplosiveqwx in https://github.com/pi-hole/docker-pi-hole/pull/2097
* Build the scheduled nightly image from `development` by @DL6ER in https://github.com/pi-hole/docker-pi-hole/pull/2099
* Development -> master by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2101

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.10.1...2026.11.0

## Security Fixes

This release includes FTL v6.9 and Core v6.6, which fix 11 security advisories.

- [pi-hole/FTL/security/advisories/GHSA-pj9m-9623-2g75](https://github.com/pi-hole/FTL/security/advisories/GHSA-pj9m-9623-2g75) — validate_filepath regression leads to admin RCE, fixed in both FTL and Core (High) reported by [Pedromdsn](https://github.com/Pedromdsn)
- [pi-hole/pi-hole/security/advisories/GHSA-wp3p-45h3-2v82](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-wp3p-45h3-2v82) — Incomplete fix for symlink-following in /etc/pihole: root still clobbers/chowns attacker-chosen files via the installer (High) found by [cerodah](https://github.com/cerodah), reported by [pmagayon](https://github.com/pmagayon)
- [pi-hole/pi-hole/security/advisories/GHSA-5w4v-f65m-323f](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-5w4v-f65m-323f) — Root follows symlinks and config-supplied paths in /etc/pihole during the macvendor.db download, pihole checkout and pihole uninstall (High) reported by [pmagayon](https://github.com/pmagayon)
- [pi-hole/pi-hole/security/advisories/GHSA-jvg9-fm8x-2jqq](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-jvg9-fm8x-2jqq) — piholeDebug.sh follows symlinks in pihole-owned directories (High) found by [wyx98765](https://github.com/wyx98765), reported by [pmagayon](https://github.com/pmagayon)
- [pi-hole/pi-hole/security/advisories/GHSA-qfq3-88xg-765w](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-qfq3-88xg-765w) — pihole -d debug log and tricorder upload include the web password hash, app password hash and TOTP secret (Moderate) reported by [pmagayon](https://github.com/pmagayon)
- [pi-hole/FTL/security/advisories/GHSA-x6xh-vxcm-g8rm](https://github.com/pi-hole/FTL/security/advisories/GHSA-x6xh-vxcm-g8rm) — Limited sessions (app-password without app_sudo, and CLI) can enumerate all sessions and terminate any session (Low) reported by [gudangkantong](https://github.com/gudangkantong)
- [pi-hole/FTL/security/advisories/GHSA-87wp-wm3p-8cxm](https://github.com/pi-hole/FTL/security/advisories/GHSA-87wp-wm3p-8cxm) — webserver.acl IPv4 entries never match IPv4 clients on a dual-stack webserver.port listener (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-cg4p-5r3r-m54p](https://github.com/pi-hole/FTL/security/advisories/GHSA-cg4p-5r3r-m54p) — a password change through pihole-FTL --config is silently undone by a concurrent API config write (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-fj2f-pgf2-j888](https://github.com/pi-hole/FTL/security/advisories/GHSA-fj2f-pgf2-j888) — queries recorded at misc.privacylevel 3 can reach the long-term database when the level is lowered (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-9mh9-95wj-4w4q](https://github.com/pi-hole/FTL/security/advisories/GHSA-9mh9-95wj-4w4q) — authenticated crash: the dnsmasq cache is walked from a web worker while a hosts reload frees the old hash table (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-9hh4-j8jf-6c96](https://github.com/pi-hole/FTL/security/advisories/GHSA-9hh4-j8jf-6c96) — Teleporter v5 import frees a live config array in place while API readers copy it (use-after-free) (Low) reported by [010011110](https://github.com/010011110)

## Component Releases

Release notes for the components included in this image:

- [Pi-hole FTL v6.9](https://github.com/pi-hole/FTL/releases/tag/v6.9)
- [Pi-hole Web v6.6.1](https://github.com/pi-hole/web/releases/tag/v6.6.1)
- [Pi-hole Core v6.6](https://github.com/pi-hole/pi-hole/releases/tag/v6.6)

### 2026.10.1 - 2026-10-31
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.10.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

Tag to update to the latest Alpine image with fixes for high profile CVEs (shouldn't affect Pi-hole, but always pays to be safe)

## What's Changed
* Update Alpine base image to version 3.24.3 by @rdwebdesign in https://github.com/pi-hole/docker-pi-hole/pull/2086
* ci: skip layer cache for scheduled nightly builds by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2091
* Development -> master by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2092


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.10.0...2026.10.1

### 2026.10.0 - 2026-10-17
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.10.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Trust Core and Web repositories for the pihole user (GHSA-xch2-4qxw-g5vj) by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2079
* fix: fail closed on FTL and GitHub release downloads by @lbellows in https://github.com/pi-hole/docker-pi-hole/pull/2069
* Do not xtrace the Docker secret web password by @lbellows in https://github.com/pi-hole/docker-pi-hole/pull/2077
* build(deps): Bump alpine from 3.24.1 to 3.24.2 in /src by @dependabot in https://github.com/pi-hole/docker-pi-hole/pull/2078

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.09.0...2026.10.0

## Security Fixes

This release includes fixes for 17 security advisories across FTL, Web and Core.

- [pi-hole/FTL/security/advisories/GHSA-2h7g-g549-hf74](https://github.com/pi-hole/FTL/security/advisories/GHSA-2h7g-g549-hf74) — Authenticated File Read and Fix Bypass (High) reported by [abdoghazy2015](https://github.com/abdoghazy2015), [Jgarcg40](https://github.com/Jgarcg40)
- [pi-hole/pi-hole/security/advisories/GHSA-cf36-4hhc-8398](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-cf36-4hhc-8398) — Local privilege escalation from `pihole` user to root via CVE-2026-41489  fix bypass (High) reported by [abdoghazy2015](https://github.com/abdoghazy2015)
- [pi-hole/pi-hole/security/advisories/GHSA-j8vh-6fp9-cjcx](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-j8vh-6fp9-cjcx) — Local privilege escalation through pihole-FTL ambient CAP_CHOWN capability (High) reported by [keithlinneman](https://github.com/keithlinneman)
- [pi-hole/pi-hole/security/advisories/GHSA-mff6-cjc4-5wq9](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-mff6-cjc4-5wq9) — Pi-hole: gravity.sh chowns arbitrary directory to pihole via files.gravity config path (root LPE) (High) reported by [KimiSecurityTeam](https://github.com/KimiSecurityTeam), [keithlinneman](https://github.com/keithlinneman), [Pedromdsn](https://github.com/Pedromdsn)
- [pi-hole/pi-hole/security/advisories/GHSA-xch2-4qxw-g5vj](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-xch2-4qxw-g5vj) — arbitrary root file clobber / chmod / disclosure via updatecheck.sh cron following /etc/pihole/versions symlink (High) reported by [keithlinneman](https://github.com/keithlinneman), [KimiSecurityTeam](https://github.com/KimiSecurityTeam)
- [pi-hole/FTL/security/advisories/GHSA-667h-gpmh-7gxc](https://github.com/pi-hole/FTL/security/advisories/GHSA-667h-gpmh-7gxc) — Authenticated Arbitrary File Read via `file://` Blocklists in Pi-hole (FTL / Web v6) (Moderate) reported by [Rakan78](https://github.com/Rakan78)
- [pi-hole/FTL/security/advisories/GHSA-8fc6-q9x4-892v](https://github.com/pi-hole/FTL/security/advisories/GHSA-8fc6-q9x4-892v) — Unauthenticated CHAOS/TXT DNS queries overflow pihole-FTL's shared stat buffer (DNS denial of service) (Moderate) reported by [dagadjno](https://github.com/dagadjno)
- [pi-hole/FTL/security/advisories/GHSA-v53r-4564-3449](https://github.com/pi-hole/FTL/security/advisories/GHSA-v53r-4564-3449) — App-password and CLI sessions can read all admin auth secrets (Moderate) reported by [Pedromdsn](https://github.com/Pedromdsn)
- [pi-hole/FTL/security/advisories/GHSA-xj4x-gf2g-r6m7](https://github.com/pi-hole/FTL/security/advisories/GHSA-xj4x-gf2g-r6m7) — an EDNS option from one query can be applied to another client's query (Moderate) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-322h-f873-hp54](https://github.com/pi-hole/FTL/security/advisories/GHSA-322h-f873-hp54) — Any website can read and change a Pi-hole v6 without a password through a LAN user's browser (CORS "*" + CSRF + DNS rebinding) (Low) reported by [ChrisLundquist](https://github.com/ChrisLundquist)
- [pi-hole/FTL/security/advisories/GHSA-9828-2f2q-2c8v](https://github.com/pi-hole/FTL/security/advisories/GHSA-9828-2f2q-2c8v) — authenticated use-after-free in the domain search API during a list reload crashes the resolver (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-mqr7-j2p5-5495](https://github.com/pi-hole/FTL/security/advisories/GHSA-mqr7-j2p5-5495) — authenticated double free in the domain-list regex validation API crashes the resolver (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/FTL/security/advisories/GHSA-v8mj-cqgw-63rj](https://github.com/pi-hole/FTL/security/advisories/GHSA-v8mj-cqgw-63rj) — Use-after-free of DHCP leases: DELETE /api/dhcp/leases frees a lease on a worker thread while dnsmasq's main thread prunes the same list (Low) reported by [010011110](https://github.com/010011110)
- [pi-hole/pi-hole/security/advisories/GHSA-g63w-24cr-p3w6](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-g63w-24cr-p3w6) — file:// adlist read check and curl can resolve different files (Low)
- [pi-hole/web/security/advisories/GHSA-3vhj-5284-xrmm](https://github.com/pi-hole/web/security/advisories/GHSA-3vhj-5284-xrmm) — Stored XSS / HTML injection in DNS's Conditional Forwarding (Low) reported by [KHr00t](https://github.com/KHr00t)
- [pi-hole/web/security/advisories/GHSA-qfpp-28mj-pj6p](https://github.com/pi-hole/web/security/advisories/GHSA-qfpp-28mj-pj6p) — Stored XSS / HTML injection in Local DNS Records (Low) reported by [KHr00t](https://github.com/KHr00t)
- [pi-hole/web/security/advisories/GHSA-rmr4-hqc8-825f](https://github.com/pi-hole/web/security/advisories/GHSA-rmr4-hqc8-825f) — Stored XSS in All Settings (Low) reported by [KHr00t](https://github.com/KHr00t)

## Component Releases

Release notes for the components included in this image:

- [Pi-hole FTL v6.8](https://github.com/pi-hole/FTL/releases/tag/v6.8)
- [Pi-hole Web v6.6.1](https://github.com/pi-hole/web/releases/tag/v6.6.1)
- [Pi-hole Core v6.5](https://github.com/pi-hole/pi-hole/releases/tag/v6.5)

### 2026.09.0 - 2026-09-19
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.09.0

<!-- Release notes generated using configuration in .github/release.yml at master -->
## Whats Changed? (Docker)

Nothing Docker specific, tagging to include FTL v6.7.1


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.07.1...2026.09.0

## Whats Changed? (FTL v6.7.1)

## Security Fixes

- [pi-hole/FTL/security/advisories/GHSA-2794-hrj8-5jg9](https://github.com/pi-hole/FTL/security/advisories/GHSA-2794-hrj8-5jg9) - Remote code execution and arbitrary file read via `webserver.advancedOpts` (High) reported by [keithlinneman](https://github.com/keithlinneman)
- [pi-hole/FTL/security/advisories/GHSA-ww5x-xx4x-qvjr](https://github.com/pi-hole/FTL/security/advisories/GHSA-ww5x-xx4x-qvjr) - Remote code execution via exec-capable options in `misc.dnsmasq_lines` (High) reported by [keithlinneman](https://github.com/keithlinneman)
- [pi-hole/FTL/security/advisories/GHSA-gx63-h4w6-f46g](https://github.com/pi-hole/FTL/security/advisories/GHSA-gx63-h4w6-f46g) - Configuration validators can be bypassed via Teleporter import, combined changes and document-root relocation (High)
- [pi-hole/FTL/security/advisories/GHSA-7997-2868-rjfg](https://github.com/pi-hole/FTL/security/advisories/GHSA-7997-2868-rjfg) - Stack buffer overflow in the blocked-answer path (Moderate) reported by [010011110](https://github.com/010011110)

## Behavior changes

- `misc.dnsmasq_lines` and `webserver.advancedOpts` can no longer be changed through the API or the web interface. They can still be set in `pihole.toml`, through environment variables and with `pihole-FTL --config`.
- Wrong-method API requests now return 405 with an `Allow` header, and `OPTIONS` names only the methods of the endpoint that fits the URI best.
- The `CAP_NET_RAW` startup warning is gone, dnsmasq reports it when it actually needs the capability.
- `database.maxDBdays` is an unsigned value now. A negative value kept the queries forever and is migrated to `4294967295`, which continues to do so.

## Fixes of note

- `pi.hole` and the local host name were answered with NODATA until restart once the interface cache went stale (#3050)
- An infinite loop in the dnsmasq config test when `debug.config` is enabled
- Webserver workers spinning at 100% CPU in the mbedTLS debug callback (#3106)
- Async-signal-safety in the real-time signal handler and the TCP worker terminator
- Query indices that went stale while the shared memory lock was released, and a domain lookup that gave up at once when a list change was being committed
- Database connection leaks and counter skew, gravity regex and search-term handling, config write races, API error paths and response correctness
- Memory-safety hardening in the netlink parsers, `get_api_string()`, `base64_decode_update()` and arp-scan

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.7...v6.7.1

### 2026.07.2 - 2026-07-07
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.07.2

<!-- Release notes generated using configuration in .github/release.yml at master -->

Missing commit from previous release which is the docker-equivalent of the fix for [pi-hole/pi-hole/security/advisories/GHSA-h8w9-qx2v-wrww](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-h8w9-qx2v-wrww)

- Move logrotate file to /etc/logrotate.d/pihole https://github.com/pi-hole/docker-pi-hole/commit/14b661a7471d755ed63b48bd2cb9a36149ba7213 by @yubiuser 



**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.07.1...2026.07.2

### 2026.07.1 - 2026-07-06
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.07.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Restore --no-cache flag for apk by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/2056


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.07.0...2026.07.1

### 2026.07.0 - 2026-07-06
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.07.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Add ShellCheck CI and fix reported issues by @lightswitch05 in https://github.com/pi-hole/docker-pi-hole/pull/2039
* Make crond and cron job output visible in "docker log" by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/2035
* feat: optimize Docker build caching by @lightswitch05 in https://github.com/pi-hole/docker-pi-hole/pull/2038
* remove buildkit cache mount from apk add layer by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2049


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.04.1...2026.07.0

## Security Fixes

- [pi-hole/pi-hole/security/advisories/GHSA-h8w9-qx2v-wrww](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-h8w9-qx2v-wrww) — Local privilege escalation from pihole user to root via /etc/pihole/logrotate (High) reported by [supperhellokitty20](https://github.com/supperhellokitty20)
- [pi-hole/FTL/security/advisories/GHSA-q6fm-xwxf-37r5](https://github.com/pi-hole/FTL/security/advisories/GHSA-q6fm-xwxf-37r5) — WebUI (& API) DoS via lack of rate limiting (High) reported by [rrobgill](https://github.com/rrobgill)
- [pi-hole/FTL/security/advisories/GHSA-w8cr-2cwg-92cg](https://github.com/pi-hole/FTL/security/advisories/GHSA-w8cr-2cwg-92cg) — Session expiration bypass (High) reported by [T0X1Cx](https://github.com/T0X1Cx)
- [pi-hole/FTL/security/advisories/GHSA-8j7w-m3cr-6q6x](https://github.com/pi-hole/FTL/security/advisories/GHSA-8j7w-m3cr-6q6x) — Remote Code Execution via CivetWeb configuration injection (High) reported by [SakusenSec](https://github.com/SakusenSec)
- [pi-hole/FTL/security/advisories/GHSA-g7v8-8q8f-hprp](https://github.com/pi-hole/FTL/security/advisories/GHSA-g7v8-8q8f-hprp) — Log injection in the access-log writer chaining to RCE via Lua-server-page evaluation (Moderate)
- [pi-hole/FTL/security/advisories/GHSA-r5vh-5q82-jg7q](https://github.com/pi-hole/FTL/security/advisories/GHSA-r5vh-5q82-jg7q) — CRLF injection / HTTP header injection via group name (Low) reported by [T0X1Cx](https://github.com/T0X1Cx)


<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (FTL v6.7)
* Performance optimizations and bug fixes by @DL6ER in https://github.com/pi-hole/FTL/pull/2816
* fix: check NULL returns from strdup/calloc in rotate_files() by @jluzzi123 in https://github.com/pi-hole/FTL/pull/2875
* Make error messages more human friendly by @yubiuser in https://github.com/pi-hole/FTL/pull/2878
* Harden API/database races in civetweb and DB threads by @DL6ER in https://github.com/pi-hole/FTL/pull/2881
* Update embedded SQLite3 to v3.53.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2891
* Fix build on Fedora 44 by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2893
* macvendor: resolve sub-allocated blocks (MA-M/MA-S) via longest-prefix match by @RamSet in https://github.com/pi-hole/FTL/pull/2907
* Update embedded dnsmasq to v2.93 by @DL6ER in https://github.com/pi-hole/FTL/pull/2890
* fix OOB write in FTL_parse_pseudoheaders when optlen is 0 by @rdevshp in https://github.com/pi-hole/FTL/pull/2910
* Update a single text description "PRIVATE KEY" by @DoctorD90 in https://github.com/pi-hole/FTL/pull/2884
* add optional dnsmasq features to cmake by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2874
* Fix building on alpine 3.24 by @yubiuser in https://github.com/pi-hole/FTL/pull/2911
* Bats by @yubiuser in https://github.com/pi-hole/FTL/pull/2872
* Improve crash backtraces for non-reproducible faults by @DL6ER in https://github.com/pi-hole/FTL/pull/2880
* Fix gzip.c inflate_buffer CRC signed left shift undefined behavior by @rdevshp in https://github.com/pi-hole/FTL/pull/2916
* Fix for iCloud Private Relay zones by @DL6ER in https://github.com/pi-hole/FTL/pull/2919
* fix tar parsing by @rdevshp in https://github.com/pi-hole/FTL/pull/2914
* Allow using local `manuf`s to generate macvendor.db by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2918
* Use custom message for UNIQUE constraint error message by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2879
* Re-resolve client groups event-driven, drop periodic recheck by @DL6ER in https://github.com/pi-hole/FTL/pull/2922
* Guard against invalid gzip data in gzip.c inflate_buffer by @rdevshp in https://github.com/pi-hole/FTL/pull/2915
* Fix BATS test of no ERRORS in FTL.log to allow capturing the output by @yubiuser in https://github.com/pi-hole/FTL/pull/2927
* fix(cli): warn when --config cannot read pihole.toml (#2849) by @DL6ER in https://github.com/pi-hole/FTL/pull/2930
* fix(api-docs): correct three OpenAPI spec issues (#2867) by @DL6ER in https://github.com/pi-hole/FTL/pull/2929
* fix: avoid segfault in dnsmasq-test on unreadable config file by @DL6ER in https://github.com/pi-hole/FTL/pull/2928
* Fix prefix-match bug and improve fallthrough logging in redirect_root_handler by @slmingol in https://github.com/pi-hole/FTL/pull/2933
* Swap misaligned comments for domain-needed and expand-hosts. by @0xpsyduck in https://github.com/pi-hole/FTL/pull/2932
* Code review July 2026 by @DL6ER in https://github.com/pi-hole/FTL/pull/2935
* Pi-hole FTL v6.7 by @PromoFaux in https://github.com/pi-hole/FTL/pull/2936

## New Contributors
* @jluzzi123 made their first contribution in https://github.com/pi-hole/FTL/pull/2875
* @RamSet made their first contribution in https://github.com/pi-hole/FTL/pull/2907
* @rdevshp made their first contribution in https://github.com/pi-hole/FTL/pull/2910
* @DoctorD90 made their first contribution in https://github.com/pi-hole/FTL/pull/2884
* @slmingol made their first contribution in https://github.com/pi-hole/FTL/pull/2933
* @0xpsyduck made their first contribution in https://github.com/pi-hole/FTL/pull/2932

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6.2...v6.7

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Core v6.4.3)
* Also hardcode the PID file location in utils.sh to prevent `readonly  variable` warning by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6613
* Use `awk` to compare curl versions by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6621
* Explicitly add `gawk` to APK dependencies by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6622
* Prevent double error message output in gravity run with invalid file by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6607
* Replace pytest/tox with direct in-container BATS by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6598
* Add Fedora 44 and Ubuntu 26.04 LTS to tests by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6623
* Add gravity tests by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6639
* Set BATS pretty output flag depending on the terminal and improve failure output by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6644
* fix: check return codes in gravity_build_tree and database_recovery() by @jluzzi123 in https://github.com/pi-hole/pi-hole/pull/6630
* Include alpine 3.24 in tests by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6654
* installer: fix custom DNS entry when only one upstream server is provided by @Gilmoursa in https://github.com/pi-hole/pi-hole/pull/6638
* Fix BATS gravity test on curl version >=8.21 by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6661
* avoid copytruncate in logrotate by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6642


## New Contributors
* @jluzzi123 made their first contribution in https://github.com/pi-hole/pi-hole/pull/6630
* @Gilmoursa made their first contribution in https://github.com/pi-hole/pi-hole/pull/6638

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.4.2...v6.4.3

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Web v6.6)
* Improve DHCP static leases interface (alternative) by @rdwebdesign in https://github.com/pi-hole/web/pull/3766
* Lists page - Improve hints and help text by @rdwebdesign in https://github.com/pi-hole/web/pull/3798
* Update daterangepicker ranges everytime the picker is shown by @yubiuser in https://github.com/pi-hole/web/pull/3793
* Better user interface to edit reverse DNS servers (dns.revServers) by @rdwebdesign in https://github.com/pi-hole/web/pull/3769


**Full Changelog**: https://github.com/pi-hole/web/compare/v6.5.1...v6.6

### 2026.06.0 - 2026-06-14
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.06.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* docs: update capability documentation links by @SirRGB in https://github.com/pi-hole/docker-pi-hole/pull/2025

## New Contributors
* @SirRGB made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2025

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.04.0...2026.06.0

---

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Web 6.5.1)
* Fix backed-up typo by @yubiuser in https://github.com/pi-hole/web/pull/3759
* fix: replace ES2024 regex v flag with u for WebKit compatibility by @Gilmoursa in https://github.com/pi-hole/web/pull/3778
* bug: multiline comments on doughnut chart by @vinaykulk621 in https://github.com/pi-hole/web/pull/3781

## New Contributors
* @Gilmoursa made their first contribution in https://github.com/pi-hole/web/pull/3778
* @vinaykulk621 made their first contribution in https://github.com/pi-hole/web/pull/3781

**Full Changelog**: https://github.com/pi-hole/web/compare/v6.5...v6.5.1

### 2026.05.0 - 2026-05-11
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.05.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

This tag includes the FTL v6.6.2 release which imports six upstream `dnsmasq` security fixes, covering all publicly disclosed CVEs against the dnsmasq 2.92/2.93 line. Patches are taken verbatim from https://thekelleys.org.uk/dnsmasq/CVE/

Details here: https://github.com/pi-hole/FTL/releases/tag/v6.6.2

## Upgrade impact

All six fixes are minimal, self-contained changes to the embedded dnsmasq sources. No FTL-side configuration or API changes; users should see no observable behavior change beyond the closed vulnerabilities.

Fix dnsmasq CVE publications by @DL6ER in https://github.com/pi-hole/FTL/pull/2888

This furthermore indirectly fixes #2871 due to https://github.com/pi-hole/docker-base-images/pull/158


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6.1...v6.6.2

---

## What's Changed (Docker Specific)
* docs: update capability documentation links by @SirRGB in https://github.com/pi-hole/docker-pi-hole/pull/2025

## New Contributors
* @SirRGB made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2025

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.04.0...2026.05.0

### 2026.04.1 - 2026-04-24
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.04.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* docs: update capability documentation links by @SirRGB in https://github.com/pi-hole/docker-pi-hole/pull/2025

## New Contributors
* @SirRGB made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2025

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.04.0...2026.04.1

## New component versions included in this tag:

## What's Changed (FTL v6.6.1)
* Add new `GET /api/config/_properties` endpoint by @DL6ER in https://github.com/pi-hole/FTL/pull/2356
* Fix thread-safety issues causing SIGSEGV under concurrent API load by @DL6ER in https://github.com/pi-hole/FTL/pull/2835
* fix: fix rare race condition for SHM strings in API handlers by @DL6ER in https://github.com/pi-hole/FTL/pull/2833
* Accept punycode domains that libidn2 rejects under IDNA2008 by @DL6ER in https://github.com/pi-hole/FTL/pull/2838
* Improve shutdown diagnostics to identify SIGTERM source by @DL6ER in https://github.com/pi-hole/FTL/pull/2839
* Resolve empty backtraces when addr2line is not installed by @DL6ER in https://github.com/pi-hole/FTL/pull/2831
* Improve thread-safety for concurrent API requests by @DL6ER in https://github.com/pi-hole/FTL/pull/2847
* Don't skip device lookup when resolver.macNames is disabled by @DL6ER in https://github.com/pi-hole/FTL/pull/2846
* Fix linker error when compiling w/o optimization by @aeolio in https://github.com/pi-hole/FTL/pull/2850
* Clarify `dns.blockESNI` wording by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2784
* Preserve log file path config when fopen fails by @DL6ER in https://github.com/pi-hole/FTL/pull/2834

## Security advisories
* https://github.com/pi-hole/pi-hole/security/advisories/GHSA-6w8x-p785-6pm4
  *  Fixed with : https://github.com/pi-hole/FTL/commit/88c569aa026d905d0066135bb71f36a13acf4bf4 and https://github.com/pi-hole/pi-hole/commit/7ccb8ddfb085479fa96e801886eb1cdbeaf3a720 
* https://github.com/pi-hole/FTL/security/advisories/GHSA-9cqv-839p-gpq2
  *  Fixed with : https://github.com/pi-hole/FTL/commit/0c46e4ec7fe57f762fce261625f2cf5d43806e6d

## New Contributors
* @darkexplosiveqwx made their first contribution in https://github.com/pi-hole/FTL/pull/2784

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6...v6.6.1

## What's Changed (Core v6.4.2)
* Wipe version file before creating a new one by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6538
* Fix ownership permissions for containing directories in fix_owner_per… by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6589
* Remove reference to /usr/local/bin/COL_TABLE by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6594
* Skip apt cache update when pihole-meta is current by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6581
* Set versions in /etc/pihole/versions to null if script fails by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6550
* Remove redundant touching of logfiles from systemd Service by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6601
* Loosen requirements for local file access for gravity by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6430
* Fix permission for *.etag files after gravity run by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6353
* add logrotate to DEB and RPM dependencies by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6524
* Improve gravity error message including curl exit code and errormsg by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6605

## Security advisories
* https://github.com/pi-hole/pi-hole/security/advisories/GHSA-6w8x-p785-6pm4
  *  Fixed with : https://github.com/pi-hole/pi-hole/commit/7ccb8ddfb085479fa96e801886eb1cdbeaf3a720 and https://github.com/pi-hole/FTL/commit/88c569aa026d905d0066135bb71f36a13acf4bf4


**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.4.1...v6.4.2

### 2026.04.0 - 2026-04-03
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.04.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific - all related to CI/build)
* Group dependabot PRs to reduce PR spam by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/2004
* ci: switch image publishing to docker/github-builder by @crazy-max in https://github.com/pi-hole/docker-pi-hole/pull/2008
* Readme Rework by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1958
* Replace Python test suite with BATS and consolidate workflows by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/2009
* Add timeout to curl command in branch validation by @RynoCODE in https://github.com/pi-hole/docker-pi-hole/pull/2011
* Use bats-assert library functions in BATS test suite by @Copilot in https://github.com/pi-hole/docker-pi-hole/pull/2018
* ci: run build job on pull request event by @crazy-max in https://github.com/pi-hole/docker-pi-hole/pull/2021
* Update github-builder to v1.5.0 and enable fail-fast by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/2022

## New Contributors
* @crazy-max made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2008
* @RynoCODE made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2011
* @Copilot made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/2018

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2026.02.0...2026.04.0

## Component Release Notes

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (FTL v6.6)
* Fix possible resolver issue on armv5tel by @DL6ER in https://github.com/pi-hole/FTL/pull/2781
* Introduce CMake options for optional dependencies by @aeolio in https://github.com/pi-hole/FTL/pull/2795
* Fix build without mbedtls [v2] by @aeolio in https://github.com/pi-hole/FTL/pull/2796
* Fix overTime data when database.DBimport = false by @DL6ER in https://github.com/pi-hole/FTL/pull/2788
* Fix cross-compilation issues w/ custom toolchain by @aeolio in https://github.com/pi-hole/FTL/pull/2797
* Add new option for controling name resolution via MAC address by @DL6ER in https://github.com/pi-hole/FTL/pull/2790
* Fix obtaining client groups by name by @DL6ER in https://github.com/pi-hole/FTL/pull/2791
* Ensure API sessions are restored before starting the HTTP server by @DL6ER in https://github.com/pi-hole/FTL/pull/2803
* Add form-action 'self' to Content-Security-Policy by @yubiuser in https://github.com/pi-hole/FTL/pull/2804
* Add query_frequency to /padd endpoint by @yubiuser in https://github.com/pi-hole/FTL/pull/2806
* Guard query-count counters against unsigned underflow by @DL6ER in https://github.com/pi-hole/FTL/pull/2815
* Add universal crash backtrace via _Unwind_Backtrace by @DL6ER in https://github.com/pi-hole/FTL/pull/2811
* config: show totp_secret presence in CLI output by @DL6ER in https://github.com/pi-hole/FTL/pull/2813
* Fix client count inflation for rate-limited queries by @DL6ER in https://github.com/pi-hole/FTL/pull/2814
* Fix stack buffer overflow in get_process_name() by @DL6ER in https://github.com/pi-hole/FTL/pull/2821
* Do not restart FTL while `pihole -g` is still ongoing by @DL6ER in https://github.com/pi-hole/FTL/pull/2419

## Security Advisories
* [GHSA-r7g8-3fj7-m5qq - Authorization bypass: CLI API sessions can import Teleporter archives and modify configuration](https://github.com/pi-hole/FTL/security/advisories/GHSA-r7g8-3fj7-m5qq) reported by @mzalzahrani
* Remote Code Execution (RCE) via Newline Injection in Multiple Configuration Parameters reported by @T0X1Cx
	* [pi-hole/FTL/security/advisories/GHSA-vfmq-jrx3-wv3c](https://github.com/pi-hole/FTL/security/advisories/GHSA-vfmq-jrx3-wv3c)
	* [pi-hole/FTL/security/advisories/GHSA-wxhv-w77q-6qwp](https://github.com/pi-hole/FTL/security/advisories/GHSA-wxhv-w77q-6qwp)
	* [pi-hole/FTL/security/advisories/GHSA-28g5-gg88-wh5m](https://github.com/pi-hole/FTL/security/advisories/GHSA-28g5-gg88-wh5m)
	* [pi-hole/FTL/security/advisories/GHSA-fqv2-qhfh-ghcj](https://github.com/pi-hole/FTL/security/advisories/GHSA-fqv2-qhfh-ghcj)
	* [pi-hole/FTL/security/advisories/GHSA-23w8-7333-p9fj](https://github.com/pi-hole/FTL/security/advisories/GHSA-23w8-7333-p9fj)

## New Contributors
* @aeolio made their first contribution in https://github.com/pi-hole/FTL/pull/2795

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.5...v6.6

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Web v6.5)
* Amend teleporter help text that the long-term data is not included by @yubiuser in https://github.com/pi-hole/web/pull/3721
* Do not use 3 columns when boxed layout is used by @rdwebdesign in https://github.com/pi-hole/web/pull/3722
* Use <kbd>ENTER</kbd> instead of <kbd>&#x23CE;</kbd> by @yubiuser in https://github.com/pi-hole/web/pull/3727
* Don't link to github releases if docker tag is nightly by @yubiuser in https://github.com/pi-hole/web/pull/3718
* Do not try to compare component version when remote version info is not available by @yubiuser in https://github.com/pi-hole/web/pull/3729
* Show loading overlay when adding/removing CNAME records as it requires a FTL restart by @yubiuser in https://github.com/pi-hole/web/pull/3742
* fix: check on responseJSON when wrong password by @guybrush2105 in https://github.com/pi-hole/web/pull/3693
* Remove the loggingButton from Settings > System > Actions by @yubiuser in https://github.com/pi-hole/web/pull/3747

## Security Advisories

* Multiple Stored HTML Injections and XSS in different web interface pages reported by @andrejtomci

	* [GHSA-jx8x-mj2r-62vq - Stored HTML Injection in queries.js](https://github.com/pi-hole/web/security/advisories/GHSA-jx8x-mj2r-62vq)
	
	* [GHSA-9rfm-c5g6-538p - Stored HTML attribute injection](https://github.com/pi-hole/web/security/advisories/GHSA-9rfm-c5g6-538p)
	
	* [GHSA-px6w-85wp-ww9v - Stored XSS / HTML injection in the Network page/Dashboard](https://github.com/pi-hole/web/security/advisories/GHSA-px6w-85wp-ww9v)
	
	* [GHSA-7xqw-r9pr-qv59 - Reflected XSS / HTML injection in taillog.js](https://github.com/pi-hole/web/security/advisories/GHSA-7xqw-r9pr-qv59) (Also reported by @n1rwhex and @mzalzahrani)

## New Contributors
* @guybrush2105 made their first contribution in https://github.com/pi-hole/web/pull/3693

**Full Changelog**: https://github.com/pi-hole/web/compare/v6.4.1...v6.5

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Core v6.4.1)
* Remove additional ':' from debug log system time output by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6551
* Remove `readonly` from piholeNetworkFlush.sh to avoid error message by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6554
* Add antigravity index by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6573
* Fix return status capture of FTL check_download exists by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6572
* Remove misleading TODO comment for SetWebPassword by @10adnan75 in https://github.com/pi-hole/pi-hole/pull/6531

## Security Advisories

* [GHSA-c935-8g63-qp74 – Local Privilege Escalation](https://github.com/pi-hole/pi-hole/security/advisories/GHSA-c935-8g63-qp74) reported by @smittix

## New Contributors
* @10adnan75 made their first contribution in https://github.com/pi-hole/pi-hole/pull/6531
* @Copilot made their first contribution in https://github.com/pi-hole/pi-hole/pull/6580

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.4...v6.4.1

### 2026.02.0 - 2026-02-17
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2026.02.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Pin base image by sha to catch silent rebuilds by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1965
* Set fixed buildx version to mitigate issues with buildx version 0.31.1 by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1987


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.11.1...2026.02.0

---

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (FTL v6.5)
* Tweak undocumented wait-for option subtly by @DL6ER in https://github.com/pi-hole/FTL/pull/2707
* update gravity - improve domain validation processing speed by @rrobgill in https://github.com/pi-hole/FTL/pull/2710
* Update embedded SQLite3 to 3.51.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2731
* Update embedded dnsmasq to 2.92rc1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2730
* Fix documentation - Do not use equal sign with `pihole-FTL --config` command by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2736
* Add dns.cache.rrtype by @Manakuremati in https://github.com/pi-hole/FTL/pull/2740
* Enhancements to the documentation markdown generator by @PromoFaux in https://github.com/pi-hole/FTL/pull/2741
* Network Overview - obtain MAC and hostname from dhcp.leases by @rrobgill in https://github.com/pi-hole/FTL/pull/2727
* fix: make `get_domains` parameters optional by @tien in https://github.com/pi-hole/FTL/pull/2278
* Escape unprintable characters in invalid host names by @DL6ER in https://github.com/pi-hole/FTL/pull/2601
* Implement better allOf handling in API verifier by @DL6ER in https://github.com/pi-hole/FTL/pull/2745
* Update build containers to Alpine 3.23 by @DL6ER in https://github.com/pi-hole/FTL/pull/2743
* Add option to hide network connection errors by @DL6ER in https://github.com/pi-hole/FTL/pull/2749
* Harden default Content Security Policy (CSP) by @Erasure5959 in https://github.com/pi-hole/FTL/pull/2754
* Fix computation of NTP server's root delay by @DL6ER in https://github.com/pi-hole/FTL/pull/2760
* Teleporter: Fix for custom gravity.db path by @DL6ER in https://github.com/pi-hole/FTL/pull/2758
* Upgrade embedded Lua to 5.5 by @DL6ER in https://github.com/pi-hole/FTL/pull/2626
* Add missing [forwarded] property in GET /api/history/database by @DL6ER in https://github.com/pi-hole/FTL/pull/2750
* Update SQLite3 to 3.51.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2761
* Low-memory hardware optimizations by @DL6ER in https://github.com/pi-hole/FTL/pull/2757
* Reduce startup delay by @DL6ER in https://github.com/pi-hole/FTL/pull/2725
* home.arpa and internal TLDs may be non-local without revServer by @DL6ER in https://github.com/pi-hole/FTL/pull/2772

## New Contributors
* @Erasure5959 made their first contribution in https://github.com/pi-hole/FTL/pull/2754

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.4.1...v6.5

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Web v6.4.1)
* Set the end date for live query update to end of epoch by @rrobgill in https://github.com/pi-hole/web/pull/3677
* Improve initial loading of Query Log by @DL6ER in https://github.com/pi-hole/web/pull/3715

Also fixes two security advisories:

 - https://github.com/pi-hole/web/security/advisories/GHSA-6xp4-jw73-f4qp: fixed with https://github.com/pi-hole/web/commit/d328f143718022d82dc94c8751121ca41be3b996
 - https://github.com/pi-hole/web/security/advisories/GHSA-8rw8-vjgp-rwj6: fixed with https://github.com/pi-hole/web/commit/1a0c6f4fe6d0116fd2846b2adaae95996b7f194d


**Full Changelog**: https://github.com/pi-hole/web/compare/v6.4...v6.4.1

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Core v6.4)
* Remove wget from alpine dependencies by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6484
* Remove custom FTL FirewallD zone checks from debug log by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6481
* Add Alpine 3.23 to test suite by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6488
* Debug log - Add colors to gravity tables by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6485
* Use configured location for web repo when updating or repairing by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6470
* Add missing `-g` to the message in gravity recovery command by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6513
* Don't install unused /usr/local/share/man/man5 by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6526


**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.3...v6.4

### 2025.11.1 - 2025-11-27
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.11.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Fix build status badge in readme by @nol166 in https://github.com/pi-hole/docker-pi-hole/pull/1938
* Add RISCV back by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1939
* Improve FTL startup detection and log tailing by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1940
* Set DNS listening mode to 'ALL' in docker-compose.yml example by @cornshakes in https://github.com/pi-hole/docker-pi-hole/pull/1946
* Add instructions for excluding Pi-hole from Watchtower updates by @chippy01 in https://github.com/pi-hole/docker-pi-hole/pull/1949

## New Contributors
* @nol166 made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1938
* @cornshakes made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1946
* @chippy01 made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1949

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.11.0...2025.11.1

---

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (FTL v6.4.1)
* Fix API specs and example for dns.upstreams in config.yaml by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2696
* gravity update - silently discard unicode BOM if present by @rrobgill in https://github.com/pi-hole/FTL/pull/2702
* Update embedded SQLite to 3.51.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2704
* Get earliest query timestamp from database by @PromoFaux in https://github.com/pi-hole/FTL/pull/2706
* Increase buffer length for query string by @mwoolweaver in https://github.com/pi-hole/FTL/pull/2709
* Reduce DNS resolver locking during database interaction by @DL6ER in https://github.com/pi-hole/FTL/pull/2700
* Make colour output optional in streaming gravity API call by @PromoFaux in https://github.com/pi-hole/FTL/pull/2718
* api/dhcp/leases Allow for hwaddr > 48 bits by @rrobgill in https://github.com/pi-hole/FTL/pull/2724
* Add rate-limiting for TOTP validation by @DL6ER in https://github.com/pi-hole/FTL/pull/2719
* Implement simple partial matching for regex in /api/search/{domain} by @DL6ER in https://github.com/pi-hole/FTL/pull/2705
* Performance optimizations: string processing, memory management, and compiler flags by @Copilot in https://github.com/pi-hole/FTL/pull/2571
* Fix authentication redirect when webhome is / (fixes #2518) by @averyvigolo in https://github.com/pi-hole/FTL/pull/2610
* Reduce database locking and add timing debug setting by @DL6ER in https://github.com/pi-hole/FTL/pull/2688

## New Contributors
* @mwoolweaver made their first contribution in https://github.com/pi-hole/FTL/pull/2709
* @Copilot made their first contribution in https://github.com/pi-hole/FTL/pull/2571
* @averyvigolo made their first contribution in https://github.com/pi-hole/FTL/pull/2610

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.3...v6.4

<!-- Release notes generated using configuration in .github/release.yml at master -->


<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Web v6.4)
* Start using commented tags for editorconfig-checker by @yubiuser in https://github.com/pi-hole/web/pull/3643
* Remove some unused code (leftover from v5) by @rdwebdesign in https://github.com/pi-hole/web/pull/3636
* Make sure the table is redrawn after the dnssec API call returns by @rdwebdesign in https://github.com/pi-hole/web/pull/3645
* Add hint that partial matching may not return all possible results by @DL6ER in https://github.com/pi-hole/web/pull/3654
* Enable one-time code autofill for TOTP input by @sebastianlivoni in https://github.com/pi-hole/web/pull/3658
* Set "All Time " range for query log datepicker based on Database ranges (moment) by @PromoFaux in https://github.com/pi-hole/web/pull/3657
* Request ANSI colour codes when calling gravity API by @PromoFaux in https://github.com/pi-hole/web/pull/3662
* Pi-hole Web v6.4 by @PromoFaux in https://github.com/pi-hole/web/pull/3670

## New Contributors
* @sebastianlivoni made their first contribution in https://github.com/pi-hole/web/pull/3658

**Full Changelog**: https://github.com/pi-hole/web/compare/v6.3...v6.4


## What's Changed (Core v6.3)
* Add Fedora 43 to test suite by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6453
* Fix libcap capabilities not being granted on OpenRC distros by @Sparronator9999 in https://github.com/pi-hole/pi-hole/pull/6456
* systemd service - don't use deprecated PermissionsStartOnly by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6465
* debug - speed up processing and display of file contents and services by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6469
* Use port from dns.port in piholeDebug.sh by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6475
* Improve gravity tables presentation on the debug log by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6460

## New Contributors
* @Sparronator9999 made their first contribution in https://github.com/pi-hole/pi-hole/pull/6456

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.2.2...v6.3

### 2025.11.0 - 2025-11-05
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.11.0

Re-release, the `riscv64` part of the image is not currently building and preventing the image from being published for other architectures.

I have disabled the `riscv64` build for the time being until I have time to debug what is happening with it. I

If you are running this image on `riscv64`, please get in touch via issues if you are willing to help troubleshoot the process!

Otherwise, nothing specific for Docker, tagging to get an FTL change out:
---

## What's Changed (FTL v6.3.3)
* Fix crash in NTP error handling code by @DL6ER in https://github.com/pi-hole/FTL/pull/2684
* Add validation for ntp.sync.server by @DL6ER in https://github.com/pi-hole/FTL/pull/2667
* Be more explicit about required path and query parameters for list manipulation by @yubiuser in https://github.com/pi-hole/FTL/pull/2689
* Pi-hole FTL v6.3.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2693


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.2...v6.3.3

### 2025.10.3 - 2025-10-28
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.10.3

Pi-hole releases are a lot like London Buses. You don't see one for ages, and then they all come along at once

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Remove remaining hard-coded FTL log paths by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/1929


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.10.2...2025.10.3

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (FTL v6.3.2)
* Fix pihole.format_path() memory handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2675


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.1...v6.3.2

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Core v6.2.2)
* Create version file, if not existing (on first Container start) by @casperklein in https://github.com/pi-hole/pi-hole/pull/6440
* Add log file path variables and ensure log files are created if missing by @Yannick7777 in https://github.com/pi-hole/pi-hole/pull/6441
* Add bind9-dnsutils as dependency for APT based systems by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6444

## New Contributors
* @Yannick7777 made their first contribution in https://github.com/pi-hole/pi-hole/pull/6441

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.2.1...v6.2.2

### 2025.10.2 - 2025-10-27
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.10.2

Nothing Docker-specific

Tagging to include FTL v6.3.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix pihole.format_path(string) modifying string in-place by @DL6ER in https://github.com/pi-hole/FTL/pull/2661
* Do not try to renew certificate that is not used by @DL6ER in https://github.com/pi-hole/FTL/pull/2666
* Replace dots with underscores when creating env var examples by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2669
* Grammar corrections in documentation by @alexxroche in https://github.com/pi-hole/FTL/pull/2670
* Add new config option for hiding some warnings from diagnosis system by @DL6ER in https://github.com/pi-hole/FTL/pull/2657

## New Contributors
* @alexxroche made their first contribution in https://github.com/pi-hole/FTL/pull/2670

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3...v6.3.1

### 2025.10.1 - 2025-10-26
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.10.1

Just a couple of docker tweaks - should fix the issues seen in https://github.com/pi-hole/docker-pi-hole/issues/1918

## What's Changed
* Don't use hard-coded FTL.log path by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1924
* Revert `pihole-FTL wait-for`command [`ffd3cbb` (#1927)](https://github.com/pi-hole/docker-pi-hole/pull/1927/commits/ffd3cbb94463a809eeec7c06454fb452c824f7e6)


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.10.0...2025.10.1

### 2025.10.0 - 2025-10-25
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.10.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Add pihole-FTL bash completion by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1880
* Use FTL's build-in wait-for command for checking the logs by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1898

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.08.0...2025.10.0

# Release notes for other components

# FTL v6.3

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Tests - fix PTR test by @rrobgill in https://github.com/pi-hole/FTL/pull/2516
* Reply to address queries in .localhost domain (RFC6171) by @rrobgill in https://github.com/pi-hole/FTL/pull/2517
* dhcp-discover: Fix string processing by @rrobgill in https://github.com/pi-hole/FTL/pull/2519
* [RFC] Prevent .internal queries from being upstreamed. Draft draft-davies-internal-tld-03 by @Tooa in https://github.com/pi-hole/FTL/pull/2474
* Add dns.localise by @Manakuremati in https://github.com/pi-hole/FTL/pull/2524
* Webserver: Allow webhome to be root by @rrobgill in https://github.com/pi-hole/FTL/pull/2521
* api/network Avoid NULL string comparison logspam by @rrobgill in https://github.com/pi-hole/FTL/pull/2526
* request_info.is_authenticated needs to be initialized explicitly with… by @DL6ER in https://github.com/pi-hole/FTL/pull/2533
* Allow forcing color in CLI output by @DL6ER in https://github.com/pi-hole/FTL/pull/2538
* Simplify CI build by removing the composite action by @yubiuser in https://github.com/pi-hole/FTL/pull/2511
* Rename flushing arp > flushing network by @yubiuser in https://github.com/pi-hole/FTL/pull/2541
* Update embedded SQLite3 engine to 3.50.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2544
* Add `pihole-FTL create-default-config` option and use it to upload `pihole.toml` to `ftl.pi-hole.net` by @yubiuser in https://github.com/pi-hole/FTL/pull/2540
* Allow low-level header manipulation from Lua pages by @DL6ER in https://github.com/pi-hole/FTL/pull/2535
* Fix foreign fork PRs by @DL6ER in https://github.com/pi-hole/FTL/pull/2543
* Update package-lock.json to fix npm vuln by @XhmikosR in https://github.com/pi-hole/FTL/pull/2555
* Update rapidoc to v9.3.8 by @XhmikosR in https://github.com/pi-hole/FTL/pull/2556
* Add missing 'took' fields to API spec response examples by @tsutsu3 in https://github.com/pi-hole/FTL/pull/2466
* Remove domain type from domainNeeded help text by @yubiuser in https://github.com/pi-hole/FTL/pull/2564
* Update embedded dnsmasq to v2.92test16 by @DL6ER in https://github.com/pi-hole/FTL/pull/2570
* Config typo correction by @rrobgill in https://github.com/pi-hole/FTL/pull/2572
* Support IPv6 in the DHCP API by @DL6ER in https://github.com/pi-hole/FTL/pull/2554
* Add sigrtmin option by @jacklul in https://github.com/pi-hole/FTL/pull/2574
* NTP ipv6 crash fix - ntp reply & logging by @rrobgill in https://github.com/pi-hole/FTL/pull/2569
* Add 'never-stale' to stale issue exempt lable list by @yubiuser in https://github.com/pi-hole/FTL/pull/2578
* Upgrade TOML library to tomlc17 by @DL6ER in https://github.com/pi-hole/FTL/pull/2579
* Add warning to the config markdown by @yubiuser in https://github.com/pi-hole/FTL/pull/2580
* Automatically detect DNS interface when empty in pihole.toml by @DL6ER in https://github.com/pi-hole/FTL/pull/2456
* Make type a required parameter for PUT and DELETE /lists by @DL6ER in https://github.com/pi-hole/FTL/pull/2530
* Update embedded SQLite3 to 3.50.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2576
* Remove remaining traces of ARP flush by @yubiuser in https://github.com/pi-hole/FTL/pull/2545
* Improve CNAME behavior of pi.hole by @DL6ER in https://github.com/pi-hole/FTL/pull/2585
* Add colors to the --config output by @DL6ER in https://github.com/pi-hole/FTL/pull/2584
* fix: change type of disk parameter for GET /queries by @ninjack-dev in https://github.com/pi-hole/FTL/pull/2589
* Improve default CSP headers by @DL6ER in https://github.com/pi-hole/FTL/pull/2575
* Improve already running detection by @DL6ER in https://github.com/pi-hole/FTL/pull/2591
* Update embedded SQLite3 to 3.50.4 by @DL6ER in https://github.com/pi-hole/FTL/pull/2592
* Fix debug output association by @DL6ER in https://github.com/pi-hole/FTL/pull/2594
* Fix FTL running behing reverse-proxy with prefix by @DL6ER in https://github.com/pi-hole/FTL/pull/2595
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2587
* Implement netlink ARP cache handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2600
* Add autocomplete feature by @DL6ER in https://github.com/pi-hole/FTL/pull/2593
* Update embedded dnsmasq to v2.92test19 by @DL6ER in https://github.com/pi-hole/FTL/pull/2603
* Fix `dns.interface` comment by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2597
* Fix logic in automatic interface determination (when dns.interface = "") by @DL6ER in https://github.com/pi-hole/FTL/pull/2607
* Fix default value autocomplete suggestions by @DL6ER in https://github.com/pi-hole/FTL/pull/2609
* Update dnsmasq to v2.92test21 by @DL6ER in https://github.com/pi-hole/FTL/pull/2614
* Fix cache-optimizer queries in Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/2619
* Update embedded CivetWeb by @DL6ER in https://github.com/pi-hole/FTL/pull/2621
* Do not set domainname when the kernel replies with "(none)" by @DL6ER in https://github.com/pi-hole/FTL/pull/2620
* Fix `dns.hosts` help text to show multiple hostnames per IP are allowed by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2623
* Improve memory handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2617
* Pin github actions to SHA by @yubiuser in https://github.com/pi-hole/FTL/pull/2615
* Bump the github_action-dependencies group across 1 directory with 6 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2628
* Be more gracefully when validating dns_hosts by @yubiuser in https://github.com/pi-hole/FTL/pull/2624
* Implement automatic TLS/SSL certificate renewals by @DL6ER in https://github.com/pi-hole/FTL/pull/2463
* Fix HOSTS file rotation test  which was hiding in fast runners by @yubiuser in https://github.com/pi-hole/FTL/pull/2630
* Suggest IP addresses instead of names for upstream by @DL6ER in https://github.com/pi-hole/FTL/pull/2444
* Make restarting optional in API config endpoints by @DL6ER in https://github.com/pi-hole/FTL/pull/2632
* Ensure queries with ID 0 are stored to the long-term queries database by @DL6ER in https://github.com/pi-hole/FTL/pull/2633
* Ensure we can log until the very end by @DL6ER in https://github.com/pi-hole/FTL/pull/2634
* Bump github/codeql-action from 3.30.3 to 3.30.5 in the github_action-dependencies group across 1 directory by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2636
* Fix long-term database insertion by @DL6ER in https://github.com/pi-hole/FTL/pull/2583
* Add webserver.advancedOpts by @DL6ER in https://github.com/pi-hole/FTL/pull/2635
* Add new dns.domain.local and rename dns.domain -> dns.domain.name by @DL6ER in https://github.com/pi-hole/FTL/pull/2531
* Bump the github_action-dependencies group across 1 directory with 3 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2641
* Allow escaping special single-character wildcard "_" when doing partial matching by @DL6ER in https://github.com/pi-hole/FTL/pull/2550
* Expose both total and enabled for gravity tables by @DL6ER in https://github.com/pi-hole/FTL/pull/2177
* Improve gravity database resilience by @DL6ER in https://github.com/pi-hole/FTL/pull/2605
* Add custom SQLite busy callback by @DL6ER in https://github.com/pi-hole/FTL/pull/2602
* Add %MEM and %CPU of FTL to GET info/system by @DL6ER in https://github.com/pi-hole/FTL/pull/2645
* Try to load system load averages from /proc/loadavg first by @tpjanssen in https://github.com/pi-hole/FTL/pull/2644
* Fix database busy handler initialization by @DL6ER in https://github.com/pi-hole/FTL/pull/2646
* Fix POST /lists example by @DL6ER in https://github.com/pi-hole/FTL/pull/2649
* Improve CPU utilization reporting by @DL6ER in https://github.com/pi-hole/FTL/pull/2647

## New Contributors
* @Tooa made their first contribution in https://github.com/pi-hole/FTL/pull/2474
* @Manakuremati made their first contribution in https://github.com/pi-hole/FTL/pull/2524
* @ninjack-dev made their first contribution in https://github.com/pi-hole/FTL/pull/2589
* @tpjanssen made their first contribution in https://github.com/pi-hole/FTL/pull/2644

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.2.3...v6.3


# Core v6.2

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Remove `readonly` from list.sh to avoid errors by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6349
* Remove netcat from the list of dependencies by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6343
* Re-order authentication errors in verbose mode by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6338
* Speed up pihole --query by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6334
* Use RTMIN value provided by FTL when possible by @jacklul in https://github.com/pi-hole/pi-hole/pull/6358
* Speed up `pihole api` by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6336
* Update man page - remove "reconfigure" option by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6361
* Tweak ARP flushing function by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6319
* Fix gravity and error on pihole-FTL --config failures by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6352
* Use 'true'/'false' strings instead of 0/1 integers for boolean root user check in pihole command by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6351
* Do not call pihole-FTL --config interactively by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6368
* Explicitly check for the existence of FTL binary before attempting to stop it. Prevents warning message on fresh installs by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6364
* Add "setpassword" to pihole Bash completion by @deHakkelaar in https://github.com/pi-hole/pi-hole/pull/6369
* Add FTL bash autocomplete by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6376
* Alpine Linux Support and Tests by @mgziminsky in https://github.com/pi-hole/pi-hole/pull/6275
* uninstall refactor and improvement by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6339
* Fix typo found during install by @jbirddog in https://github.com/pi-hole/pi-hole/pull/6406
* Add Debian 13 Trixie to the test suite by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6382
* Adjust .shellcheckrc to 0.11 and enable some optional checks by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6374
* Use SHA to pin github actions by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6392
* Rename views, upgrade gravity database and bump gravity database version by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6386

## New Contributors
* @mgziminsky made their first contribution in https://github.com/pi-hole/pi-hole/pull/6275
* @jbirddog made their first contribution in https://github.com/pi-hole/pi-hole/pull/6406

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.1.4...v6.2


# Web v6.3

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Clarify client description priorities on the groups/client interface by @DL6ER in https://github.com/pi-hole/web/pull/3521
* Remove superfluous settings-level-expert class by @yubiuser in https://github.com/pi-hole/web/pull/3503
* Remove link to rate limit documentation which does not add further etails by @yubiuser in https://github.com/pi-hole/web/pull/3526
* Add some color to gravity output by @yubiuser in https://github.com/pi-hole/web/pull/3530
* settings-system : Avoid division by zero in DNS metrics by @rrobgill in https://github.com/pi-hole/web/pull/3533
* Make the "Add to denied/allowed domains" buttons red and green by @darkexplosiveqwx in https://github.com/pi-hole/web/pull/3551
* Remove query type from domainNeeded option by @yubiuser in https://github.com/pi-hole/web/pull/3557
* Handle pie chart item style conditionally by @yubiuser in https://github.com/pi-hole/web/pull/3532
* Use label-primary for number of enabled list icon on sidebar by @yubiuser in https://github.com/pi-hole/web/pull/3563
* Use innerHTML instead of append to fix gravity color output by @yubiuser in https://github.com/pi-hole/web/pull/3566
* Trim whitespaces before adding custom DNS record by @yubiuser in https://github.com/pi-hole/web/pull/3569
* Bind address to new element instead of raw HTML construction by @DL6ER in https://github.com/pi-hole/web/pull/3567
* Use /flush/network instead of /flush/arp by @yubiuser in https://github.com/pi-hole/web/pull/3553
* Prevents getting stuck loading unlimited query log results by @ablankenship10 in https://github.com/pi-hole/web/pull/3592
* Fix 2FA icon styles #3431 by @idotj in https://github.com/pi-hole/web/pull/3585
* Fix header.lp closing head tag formatting by @h3xcat in https://github.com/pi-hole/web/pull/3607
* Fix the link on the upstream chart legend by @rdwebdesign in https://github.com/pi-hole/web/pull/3606
* Rename config key dns.domain > dns.domain.name by @yubiuser in https://github.com/pi-hole/web/pull/3611
* Improve line graph tooltip by @yubiuser in https://github.com/pi-hole/web/pull/3601
* Make DNSSEC icon conditional in Queries Log (redo of https://github.com/pi-hole/web/pull/3399/) by @yubiuser in https://github.com/pi-hole/web/pull/3535
* Query Log: The underscore is special by @DL6ER in https://github.com/pi-hole/web/pull/3578
* Fix addList function to include type in API request URL by @PromoFaux in https://github.com/pi-hole/web/pull/3620
* Pin github action to SHA by @yubiuser in https://github.com/pi-hole/web/pull/3593
* Adjust domain count according to pi-hole/FTL#2177 by @yubiuser in https://github.com/pi-hole/web/pull/3619
* Also pin editorconfigchecker by sha by @yubiuser in https://github.com/pi-hole/web/pull/3621
* Update FTL %cpu and %mem everytime total CPU stats are updated by @yubiuser in https://github.com/pi-hole/web/pull/3622

## New Contributors
* @darkexplosiveqwx made their first contribution in https://github.com/pi-hole/web/pull/3551
* @ablankenship10 made their first contribution in https://github.com/pi-hole/web/pull/3592
* @idotj made their first contribution in https://github.com/pi-hole/web/pull/3585
* @h3xcat made their first contribution in https://github.com/pi-hole/web/pull/3607

**Full Changelog**: https://github.com/pi-hole/web/compare/v6.2.1...v6.3

### 2025.08.0 - 2025-08-04
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.08.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specfic)
* Only clone depth 1, even when checking out tags by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1869
* Remove ncat dependency by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1870
* Add link to "Changed Environment Variables" by @rdwebdesign in https://github.com/pi-hole/docker-pi-hole/pull/1871
* Ensure all orphan FTL files are cleaned on startup by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1876 (Should fix #1789 )


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.07.1...2025.08.0

### 2025.07.1 - 2025-07-14
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.07.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Prevent cosmetic issue where component versions are sometimes labeled as commit hashes by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1866


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.07.0...2025.07.1

---

## What's Changed (Core v6.1.4)
* Fix issue where web interface cannot run gravity by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6345
* Fix `pihole api` command by not setting the some variabes as readonly by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6346


**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.1.3...v6.1.4

### 2025.07.0 - 2025-07-14
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.07.0

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Docker Specific)
* Use full iproute2 in place of iproute2-ss by @rrobgill in https://github.com/pi-hole/docker-pi-hole/pull/1854
* Build all containers from a fixed base image by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1856
* Major overhaul to the test suite by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1859
* docs: Updates Docker Secrets usage information by @buckaroogeek in https://github.com/pi-hole/docker-pi-hole/pull/1851
* docs: remove part of tips & tricks and add a link to the docs by @LizenzFass78851 in https://github.com/pi-hole/docker-pi-hole/pull/1863

## New Contributors
* @rrobgill made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1854
* @buckaroogeek made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1851

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.06.2...2025.07.0

----

No Docker Specific Changes - This tag brings in the latest changes from Core v6.1.3

https://pi-hole.net/blog/2025/07/13/pi-hole-core-v6-1-3-released/

## What's Changed (Pi-hole Core v6.1.3)

This is a bugfix release for the core Pi-hole code.

#### Fixes

*   Prevent gravity from failing due to an empty shell variable. [#6191](https://github.com/pi-hole/pi-hole/pull/6191)  
    This fixes a case where calls to `pihole -g` failed during list downloads.
*   Require privileged status (root or sudo) for all user calls to `pihole`. [#6312](https://github.com/pi-hole/pi-hole/pull/6312)  
    This fixes cases where users are unable to change or update the admin password.
*   Exit installation if FTL binary can not be downloaded. [#6316](https://github.com/pi-hole/pi-hole/pull/6316)  
    Abort update if FTL branch does not exist. [#6329](https://github.com/pi-hole/pi-hole/pull/6329)  
    These fix cases where the installation did not fully complete or an update left the installation with mismatched binary and repository versions. Both fixes contributed by @MichaIng
*   Restore `pihole -q` function. [#6284](https://github.com/pi-hole/pi-hole/pull/6284)  
    This fixes a case where running a query immediately failed with an error message for an unknown file.

#### Miscellaneous Fixes and Improvements

*   Display output from FTL commands in color on the terminal. [#6314](https://github.com/pi-hole/pi-hole/pull/6314)
*   Add note to final installation dialog box showing users where to find instructions for allowing a user to run Pi-hole commands without authentication. [#6152](https://github.com/pi-hole/pi-hole/pull/6152)
*   Allow `pihole tail` to search for strings beginning with the hyphen character. [#6318](https://github.com/pi-hole/pi-hole/pull/6318) Contributed by @rrobgill
*   Do not update the package cache on updates. [#6282](https://github.com/pi-hole/pi-hole/pull/6282)
*   Improve default route detection in debugging process. [#6303](https://github.com/pi-hole/pi-hole/pull/6303) Contributed by @rrobgill
*   Improve detecting loopback interfaces in the installer. [#6269](https://github.com/pi-hole/pi-hole/pull/6269) Contributed by @deHakkelaar

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.1.2...v6.1.3

### 2025.06.2 - 2025-06-12
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.06.2

No Docker Specific Changes - This tag brings in the latest changes from FTL 6.2.3


## What's Changed (FTL 6.2.3)

This patch release contains fixes for almost all reported bugs (most importantly, it fixes a logging regression where types are missing from `pihole.log` as well as a crash in `filter_servers()` deep down in `dnsmasq` code). There is one remaining issue about the behavior of `server=/example.com/1.2.3.4` having changed which we are still working on with the maintainers of `dnsmasq`.

* Relax the session cookie from `SameSite=Strict` to `Lax` by @DL6ER in https://github.com/pi-hole/FTL/pull/2471
* Run dependabot also on composite actions by @yubiuser in https://github.com/pi-hole/FTL/pull/2502
* Speedup build and test by running RISCV on ARM64 by @yubiuser in https://github.com/pi-hole/FTL/pull/2501
* Remove pullapprove.yml by @yubiuser in https://github.com/pi-hole/FTL/pull/2499
* ntp : ignore client version, always return a v4 packet by @rrobgill in https://github.com/pi-hole/FTL/pull/2505
* Store intermediate CNAME domain pointers in DNS cache by @DL6ER in https://github.com/pi-hole/FTL/pull/2461
* Allow unauthenticated access to non-admin LUA pages by @DL6ER in https://github.com/pi-hole/FTL/pull/2503
* Simplify CI build process by @DL6ER in https://github.com/pi-hole/FTL/pull/2507
* Get latest dnsmasq updates by @DL6ER in https://github.com/pi-hole/FTL/pull/2509
* Split FTL build and test on GHA by @yubiuser in #2498

### 2025.06.1 - 2025-06-06
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.06.1

OK, this one _actually_ includes the RISCV binary in the RISCV image.

Thanks to @LizenzFass78851 for catching a line I missed when adding support back in

## What's Changed
* fix: docker base version detection for dependabot by @LizenzFass78851 in https://github.com/pi-hole/docker-pi-hole/pull/1832
* Update test container to 28.2.2.-cli-alpine3.22 by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1835


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.06.0...2025.06.1

### 2025.06.0 - 2025-06-06
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.06.0

This release should fix the majority of crashing issues that were seen with FTL 6.2 an 6.2.1. There are still a couple of outliers (https://github.com/pi-hole/FTL/issues/2494, and https://github.com/pi-hole/FTL/issues/2496), but these only seem to be affecting bare metal installs so far. Thank you for your continuing patience

## What's Changed (Docker Specific)

 - RISCV arch added back to image https://github.com/pi-hole/docker-pi-hole/commit/4f34e6fcb028f3856b3f4c34d189cd0727cc2388 (Does anyone even use the RISCV docker image?)

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.05.1...2025.06.0


## What's Changed (FTL v6.2.2)

This release addresses crashes reported in https://github.com/pi-hole/FTL/issues/2473 https://github.com/pi-hole/FTL/issues/2475 https://github.com/pi-hole/FTL/issues/2481 and friends.


* Update build containers to [Alpine 3.22](https://www.alpinelinux.org/posts/Alpine-3.22.0-released.html) by @DL6ER in https://github.com/pi-hole/FTL/pull/2477
* Update dnsmasq to 2.92test11(-1) by @DL6ER in https://github.com/pi-hole/FTL/pull/2486
* Update dnsmasq to 2.92test11 by @DL6ER in https://github.com/pi-hole/FTL/pull/2489
* Revert the SQLite update to 3.50.0 as it is causing crashes for users by @DL6ER in https://github.com/pi-hole/FTL/pull/2488
* Update Lua to 5.4.8 (bugfix) by @DL6ER in https://github.com/pi-hole/FTL/pull/2491
* Fix typos in misc config settings by @rrobgill in #2485 
* Display invalid character and offset correctly in hostname diagnosis  by @rrobgill in #2484 

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.2...v6.2.2

## What's Changed (Core v6.1.2)
* Make LOGFILE readonly after assignment by @dschaper in https://github.com/pi-hole/pi-hole/pull/6261
* Revert "Use PID1 to determine which command to use when toggeling services" by @dschaper in https://github.com/pi-hole/pi-hole/pull/6262

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.1...v6.1.1

### 2025.05.1 - 2025-05-31
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.05.1

<!-- Release notes generated using configuration in .github/release.yml at master -->
No functional changes, retag to bring inthe correct web interface version


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.05.0...2025.05.1

### 2025.05.0 - 2025-05-30
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.05.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* Improve Tips section: clarify webserver port conflict handling by @FreSchNDE in https://github.com/pi-hole/docker-pi-hole/pull/1823

## New Contributors
* @FreSchNDE made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1823

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.04.0...2025.05.0

Also includes the latest Pi-hole changes: https://pi-hole.net/blog/2025/05/30/pi-hole-ftl-v6-2-web-v6-2-and-core-v6-1-released/#page-content

## What’s Changed (FTL v6.2)

- Fix minor spelling mistake in API docs by @PromoFaux in https://github.com/pi-hole/FTL/pull/2399
- fix: batch request body spec by @tien in https://github.com/pi-hole/FTL/pull/2389
- fix: make getAuth security optional by @tien in https://github.com/pi-hole/FTL/pull/2388
- fix: incorrect session field requirements by @tien in https://github.com/pi-hole/FTL/pull/2387
- Add privacy_level to /padd endpoint by @yubiuser in https://github.com/pi-hole/FTL/pull/2402
- Parameter is called length not n in GET /queries by @DL6ER in https://github.com/pi-hole/FTL/pull/2407
- Fix duplicate web port information output in FTL startup by @PromoFaux in https://github.com/pi-hole/FTL/pull/2410
- Fix logfile warning port length truncation (bug https://github.com/pi-hole/FTL/issues/2408) by @rrobgill in https://github.com/pi-hole/FTL/pull/2409
- Remove dns.watch from upstream DNS server list by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2411
- Prevent home.arpa queries from being upstreamed. RFC 8375 by @rrobgill in https://github.com/pi-hole/FTL/pull/2405
- Fix redirecting when redirecting from /admin/ to /admin/login and back by @DL6ER in https://github.com/pi-hole/FTL/pull/2415
- Move manual filtering to FTLs file parsing by @DL6ER in https://github.com/pi-hole/FTL/pull/2381
- Various small fixes by @DL6ER in https://github.com/pi-hole/FTL/pull/2392
- Update embedded dnsmasq to v2.92test2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2417
- Fix signedness error in the NTP total round-trip delay calculation by @DL6ER in https://github.com/pi-hole/FTL/pull/2420
- Use webhome variable also on the API documentation page by @DL6ER in https://github.com/pi-hole/FTL/pull/2406
- Report RFC6598 shared address space as “Carrier-Grade NAT” by @rrobgill in https://github.com/pi-hole/FTL/pull/2423
- Fix mishanding of CONF_UINT16 config options by @shawnanastasio in https://github.com/pi-hole/FTL/pull/2426
- Feature/fix yocto cross build by @rehsack in https://github.com/pi-hole/FTL/pull/2425
- Update embedded civetweb by @DL6ER in https://github.com/pi-hole/FTL/pull/2428
- Check for existing NTP client when starting FTL by @DL6ER in https://github.com/pi-hole/FTL/pull/2416
- Validate received NTP packets for version and server synchronisation by @rrobgill in https://github.com/pi-hole/FTL/pull/2431
- Use CODEOWNERS instead of deprecated dependbot/reviewers by @yubiuser in https://github.com/pi-hole/FTL/pull/2437
- Modify how we use xxd to compile assets into the FTL binary by @DL6ER in https://github.com/pi-hole/FTL/pull/2446
- Update dnsmasq to v2.91test5 by @DL6ER in https://github.com/pi-hole/FTL/pull/2433
- Update embedded SQLite3 to 3.49.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2447
- Gravity: support for arbitrary HOSTS-like list formats by @DL6ER in https://github.com/pi-hole/FTL/pull/2439
- Set dns.interface to eth0 by default by @yubiuser in https://github.com/pi-hole/FTL/pull/2448
- Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2457
- Adjust write_to_file function to include the CA certificate by @nathansmeal in https://github.com/pi-hole/FTL/pull/2465
- Update SQLite to 3.50.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2469

### New Contributors

- @tien made their first contribution in https://github.com/pi-hole/FTL/pull/2389
- @shawnanastasio made their first contribution in https://github.com/pi-hole/FTL/pull/2426
- @rehsack made their first contribution in https://github.com/pi-hole/FTL/pull/2425
- @nathansmeal made their first contribution in https://github.com/pi-hole/FTL/pull/2465

Full Changelog: https://github.com/pi-hole/FTL/compare/v6.1...v6.2


## What’s Changed (Web v6.2)

- Streamline actions, format and switch to Node.js 22 by @XhmikosR in https://github.com/pi-hole/web/pull/3357
- Remove remaining hard-coded /admin/ paths in the webinterface by @DL6ER in https://github.com/pi-hole/web/pull/3370
- Fix Local CNAME records records mistake by @yubiuser in https://github.com/pi-hole/web/pull/3367
- Fix concurrency issue about const apiUrl by @DL6ER in https://github.com/pi-hole/web/pull/3371
- groups-lists: remove unneeded HTML escape by @XhmikosR in https://github.com/pi-hole/web/pull/3379
- login.js: fix deprecated submit() usage by @XhmikosR in https://github.com/pi-hole/web/pull/3380
- Remove x-dns-prefetch-control meta tag by @XhmikosR in https://github.com/pi-hole/web/pull/3378
- group-domains: fix uncaught TypeError due to invalid URLs by @XhmikosR in https://github.com/pi-hole/web/pull/3383
- Replace remaining i element cases with em by @XhmikosR in https://github.com/pi-hole/web/pull/3381
- Revert the defer addition for now by @XhmikosR in https://github.com/pi-hole/web/pull/3382
- header: fix runtime error when query_string is null by @XhmikosR in https://github.com/pi-hole/web/pull/3395
- utils: fix typo in showAlert() by @XhmikosR in https://github.com/pi-hole/web/pull/3403
- queries: make the Advanced filtering button occupy all space by @XhmikosR in https://github.com/pi-hole/web/pull/3402
- Remove icheckbox related-code except for primary by @XhmikosR in https://github.com/pi-hole/web/pull/3387
- queries: add missing display: none by @XhmikosR in https://github.com/pi-hole/web/pull/3405
- Allow free input in upstream filter by @yubiuser in https://github.com/pi-hole/web/pull/3408
- Fix console warning when no password set by @PromoFaux in https://github.com/pi-hole/web/pull/3410
- Modernize JS and tighten things by @XhmikosR in https://github.com/pi-hole/web/pull/3388
- high-contrast.css: fix duplicate selector by @XhmikosR in https://github.com/pi-hole/web/pull/3411
- Remove unused CSS by @XhmikosR in https://github.com/pi-hole/web/pull/3420
- Add missing display: none for collapsed boxes by @XhmikosR in https://github.com/pi-hole/web/pull/3417
- Remove unused HTML elements by @XhmikosR in https://github.com/pi-hole/web/pull/3418
- Update chart.umd.js.map from npm by @XhmikosR in https://github.com/pi-hole/web/pull/3419
- settings-api: add missing end closing p tag by @XhmikosR in https://github.com/pi-hole/web/pull/3428
- settings-system: fix span end tag typo by @XhmikosR in https://github.com/pi-hole/web/pull/3427
- login: fix deprecated submit() function by @XhmikosR in https://github.com/pi-hole/web/pull/3425
- settings-api: fix deprecated keyup() function by @XhmikosR in https://github.com/pi-hole/web/pull/3424
- gravity: remove the unused ?go code by @XhmikosR in https://github.com/pi-hole/web/pull/3426
- disabled and checked are boolean attributes by @XhmikosR in https://github.com/pi-hole/web/pull/3434
- queries: replace the deprecated jQuery.parseJSON with JSON.parse by @XhmikosR in https://github.com/pi-hole/web/pull/3435
- package.json: sort deps by name by @XhmikosR in https://github.com/pi-hole/web/pull/3437
- Use CODEOWNERS instead of deprecated dependbot/reviewers by @yubiuser in https://github.com/pi-hole/web/pull/3433
- Add ‘Bug: Confirmed’ to stale exempt list by @yubiuser in https://github.com/pi-hole/web/pull/3432
- Various minor tweaks to the LCARS theme by @rdwebdesign in https://github.com/pi-hole/web/pull/3446
- queries: fix box markup by @XhmikosR in https://github.com/pi-hole/web/pull/3445
- Use the same default interface used by FTL if none is set in pihole.toml by @rdwebdesign in https://github.com/pi-hole/web/pull/3436
- Use font-weight: 600 by @XhmikosR in https://github.com/pi-hole/web/pull/3449
- Use mg.script_name to retrieve the scriptname by @rdwebdesign in https://github.com/pi-hole/web/pull/3447
- .user-header: use font-weight: 600 by @XhmikosR in https://github.com/pi-hole/web/pull/3450
- settings-system.js: remove unused overlay code by @XhmikosR in https://github.com/pi-hole/web/pull/3455
- settings-advanced: remove unused code by @XhmikosR in https://github.com/pi-hole/web/pull/3454
- index.lp: remove unused classes by @XhmikosR in https://github.com/pi-hole/web/pull/3453
- scripts/js/settings-dns-records.js: fix api url base by @onlyJakob in https://github.com/pi-hole/web/pull/3456
- Add hint about wildcard search in advanced query filtering by @yubiuser in https://github.com/pi-hole/web/pull/3452
- index: make tables stripped by @XhmikosR in https://github.com/pi-hole/web/pull/3438
- Replace invalid hostname to prevent XSS by @yubiuser in https://github.com/pi-hole/web/pull/3401
- settings-system: fix typo by @XhmikosR in https://github.com/pi-hole/web/pull/3460
- sidebar: increase logo size to prevent a reflow by @XhmikosR in https://github.com/pi-hole/web/pull/3407
- queries: improve link to search page by @XhmikosR in https://github.com/pi-hole/web/pull/3422
- Hide top tables depending on privacy level by @yubiuser in https://github.com/pi-hole/web/pull/3362
- settings-dns-records: fix typo by @XhmikosR in https://github.com/pi-hole/web/pull/3459
- Fix deprecated ready function by @XhmikosR in https://github.com/pi-hole/web/pull/3461
- utils: remove the unused objectToArray util by @XhmikosR in https://github.com/pi-hole/web/pull/3462
- utils: improve readability for validateIPv* functions by @XhmikosR in https://github.com/pi-hole/web/pull/3423
- settings-api: fix wrong code by @XhmikosR in https://github.com/pi-hole/web/pull/3463
- Use text()/textContent when we don’t need HTML by @XhmikosR in https://github.com/pi-hole/web/pull/3464
- footer: drop redundant addAdvancedInfo() call by @XhmikosR in https://github.com/pi-hole/web/pull/3467
- settings-system: remove unneeded span elements by @XhmikosR in https://github.com/pi-hole/web/pull/3468
- settings-dhcp: drop unused lookatme-text attribute by @XhmikosR in https://github.com/pi-hole/web/pull/3469
- settings-advanced.js: fix wrong role value by @XhmikosR in https://github.com/pi-hole/web/pull/3470
- settings-advanced: drop small element by @XhmikosR in https://github.com/pi-hole/web/pull/3472
- updateFtlInfo: remove unused code by @XhmikosR in https://github.com/pi-hole/web/pull/3474
- settings-level-expert: only toggle the expert elements by @XhmikosR in https://github.com/pi-hole/web/pull/3473
- Make use of the new format_path function to add the current page in body by @XhmikosR in https://github.com/pi-hole/web/pull/3390
- Use proper Object methods by @XhmikosR in https://github.com/pi-hole/web/pull/3441
- queries: minor grammar fix by @XhmikosR in https://github.com/pi-hole/web/pull/3477
- queries: change box to an info one by @XhmikosR in https://github.com/pi-hole/web/pull/3476
- Fix DataTables warning message in Network page by @rdwebdesign in https://github.com/pi-hole/web/pull/3475
- Fix broken themes by @rdwebdesign in https://github.com/pi-hole/web/pull/3479
- queries: drop non-existent elements code by @XhmikosR in https://github.com/pi-hole/web/pull/3478
- Reset update-hint text every time updateVersionInfo() function is executed by @rdwebdesign in https://github.com/pi-hole/web/pull/3480
- Use the same interface name used by FTL in DNS Settings page by @rdwebdesign in https://github.com/pi-hole/web/pull/3481
- messages: fix function call by @XhmikosR in https://github.com/pi-hole/web/pull/3482
- footer: rename label by @XhmikosR in https://github.com/pi-hole/web/pull/3486
- header_authenticated: change documentation icon to solid by @XhmikosR in https://github.com/pi-hole/web/pull/3488
- Remove horizontal line in hamburger menu by @yubiuser in https://github.com/pi-hole/web/pull/3491
- sidebar: move active class outside of class attribute conditional by @XhmikosR in https://github.com/pi-hole/web/pull/3492
- index: use sentence case for queries for consistency by @XhmikosR in https://github.com/pi-hole/web/pull/3493
- Add rel=”noreferrer” to external hyperlinks by @casperklein in https://github.com/pi-hole/web/pull/3495
- settings-level-expert: hide them by default by @XhmikosR in https://github.com/pi-hole/web/pull/3487

### New Contributors

- @onlyJakob made their first contribution in https://github.com/pi-hole/web/pull/3456
- @casperklein made their first contribution in https://github.com/pi-hole/web/pull/3495

Full Changelog: https://github.com/pi-hole/web/compare/v6.1...v6.2

## What’s Changed (Core v6.1)

- build gravityDBfile_default like the other variables by @mwoolweaver in https://github.com/pi-hole/pi-hole/pull/6133
- Add CentOS 10 to test suite by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6126
- Ensure gravity_Cleanup() checks the correct directory by @mwoolweaver in https://github.com/pi-hole/pi-hole/pull/6131
- Add recommended fields to the deb package by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6054
- Add webserver log to piholeLogFlush.sh by @jacklul in https://github.com/pi-hole/pi-hole/pull/6049
- Update update.sh, updatecheck.sh and uninstall.sh to honour pihole.to… by @nexusgoblin in https://github.com/pi-hole/pi-hole/pull/5981
- Move list parsing entirely into FTL by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6105
- Remove no-longer-needed pihole sudoers file by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6143
- versions file should readable by others (make pihole -v work for non-root users) by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6002
- Reduce code duplication in piholeLogFlush by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6148
- Add ON DELETE CASCADE to FOREIGN KEY REFERENCES in gravity.db by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6113
- Install on IPv6-only/DNS64/NAT64 system by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6144
- Treat FTL return data as strings – part II by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6184
- Remove duplicated code checking if adlist domain is blocked locally by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6183
- Fix gravity waiting forever for DNS by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6196
- Remove check for supported OS by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6206
- Remove unused $target from gravity by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6192
- Remove reference to telnet and chronometer in README by @rrobgill in https://github.com/pi-hole/pi-hole/pull/6188
- Add Fedora 42 to tests by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6177
- Extend .gitignore by @darkexplosiveqwx in https://github.com/pi-hole/pi-hole/pull/6215
- Use CODEOWNERS instead of deprecated dependbot/reviewers by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6213
- Set dns.interface during installation by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6216
- Allow alternative cron daemons on Debian by @z0rc in https://github.com/pi-hole/pi-hole/pull/6180
- Fix API logic in api.sh by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6193
- Do not try to upgrade gravity if it does not exist by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6218
- All gravity related files and dirs should be owned by pihole:pihole by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6186
- Give FTL 60 seconds for graceful shutdown by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6187
- Use shell parameter expansion to split http_code and payload for api.sh by @dschaper in https://github.com/pi-hole/pi-hole/pull/6230
- Change FTLcheckUpdate to use api.github.com and jq to retrieve tag_name by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6229
- Update get_available_interfaces() to correctly filter loopback device (lo) by @PiotrTyrakowski in https://github.com/pi-hole/pi-hole/pull/6236
- Allow simple pihole api output, containing only the JSON payload by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6096
- Function gravity_CheckDNSResolutionAvailable() should return 0 if DNS resolution is available by @rdwebdesign in https://github.com/pi-hole/pi-hole/pull/6240
- Use a more general method to determine whether systemd is the init system by @DL6ER in https://github.com/pi-hole/pi-hole/pull/6043
- Use PID1 to determine which command to use when toggeling services by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6245
- Allow to get API URL from local.api.ftl even if DNS port has changed by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6252

### New Contributors

- @nexusgoblin made their first contribution in https://github.com/pi-hole/pi-hole/pull/5981
- @darkexplosiveqwx made their first contribution in https://github.com/pi-hole/pi-hole/pull/6177
- @z0rc made their first contribution in https://github.com/pi-hole/pi-hole/pull/6180

Full Changelog: https://github.com/pi-hole/pi-hole/compare/v6.0.6...v6.1

---

### 2025.04.0 - 2025-04-04
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.04.0

## What's Changed (Docker Specific)
* Fix sunday cronjob by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/1804 


**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.03.1...2025.04.0

### 2025.03.1 - 2025-03-30
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.03.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Docker Specific)
* **Prevent container from starting on old versions of docker due to incompatibility with newer versions of alpine by @LizenzFass78851 in https://github.com/pi-hole/docker-pi-hole/pull/1794**
* Add bash-completion package by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/1787
* Set day of week for gravity update to be the same as bare metal install by @mwoolweaver in https://github.com/pi-hole/docker-pi-hole/pull/1788
* Update note RE: Blank passwords by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1778


## New Contributors
* @mwoolweaver made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1788
* @LizenzFass78851 made their first contribution in https://github.com/pi-hole/docker-pi-hole/pull/1794

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.03.0...2025.03.1


----

Also contains core component updates:

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (FTL v6.1)
* The domain pi.hole should be fully local by @DL6ER in https://github.com/pi-hole/FTL/pull/2331
* Add total CPU % to /info/system endpoint by @DL6ER in https://github.com/pi-hole/FTL/pull/2297
* Do not read empty values from versions file. Use null instead by @DL6ER in https://github.com/pi-hole/FTL/pull/2335
* Ensure proper shutdown when crashing in a thread by @DL6ER in https://github.com/pi-hole/FTL/pull/2332
* README.md: switch to the SVG logos by @XhmikosR in https://github.com/pi-hole/FTL/pull/2344
* Allow newlines in env vars as separator by @DL6ER in https://github.com/pi-hole/FTL/pull/2346
* Update npm dependencies by @XhmikosR in https://github.com/pi-hole/FTL/pull/2342
* Fix unlocking warning in /api/history/clients by @DL6ER in https://github.com/pi-hole/FTL/pull/2351
* Increase restrictions on POST /api/teleporter by @DL6ER in https://github.com/pi-hole/FTL/pull/2352
* Use keep-alive by @DL6ER in https://github.com/pi-hole/FTL/pull/2357
* Change default file serving behavior **possibly breaking** by @DL6ER in https://github.com/pi-hole/FTL/pull/2355
* Add new special permitted upstream filter for Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/2345
* Fix typo in json_macros.h for HTTP Status Code body return check by @Gabriel-H4 in https://github.com/pi-hole/FTL/pull/2338
* API validation: update CI by @XhmikosR in https://github.com/pi-hole/FTL/pull/2341
* Do not overwrite externally given MAKEFLAGS if set by @DL6ER in https://github.com/pi-hole/FTL/pull/2360
* Default-off 0x20 encoding by @DL6ER in https://github.com/pi-hole/FTL/pull/2365
* Simplify overTime processing by @DL6ER in https://github.com/pi-hole/FTL/pull/2353
* Tweak API documentation for /docs by @DL6ER in https://github.com/pi-hole/FTL/pull/2337
* Add Discovery of Designated Resolvers special zone blocking by @DL6ER in https://github.com/pi-hole/FTL/pull/2315
* Still save clients when database.maxDBdays is 0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2367
* Add new Lua function pihole.format_path() by @DL6ER in https://github.com/pi-hole/FTL/pull/2370
* Do not update webserver.threads in-place by @DL6ER in https://github.com/pi-hole/FTL/pull/2368
* Update embedded dnsmasq to v2.91rc6 by @DL6ER in https://github.com/pi-hole/FTL/pull/2374
* Also set Expires= property for deleted cookies by @DL6ER in https://github.com/pi-hole/FTL/pull/2336
* Fix docs for lists batchDelete by @DL6ER in https://github.com/pi-hole/FTL/pull/2379
* Update dnsmasq tag to 2.91 by @DL6ER in https://github.com/pi-hole/FTL/pull/2380
* Allow prefix multiplexing behind reverse proxy by @DL6ER in https://github.com/pi-hole/FTL/pull/2319
* NTP - Provide correct stratum to clients by @rrobgill in https://github.com/pi-hole/FTL/pull/2386
* Set X-DNS-Prefetch-Control header by @yubiuser in https://github.com/pi-hole/FTL/pull/2396

## New Contributors
* @XhmikosR made their first contribution in https://github.com/pi-hole/FTL/pull/2344
* @Gabriel-H4 made their first contribution in https://github.com/pi-hole/FTL/pull/2338

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.4...v6.1


<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Web v6.1)
* Fix typo in DHCP settings page by @alexwhitman in https://github.com/pi-hole/web/pull/3279
* Live long and prosper by @PromoFaux in https://github.com/pi-hole/web/pull/3280
* Fix CPU% by @DL6ER in https://github.com/pi-hole/web/pull/3262
* Fix top lists links on the dashboard by @DL6ER in https://github.com/pi-hole/web/pull/3283
* Improve HTTPS detection behind reverse proxy by @DL6ER in https://github.com/pi-hole/web/pull/3285
* Improve CodeQL action by @XhmikosR in https://github.com/pi-hole/web/pull/3289
* package.json: properly configure xo and postcss by @XhmikosR in https://github.com/pi-hole/web/pull/3248
* Set default values for each property of `versions` object by @rdwebdesign in https://github.com/pi-hole/web/pull/3268
* Fix the text and icon used to report end-to-end encryption status (TLS/SSL) on the top menu by @rdwebdesign in https://github.com/pi-hole/web/pull/3288
* .gitattributes: enforce LF by @XhmikosR in https://github.com/pi-hole/web/pull/3282
* Sort IPv4 before IPv6 addresses on the network overview by @DL6ER in https://github.com/pi-hole/web/pull/3286
* Add missing img dimensions by @XhmikosR in https://github.com/pi-hole/web/pull/3294
* Sort interfaces by @DL6ER in https://github.com/pi-hole/web/pull/3284
* Remove the obsolete `X-UA-Compatible` meta tag by @XhmikosR in https://github.com/pi-hole/web/pull/3305
* logout.js: add missing preventDefault call by @XhmikosR in https://github.com/pi-hole/web/pull/3301
* Switch to Font Awesome CSS by @XhmikosR in https://github.com/pi-hole/web/pull/3300
* Ran autoprefixer by @XhmikosR in https://github.com/pi-hole/web/pull/3246
* `testpr`: run prefix script too by @XhmikosR in https://github.com/pi-hole/web/pull/3307
* Updated run gravity message when importing config in Teleporter by @jmui in https://github.com/pi-hole/web/pull/3312
* Fix a few CodeQL issues by @XhmikosR in https://github.com/pi-hole/web/pull/3290
* Remove trailing slash from void elements by @XhmikosR in https://github.com/pi-hole/web/pull/3315
* sidebar: fix missing span end-closing tags by @XhmikosR in https://github.com/pi-hole/web/pull/3316
* Fix stray `-` by @XhmikosR in https://github.com/pi-hole/web/pull/3318
* Fix issues found in LCARS theme after recent changes in CSS and HTML by @rdwebdesign in https://github.com/pi-hole/web/pull/3327
* Remove a few unused CSS rules from pi-hole.css and LCARS theme by @rdwebdesign in https://github.com/pi-hole/web/pull/3329
* Update browserslistc by @XhmikosR in https://github.com/pi-hole/web/pull/3322
* Use `em` instead of `i` and `strong` instead of `b` by @XhmikosR in https://github.com/pi-hole/web/pull/3321
* Update fonts by @XhmikosR in https://github.com/pi-hole/web/pull/3309
* Add missing rel="noopener" for external links by @XhmikosR in https://github.com/pi-hole/web/pull/3333
* Allow path prefix multiplexing the dashboard and API by @DL6ER in https://github.com/pi-hole/web/pull/3269
* login.lp: remove mention of sudo by @XhmikosR in https://github.com/pi-hole/web/pull/3334
* Refactor assets loading by @XhmikosR in https://github.com/pi-hole/web/pull/3295
* queries: switch to a real `button` by @XhmikosR in https://github.com/pi-hole/web/pull/3339
* Logout: fix redirect by @XhmikosR in https://github.com/pi-hole/web/pull/3304
* sidebar: switch to a real button by @XhmikosR in https://github.com/pi-hole/web/pull/3342
* parseQueryString: switch to URLSearchParams and remove unused param by @XhmikosR in https://github.com/pi-hole/web/pull/3340
* Queries: user fieldtext directly by @XhmikosR in https://github.com/pi-hole/web/pull/3343
* Queries: escape querystatus.fieldtext by @XhmikosR in https://github.com/pi-hole/web/pull/3348
* Fix typo in advanced DNS help text by @yubiuser in https://github.com/pi-hole/web/pull/3350
* Set an upper limit on the number of rows returned for the query log by @PromoFaux in https://github.com/pi-hole/web/pull/3346
* Use pretty URLs when possible by @XhmikosR in https://github.com/pi-hole/web/pull/3351
* Use modernized waitMe plugin by @yubiuser in https://github.com/pi-hole/web/pull/3213
* Query Log: Add QUERY_EXTERNAL_BLOCKED_EDE15 rules by @DL6ER in https://github.com/pi-hole/web/pull/3347
* index: remove useless empty title attributes by @XhmikosR in https://github.com/pi-hole/web/pull/3352
* Remove `meta http-equiv="cache-control"` by @XhmikosR in https://github.com/pi-hole/web/pull/3353
* Regenerate package-lock.json with npm 10.9 by @XhmikosR in https://github.com/pi-hole/web/pull/3356

## New Contributors
* @alexwhitman made their first contribution in https://github.com/pi-hole/web/pull/3279
* @jmui made their first contribution in https://github.com/pi-hole/web/pull/3312

**Full Changelog**: https://github.com/pi-hole/web/compare/v6.0.2...v6.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Core v.6.0.6)
* README.md: switch to the SVG logo by @XhmikosR in https://github.com/pi-hole/pi-hole/pull/6052
* version.sh: fix typo in comment by @XhmikosR in https://github.com/pi-hole/pi-hole/pull/6056
* Add trailing / when changing ownership of /etc/pihole by @casperklein in https://github.com/pi-hole/pi-hole/pull/6057
* Add 2FA handling to api.sh by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6065
* Create webserver.log on FTL startup by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6051
* Remove WEB_CALL from COL_TABLE by @yubiuser in https://github.com/pi-hole/pi-hole/pull/6062
* revert #6030 in preparation for docker-pi-hole #1794 by @mwoolweaver in https://github.com/pi-hole/pi-hole/pull/6086

## New Contributors
* @casperklein made their first contribution in https://github.com/pi-hole/pi-hole/pull/6057

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.0.5...v6.0.6

### 2025.03.0 - 2025-03-04
Source: https://github.com/pi-hole/docker-pi-hole/releases/tag/2025.03.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

This tag should fix issues seen on some Synology devices with older kernels - if you were previously running the special `:synology-crash` tag, you may now switch back to mainline releases.

## What's Changed (Docker Specific)
* Reintroduce missed docker secret handling (Redo) by @PromoFaux in https://github.com/pi-hole/docker-pi-hole/pull/1750
* WEBPASSWORD_FILE is mounted to /run/secrets by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1758
* Honor configured DNS port for docker health check by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1746
* Add NTP port to docker compose example & Dockerfile by @casperklein in https://github.com/pi-hole/docker-pi-hole/pull/1768
* Update test docker container to Alpine 3.21 and docker_cli 28.0.0. by @yubiuser in https://github.com/pi-hole/docker-pi-hole/pull/1760

**Full Changelog**: https://github.com/pi-hole/docker-pi-hole/compare/2025.02.7...2025.03.0

This release also incorporates changes from the core components

----

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (FTL 6.0.4)
* Add webhome validator by @DL6ER in https://github.com/pi-hole/FTL/pull/2276
* Also validate env variables by @DL6ER in https://github.com/pi-hole/FTL/pull/2294
* Prevent crash on failure to source secure randomness by @DL6ER in https://github.com/pi-hole/FTL/pull/2300
* Update embedded CivetWeb by @DL6ER in https://github.com/pi-hole/FTL/pull/2312
* Change default value of webserver.threads to 50 by @DL6ER in https://github.com/pi-hole/FTL/pull/2305
* Avoid CivetWeb crash if no optional port could be bound by @DL6ER in https://github.com/pi-hole/FTL/pull/2313
* Empty DHCP range is valid by @DL6ER in https://github.com/pi-hole/FTL/pull/2314
* Undo optimization attempts for sqlite3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2321
* Fix first-time IPv6 client name resolution by @DL6ER in https://github.com/pi-hole/FTL/pull/2310
* Fix API_EXCLUDE_DOMAINS migration by @DL6ER in https://github.com/pi-hole/FTL/pull/2311
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2323
* Tweak misc.etc_dnsmasq_d help text and scope - only read *.conf files by @DL6ER in https://github.com/pi-hole/FTL/pull/2309
* Increase niceness of CivetWeb threads by @DL6ER in https://github.com/pi-hole/FTL/pull/2326


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.3...v6.0.4

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed (Web 6.0.2
* Accept tabs inside dns.hosts and strip possible trailing comments by @DL6ER in https://github.com/pi-hole/web/pull/3241
* Regenerate package-lock.json with npm 10.8.2 by @XhmikosR in https://github.com/pi-hole/web/pull/3247
* Improve image compression by @XhmikosR in https://github.com/pi-hole/web/pull/3244
* Improve info text on Settings > DNS by @yubiuser in https://github.com/pi-hole/web/pull/3245
* Save the state of the query log table infinitely by @yubiuser in https://github.com/pi-hole/web/pull/3253
* Update hammer.min.js and include map by @yubiuser in https://github.com/pi-hole/web/pull/3254
* Remove the hard-coded time range from graphic titles by @rdwebdesign in https://github.com/pi-hole/web/pull/3256
* Softens the insecure warning on the HTTP login page a bit by @yubiuser in https://github.com/pi-hole/web/pull/3258
* Show the interface name in Settings > DNS  page by @rdwebdesign in https://github.com/pi-hole/web/pull/3265
* Add a hidden column to the network table to allow filtering by hostnames by @rdwebdesign in https://github.com/pi-hole/web/pull/3264
* Fix total query tooltip on dahboard by @yubiuser in https://github.com/pi-hole/web/pull/3266
* Fix the insertion of multiple domains as wildcard by @rdwebdesign in https://github.com/pi-hole/web/pull/3259
* Use margin-right instead of spaces after dnssec icon in Query Log by @rdwebdesign in https://github.com/pi-hole/web/pull/3267
* Improve memory unit selection for devices with less than 1 GB of RAM by @DL6ER in https://github.com/pi-hole/web/pull/3270
* Use singular if we have one core by @XhmikosR in https://github.com/pi-hole/web/pull/3276


**Full Changelog**: https://github.com/pi-hole/web/compare/v6.0.1...v6.0.2

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed (Core 6.0.5)
* If there are no files to change, don't print an error by @yubiuser in https://github.com/pi-hole/pi-hole/pull/5953
* Improve dig error handlin in api.sh by @yubiuser in https://github.com/pi-hole/pi-hole/pull/5965
* Add missing trailing / when setting permissions of /etc/pihole by @yubiuser in https://github.com/pi-hole/pi-hole/pull/5997
* Update README.md - Fix Text+URL for allowlisting/denylisting by @jeroenhabets in https://github.com/pi-hole/pi-hole/pull/5993
* Do not hide error messages when dealing with services by @MichaIng in https://github.com/pi-hole/pi-hole/pull/5983
* Do not overwrite TLS cert/key mode by @MichaIng in https://github.com/pi-hole/pi-hole/pull/5998
* Remove 'reconfigure' option by @yubiuser in https://github.com/pi-hole/pi-hole/pull/5887
* Removing kernel check based on discussion in Pi-Hole PR pi-hole#5957. by @UltChowsk in https://github.com/pi-hole/pi-hole/pull/6020
* Improve update/fresh install detection by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6034
* Fix find command syntax, remove log dir from search by @jacklul in https://github.com/pi-hole/pi-hole/pull/6035
* Fix gravity.sh -- Alpine / Docker specific issue by @karolkania in https://github.com/pi-hole/pi-hole/pull/6030
* Pi-hole Core v6.0.5 by @PromoFaux in https://github.com/pi-hole/pi-hole/pull/6042

## New Contributors
* @jeroenhabets made their first contribution in https://github.com/pi-hole/pi-hole/pull/5993
* @UltChowsk made their first contribution in https://github.com/pi-hole/pi-hole/pull/6020
* @karolkania made their first contribution in https://github.com/pi-hole/pi-hole/pull/6030

**Full Changelog**: https://github.com/pi-hole/pi-hole/compare/v6.0.4...v6.0.5

## https://github.com/pi-hole/FTL

### v6.9.1 - 2026-12-20
Source: https://github.com/pi-hole/FTL/releases/tag/v6.9.1

## Security

This release fixes the following security advisories (credit to the reporters named):

**High**
- **unauthenticated crash through deeply nested JSON** ([GHSA-x9cg-8x46-m9cp](https://github.com/pi-hole/FTL/security/advisories/GHSA-x9cg-8x46-m9cp), CVSS 7.5): every API request body was parsed as JSON before the login check, and the parser could nest deeper than a web server worker thread's stack allowed. One request from anyone who could reach the web port stopped DNS, DHCP and the web interface together. The worker stack is now 1 MiB. Reported by [@DakshRocks21](https://github.com/DakshRocks21).
- **session IDs in the debug log** ([GHSA-6c3v-crx4-3m84](https://github.com/pi-hole/FTL/security/advisories/GHSA-6c3v-crx4-3m84), CVSS 7.5): with `debug.api` enabled, session IDs and CSRF tokens were written to `FTL.log` and the web server log, which any authenticated session, including a read-only app session, could read through the API and use to take over an admin session. They are no longer logged. Found by [@DL6ER](https://github.com/DL6ER).
- **root following a symlink in `/etc/pihole`** ([GHSA-6pg7-pmq5-4h96](https://github.com/pi-hole/FTL/security/advisories/GHSA-6pg7-pmq5-4h96), CVSS 7.3): `pihole-FTL --config`, run as root, wrote `dnsmasq.conf.temp` and `custom.list.tmp` by path in a directory the `pihole` user owns, so a planted symlink made root overwrite any file. FTL now creates these files without following symlinks. Reported by [@xingmuse](https://github.com/xingmuse).

**Medium**
- **heap overflow when rewriting a blocked CNAME reply** ([GHSA-98xj-5r5x-f23f](https://github.com/pi-hole/FTL/security/advisories/GHSA-98xj-5r5x-f23f), CVSS 5.9): a malicious upstream, or an attacker able to answer a forwarded query, could make FTL write past its packet buffer when it replaced a blocked CNAME in an EDNS0 reply. The rewritten reply now gets a pseudoheader of its own. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **log path under `/proc/self/root` bypassing the web root check** ([GHSA-rq38-vgp4-7mff](https://github.com/pi-hole/FTL/security/advisories/GHSA-rq38-vgp4-7mff), CVSS 6.6): a client that could write the configuration could point `files.log.ftl` at a not yet created path under `/proc/self/root`, have the file created inside the web root and run it as Lua, which is root command execution when FTL runs as root. The existing part of a path is now resolved before the check. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **shared memory exhausted by deep CNAME inspection** ([GHSA-6xgq-xmm6-w3c4](https://github.com/pi-hole/FTL/security/advisories/GHSA-6xgq-xmm6-w3c4), CVSS 4.3): an unauthenticated client could make each answer create up to ten domain records that stayed for 24 hours, until a shared memory resize failed and FTL exited. Shared memory is now kept from running full. Reported by [@smaeljaish771](https://github.com/smaeljaish771), sponsored by [@KeenSecurityLab](https://github.com/KeenSecurityLab).
- **crash on a `;reply=CNAME` regex answer** ([GHSA-26pj-8pxh-x5rj](https://github.com/pi-hole/FTL/security/advisories/GHSA-26pj-8pxh-x5rj), CVSS 5.9): FTL v6.7 to v6.9 kept the target of such a reply as a pointer into memory that could move before the reply was built, so ordinary queries could crash FTL. The target is now copied under the lock. This only affects installs with a regex filter that has a `;reply=CNAME,` target. Reported by [@010011110](https://github.com/010011110).

**Low**
- **custom DNS list created world-writable on SysV installs** ([GHSA-gf3w-7wxc-j4qx](https://github.com/pi-hole/FTL/security/advisories/GHSA-gf3w-7wxc-j4qx), CVSS 2.5): in daemon mode FTL cleared the umask, so a local user could add forged DNS records. FTL keeps the umask it was started with. Reported by [@setiabudhi21](https://github.com/setiabudhi21).
- **Teleporter import ignoring `misc.readOnly`** ([GHSA-vq9w-xj6w-rh9q](https://github.com/pi-hole/FTL/security/advisories/GHSA-vq9w-xj6w-rh9q), CVSS 3.8): a v5 archive could replace a configuration that was meant to be read-only. The import is now refused in read-only mode. Reported by [@010011110](https://github.com/010011110).
- **no lockout for 2FA codes** ([GHSA-p3p4-4hfw-mmww](https://github.com/pi-hole/FTL/security/advisories/GHSA-p3p4-4hfw-mmww), CVSS 3.3): someone who knew the password could keep guessing codes. Logins are now locked after ten invalid codes. Reported by [@010011110](https://github.com/010011110).
- **a login racing a password change** ([GHSA-g8j4-29cw-fhvc](https://github.com/pi-hole/FTL/security/advisories/GHSA-g8j4-29cw-fhvc), CVSS 3.1): a login being checked while the password changed could still get a session for the old password. Such a login is now refused. Reported by [@010011110](https://github.com/010011110).
- **password hashes in the log** ([GHSA-mr56-6wh4-727j](https://github.com/pi-hole/FTL/security/advisories/GHSA-mr56-6wh4-727j), CVSS 3.1): with `debug.api` enabled, hashes and salts were logged and readable by read-only app sessions. They are no longer logged. Reported by [@010011110](https://github.com/010011110).

## What's Changed

This release backports fixes from `development` to v6.9, without the v7 work, and updates the embedded dnsmasq to v2.93+73. Use it with Core v6.7, which `pihole status` needs to report blocking correctly during a timed disable.

### Behaviour changes to be aware of

- A timed disable of blocking now lives in memory only. Before, it was written to `pihole.toml`, so any restart before the timer ended left blocking off for good (#3198, via #3375). The price is that a restart ends the timed disable. While it runs, `dns.blocking.active`, `GET /api/config/dns/blocking/active` and the settings page show the configured value, and `GET /api/dns/blocking` the effective one. Setting `active = true` takes effect when the timer ends.
- Disabling blocking keeps the DNS cache. Enabling still flushes it (#3344, via #3375).

### Fixes

- A blocked answer copied to a duplicate query was not counted for its domain and client, so counts drifted (#3327, via #3374).
- The `dns.cnameRecords` validation error printed the rejected value unescaped (#3347, via #3374).
- The crash watchdog opened `FTL.log` through a freed path when the log is not at its default location (#3354).
- The webserver's listening ports leaked into forked TCP workers (#3368, #3405), and a web server with no listening port could hang when stopped (#3416).
- `GET /api/config` and the reply to a `PATCH` could read a value while a concurrent change freed it (#3366, via #3409). A WAL recovery after an unclean stop is no longer logged as an error (#3400).
- List entries ending in a dot were counted as valid but never matched. An upstream's blocking page answered from the cache counted only the first client as blocked. With `database.DBimport = false`, new domains and clients could take IDs that belonged to older ones on disk (#3346, #3330, #3185, via #3413).
- From an audit of how FTL uses dnsmasq: a regex match with `;reply=CNAME` is answered as `NOERROR`, a query to be dropped is also dropped over TCP, every duplicate query gets the reply again, only the main process reports signals to the main loop, an interface label is freed with its record, every domain of a CNAME chain answered from the cache is checked, the EDE of an upstream reply is recorded with and without records, and the pseudoheader a TCP client sent is read instead of the one dnsmasq extended (#3389 to #3397).
- The result of `vasprintf()` is checked for dnsmasq warnings (#3394), and an escaped `FTLCONF_` value is freed only when there is one (#3360).
- D-Bus support is defined for the core build as well (#3444).
- `cmake --install` no longer sets capabilities on the installed binary (#3421).
- Via CivetWeb: the multipart preamble scan is bounded to the data read (#3423).

### dnsmasq

- Updated to v2.93+73, including fixes from dnsmasq master for DNSSEC validation and out-of-bounds memory accesses (#3424, #3441, #3446).

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.9...v6.9.1

### v6.9 - 2026-11-11
Source: https://github.com/pi-hole/FTL/releases/tag/v6.9

## Security

This release fixes the following security advisories (credit to the reporters named):

**High**
- [GHSA-pj9m-9623-2g75](https://github.com/pi-hole/FTL/security/advisories/GHSA-pj9m-9623-2g75) (CVSS 7.2): a quote in `files.gravity` or `files.database` ended the SQL string in the Teleporter `ATTACH` statements, and together with Core's `gravity.sh` led to command execution by an admin. The path is now bound to a prepared statement. Reported by @Pedromdsn. Requires Core v6.6.

**Low**
- [GHSA-x6xh-vxcm-g8rm](https://github.com/pi-hole/FTL/security/advisories/GHSA-x6xh-vxcm-g8rm) (CVSS 3.8): app sessions without `webserver.api.app_sudo` and CLI sessions could list every API session and end any of them. Reported by @gudangkantong.
- [GHSA-87wp-wm3p-8cxm](https://github.com/pi-hole/FTL/security/advisories/GHSA-87wp-wm3p-8cxm) (CVSS 3.7): IPv4 entries in `webserver.acl` never matched IPv4 clients on a dual-stack `webserver.port` such as `+80`. Reported by @010011110.
- [GHSA-cg4p-5r3r-m54p](https://github.com/pi-hole/FTL/security/advisories/GHSA-cg4p-5r3r-m54p) (CVSS 3.1): a password change through `pihole-FTL --config` (and so `pihole setpassword`) could be undone by an API config write at the same time, keeping the old password and its sessions valid. Reported by @010011110.
- [GHSA-fj2f-pgf2-j888](https://github.com/pi-hole/FTL/security/advisories/GHSA-fj2f-pgf2-j888) (CVSS 2.2): queries recorded at `misc.privacylevel` 3 could reach the long-term database once the level was lowered. Reported by @010011110.
- [GHSA-9mh9-95wj-4w4q](https://github.com/pi-hole/FTL/security/advisories/GHSA-9mh9-95wj-4w4q) (CVSS 2.2): crash when the metrics were read while a hosts file reload freed the dnsmasq cache. Needs a valid session. Reported by @010011110.
- [GHSA-9hh4-j8jf-6c96](https://github.com/pi-hole/FTL/security/advisories/GHSA-9hh4-j8jf-6c96) (CVSS 2.2): use-after-free when a v5 Teleporter import ran while the API read the config. Needs a valid session. Reported by @010011110.

## What's Changed

This release backports the fixes that landed on `development` since v6.8 and updates the embedded dnsmasq (v2.93+42), SQLite (v3.54.1) and the bundled TRE regex engine (current upstream master), again without the v7 work. The TRE update changes how some stored regex filters match, so this is a minor release rather than v6.8.1.

The dnsmasq update carries one change that is not upstream yet, the `blockdata_alloc()` fix from #3305, which is pending on dnsmasq-discuss.

### Improvements

- Regex matching is faster (#3315).
- `gravity.db` is only opened again when it changed on disk. This was most of FTL's CPU time while idle (#3323).
- Partial domain searches also find ABP-style list entries.
- With DNSSEC, dnsmasq keeps extra TCP slots for its own validation queries, so validation still works when clients use up the TCP connection limit.
- Control characters in logged configuration values are escaped (#3325).
- Bash completion for `pihole-FTL --config -t` and `-q` (#3339).
- `.diskused` works in `pihole-FTL sqlite3`.
- Quad9's unfiltered upstream is labelled as validating DNSSEC.

### Notable fixes

- DNSSEC, via dnsmasq: a heap out-of-bounds read in `zone_status()`, `SERVFAIL` for deeper wildcard answers (#3161) and lost pipelined TCP answers (#3167).
- Via dnsmasq: a heap out-of-bounds write in `blockdata_read()`, a DNS name buffer overflow and an off-by-one in the DHCPv6 FQDN option.
- Via dnsmasq: a TFTP caching error, an empty CNAME alias from a space before a comma, and a failed realloc in `poll_listen()`.
- Two config changes through the API at the same time could lose one of them (#3184).
- A `PATCH` of `webserver.api.excludeDomains` or `excludeClients` could free the array under a running Query Log or top list request (#3244).
- A TCP worker forked during a config write kept `pihole.toml.lock` held for up to 300 s, and every config write waited for it.
- The webserver could spin at 100% CPU and stop accepting connections when two listening sockets became ready at once (#2959, #3301).
- Via CivetWeb: a `HEAD` request to a Lua page or the error page got the body, a Teleporter upload with a space in its file name was refused, and an unsatisfiable `Range` got a 206 instead of a 416 (#3340).
- A crashed thread could leave FTL hanging instead of exiting, and webserver threads used the non-reentrant `getpwuid()`/`getgrgid()` (#3029).
- `/api/info/system` reported the host's load inside containers (#3267).
- `FTLCONF_` variables were ignored when FTL started without `pihole.toml`.
- A second `pihole-FTL` rewrote the config before noticing that FTL was already running.
- Without a password, a link to the dashboard from another site was answered with 403.
- Queries of DNS type 0 stored by FTL v5 were skipped on import.
- `misc.hide_dnsmasq_warn` and `misc.hide_connection_error` did not hide the warnings from `FTL.log` (#3003).
- A malformed password hash in `pihole.toml` leaked memory on every login attempt, and an app-password login counted twice against the rate limit (#3334).
- `pihole -g` started through the API inherited FTL's sockets and stopped when the client stopped reading (#3335).
- A client whose slot was reused during its name lookup got the old client's name (#3328).
- An RTC whose time could not be read was never set (#3332).
- `pihole-FTL --config -t` required a writable config (#3338), and two misleading log lines on a first start without `pihole.toml` (#3324).
- The reply to a duplicate query was logged as unknown, a shared-memory resize race, `pihole-FTL wait-for` missing lines, and undefined behaviour in the addinfo cache.

### Behaviour changes to be aware of

- Regex filters: an omitted lower bound (`{,n}`, `{,}`) now means `{0,n}` and `{0,}`. More than three nested approximate-matching groups are rejected, and so is a back-reference inside an unbounded repetition.
- `webserver.acl`: IPv4 entries now match IPv4 clients on every port, including dual-stack ones. IPv6 entries other than `::ffff:a.b.c.d` only match IPv6 clients, so `[::]/0` no longer admits IPv4 clients anywhere.
- App sessions without `webserver.api.app_sudo` and CLI sessions get a 403 from `GET /api/auth/sessions` and `DELETE /api/auth/session/{id}`. A session can still end itself with `DELETE /api/auth`.
- A password set with `pihole setpassword` or `pihole-FTL --config` while FTL is running is no longer overwritten by the next config change made through the web interface.
- `dns.cnameRecords` entries whose names are not valid domains, or whose TTL does not fit into an int, are rejected (#3256).
- A request with more than 64 headers is refused instead of losing the rest of them (#3340).
- `/api/info/system` answers with an error instead of zeros when the load averages cannot be read.
- `DELETE /api/dhcp/leases/{ip}` answers 503 instead of 400 when the resolver did not get to it in time (#3333).
- With `misc.readOnly`, a missing `pihole.toml` is still written.

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.8...v6.9

### v6.8 - 2026-10-17
Source: https://github.com/pi-hole/FTL/releases/tag/v6.8

<!-- Release notes generated using configuration in .github/release.yml at release/v6.8 -->

## Security

This release fixes the following security advisories (credit to the reporters named):

**High**
- [GHSA-2h7g-g549-hf74](https://github.com/pi-hole/FTL/security/advisories/GHSA-2h7g-g549-hf74) (CVSS 7.7): document root could be relocated via a Teleporter import or symlink. Reported by @abdoghazy2015 and @Jgarcg40.

**Medium**
- [GHSA-667h-gpmh-7gxc](https://github.com/pi-hole/FTL/security/advisories/GHSA-667h-gpmh-7gxc) (CVSS 6.5): contents of local files echoed when parsing a `file://` adlist. Reported by @Rakan78. Requires Core v6.5.
- [GHSA-v53r-4564-3449](https://github.com/pi-hole/FTL/security/advisories/GHSA-v53r-4564-3449) (CVSS 6.5, duplicate [GHSA-846w-3j3v-2hx8](https://github.com/pi-hole/FTL/security/advisories/GHSA-846w-3j3v-2hx8)): read-only app sessions could read password hashes and the TOTP secret. Reported by @Pedromdsn and @010011110.
- [GHSA-8fc6-q9x4-892v](https://github.com/pi-hole/FTL/security/advisories/GHSA-8fc6-q9x4-892v) (CVSS 5.9): out-of-bounds write in the API TXT buffer. Reported by @dagadjno.
- [GHSA-xj4x-gf2g-r6m7](https://github.com/pi-hole/FTL/security/advisories/GHSA-xj4x-gf2g-r6m7) (CVSS 4.2): EDNS(0) data leaking between clients' queries. Reported by @010011110.

**Low**
- [GHSA-322h-f873-hp54](https://github.com/pi-hole/FTL/security/advisories/GHSA-322h-f873-hp54): cross-site requests and DNS rebinding against a passwordless install. Reported by @ChrisLundquist.
- [GHSA-mqr7-j2p5-5495](https://github.com/pi-hole/FTL/security/advisories/GHSA-mqr7-j2p5-5495) (CVSS 2.7): crash on a malformed POSTed regex array. Reported by @010011110.
- [GHSA-v8mj-cqgw-63rj](https://github.com/pi-hole/FTL/security/advisories/GHSA-v8mj-cqgw-63rj) (CVSS 2.2): race when deleting a DHCP lease. Reported by @010011110.
- [GHSA-9828-2f2q-2c8v](https://github.com/pi-hole/FTL/security/advisories/GHSA-9828-2f2q-2c8v) (CVSS 2.2): crash when searching domains during a list reload. Reported by @010011110.

## What's Changed

This is a minor release rather than v6.7.2: there are enough visible behaviour changes that a patch version would undersell it. It backports the bug fixes that landed on `development` since v6.7.1 and updates the embedded dnsmasq (v2.93+30) and SQLite (v3.53.3).

### Improvements

- The live log is now stored as a ring buffer instead of moving the whole buffer for every new line, which costs far less CPU per cached answer.
- Internationalised domain names on lists are converted to punycode with libidn2 and block, instead of being rejected as invalid.
- Long-term statistics are grouped before joining the name tables (faster), and two unused in-memory indexes are gone, saving about 22 MB per million queries.

### Notable fixes

- Flushing the logs deleted the whole long-term history, not only the last 24 hours, and moved the graph a day into the future.
- Crashes with 257+ alias-clients, with a no-longer-forced `FTLCONF_` array, and with `database.DBinterval = 0`.
- Group and list changes not reaching a client until the next reload, stale forced replies, and missing EDE on the first block.
- A file path containing `+` (or any other printable ASCII) was reset to its default on start-up.
- An open redirect in the `.lp` compatibility redirect, and `/` ignoring `webserver.serve_all`.
- Pi-hole's own certificate for a custom `webserver.domain` was never renewed, and a domain longer than 64 characters ended up as an oversized CN.
- The empty-DS DNSSEC loop, via dnsmasq, plus its double-free and information disclosure fixes.
- An API session could enable `misc.readOnly` through a Teleporter archive, and `pihole.toml.lock` failed on NFS.
- Any LAN client could make FTL add a new PTR record for every spelling of its own address until a restart.
- The CLI password file and `pihole-tmp.db` were briefly or permanently readable by everyone.
- On ARM and RISC-V the MAC address of a new device was never looked up at query time, so its MAC-based groups only applied later.
- Raising `misc.privacylevel` at runtime did not cover domains and clients already seen, and an `ntp.sync.interval` above about 24.8 days made the NTP client sync back to back.
- DNS stalls on list reloads and rate limiting, GC double processing, lost queries at shutdown, and wrong long-term statistics.
- Old queries were never deleted from `pihole-FTL.db` on a host that restarts FTL at least once a day.
- `dhcp-discover` printed the DNSSL labels of Router Advertisements unescaped.
- Clients without a MAC address (e.g. a WireGuard peer) stayed in the default group until the next list reload, because the groups of a new client were resolved before its interface was known.
- The load check counted only the CPUs a container was limited to, while `/proc/loadavg` shows the host's load, so the long-term load warning fired spuriously and `/api/info/system` inflated the load percentage in LXC/Docker with fewer cores. FTL now counts all present host CPUs.
- `FTLCONF_files_log_ftl` was not used for log lines on early startup.

### Behaviour changes to be aware of

- Invalid values found in `pihole.toml` are rejected and reset to the default: `database.DBinterval` of 0, a `webserver.tls.cert` below the webroot, a non-base32 `webserver.api.totp_secret`, relative paths for files FTL writes, and a `files.tmp_db` that names another file Pi-hole keeps (e.g. `pihole-FTL.db`). A `webserver.api.maxHistory` above 86400 is reduced to 86400. A list (e.g. `dns.hosts`) now loses only its invalid entries instead of being reset as a whole.
- With `webserver.serve_all = false`, `/` under a host other than `webserver.domain` now returns a 404, so a custom `index.html` in the webroot no longer shows up at `http://<ip>/`. Behind a proxy that does not strip `webserver.paths.prefix`, the prefixed path returns a 404 as well.
- A renewed self-signed certificate comes with a new CA, so an imported `tls_ca.crt` has to be imported again.
- FTL no longer hands a symbolic link (e.g. `pihole-FTL.db` or `FTL.log` linked to another disk) to the `pihole` user, and warns about it on every start. Such a target has to be owned by `pihole` already.
- When FTL runs as root it only changes ownership or permissions of regular files directly in `/etc/pihole` and `/var/log/pihole`, and refuses a symbolic link as log file (including `files.log.dnsmasq`). Started as `pihole`, a linked log file keeps working.
- A blocking timer on an unchanged status now switches to the opposite mode when it expires.
- The host's own interfaces show up in the network table, and shutdown may wait up to 30 seconds for a busy database thread.
- dnsmasq adds the `option4:` syntax and DHCPv6 vendor classes.
- Changing `ntp.sync.interval` restarts FTL, `ntp.sync.count = 0` is rejected, and `POST /api/action/gravity` answers 409 while a run is in progress.
- Queries older than `database.maxDBdays` are deleted in the first night after a start, 10000 at a time. A database that kept growing will lose its whole backlog in the first night after the update.
- A v5 Teleporter import replaces the upstreams, reverse servers and excluded domains/clients instead of adding to them.

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.7.1...v6.8

### v6.7.1 - 2026-09-19
Source: https://github.com/pi-hole/FTL/releases/tag/v6.7.1

## Security Fixes

- [pi-hole/FTL/security/advisories/GHSA-2794-hrj8-5jg9](https://github.com/pi-hole/FTL/security/advisories/GHSA-2794-hrj8-5jg9) - Remote code execution and arbitrary file read via `webserver.advancedOpts` (High) reported by [keithlinneman](https://github.com/keithlinneman)
- [pi-hole/FTL/security/advisories/GHSA-ww5x-xx4x-qvjr](https://github.com/pi-hole/FTL/security/advisories/GHSA-ww5x-xx4x-qvjr) - Remote code execution via exec-capable options in `misc.dnsmasq_lines` (High) reported by [keithlinneman](https://github.com/keithlinneman)
- [pi-hole/FTL/security/advisories/GHSA-gx63-h4w6-f46g](https://github.com/pi-hole/FTL/security/advisories/GHSA-gx63-h4w6-f46g) - Configuration validators can be bypassed via Teleporter import, combined changes and document-root relocation (High)
- [pi-hole/FTL/security/advisories/GHSA-7997-2868-rjfg](https://github.com/pi-hole/FTL/security/advisories/GHSA-7997-2868-rjfg) - Stack buffer overflow in the blocked-answer path (Moderate) reported by [010011110](https://github.com/010011110)

## Behavior changes

- `misc.dnsmasq_lines` and `webserver.advancedOpts` can no longer be changed through the API or the web interface. They can still be set in `pihole.toml`, through environment variables and with `pihole-FTL --config`.
- Wrong-method API requests now return 405 with an `Allow` header, and `OPTIONS` names only the methods of the endpoint that fits the URI best.
- The `CAP_NET_RAW` startup warning is gone, dnsmasq reports it when it actually needs the capability.
- `database.maxDBdays` is an unsigned value now. A negative value kept the queries forever and is migrated to `4294967295`, which continues to do so.

## Fixes of note

- `pi.hole` and the local host name were answered with NODATA until restart once the interface cache went stale (#3050)
- An infinite loop in the dnsmasq config test when `debug.config` is enabled
- Webserver workers spinning at 100% CPU in the mbedTLS debug callback (#3106)
- Async-signal-safety in the real-time signal handler and the TCP worker terminator
- Query indices that went stale while the shared memory lock was released, and a domain lookup that gave up at once when a list change was being committed
- Database connection leaks and counter skew, gravity regex and search-term handling, config write races, API error paths and response correctness
- Memory-safety hardening in the netlink parsers, `get_api_string()`, `base64_decode_update()` and arp-scan

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.7...v6.7.1

### v6.7 - 2026-07-06
Source: https://github.com/pi-hole/FTL/releases/tag/v6.7

<!-- Release notes generated using configuration in .github/release.yml at master -->

## Security Fixes

- [pi-hole/FTL/security/advisories/GHSA-q6fm-xwxf-37r5](https://github.com/pi-hole/FTL/security/advisories/GHSA-q6fm-xwxf-37r5) — WebUI (& API) DoS via lack of rate limiting (High) reported by [rrobgill](https://github.com/rrobgill)
- [pi-hole/FTL/security/advisories/GHSA-w8cr-2cwg-92cg](https://github.com/pi-hole/FTL/security/advisories/GHSA-w8cr-2cwg-92cg) — Session expiration bypass (High) reported by [T0X1Cx](https://github.com/T0X1Cx)
- [pi-hole/FTL/security/advisories/GHSA-8j7w-m3cr-6q6x](https://github.com/pi-hole/FTL/security/advisories/GHSA-8j7w-m3cr-6q6x) — Remote Code Execution via CivetWeb configuration injection (High) reported by [SakusenSec](https://github.com/SakusenSec)
- [pi-hole/FTL/security/advisories/GHSA-g7v8-8q8f-hprp](https://github.com/pi-hole/FTL/security/advisories/GHSA-g7v8-8q8f-hprp) — Log injection in the access-log writer chaining to RCE via Lua-server-page evaluation (Moderate)
- [pi-hole/FTL/security/advisories/GHSA-r5vh-5q82-jg7q](https://github.com/pi-hole/FTL/security/advisories/GHSA-r5vh-5q82-jg7q) — CRLF injection / HTTP header injection via group name (Low) reported by [T0X1Cx](https://github.com/T0X1Cx)

## What's Changed
* Performance optimizations and bug fixes by @DL6ER in https://github.com/pi-hole/FTL/pull/2816
* fix: check NULL returns from strdup/calloc in rotate_files() by @jluzzi123 in https://github.com/pi-hole/FTL/pull/2875
* Make error messages more human friendly by @yubiuser in https://github.com/pi-hole/FTL/pull/2878
* Harden API/database races in civetweb and DB threads by @DL6ER in https://github.com/pi-hole/FTL/pull/2881
* Update embedded SQLite3 to v3.53.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2891
* Fix build on Fedora 44 by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2893
* macvendor: resolve sub-allocated blocks (MA-M/MA-S) via longest-prefix match by @RamSet in https://github.com/pi-hole/FTL/pull/2907
* Update embedded dnsmasq to v2.93 by @DL6ER in https://github.com/pi-hole/FTL/pull/2890
* fix OOB write in FTL_parse_pseudoheaders when optlen is 0 by @rdevshp in https://github.com/pi-hole/FTL/pull/2910
* Update a single text description "PRIVATE KEY" by @DoctorD90 in https://github.com/pi-hole/FTL/pull/2884
* add optional dnsmasq features to cmake by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2874
* Fix building on alpine 3.24 by @yubiuser in https://github.com/pi-hole/FTL/pull/2911
* Bats by @yubiuser in https://github.com/pi-hole/FTL/pull/2872
* Improve crash backtraces for non-reproducible faults by @DL6ER in https://github.com/pi-hole/FTL/pull/2880
* Fix gzip.c inflate_buffer CRC signed left shift undefined behavior by @rdevshp in https://github.com/pi-hole/FTL/pull/2916
* Fix for iCloud Private Relay zones by @DL6ER in https://github.com/pi-hole/FTL/pull/2919
* fix tar parsing by @rdevshp in https://github.com/pi-hole/FTL/pull/2914
* Allow using local `manuf`s to generate macvendor.db by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2918
* Use custom message for UNIQUE constraint error message by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2879
* Re-resolve client groups event-driven, drop periodic recheck by @DL6ER in https://github.com/pi-hole/FTL/pull/2922
* Guard against invalid gzip data in gzip.c inflate_buffer by @rdevshp in https://github.com/pi-hole/FTL/pull/2915
* Fix BATS test of no ERRORS in FTL.log to allow capturing the output by @yubiuser in https://github.com/pi-hole/FTL/pull/2927
* fix(cli): warn when --config cannot read pihole.toml (#2849) by @DL6ER in https://github.com/pi-hole/FTL/pull/2930
* fix(api-docs): correct three OpenAPI spec issues (#2867) by @DL6ER in https://github.com/pi-hole/FTL/pull/2929
* fix: avoid segfault in dnsmasq-test on unreadable config file by @DL6ER in https://github.com/pi-hole/FTL/pull/2928
* Fix prefix-match bug and improve fallthrough logging in redirect_root_handler by @slmingol in https://github.com/pi-hole/FTL/pull/2933
* Swap misaligned comments for domain-needed and expand-hosts. by @0xpsyduck in https://github.com/pi-hole/FTL/pull/2932
* Code review July 2026 by @DL6ER in https://github.com/pi-hole/FTL/pull/2935
* Pi-hole FTL v6.7 by @PromoFaux in https://github.com/pi-hole/FTL/pull/2936

## New Contributors
* @jluzzi123 made their first contribution in https://github.com/pi-hole/FTL/pull/2875
* @RamSet made their first contribution in https://github.com/pi-hole/FTL/pull/2907
* @rdevshp made their first contribution in https://github.com/pi-hole/FTL/pull/2910
* @DoctorD90 made their first contribution in https://github.com/pi-hole/FTL/pull/2884
* @slmingol made their first contribution in https://github.com/pi-hole/FTL/pull/2933
* @0xpsyduck made their first contribution in https://github.com/pi-hole/FTL/pull/2932

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6.2...v6.7

### v6.6.2 - 2026-05-11
Source: https://github.com/pi-hole/FTL/releases/tag/v6.6.2

# `dnsmasq` security update

This release imports six upstream dnsmasq security fixes, covering all publicly disclosed CVEs against the dnsmasq 2.92/2.93 line. Patches are taken verbatim from https://thekelleys.org.uk/dnsmasq/CVE/

## CVEs fixed

- **CVE-2026-2291** — Heap OOB write in `struct bigname`. The on-heap namebuffer was sized for the wire form of a domain name (`MAXDNAME`) rather than its escaped internal form (`MAXDNAME*2 + 1`). A remote peer that can send or answer DNS queries could cause a large out-of-bounds write on the heap. Reported by Andrew S. Fasano.

- **CVE-2026-4890** — DNSSEC denial of service via NSEC bitmap parsing.The window-iteration step omitted the 2-byte window header, so a crafted NSEC record with `bitmap_length == 0` produced an infinite loop and dnsmasq stopped answering queries. Reachable before RRSIG validation,so no valid signatures are required to trigger it. Reported by Royce M.

- **CVE-2026-4891** — DNSSEC crash via crafted RRSIG. A packet declaring an `rdlen` smaller than the fixed RRSIG header plus signer's name produced a negative signature length and a subsequent crash. Reported by Royce M.

- **CVE-2026-4892** — Privileged buffer overflow in the DHCP helper.When `--dhcp-script` is configured, hex-encoded DHCPv6 client identifiers (up to 65535 bytes) were written into a 5131-byte buffer in the root-privileged helper. Reported by Royce M.

- **CVE-2026-4893** — EDNS Client Subnet validation bypass. With`--add-subnet` enabled, `process_reply()` passed the OPT record length(~23 bytes) to `check_source()` instead of the packet length, causing every internal bounds check to fail and the validation routine to always return success. ECS source validation per RFC 7871 §9.2 was effectively disabled. Reported by Royce M.

- **CVE-2026-5172** — Heap OOB read in `extract_addresses()`. A mismatched RR `rdlen` allowed `extract_name()` to advance past the computed end of the record, underflowing the remaining-bytes calculation and producing a large OOB read with certain crash.Reported by Hugo Martinez Ray.

## Upgrade impact

All six fixes are minimal, self-contained changes to the embedded dnsmasq sources. No FTL-side configuration or API changes; users should see no observable behavior change beyond the closed vulnerabilities.

Fix dnsmasq CVE publications by @DL6ER in https://github.com/pi-hole/FTL/pull/2888

This furthermore indirectly fixes #2871 due to https://github.com/pi-hole/docker-base-images/pull/158


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6.1...v6.6.2

### v6.6.1 - 2026-04-24
Source: https://github.com/pi-hole/FTL/releases/tag/v6.6.1

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Add new `GET /api/config/_properties` endpoint by @DL6ER in https://github.com/pi-hole/FTL/pull/2356
* Fix thread-safety issues causing SIGSEGV under concurrent API load by @DL6ER in https://github.com/pi-hole/FTL/pull/2835
* fix: fix rare race condition for SHM strings in API handlers by @DL6ER in https://github.com/pi-hole/FTL/pull/2833
* Accept punycode domains that libidn2 rejects under IDNA2008 by @DL6ER in https://github.com/pi-hole/FTL/pull/2838
* Improve shutdown diagnostics to identify SIGTERM source by @DL6ER in https://github.com/pi-hole/FTL/pull/2839
* Resolve empty backtraces when addr2line is not installed by @DL6ER in https://github.com/pi-hole/FTL/pull/2831
* Improve thread-safety for concurrent API requests by @DL6ER in https://github.com/pi-hole/FTL/pull/2847
* Don't skip device lookup when resolver.macNames is disabled by @DL6ER in https://github.com/pi-hole/FTL/pull/2846
* Fix linker error when compiling w/o optimization by @aeolio in https://github.com/pi-hole/FTL/pull/2850
* Clarify `dns.blockESNI` wording by @darkexplosiveqwx in https://github.com/pi-hole/FTL/pull/2784
* Preserve log file path config when fopen fails by @DL6ER in https://github.com/pi-hole/FTL/pull/2834

## Security advisories
* https://github.com/pi-hole/pi-hole/security/advisories/GHSA-6w8x-p785-6pm4
  *  Fixed with : https://github.com/pi-hole/FTL/commit/88c569aa026d905d0066135bb71f36a13acf4bf4 and https://github.com/pi-hole/pi-hole/commit/7ccb8ddfb085479fa96e801886eb1cdbeaf3a720 
* https://github.com/pi-hole/FTL/security/advisories/GHSA-9cqv-839p-gpq2
  *  Fixed with : https://github.com/pi-hole/FTL/commit/0c46e4ec7fe57f762fce261625f2cf5d43806e6d

## New Contributors
* @darkexplosiveqwx made their first contribution in https://github.com/pi-hole/FTL/pull/2784

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.6...v6.6.1

### v6.6 - 2026-04-03
Source: https://github.com/pi-hole/FTL/releases/tag/v6.6

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Fix possible resolver issue on armv5tel by @DL6ER in https://github.com/pi-hole/FTL/pull/2781
* Introduce CMake options for optional dependencies by @aeolio in https://github.com/pi-hole/FTL/pull/2795
* Fix build without mbedtls [v2] by @aeolio in https://github.com/pi-hole/FTL/pull/2796
* Fix overTime data when database.DBimport = false by @DL6ER in https://github.com/pi-hole/FTL/pull/2788
* Fix cross-compilation issues w/ custom toolchain by @aeolio in https://github.com/pi-hole/FTL/pull/2797
* Add new option for controling name resolution via MAC address by @DL6ER in https://github.com/pi-hole/FTL/pull/2790
* Fix obtaining client groups by name by @DL6ER in https://github.com/pi-hole/FTL/pull/2791
* Ensure API sessions are restored before starting the HTTP server by @DL6ER in https://github.com/pi-hole/FTL/pull/2803
* Add form-action 'self' to Content-Security-Policy by @yubiuser in https://github.com/pi-hole/FTL/pull/2804
* Add query_frequency to /padd endpoint by @yubiuser in https://github.com/pi-hole/FTL/pull/2806
* Guard query-count counters against unsigned underflow by @DL6ER in https://github.com/pi-hole/FTL/pull/2815
* Add universal crash backtrace via _Unwind_Backtrace by @DL6ER in https://github.com/pi-hole/FTL/pull/2811
* config: show totp_secret presence in CLI output by @DL6ER in https://github.com/pi-hole/FTL/pull/2813
* Fix client count inflation for rate-limited queries by @DL6ER in https://github.com/pi-hole/FTL/pull/2814
* Fix stack buffer overflow in get_process_name() by @DL6ER in https://github.com/pi-hole/FTL/pull/2821
* Do not restart FTL while `pihole -g` is still ongoing by @DL6ER in https://github.com/pi-hole/FTL/pull/2419

## Security Advisories
* [GHSA-r7g8-3fj7-m5qq - Authorization bypass: CLI API sessions can import Teleporter archives and modify configuration](https://github.com/pi-hole/FTL/security/advisories/GHSA-r7g8-3fj7-m5qq) reported by @mzalzahrani
* Remote Code Execution (RCE) via Newline Injection in Multiple Configuration Parameters reported by @T0X1Cx
	* [pi-hole/FTL/security/advisories/GHSA-vfmq-jrx3-wv3c](https://github.com/pi-hole/FTL/security/advisories/GHSA-vfmq-jrx3-wv3c)
	* [pi-hole/FTL/security/advisories/GHSA-wxhv-w77q-6qwp](https://github.com/pi-hole/FTL/security/advisories/GHSA-wxhv-w77q-6qwp)
	* [pi-hole/FTL/security/advisories/GHSA-28g5-gg88-wh5m](https://github.com/pi-hole/FTL/security/advisories/GHSA-28g5-gg88-wh5m)
	* [pi-hole/FTL/security/advisories/GHSA-fqv2-qhfh-ghcj](https://github.com/pi-hole/FTL/security/advisories/GHSA-fqv2-qhfh-ghcj)
	* [pi-hole/FTL/security/advisories/GHSA-23w8-7333-p9fj](https://github.com/pi-hole/FTL/security/advisories/GHSA-23w8-7333-p9fj)

## New Contributors
* @aeolio made their first contribution in https://github.com/pi-hole/FTL/pull/2795

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.5...v6.6

### v6.5 - 2026-02-17
Source: https://github.com/pi-hole/FTL/releases/tag/v6.5

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Tweak undocumented wait-for option subtly by @DL6ER in https://github.com/pi-hole/FTL/pull/2707
* update gravity - improve domain validation processing speed by @rrobgill in https://github.com/pi-hole/FTL/pull/2710
* Update embedded SQLite3 to 3.51.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2731
* Update embedded dnsmasq to 2.92rc1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2730
* Fix documentation - Do not use equal sign with `pihole-FTL --config` command by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2736
* Add dns.cache.rrtype by @Manakuremati in https://github.com/pi-hole/FTL/pull/2740
* Enhancements to the documentation markdown generator by @PromoFaux in https://github.com/pi-hole/FTL/pull/2741
* Network Overview - obtain MAC and hostname from dhcp.leases by @rrobgill in https://github.com/pi-hole/FTL/pull/2727
* fix: make `get_domains` parameters optional by @tien in https://github.com/pi-hole/FTL/pull/2278
* Escape unprintable characters in invalid host names by @DL6ER in https://github.com/pi-hole/FTL/pull/2601
* Implement better allOf handling in API verifier by @DL6ER in https://github.com/pi-hole/FTL/pull/2745
* Update build containers to Alpine 3.23 by @DL6ER in https://github.com/pi-hole/FTL/pull/2743
* Add option to hide network connection errors by @DL6ER in https://github.com/pi-hole/FTL/pull/2749
* Harden default Content Security Policy (CSP) by @Erasure5959 in https://github.com/pi-hole/FTL/pull/2754
* Fix computation of NTP server's root delay by @DL6ER in https://github.com/pi-hole/FTL/pull/2760
* Teleporter: Fix for custom gravity.db path by @DL6ER in https://github.com/pi-hole/FTL/pull/2758
* Upgrade embedded Lua to 5.5 by @DL6ER in https://github.com/pi-hole/FTL/pull/2626
* Add missing [forwarded] property in GET /api/history/database by @DL6ER in https://github.com/pi-hole/FTL/pull/2750
* Update SQLite3 to 3.51.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2761
* Low-memory hardware optimizations by @DL6ER in https://github.com/pi-hole/FTL/pull/2757
* Reduce startup delay by @DL6ER in https://github.com/pi-hole/FTL/pull/2725
* home.arpa and internal TLDs may be non-local without revServer by @DL6ER in https://github.com/pi-hole/FTL/pull/2772

## New Contributors
* @Erasure5959 made their first contribution in https://github.com/pi-hole/FTL/pull/2754

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.4.1...v6.5

### v6.4.1 - 2025-11-27
Source: https://github.com/pi-hole/FTL/releases/tag/v6.4.1

Nothing to see here - accidentally tagged the wrong commit for the big 6.4 release. Content is exactly the same as v6.4


<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Fix API specs and example for dns.upstreams in config.yaml by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2696
* gravity update - silently discard unicode BOM if present by @rrobgill in https://github.com/pi-hole/FTL/pull/2702
* Update embedded SQLite to 3.51.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2704
* Get earliest query timestamp from database by @PromoFaux in https://github.com/pi-hole/FTL/pull/2706
* Increase buffer length for query string by @mwoolweaver in https://github.com/pi-hole/FTL/pull/2709
* Reduce DNS resolver locking during database interaction by @DL6ER in https://github.com/pi-hole/FTL/pull/2700
* Make colour output optional in streaming gravity API call by @PromoFaux in https://github.com/pi-hole/FTL/pull/2718
* api/dhcp/leases Allow for hwaddr > 48 bits by @rrobgill in https://github.com/pi-hole/FTL/pull/2724
* Add rate-limiting for TOTP validation by @DL6ER in https://github.com/pi-hole/FTL/pull/2719
* Implement simple partial matching for regex in /api/search/{domain} by @DL6ER in https://github.com/pi-hole/FTL/pull/2705
* Performance optimizations: string processing, memory management, and compiler flags by @Copilot in https://github.com/pi-hole/FTL/pull/2571
* Fix authentication redirect when webhome is / (fixes #2518) by @averyvigolo in https://github.com/pi-hole/FTL/pull/2610
* Reduce database locking and add timing debug setting by @DL6ER in https://github.com/pi-hole/FTL/pull/2688

## New Contributors
* @mwoolweaver made their first contribution in https://github.com/pi-hole/FTL/pull/2709
* @Copilot made their first contribution in https://github.com/pi-hole/FTL/pull/2571
* @averyvigolo made their first contribution in https://github.com/pi-hole/FTL/pull/2610

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.3...v6.4.1

### v6.4 - 2025-11-27
Source: https://github.com/pi-hole/FTL/releases/tag/v6.4

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Fix API specs and example for dns.upstreams in config.yaml by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2696
* gravity update - silently discard unicode BOM if present by @rrobgill in https://github.com/pi-hole/FTL/pull/2702
* Update embedded SQLite to 3.51.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2704
* Get earliest query timestamp from database by @PromoFaux in https://github.com/pi-hole/FTL/pull/2706
* Increase buffer length for query string by @mwoolweaver in https://github.com/pi-hole/FTL/pull/2709
* Reduce DNS resolver locking during database interaction by @DL6ER in https://github.com/pi-hole/FTL/pull/2700
* Make colour output optional in streaming gravity API call by @PromoFaux in https://github.com/pi-hole/FTL/pull/2718
* api/dhcp/leases Allow for hwaddr > 48 bits by @rrobgill in https://github.com/pi-hole/FTL/pull/2724
* Add rate-limiting for TOTP validation by @DL6ER in https://github.com/pi-hole/FTL/pull/2719
* Implement simple partial matching for regex in /api/search/{domain} by @DL6ER in https://github.com/pi-hole/FTL/pull/2705
* Performance optimizations: string processing, memory management, and compiler flags by @Copilot in https://github.com/pi-hole/FTL/pull/2571
* Fix authentication redirect when webhome is / (fixes #2518) by @averyvigolo in https://github.com/pi-hole/FTL/pull/2610
* Reduce database locking and add timing debug setting by @DL6ER in https://github.com/pi-hole/FTL/pull/2688

## New Contributors
* @mwoolweaver made their first contribution in https://github.com/pi-hole/FTL/pull/2709
* @Copilot made their first contribution in https://github.com/pi-hole/FTL/pull/2571
* @averyvigolo made their first contribution in https://github.com/pi-hole/FTL/pull/2610

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.3...v6.4

### v6.3.3 - 2025-11-04
Source: https://github.com/pi-hole/FTL/releases/tag/v6.3.3

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix crash in NTP error handling code by @DL6ER in https://github.com/pi-hole/FTL/pull/2684
* Add validation for ntp.sync.server by @DL6ER in https://github.com/pi-hole/FTL/pull/2667
* Be more explicit about required path and query parameters for list manipulation by @yubiuser in https://github.com/pi-hole/FTL/pull/2689
* Pi-hole FTL v6.3.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2693


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.2...v6.3.3

### v6.3.2 - 2025-10-28
Source: https://github.com/pi-hole/FTL/releases/tag/v6.3.2

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix pihole.format_path() memory handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2675


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3.1...v6.3.2

### v6.3.1 - 2025-10-27
Source: https://github.com/pi-hole/FTL/releases/tag/v6.3.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix pihole.format_path(string) modifying string in-place by @DL6ER in https://github.com/pi-hole/FTL/pull/2661
* Do not try to renew certificate that is not used by @DL6ER in https://github.com/pi-hole/FTL/pull/2666
* Replace dots with underscores when creating env var examples by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2669
* Grammar corrections in documentation by @alexxroche in https://github.com/pi-hole/FTL/pull/2670
* Add new config option for hiding some warnings from diagnosis system by @DL6ER in https://github.com/pi-hole/FTL/pull/2657

## New Contributors
* @alexxroche made their first contribution in https://github.com/pi-hole/FTL/pull/2670

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.3...v6.3.1

### v6.3 - 2025-10-25
Source: https://github.com/pi-hole/FTL/releases/tag/v6.3

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Tests - fix PTR test by @rrobgill in https://github.com/pi-hole/FTL/pull/2516
* Reply to address queries in .localhost domain (RFC6171) by @rrobgill in https://github.com/pi-hole/FTL/pull/2517
* dhcp-discover: Fix string processing by @rrobgill in https://github.com/pi-hole/FTL/pull/2519
* [RFC] Prevent .internal queries from being upstreamed. Draft draft-davies-internal-tld-03 by @Tooa in https://github.com/pi-hole/FTL/pull/2474
* Add dns.localise by @Manakuremati in https://github.com/pi-hole/FTL/pull/2524
* Webserver: Allow webhome to be root by @rrobgill in https://github.com/pi-hole/FTL/pull/2521
* api/network Avoid NULL string comparison logspam by @rrobgill in https://github.com/pi-hole/FTL/pull/2526
* request_info.is_authenticated needs to be initialized explicitly with… by @DL6ER in https://github.com/pi-hole/FTL/pull/2533
* Allow forcing color in CLI output by @DL6ER in https://github.com/pi-hole/FTL/pull/2538
* Simplify CI build by removing the composite action by @yubiuser in https://github.com/pi-hole/FTL/pull/2511
* Rename flushing arp > flushing network by @yubiuser in https://github.com/pi-hole/FTL/pull/2541
* Update embedded SQLite3 engine to 3.50.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2544
* Add `pihole-FTL create-default-config` option and use it to upload `pihole.toml` to `ftl.pi-hole.net` by @yubiuser in https://github.com/pi-hole/FTL/pull/2540
* Allow low-level header manipulation from Lua pages by @DL6ER in https://github.com/pi-hole/FTL/pull/2535
* Fix foreign fork PRs by @DL6ER in https://github.com/pi-hole/FTL/pull/2543
* Update package-lock.json to fix npm vuln by @XhmikosR in https://github.com/pi-hole/FTL/pull/2555
* Update rapidoc to v9.3.8 by @XhmikosR in https://github.com/pi-hole/FTL/pull/2556
* Add missing 'took' fields to API spec response examples by @tsutsu3 in https://github.com/pi-hole/FTL/pull/2466
* Remove domain type from domainNeeded help text by @yubiuser in https://github.com/pi-hole/FTL/pull/2564
* Update embedded dnsmasq to v2.92test16 by @DL6ER in https://github.com/pi-hole/FTL/pull/2570
* Config typo correction by @rrobgill in https://github.com/pi-hole/FTL/pull/2572
* Support IPv6 in the DHCP API by @DL6ER in https://github.com/pi-hole/FTL/pull/2554
* Add sigrtmin option by @jacklul in https://github.com/pi-hole/FTL/pull/2574
* NTP ipv6 crash fix - ntp reply & logging by @rrobgill in https://github.com/pi-hole/FTL/pull/2569
* Add 'never-stale' to stale issue exempt lable list by @yubiuser in https://github.com/pi-hole/FTL/pull/2578
* Upgrade TOML library to tomlc17 by @DL6ER in https://github.com/pi-hole/FTL/pull/2579
* Add warning to the config markdown by @yubiuser in https://github.com/pi-hole/FTL/pull/2580
* Automatically detect DNS interface when empty in pihole.toml by @DL6ER in https://github.com/pi-hole/FTL/pull/2456
* Make type a required parameter for PUT and DELETE /lists by @DL6ER in https://github.com/pi-hole/FTL/pull/2530
* Update embedded SQLite3 to 3.50.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2576
* Remove remaining traces of ARP flush by @yubiuser in https://github.com/pi-hole/FTL/pull/2545
* Improve CNAME behavior of pi.hole by @DL6ER in https://github.com/pi-hole/FTL/pull/2585
* Add colors to the --config output by @DL6ER in https://github.com/pi-hole/FTL/pull/2584
* fix: change type of disk parameter for GET /queries by @ninjack-dev in https://github.com/pi-hole/FTL/pull/2589
* Improve default CSP headers by @DL6ER in https://github.com/pi-hole/FTL/pull/2575
* Improve already running detection by @DL6ER in https://github.com/pi-hole/FTL/pull/2591
* Update embedded SQLite3 to 3.50.4 by @DL6ER in https://github.com/pi-hole/FTL/pull/2592
* Fix debug output association by @DL6ER in https://github.com/pi-hole/FTL/pull/2594
* Fix FTL running behing reverse-proxy with prefix by @DL6ER in https://github.com/pi-hole/FTL/pull/2595
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2587
* Implement netlink ARP cache handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2600
* Add autocomplete feature by @DL6ER in https://github.com/pi-hole/FTL/pull/2593
* Update embedded dnsmasq to v2.92test19 by @DL6ER in https://github.com/pi-hole/FTL/pull/2603
* Fix `dns.interface` comment by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2597
* Fix logic in automatic interface determination (when dns.interface = "") by @DL6ER in https://github.com/pi-hole/FTL/pull/2607
* Fix default value autocomplete suggestions by @DL6ER in https://github.com/pi-hole/FTL/pull/2609
* Update dnsmasq to v2.92test21 by @DL6ER in https://github.com/pi-hole/FTL/pull/2614
* Fix cache-optimizer queries in Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/2619
* Update embedded CivetWeb by @DL6ER in https://github.com/pi-hole/FTL/pull/2621
* Do not set domainname when the kernel replies with "(none)" by @DL6ER in https://github.com/pi-hole/FTL/pull/2620
* Fix `dns.hosts` help text to show multiple hostnames per IP are allowed by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2623
* Improve memory handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2617
* Pin github actions to SHA by @yubiuser in https://github.com/pi-hole/FTL/pull/2615
* Bump the github_action-dependencies group across 1 directory with 6 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2628
* Be more gracefully when validating dns_hosts by @yubiuser in https://github.com/pi-hole/FTL/pull/2624
* Implement automatic TLS/SSL certificate renewals by @DL6ER in https://github.com/pi-hole/FTL/pull/2463
* Fix HOSTS file rotation test  which was hiding in fast runners by @yubiuser in https://github.com/pi-hole/FTL/pull/2630
* Suggest IP addresses instead of names for upstream by @DL6ER in https://github.com/pi-hole/FTL/pull/2444
* Make restarting optional in API config endpoints by @DL6ER in https://github.com/pi-hole/FTL/pull/2632
* Ensure queries with ID 0 are stored to the long-term queries database by @DL6ER in https://github.com/pi-hole/FTL/pull/2633
* Ensure we can log until the very end by @DL6ER in https://github.com/pi-hole/FTL/pull/2634
* Bump github/codeql-action from 3.30.3 to 3.30.5 in the github_action-dependencies group across 1 directory by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2636
* Fix long-term database insertion by @DL6ER in https://github.com/pi-hole/FTL/pull/2583
* Add webserver.advancedOpts by @DL6ER in https://github.com/pi-hole/FTL/pull/2635
* Add new dns.domain.local and rename dns.domain -> dns.domain.name by @DL6ER in https://github.com/pi-hole/FTL/pull/2531
* Bump the github_action-dependencies group across 1 directory with 3 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2641
* Allow escaping special single-character wildcard "_" when doing partial matching by @DL6ER in https://github.com/pi-hole/FTL/pull/2550
* Expose both total and enabled for gravity tables by @DL6ER in https://github.com/pi-hole/FTL/pull/2177
* Improve gravity database resilience by @DL6ER in https://github.com/pi-hole/FTL/pull/2605
* Add custom SQLite busy callback by @DL6ER in https://github.com/pi-hole/FTL/pull/2602
* Add %MEM and %CPU of FTL to GET info/system by @DL6ER in https://github.com/pi-hole/FTL/pull/2645
* Try to load system load averages from /proc/loadavg first by @tpjanssen in https://github.com/pi-hole/FTL/pull/2644
* Fix database busy handler initialization by @DL6ER in https://github.com/pi-hole/FTL/pull/2646
* Fix POST /lists example by @DL6ER in https://github.com/pi-hole/FTL/pull/2649
* Improve CPU utilization reporting by @DL6ER in https://github.com/pi-hole/FTL/pull/2647
* Bump the github_action-dependencies group across 1 directory with 2 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2651
* Implement selection of TLS ciphers for mbedtls by @DL6ER in https://github.com/pi-hole/FTL/pull/2638
* Bump the github_action-dependencies group across 1 directory with 3 updates by @dependabot[bot] in https://github.com/pi-hole/FTL/pull/2654

## New Contributors
* @Tooa made their first contribution in https://github.com/pi-hole/FTL/pull/2474
* @Manakuremati made their first contribution in https://github.com/pi-hole/FTL/pull/2524
* @ninjack-dev made their first contribution in https://github.com/pi-hole/FTL/pull/2589
* @tpjanssen made their first contribution in https://github.com/pi-hole/FTL/pull/2644

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.2.3...v6.3

### v6.2.3 - 2025-06-10
Source: https://github.com/pi-hole/FTL/releases/tag/v6.2.3

<!-- Release notes generated using configuration in .github/release.yml at development -->

This patch release contains fixes for almost all reported bugs (most importantly, it fixes a logging regression where types are missing from `pihole.log` as well as a crash in `filter_servers()` deep down in `dnsmasq` code). There is one remaining issue about the behavior of `server=/example.com/1.2.3.4` having changed which we are still working on with the maintainers of `dnsmasq`.

## What's Changed
* Relax the session cookie from `SameSite=Strict` to `Lax` by @DL6ER in https://github.com/pi-hole/FTL/pull/2471
* Run dependabot also on composite actions by @yubiuser in https://github.com/pi-hole/FTL/pull/2502
* Speedup build and test by running RISCV on ARM64 by @yubiuser in https://github.com/pi-hole/FTL/pull/2501
* Remove pullapprove.yml by @yubiuser in https://github.com/pi-hole/FTL/pull/2499
* ntp : ignore client version, always return a v4 packet by @rrobgill in https://github.com/pi-hole/FTL/pull/2505
* Store intermediate CNAME domain pointers in DNS cache by @DL6ER in https://github.com/pi-hole/FTL/pull/2461
* Allow unauthenticated access to non-admin LUA pages by @DL6ER in https://github.com/pi-hole/FTL/pull/2503
* Simplify CI build process by @DL6ER in https://github.com/pi-hole/FTL/pull/2507
* Get latest dnsmasq updates by @DL6ER in https://github.com/pi-hole/FTL/pull/2509
* Split FTL build and test on GHA by @yubiuser in #2498

### v6.2.2 - 2025-06-05
Source: https://github.com/pi-hole/FTL/releases/tag/v6.2.2

This release addresses crashes reported in #2473 #2475 #2481 and friends.

## What's Changed
* Update build containers to [Alpine 3.22](https://www.alpinelinux.org/posts/Alpine-3.22.0-released.html) by @DL6ER in https://github.com/pi-hole/FTL/pull/2477
* Update dnsmasq to 2.92test11(-1) by @DL6ER in https://github.com/pi-hole/FTL/pull/2486
* Update dnsmasq to 2.92test11 by @DL6ER in https://github.com/pi-hole/FTL/pull/2489
* Revert the SQLite update to 3.50.0 as it is causing crashes for users by @DL6ER in https://github.com/pi-hole/FTL/pull/2488
* Update Lua to 5.4.8 (bugfix) by @DL6ER in https://github.com/pi-hole/FTL/pull/2491
* Fix typos in misc config settings by @rrobgill in #2485 
* Display invalid character and offset correctly in hostname diagnosis  by @rrobgill in #2484 



**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.2...v6.2.2

### v6.2.1 - 2025-06-02
Source: https://github.com/pi-hole/FTL/releases/tag/v6.2.1

<!-- Release notes generated using configuration in .github/release.yml at master -->



**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.2...v6.2.1

### v6.2 - 2025-05-30
Source: https://github.com/pi-hole/FTL/releases/tag/v6.2

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Fix minor spelling mistake in API docs by @PromoFaux in https://github.com/pi-hole/FTL/pull/2399
* fix: batch request body spec by @tien in https://github.com/pi-hole/FTL/pull/2389
* fix: make `getAuth` security optional by @tien in https://github.com/pi-hole/FTL/pull/2388
* fix: incorrect session field requirements by @tien in https://github.com/pi-hole/FTL/pull/2387
* Add privacy_level to /padd endpoint by @yubiuser in https://github.com/pi-hole/FTL/pull/2402
* Parameter is called length not n in GET /queries by @DL6ER in https://github.com/pi-hole/FTL/pull/2407
* Fix duplicate web port information output in FTL startup by @PromoFaux in https://github.com/pi-hole/FTL/pull/2410
* Fix logfile warning port length truncation (bug #2408) by @rrobgill in https://github.com/pi-hole/FTL/pull/2409
* Remove dns.watch from upstream DNS server list by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2411
* Prevent home.arpa queries from being upstreamed. RFC 8375 by @rrobgill in https://github.com/pi-hole/FTL/pull/2405
* Fix redirecting when redirecting from /admin/ to /admin/login and back by @DL6ER in https://github.com/pi-hole/FTL/pull/2415
* Move manual filtering to FTLs file parsing by @DL6ER in https://github.com/pi-hole/FTL/pull/2381
* Various small fixes by @DL6ER in https://github.com/pi-hole/FTL/pull/2392
* Update embedded dnsmasq to v2.92test2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2417
* Fix signedness error in the NTP total round-trip delay calculation by @DL6ER in https://github.com/pi-hole/FTL/pull/2420
* Use webhome variable also on the API documentation page by @DL6ER in https://github.com/pi-hole/FTL/pull/2406
* Report RFC6598 shared address space as "Carrier-Grade NAT" by @rrobgill in https://github.com/pi-hole/FTL/pull/2423
* Fix mishanding of CONF_UINT16 config options by @shawnanastasio in https://github.com/pi-hole/FTL/pull/2426
* Feature/fix yocto cross build by @rehsack in https://github.com/pi-hole/FTL/pull/2425
* Update embedded civetweb by @DL6ER in https://github.com/pi-hole/FTL/pull/2428
* Check for existing NTP client when starting FTL by @DL6ER in https://github.com/pi-hole/FTL/pull/2416
* Validate received NTP packets for version and server synchronisation by @rrobgill in https://github.com/pi-hole/FTL/pull/2431
* Use CODEOWNERS instead of deprecated dependbot/reviewers by @yubiuser in https://github.com/pi-hole/FTL/pull/2437
* Modify how we use xxd to compile assets into the FTL binary by @DL6ER in https://github.com/pi-hole/FTL/pull/2446
* Update dnsmasq to v2.91test5 by @DL6ER in https://github.com/pi-hole/FTL/pull/2433
* Update embedded SQLite3 to 3.49.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2447
* Gravity: support for arbitrary HOSTS-like list formats by @DL6ER in https://github.com/pi-hole/FTL/pull/2439
* Set dns.interface to eth0 by default by @yubiuser in https://github.com/pi-hole/FTL/pull/2448
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2457
* Adjust write_to_file function to include the CA certificate by @nathansmeal in https://github.com/pi-hole/FTL/pull/2465
* Update SQLite to 3.50.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2469

## New Contributors
* @tien made their first contribution in https://github.com/pi-hole/FTL/pull/2389
* @shawnanastasio made their first contribution in https://github.com/pi-hole/FTL/pull/2426
* @rehsack made their first contribution in https://github.com/pi-hole/FTL/pull/2425
* @nathansmeal made their first contribution in https://github.com/pi-hole/FTL/pull/2465

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.1...v6.2

### v6.1 - 2025-03-30
Source: https://github.com/pi-hole/FTL/releases/tag/v6.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* The domain pi.hole should be fully local by @DL6ER in https://github.com/pi-hole/FTL/pull/2331
* Add total CPU % to /info/system endpoint by @DL6ER in https://github.com/pi-hole/FTL/pull/2297
* Do not read empty values from versions file. Use null instead by @DL6ER in https://github.com/pi-hole/FTL/pull/2335
* Ensure proper shutdown when crashing in a thread by @DL6ER in https://github.com/pi-hole/FTL/pull/2332
* README.md: switch to the SVG logos by @XhmikosR in https://github.com/pi-hole/FTL/pull/2344
* Allow newlines in env vars as separator by @DL6ER in https://github.com/pi-hole/FTL/pull/2346
* Update npm dependencies by @XhmikosR in https://github.com/pi-hole/FTL/pull/2342
* Fix unlocking warning in /api/history/clients by @DL6ER in https://github.com/pi-hole/FTL/pull/2351
* Increase restrictions on POST /api/teleporter by @DL6ER in https://github.com/pi-hole/FTL/pull/2352
* Use keep-alive by @DL6ER in https://github.com/pi-hole/FTL/pull/2357
* Change default file serving behavior **possibly breaking** by @DL6ER in https://github.com/pi-hole/FTL/pull/2355
* Add new special permitted upstream filter for Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/2345
* Fix typo in json_macros.h for HTTP Status Code body return check by @Gabriel-H4 in https://github.com/pi-hole/FTL/pull/2338
* API validation: update CI by @XhmikosR in https://github.com/pi-hole/FTL/pull/2341
* Do not overwrite externally given MAKEFLAGS if set by @DL6ER in https://github.com/pi-hole/FTL/pull/2360
* Default-off 0x20 encoding by @DL6ER in https://github.com/pi-hole/FTL/pull/2365
* Simplify overTime processing by @DL6ER in https://github.com/pi-hole/FTL/pull/2353
* Tweak API documentation for /docs by @DL6ER in https://github.com/pi-hole/FTL/pull/2337
* Add Discovery of Designated Resolvers special zone blocking by @DL6ER in https://github.com/pi-hole/FTL/pull/2315
* Still save clients when database.maxDBdays is 0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2367
* Add new Lua function pihole.format_path() by @DL6ER in https://github.com/pi-hole/FTL/pull/2370
* Do not update webserver.threads in-place by @DL6ER in https://github.com/pi-hole/FTL/pull/2368
* Update embedded dnsmasq to v2.91rc6 by @DL6ER in https://github.com/pi-hole/FTL/pull/2374
* Also set Expires= property for deleted cookies by @DL6ER in https://github.com/pi-hole/FTL/pull/2336
* Fix docs for lists batchDelete by @DL6ER in https://github.com/pi-hole/FTL/pull/2379
* Update dnsmasq tag to 2.91 by @DL6ER in https://github.com/pi-hole/FTL/pull/2380
* Allow prefix multiplexing behind reverse proxy by @DL6ER in https://github.com/pi-hole/FTL/pull/2319
* NTP - Provide correct stratum to clients by @rrobgill in https://github.com/pi-hole/FTL/pull/2386
* Set X-DNS-Prefetch-Control header by @yubiuser in https://github.com/pi-hole/FTL/pull/2396

## New Contributors
* @XhmikosR made their first contribution in https://github.com/pi-hole/FTL/pull/2344
* @Gabriel-H4 made their first contribution in https://github.com/pi-hole/FTL/pull/2338

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.4...v6.1

### v6.0.4 - 2025-03-04
Source: https://github.com/pi-hole/FTL/releases/tag/v6.0.4

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Add webhome validator by @DL6ER in https://github.com/pi-hole/FTL/pull/2276
* Also validate env variables by @DL6ER in https://github.com/pi-hole/FTL/pull/2294
* Prevent crash on failure to source secure randomness by @DL6ER in https://github.com/pi-hole/FTL/pull/2300
* Update embedded CivetWeb by @DL6ER in https://github.com/pi-hole/FTL/pull/2312
* Change default value of webserver.threads to 50 by @DL6ER in https://github.com/pi-hole/FTL/pull/2305
* Avoid CivetWeb crash if no optional port could be bound by @DL6ER in https://github.com/pi-hole/FTL/pull/2313
* Empty DHCP range is valid by @DL6ER in https://github.com/pi-hole/FTL/pull/2314
* Undo optimization attempts for sqlite3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2321
* Fix first-time IPv6 client name resolution by @DL6ER in https://github.com/pi-hole/FTL/pull/2310
* Fix API_EXCLUDE_DOMAINS migration by @DL6ER in https://github.com/pi-hole/FTL/pull/2311
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2323
* Tweak misc.etc_dnsmasq_d help text and scope - only read *.conf files by @DL6ER in https://github.com/pi-hole/FTL/pull/2309
* Increase niceness of CivetWeb threads by @DL6ER in https://github.com/pi-hole/FTL/pull/2326


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.3...v6.0.4

### v6.0.3 - 2025-02-28
Source: https://github.com/pi-hole/FTL/releases/tag/v6.0.3

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Do not try to migrate setupVars.conf if it does not exist. by @DL6ER in https://github.com/pi-hole/FTL/pull/2238
* Fix CLI command for non-local API configuration by @DL6ER in https://github.com/pi-hole/FTL/pull/2233
* Clarify the role of dns.domain outside of the DHCP context  by @DL6ER in https://github.com/pi-hole/FTL/pull/2239
* Reduce log level for web requests by @bennettmsherman in https://github.com/pi-hole/FTL/pull/2244
* Improve secure randomness generation by @DL6ER in https://github.com/pi-hole/FTL/pull/2240
* Fix typo in dns.showDNSSEC text description by @DL6ER in https://github.com/pi-hole/FTL/pull/2246
* Allow tabs in dns.hosts by @DL6ER in https://github.com/pi-hole/FTL/pull/2247
* Also make <domain> optional in the setupVars.conf migration process by @DL6ER in https://github.com/pi-hole/FTL/pull/2248
* Tweak CHAOS TXT local.api.ftl by @DL6ER in https://github.com/pi-hole/FTL/pull/2254
* Make additional_headers configurable by @DL6ER in https://github.com/pi-hole/FTL/pull/2236
* Fix DNS_BOGUS_PRIV and QUERY_LOGGING migration by @MichaIng in https://github.com/pi-hole/FTL/pull/2264
* Rate-limit internal NTP server by @DL6ER in https://github.com/pi-hole/FTL/pull/2258
* Prevent duplicated entries on successive v5 Teleporter importing by @DL6ER in https://github.com/pi-hole/FTL/pull/2265
* Update config/env.c to accept conventional environment variables in a… by @iain-henderson in https://github.com/pi-hole/FTL/pull/2256
* We should not send any content for HTTP codes 1xx, 204 and 304 by @DL6ER in https://github.com/pi-hole/FTL/pull/2272
* Fix DHCP_LEASETIME migration by @DL6ER in https://github.com/pi-hole/FTL/pull/2271
* Print values of env vars if they are invalid by @DL6ER in https://github.com/pi-hole/FTL/pull/2273
* Fix webserver.api.maxHistory usage in API by @DL6ER in https://github.com/pi-hole/FTL/pull/2275
* Fix typo in dns option descriptions by @rrobgill in https://github.com/pi-hole/FTL/pull/2280
* Follow-up on #2275 by @DL6ER in https://github.com/pi-hole/FTL/pull/2285
* Restart FTL on change of webserver.threads by @DL6ER in https://github.com/pi-hole/FTL/pull/2295
* Fix off-by-one in wildcard SAN checking by @DL6ER in https://github.com/pi-hole/FTL/pull/2293
* Fix status codes and response messages for PUT in API docs by @tsutsu3 in https://github.com/pi-hole/FTL/pull/2291
* Pi-hole FTL v6.0.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2296

## New Contributors
* @bennettmsherman made their first contribution in https://github.com/pi-hole/FTL/pull/2244
* @iain-henderson made their first contribution in https://github.com/pi-hole/FTL/pull/2256
* @tsutsu3 made their first contribution in https://github.com/pi-hole/FTL/pull/2291

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.2...v6.0.3

### v6.0.2 - 2025-02-21
Source: https://github.com/pi-hole/FTL/releases/tag/v6.0.2

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix possible problems with case-encode bigmap array allocation. by @DL6ER in https://github.com/pi-hole/FTL/pull/2230
* Update embedded dnsmasq to 2.91rc5 by @DL6ER in https://github.com/pi-hole/FTL/pull/2241
* Improve dnsmasq syntax check edge case by @DL6ER in https://github.com/pi-hole/FTL/pull/2231
* Increase compatibility with volumes on network shares by @DL6ER in https://github.com/pi-hole/FTL/pull/2218
* Make <domain> in revServer *really* optional by @DL6ER in https://github.com/pi-hole/FTL/pull/2237


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0.1...v6.0.2

### v6.0.1 - 2025-02-20
Source: https://github.com/pi-hole/FTL/releases/tag/v6.0.1

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Allow default GH token to write content in the build script by @yubiuser in https://github.com/pi-hole/FTL/pull/2200
* Fix parsing of envvars with more than one = by @DL6ER in https://github.com/pi-hole/FTL/pull/2204
* Modify teleporter zip verification by @DL6ER in https://github.com/pi-hole/FTL/pull/2198
* Fix legacy parsing of DEBUG_ALL option by @DL6ER in https://github.com/pi-hole/FTL/pull/2205
* Add dependabot for npm by @yubiuser in https://github.com/pi-hole/FTL/pull/2196
* Do not redirect to login page for ACME challenges by @DL6ER in https://github.com/pi-hole/FTL/pull/2207
* Rearrange webserver.port default value by @DL6ER in https://github.com/pi-hole/FTL/pull/2220


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v6.0...v6.0.1

### v6.0 - 2025-02-18
Source: https://github.com/pi-hole/FTL/releases/tag/v6.0

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* New logging style by @yubiuser in https://github.com/pi-hole/FTL/pull/1141
* Fix spelling in v6 by @yubiuser in https://github.com/pi-hole/FTL/pull/1571
* The new checkOnly argument should be `false` when parsing lists by @rdwebdesign in https://github.com/pi-hole/FTL/pull/1577
* Add mg.request_info.is_authenticated to check if a user is authenticated by @DL6ER in https://github.com/pi-hole/FTL/pull/1578
* Change generated elliptic curve from secp521r1 to secp384r1 by @DL6ER in https://github.com/pi-hole/FTL/pull/1583
* Fix SQL used to update existing adlists via the API by @DL6ER in https://github.com/pi-hole/FTL/pull/1581
* Chown config file after writing (if root) by @DL6ER in https://github.com/pi-hole/FTL/pull/1582
* Remove left-over debug output by @DL6ER in https://github.com/pi-hole/FTL/pull/1585
* Add OpenAPI Authentication and Authorization details for the API by @DL6ER in https://github.com/pi-hole/FTL/pull/1588
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/1580
* Fix OpenAPI documentation login by @DL6ER in https://github.com/pi-hole/FTL/pull/1594
* Add support for TRUNCATED DNSSEC status by @DL6ER in https://github.com/pi-hole/FTL/pull/1595
* Tweaks to devcontainer config by @PromoFaux in https://github.com/pi-hole/FTL/pull/1600
* Fix total number in Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/1599
* Add support for TRUNCATED DNSSEC status (2) by @DL6ER in https://github.com/pi-hole/FTL/pull/1603
* Fix API parameter parsing on 32bit architectures by @DL6ER in https://github.com/pi-hole/FTL/pull/1604
* Fix Query Log total number without filtering by @DL6ER in https://github.com/pi-hole/FTL/pull/1605
* Slash the slash by @DL6ER in https://github.com/pi-hole/FTL/pull/1601
* Remove reboot and poweroff actions from the API by @DL6ER in https://github.com/pi-hole/FTL/pull/1606
* Fix upgrade of the password hash by @DL6ER in https://github.com/pi-hole/FTL/pull/1610
* Tweaks for the webserver port by @DL6ER in https://github.com/pi-hole/FTL/pull/1609
* Copy missing information from man pihole-FTL to pihole-FTL -h by @yubiuser in https://github.com/pi-hole/FTL/pull/1570
* Fix API config value interpretation warning by @DL6ER in https://github.com/pi-hole/FTL/pull/1613
* Embed missing file API specs file specs/action.yaml by @DL6ER in https://github.com/pi-hole/FTL/pull/1612
* Ensure (at least try to!) detach disk database on SQL issues by @DL6ER in https://github.com/pi-hole/FTL/pull/1615
* Fix 404 for GET /api/info/sensors when hwmon isn't available by @DL6ER in https://github.com/pi-hole/FTL/pull/1616
* Always get max query ID from disk by @DL6ER in https://github.com/pi-hole/FTL/pull/1618
* Hard limit for searching the adlists is 10,000 by @yubiuser in https://github.com/pi-hole/FTL/pull/1622
* Add config option to enable packet dumping to PCAP file by @DL6ER in https://github.com/pi-hole/FTL/pull/1627
* Update embedded dnsmasq to latest master by @DL6ER in https://github.com/pi-hole/FTL/pull/1628
* Update embedded SQLite to 3.43.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/1631
* Update embedded SQLite to 3.43.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/1637
* Clear web session on external password change by @DL6ER in https://github.com/pi-hole/FTL/pull/1630
* Provide regex ID for API by @DL6ER in https://github.com/pi-hole/FTL/pull/1607
* Allow build/deploy workflow to be triggered by workflow_dispatch by @yubiuser in https://github.com/pi-hole/FTL/pull/1639
* Add antigravity (subscribed allowlists with wildcard support) by @DL6ER in https://github.com/pi-hole/FTL/pull/1579
* Improve web theme handling by @DL6ER in https://github.com/pi-hole/FTL/pull/1647
* Update ftl-build container version by @DL6ER in https://github.com/pi-hole/FTL/pull/1650
* Add performance tests and prevent online-brute forcing by @DL6ER in https://github.com/pi-hole/FTL/pull/1646
* Add ABP-support for /api/search by @DL6ER in https://github.com/pi-hole/FTL/pull/1649
* Simplify/fix redirection rules by @DL6ER in https://github.com/pi-hole/FTL/pull/1651
* Allow generating X.509 TLS certificates for arbitrary domain names by @DL6ER in https://github.com/pi-hole/FTL/pull/1654
* Add /api/info/login by @DL6ER in https://github.com/pi-hole/FTL/pull/1653
* Update SQLite3 to 3.43.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/1655
* Fix wording of info message concerning self-generated TLS certificate by @DL6ER in https://github.com/pi-hole/FTL/pull/1657
* Add new option dns.listeningMode = NONE by @DL6ER in https://github.com/pi-hole/FTL/pull/1656
* Fix domain type and kind not being added for certain /api/domains calls by @DL6ER in https://github.com/pi-hole/FTL/pull/1659
* Implement Query Log sorting (server-side pagination) by @DL6ER in https://github.com/pi-hole/FTL/pull/1660
* Add error reporting during webserver initialization by @DL6ER in https://github.com/pi-hole/FTL/pull/1663
* Add new config option webserver.api.searchAPIauth by @DL6ER in https://github.com/pi-hole/FTL/pull/1662
* Add error pages support and extended webserver debugging option by @DL6ER in https://github.com/pi-hole/FTL/pull/1664
* Run gravity parseList without regex by @DL6ER in https://github.com/pi-hole/FTL/pull/1667
* Skip empty elements in config arrays both when reading and writing by @DL6ER in https://github.com/pi-hole/FTL/pull/1669
* Initialize mbedtls with default instead of SuiteB presets by @DL6ER in https://github.com/pi-hole/FTL/pull/1670
* Add /admin -> /admin/ redirect handler by @DL6ER in https://github.com/pi-hole/FTL/pull/1668
* Add number of matches into /api/search/{domain} results by @DL6ER in https://github.com/pi-hole/FTL/pull/1665
* Add support for sorting Query Log by reply time by @DL6ER in https://github.com/pi-hole/FTL/pull/1671
* Update ftl-build containers by @DL6ER in https://github.com/pi-hole/FTL/pull/1673
* Minor integrated docs changes by @DL6ER in https://github.com/pi-hole/FTL/pull/1666
* Fix a few API config issues by @DL6ER in https://github.com/pi-hole/FTL/pull/1672
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/1675
* Add wildcard support for the server-side Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/1678
* Add SAN field into self-generated certificates by @DL6ER in https://github.com/pi-hole/FTL/pull/1674
* Add environmental variables support by @DL6ER in https://github.com/pi-hole/FTL/pull/1679
* Fix regression of #1667 by @DL6ER in https://github.com/pi-hole/FTL/pull/1680
* Remove tests/builds on Debian builders by @yubiuser in https://github.com/pi-hole/FTL/pull/1681
* Fix possible heap overflow by @DL6ER in https://github.com/pi-hole/FTL/pull/1683
* Ensure database upgrades use transactions by @DL6ER in https://github.com/pi-hole/FTL/pull/1682
* Restart FTL when reducing the privacy level by @DL6ER in https://github.com/pi-hole/FTL/pull/1677
* Include number of active clients in summary by @DL6ER in https://github.com/pi-hole/FTL/pull/1688
* Allow both commas and semicolons for separating array env var entries by @DL6ER in https://github.com/pi-hole/FTL/pull/1690
* Minor speedup for parseList (pedal to the metal) by @DL6ER in https://github.com/pi-hole/FTL/pull/1687
* Explicitly chown all rotated files by @DL6ER in https://github.com/pi-hole/FTL/pull/1691
* Retry failed FTL builds by @DL6ER in https://github.com/pi-hole/FTL/pull/1696
* Use UPSERT instead of special REPLACE INTO statements to update exist… by @DL6ER in https://github.com/pi-hole/FTL/pull/1695
* Add ability to specify domains, lists, clients and group names as arrays by @DL6ER in https://github.com/pi-hole/FTL/pull/1629
* Config items set via environment variables are read-only by @DL6ER in https://github.com/pi-hole/FTL/pull/1693
* PUT/DELETE /api/config fixes by @DL6ER in https://github.com/pi-hole/FTL/pull/1698
* Fix API GET /api/auth documentation by @DL6ER in https://github.com/pi-hole/FTL/pull/1700
* Backup and restore API sessions to/from database by @DL6ER in https://github.com/pi-hole/FTL/pull/1689
* Fix setting empty password by @DL6ER in https://github.com/pi-hole/FTL/pull/1702
* Env var arrays are ;-delimited by @DL6ER in https://github.com/pi-hole/FTL/pull/1707
* PUT and DELETE on forced config items are errors by @DL6ER in https://github.com/pi-hole/FTL/pull/1706
* Clarify comment on setupVars.conf file by @DL6ER in https://github.com/pi-hole/FTL/pull/1708
* Add app password support by @DL6ER in https://github.com/pi-hole/FTL/pull/1705
* Improve query table parsing warnings by @DL6ER in https://github.com/pi-hole/FTL/pull/1711
* Update embedded tre-regex engine by @DL6ER in https://github.com/pi-hole/FTL/pull/1714
* API tests: Implement deep-recursion of arrays by @DL6ER in https://github.com/pi-hole/FTL/pull/1713
* Ensure %used is 0.0 if no swap is used by @DL6ER in https://github.com/pi-hole/FTL/pull/1717
* Remove left-over debug output by @DL6ER in https://github.com/pi-hole/FTL/pull/1720
* /api/search/{domain}: Add IDN compatibility by @DL6ER in https://github.com/pi-hole/FTL/pull/1715
* Update embedded SQLite3 engine to version 3.44.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/1721
* Update Error Message Referring to "Adlist" by @NittanySeaLion in https://github.com/pi-hole/FTL/pull/1716
* Remove traces of reboot and poweroff by @yubiuser in https://github.com/pi-hole/FTL/pull/1722
* Only use IPv6 in the webserver when available by @DL6ER in https://github.com/pi-hole/FTL/pull/1725
* API tests: Use /api/endpoints by @DL6ER in https://github.com/pi-hole/FTL/pull/1724
* Use webserver.domain as "account" in the TOTP QR code by @DL6ER in https://github.com/pi-hole/FTL/pull/1730
* Suggest sudo for pihole-FTL --config changes by @DL6ER in https://github.com/pi-hole/FTL/pull/1740
* Fix free() being used in the wrong page by @DL6ER in https://github.com/pi-hole/FTL/pull/1742
* NULL after free() by @DL6ER in https://github.com/pi-hole/FTL/pull/1743
* Changing dns.hosts does not need a restart by @DL6ER in https://github.com/pi-hole/FTL/pull/1732
* Always return full overTime data by @DL6ER in https://github.com/pi-hole/FTL/pull/1736
* Run codespell on push by @DL6ER in https://github.com/pi-hole/FTL/pull/1745
* Add X.509 parsing capabilities by @DL6ER in https://github.com/pi-hole/FTL/pull/1744
* Make number of maximum concurrent API sessions adjustable by @DL6ER in https://github.com/pi-hole/FTL/pull/1733
* Create dynamic validity period when generating X.509 certificate by @DL6ER in https://github.com/pi-hole/FTL/pull/1747
* Fix domain modification by @DL6ER in https://github.com/pi-hole/FTL/pull/1735
* Make inclusion of /etc/dnsmasq.d/*.conf files configurable by @DL6ER in https://github.com/pi-hole/FTL/pull/1734
* Add "requires restart" for config items where it is missing by @DL6ER in https://github.com/pi-hole/FTL/pull/1749
* Fix hint of dns.cnameRecords by @DL6ER in https://github.com/pi-hole/FTL/pull/1750
* Improve readability of `dnsmasq.conf` by adding blank lines to group similar settings by @yubiuser in https://github.com/pi-hole/FTL/pull/1751
* Move dhcp.domain -> dns.domain by @DL6ER in https://github.com/pi-hole/FTL/pull/1739
* Remove additonal spaces in dnsmasq.conf by @yubiuser in https://github.com/pi-hole/FTL/pull/1755
* Use hostsdir for custom.list to avoid cache flushing on changes by @DL6ER in https://github.com/pi-hole/FTL/pull/1754
* (Re-)Allow TLD blocking using ABP style by @DL6ER in https://github.com/pi-hole/FTL/pull/1756
* Declare pihole.toml as UTF-8 document by @DL6ER in https://github.com/pi-hole/FTL/pull/1727
* Prevent unconditional free on error reporting by @DL6ER in https://github.com/pi-hole/FTL/pull/1759
* Improve DHCP handling by @DL6ER in https://github.com/pi-hole/FTL/pull/1731
* Do not rewrite config files if unchanged by @DL6ER in https://github.com/pi-hole/FTL/pull/1746
* Fix group comments by @DL6ER in https://github.com/pi-hole/FTL/pull/1763
* Set CivetWeb authentication_domain by @DL6ER in https://github.com/pi-hole/FTL/pull/1764
* Validate domains before adding them to the database via /api/list by @DL6ER in https://github.com/pi-hole/FTL/pull/1761
* Switch from libidn to libidn2 to get IDNA2008 support by @DL6ER in https://github.com/pi-hole/FTL/pull/1765
* Only log how many sessions have been restored by @yubiuser in https://github.com/pi-hole/FTL/pull/1770
* Fix possible crash when importing legacy DHCP config by @DL6ER in https://github.com/pi-hole/FTL/pull/1767
* /api/client: Include hostnames of clients specified by MAC by @DL6ER in https://github.com/pi-hole/FTL/pull/1771
* Only log number of stored sessions not total number by @yubiuser in https://github.com/pi-hole/FTL/pull/1774
* Update embedded SQLite3 engine to version 3.44.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/1776
* Inotify: Watch for config file MOVED_TO by @DL6ER in https://github.com/pi-hole/FTL/pull/1775
* Log successful processing of pihole.toml on startup by @yubiuser in https://github.com/pi-hole/FTL/pull/1772
* Try to restore broken pihole.toml from rotated files by @DL6ER in https://github.com/pi-hole/FTL/pull/1738
* Include PID in /api/logs by @DL6ER in https://github.com/pi-hole/FTL/pull/1780
* Only reload pihole.toml if changed by @DL6ER in https://github.com/pi-hole/FTL/pull/1778
* API: Clients without queries should not be included by @DL6ER in https://github.com/pi-hole/FTL/pull/1781
* Increase default value of webserver.session.timeout to 30 min by @DL6ER in https://github.com/pi-hole/FTL/pull/1789
* Minor config comment fix by @DL6ER in https://github.com/pi-hole/FTL/pull/1791
* Remove deprecated dhcp.domain setting by @DL6ER in https://github.com/pi-hole/FTL/pull/1790
* Implement wildcard X.509 SAN/CN (subject) domain checking by @DL6ER in https://github.com/pi-hole/FTL/pull/1782
* Update embedded SQLite3 engine to version 3.44.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/1787
* Fix link from message table to list table by @yubiuser in https://github.com/pi-hole/FTL/pull/1792
* Disable cache optimizer for any negative TTL by @DL6ER in https://github.com/pi-hole/FTL/pull/1788
* Recycle memory to reduce footprint by @DL6ER in https://github.com/pi-hole/FTL/pull/1694
* Add missing bits to the .gitignore file by @DL6ER in https://github.com/pi-hole/FTL/pull/1794
* Add CHAOS TXT api.ftl records by @DL6ER in https://github.com/pi-hole/FTL/pull/1793
* Escape invalid domains possibly containing control characters by @DL6ER in https://github.com/pi-hole/FTL/pull/1784
* Remove CH TXT privacylevel.pihole entry by @DL6ER in https://github.com/pi-hole/FTL/pull/1795
* Improve FTL's file comparsion algorithm by @DL6ER in https://github.com/pi-hole/FTL/pull/1785
* Never recycle alias-clients by @DL6ER in https://github.com/pi-hole/FTL/pull/1799
* Add new config option misc.extraLogging by @DL6ER in https://github.com/pi-hole/FTL/pull/1798
* Add priority string in logs (if applicable) by @DL6ER in https://github.com/pi-hole/FTL/pull/1800
* Fix extra logging feature by @DL6ER in https://github.com/pi-hole/FTL/pull/1801
* Do not start webserver if webserver.port is empty by @DL6ER in https://github.com/pi-hole/FTL/pull/1805
* Fix CPU utilization calculation on 32 bit systems by @DL6ER in https://github.com/pi-hole/FTL/pull/1804
* Add config option files.gravity_tmp by @DL6ER in https://github.com/pi-hole/FTL/pull/1796
* Use regex_id instead of regex.id for query log sorting by @yubiuser in https://github.com/pi-hole/FTL/pull/1811
* Update node version to 20 by @yubiuser in https://github.com/pi-hole/FTL/pull/1816
* Add pihole-FTL sqlite3 -ni ... by @DL6ER in https://github.com/pi-hole/FTL/pull/1819
* A few (actually many) small changes by @DL6ER in https://github.com/pi-hole/FTL/pull/1821
* Add soc_thermal as CPU temperature sensor by @DL6ER in https://github.com/pi-hole/FTL/pull/1823
* Implement special domains allowing by @DL6ER in https://github.com/pi-hole/FTL/pull/1807
* Do not pin SID to a specific IP address by @DL6ER in https://github.com/pi-hole/FTL/pull/1786
* Implement special POST :batchDelete callbacks by @DL6ER in https://github.com/pi-hole/FTL/pull/1810
* Update cJSON by @DL6ER in https://github.com/pi-hole/FTL/pull/1843
* Do not overwrite errors on ROLLBACK by @DL6ER in https://github.com/pi-hole/FTL/pull/1842
* Simplify artifacts download by @yubiuser in https://github.com/pi-hole/FTL/pull/1848
* Implement DNS cache recycling by @DL6ER in https://github.com/pi-hole/FTL/pull/1840
* Fix `POST \dns\blocking` request documentation by @akordowski in https://github.com/pi-hole/FTL/pull/1846
* Use WAL, remove (and strip) SQLite3 shared-cache support and improve attached database handling by @DL6ER in https://github.com/pi-hole/FTL/pull/1806
* Add support for legacy Teleporter archives by @DL6ER in https://github.com/pi-hole/FTL/pull/1766
* Fix one-of definition in clients, domains, groups, and lists POST by @DL6ER in https://github.com/pi-hole/FTL/pull/1835
* Only include as many domains as we have in the sorted array by @DL6ER in https://github.com/pi-hole/FTL/pull/1813
* Add Location header for newly created groups/clients/domains/lists by @DL6ER in https://github.com/pi-hole/FTL/pull/1851
* Add authentication via query string by @DL6ER in https://github.com/pi-hole/FTL/pull/1728
* Don't print double newlines after invalid domains by @yubiuser in https://github.com/pi-hole/FTL/pull/1854
* Fix DELETE API endpoints return codes by @DL6ER in https://github.com/pi-hole/FTL/pull/1836
* If someone terminates FTL, try to obtain who is the murderer and log it by @DL6ER in https://github.com/pi-hole/FTL/pull/1839
* Managing DHCP leases is only possible when the DHCP server is enabled by @DL6ER in https://github.com/pi-hole/FTL/pull/1703
* Update ftl-build container to v2.5 by @DL6ER in https://github.com/pi-hole/FTL/pull/1831
* Remove obsolet local.list by @yubiuser in https://github.com/pi-hole/FTL/pull/1752
* Update embedded SQLite3 to 3.45.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/1858
* Return null as version in /api/info/version if not available by @DL6ER in https://github.com/pi-hole/FTL/pull/1859
* Limit number of clients returned by /api/history/clients by @DL6ER in https://github.com/pi-hole/FTL/pull/1832
* Add regex filtering support for domains on the Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/1611
* X.509: Create and export CA certificate by @DL6ER in https://github.com/pi-hole/FTL/pull/1860
* Amend description of expiration field in GET /dhcp/leases by @DL6ER in https://github.com/pi-hole/FTL/pull/1864
* Improve and fix host name resolution by @DL6ER in https://github.com/pi-hole/FTL/pull/1826
* Fix failure to build from source by @mbooth101 in https://github.com/pi-hole/FTL/pull/1871
* Update embedded SQLite3 to 3.45.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/1869
* Make adlist ID available, rename queries.regex_id -> queries.list_id by @DL6ER in https://github.com/pi-hole/FTL/pull/1841
* Fix failed auto-merge in https://github.com/pi-hole/FTL/pull/1841 by @DL6ER in https://github.com/pi-hole/FTL/pull/1876
* DNSSEC validation should not be enabled by default in v6 by @DL6ER in https://github.com/pi-hole/FTL/pull/1877
* Check all env vars and suggest alternatives for misspelled keys by @DL6ER in https://github.com/pi-hole/FTL/pull/1719
* Fix debug.api config options description. by @DL6ER in https://github.com/pi-hole/FTL/pull/1878
* Add support for multiple reverse servers by @DL6ER in https://github.com/pi-hole/FTL/pull/1797
* Update embedded dnsmasq to v2.90 by @DL6ER in https://github.com/pi-hole/FTL/pull/1875
* Improve description of GET /auth/app endpoint by @DL6ER in https://github.com/pi-hole/FTL/pull/1887
* Fix spurious "resource limit exceeded" messages by @DL6ER in https://github.com/pi-hole/FTL/pull/1892
* Allow adlist duplicates by @DL6ER in https://github.com/pi-hole/FTL/pull/1886
* Make WAL mode for pihole-FTL.db optional by @DL6ER in https://github.com/pi-hole/FTL/pull/1868
* Improve config migration logging by @DL6ER in https://github.com/pi-hole/FTL/pull/1891
* Update config.c fix typo 5335 instead of 5353 by @bungh0l10 in https://github.com/pi-hole/FTL/pull/1899
* Fix revServer importing from former setupVars.conf by @DL6ER in https://github.com/pi-hole/FTL/pull/1901
* Add additional config validation by @DL6ER in https://github.com/pi-hole/FTL/pull/1773
* Add missing validator for database.useWAL by @DL6ER in https://github.com/pi-hole/FTL/pull/1907
* Add searching for domains and clients in the Query Log by @DL6ER in https://github.com/pi-hole/FTL/pull/1908
* Demote hwmon warning log to debug by @PromoFaux in https://github.com/pi-hole/FTL/pull/1909
* Allow upper case letters in domains/hosts by @PromoFaux in https://github.com/pi-hole/FTL/pull/1910
* Ensure env vars survive restart by @DL6ER in https://github.com/pi-hole/FTL/pull/1911
* Tweak API history endpoint and fix cached counting by @DL6ER in https://github.com/pi-hole/FTL/pull/1884
* Remove config option database.DBexport by @DL6ER in https://github.com/pi-hole/FTL/pull/1872
* Add new dhcp.logging option by @DL6ER in https://github.com/pi-hole/FTL/pull/1918
* Report the hex-code of the found invalid character by @DL6ER in https://github.com/pi-hole/FTL/pull/1917
* Update embedded SQLite3 to 3.45.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/1916
* Fix a left-over "whitelisted" instead of "allowed" message in debug mode by @DL6ER in https://github.com/pi-hole/FTL/pull/1921
* Slightly simplify the CI tests by @DL6ER in https://github.com/pi-hole/FTL/pull/1924
* Fix antigravity not preventing further checks on queries by @DL6ER in https://github.com/pi-hole/FTL/pull/1923
* Allow one-character TLDs in hostname validation by @DL6ER in https://github.com/pi-hole/FTL/pull/1922
* Ensure thread-safety for cJSON engine by @DL6ER in https://github.com/pi-hole/FTL/pull/1919
* Implement selective Teleporter restoring by @DL6ER in https://github.com/pi-hole/FTL/pull/1874
* Be more verbose in which tables are imported during teleporter importing by @DL6ER in https://github.com/pi-hole/FTL/pull/1931
* Fix disk space checking on macOS hosts by @DL6ER in https://github.com/pi-hole/FTL/pull/1928
* Update embedded SQLite3 to 3.45.3 by @DL6ER in https://github.com/pi-hole/FTL/pull/1934
* Add extra logging around network issues (EDE: network error) by @DL6ER in https://github.com/pi-hole/FTL/pull/1930
* Fix a crash resulting from a bad interaction between PRs #1928 and #1930 by @DL6ER in https://github.com/pi-hole/FTL/pull/1936
* Provide human-readable message for session status by @DL6ER in https://github.com/pi-hole/FTL/pull/1939
* Improve error logging when TCP connections are prematurely closed by remote server by @DL6ER in https://github.com/pi-hole/FTL/pull/1945
* Improve API /clients documentation by @DL6ER in https://github.com/pi-hole/FTL/pull/1944
* Merge latest v5 development into v6 by @DL6ER in https://github.com/pi-hole/FTL/pull/1953
* Change database permissions to -rw-r----- (640) by @DL6ER in https://github.com/pi-hole/FTL/pull/1955
* Update bundled cJSON by @DL6ER in https://github.com/pi-hole/FTL/pull/1959
* Fix spilled queries in database by @DL6ER in https://github.com/pi-hole/FTL/pull/1960
* Fix error message mentioning wrong file by @jacklul in https://github.com/pi-hole/FTL/pull/1961
* Readline detection by @oliv3r in https://github.com/pi-hole/FTL/pull/1956
* Add artifact attestation by @DL6ER in https://github.com/pi-hole/FTL/pull/1964
* Update DNS records after pruning DHCP leases by @DL6ER in https://github.com/pi-hole/FTL/pull/1965
* Fix compiling without mbedTLS by @DL6ER in https://github.com/pi-hole/FTL/pull/1969
* Ensure we also change ownership of the WAL database files by @DL6ER in https://github.com/pi-hole/FTL/pull/1970
* Fix chown of aux. database files by @DL6ER in https://github.com/pi-hole/FTL/pull/1973
* Update embedded SQLite3 to 3.46.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/1974
* Add Clang compiler support and update project to C17 standard by @DL6ER in https://github.com/pi-hole/FTL/pull/1962
* Reset config values after env forcing by @DL6ER in https://github.com/pi-hole/FTL/pull/1979
* Improve internal DNS resolver by @DL6ER in https://github.com/pi-hole/FTL/pull/1976
* Read config files from new location by @DL6ER in https://github.com/pi-hole/FTL/pull/1737
* Fix macvendor script by @DL6ER in https://github.com/pi-hole/FTL/pull/1983
* Add option to ignore unknown DHCP clients by @DL6ER in https://github.com/pi-hole/FTL/pull/1980
* Print human-readable timezone information by @DL6ER in https://github.com/pi-hole/FTL/pull/1981
* Internal name resolution over UDP with fallback to TCP by @DL6ER in https://github.com/pi-hole/FTL/pull/1986
* Fix incorrect unification of regex warnings by @DL6ER in https://github.com/pi-hole/FTL/pull/1989
* Fix possible heap-corruption bug by @DL6ER in https://github.com/pi-hole/FTL/pull/1990
* Skip certificate domain check when TLS is not actually used by @DL6ER in https://github.com/pi-hole/FTL/pull/1987
* Remove (undocumented) advanced flag in details config output by @DL6ER in https://github.com/pi-hole/FTL/pull/1883
* Fix non-existing gravity.db issue by @DL6ER in https://github.com/pi-hole/FTL/pull/1992
* (Re-)Add support for Pogoplug by @DL6ER in https://github.com/pi-hole/FTL/pull/1993
* Check if the newly set password is the same as the old one by @DL6ER in https://github.com/pi-hole/FTL/pull/1994
* Fix API hint by @yubiuser in https://github.com/pi-hole/FTL/pull/1998
* Fix DNS-SD query analysis by @DL6ER in https://github.com/pi-hole/FTL/pull/2000
* Add read-only config option by @DL6ER in https://github.com/pi-hole/FTL/pull/1988
* Update embedded LUA engine to 5.4.7 by @DL6ER in https://github.com/pi-hole/FTL/pull/2003
* Add NTP-server/client implementation by @DL6ER in https://github.com/pi-hole/FTL/pull/1977
* Limit app password permissions by @DL6ER in https://github.com/pi-hole/FTL/pull/1995
* Add CLI password generation by @DL6ER in https://github.com/pi-hole/FTL/pull/1999
* Fix compile problem with Pogoplug by @DL6ER in https://github.com/pi-hole/FTL/pull/2006
* Show Unauthorized warnings only in debug mode by @DL6ER in https://github.com/pi-hole/FTL/pull/2005
* Fix crash in arp-scan and dhcp-discover by @DL6ER in https://github.com/pi-hole/FTL/pull/2008
* Fix rev-server crash by @DL6ER in https://github.com/pi-hole/FTL/pull/2010
* Fix CI DNSSEC tests by @DL6ER in https://github.com/pi-hole/FTL/pull/2012
* Improve NTP implementation by @DL6ER in https://github.com/pi-hole/FTL/pull/2004
* Fix blocking timer by @DL6ER in https://github.com/pi-hole/FTL/pull/2011
* Improve Query Log suggestions by @DL6ER in https://github.com/pi-hole/FTL/pull/2001
* Self-contained DNSSEC CI tests by @DL6ER in https://github.com/pi-hole/FTL/pull/2014
* Fix local domain and non-FQDN configuration by @DL6ER in https://github.com/pi-hole/FTL/pull/1900
* Add netlink implementation by @DL6ER in https://github.com/pi-hole/FTL/pull/2009
* memcheck improvements by @DL6ER in https://github.com/pi-hole/FTL/pull/2015
* Fix termination in dnsmasq failure mode by @DL6ER in https://github.com/pi-hole/FTL/pull/2017
* Add new 2024 DNS root trust anchor by @DL6ER in https://github.com/pi-hole/FTL/pull/2018
* Improve reverse proxy handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2016
* Improve automatic PTR handling code by @DL6ER in https://github.com/pi-hole/FTL/pull/2019
* Fix port 65535 for virtual cache and blocklist upstreams by @DL6ER in https://github.com/pi-hole/FTL/pull/2024
* Improve network table code by @DL6ER in https://github.com/pi-hole/FTL/pull/2022
* Improve pihole-FTL process concurrency by @DL6ER in https://github.com/pi-hole/FTL/pull/2025
* Add new GET /api/padd endpoint by @yubiuser in https://github.com/pi-hole/FTL/pull/2026
* Fix NTP synchronization on devices not knowing the NTP service type by @DL6ER in https://github.com/pi-hole/FTL/pull/2027
* Update embedded SQLite3 engine to 3.46.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2031
* Fix Top Clients table by @DL6ER in https://github.com/pi-hole/FTL/pull/2032
* Update embedded CivetWeb server by @DL6ER in https://github.com/pi-hole/FTL/pull/2033
* Improve incomplete installations support by @DL6ER in https://github.com/pi-hole/FTL/pull/2036
* Allow other FTL process inside docker by @DL6ER in https://github.com/pi-hole/FTL/pull/2037
* Fix possible double-free and avoid memory leaking by @DL6ER in https://github.com/pi-hole/FTL/pull/2043
* Implement DNS caching for queries blocked upstream by @DL6ER in https://github.com/pi-hole/FTL/pull/2030
* Use ftl-build:v2.7 builder for Actions by @DL6ER in https://github.com/pi-hole/FTL/pull/2046
* Restart FTL on change of webserver.api.cli_pw by @DL6ER in https://github.com/pi-hole/FTL/pull/2041
* Add GET /api/stats/summary -> .gravity.last_update by @DL6ER in https://github.com/pi-hole/FTL/pull/2048
* Fix CPU % calculation by @DL6ER in https://github.com/pi-hole/FTL/pull/2047
* Remove appending ?target=... when redirecting to login page by @DL6ER in https://github.com/pi-hole/FTL/pull/2049
* Make v5 -> v6 migration verbose by @DL6ER in https://github.com/pi-hole/FTL/pull/2042
* Migrate legacy files into /etc/pihole/migration_backup_v6 by @DL6ER in https://github.com/pi-hole/FTL/pull/2055
* Add queries per second (QPS) metric by @DL6ER in https://github.com/pi-hole/FTL/pull/2054
* Fix possible crash due to incorrect setupVars.conf import by @DL6ER in https://github.com/pi-hole/FTL/pull/2059
* Ensure v6 imports CNAME records when reading v5 archives by @DL6ER in https://github.com/pi-hole/FTL/pull/2057
* Check and create v6 migration directory if not exists by @DL6ER in https://github.com/pi-hole/FTL/pull/2061
* Improve EDNS handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2062
* Fix gzip help text by @DL6ER in https://github.com/pi-hole/FTL/pull/2060
* Move debug message behind debug flag by @DL6ER in https://github.com/pi-hole/FTL/pull/2064
* Add CodeQL by @yubiuser in https://github.com/pi-hole/FTL/pull/2063
* Fix various CodeQL complaints by @DL6ER in https://github.com/pi-hole/FTL/pull/2065
* Prettify BATS output by @yubiuser in https://github.com/pi-hole/FTL/pull/2044
* Fix Civetweb Lua error reporting issue by @DL6ER in https://github.com/pi-hole/FTL/pull/2070
* Tweak DB counter update by @DL6ER in https://github.com/pi-hole/FTL/pull/2067
* Disentangle info/ftl database domain numbers by @DL6ER in https://github.com/pi-hole/FTL/pull/2071
* Fix incorrect page count on some Query Log shortcuts by @DL6ER in https://github.com/pi-hole/FTL/pull/2074
* Restart FTL to enforce flushing the cache when dns.piholePTR is changed by @DL6ER in https://github.com/pi-hole/FTL/pull/2073
* Verify FTL binary integrity by @DL6ER in https://github.com/pi-hole/FTL/pull/2072
* Improve QPS calculation by @DL6ER in https://github.com/pi-hole/FTL/pull/2076
* Print size of database / count of removed rows only in debug mode by @DL6ER in https://github.com/pi-hole/FTL/pull/2080
* Do not try to access vector items if (re)allocation failed by @DL6ER in https://github.com/pi-hole/FTL/pull/2081
* Fix compilation support on Ubuntu 24.04.1 LTS by @DL6ER in https://github.com/pi-hole/FTL/pull/2082
* Update rapidoc and highlight by @yubiuser in https://github.com/pi-hole/FTL/pull/2075
* Amend help text to database.maxDBdays by @yubiuser in https://github.com/pi-hole/FTL/pull/2083
* Fix external block detection on NXDOMAIN replies from authoritative upstreams by @kaechele in https://github.com/pi-hole/FTL/pull/2087
* Fix Github Actions if statement by @DL6ER in https://github.com/pi-hole/FTL/pull/2088
* Do not run deployment steps if a PR is coming from a fork (from fork) by @DL6ER in https://github.com/pi-hole/FTL/pull/2089
* Don't set RTC time by default by @DL6ER in https://github.com/pi-hole/FTL/pull/2090
* Use new ftl-build:v2.9 by @DL6ER in https://github.com/pi-hole/FTL/pull/2091
* Lookup tables (binary search) by @DL6ER in https://github.com/pi-hole/FTL/pull/2084
* Update embedded SQLite to 3.47.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2094
* Update --gen-x509 help text by @DL6ER in https://github.com/pi-hole/FTL/pull/2096
* Improve insertion of clients, domains and DNS cache records by @DL6ER in https://github.com/pi-hole/FTL/pull/2095
* Add new sqlite3_rsync tool by @DL6ER in https://github.com/pi-hole/FTL/pull/2099
* Improve network table error handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2097
* API /client/_suggestions should only return unconfigured clients by @DL6ER in https://github.com/pi-hole/FTL/pull/2100
* Amend the help text of the TLS certificate by @yubiuser in https://github.com/pi-hole/FTL/pull/2098
* Fix binary verification with modern cmake by @DL6ER in https://github.com/pi-hole/FTL/pull/2102
* Slightly optimize the binary search algorithm by @DL6ER in https://github.com/pi-hole/FTL/pull/2105
* Improve build.sh script by @DL6ER in https://github.com/pi-hole/FTL/pull/2104
* Upstream lookups should always check for the magic byte while searching by @DL6ER in https://github.com/pi-hole/FTL/pull/2109
* Fix netlink message length by @DL6ER in https://github.com/pi-hole/FTL/pull/2108
* Improve error messages logged within internal name resolver by @DL6ER in https://github.com/pi-hole/FTL/pull/2110
* Changes the `dns.domain` validation to accept an empty string as value by @rdwebdesign in https://github.com/pi-hole/FTL/pull/2113
* Make <domain> optional in dns.revServer by @DL6ER in https://github.com/pi-hole/FTL/pull/2116
* Ensure we close netlink sockets by @DL6ER in https://github.com/pi-hole/FTL/pull/2117
* Fix fork shared memory access by @DL6ER in https://github.com/pi-hole/FTL/pull/2121
* Enable debug mode when debugger is detected by @DL6ER in https://github.com/pi-hole/FTL/pull/2120
* Update embedded SQLite3 to 3.47.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2123
* Dynamically lower the GC interval by @DL6ER in https://github.com/pi-hole/FTL/pull/2127
* Remove duplicated code and silence a harmless warning by @DL6ER in https://github.com/pi-hole/FTL/pull/2131
* Update embedded SQLite3 to 3.47.2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2132
* GCC 14.2.0 support by @DL6ER in https://github.com/pi-hole/FTL/pull/2133
* Update embedded dnsmasq to latest tag v2.91test2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2136
* Add 'o' webserver port documentation by @DL6ER in https://github.com/pi-hole/FTL/pull/2137
* Expose EDE information via API if available by @DL6ER in https://github.com/pi-hole/FTL/pull/2135
* Fix crash on multiple replies by @DL6ER in https://github.com/pi-hole/FTL/pull/2141
* Get latest dnsmasq patches by @DL6ER in https://github.com/pi-hole/FTL/pull/2142
* Allow spaces also in PUT /api/groups by @DL6ER in https://github.com/pi-hole/FTL/pull/2143
* Fix leap year check by @catch-error in https://github.com/pi-hole/FTL/pull/2144
* Sync dnsmasq with upstream by @DL6ER in https://github.com/pi-hole/FTL/pull/2146
* Make maximum number of threads used by web server configurable by @DL6ER in https://github.com/pi-hole/FTL/pull/2147
* CI: Remove NTP test by @DL6ER in https://github.com/pi-hole/FTL/pull/2148
* Harden dnsmasq syntax checking against signals by @DL6ER in https://github.com/pi-hole/FTL/pull/2151
* Allow .ssh directory to be mounted on MacOS host by @PromoFaux in https://github.com/pi-hole/FTL/pull/2152
* Prevent calling strcmp with NULL pointer by @catch-error in https://github.com/pi-hole/FTL/pull/2150
* Fix file ownership after pihole-FTL --config as root by @catch-error in https://github.com/pi-hole/FTL/pull/2145
* Update dnsmasq to v2.91test6 by @DL6ER in https://github.com/pi-hole/FTL/pull/2155
* Add new explicit migration command by @DL6ER in https://github.com/pi-hole/FTL/pull/2139
* Delay IPv6 client name lookups by @DL6ER in https://github.com/pi-hole/FTL/pull/2130
* Use different tag for self-hosted runners by @DL6ER in https://github.com/pi-hole/FTL/pull/2159
* Make webserver ports optional by default by @DL6ER in https://github.com/pi-hole/FTL/pull/2138
* Fix possible turnaround overflow by @DL6ER in https://github.com/pi-hole/FTL/pull/2158
* Tweak NTP error reporting by @DL6ER in https://github.com/pi-hole/FTL/pull/2125
* Update embedded CivetWeb by @DL6ER in https://github.com/pi-hole/FTL/pull/2160
* Update dnsmasq to latest v2.91test7 by @DL6ER in https://github.com/pi-hole/FTL/pull/2161
* Avoid endless spinning in UDP->TCP path by @DL6ER in https://github.com/pi-hole/FTL/pull/2157
* Update SQLite3 to 3.48.0 released earlier today by @DL6ER in https://github.com/pi-hole/FTL/pull/2162
* Remove surplus SHM unlocking in IPv6 name resolution deceleration code by @DL6ER in https://github.com/pi-hole/FTL/pull/2163
* Use arm64 machines provided by GHA by @DL6ER in https://github.com/pi-hole/FTL/pull/2164
* Update embedded dnsmasq to v2.91test8 by @DL6ER in https://github.com/pi-hole/FTL/pull/2165
* Update dnsmasq to v2.91test9  by @DL6ER in https://github.com/pi-hole/FTL/pull/2166
* Add new GRAVITY_RESTORED_MESSAGE message type by @DL6ER in https://github.com/pi-hole/FTL/pull/2122
* Netlink tweaks by @DL6ER in https://github.com/pi-hole/FTL/pull/2168
* Add DHCPv6 probing to dhcp-discover tool by @DL6ER in https://github.com/pi-hole/FTL/pull/2128
* Fix incorrect reply classification by @DL6ER in https://github.com/pi-hole/FTL/pull/2171
* Improve FTL connection error logging by @DL6ER in https://github.com/pi-hole/FTL/pull/2170
* Restore static DHCP leases from v5 tar.gz Teleporter archives by @DL6ER in https://github.com/pi-hole/FTL/pull/2174
* Update dnsmasq to 2.91test10 by @DL6ER in https://github.com/pi-hole/FTL/pull/2173
* Fix blocked upstream (IP) handling by @DL6ER in https://github.com/pi-hole/FTL/pull/2176
* Change date_updated only when content changed by @DL6ER in https://github.com/pi-hole/FTL/pull/2172
* Update dnsmasq to 2.91rc2 by @DL6ER in https://github.com/pi-hole/FTL/pull/2179
* Update embedded SQLite3 to 3.49.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/2181
* Update dnsmasq to 2.91rc3 by @DL6ER in https://github.com/pi-hole/FTL/pull/2182
* Update dnsmasq to 2.91rc4 by @DL6ER in https://github.com/pi-hole/FTL/pull/2185
* Fix duplicate process detection by @DL6ER in https://github.com/pi-hole/FTL/pull/2184
* Add proper timeout handling to dhcp-dicsover feature by @DL6ER in https://github.com/pi-hole/FTL/pull/2186
* Update embedded dnsmasq by @DL6ER in https://github.com/pi-hole/FTL/pull/2187
* Update embedded SQLite3 to 3.49.1 by @DL6ER in https://github.com/pi-hole/FTL/pull/2188
* Pi-hole FTL v6.0 by @PromoFaux in https://github.com/pi-hole/FTL/pull/2153

## New Contributors
* @NittanySeaLion made their first contribution in https://github.com/pi-hole/FTL/pull/1716
* @akordowski made their first contribution in https://github.com/pi-hole/FTL/pull/1846
* @mbooth101 made their first contribution in https://github.com/pi-hole/FTL/pull/1871
* @bungh0l10 made their first contribution in https://github.com/pi-hole/FTL/pull/1899
* @jacklul made their first contribution in https://github.com/pi-hole/FTL/pull/1961
* @oliv3r made their first contribution in https://github.com/pi-hole/FTL/pull/1956
* @kaechele made their first contribution in https://github.com/pi-hole/FTL/pull/2087
* @catch-error made their first contribution in https://github.com/pi-hole/FTL/pull/2144

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.25.2...v6.0

### v5.25.2 - 2024-05-08
Source: https://github.com/pi-hole/FTL/releases/tag/v5.25.2

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Exit after fatal dnsmasq errors by @DL6ER in https://github.com/pi-hole/FTL/pull/1946


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.25.1...v5.25.2

### v5.25.1 - 2024-02-20
Source: https://github.com/pi-hole/FTL/releases/tag/v5.25.1

<!-- Release notes generated using configuration in .github/release.yml at master -->

## What's Changed
* Fix spurious "resource limit exceeded" messages (v5 backport) by @DL6ER in https://github.com/pi-hole/FTL/pull/1893


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.25...v5.25.1

### v5.25 - 2024-02-14
Source: https://github.com/pi-hole/FTL/releases/tag/v5.25

<!-- Release notes generated using configuration in .github/release.yml at master -->

See [our recent blog post](https://pi-hole.net/blog/2024/02/13/fixing-two-new-dnssec-vulnerabilities/) for details concerning this release.

## What's Changed
* Update embedded dnsmasq to v2.90 (Pi-hole v5) by @DL6ER in https://github.com/pi-hole/FTL/pull/1881

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.24...v5.25

### v5.24 - 2024-01-06
Source: https://github.com/pi-hole/FTL/releases/tag/v5.24

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Update dependabot.yml by @PromoFaux in https://github.com/pi-hole/FTL/pull/1587
* Add pihole-FTL sqlite3 -ni by @DL6ER in https://github.com/pi-hole/FTL/pull/1820
* Fix possible crash with high client activity by @DL6ER in https://github.com/pi-hole/FTL/pull/1777
* Implement special domains whitelisting by @DL6ER in https://github.com/pi-hole/FTL/pull/1808


**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.23...v5.24

### v5.23 - 2023-05-28
Source: https://github.com/pi-hole/FTL/releases/tag/v5.23

<!-- Release notes generated using configuration in .github/release.yml at development -->

## What's Changed
* Fix variable declaration  by @Smarre in https://github.com/pi-hole/FTL/pull/1546
* Use EDE data when "proxy-dnssec" is used by @DL6ER in https://github.com/pi-hole/FTL/pull/1551
* Update embedded Lua to 5.4.5 by @DL6ER in https://github.com/pi-hole/FTL/pull/1554
* Fix shown upstream for internally generated DNSSEC-queries being wrong in certain configurations by @DL6ER in https://github.com/pi-hole/FTL/pull/1555
* Do not log unrealistic disk usage (docker + macOS bug) by @DL6ER in https://github.com/pi-hole/FTL/pull/1556
* Update embedded Lua to v5.4.6 by @DL6ER in https://github.com/pi-hole/FTL/pull/1558
* Add local network scanning feature (ARP) by @DL6ER in https://github.com/pi-hole/FTL/pull/1557
* Update embedded SQLite to 3.42.0 by @DL6ER in https://github.com/pi-hole/FTL/pull/1560
* Add capabilities check for feature dhcp-discover by @DL6ER in https://github.com/pi-hole/FTL/pull/1561
* Add list parsing feature for gravity by @DL6ER in https://github.com/pi-hole/FTL/pull/1559
* Tweak dhcp-discover subcommand by @DL6ER in https://github.com/pi-hole/FTL/pull/1562
* Allowing underscore and hyphen in any position for gravity parseList by @rdwebdesign in https://github.com/pi-hole/FTL/pull/1563
* Do not consider false positives as invalid domains by @rdwebdesign in https://github.com/pi-hole/FTL/pull/1564
* Fix missing update of `adlist.date_updated` by @DL6ER in https://github.com/pi-hole/FTL/pull/1565
* Remove code duplication found in gravit.sh gravity_ParseFileIntoDomains() by @yubiuser in https://github.com/pi-hole/FTL/pull/1566

## New Contributors
* @Smarre made their first contribution in https://github.com/pi-hole/FTL/pull/1546

**Full Changelog**: https://github.com/pi-hole/FTL/compare/v5.22...v5.23