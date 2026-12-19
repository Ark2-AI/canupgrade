# authentik upstream notes

Fetched 2026-12-19T10:28:23.483Z. Cite the Source URL of the section you used, never this file.

## https://github.com/goauthentik/authentik

### version/2026.11.1 - 2026-12-17
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.11.1

See https://docs.goauthentik.io/releases/2026.11#fixed-in-2026111

## What's Changed

* enterprise/lifecycle: add ui for user expiration (cherry-pick #26336 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28484
* lib: keep the avatar TTL when a cached avatar is hit (cherry-pick #27795 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28470
* website/docs: 2026.11.0 changelog: add the admin dashboard backport (cherry-pick #28472 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28475
* website/docs: explain caddy forward auth through another proxy (cherry-pick #28495 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28508
* website/docs: update post-quantum notes for 2026.11 (cherry-pick #28521 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28522
* website/docs: Remove version badges older than 2 years. (cherry-pick #28473 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28474
* website/docs: use semicolons in the JWT validity examples (cherry-pick #28453 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28466
* root: bump serde_json (cherry-pick #28558 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28560
* core: bump goauthentik/fips-debian and fips-python in /lifecycle/container (2026.11) by @emilburzo in https://github.com/goauthentik/authentik/pull/28556
* website/docs: explain reputation threshold vs. lower limit (cherry-pick #28532 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28567
* website/docs: create tenant extraction guide (cherry-pick #28374 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28520
* ci: fix poisoned cache (cherry-pick #28513 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28565
* website: fix build (cherry-pick #28575 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28578
* rbac: fix 500 when checking permissions on objects of another app (cherry-pick #27682 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28609
* web/elements: keep dialogs open when a drag ends on the backdrop (cherry-pick #28485 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28510
* policies: fix `PolicyBindingModelForeignKey.to_internal_value` (cherry-pick #28592 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28611
* core: don't treat blank values as duplicates for unique object attributes (cherry-pick #28536 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28562
* enterprise/lifecycle: fix API schema (cherry-pick #28568 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28610
* web: fix PropertyMappingTestForm result layout (cherry-pick #28391 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28559
* web/admin: keep the redirect URI field usable in narrow rows (cherry-pick #28486 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28514
* web/admin: stop the app wizard doubling list fields (cherry-pick #28487 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28517
* web/admin: label the raw event info card as a region (cherry-pick #28519 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28617
* core: fix group attribute merging (cherry-pick #28618 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28619
* core: bump fips-python from 3.14.10-p1 to 3.14.11 (2026.11) by @emilburzo in https://github.com/goauthentik/authentik/pull/28640
* website/docs: save reset_password in the password reset on login policy (cherry-pick #28655 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28656
* outposts/ldap: compare TLS server name by value when selecting certificate (cherry-pick #28421 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28686
* web/rac: scale oversized remote displays to fit the viewport (cherry-pick #28646 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28688
* website/docs: add release notes for 2026.5.10 (cherry-pick #28700 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28702
* web/admin: fix object attributes regex cannot be removed (cherry-pick #28693 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28698
* website/docs: Link to the official SVGOMG (cherry-pick #28732 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28735
* stages/authenticator_email: fix recursion when email is already used by another user (cherry-pick #28482 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28775
* core: bump goauthentik/fips-debian and fips-python in /lifecycle/container (2026.11) by @PeshekDotDev in https://github.com/goauthentik/authentik/pull/28785
* root: document report receipt and prioritization in SECURITY.md (cherry-pick #28818 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28822
* flows: fix planner potentially inconsistently ordering stages with same order (cherry-pick #28605 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28820
* internal/outpost/ldap: only cache successful binds in SessionBinder (cherry-pick #24582 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28821
* web: keep plural groups in place when extracting locales (cherry-pick #28476 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28839
* root: bump golang (cherry-pick #28780 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28824
* web/admin: fix dashboard sizing and horizontal scrollbars (cherry-pick #28638 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28847
* tests: rework shadow root timeout (cherry-pick #28825 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28863
* admin: reuse get_invalid in UpdateVersionInfo.cache_invalid (cherry-pick #28838 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28842
* root: remove FIPS restrictions for Ed25519 and ML-DSA (cherry-pick #28518 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28829
* providers/oauth2: use SHAKE256 for ML-DSA token hash claims (cherry-pick #28691 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28830
* web/flow: prevent duplicate in-flight challenge submissions (cherry-pick #27395 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28876
* core: fix Hide from Application Dashboard not applying to cached app lists (cherry-pick #28833 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28878
* web/locale: move locale loaders out of definitions (cherry-pick #28742 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28886
* policies/event_matcher: remove a leftover debug print (cherry-pick #28765 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28867
* blueprints: add honey user example blueprint (cherry-pick #28180 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28915
* website/docs: move security advisories to security/advisories (cherry-pick #28754 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28918
* outposts: reset websocket reconnect backoff (cherry-pick #28910 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28916
* crypto: make generated certificates self-issued so clients can trust them (cherry-pick #27828 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28874
* website/integrations: remove 2026.5 redirect URI and SAML issuer notes (cherry-pick #28920 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28921
* website/docs: 2026.11.1 Changelog, API diff (cherry-pick #28926 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28934

**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.11.0...version/2026.11.1

### version/2026.5.10 - 2026-12-10
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.10

See https://docs.goauthentik.io/releases/2026.5#fixed-in-2026510

## What's Changed
* root: bump serde_json (cherry-pick #28558 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28692
* core: bump fips-python from 3.14.10-p1 to 3.14.11 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/28701
* api: replace orjson with msgspec (cherry-pick #23528 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28690


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.9...version/2026.5.10

### version/2026.11.0 - 2026-12-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.11.0

See https://docs.goauthentik.io/docs/releases/2026.11


## What's Changed
* website/docs: add cnpg doc (cherry-pick #27060 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28271
* website/docs: update wording on providers and sources (cherry-pick #27614 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28273
* website/docs: agent updates (cherry-pick #28257 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28274
* website/docs: improve radius provider docs (cherry-pick #25976 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28324
* tests/e2e: don't download browser extension with selenium (cherry-pick #28223 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28277
* providers/oauth2: return invalid_dpop_proof for invalid DPoP proofs (cherry-pick #28225 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28326
* core: optimize deletion of expired objects (cherry-pick #28174 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28330
* root: fix `AUTHENTIK_POSTGRESQL__DEFAULT_SCHEMA` (cherry-pick #28332 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28354
* web: forward the ?locale= override to API requests (cherry-pick #28339 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28343
* core: bump lxml from 6.1.3 to 6.2.1 (cherry-pick #28305 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28337
* web/flows/sfe: send the challenge component when submitting (cherry-pick #27559 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28380
* providers/oauth2: revoke refresh token families on reuse and hash tokens at rest (cherry-pick #27750 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28407
* stages/authenticator_validate: reject malformed WebAuthn assertions as an invalid device (cherry-pick #27479 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28393
* providers/oauth2: reject refresh tokens of inactive users (cherry-pick #28351 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28409
* providers/saml: skip empty authorization flows for saml providers (cherry-pick #25417 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28390
* outposts/ldap: do not cache binds with missing or non-positive session TTL (cherry-pick #28191 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28327
* root: bump django to 5.2.20 (cherry-pick #28408 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28411
* web/brands: continue TLS reload after failed certificate (cherry-pick #26440 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28413
* web/bug/command-palette-linux: Make Ctrl-Shifts-K work on Linux and Windows (cherry-pick #28424 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28435
* translate: Updates for project authentik and language uk_UA (cherry-pick #28427 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28455
* core, web: update translations (cherry-pick #28428 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28454
* web/admin: re-dashboard-ening (cherry-pick #26506 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28467
* website/docs: 2026.11.0 Changelog, API diff (cherry-pick #28465 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28468


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.11.0-rc3...version/2026.11.0

### version/2026.11.0-rc3 (pre-release) - 2026-11-29
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.11.0-rc3

See https://next.goauthentik.io/releases/2026.11

## What's Changed
* website/docs: add release notes for 2026.5.9 (cherry-pick #28148 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28154
* website/docs: add release notes for 2026.8.7 (cherry-pick #28150 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28151
* security: automated internal backport of patch 2119-saml-inflate-size-limit.sec.patch to authentik-main (cherry-pick #28138 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28160
* security: automated internal backport of patch 1885-kubeconfig-validation.sec.patch to authentik-main (cherry-pick #28135 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28159
* security: automated internal backport of patch 3017-policy-engine-fail-open.sec.patch to authentik-main (cherry-pick #28143 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28162
* security: automated internal backport of patch 2293-request-smuggling.sec.patch to authentik-main (cherry-pick #28141 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28161
* security: automated internal backport of patch 2044-jwt-federation-user-matching.sec.patch to authentik-main (cherry-pick #28137 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28165
* security: automated internal backport of patch 1819-forward-auth-allowlist.sec.patch to authentik-main (cherry-pick #28134 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28164
* security: automated internal backport of patch 1987-nginx-forward-auth-path-normalisation.sec.patch to authentik-main (cherry-pick #28136 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28167
* security: automated internal backport of patch 1812-notification-webhook-response.sec.patch to authentik-main (cherry-pick #28133 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28163
* security: automated internal backport of patch 2243-event-email-preview.sec.patch to authentik-2026.11 (cherry-pick #28128) by @emilburzo in https://github.com/goauthentik/authentik/pull/28166
* security: automated internal backport of patch 2349-sms-override.sec.patch to authentik-main (cherry-pick #28142 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28168
* security: automated internal backport of patch 2244-notification-hyperlink-scheme.sec.patch to authentik-main (cherry-pick #28140 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28173
* blueprints: fix default invalidation flow title (cherry-pick #28149 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28172
* core: fix missing expiring index in sub models (cherry-pick #28199 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28200
* website/docs: add microsoft intune connector docs (cherry-pick #28144 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28202
* website/docs: macos platform sso (cherry-pick #28146 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28203
* web/flows: update default background image (cherry-pick #28219 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28220
* server, outposts/proxy: limit request bodies to core only (cherry-pick #27641 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28222
* web/elements: Make the AttributeView “Copy This” icon theme-responsive (cherry-pick #28145 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28169
* website/docs: agent app settings (cherry-pick #28218 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28232
* web/admin: fix invitation email dialog sizing and flow picker for flowless invitations (cherry-pick #27820 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28261
* root: update SECURITY.md supported versions (cherry-pick #28027 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28262
* website/docs: update token validity info (cherry-pick #28192 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28204


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.11.0-rc2...version/2026.11.0-rc3

### version/2026.8.7 - 2026-11-25
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.7

See https://docs.goauthentik.io/releases/2026.8#fixed-in-202687

## What's Changed
- core: exclude the edited object from unique attribute checks (cherry-pick #27693 to version-2026.8) (#27700)
- flows: keep next on the access denied page's cancel link (cherry-pick #27364 to version-2026.8) (#27698)
- lib/sync/outgoing: report conflicting objects instead of failing sync (cherry-pick #27287 to version-2026.8) (#27348)
- outposts, internal/outpost: keep the web path when outposts connect to authentik (cherry-pick #27290 to version-2026.8) (#27347)
- outposts/proxy: honor X-Forwarded-Host in envoy forward auth (cherry-pick #26888 to version-2026.8) (#27351)
- packages/django-dramatiq-postgres: reconcile pending tasks during continuous notifications (cherry-pick #26152 to version-2026.8) (#27999)
- root: bump cargo deps (2026.8) (#27996)
- security: automated internal backport of patch 1812-notification-webhook-response.sec.patch to authentik-2026.8 (#28122)
- security: automated internal backport of patch 1819-forward-auth-allowlist.sec.patch to authentik-2026.8 (#28123)
- security: automated internal backport of patch 1885-kubeconfig-validation.sec.patch to authentik-2026.8 (#28124)
- security: automated internal backport of patch `1987-nginx-forward-auth-path-normalisation.sec.patch` to authentik-2026.8 (#28125)
- security: automated internal backport of patch 2044-jwt-federation-user-matching.sec.patch to authentik-2026.8 (#28126)
- security: automated internal backport of patch 2119-saml-inflate-size-limit.sec.patch to authentik-2026.8 (#28127)
- security: automated internal backport of patch 2243-event-email-preview.sec.patch to authentik-2026.8 (#28128)
- security: automated internal backport of patch 2244-notification-hyperlink-scheme.sec.patch to authentik-2026.8 (#28129)
- security: automated internal backport of patch 2293-request-smuggling.sec.patch to authentik-2026.8 (#28130)
- security: automated internal backport of patch 2349-sms-override.sec.patch to authentik-2026.8 (#28131)
- security: automated internal backport of patch 3017-policy-engine-fail-open.sec.patch to authentik-2026.8 (#28132)
- web/flow: fix SessionEnd not using brand title (cherry-pick #27636 to version-2026.8) (#27995)
- web: share one brand CSS style sheet across elements (cherry-pick #27362 to version-2026.8) (#27454)

**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.6...version/2026.8.7

### version/2026.5.9 - 2026-11-25
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.9

See https://docs.goauthentik.io/releases/2026.5#fixed-in-202659


## What's Changed
* website/docs: add release notes for `2026.5.8` (cherry-pick #27083 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27087
* web/elements: compile ak-mdx API content as CommonMark (cherry-pick #24524 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27121
* ci: fix latest CloudFormation template not being uploaded on release (cherry-pick #26954 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26956
* ci: fix changelog URLs in release workflow (cherry-pick #27276 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27309
* core: bump tokio from 1.52.3 to 1.53.3 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27331
* ci: remove merge conflict markers from release workflow (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27330
* core: bump goauthentik/fips-python from 3.14.7 to 3.14.8 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27378
* root: disable MPTCP on Go listeners (cherry-pick #27425 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27426
* core: bump pyasn1 from 0.6.4 to 0.6.5 (cherry-pick #27398 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27430
* core: bump fips-python from 3.14.8 to 3.14.10, xmlsec from 1.3.17 to 1.3.18 (cherry-pick #27428 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27434
* core: bump aiohttp from 3.13.5 to 3.14.4 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27451
* core: bump urllib3 from 2.6.3 to 2.8.0 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27450
* core: bump pyjwt from 2.13.0 to 2.15.1 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27444
* core: bump anyio from 4.13.0 to 4.14.2 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27443
* core: bump sqlparse from 0.5.5 to 0.6.0 (cherry-pick #25165 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27449
* core: bump httplib2 from 0.31.2 to v0.32.0 (cherry-pick #23450 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27447
* core: bump oauthlib from 3.3.1 to 4.0.0 (cherry-pick #26583 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27448
* core: bump dnspython from 2.8.0 to v2.9.0 (cherry-pick #27213 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27446
* ci: fix docker cache fail (cherry-pick #26922 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27480
* root: require Node.js 24.22.1 (cherry-pick #27093 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27388
* core: bump golang.org/x/net from 0.52.0 to 0.55.0, golang.org/x/text from 0.35.0 to 0.41.0 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27457
* core: bump msgpack from 1.1.2 to 1.2.3 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27455
* core: bump github.com/go-jose/go-jose/v4 from 4.1.4 to 4.1.6 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27458
* core: bump djangorestframework from 3.17.1 to 3.18.3 (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27453
* core: bump library/golang from 1.26.5-trixie to 1.26.10-trixie (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/27441
* core: bump django from 5.2.17 to 5.2.19 (cherry-pick #27574 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27584
* core: bump fips-python from 3.14.10 to 3.14.10-p1 (cherry-pick #27597 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27612
* core: bump oauthlib from 4.0.0 to 4.0.1 (cherry-pick #27658 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27674
* core: bump dnspython from 2.9.0 to 2.9.2 (cherry-pick #27819 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27852
* root: bump cargo deps (2026.5) by @BeryJu in https://github.com/goauthentik/authentik/pull/27997
* security: automated internal backport of patch 2119-saml-inflate-size-limit.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28116
* security: automated internal backport of patch 2044-jwt-federation-user-matching.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28115
* security: automated internal backport of patch 1812-notification-webhook-response.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28111
* security: automated internal backport of patch 2243-event-email-preview.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28117
* security: automated internal backport of patch 1885-kubeconfig-validation.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28113
* security: automated internal backport of patch 2293-request-smuggling.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28119
* security: automated internal backport of patch 1987-nginx-forward-auth-path-normalisation.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28114
* security: automated internal backport of patch 2349-sms-override.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28120
* security: automated internal backport of patch 1819-forward-auth-allowlist.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28112
* security: automated internal backport of patch 2244-notification-hyperlink-scheme.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28118
* security: automated internal backport of patch 3017-policy-engine-fail-open.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/28121


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.8...version/2026.5.9

### version/2026.11.0-rc2 (pre-release) - 2026-11-24
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.11.0-rc2

See https://next.goauthentik.io/releases/2026.11

## What's Changed
* core: bump opentelemetry from 1.44.0 to 1.45.2 (cherry-pick #28069 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28075
* ci: leave rust build-warnings setting default (cherry-pick #28080 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28086
* root: tidy the generated release changelog (cherry-pick #28079 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28088
* stages/authenticator_webauthn: Update FIDO MDS3 & Passkey aaguid blobs (cherry-pick #28041 to version-2026.11) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/28078


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0...version/2026.11.0-rc2

### version/2026.8.6 - 2026-11-20
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.6

See https://docs.goauthentik.io/releases/2026.8#fixed-in-202686

## What's Changed
* website/docs: add release notes for `2026.8.5` (cherry-pick #27084 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27088
* website/docs: add release notes for `2026.5.8` (cherry-pick #27083 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27086
* web/elements: compile ak-mdx API content as CommonMark (cherry-pick #24524 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27115
* website/docs: fix mention of saml 1.1 assertion support for ws-fed (cherry-pick #27113 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27117
* website/docs: change routing info after 2026.8 changes (cherry-pick #27109 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27111
* website/docs: remove xattr workaround for agent (cherry-pick #27128 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27131
* root: bump ctutils (cherry-pick #27129 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27132
* root: bump rust deps (cherry-pick #27190 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27193
* root: bump uvicorn to 0.54.0 and hyper to 1.12.0 by @dominic-r in https://github.com/goauthentik/authentik/pull/27199
* website/integrations: add agent-claude code doc (cherry-pick #27195 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27200
* website/docs: document how property mapping results are merged (cherry-pick #27284 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27302
* ci: fix changelog URLs in release workflow (cherry-pick #27276 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27308
* core: bump goauthentik/fips-python from 3.14.7 to 3.14.8 (2026.8) by @emilburzo in https://github.com/goauthentik/authentik/pull/27377
* core: bump dnspython from 2.8.0 to v2.9.0 (cherry-pick #27213 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27380
* core: bump urllib3 from 2.7.0 to 2.8.0 (cherry-pick #26377 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27379
* core: bump multidict from 6.7.1 to 6.9.1 (cherry-pick #26740 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27381
* core: bump aiohttp from 3.14.3 to 3.14.4 (2026.8) by @emilburzo in https://github.com/goauthentik/authentik/pull/27384
* core: bump djangorestframework from 3.17.1 to 3.18.3 (2026.8) by @emilburzo in https://github.com/goauthentik/authentik/pull/27383
* core: bump msgpack from 1.2.1 to 1.2.3 (2026.8) by @emilburzo in https://github.com/goauthentik/authentik/pull/27385
* core: bump oauthlib from 3.3.1 to 4.0.0 (cherry-pick #26583 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27382
* root: disable MPTCP on Go listeners (cherry-pick #27425 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27427
* core: bump pyasn1 from 0.6.4 to 0.6.5 (cherry-pick #27398 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27429
* flows: fix blip of un-templated flow title placeholder (cherry-pick #26905 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27141
* core: bump fips-python from 3.14.8 to 3.14.10, xmlsec from 1.3.17 to 1.3.18 (cherry-pick #27428 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27435
* ci: fix docker cache fail (cherry-pick #26922 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27481
* root: require Node.js 24.22.1 (cherry-pick #27093 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27389
* core: don't add DISTINCT to users list when filtering by type (cherry-pick #26413 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27463
* website/docs: minor fixes (cherry-pick #27482 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27517
* website: resolve links in the Markdown copies of docs pages (cherry-pick #27354 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27452
* core: bump django from 5.2.17 to 5.2.19 (cherry-pick #27574 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27585
* flows: format titles correct on first render if possible (cherry-pick #27589 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27596
* core: bump fips-python from 3.14.10 to 3.14.10-p1 (cherry-pick #27597 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27613
* lib: fix capture_logs not thread safe (cherry-pick #27355 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27633
* core: split users list superuser annotation in API into two EXISTS subqueries (cherry-pick #26275 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27462
* web: Keep brand form state after uploading a file (cherry-pick #27405 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27467
* web/admin: keep earlier picks when assigning users to a group (cherry-pick #27468 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27469
* core: batch expired cache and channel record cleanup (cherry-pick #27587 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27634
* web: fix CI (2026.8) by @BeryJu in https://github.com/goauthentik/authentik/pull/27635
* enterprise/lifecycle: record each review and its note as an event (cherry-pick #27286 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27349
* website/docs: providers: document how sync conflicts are reported (cherry-pick #27288 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27301
* website/docs: Update wording for internal and external users (cherry-pick #27345 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27350
* core: bump oauthlib from 4.0.0 to 4.0.1 (cherry-pick #27658 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27675
* server, lifecycle: drop idle upstream connections before uvicorn does (cherry-pick #27192 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27353
* enterprise/requests: record requester and reviewer notes on events (cherry-pick #27285 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27334
* outposts: refresh channel groups on hello (cherry-pick #27136 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27737
* stages/prompt: use stable metric label for validation policy engine (cherry-pick #27735 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27736
* packages/django-channels-postgres: skip expired group channels in group_send (cherry-pick #27717 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27738
* web/elements: keep dialog messages after the dialog closes (cherry-pick #27413 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27440
* packages/django-dramatiq-postgres: limit task fetching (cherry-pick #27197 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27739
* sources/saml: log response processing errors and show users a generic message (cherry-pick #27012 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27356
* stages/authenticator_webauthn: don't offer signature algorithms OpenSSL can't verify when FIPS is enabled (cherry-pick #27116 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27439
* core: bump dnspython from 2.9.0 to 2.9.2 (cherry-pick #27819 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27851
* packages/ak-common/config: keep watching files that are replaced (cherry-pick #27833 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27834
* ci: ignore unmaintained chrono and humantime advisories (cherry-pick #27886 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27887
* web/elements: fix the wizard next button staying disabled (cherry-pick #27660 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27904
* packages/django-dramatiq-postgres: batch task purge and stagger first run (cherry-pick #27810 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27927
* website/docs: add 2026.8.6 release notes (cherry-pick #27934 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27935


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.5...version/2026.8.6

### version/2026.8.5 - 2026-10-21
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.5

See https://docs.goauthentik.io/docs/releases/2026.8#fixed-in-202685

## What's Changed

- endpoints: fix MultipleObjectsReturned (cherry-pick #26971 to version-2026.8) (#26972)
- enterprise/providers/microsoft_entra: skip members already in the group (cherry-pick #26891 to version-2026.8) (#26952)
- root: bump cert-related deps due to emudhra (cherry-pick #27068 to version-2026.8) (#27071)
- web/stages: Fix stage type errors (cherry-pick #25689 to version-2026.8) (#26194)
- web/user: fix agents tab flashing without license (cherry-pick #27069 to version-2026.8) (#27073)

**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.4...version/2026.8.5

### version/2026.5.8 - 2026-10-21
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.8

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202658


## What's Changed
* ci: remove the Google Chrome apt source in setup (cherry-pick #25990 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26011
* lib/expression: fix PickleError due to resolver match when using ak_call_policy (cherry-pick #25763 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26071
* web/source/flows: fix flicker after webauthn (cherry-pick #25454 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25835
* core: bump rustls (cherry-pick #26142 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26144
* website: add umami (cherry-pick #26460 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26462
* packages/django-channels-postgres: refresh pool credentials on connection attempts (cherry-pick #26505 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26549
* web/flows: check if localStorage is available for continuous login (cherry-pick #26267 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26639
* root: don't fail websocket connections with non-UTF-8 headers (cherry-pick #26688 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26707
* stages/consent: fix integrity error when re-consenting after consent expired (cherry-pick #26866 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26871
* ci: switch version bump to action, like platform repo (cherry-pick #26949 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/26951
* root: bump cert-related deps due to emudhra (cherry-pick #27068 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/27070


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.7...version/2026.5.8

### version/2026.8.4 - 2026-10-14
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.4

See https://docs.goauthentik.io/docs/releases/2026.8#fixed-in-202684

## What Changed in 2026.8.4

- common/saml: Fix metadata to serve only the leaf of a PEM chain (#26273)
- core: handle overflow in duration validation (#26680)
- endpoints: fix error during device lookup with one identifier missing (#26902)
- endpoints: retain last fact snapshot (#26343)
- enterprise/requests: show message after successful request (#26587)
- events: fix group membership changes with OSS audit middleware (#26477)
- flows: allow unauthenticated flows for re-authentication (#26785)
- lifecycle: fix AWS cloudformation template defaults (#26807)
- outposts/proxy: don't negotiate HTTP/2 to upstreams (#26281)
- outposts/proxy: fetch embedded JWKS over the unix socket, not the browser host (#26448)
- outposts/proxy: use HTTP/1.1 for OAuth backchannel requests (#26422)
- packages/ak-axum/extract/client_ip: use the leftmost X-Forwarded-For IP (#26353)
- packages/ak-common/config: fix list values from env variables parsing (#26081)
- packages/django-channels-postgres: refresh pool credentials on connection attempts (#26505)
- providers/proxy: fix startup reconcile not being atomic (#26344)
- providers/scim: accept a service provider that reports bulk as unsupported (#25057)
- providers/scim: fix scim user conflict resolution (#25998)
- providers/scim: show remote error details for 4xx/5xx responses (#26906)
- root, web, docs: revert pnpm to 11.20.0 on version-2026.8 (#26366)
- root: don't fail websocket connections with non-UTF-8 headers (#26688)
- root: fix client certificate header forwarded to the mTLS stage (#26438)
- root: log full stacktrace for ASGI exception (#26415)
- sources/kerberos, sources/ldap: Save source connections when linking an existing user/group (#26059)
- sources/saml: Fallback NameID (#25713)
- stages/consent: fix integrity error when re-consenting after consent expired (#26866)
- web: Close command palette when opening About (#25734)
- web: Fix denied template static form layout. (#26733)
- web: Fix disabled token icon buttons. (#25527)
- web: resolve themed icon URLs everywhere (#25103)
- web/admin: fix device view page and outpost view page (#26383)
- web/admin: restore file upload capability check (#26556)
- web/admin: show agent connector local auth & compliance status (#26610)
- web/admin: update oauth federated provider helptext wording (#26611)
- web/elements: reload edit forms after cancel and on pk change (#26892)
- web/flows: check if localStorage is available for continuous login (#26267)
- web/flows: fix layout shift once initial challenge is loaded (#26758)
- web/user: fix requests banner wording (#26586)
- web/user: remove slug display in any display mode on the user application library page (#26441)


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.2...version/2026.8.3

### version/2026.8.3 - 2026-09-17
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.3

See https://docs.goauthentik.io/docs/releases/2026.8#fixed-in-202683

## What's Changed

- admin/files: make file search case-insensitive (#25736)
- api: include JSON field relation models in search autocomplete (#26153)
- blueprints: fix `employee_department` typo (#26046)
- change docker compose to compose (#26087)
- core: fix migrations (version-2026.8) (cherry-pick #26208) (#26209)
- events: Note in logs when an agent makes a call (#26146)
- flows: strip `login_hint` from next on cancel to prevent loop (#26111)
- outposts: refresh sessions when impersonation changes (#26086)
- packages/ak-axum/extract/client_ip: support X-Forwarded-For with ports (#25682)
- policies: fix policybinding cache invalidation (#25989)
- providers/ldap: fix memory leak in the cached searcher (#26028)
- providers/oauth: handle token exchange when no signing key is set (#26049)
- providers/oauth2: only expose URL-based avatars as picture claim (#26080)
- root: document CNA in SECURITY.md (#26124)
- root: fix metric gauges for multiprocessor mode (#25882)
- server: preserve websocket close code when proxying to outposts (#26090)
- sources/saml: Register ID attributes (#25706)
- web/flows: fix hardcoded locale in identification stage's `OR_LIST_FORMATTERS` (#26017)
- web/scim: Add gitlab compatibility option to form (#26154)


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.2...version/2026.8.3

### version/2026.8.2 - 2026-09-09
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.2

See https://docs.goauthentik.io/docs/releases/2026.8#fixed-in-202682

### version/2026.5.7 - 2026-09-09
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.7

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202657


## What's Changed
* ci: add working dir prefix to file paths (cherry-pick #24319 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24322
* endpoints/connectors/agent: fix auth schema correctly (cherry-pick #24327 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24330
* enterprise/endpoints/connectors/fleet: fix exception when host has no policies (cherry-pick #24355 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24366
* brands: fix schema for current brand's flags (cherry-pick #24376 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24407
* core: bump library/golang from 1.26.2-trixie to 1.26.5-trixie in /lifecycle/container by @emilburzo in https://github.com/goauthentik/authentik/pull/24414
* providers/scim: ignore key casing in SCIM responses (cherry-pick #24441 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24485
* core: bump django from 5.2.15 to v5.2.16 (cherry-pick #24526 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24532
* fix pipeline for version 2026.5 by @PeshekDotDev in https://github.com/goauthentik/authentik/pull/24601
* endpoints/agent: return 400 instead of 500 for invalid Platform SSO token requests (cherry-pick #24588 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24592
* endpoints/agent: fix Secure Enclave key dropped on first Platform SSO user registration (cherry-pick #24587 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24589
* website/docs: agent: Add API access scope requirement (cherry-pick #24567 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24572
* providers/scim: fix scim changed detection for nested attributes (cherry-pick #24332 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24442
* website/docs: correct authentik Agent CLI reference and macOS logging paths (cherry-pick #24605 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24627
* packages/django-dramatiq-postgres: minor fixes (cherry-pick #23181 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24663
* core: fix group source connection source object (cherry-pick #24626 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24674
* root: don't include debug info for rust release profile (cherry-pick #24664 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24670
* website/docs: welcome email notification rule: Add LDAP exception (cherry-pick #24672 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24680
* website/docs: document API scope and domain join required by the authentik Agent (cherry-pick #24599 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24714
* website/docs: Add feedback from previous agent pr (cherry-pick #24713 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24736
* web/admin: drop misleading delete consequences from user activation review (cherry-pick #24273 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24786
* blueprints: fix mismatched stage name in example 2fa login flow (cherry-pick #24668 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24751
* core: bump django from 5.2.16 to v5.2.17 (cherry-pick #24793 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24815
* blueprints: handle invalid yaml, add dry run to apply_blueprint (cherry-pick #24813 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24820
* providers/oauth2: fix missing authorization event for oauth provider, add tests (cherry-pick #24819 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24823
* rbac: use constant-time comparison in SecretKeyFilter (cherry-pick #24888 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24947
* web/flows: fix missing required flag on password input (cherry-pick #24831 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24836
* providers/scim: fix display of SCIMRequestException (2026.8) (cherry-pick #24833 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24954
* core: return the intended status code from error views for all request methods (cherry-pick #24902 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24957
* endpoints: handle error in facts (cherry-pick #25028 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25031
* core: bump goauthentik/fips-python from 3.14.6-slim-trixie-fips to 3.14.7-slim-trixie-fips in /lifecycle/container (cherry-pick #25049 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25059
* packages/django-dramatiq-postgres/broker: chunked purge queryset (cherry-pick #25102 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25105
* core: bump h2 from 0.4.15 to 0.4.16 (cherry-pick #25183 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25185
* stages/email: fix test_email ignoring the given stage (cherry-pick #25166 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25189
* providers/radius: allow empty message authenticator (cherry-pick #25097 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25196
* enterprise: increase cache duration and ensure summary is cached (cherry-pick #25187 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25198
* endpoints/connectors: fix integrity error when device with same name exists already (cherry-pick #25237 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25339
* server/core: handle unsupported HTTP method (cherry-pick #22498 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25364
* core: add user type-active-username index (cherry-pick #25223 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25241
* core: set days=1 as default token duration for new installs (cherry-pick #25341 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25386
* web/elements/table: show scrollbar instead of overflowing off the page (cherry-pick #25232 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25392
* core: bump goauthentik/fips-python from 6abe1b to 3ebb7c in /lifecycle/container (cherry-pick #25504 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25507
* crypto: don't dispatch discovery if one is queued (cherry-pick #25483 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25511
* ci: bump golangci lint (cherry-pick #25513 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25521
* website: drop openapi-to-postmanv2 override to fix docs build (2026.5) by @emilburzo in https://github.com/goauthentik/authentik/pull/25540
* core: bump goauthentik/fips-debian from f18dbc4 to ed780d in /lifecycle/container (cherry-pick #25503 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25508
* stages/identification: dynamic captcha keys when stage embedded in identification stage (cherry-pick #24079 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25500
* lib/expression: fix policy request context pollution (cherry-pick #25462 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25466
* worker: fix healthcheck paths (cherry-pick #24481 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25677
* lib: avoid DNS resolution in fqdn_rand (cherry-pick #25728 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25760
* tenants/settings: fix `flags` response (cherry-pick #25616 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25829
* web/admin: fix schedule form (cherry-pick #25778 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25831
* web: bump dompurify from 3.4.12 to 3.4.13 in /web (cherry-pick #24892 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25001
* web: preserve custom event action labels (cherry-pick #25655 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25834
* security: automated internal backport of patch 1877-group-hierarchy-roles.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25961
* security: automated internal backport of patch 1914-saml.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25962
* security: automated internal backport of patch 2190-libxml2-doctype.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25964
* lifecycle: fix server prometheus metrics getting registered early with pid instead of worker ID (cherry-pick #25883 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25896
* security: automated internal backport of patch 2032-authenticator-email-recipient-override.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25963
* security: automated internal backport of patch 1751-secrets-read-permission.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25960
* website/docs: add release notes for `2026.2.7` (cherry-pick #25979 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25983
* website/docs: add release notes for `2026.5.7` (cherry-pick #25980 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25985


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.6...version/2026.5.7

### version/2026.2.7 - 2026-09-09
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.2.7

See https://docs.goauthentik.io/docs/releases/2026.2#fixed-in-202627


## What's Changed
* lifecycle/container: drop curl and runit (cherry-pick #24008 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24113
* policies: filter policy engine (cherry-pick #24025 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24169
* ci: add working dir prefix to file paths (cherry-pick #24319 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24321
* providers/scim: fix scim changed detection for nested attributes (cherry-pick #24332 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24443
* core: bump django from 5.2.16 to v5.2.17 (cherry-pick #24793 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24817
* rbac: use constant-time comparison in SecretKeyFilter (cherry-pick #24888 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24946
* core: return the intended status code from error views for all request methods (cherry-pick #24902 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24956
* server/core: handle unsupported HTTP method (cherry-pick #22498 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25363
* stages/identification: dynamic captcha keys when stage embedded in identification stage (cherry-pick #24079 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25499
* lib: avoid DNS resolution in fqdn_rand (cherry-pick #25728 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25759
* ci: bump golangci lint (cherry-pick #25513 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25975
* security: automated internal backport of patch 1877-group-hierarchy-roles.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25956
* security: automated internal backport of patch 2032-authenticator-email-recipient-override.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25958
* security: automated internal backport of patch 1914-saml.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25957
* security: automated internal backport of patch 1751-secrets-read-permission.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25955
* security: automated internal backport of patch 2190-libxml2-doctype.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/25959


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.2.6...version/2026.2.7

### version/2026.8.1 - 2026-09-01
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.1

See https://docs.goauthentik.io/docs/releases/2026.8#fixed-in-202681

### version/2026.8.0 - 2026-08-18
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0

See https://docs.goauthentik.io/docs/releases/2026.8


## What's Changed
* blueprints: emit draft-07 definitions instead of $defs (cherry-pick #24981 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24985
* website/docs: add object attributes doc (cherry-pick #24437 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24988
* providers/oauth2: fix dcr missing csrf_exempt (cherry-pick #24983 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24989
* web/admin: fix missing preview banner for object attributes (cherry-pick #24982 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24990
* enterprise/requests: optimize db for requestable apps (cherry-pick #24984 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24992
* enterprise/endpoints/connectors/fleet: decrease page size (cherry-pick #24995 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24997
* web/elements: fix prioritization in form serialization for dotted input-fields (cherry-pick #24987 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24996
* tasks: aggregate status from logs instead of legacy field (cherry-pick #24792 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25004
* enterprise/stages/source: configurable failure action (cherry-pick #24963 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25027
* endpoints: handle error in facts (cherry-pick #25028 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25032
* sources/saml: add audience override field for SAML sources (cherry-pick #25029 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25033
* web: Fix content_left/right layouts. (cherry-pick #25025 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25030
* website/docs: add 2026.8 release note for task status change (cherry-pick #25044 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25045
* outposts/proxy: include query string in post-authentication redirect (cherry-pick #25043 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25058
* website/docs: preserve host and port in proxy provider nginx redirects (cherry-pick #24991 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25000
* core: bump goauthentik/fips-python from 3.14.6-slim-trixie-fips to 3.14.7-slim-trixie-fips in /lifecycle/container (cherry-pick #25049 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25060
* web: Fix mangled nested CSS in compatibility mode. (cherry-pick #25053 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25063
* ci: require test-rust to pass (cherry-pick #25066 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25068
* providers/scim: fix group membership removals (cherry-pick #25024 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25067
* website/docs: correct proxy unauthenticated path regex reference (cherry-pick #25077 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25082
* website/docs: match UI label capitalization and add a style rule (cherry-pick #25080 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25084
* website/docs: update source field labels renamed in 2026.8 (cherry-pick #25072 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25085
* packages/django-dramatiq-postgres/broker: chunked purge queryset (cherry-pick #25102 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25106
* enterprise/requests: fix API schema for grant requests (cherry-pick #25111 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25114
* web/user: fix request access URL from agent not working (cherry-pick #25113 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25118
* providers/oauth2: fix token exchange provider lookup for actor/subject (cherry-pick #25110 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25116
* enterprise/endpoints/connectors/agent: add login_hint to auth_ia (cherry-pick #25122 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25124
* core: scope user path_startswith filter to the path subtree (cherry-pick #25093 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25145
* website/docs: agents: add doc (cherry-pick #24826 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25150
* sources/telegram: restore next= redirect after pre_authentication_flow (cherry-pick #22762 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25152
* core: delete all user sessions when user is deactivated (cherry-pick #25088 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25104
* website/docs: mark deprecated PostgreSQL options and fix listen settings (cherry-pick #25074 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25083
* web: bump dompurify from 3.4.12 to 3.4.13 in /web (cherry-pick #24892 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25002
* website/docs: add access requests doc (cherry-pick #24457 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25161
* providers/oauth2: send back-channel logout requests when a user is deactivated (cherry-pick #24718 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25109
* core: bump h2 from 0.4.15 to 0.4.16 (cherry-pick #25183 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25186
* stages/email: fix test_email ignoring the given stage (cherry-pick #25166 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25190
* providers/radius: allow empty message authenticator (cherry-pick #25097 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25197
* website/docs: add OBO (cherry-pick #25149 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25192
* enterprise: increase cache duration and ensure summary is cached (cherry-pick #25187 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25199
* website/docs: 2026.8 release notes: add features and links to docs (cherry-pick #25194 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/25201


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc7...version/2026.8.0

### version/2026.8.0-rc7 (pre-release) - 2026-08-10
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc7

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* core: Actors (cherry-pick #24353 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24709
* website/docs: document API scope and domain join required by the authentik Agent (cherry-pick #24599 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24715
* website/docs: Add feedback from previous agent pr (cherry-pick #24713 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24735
* enterprise/requests: only show requests tab when usable (cherry-pick #24705 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24743
* providers/oauth2: token exchange delegation (cherry-pick #24356 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24745
* website/docs: fix broken link in 2026.11 release notes draft (cherry-pick #24746 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24747
* website/docs: release notes: add ws-fed info (cherry-pick #24659 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24661
* blueprints: fix mismatched stage name in example 2fa login flow (cherry-pick #24668 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24750
* web/components: update styling for user account switcher (cherry-pick #24749 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24753
* web/admin: fix alignment of task list filters (cherry-pick #24752 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24754
* website/docs: fix link in .8 release notes (cherry-pick #24757 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24758
* source/oauth: add cas source integration (cherry-pick #24737 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24768
* website/docs: recpatcha: add mention of google enterprise (cherry-pick #24658 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24769
* web/common: allow line-break in dom-purify (cherry-pick #24755 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24784
* core: delete expired actor tokens (cherry-pick #24767 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24783
* web/admin: drop misleading delete consequences from user activation review (cherry-pick #24273 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24787
* enterprise/agents: add (cherry-pick #24598 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24790
* core: bump django from 5.2.16 to v5.2.17 (cherry-pick #24793 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24816
* blueprints: handle invalid yaml, add dry run to apply_blueprint (cherry-pick #24813 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24821
* providers/oauth2: fix missing authorization event for oauth provider, add tests (cherry-pick #24819 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24822
* enterprise/agents: fix enterprise required check for agents (cherry-pick #24814 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24825
* server: avoid looping indefinitely on embedded outpost start (take 2) (cherry-pick #24824 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24827
* web: contain long text in tables and application cards (cherry-pick #24621 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24689
* web: fix file search input interactions (cherry-pick #24609 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24811
* website/docs: add gitguardian to 2026.8 release notes by @dominic-r in https://github.com/goauthentik/authentik/pull/24830
* website/docs: cleanup 07-12: polish endpoint device guidance (cherry-pick #23968 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24629
* web/flows: fix missing required flag on password input (cherry-pick #24831 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24837
* blueprints Add `EQ` and `NEQ` modes to the `!Condition` tag (cherry-pick #20315 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24842
* root: pin pnpm 11.20.0 everywhere (cherry-pick #24789 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24854
* blueprints: run initial migration before flows are created (cherry-pick #24880 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24883
* website/docs: release: sync integrations by @dominic-r in https://github.com/goauthentik/authentik/pull/24876
* website/docs: welcome email notification rule: Add LDAP exception (cherry-pick #24672 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24681
* providers/oauth2: fix client_credentials regression (cherry-pick #24900 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24901
* providers/oauth2: optimize JWKS conversion (cherry-pick #24889 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24907
* lib/evaluator: use lazy proxy for http session (cherry-pick #24893 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24909
* providers/oauth2: refactor token parsing logic (cherry-pick #24904 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24906
* providers/oauth2: cache ProviderInfoView get_claims (cherry-pick #24890 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24914
* enterprise/endpoints/connectors/fleet: decrease page size (cherry-pick #24908 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24911
* root: add optional pyroscope for profiling (cherry-pick #24887 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24945
* rbac: use constant-time comparison in SecretKeyFilter (cherry-pick #24888 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24948
* website/docs: Get notified about new releases (cherry-pick #24885 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24941
* providers/scim: fix display of SCIMRequestException (2026.8) by @BeryJu in https://github.com/goauthentik/authentik/pull/24833
* providers/oauth2: move DCR to OSS (cherry-pick #24949 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24953
* enterprise/requests: integrate agents with requests (cherry-pick #24844 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24952
* providers/oauth2: automatically invalidate ProviderInfoView cached claims (cherry-pick #24944 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24960
* providers/oauth2: add token exchange targeting (cherry-pick #24874 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24955
* core: return the intended status code from error views for all request methods (cherry-pick #24902 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24958


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc6...version/2026.8.0-rc7

### version/2026.8.0-rc6 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc6

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* stages/authenticator_validate: fix intermittnetly failing throttling test (cherry-pick #24568 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24708
* ci: sentry-release *needs* access to metadata. (cherry-pick #24710 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24711


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc5...version/2026.8.0-rc6

### version/2026.8.0-rc5 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc5

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* ci: release publish: fix image attestation by @rissson in https://github.com/goauthentik/authentik/pull/24706


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc4...version/2026.8.0-rc5

### version/2026.8.0-rc4 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc4

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* website/docs: fix sidebar titles and ordering (cherry-pick #24051 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24700
* ci: release publish: fix metadata parsing by @rissson in https://github.com/goauthentik/authentik/pull/24703


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc3...version/2026.8.0-rc4

### version/2026.8.0-rc3 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc3

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* lib/sync/outgoing: allow discovery to be deactivated (cherry-pick #24667 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24678
* website/docs: Mark the release notes for 2026.8 as 'beta' (cherry-pick #24682 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24686
* ci: release tag: add validation that the workflow was started on the appropriate branch (cherry-pick #24676 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24690
* web: hide plain action icons while loading (cherry-pick #24618 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24688
* ci: release publish: fix missing gh cli env var by @rissson in https://github.com/goauthentik/authentik/pull/24695
* ci: release: rename major release to release family (cherry-pick #24691 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24697


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc2...version/2026.8.0-rc3

### version/2026.8.0-rc2 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc2

See https://next.goauthentik.io/docs/releases/2026.8


## What's Changed
* root: limit request body size (cherry-pick #24666 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24671
* core: fix group source connection source object (cherry-pick #24626 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24673
* providers/scim: rework discovery with pageSize (cherry-pick #24490 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24675
* root: don't include debug info for rust release profile (cherry-pick #24664 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24669
* brands: expose authenticated flags correct in current brand (cherry-pick #24577 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24597
* web, packages/geo, server/static: Air Gapped Maps Merge Branch (cherry-pick #24254 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24602
* ci: split test job into 10 (cherry-pick #24591 to version-2026.8) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24677
* ci: release publish: fix missing checkout by @rissson in https://github.com/goauthentik/authentik/pull/24684


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.8.0-rc1...version/2026.8.0-rc2

### version/2026.8.0-rc1 (pre-release) - 2026-08-03
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.8.0-rc1

See https://next.goauthentik.io/docs/releases/2026.8

### version/2026.5.6 - 2026-07-22
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.6

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202656


## What's Changed
* web/flow: revert locale-driven flow re-request from FlowExecutor (cherry-pick #24050 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24068
* lifecycle/container: drop curl and runit (cherry-pick #24008 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24114
* enterprise/endpoints/connectors/fleet: pass populate_policies (cherry-pick #24108 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24112
* packages/django-dramatiq-postgres/broker: use positive state filter for pending messages (cherry-pick #24074 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24166
* endpoints/connectors/agent: fix auth schema for device endpoints (cherry-pick #24164 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24167
* policies: filter policy engine (cherry-pick #24025 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24168
* website/docs: cleanup 07-12: refresh contributor guidance (cherry-pick #23969 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24157
* internal/config: make storage file paths overwritable via env vars (cherry-pick #24177 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24220
* stages/captcha: fix hcaptcha height (#20901) by @gergosimonyi in https://github.com/goauthentik/authentik/pull/24216
* providers/scim: exclude read-only id from group PATCH payload and fix null-members add check (cherry-pick #23950 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24227
* providers/scim: fix enum warning when de-serializing (cherry-pick #23553 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24231
* providers/scim: fix non-schema compliant group member removal (cherry-pick #23800 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24229
* root: fix make gen-diff command (cherry-pick #22548 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24121
* core: bump pyjwt from 2.11.0 to 2.13.0 (cherry-pick #22562 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22570
* core: Form friendly error on uniqueness constraint. (cherry-pick #23864 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23881
* web/admin: fix app view failing when no events permissions (cherry-pick #24131 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24252
* root: fix make gen-changelog (cherry-pick #24122 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24260
* root: in-process per-IP rate throttle (#23015) by @gergosimonyi in https://github.com/goauthentik/authentik/pull/24217


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.5...version/2026.5.6

### version/2026.5.5 - 2026-07-15
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.5

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202655


## What's Changed
* tests/openid_conformance: migrate to upstream images (cherry-pick #23828 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23834
* endpoints: handle exception in connector controller sync setup (cherry-pick #23852 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23854
* web/flows: fix race condition in continuous login and support source stages in authentication flows (cherry-pick #23049 to version-2026.5) by @GirlBossRush in https://github.com/goauthentik/authentik/pull/23558
* web: fix table refresh button not refreshing table data (cherry-pick #23780 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23878
* web/admin: licensing: add usage totals (cherry-pick #23665 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23668
* web: Fix Log Viewer Intersection Observer. (cherry-pick #23861 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23949
* stages/email: fix ungrammatical expiry time in password reset templates (cherry-pick #22758 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23952
* website/docs: cleanup 07-12: update integration routes (cherry-pick #23960 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23975
* website/docs: cleanup 07-12: update documentation URLs (cherry-pick #23961 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23976
* website/docs: cleanup 07-12: fix Admin interface tab label (cherry-pick #23965 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23982
* providers/scim: improve error display when error doesn't conform to scim schema (cherry-pick #23955 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23957
* lib/sync/outgoing: fix discover running for each page (cherry-pick #24016 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24019
* website/docs: 2026.5: remove preview tag from mtls stage doc by @dominic-r in https://github.com/goauthentik/authentik/pull/23981
* api/search: add number and boolean support in AKQL queries on JSON fields (#23418) (cherry-pick #24028 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24033
* sources/oauth: improve id_token validation for apple source (cherry-pick #24017 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24020
* packages/django-dramatiq-postgres/broker: close unusable PostgreSQL connections (cherry-pick #24023 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24035
* security: automated internal backport of patch 1822.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24059
* security: automated internal backport of patch 1817.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24058
* security: automated internal backport of patch 1887.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24060
* security: automated internal backport of patch 1919.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24061
* security: automated internal backport of patch 1934.sec.patch to authentik-2026.5 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24062
* website/docs: release notes for 2026.2.6 (cherry-pick #24069 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24071
* website/docs: release notes for 2026.5.5 (cherry-pick #24070 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24073


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.4...version/2026.5.5

### version/2026.2.6 - 2026-07-15
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.2.6

See https://docs.goauthentik.io/docs/releases/2026.2#fixed-in-202626


## What's Changed
* tests/openid_conformance: migrate to upstream images (cherry-pick #23828 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23835
* lib/sync/outgoing: fix discover running for each page (cherry-pick #24016 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24018
* sources/oauth: improve id_token validation for apple source (cherry-pick #24017 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24021
* packages/django-dramatiq-postgres/broker: close unusable PostgreSQL connections (cherry-pick #24023 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24034
* security: automated internal backport of patch 1919.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24056
* security: automated internal backport of patch 1822.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24054
* security: automated internal backport of patch 1934.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24057
* security: automated internal backport of patch 1887.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24055
* security: automated internal backport of patch 1817.sec.patch to authentik-2026.2 by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/24053
* website/docs: release notes for 2026.2.6 (cherry-pick #24069 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/24072


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.2.5...version/2026.2.6

### version/2026.5.4 - 2026-07-08
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.4

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202654


## What's Changed
* website/integrations: dokuwiki: add post logout and logout urls (cherry-pick #22984 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22985
* website/docs: additional scim provider docs (cherry-pick #22135 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23003
* root: bump pyo3 (cherry-pick #23036 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23038
* website/docs: document SCIM source trust model and security implications (cherry-pick #22535 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23125
* web: Fix user list default paths. (cherry-pick #23062 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23127
* web/i18n: Fix stale flow locale, unsynchronized locale selector options (cherry-pick #23007 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23148
* web: Fix stale clipboard tokens, untranslated labels (cherry-pick #23063 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23143
* website/docs: add Splunk event forwarding docs (cherry-pick #22938 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23163
* core: fix Invitation Emails Ignoring Selected Template (cherry-pick #23122 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23133
* packages/django-dramatiq-postgres/broker: purge at start of loop to ensure it runs (cherry-pick #23185 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23188
* web/stages/identification: Fix passkey autofill dropdown not showing on the identification stage (cherry-pick #23187 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23189
* website/docs: fix broken custom email template example (cherry-pick #23191 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23192
* packages/django-postgres-cache: remove custom get_or_set implementation (cherry-pick #23182 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23213
* website: migrate brand assets to pkg (cherry-pick #22336 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23222
* packages/django-postgres-cache: fix naive datetime warning (cherry-pick #23033 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23235
* packages/django-dramatiq-postgres/broker: fix race condition in broker causing completed tasks to be repeated (cherry-pick #23218 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23257
* website/docs: improve email authenticator docs (cherry-pick #23226 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23263
* website/docs: remove colons from release notes (cherry-pick #23311 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23312
* website/docs: clarify user and group filtering on scim provider (cherry-pick #22502 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23358
* root: Fix SECURITY.md versions (cherry-pick #23370 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23372
* website/docs: sources: remove support_level labels from docs (cherry-pick #23389 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23391
* core: bump goauthentik/fips-debian and fips-python in /lifecycle/container (cherry-pick #23362 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23384
* website/docs: fix 2026.5 release notes mentioning docker-compose.yml (cherry-pick #23385 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23400
* providers/scim: allow failures during discovery (cherry-pick #23357 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23365
* website/docs: Add improved akql docs (cherry-pick #22693 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23497
* providers/scim: account for users with no email during discovery (cherry-pick #23417 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23485
* web/admin: fix spacing issues in wizard (cherry-pick #23484 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23488
* policies: skip cache invalidation on User last_login update (cherry-pick #23159 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23421
* tasks: avoid useless query on monitoring_set (cherry-pick #23161 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23424
* packages/django-postgres-cache: avoid regex queries when listing keys if possible (cherry-pick #23160 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23423
* brands: select_related models accessed in the hot path (cherry-pick #23162 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23524
* sources/ldap: avoid re-creating connections to LDAP server (cherry-pick #23520 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23525
* tasks/schedules: fix paused schedules getting unpaused on startup (cherry-pick #23521 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23527
* core: preserve encoded avatar URLs (cherry-pick #23225 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23394
* providers/*: fix missing declaration for can_discover for outgoing sync providers (cherry-pick #23035 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23233
* website/docs: improve service account docs (cherry-pick #22145 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22885
* website: upgrade postman dep to fix pipeline by @PeshekDotDev in https://github.com/goauthentik/authentik/pull/23571
* core: bump pydantic from 2.13.3 to 2.13.4 (cherry-pick #22207 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23570
* providers/oauth: Properly return error via post and for request objects (cherry-pick #23037 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23529
* docs: Americanize and minor fixes (cherry-pick #22600 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22604
* website/docs: clean up source docs (cherry-pick #23374 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23397
* website/docs: add expression policy example for welcome emails on user creation (cherry-pick #23486 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23579
* website/docs: update release notes for 2026.5.4 (cherry-pick #23576 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23586
* tasks: add pre_delete for TasksModel to avoid OOM when deleting object with many tasks linked (cherry-pick #23664 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23666
* packages/ak-common/config: coerce file:// and env:// values to their native type (cherry-pick #23758 to version-2026.5) by @rissson in https://github.com/goauthentik/authentik/pull/23759
* core: handle missing tenant in setup migration (cherry-pick #23034 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23762
* sources/ldap: optimize the connection endpoints (cherry-pick #23761 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23765
* providers/ldap: remove incorrect validation for code authenticator extraction (cherry-pick #23006 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23767
* root: update crossbeam-epoch (cherry-pick #23794 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23795
* ci: remove GHA-based cherry-pick (cherry-pick #23801 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23803
* website/docs: add release notes for `2026.2.5` (cherry-pick #23816 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23820
* website: upgrade postman again to fix pipeline by @PeshekDotDev in https://github.com/goauthentik/authentik/pull/23824
* web: Fix outline selector, lack of outline on focused checkboxes. (cherry-pick #23260 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23825
* stages/authenticator_webauthn: disable prevent_duplicate_devices by default (cherry-pick #23823 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23826
* web, core: Fix server-side message race condition, type mismatch. (cherry-pick #23151 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23584
* web: Invitation Wizard Clean Up, Form Validation Fixes (cherry-pick #23316 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23811
* website/docs: update release notes for 2026.5.4 again (cherry-pick #23836 to version-2026.5) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23838


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.3...version/2026.5.4

### version/2026.2.5 - 2026-07-07
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.2.5

See https://docs.goauthentik.io/docs/releases/2026.2#fixed-in-202625


## What's Changed
* website/docs: 2026.2.4 release notes (cherry-pick #22720 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22737
* website/docs: 2025.12.6 release notes (cherry-pick #22719 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22740
* tests/e2e: fix proxy tests failing due to in-use port (cherry-pick #22785 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22791
* web/admin: fix Docker outpost integration form CA Cert filter (cherry-pick #22863 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22894
* blueprints: handle integrity exception when applying blueprints (cherry-pick #22599 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22926
* endpoints/connectors/agent: fix exception with invalid auth type (cherry-pick #22943 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22950
* providers/radius: fix panic in log due to type (cherry-pick #22965 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22966
* core: bump django from 5.2.14 to v5.2.15 (cherry-pick #22956 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22961
* admin/files: sign custom-domain S3 URLs for the final host (cherry-pick #21704 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23008
* packages/django-postgres-cache: fix naive datetime warning (cherry-pick #23033 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23234
* website/docs: fix 2026.2 release notes docker compose mention take 2 (cherry-pick #23388 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23398
* policies: skip cache invalidation on User last_login update (cherry-pick #23159 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23426
* tasks: avoid useless query on monitoring_set (cherry-pick #23161 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23425
* packages/django-dramatiq-postgres/broker: fix race condition in broker causing completed tasks to be repeated (cherry-pick #23218 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23258
* tasks/schedules: fix paused schedules getting unpaused on startup (cherry-pick #23521 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23526
* brands: select_related models accessed in the hot path (cherry-pick #23162 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23523
* providers/*: fix missing declaration for can_discover for outgoing sync providers (cherry-pick #23035 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23232
* core: preserve encoded avatar URLs (cherry-pick #23225 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23393
* web/flows: fix race condition in continuous login and support source stages in authentication flows (cherry-pick #23049 to version-2026.2) by @GirlBossRush in https://github.com/goauthentik/authentik/pull/23557
* web, core: Fix server-side message race condition, type mismatch. (cherry-pick #23151 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23583
* web: Fix issue where default user path is not preferred. (cherry-pick #22139 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22457
* providers/ldap: remove incorrect validation for code authenticator extraction (cherry-pick #23006 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23766
* providers/SCIM: Add discover support (cherry-pick #20658 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23776
* providers/scim: allow failures during discovery (cherry-pick #23357 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23772
* providers/scim: account for users with no email during discovery (cherry-pick #23417 to version-2026.2) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/23771
* stages/captcha: fix hcaptcha height (#20901) (2026.2) by @gergosimonyi in https://github.com/goauthentik/authentik/pull/23775
* root: in-process per-IP rate throttle (#23015) (2026.2) by @gergosimonyi in https://github.com/goauthentik/authentik/pull/23774
* ci: remove GHA-based cherry-pick (cherry-pick #23801 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23804
* website/docs: add release notes for `2026.2.5` (cherry-pick #23816 to version-2026.2) by @authentik-cherry-pick[bot] in https://github.com/goauthentik/authentik/pull/23821


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.2.4...version/2026.2.5

### version/2026.5.3 - 2026-06-10
Source: https://github.com/goauthentik/authentik/releases/tag/version/2026.5.3

See https://docs.goauthentik.io/docs/releases/2026.5#fixed-in-202653


## What's Changed
* website/docs: 2026.5.2 release notes (cherry-pick #22721 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22736
* website/docs: 2026.2.4 release notes (cherry-pick #22720 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22738
* website/docs: 2025.12.6 release notes (cherry-pick #22719 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22741
* website/docs: update endpoint SSH docs (cherry-pick #22759 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22793
* tests/e2e: fix proxy tests failing due to in-use port (cherry-pick #22785 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22792
* enterprise/providers/scim: fix interactive OAuth overriding refresh_token (cherry-pick #22858 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22861
* website/docs: mark cves CVE-2026-49443 and CVE-2026-49448 (cherry-pick #22808 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22864
* website/docs: add oidc issuer information (cherry-pick #22556 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22800
* website/docs: update binding wizard labels (cherry-pick #22869 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22872
* web/admin: fix Docker outpost integration form CA Cert filter (cherry-pick #22863 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22895
* blueprints: handle integrity exception when applying blueprints (cherry-pick #22599 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22927
* website/docs: clean up proxy provider docs (cherry-pick #22870 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22890
* endpoints/connectors/agent: fix exception with invalid auth type (cherry-pick #22943 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22951
* providers/radius: fix panic in log due to type (cherry-pick #22965 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22967
* website: fix package-lock.json (version-2026.5) by @PeshekDotDev in https://github.com/goauthentik/authentik/pull/22964
* web/polyfill: polyfill customElements.getName for Safari < 17.4 (cherry-pick #22940 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22963
* core: bump django from 5.2.14 to v5.2.15 (cherry-pick #22956 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22962
* providers/oauth: skip post logout redirect matching if none are saved on the provider (cherry-pick #22718 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22955
* website/docs: add release notes for 2026.5.3 (cherry-pick #22976 to version-2026.5) by @authentik-automation[bot] in https://github.com/goauthentik/authentik/pull/22978


**Full Changelog**: https://github.com/goauthentik/authentik/compare/version/2026.5.2...version/2026.5.3

## https://docs.goauthentik.io/docs/install-config/upgrade

Source: https://docs.goauthentik.io/docs/install-config/upgrade

Upgrade authentik | authentik- - - - - - - - -
- Skip to main content

On this page
Upgrading to the latest version of authentik, whether a new major release or a patch, involves running a few commands to pull down the latest images and then restarting the servers and databases.

### Get notified about new releases​

Once an hour, authentik checks for a newer stable release and creates an update_available event when it finds one. The built-in default-notify-update notification rule sends that event to the authentik Admins group through two default transports: default-local-transport, which shows a notification in the Admin interface, and default-email-transport, which emails the group once global email settings are configured. To deliver release notifications somewhere else, such as a chat channel, add a webhook transport to that rule.

The check is an outbound connection to version.goauthentik.io, so it does not run when AUTHENTIK_DISABLE_UPDATE_CHECK is set, which air-gapped deployments are expected to do.

To follow releases outside of authentik:

- On the goauthentik/authentik repository, click Watch, select Custom, and then select Releases.

- Subscribe to https://github.com/goauthentik/authentik/releases.atom in an RSS or Atom reader.

Each version is documented in the Release Notes, which list new features, fixes, and any breaking changes or manual steps that the upgrade requires.

### Important considerations​

danger
authentik does not support downgrading. Make sure to back up your database in case you need to revert an upgrade.

Preview the release notes: Be sure to carefully read the Release Notes for the specific version to which you plan to upgrade. The release might have special requirements or actions, or contain breaking changes.

Database backup: Before upgrading, make a backup of your PostgreSQL database. For general guidance, see Backup and restore. For deployment-specific PostgreSQL guides, refer to the relevant guide for your deployment method (Docker Compose or Kubernetes).

Upgrade sequence: Upgrades must follow the sequence of major releases; do not skip directly from an older major version to the most recent version.

Always upgrade to the latest minor version (.x) within each major.minor version before upgrading to the next major version. For example, if you're currently running 2025.2.1, upgrade in the following order:

- Upgrade to the latest 2025.2.x.

- Then to the latest 2025.4.x.

- Finally to the latest 2025.6.x.

Outposts: The version of the authentik server and all authentik outposts must match. Ensure that all outposts are upgraded at the same time as the core authentik instance.

Air-gapped environments: Before upgrading an air-gapped deployment, mirror the target release's required images and artifacts. For details, see Air-gapped environments.

### Upgrade authentik​

- Docker Compose- Kubernetes- AWS CloudFormation ECSIn your terminal, navigate to your installation directory and follow these steps:
##### 1. Retrieve the latest compose.yml file​
Download the compose.yml file using either wget -O compose.yml https://docs.goauthentik.io/compose.yml or curl -O https://docs.goauthentik.io/compose.yml or a similar process.2. Run upgrade commandsdocker compose pull

docker compose up -d

In your terminal, navigate to your installation directory and run the following commands:helm repo update

helm upgrade --install authentik authentik/authentik -f values.yaml

Navigate to your authentik AWS CloudFormation stack. Click on the Changesets tab and Create changeset.Select Use existing template and follow the prompts to upgrade.To upgrade to a specific version, select Replace existing template and use the following URL: https://authentik-cloudformation-templates.s3.amazonaws.com/authentik.ecs.VERSION.yaml replacing VERSION with the version you want to upgrade to. You can use latest to upgrade to the latest version.

### Upgrade any outposts​

Be sure to also upgrade any outposts when you upgrade your authentik instance.

### Verify your upgrade​

You can view the current version of your authentik instance by logging in to the Admin interface, and then navigating to Dashboards > Overview.

### Refresh PostgreSQL statistics after upgrading​

Database migrations during an authentik upgrade can leave PostgreSQL with outdated query-planner statistics. If dashboards or other pages in the Admin interface are slower after the upgrade, connect to the authentik database and run:

ANALYZE;

You can run ANALYZE while authentik is serving requests, although its duration depends on the size and load of your database. It refreshes the statistics that PostgreSQL uses to plan queries. If queries remain slow, see Troubleshoot slow PostgreSQL queries.

### Troubleshooting your upgrade​

If you run the upgrade commands but your version on the Dashboard doesn't change, follow these steps:

- Look at the server logs and search for an entry of migration inconsistency.

- If you see this entry, revert to your database backup.

- Now, upgrade to each subsequent higher version. That is, upgrade in sequence, do not skip directly to the most recent version.

- Get notified about new releases- Important considerations- Upgrade authentik- Upgrade any outposts- Verify your upgrade- Refresh PostgreSQL statistics after upgrading- Troubleshooting your upgrade