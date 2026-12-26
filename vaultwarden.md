# Vaultwarden upstream notes

Fetched 2026-12-26T11:26:59.982Z. Cite the Source URL of the section you used, never this file.

## https://github.com/dani-garcia/vaultwarden

### 1.38.0 - 2026-12-20
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0

## Security Fixes
This release contains security fixes for the following advisories. We strongly advise updating as soon as possible.
- Admin panel role changes [[GHSA-mjm7-vhfm-hjp7]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-mjm7-vhfm-hjp7) (**Medium**, 6.8)
- Account recovery enrollment [[GHSA-9f85-5g8x-mrr8]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-9f85-5g8x-mrr8) (**Medium**, 5.7)

These are private for now, pending CVE assignment and publishing at a later date.

## Upgrade notes
- **Web vault:** the bundled web vault is now v2026.11.5.
- **Client compatibility:** This update is required for clients 2026.12.0+. Accounts created with 1.38.0 and accounts upgraded to V2 encryption can't be used with clients older than 2026.10.1.
- **Account recovery:** `ENFORCE_SINGLE_ORG_WITH_RESET_PW_POLICY` now defaults to `true` to match Bitwarden. Set it to `false` to keep the old behaviour.

## What's new
- **V2 encryption:** support for Bitwarden's new account encryption, with newer algorithms and signing keys. New accounts will use V2 encryption by default, and clients will upgrade existing accounts in the future.
- **Log in with a passkey:** users can add passkeys in the web vault and log in with them instead of their email and master password. A passkey that supports encryption (PRF) also unlocks the vault. This works on the web vault and the Chrome, Edge and Opera extensions.
- **My Items:** with the `Enforce organization data ownership` policy on, every member gets their own My Items collection in the organization, and the apps offer to move their personal items there. Organizations that already had the policy on have to turn it off and on again to create these collections.
- **Sends:** a Send can be limited to specific people, using a verification code by email (needs SMTP). Organizations can restrict Sends with the new `Send controls` policy, including the email domains allowed for specific people.
- **Trusted device encryption for SSO:** with `SSO_TRUSTED_DEVICE_ENCRYPTION=true`, SSO users can trust a device. On a trusted device logging in with SSO also unlocks the vault, without needing a master password.
- **Custom roles (experimental):** enabled with `EXPERIMENTAL_CUSTOM_ROLES=true`.
  - Members can get the Custom role with any of the permissions "Manage users", "Manage groups", "Manage policies", "Manage account recovery", "Create new collections", "Edit any collection", "Delete any collection", "Access event logs", "Access import/export" and "Access reports".
  - Existing Managers are migrated to the Custom role when their permissions are changed.
  - Managers and their access to all collections keep working for now, but we recommend moving them to the Custom role. A future release will remove the Manager role and migrate the remaining Managers automatically.
  - One difference: a Custom member with "Manage all collections" manages every collection in the Admin Console, but their own vault only shows the collections assigned to them, and new collections aren't added there automatically.

## What's Changed
* Add Fill Assist feature flag in .env.template by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7928
* Sanitize query values in request logs by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7929
* [PR 1] Add experimental Custom Roles foundation by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7847
* Don't let OpenDAL create a missing config folder by @miquno in https://github.com/dani-garcia/vaultwarden/pull/7935
* Support blob-encrypted ciphers and match upstream's key id checks by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7764
* Implement V2 registration support by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7765
* Implement V2 key rotation support by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7766
* [PR 2] Add administrative cipher access for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7938
* Move the cipher content mapping into its own function by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7952
* Run the Bitwarden SDK's live end-to-end tests against Vaultwarden by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7953
* [PR 3] Add collection permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7951
* Add macOS native credential sync to supported feature flags by @StarHzj in https://github.com/dani-garcia/vaultwarden/pull/7942
* Define threat model by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7957
* Speed up the workflows a bit by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7961
* [PR 4] Add Manage Users permission for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7960
* [PR 5] Add group and policy permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7962
* V2 Encryption followups by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7963
* [PR 6] Add organization data access permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7964
* [PR 7] Add Manage Account Recovery permission for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7965
* Align policy enforcement and status codes with Bitwarden by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7970
* Modernize Rust code and Fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7971
* Misc updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7980
* Return an error instead of panicking on invalid attachment/cipher input by @dmolik in https://github.com/dani-garcia/vaultwarden/pull/7989
* Start support for sync (un)lock in 2026.11.0 onwards by @CRCinAU in https://github.com/dani-garcia/vaultwarden/pull/7986
* Add the Send controls policy (policy 21) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7519
* More check for kdf_upgrade by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7855
* Don't fail login when push device registration fails by @maximilize in https://github.com/dani-garcia/vaultwarden/pull/7378
* Improve Playwright tests by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7752
* [Web 2026.11.0] Add the Autotype GA policy (policy 23) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7994
* Support IPC on Web UI for sync (un)lock >= 2026.11.0 by @CRCinAU in https://github.com/dani-garcia/vaultwarden/pull/8000
* Align several API responses and request checks for 2026.11 by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8001
* Update web vault to v2026.11.0, Playwright tests and dependencies by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8002
* Misc updates and fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8006
* Accept v2 JIT set-password account keys without the client feature flag by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8014
* Update dependencies by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8012
* Add login with passkey by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7968
* Some small Cargo.toml fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8016
* Speed up the admin users overview by @jb2barrels in https://github.com/dani-garcia/vaultwarden/pull/8007
* Implement Send event logging by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8005
* Fix/health feature flag by @mtylerb in https://github.com/dani-garcia/vaultwarden/pull/8011
* SSO: Verify that the userinfo subject matches the id_token subject by @fredrikekre in https://github.com/dani-garcia/vaultwarden/pull/7463
* Warn when dropping an untrusted client IP header by @weebl2000 in https://github.com/dani-garcia/vaultwarden/pull/7480
* Don't block the login response on the new-device email by @maximilize in https://github.com/dani-garcia/vaultwarden/pull/7381
* Add the shared folder routes of the cipher API by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8025
* Add My Items (default user collections) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7776
* Add Sends email verification support by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7363
* Python env to generate docker images by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8031
* Add lastActivityDate to the device responses by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8030
* Keep the sessions when the KDF changes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8046
* Add ssh-ecdsa to supported client feature flags by @TheVoidJulius in https://github.com/dani-garcia/vaultwarden/pull/8053
* Align Send Status Codes with upstream by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8066
* Use a two-digit day in the HTTP Expires date by @farisbasha in https://github.com/dani-garcia/vaultwarden/pull/8055
* Don't answer invalid_grant when the SSO provider is unreachable by @thejdubb02 in https://github.com/dani-garcia/vaultwarden/pull/7785
* Add the org key id, recovery upgrade token and two client flags by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8068
* Deduplicate edit/save collection member checks by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8059
* Misc updates and fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8027
* Trusted device verification by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7769
* Load the events strictly before the continuation token by @Manoj7ar in https://github.com/dani-garcia/vaultwarden/pull/8058
* Make member, group and collection updates atomic by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8070
* Support "Specific people" and allowed domains in Send controls by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8043
* Minor clippy --tests fix by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8073
* Align collection and cipher permissions with Bitwarden by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8075
* Add a release dry run for labeled pull requests by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8077
* Update web vault to v2026.11.2, dependencies and fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8090
* Refine threat model's scope based on usage by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8105
* Switch rustls to aws-lc-rs, ring deprecated by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8038
* Skip the user's collection lookup for the organization vault by @alessandrodiviz in https://github.com/dani-garcia/vaultwarden/pull/8108
* Fix passkey CSS for the new Passkeys tab by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8096
* Update web to v2026.11.5 add other small tweaks by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8112

## New Contributors
* @miquno made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7935
* @StarHzj made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7942
* @dmolik made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7989
* @CRCinAU made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7986
* @maximilize made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7378
* @jb2barrels made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8007
* @mtylerb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8011
* @fredrikekre made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7463
* @weebl2000 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7480
* @TheVoidJulius made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8053
* @farisbasha made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8055
* @thejdubb02 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7785
* @Manoj7ar made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8058
* @alessandrodiviz made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8108

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.5...1.38.0

### 1.37.5 - 2026-11-01
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.5

## Security Fixes
This release contains security fixes for the following advisories. We strongly advise updating as soon as possible.
- Website icons [[GHSA-x9cq-f669-vrr4]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-x9cq-f669-vrr4) (**Medium**, 5.3)
- Emergency access [[GHSA-9pjj-f9g5-3x4c]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-9pjj-f9g5-3x4c) (**Medium**, 4.3)

These are private for now, pending CVE assignment and publishing at a later date.

## Note
This update is required for web vault 2026.7.1+ to turn two-step login methods on or off, and for 2026.9.0+ to take over an account through emergency access. Please update before reporting any issues with them.

## Upgrade notes
- **Web vault:** the bundled web vault is now v2026.10.1. If you serve your own web vault older than v2026.7.1, you might have compatibility issues.
- **Configuration:** invalid values now stop startup with an error. Numeric options have tighter types, so negative or too large values are rejected, for example above 65535 for `LOGIN_RATELIMIT_MAX_BURST`, `TRASH_AUTO_DELETE_DAYS`, `EVENTS_DAYS_RETAIN` or `SMTP_TIMEOUT`, or above 255 for `EMAIL_ATTEMPTS_LIMIT`. The rate limit `*_SECONDS` and `*_MAX_BURST` options, `DATABASE_TIMEOUT` and `DATABASE_IDLE_TIMEOUT` must be at least 1, `DATABASE_MIN_CONNS` can't be larger than `DATABASE_MAX_CONNS`, and `DUO_CONTEXT_PURGE_SCHEDULE` and `PURGE_INCOMPLETE_SSO_AUTH` must be empty or a valid cron expression.

## What's Changed
* Close WebSocket connections that stop responding by @Cassian433 in https://github.com/dani-garcia/vaultwarden/pull/7807
* Validate the Duo and SSO purge schedules on startup by @NotAFlightRisk in https://github.com/dani-garcia/vaultwarden/pull/7819
* docs: fix "runnning" typo in playwright README by @ump45nose in https://github.com/dani-garcia/vaultwarden/pull/7787
* docs: fix Playwright test env link by @dajiaohuang in https://github.com/dani-garcia/vaultwarden/pull/7739
* Fix group import to update groups on data change by @Jogius in https://github.com/dani-garcia/vaultwarden/pull/7671
* [Web 2026.9.0] Support new Emergency Access password payload by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7746
* [Web 2026.9.0] Support new account recovery password payload by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7747
* [web-v2026.7.1] 2FA userVerificationToken for Authenticator, Email and Duo by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7563
* Fix email 2FA for SSO logins on iOS and Android by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7827
* Update web-vault to v2026.8.0 by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7828
* Add revision_date to org policies by @will-lottkowitz-prism in https://github.com/dani-garcia/vaultwarden/pull/7571
* Add Windows desktop Autotype feature flags and policy support by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7808
* Add `biometrics-sdk-ipc` feature flag (closes #7812) by @cad0p in https://github.com/dani-garcia/vaultwarden/pull/7813
* Delete auth requests when deleting a user by @Cassian433 in https://github.com/dani-garcia/vaultwarden/pull/7837
* Add unsupported riscv64 architecture by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7859
* api/icons: fix typos in the minimum PNG size comment by @ump45nose in https://github.com/dani-garcia/vaultwarden/pull/7867
* docs: fix connect-src description grammar by @ump45nose in https://github.com/dani-garcia/vaultwarden/pull/7866
* Update dependencies by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7882
* Misc fixes regarding jobs and config by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7858
* Send null org key for unconfirmed members in sync by @minchinweb in https://github.com/dani-garcia/vaultwarden/pull/7850
* Return stored manage flag for groups in collections/details by @deltatree in https://github.com/dani-garcia/vaultwarden/pull/7795
* Fix bulk cipher share response for SDK clients by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7831
* Upgrade to Rocket v0.5.2 by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7890
* Fix typo in vaultwarden.env by @Arthurmeade12 in https://github.com/dani-garcia/vaultwarden/pull/7864
* Remove expired cookies from the icon cookie jar by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7905
* fix(attachments): enforce quota at v2 metadata reservation by @lucavb in https://github.com/dani-garcia/vaultwarden/pull/7450
* Align cipher org checks & attachment notification with upstream by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7906
* Document two feature flags in .env.template by @MichaelMuClaude in https://github.com/dani-garcia/vaultwarden/pull/7841
* Fix push device unregistration endpoint by @xkmttc in https://github.com/dani-garcia/vaultwarden/pull/7891
* Don't return internal error details in bulk member responses; gate SSO token logging by @tauanbinato in https://github.com/dani-garcia/vaultwarden/pull/7777
* [Web 2026.9.0] Add Fill Assist + Policy support by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7791
* Add registration email verification clicked endpoint by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7790
* Make 2FA remember duration configurable by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7421
* Bump user revision once for bulk cipher move by @MichaelMuClaude in https://github.com/dani-garcia/vaultwarden/pull/7840
* Send logout notification when deleting a user by @Cassian433 in https://github.com/dani-garcia/vaultwarden/pull/7839
* Two small fixes for upstream parity by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7918
* Add missing HTTP auth and policy revocation audit events by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7919
* Clippy fixes, crate and web-vault updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7920
* Escape request values in log messages by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7921

## New Contributors
* @Cassian433 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7807
* @NotAFlightRisk made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7819
* @ump45nose made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7787
* @dajiaohuang made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7739
* @Jogius made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7671
* @will-lottkowitz-prism made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7571
* @minchinweb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7850
* @deltatree made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7795
* @Arthurmeade12 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7864
* @lucavb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7450
* @MichaelMuClaude made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7841
* @xkmttc made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7891
* @tauanbinato made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7777

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.4...1.37.5

### 1.37.4 - 2026-10-05
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.4

## Security Fixes
This release contains security fixes for the following advisories. We strongly advise updating as soon as possible.
- Organization member revocation [[GHSA-69q9-v8p6-xvx3]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-69q9-v8p6-xvx3) (**High**, 8.1)
- Two-factor authentication [[GHSA-7jg8-8m5x-6j9r]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-7jg8-8m5x-6j9r) (**Medium**, 6.8)
- Organization invitations [[GHSA-v576-3wvq-xh3c]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-v576-3wvq-xh3c) (**Medium**, 6.8)
- Attachments [[GHSA-q5x6-grh5-fqgc]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-q5x6-grh5-fqgc) (**Medium**, 6.5)
- Organization event logs [[GHSA-64mc-4p6f-r7x9]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-64mc-4p6f-r7x9) (**Medium**, 4.3)
- Cipher sharing [[GHSA-7ccc-c43j-4p36]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-7ccc-c43j-4p36) (**Medium**, 4.3)
- Organization API key [[GHSA-qwx4-wcv4-mpcv]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-qwx4-wcv4-mpcv) (**Low**, 3.8)
- Additional dependency updates and minor security enhancements

These are private for now, pending CVE assignment and publishing at a later date.

> [!NOTE]
> If an organization has Admins you don't fully trust, consider rotating its API key after updating (Admin Console → Settings → Rotate API key). Before this release, Admins could also view the key.

## Upgrade notes
- **Reverse proxies:** with `IP_HEADER=X-Forwarded-For`, the client IP is now the rightmost address that isn't in `IP_HEADER_TRUSTED_PROXIES` (it used to be the leftmost). If you have several proxies in a row, for example a CDN in front of nginx, add all of them to `IP_HEADER_TRUSTED_PROXIES`. Otherwise the address of the proxy in front is used for rate limiting and logs.
- **Sends:** `bw send receive` on CLI 2026.4.2 and older no longer works, the same as against Bitwarden's own servers since v2026.8.0. Creating and managing Sends works on all clients.
- **Feature flags:** these flags were removed because no client reads them anymore: `ssh-agent`, `ssh-key-vault-item`, `mutual-tls`, `anon-addy-self-host-alias`, `simple-login-self-host-alias`, `pm-25373-windows-biometrics-v2`, `pm-26340-linux-biometrics-v2`, `desktop-ui-migration-milestone-1` to `-4`, `cxp-import-mobile` and `cxp-export-mobile`. If `EXPERIMENTAL_CLIENT_FEATURE_FLAGS` still lists one of them, startup logs a warning and saving settings in the admin panel fails until it's removed.
- **Duo:** `DUO_USE_IFRAME` (the deprecated Traditional Prompt) is removed and ignored if set.
- **Custom templates:** there's a new email template, `email/recover_twofactor`, sent after a login with a two-step recovery code.
- The legacy `POST /identity/accounts/register` and `POST /api/accounts/prelogin` endpoints are removed. No current client uses them.
- When using a MariaDB or MySQL server which does not support native TLS/SSL encrypted connections, using the Alpine image of Vaultwarden might fail to connect. Add `MARIADB_TLS_DISABLE_PEER_VERIFICATION=1` as an environment variable to your Vaultwarden server environment, and it will start running again.

## What's Changed
* [Web 2026.9.0] Support the vault banner policy by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7748
* Add support for basic auth response client feature flag by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7745
* [web-v2026.8.1] store the user key ID by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7693
* Add organizationsNew and policiesNew to sync response by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7666
* Add `pm-32009-new-item-types` feature flag by @bdd in https://github.com/dani-garcia/vaultwarden/pull/7478
* Update Crates, GHA and JS by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7751
* Add `pm-34171-card-scanner` feature flag by @bdd in https://github.com/dani-garcia/vaultwarden/pull/7477
* set user_created bool for each separate invitation by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/7753
* Fix revoked org members retaining access to org ciphers by @abhiShandy in https://github.com/dani-garcia/vaultwarden/pull/7554
* Ensure all user checked routes are confirmed by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7763
* Fix cortex-a53 build issues when using xx-cargo by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7774
* Add `undetermined-cipher-scenario-logic` feature flag (closes #7801) by @cad0p in https://github.com/dani-garcia/vaultwarden/pull/7802
* Add Windows native credential sync to supported feature flags by @KingIronMan2011 in https://github.com/dani-garcia/vaultwarden/pull/7798
* Hide the whole change-email section when EMAIL_CHANGE_ALLOWED is false by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7759
* Fix Clippy warnings across all targets by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7782
* Admin reset: 2fa email fallback need a verified email by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7770
* Sends cleanup: remove legacy endpoints and align with upstream by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7806
* Remove legacy API endpoints and compatibility code by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7809
* Align API with upstream and remove unwraps by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7810
* Update crates, Rust and other dependencies by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7814

## New Contributors
* @bdd made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7478
* @abhiShandy made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7554
* @cad0p made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7802
* @KingIronMan2011 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7798

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.3...1.37.4


[Join Discussion](https://github.com/dani-garcia/vaultwarden/discussions/7823)

### 1.37.3 - 2026-09-13
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.3

## What's Changed
* Fix password change with newer web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7634
* chore: remove duplicate "the" in ciphers.rs comment by @mvanhorn in https://github.com/dani-garcia/vaultwarden/pull/7254
* Ignore reset-password auto-enroll when mail is disabled by @xhon-pelushi in https://github.com/dani-garcia/vaultwarden/pull/7585
* Fix migration for MariaDB 12.2.2 by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7265
* Add SSO_SIGNUPS_ALLOWED by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7272
* log_event take enum parameter not i32 by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7656
* Misc Updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7676
* Update rust docker version by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7689
* Fix organization import failing with missing field groups by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7699
* Add `pm-32413-multi-client-password-management` feature flag by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7677
* Log IP/username on two-factor email-login credential failures by @crahn in https://github.com/dani-garcia/vaultwarden/pull/7654
* Support admin reset 2fa by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7435
* fix(security): revoke 2FA remember tokens when credentials or 2FA change by @BryanFRD in https://github.com/dani-garcia/vaultwarden/pull/7682
* fix(security): rate limit prelogin and auth request endpoints by @BryanFRD in https://github.com/dani-garcia/vaultwarden/pull/7681
* fix: Correct invalid comment syntax in .dockerignore by @niniconi in https://github.com/dani-garcia/vaultwarden/pull/7274
* Update Rust and adjust DockerSettings by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7690
* Route service clients through shared HTTP setup by @txase in https://github.com/dani-garcia/vaultwarden/pull/7639
* Fix iOS registration token response by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7714
* Use insert_into when possible by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6437
* Fix archiveDate update by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7722

## New Contributors
* @mvanhorn made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7254
* @xhon-pelushi made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7585
* @crahn made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7654
* @BryanFRD made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7682
* @niniconi made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7274

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.2...1.37.3

### 1.37.2 - 2026-08-22
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.2

## Note

This update is required for support with clients with version 2026.8.0+, please update before reporting any issues with them.

> [!IMPORTANT]
> Also read #7615 for more details if you still have client issues!

## What's Changed
* Fix Debian cross-linking with xx-cargo by @alexliluz in https://github.com/dani-garcia/vaultwarden/pull/7524
* Fix playwright test by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7548
* Misc fixes and updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7558
* Include user email in successful login logs by @lmogthb in https://github.com/dani-garcia/vaultwarden/pull/7496
* Fix sendmail executable permission check by @p-boenisch in https://github.com/dani-garcia/vaultwarden/pull/7483
* add dummy revisionDate by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/7608

## New Contributors
* @alexliluz made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7524
* @lmogthb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7496
* @p-boenisch made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7483

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.1...1.37.2

### 1.37.1 - 2026-07-29
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.1

## Note

This patch release resolves the issues with invites.
If you have applied any workaround to fix this locally, please revert those fixes to prevent possible other issues.

I'm sorry that it took some time to check and validate this fix.

Also, this release fixes an issue (#7475) with all the Alpine based images which are build using https://github.com/BlackDex/rust-musl/.
An issue with the build image OpenSSL compilation is resolved and those are used to build the new `alpine` tagged containers.

## What's Changed
* Always send initOrganization and orgUserHasExistingUser in invite URL by @vikfox in https://github.com/dani-garcia/vaultwarden/pull/7482
* Indirectly resolved #7475 by using newer rust-musl build images which had a compilation issue with OpenSSL.

## New Contributors
* @vikfox made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7482

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.0...1.37.1

### 1.37.0 - 2026-07-24
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.0

## Note
This update is required for support with clients with version 2026.7.0+, please update before reporting any issues with them.

## Security Fixes
This release contains security fixes for the following advisories. We strongly advice to update as soon as possible.
- SSRF via the icon endpoint [[GHSA-hw4g-2v3f-74x5]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-hw4g-2v3f-74x5) [[GHSA-vh5m-fc9v-m84g]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-vh5m-fc9v-m84g) (**Medium**, 5.8 / 6.3)
- Cross-Organization Cipher Access [[GHSA-xwf8-pjh7-h589]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-xwf8-pjh7-h589) (**Medium**, 5.9)
- Organization Policy Bypass on Directory Import [[GHSA-88qc-6ch9-mc3j]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-88qc-6ch9-mc3j) (**Medium**, 5.5)
- Send Access-Count Bypass [[GHSA-rxhg-2pw9-vf25]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-rxhg-2pw9-vf25) (**Medium**, 5.3)
- Unauthenticated WebSocket Flooding DDOS [[GHSA-96f7-78q5-j345]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-96f7-78q5-j345) (**Medium**, 5.3)
- Cross-Organization Secret Sharing [[GHSA-455c-vgg9-jxw8]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-455c-vgg9-jxw8) (**Medium**, 4.3)
- Organization Import Authorization [[GHSA-f3qw-qg77-hmm4]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-f3qw-qg77-hmm4)[[GHSA-jq2g-h4xr-4mcr]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-jq2g-h4xr-4mcr) (**Medium**, 4.3)
- Organization Data Enumeration via the Manager role [[GHSA-rqf8-2568-r7mc]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-rqf8-2568-r7mc) (**Medium**, 4.3)

These are private for now, pending CVE assignment and publishing at a later date.

## What's Changed
* OpenDAL S3 parameter support by @txase in https://github.com/dani-garcia/vaultwarden/pull/6127
* Fix SSO Cookie path by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7187
* fix email 2fa for bw cli by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/7225
* sso_auth improvements by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7197
* Reject unrecognised DATABASE_URL instead of silent SQLite fallback by @mfw78 in https://github.com/dani-garcia/vaultwarden/pull/7061
* Switch to `xx-cargo` by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6640
* Updates and fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7235
* Switch to Edition 2024, more clippy lints, and less macro calls by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7200
* Serve Apple app site association file by @user71424q in https://github.com/dani-garcia/vaultwarden/pull/7191
* Update Rust, Crates and GHA by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7307
* Fix enforce blocked by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7246
* Admin password recovery endpoint change by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7270
* fix(sends): emit hideEmail as non-null boolean in sync response by @kvdb in https://github.com/dani-garcia/vaultwarden/pull/7283
* Org membership delete remove Invitation by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7284
* [v2026.5.0] Registration request update by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7295
* [v2026.5.0] PutPolicy now using vnext format by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7296
* 2026.6.0 send support by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7346
* Add SSO_AUTHORIZE_BODY by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7357
* Add `pm-26340-linux-biometrics-v2` feature flag by @pilotstew in https://github.com/dani-garcia/vaultwarden/pull/7358
* improve CI by @TriplEight in https://github.com/dani-garcia/vaultwarden/pull/6991
* Misc updates and fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7406
* Remove old compatibility code by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7434
* Fix compilation with newer `rust-musl` version by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7453
* Fix Custom Role CSS for new dialog markup by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7442
* Remove unused fields by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7458
* Update API response, crates and GHA by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7470
* Trusted proxy support, unauthenticated rate limit & other fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7472

## New Contributors
* @mfw78 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7061
* @user71424q made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7191
* @kvdb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7283
* @pilotstew made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7358
* @TriplEight made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6991
* @tom27052006 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7442

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.36.0...1.37.0

### 1.36.0 - 2026-05-03
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.36.0

## Security Fixes
This release contains security fixes for the following advisories. We strongly advice to update as soon as possible.
- SSO Login CSRF
  [GHSA-pfp2-jhgq-6hg5](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-pfp2-jhgq-6hg5)
  [GHSA-w6h6-8r66-hcv7](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-w6h6-8r66-hcv7)
- User/Organization Enumeration
  [GHSA-hxqh-ff5p-wfr3](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-hxqh-ff5p-wfr3)
- SSO existing-user binding
  [GHSA-j4j8-gpvj-7fqr](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-j4j8-gpvj-7fqr)
  [GHSA-6x5c-84vm-5j56](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-6x5c-84vm-5j56)
- SSRF via Icon Endpoint
  [GHSA-72vh-x5jq-m82g](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-72vh-x5jq-m82g)
- Some crate's updated and other minor security enhancements

These are private for now, pending CVE assignment.


## Notes
- Archiving of items is available
  https://bitwarden.com/blog/keep-your-vault-tidy-with-item-archiving/
  https://bitwarden.com/nl-nl/help/managing-items/#archive
- Web Vault updated to v2026.4.1


## What's Changed
* SSO fallback to UserInfo preferred_username by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7128
* Dummy identifier need to pass for a guid by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7154
* add new /identity/accounts/prelogin/password by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/7156
* Add DuckDuckGo browser device type by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7147
* Apply `duration_suboptimal_units` lint findings by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7144
* Apply `ref_option` lint findings by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7143
* Fix hardcoded sso identifier by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7157
* Update crates and fix a nightly lint by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7161
* Fix Host/IP resolving by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7162
* Several SSO Fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7163
* Add support for archiving items by @matt-aaron in https://github.com/dani-garcia/vaultwarden/pull/6916
* Fix favicon fetching to check all icon links instead of just the first one by @Shocker in https://github.com/dani-garcia/vaultwarden/pull/6880
* Fix merge conflict by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7164
* Replace organization_uuid unwrap with proper error handling by @xjohnyknox in https://github.com/dani-garcia/vaultwarden/pull/6936
* fix: return Err instead of panic on unknown cipher atype in to_json() by @mango766 in https://github.com/dani-garcia/vaultwarden/pull/7068
* Allow SQLite to be linked against dynamically by @ISSOtm in https://github.com/dani-garcia/vaultwarden/pull/7057
* Update crates and web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7171
* Update hickory by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7175

## New Contributors
* @matt-aaron made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6916
* @Shocker made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6880
* @xjohnyknox made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6936
* @mango766 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7068
* @ISSOtm made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7057


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.8...1.36.0

You can discuss this release here https://github.com/dani-garcia/vaultwarden/discussions/7177

### 1.35.8 - 2026-04-25
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.8

## What's Changed
* Dummy org Master password policy auth fix by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7097
* Fix recovery-code not working by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7102
* Fix invalid refresh token response by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7105
* Update Rust, Crates, GHA and fix a DNS issue by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7108
* Update web-vault and crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7121


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.7...1.35.8

### 1.35.7 - 2026-04-13
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.7

## What's Changed
* Fix 2FA for Android by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7093


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.6...1.35.7

### 1.35.6 - 2026-04-12
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.6

## Notes
The previous release contained an issue where Two Factor Remember Tokens and Recovery Tokens were not accepted at all.
This has been fixed now in this release.


## What's Changed
* Fix MFA Remember by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7085


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.5...1.35.6

### 1.35.5 - 2026-04-12
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.5

## Security Fixes
This release contains security fixes for the following advisories. We strongly advice to update as soon as possible.
- [GHSA-937x-3j8m-7w7p](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-937x-3j8m-7w7p) Unconfirmed Owner Can Purge Entire Organization Vault.
- [GHSA-569v-845w-g82p](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-569v-845w-g82p) Cross-Org Group Binding Enables Unauthorized Read And Write Access Into Another Organization
- [GHSA-6j4w-g4jh-xjfx](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-6j4w-g4jh-xjfx) Refresh tokens not invalidated on security stamp rotation

These are private for now, pending CVE assignment.

## Notes
- The admin templates have changed, please update them if you override these via templates.
- Two Factor Remember Tokens are now valid for max 30 days. Old tokens are invalid directly after upgrading.

## What's Changed
* apply policies only to confirmed members by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6892
* Feat(config): add feature flag for Safari account switching by @DerPlayer2001 in https://github.com/dani-garcia/vaultwarden/pull/6891
* fix: add ForcePasswordReset to api key login by @montdidier in https://github.com/dani-garcia/vaultwarden/pull/6904
* Add Webauthn related origins flag to known flags. by @pasarenicu in https://github.com/dani-garcia/vaultwarden/pull/6900
* Add 30s cache to SSO exchange_refresh_token by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6866
* Add cxp-import-mobile and cxp-export-mobile: feature flags on mobile by @phoeagon in https://github.com/dani-garcia/vaultwarden/pull/6853
* Misc updates and fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6910
* Support new desktop origin on CORS by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6920
* Fix `checkout` action version by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6921
* Fix apikey login by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6922
* Fix email header base64 padding by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6961
* Update Feature Flags by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6981
* Update crates and GHA by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6980
* Use protected CI environment by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7004
* Fix 2FA Remember to actually be 30 days by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6929
* Misc Updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7027
* Switch to `attest` action by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7017
* Rotate refresh-tokens on sstamp reset by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7031
* Misc org fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7032
* Fix empty string FolderId by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7048
* Disable deployments for release env by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/7033
* Fix Send icons by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7051
* prevent managers from creating collections by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6890
* Change SQLite backup to use VACUUM INTO query by @getaaron in https://github.com/dani-garcia/vaultwarden/pull/6989
* Handle `SIGTERM` and `SIGQUIT` shutdown signals. by @0x484558 in https://github.com/dani-garcia/vaultwarden/pull/7008
* Do not display unavailable 2FA options by @0x484558 in https://github.com/dani-garcia/vaultwarden/pull/7013
* Fix logout push identifiers and send logout before clearing devices by @qaz741wsd856 in https://github.com/dani-garcia/vaultwarden/pull/7047
* Fix windows build issues by @idontneedonetho in https://github.com/dani-garcia/vaultwarden/pull/7065
* Crate and GHA updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7081

## New Contributors
* @DerPlayer2001 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6891
* @montdidier made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6904
* @pasarenicu made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6900
* @phoeagon made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6853
* @getaaron made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6989
* @0x484558 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7008
* @qaz741wsd856 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7047
* @idontneedonetho made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7065

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.4...1.35.5

### 1.35.4 - 2026-02-23
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.4

## Security Fixes
This release contains security fixes for the following advisories. We strongly advice to update as soon as possible.
- [GHSA-w9f8-m526-h7fh](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-w9f8-m526-h7fh). This vulnerability would allow an attacker to access a cipher from a different user (fully encrypted) if they already know its internal UUID.
- [GHSA-h4hq-rgvh-wh27](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-h4hq-rgvh-wh27). This vulnerability allows an attacker with manager-level access within an organization to modify collections they can access, even if they do not have management permissions for them.
- [GHSA-r32r-j5jq-3w4m](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-r32r-j5jq-3w4m). This vulnerability allows an attacker with manager-level access within an organization to modify collections they are not assigned.

These are private for now, pending CVE assignment.

## What's Changed
* Update Rust and Crates and GHA by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6843
* hide remember 2fa token by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6852
* fix(send_invite): invite links by @proofofcopilot in https://github.com/dani-garcia/vaultwarden/pull/6824
* Misc organization fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6867

## New Contributors
* @proofofcopilot made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6824

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.3...1.35.4

### 1.35.3 - 2026-02-10
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.3

## Security Fixes

This release contains security fixes for the following advisory. We strongly advice to update as soon as possible if you believe it could affect you.
- [GHSA-h265-g7rm-h337](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-h265-g7rm-h337) (Publication in process, waiting for CVE assignment)
  This vulnerability would allow an authenticated attacker that is part of an organization to access items from collections to which the attacker does not belong.

## What's Changed
* Fix User API Key login by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6712
* use email instead of empty name for webauhn by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6733
* hide password hints via CSS by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6726
* fix email as 2fa with auth requests by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6736
* Update crates, web-vault, js, workflows by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6749
* refactor: improve tooltips in diagnostics page by @tessus in https://github.com/dani-garcia/vaultwarden/pull/6765
* Empty AccountKeys when no private key by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6761
* fix error message for purging auth requests by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6776
* Misc updates, crates, rust, js, gha, vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6799
* Update crates and web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6810
* Fix org-details issue by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6811


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.2...1.35.3

### 1.35.2 - 2026-01-09
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.2

## Notable changes

Fixed an issue with the web-vault which prevent creating an organization.

## What's Changed
* update web-vault to fix org creation by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6646
* return no content with status code 204 by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6665
* allow MasterPasswordHash for Android by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6673
* improve sso callback path by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6676
* Fix web-vault version check and update web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6686


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.1...1.35.2

### 1.35.1 - 2025-12-30
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.1

## Notable changes
- Fixed issue with applications being logged out after upgrading due to changes to refresh token parsing
- Updated web vault to 2025.12.1
- Correctly publish `alpine` tag, which was missing in 1.35.0

## What's Changed
* Update lockfile by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6600
* Re-add `alpine` tag by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6626
* Misc updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6627
* Try old refresh token if we fail to decode jwt by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6629


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.35.0...1.35.1

### 1.35.0 - 2025-12-27
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.35.0

## Notable changes
- Implemented support for SSO with OpenID Connect, https://github.com/dani-garcia/vaultwarden/wiki/Enabling-SSO-support-using-OpenId-Connect
- Updated web vault to 2025.12.0
- Added support for future mobile apps with versions 2026.1.0+
- This is the first vaultwarden release using [immutable releases](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/immutable-releases) and release attestation!

## What's Changed
* Fix multi delete slowdown by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6144
* Perform same checks when setting kdf by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6141
* SSO using OpenID Connect by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/3899
* Delete SSO.md by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6152
* Update webauthn-rs to 0.5.x by @zUnixorn in https://github.com/dani-garcia/vaultwarden/pull/5934
* a little cleanup after SSO merge by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6153
* Fix link to point to the wiki by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6157
* Fix Email 2FA for mobile apps by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6156
* Update Rust to 1.89.0 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6150
* Fix several more multi select push issues by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6151
* Fix minor typo by @ncguk in https://github.com/dani-garcia/vaultwarden/pull/6165
* Update crates, fixes some yanked crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6167
* Fix WebauthN issue with Software Keys by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6168
* Fix Playwright test conf and update deps by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6176
* Misc updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6185
* fix typo in description of helo_name by @Flottegurke in https://github.com/dani-garcia/vaultwarden/pull/6194
* Fix Playwright by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6206
* Switch to GHA's concurrency control by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6164
* Make database connection pool dynamic by @Samoth69 in https://github.com/dani-garcia/vaultwarden/pull/6166
* Re-add `if` check to release workflow by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6227
* Fix Webauthn/Passkey 2FA migration/validation issues by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6190
* refactor(config): update template, add validation by @tessus in https://github.com/dani-garcia/vaultwarden/pull/6229
* Show SSO_ALLOW_UNKNOWN_EMAIL_VERIFICATION in admin by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6235
* Update crates, gha and web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6234
* Fix panic around sso_master_password_policy by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6233
* make webauthn more optional by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6160
* Fix 2fa recovery endpoint by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6240
* update trivy-action to v0.33.0 by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6248
* update web vault to v2025.9.1 and allow new policy by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6340
* prevent changing collections when hide_passwords is true by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6278
* Fix `sso_user` dropped on `User::save` by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6262
* Change OIDC dummy identifier by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6263
* add new billing warnings endpoint by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6369
* Add auth_request pending endpoint by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6368
* Fix Org identifier by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6364
* add mail address change warning for invited accounts by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6377
* add missing media-src directive by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6381
* add seat limit for the invite dialog by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6371
* [Playwright] Improvements around node by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6321
* Use Diesels MultiConnections Derive by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6279
* Improve protected actions by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6411
* Fix issue with key-rotation and emergency-access by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6421
* Optimizations and build speedup by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6339
* Use an older version of mariadb to prevent a panic by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6453
* Playwright against abitrary web-vault by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6380
* Fix KDF Change with new web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6458
* Fix: admin theme emoji alignment by @joepduin in https://github.com/dani-garcia/vaultwarden/pull/6459
* remove invalid emergency access dummy value by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6463
* Add `pm-25373-windows-biometrics-v2` feature flag by @Ephemera42 in https://github.com/dani-garcia/vaultwarden/pull/6468
* Switch to multiple runners per arch by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6472
* Fix icon redirect caching by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6487
* Fix around singleorg policy by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6247
* fix email as 2fa provider by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6473
* Update crates and Rust version by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6485
* Add option to prefer IPv6 resolving by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6494
* Some small admin js/css updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6501
* Update crates and workflows and some fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6508
* Fixed a typo in the default TTL value by @k725 in https://github.com/dani-garcia/vaultwarden/pull/6528
* Iterate over tags on release by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6518
* Org.put_policy type not in body anymore by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6514
* Android want response property in camelCase by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6513
* Fix admin invite with SSO by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6498
* Improve sso auth flow by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6205
* fix email as 2fa for sso by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6495
* Fix release workflow by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6532
* Further fixes for the release workflow by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6533
* add empty /api/tasks endpoint by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6557
* Revert to gzip compression by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6566
* support UriMatchDefaults policy by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6570
* Add new accountKeys and masterPasswordUnlock fields by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6572
* Update crates and Rust by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6551
* Add UserDecryption on /sync too by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6574
* Update web-vault to v2025.12.0 by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6577
* Fix posting cipher with readonly collections by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6578
* Update crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6585
* Simplify binary extraction by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6554
* Remove unnecessary output sharing between jobs by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6555
* Add wrapped named variants to UserDecryptionOptions by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6598

## New Contributors
* @zUnixorn made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5934
* @ncguk made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6165
* @Flottegurke made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6194
* @Samoth69 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6166
* @joepduin made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6459
* @k725 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6528

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.34.3...1.35.0

### 1.34.3 - 2025-07-30
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.34.3

## Notable changes
This release should fix an issue with MySQL/MariaDB database connections when using the Alpine images.
The alpine build image has reverted to use MariaDB Connector/C v3.4.5 which resolved the issue.

## What's Changed
* Update crates to trigger rebuild for mysql issue by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6111
* fix hiding of signup link by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6113


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.34.2...1.34.3

### 1.34.2 - 2025-07-27
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.34.2

## Notable changes
- Updated web vault to 2025.7.0
- Included experimental support for S3 file backend using OpenDAL. This currently requires compiling from source with the `s3` feature flag, check https://github.com/dani-garcia/vaultwarden/pull/5626 for more details.

## What's Changed
* fix css to hide login with passkey by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5890
* fix css for locked screen by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5905
* Abstract persistent files through Apache OpenDAL by @txase in https://github.com/dani-garcia/vaultwarden/pull/5626
* Some small admin updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5909
* Fix and improvements to password policies by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5923
* Update Alpine to version 3.22 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5938
* make css for login-page position independent by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5906
* Minor fixes to copy in `.env.template` by @nickgrim in https://github.com/dani-garcia/vaultwarden/pull/5928
* Update crates and web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5955
* allow signup for invited users by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5967
* fix account recovery withdrawal by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5968
* Fix an issue with yubico keys not validating by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5991
* Misc Updates and favicon fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5993
* Update flags version and enable manual error reporting by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5994
* Use existing reqwest client for AWS S3 requests by @txase in https://github.com/dani-garcia/vaultwarden/pull/5917
* Fix v2025.6.x clients and newer to delete items by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6004
* chore: fix some minor issues in the comments by @mountdisk in https://github.com/dani-garcia/vaultwarden/pull/5998
* fix hiding email as 2fa provider by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6026
* Update web-vault and admin resources by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6044
* improve the usage section of the README by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6041
* close unmatched left parenthesis in the README by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6046
* Update crates, workflow and issue template by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6056
* Update release.yml by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/6057
* fix hash reference in release.yml by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6058
* Fix digest SHA extraction step by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/6059
* Hide login form custom fields by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/6054
* Adjust issue template by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6096
* fix: resolve group permission conflicts with multiple groups by @DasCanard in https://github.com/dani-garcia/vaultwarden/pull/6017
* Update crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/6100
* fix account key rotation by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/6105

## New Contributors
* @txase made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5626
* @nickgrim made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5928
* @mountdisk made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5998
* @DasCanard made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/6017

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.34.1...1.35.0

### 1.34.1 - 2025-05-26
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.34.1

## What's Changed
* Fix admin diagnostics crash by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5886


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.34.0...1.34.1

### 1.34.0 - 2025-05-26
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.34.0

## Notable changes
- Updated web-vault to v2025.5.0
- Implemented new registration flow with email verification
- Added support for some feature flags (mutual TLS, attachment export, AnonAddy/SimpleLogin self host)

## What's Changed
* Update crates & fix CVE-2025-25188 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5576
* Fix db issues with Option<> values and upd crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5594
* allow CLI to upload send files with truncated filenames by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5618
* Update Rust to 1.85.0 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5634
* Use subtle to replace deprecated ring::constant_time::verify_slices_are_equal by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5680
* Add support for mutual-tls feature flag by @bennettmsherman in https://github.com/dani-garcia/vaultwarden/pull/5698
* Add AnonAddy/SimpleLogin self host feature flag by @PseudoResonance in https://github.com/dani-garcia/vaultwarden/pull/5694
* Implement new registration flow with email verification by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5215
* Some fixes for the new web-vault and updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5703
* Update Rust, Crates and other deps by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5709
* Update deps and web-vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5742
* Fix invited user registration without SMTP by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5712
* Fix mysqlclient-sys building by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5743
* Really fix building by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5745
* Update Rust to 1.86.0 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5744
* Verify templates in CI by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5748
* Add Docker Templates pre-commit check by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5749
* Fix debian docker building by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5752
* Updates and general fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5762
* On member invite and edit access_all is not sent anymore by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5673
* respond with cipher json when deleting attachments by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5823
* feat: add feature flag export-attachments by @tessus in https://github.com/dani-garcia/vaultwarden/pull/5784
* Fix Yubico toggle by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5833
* Fix minimum Android version for self-host email alias feature flags by @PseudoResonance in https://github.com/dani-garcia/vaultwarden/pull/5802
* feat: add ip address in logs when email 2fa token is invalid or not available by @tessus in https://github.com/dani-garcia/vaultwarden/pull/5779
* Update Rust, Crates and Web-Vault by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5860
* Add totp menu feature flag by @moodejb123 in https://github.com/dani-garcia/vaultwarden/pull/5850
* Remove Hide Business scss rules by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5855
* Toggle providers using class by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5832
* Remove old client version check by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5874
* web-client now request email 2fa by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5871
* Update admin interface by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5880
* Sync with Upstream by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5798

## New Contributors
* @bennettmsherman made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5698
* @PseudoResonance made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5694
* @moodejb123 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5850

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.33.2...1.34.0

### 1.33.2 - 2025-02-09
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.33.2

## What's Changed
* Update workflows and enhance security by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5537
* Update crates & fix CVE-2025-24898 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5538
* add bulk-access endpoint for collections by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5542
* Fix icon redirect not working on desktop by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5536
* Show assigned collections on member edit by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5556


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.33.1...1.33.2

### 1.33.1 - 2025-02-03
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.33.1

## General mention
This release has some minor issues fixed like:
- Icon's not working on the Desktop clients
- Invites not always working
- DUO settings not able to configure
- Manager rights
- Mobile client sync issues fixed

## What's Changed
* hide already approved (or declined) auth_requests by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5467
* let invited members access OrgMemberHeaders by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5461
* Make sure the icons are displayed correctly in desktop clients by @WinLinux1028 in https://github.com/dani-garcia/vaultwarden/pull/5469
* Fix passwordRevisionDate format by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5477
* add and use new event types by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5482
* Fix Duo Field Names for Web Client by @ratiner in https://github.com/dani-garcia/vaultwarden/pull/5491
* Allow all manager to create collections again by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5488
* Update Rust to 1.84.1 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5508

## New Contributors
* @WinLinux1028 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5469
* @ratiner made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5491

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.33.0...1.33.1

### 1.33.0 - 2025-01-25
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.33.0

## Security Fixes
This release contains security fixes for the following advisories.
And we strongly advice to update as soon as possible.

- [GHSA-f7r5-w49x-gxm3](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-f7r5-w49x-gxm3)
  This vulnerability is only possible if you do not have an `ADMIN_TOKEN` configured and open links or pages you should not trust anyway. Ensure you have an `ADMIN_TOKEN` configured to keep your admin environment save.
- [GHSA-h6cc-rc6q-23j4](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-h6cc-rc6q-23j4)
  This vulnerability is only possible if someone was able to gain access to your Vaultwarden Admin Backend. The attacker could then change some settings to use sendmail as mail agent but adjust the settings in such a way that it would use a shell command. It then also needed to craft a special favicon image which would have the commands embedded to run during for example sending a test email.
- [GHSA-j4h8-vch3-f797](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-j4h8-vch3-f797)
  This vulnerability affects all users who have multiple Organizations and users which are able to create a new organization or have admin or owner rights on at least one organization. The attacker does need to know the Organization UUID of the Organization it want's to attack or compromise though.

## Notable changes
- Updated web-vault to v2025.1.1
- Added partial *manage* role support for collections
- Manager role is converted to a Custom role with either Manage All Collections or per collection.
  Admins and Owners probably want to check and verify if the rights are still correct.
- The OCI containers and binaries are _signed_ via [GitHub Attestations](https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations/using-artifact-attestations-to-establish-provenance-for-builds#verifying-artifact-attestations-with-the-github-cli)
  This allows you to verify an OCI image or even the `vaultwarden` binary located within the OCI image.


These vulnerabilities affects 

## What's Changed
* Add `inline-menu-positioning-improvements` feature flag by @Ephemera42 in https://github.com/dani-garcia/vaultwarden/pull/5313
* Fix issues when uri match is a string by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5332
* Add TOTP delete endpoint by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/5327
* fix group issue in send_invite by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5321
* Update crates and GHA by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5346
* Refactor the uri match fix and fix ssh-key sync by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5339
* Add partial role support for manager only using web-vault v2024.12.0 by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5219
* Fix issue with key-rotate by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5348
* fix manager role in admin users overview by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5359
* Prevent new users/members to be stored in db when invite fails by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5350
* Update crates and web-vault to v2025.1.0 by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5368
* Allow building with Rust v1.84.0 or newer by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5371
* rename membership and adopt newtype pattern by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5320
* build: raise msrv (1.83.0) rust toolchain (1.84.0) by @tessus in https://github.com/dani-garcia/vaultwarden/pull/5374
* Fix an issue with login with device by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5379
* refactor: replace static with const for global constants by @Integral-Tech in https://github.com/dani-garcia/vaultwarden/pull/5260
* Add Attestations for containers and artifacts by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5378
* Fix version detection on bake by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5382
* Simplify container image attestation by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5387
* improve admin invite by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5403
* Add manage role for collections and groups by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5386
* update web-vault to v2025.1.1 and add /api/devices by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5422
* Security fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5438
* only validate SMTP_FROM if necessary by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5442

## New Contributors
* @Ephemera42 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5313
* @Integral-Tech made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5260

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.7...1.33.0

### 1.32.7 - 2024-12-20
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.7

## Security Fixes

This release contains a security fix for the following CVE https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-g65h-982x-4m5m. 

This vulnerability affects any installations that have the  `ORG_GROUPS_ENABLED` setting enabled, and we urge anyone doing so to update as soon as possible.

## What's Changed
* feat: mask _smtp_img_src in support string by @tessus in https://github.com/dani-garcia/vaultwarden/pull/5281
* Some refactoring, optimizations and security fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5291
* Allow adding connect-src entries by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5293
* Use updated fern instead of patch by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5298


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.6...1.32.7

### 1.32.6 - 2024-12-10
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.6

## What's Changed
* Fix push not working by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5214
* Fix editing members which have access-all rights by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5213
* chore: fix some comments by @chuangjinglu in https://github.com/dani-garcia/vaultwarden/pull/5224
* Update Rust and crates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5248
* Update Alpine to version 3.21 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5256
* Fix another sync issue with native clients by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5259
* Update crates by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5268
* Some Backend Admin fixes and updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5272

## New Contributors
* @chuangjinglu made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/5224

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.5...1.32.6

### 1.32.5 - 2024-11-18
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.5

## Security Fixes

This release further fixed some CVE Reports reported by a third party security auditor and we recommend everybody to update to the latest version as soon as possible. The contents of these reports will be disclosed publicly in the future.

## Notable changes

* Added SSH-Key storage support. Currently only usable with Bitwarden Desktop v2024.12.0 and newer.
  You need to enable this feature by adding `ssh-key-vault-item,ssh-agent` to the `EXPERIMENTAL_CLIENT_FEATURE_FLAGS` config option. [See .env.template](https://github.com/dani-garcia/vaultwarden/blob/cdfdc6ff4f61a7495cd70609c0d9098ff10b55a4/.env.template#L353-L354)

## What's Changed

* Fix if logic error by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5171
* More authrequest fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5176
* Add dynamic CSS support by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/4940
* fix hibp username encoding and pw hint check by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5180
* Remove auth-request deletion by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5184
* fix password hint check by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5189
* don't infer manage permission for groups by @stefan0xC in https://github.com/dani-garcia/vaultwarden/pull/5190
* Some more authrequest changes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5188
* Support SSH keys on desktop 2024.12 by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/5187
* Fix Org Import duplicate collections by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5200


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.4...1.32.5

### 1.32.4 - 2024-11-10
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.4

## Security Fixes

This release has fixed some CVE Reports reported by a third party security auditor and we recommend everybody to update to the latest version as soon as possible. The contents of these reports will be disclosed publicly in the future. 

## Notable changes
* Added more compatibility fixes for the native mobile apps, datetimes are now formatted without too many decimals.
* Email Template changes to the send emergency access invite. If you have modified this template, make sure to update it with the new changes.

## What's Changed
* Update README by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5153


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.3...1.32.4

### 1.32.3 - 2024-10-27
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.3

## Notable changes
- Email template for org invites was updated again. The URL got HTML Encoded which resulted in a sometimes non-working URL (#5100)
- Fixed SMTP issues with some providers which send erroneous response to `QUIT` messages (Like QQ) (Thanks to @paolobarbolini)
- Fixed a long standing collection management issue where collections were not able to be managed via the **Password Manager** overview

## What's Changed
* Fix iOS sync by converting field types to int by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5081
* Fix field type to actually be hidden by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5082
* Fix org invite url being html encoded by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5100
* Update Rust to 1.82.0 by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5099
* Fix collection management and match some json output by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5095
* Add `extension-refresh` feature flag by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5106
* Hide user name on invite status by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5110
* Add documentation for the `extension-refresh` feature flag by @dfunkt in https://github.com/dani-garcia/vaultwarden/pull/5112
* Update crates and fix Mail issue by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5125


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.2...1.32.3

### 1.32.2 - 2024-10-13
Source: https://github.com/dani-garcia/vaultwarden/releases/tag/1.32.2

## Notable changes
- Fixed collection management for managers

## What's Changed
* Fix compiling for Windows targets by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5053
* Updates and collection management fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5072
* Fix `--version` from failing without config by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/5055


**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.32.1...1.32.2