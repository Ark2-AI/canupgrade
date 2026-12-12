# Keycloak upstream notes

Fetched 2026-12-12T20:26:33.726Z. Cite the Source URL of the section you used, never this file.

## https://github.com/keycloak/keycloak

### nightly (pre-release) - 2022-09-27
Source: https://github.com/keycloak/keycloak/releases/tag/nightly



### 26.8.2 - 2026-11-05
Source: https://github.com/keycloak/keycloak/releases/tag/26.8.2

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/53061">#53061</a> [CVE-2026-92358] Cross-browser fallback proof survives successful account linking and self-service unlink <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53618">#53618</a> [CVE-2026-105305] Device Authorization Grant bypasses per-client minimum.acr.value enforcement <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53749">#53749</a> CVE-2026-107623: OIDC DCR read-modify-write silently disables offline token revocation on backchannel logout <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53813">#53813</a> [CVE-2026-107889] Stored XSS on the login page via kcSanitize bypass <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/54333">#54333</a> [CVE-2026-111497] Out-of-bounds write in bundled Brotli decoder <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/54687">#54687</a> [CVE-2026-112201] Login-failure upsert trusts MySQL/MariaDB affected-row count </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54688">#54688</a> [CVE-2026-112208] Account takeover via stale SSO_AUTH note in Organization identity-first login (reproduced on 26.8.1) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54689">#54689</a> [CVE-2026-110932] Keycloak &lt;= 26.8.0 : Unauthenticated persistent disk exhaustion (theme gzip cache) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54690">#54690</a> [CVE-2026-107123] Unauthenticated DoS in Keycloak SAML endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54691">#54691</a> [CVE-2026-107124] Session takeover by victim logout with injected id_token_hint  </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54692">#54692</a> [CVE-2026-107602] Unauthenticated CPU and worker-pool exhaustion (restart required) via SAML 1.1 KeyInfo parser loop on a legal ds:KeyName </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54693">#54693</a> [CVE-2026-110931] Unauthenticated single-request JVM termination (OutOfMemoryError) via SAML 1.1 AuthorityBinding parser loop, incomplete fix of CVE-2026-7307 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54694">#54694</a> [CVE-2026-97367] DCR azp+sid claim substitution via User Property mappers allows Account REST victim session takeover — #YWH-PGM40475-313 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54695">#54695</a> [CVE-2026-97174] CIBA sub parameter injection causes attacker authentication to issue victim tokens — #YWH-PGM40475-289 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54696">#54696</a> [CVE-2026-114232] UMA user-managed permission resourceType field not validated — cross-owner resource access — #YWH-PGM40475-306 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54697">#54697</a> [CVE-2026-97847] Client manager can replace a sessionless token principal and take over the realm — #YWH-PGM40475-292 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54698">#54698</a> [CVE-2026-96547] DCR registration-time claim-path gap: attribute mappers forge realm_access.roles from user-editable fields </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54699">#54699</a> [CVE-2026-96457] Group-admin DENY bypass via top-level move (GroupsResource, CVE-2026-9099 regression) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54700">#54700</a> [CVE-2026-96460] Token from token exchange can have unlimited expiration </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54701">#54701</a> [CVE-2026-97848] [SECURITY] Protocol mapper with jsonType=JSON bypasses CVE-2026-16102 fix — duplicate resource_access claim in access token; forged resource_access in ID token, userinfo and introspection response </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54702">#54702</a> [CVE-2026-109081] Principal with only create-client can inject a role into the realm default-roles — #YWH-PGM40475-290 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54703">#54703</a> [CVE-2026-93998] SAML adapter accepts assertions from the wrong configured issuer </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54704">#54704</a> [CVE-2026-96453] kcadm custom truststores trust arbitrary self-signed certificates </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54705">#54705</a> [CVE-2026-92857] Identity spoofing: a default-allowed DCR protocol mapper writes the reserved sub and aud claims </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54706">#54706</a> [CVE-2026-103112] Account Takeover via Authentication Race </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54707">#54707</a> [CVE-2026-97175] Unverified IdP email auto-linking enables account takeover </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54708">#54708</a> [CVE-2026-96447] Stateless token preferred_username fallback enables identity rebinding after client recreation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54709">#54709</a> [CVE-2026-82965] SAML SOAP endpoint DoS via unbounded XML parsing on /realms/{realm}/protocol/saml/resolve </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54710">#54710</a> [CVE-2026-96448] FGAP v2 composite-blind role mapping lets manage-users assign a wrapper containing realm-admin — #YWH-PGM40475-256 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54711">#54711</a> [CVE-2026-92855] Keycloak SAML Broker Accepts Holder-of-Key Assertions Without Proof of Key Possession </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54712">#54712</a> [CVE-2026-92856] Keycloak SAML Identity Broker Ignores `ProxyRestriction`, Allowing Forbidden Downstream Assertion Issuance </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54713">#54713</a> [CVE-2026-19688] Admin API missing audience check </li>
<li><a href="https://github.com/keycloak/keycloak/issues/54714">#54714</a> [CVE-2026-117691] SAML redirect binding signature bypass via percent-encoded parameter name (%53AMLResponse) — broker login as any user </li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50917">#50917</a> Realm client-session stats disclose hidden clients under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52104">#52104</a> JWE key-management algorithm not validated against provisioned key algorithm on request object decryption <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53210">#53210</a> Harden PathMatcher URI normalization for leading dot segments and authority-less schemes <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53535">#53535</a> SAML SLO: unsigned client can impersonate victim SP via spoofed Issuer on back-channel SessionIndex logout <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53815">#53815</a> Unverified broker email can satisfy an organization domain gate <code>identity-brokering</code></li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/54184">#54184</a> Upgrade to Quarkus 3.40.1.1 <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44474">#44474</a> Keycloak Maximum Concurrent Session Limit is incorrectly registered as a login failure, triggering Keycloak&#39;s Brute Force protection <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51630">#51630</a> FGAP V2: isInternal denylist missing admin-permissions client allows delegated admin to update it <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52870">#52870</a> Realm import: JSON representation migration fails with LazyInitializationException when a users file is present (regression in 26.3) <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52968">#52968</a> Much open UDP Sockets after some Time <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53238">#53238</a> Theme resources intermittently 404 on a cold gzip cache: `GzipResourceEncodingProvider` replaces the cached file non-atomically <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53507">#53507</a> Enhancement request suggestion in downstream documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53510">#53510</a> Github discussion reference should only be upstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53612">#53612</a> BCFIPS imports only the first certificate from a multi-certificate PEM trust bundle <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53634">#53634</a> IdentityBrokerService fires duplicate error events and reflects user input in responses <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53760">#53760</a> Concurreny issue in JAXPValidationUtil <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53804">#53804</a> Operator Helm chart renders null version labels because Chart.yaml lacks appVersioN <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53809">#53809</a> ISPN000427 timeout on distributed caches when entry lock is contended during topology change <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53819">#53819</a> Links to keycloak.org in downstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53834">#53834</a> Flaky test: Admin UI E2E &quot;should handle OID4VC section visibility based on feature flag&quot; <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53898">#53898</a> Original exception is swallowed by NullPointerException when acquiring the database lock fails <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53901">#53901</a> NullPointerException in KeycloakLogFilter after failed startup as the Profile is no longer initialized <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53930">#53930</a> Periodic user storage sync runs at twice the configured period when a sync takes longer than ~1 second <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53999">#53999</a> Validate keycloak locale before setting to KEYCLOAK_LOCALE Cookie <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/54173">#54173</a> Upgrade playwright for JS tests <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/54398">#54398</a> FIPS tests failing: Could not transfer artifact / Could not generate keypair for algorithm: X25519MLKEM768 <code>ci</code></li>
</ul>

</div>

### 26.8.1 - 2026-10-13
Source: https://github.com/keycloak/keycloak/releases/tag/26.8.1

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50945">#50945</a> [CVE-2026-15943] OIDC identity provider update reuses masked client secret after token URL changes <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51381">#51381</a> [CVE-2026-18569] OIDC broker backchannel logout accepts unsigned forged logout tokens when signature validation is disabled <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52321">#52321</a> [CVE-2026-82968] Persistent wrong-account linking through null / GitHub identity provider <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53057">#53057</a> [CVE-2026-94001] Admin credential DELETE bypasses denied reset-password permission <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53060">#53060</a> [CVE-2026-94000] A delegated admin with only `manage-users` can become `realm-admin` by joining (or being created into) a group that maps an admin role <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53070">#53070</a> [CVE-2026-94218] 2FA setup enforcement bypass via /realms/{realm}/login-actions/restart — #YWH-PGM40475-254 <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53071">#53071</a> [CVE-2026-94215] Cross-realm realm resource read/write via per-request session-level cache in RealmCacheSession <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53072">#53072</a> [CVE-2026-94213] Missing user view authorization in the Authorization Services policy evaluation endpoint, possible incomplete fix of CVE-2026-37978 <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53073">#53073</a> [CVE-2026-94217] UMA scope merge across resource owners via name collision in resolveResourcePermission <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53111">#53111</a> [CVE-2026-96446] Security vulnerability in Keycloak 26.7.3 — PAR single-use bypass via prompt=none <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53112">#53112</a> [CVE-2026-96445] Conditional OTP trusts skip headers on untrusted proxy paths <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53158">#53158</a> [CVE-2026-97177] Generic user update bypasses denied reset-password permission <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53159">#53159</a> [CVE-2026-95503] Potential KDC spoofing attack when Kerberos password authentication is enabled <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53160">#53160</a> [CVE-2026-97311] Broken access control in Admin REST API: roles/{role-name}/groups discloses groups the caller cannot view (incomplete fix of the 26.7.2 hardening) <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53187">#53187</a> [CVE-2026-97846] Standard Token Exchange bypasses required mTLS certificate binding and issues an active bearer token when no client certificate is supplied <code>token-exchange/standard</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53338">#53338</a> [CVE-2026-101333] Unbounded metric series creation via idp tag on broker login endpoint <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53388">#53388</a> CVE-2026-91777 com.fasterxml.jackson.core:jackson-databind <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53393">#53393</a> Multiple CVEs in tools.jackson.core:jackson-databind <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53419">#53419</a> [CVE-2026-103884] Path traversal via X.509 CRL Distribution Point - client-supplied CRL path escapes $KC_HOME/conf <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53582">#53582</a> Multiple CVEs in simple-git <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53659">#53659</a> Flaky test: initial-access.spec.ts 'Initial access token' fails with TypeError on table data read <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53674">#53674</a> [CVE-2026-107121] SMTP starttls=true permits plaintext credential and message downgrade <code>admin/api</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/49009">#49009</a> DockerEndpoint does not validate invalidRequestMessage after parsing authorization request <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49786">#49786</a> Organizations: Invitation link can be used by multiple users due to missing single-use check <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51312">#51312</a> refresh-vs-revoke race in strict mode (revokeRefreshToken=true) defeats token revocation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51887">#51887</a> Username enumeration via empty-password timing <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52063">#52063</a> Ensure max consumed respone  size is respected for OCSP and CRLs <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52680">#52680</a> Kerberos TRACE logging records complete SPNEGO credentials <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52982">#52982</a> Non-critical X.509 KeyUsage mismatch bypasses authentication policy <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52984">#52984</a> SimpleHttpResponse connection pool leak in identity brokering flows <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53079">#53079</a> Dynamic client registration self-enables privileged SSF event access <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53116">#53116</a> SAML SLO: unauthenticated arbitrary session termination via LogoutRequest (SessionIndex) <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53354">#53354</a> SAML broker HTTP-Redirect binding: query-string signature is verified over a different SAMLResponse than the one processed (';' parameter separator) - unauthenticated login as an arbitrary user (ANT-2026-HQ54RPF9) <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53417">#53417</a> FGAP v2 custom role injection via oidc-hardcoded-role-mapper bypasses removeTransientAdminRoles (incomplete fix for CVE-2026-4629)  <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53430">#53430</a> Rotated-out client JWKS key and CRL stays valid on all but one node (keys cache invalidation event has no listener) <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53494">#53494</a> SimpleHttpResponse: connection pool leak on invalid charset and case-sensitive Content-Encoding check <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53693">#53693</a> FGAP v2: non-imported LDAP users returned in search results for query-users-only delegated admins <code>admin/fine-grained-permissions</code></li>
</ul>





<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/51268">#51268</a> Group members endpoint sometimes returns 200 and empty list instead of 500 when DB is down <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52139">#52139</a> Client sessions attached to offline user sessions via token exchange are created with OFFLINE_FLAG=0, causing orphaned OFFLINE_CLIENT_SESSION rows <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52362">#52362</a> HttpServerUtil.sendResponse drops the headers it is given <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52449">#52449</a> Organization invite: link in the plain-text part of the email is HTML-escaped and unusable <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52792">#52792</a> Authenticator Reference is incorrectly masked after CVE-2026-16104 fix <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52927">#52927</a> Admin Console "Sign out" on one user session unexpectedly logs out a different, unrelated session for the same user <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53029">#53029</a> Token introspection omits act claim for token-exchange delegation tokens <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53142">#53142</a> Realm settings - security defenses <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53370">#53370</a> RoleSelect lost its undefined guard on form values, so Permissions → Evaluation crashes when Roles is selected <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53467">#53467</a> Flaky Admin UI E2E: 'should add OIDC mapper of type Attribute Importer' times out waiting for navigation <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53471">#53471</a> Regression with Trust Email when the userinfo endpoint is used <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53505">#53505</a> Broken link to FIPS documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53567">#53567</a> Broken link to vault documentation in downstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53569">#53569</a> Fix broken link to migrating the database in downstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53571">#53571</a> Broken link in Operator Guide <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53624">#53624</a> Multiple link issues including incorrect names and upstream only coding <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53653">#53653</a> Flaky test: Admin UI E2E flows.spec.ts 'sets as default in action menu' fails on Firefox with strict mode violation <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53660">#53660</a> Flaky test: main.spec.ts 'Enable/disable help mode in desktop mode' fails with help label still visible <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53665">#53665</a> Flaky test: PauseTest.testPause times out on slow runners — no wait for operator readiness <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53757">#53757</a> Broken EntityManager API link fails ExternalLinksTest <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53824">#53824</a> JGroups certificate reload blocks the view handling thread and hides task failures <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53825">#53825</a> JGroups TCP sends to healthy nodes are blocked by an unreachable node when virtual threads are disabled <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53856">#53856</a> JsonFileImport198MigrationTest fails: realm certificate expired on 2026-10-12 <code>ci</code></li>
</ul>

</div>

### 26.8.0 - 2026-10-01
Source: https://github.com/keycloak/keycloak/releases/tag/26.8.0

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release features new capabilities for users and administrators of Keycloak.
The highlights of this release are:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Issue and verify digital wallet credentials with OID4VCI and OID4VP</p>
</li>
<li>
<p>Automate user provisioning across identity systems with the SCIM API</p>
</li>
<li>
<p>Run multi-cluster deployments without an external cache using stateless mode (now supported)</p>
</li>
<li>
<p>Simpler administration with automatic index creation, reduced memory usage, and enhanced HTTP performance</p>
</li>
<li>
<p>Token exchange delegation for AI agents and automation with consent and FGAP authorization</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Read on to learn more about each new feature.
If you are upgrading from a previous release, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">also review the changes listed in the upgrading guide</a>.</p>
</div>
<div class="sect2">
<h3 id="_security_and_standards">Security and Standards</h3>
<div class="sect3">
<h4 id="_verifiable_credential_issuance_promoted_to_preview_with_credential_management_and_revocation">Verifiable Credential Issuance promoted to preview with credential management and revocation</h4>
<div class="paragraph">
<p>The <a href="https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html">OpenID for Verifiable Credential Issuance (OID4VCI)</a> feature has been promoted from experimental to preview.
It can now be enabled with <code>--features=preview</code> or <code>--features=oid4vc-vci</code>.</p>
</div>
<div class="paragraph">
<p>Credential lifecycle management now includes revocation when refresh tokens are revoked, and a new Application Initiated Action (AIA) lets users request credential issuance within an authenticated session.
Key attestation is configurable in the admin console with hardened x5c certificate validation following the HAIP profile.
This release also adds experimental support for the mdoc format, provided by the new experimental feature <code>oid4vc-mdoc</code>.
Integration guides for the Lissi and Valera wallets are available, along with documentation for SD-JWT signing key setup, credential management, and revocation.</p>
</div>
<div class="paragraph">
<p>Example applications are provided in this release (for illustration, not officially supported):</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://github.com/keycloak/keycloak-oauth-sig/tree/main/oid4vci-deployment">Quickstart OID4VCI deployment</a> - a playground for rapid prototyping with mdoc and SD-JWT credentials</p>
</li>
<li>
<p><a href="https://github.com/keycloak/keycloak-playground/tree/main/fapi-playground#oid4vci-demo">OID4VCI Demo in Keycloak FAPI playground</a> - available to show the details of the OID4VCI protocol messages exchanged between wallet and issuer, and to illustrate advanced concepts like proofs, attestation, credential refresh, and more.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The attestation-based client authentication (<code>client-auth-abca</code>), pre-authorized code grant (<code>oid4vc-vci-preauth-code</code>), REST credential offer endpoint (<code>oid4vc-vci-rest-credential-offer</code>), and OpenID4VP (<code>oid4vc-vp</code>) remain experimental features.</p>
</div>
<div class="paragraph">
<p>Many community members were involved in the development.
Many thanks to <a href="https://github.com/Awambeng">Awambeng</a>,
<a href="https://github.com/babisRoutis">Babis Routis</a>, <a href="https://github.com/CAOShurong">ShurongCAO</a>,
<a href="https://github.com/Captain-P-Goldfish">Pascal Knüppel</a>, <a href="https://github.com/thomasdarimont">Thomas Darimont</a>,
<a href="https://github.com/dominikschlosser">Dominik Schlosser</a>, <a href="https://github.com/forkimenjeckayang">forkimenjeckayang</a>,
<a href="https://github.com/francis-pouatcha">Francis Pouatcha</a>, <a href="https://github.com/hagerm98">Hager Khamis</a>,
<a href="https://github.com/IngridPuppet">Ingrid Kamga</a>, <a href="https://github.com/namanONcode">Naman Jain</a>,
<a href="https://github.com/officialasishkumar">Asish Kumar</a>, <a href="https://github.com/Ogenbertrand">Ogen Bertrand</a>,
<a href="https://github.com/pulsastrix">Hugo Hakim Damer</a>, <a href="https://github.com/r0h1tb">Rohit Behera</a>,
<a href="https://github.com/rameshkumarkoyya">rameshkumarkoyya</a>, <a href="https://github.com/shashankxrm">Shashank RM</a>,
<a href="https://github.com/tdiesler">Thomas Diesler</a>, <a href="https://github.com/VinodAnandan">Vinod Anandan</a>,
<a href="https://github.com/Vitalisn4">Palpable</a> and <a href="https://github.com/wistefan">Stefan Wiedemann</a> for the contributions!</p>
</div>
</div>
<div class="sect3">
<h4 id="_verify_credentials_with_oid4vp_experimental">Verify credentials with OID4VP (experimental)</h4>
<div class="paragraph">
<p>Organizations adopting verifiable credentials need a way to accept credential presentations from digital wallets as part of login flows, without requiring a traditional password.</p>
</div>
<div class="paragraph">
<p>Keycloak can now act as an OID4VP verifier, enabling authentication flows where users present verifiable credentials from their wallets.
The verifier supports cross-device presentation flows and the <code>direct_post.jwt</code> encrypted response mode.
Trust material for credential verification can be delegated to an external identity provider by alias, and SD-JWT User Attribute and Session mappers are available to extract claims from presented credentials.</p>
</div>
<div class="paragraph">
<p>Thanks to <a href="https://github.com/dominikschlosser">Dominik Schlosser</a> for this contribution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_react_to_account_status_changes_with_shared_signals_framework_experimental">React to account status changes with Shared Signals Framework (experimental)</h4>
<div class="paragraph">
<p>The experimental Shared Signals Framework (SSF) support now emits RISC <code>account-disabled</code> and <code>account-enabled</code> event types when a user is enabled or disabled, extending coverage beyond the CAEP session and credential events that shipped in 26.7. Additionally, the event structure has been revised for better alignment with the CAEP and RISC specifications, and the admin event store no longer receives unvalidated payloads to prevent PII leakage.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/securing-apps/ssf-support">Shared Signals Framework</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_parameterized_formerly_dynamic_scopes_preview_support_preview">Parameterized (formerly dynamic) scopes preview support (preview)</h4>
<div class="paragraph">
<p>Parameterized scopes (formerly known as dynamic scopes) allow clients to pass a parameter value along with the scope name in an OAuth 2.0 authorization request. This is especially useful when a scope represents an entity with a large or dynamic set of values (for example a project name like <code>project:12345</code>), preventing the need to pre-define countless individual client scopes in Keycloak.</p>
</div>
<div class="paragraph">
<p>Parameterized scopes have officially moved from experimental to preview status.</p>
</div>
<div class="paragraph">
<p>For more details about the feature, see the <a href="https://www.keycloak.org/docs/26.8.0/server_admin/#_parameterized_client_scopes">Server Administration Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_token_exchange_delegation_with_consent_fgap_authorization_and_audit_trail_preview">Token exchange delegation with consent, FGAP authorization, and audit trail (preview)</h4>
<div class="paragraph">
<p>Applications such as AI agents and automation tools need limited, consent-based access to act on behalf of a user without requiring administrator privileges or exposing sensitive credentials.</p>
</div>
<div class="paragraph">
<p>Users can now delegate access to a client application through OAuth consent using the new <code>delegation:client:&lt;client-id&gt;</code> parameterized scope.
The resulting token includes an <code>act</code> claim identifying the client as the actor.
Unlike admin-user delegation, client delegation does not grant Admin API access even if the client holds service account credentials, ensuring that a leaked delegation token cannot escalate privileges.
The <code>delegation:user</code> and <code>delegation:client</code> client scopes are now auto-created as Optional scopes in all realms, and delegation authorization is controlled exclusively through Fine-Grained Admin Permissions V2 using the <code>delegate</code> and <code>delegate-members</code> scopes.
Delegation audit events now include the client identity, and standard token exchange rejects subject tokens carrying delegation claims to prevent bypass.
A new client policy executor allows administrators to restrict the <code>may_act</code> claim in access tokens, giving per-client control over which clients can participate in delegation.</p>
</div>
<div class="paragraph">
<p>Token exchange delegation support status is now preview.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/securing-apps/token-exchange#_token-exchange-delegation">Token exchange delegation</a> section.</p>
</div>
<div class="sect4">
<h5 id="_track_impersonation_across_token_lifecycle_and_downstream_services">Track impersonation across token lifecycle and downstream services</h5>
<div class="paragraph">
<p>When an administrator impersonates a user, downstream resource servers and audit systems had no reliable way to identify that a token was issued under impersonation or who the impersonator was.</p>
</div>
<div class="paragraph">
<p>Token lifecycle events (<code>CODE_TO_TOKEN</code>, <code>REFRESH_TOKEN</code>, and others) are now enriched with <code>impersonator</code> and <code>impersonator_id</code> details, providing a complete audit trail across all token operations performed under impersonation.
Additionally, tokens issued from impersonation sessions now include the <code>act</code> (actor) claim (<a href="https://datatracker.ietf.org/doc/html/rfc8693#section-4.1">RFC 8693 Section 4.1</a>) in both access tokens and ID tokens, allowing downstream resource servers to identify the impersonator.
The claim is always present and cannot be disabled.</p>
</div>
</div>
</div>
<div class="sect3">
<h4 id="_secure_client_cluster_node_registration">Secure client cluster node registration</h4>
<div class="paragraph">
<p>A new client policy executor, <code>secure-client-node-hostname</code>, is available to protect against server-side request forgery (SSRF) via the legacy adapter cluster node registration endpoint (<code>/clients-managements/register-node</code>).
A confidential client could previously register an attacker-chosen hostname, which Keycloak would later use as the destination for management callbacks such as logout propagation and push-revocation.</p>
</div>
<div class="paragraph">
<p>When the executor is attached to a client policy, node hostnames are validated against an administrator-configured list of regex patterns before being persisted. Registrations that do not match any pattern are rejected.</p>
</div>
<div class="paragraph">
<p><strong>This protection is opt-in and must be explicitly configured to take effect.</strong></p>
</div>
<div class="paragraph">
<p>Administrators managing deployments that use the legacy adapter node registration feature should add the <code>secure-client-node-hostname</code> executor to a client policy and configure the allowed hostname patterns.
Hostname patterns match against DNS hostnames and IPv4 addresses. Port suffixes are always rejected. Patterns are matched against the bare hostname or IP address.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_administration">Administration</h3>
<div class="sect3">
<h4 id="_declarative_client_management_with_admin_api_v2_preview">Declarative client management with Admin API v2 (preview)</h4>
<div class="paragraph">
<p>The Client Admin API v2, introduced as an experimental feature in Keycloak 26.7, has been promoted to preview.
It can now be enabled with <code>--features=preview</code> or <code>--features=client-admin-api:v2</code>.</p>
</div>
<div class="paragraph">
<p>The API provides strict validation, declarative configuration, and an accurate OpenAPI specification for managing OIDC and SAML clients.
It can be consumed through a Java client, an auto-generated JavaScript client, and a CLI, and the Keycloak Operator uses it to manage clients declaratively via the <code>KeycloakOIDCClient</code> and <code>KeycloakSAMLClient</code> custom resources.</p>
</div>
<div class="paragraph">
<p>The Operator&#8217;s <code>KeycloakOIDCClient</code> and <code>KeycloakSAMLClient</code> custom resources were also promoted to Preview.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/admin-api/admin-api-v2">Admin API v2</a> guide and the <a href="https://www.keycloak.org/operator/managing-clients">Managing Keycloak Clients</a> operator guide. Feedback is welcome!</p>
</div>
</div>
<div class="sect3">
<h4 id="_client_secret_rotation_supported">Client Secret Rotation (supported)</h4>
<div class="paragraph">
<p>Rotating client secrets in production without downtime required manual coordination and risked service interruptions if the old secret was invalidated before all consumers switched to the new one.</p>
</div>
<div class="paragraph">
<p>Client Secret Rotation allows confidential clients to rotate their secrets through client policies, keeping up to two concurrently active secrets for seamless rotation without downtime.
Administrators can plan the rotation schedule and anticipate when applications need to adopt the new secret, reducing the risk of secret leakage.</p>
</div>
<div class="paragraph">
<p>In this release, Client Secret Rotation is promoted from preview to supported.
For more details, see the <a href="https://www.keycloak.org/docs/26.8.0/server_admin/#_secret_rotation">Server Administration Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_invite_users_automatically_with_workflows">Invite users automatically with workflows</h4>
<div class="paragraph">
<p>Sending invitation emails to newly created users previously required external automation or a call to the Admin REST API&#8217;s <code>execute-actions-email</code> endpoint.</p>
</div>
<div class="paragraph">
<p>The new <code>invite-user</code> workflow step sends an action-token email automatically when a user is created, without requiring external tooling or a custom workflow step provider.
Administrators can configure which required actions the user must complete (defaulting to password update and email verification), and optionally specify a client and redirect URI for the post-completion flow.</p>
</div>
<div class="paragraph">
<p>For details, see the <a href="https://www.keycloak.org/docs/26.8.0/server_admin/#_workflow_steps_">Defining Steps</a> guide.</p>
</div>
<div class="paragraph">
<p>Thanks to <a href="https://github.com/bilkoua">bilkoua</a> for this contribution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_protocol_mapper_allow_list_for_admin_rest_api">Protocol mapper allow-list for Admin REST API</h4>
<div class="paragraph">
<p>Client Policies now provide the <code>allowed-protocol-mappers</code> executor to restrict protocol mapper types that can be created or updated through the dedicated Admin REST API protocol mapper endpoints.</p>
</div>
</div>
<div class="sect3">
<h4 id="_scim_api_supported">SCIM API (supported)</h4>
<div class="paragraph">
<p>The SCIM (System for Cross-domain Identity Management) API provides a standards-based interface for managing users and groups within a realm. It enables seamless integration with identity management systems and applications that support the SCIM protocol.</p>
</div>
<div class="paragraph">
<p>In this release, the SCIM API is promoted from preview to supported. The SCIM API received extensive improvements including support for multivalued user attributes, User Profile permissions, Fine-Grained Admin Permissions in search filters, and improved performance for large user bases.
For more details, see the <a href="https://www.keycloak.org/docs/26.8.0/server_admin/#_managing_scim">Managing users and groups through SCIM</a> documentation.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_configuring_and_running">Configuring and Running</h3>
<div class="sect3">
<h4 id="_multi_cluster_v2_supported">Multi-cluster v2 (supported)</h4>
<div class="paragraph">
<p>Multi-cluster v2 enables connecting two or more Keycloak clusters without an external Infinispan cluster by using the <code>stateless</code> feature.
Session data is stored in the database, simplifying the deployment architecture compared to multi-cluster v1.</p>
</div>
<div class="paragraph">
<p>In this release, multi-cluster v2 and the <code>stateless</code> feature are promoted from preview to supported.
The feature is disabled by default and can be enabled with <code>--features=stateless</code>.
A new deployment guide for bare-metal and VM environments is now available alongside the existing Kubernetes guide.
For more details, see &lt;@links.ha id="multi-cluster-v2-introduction" /&gt;.</p>
</div>
</div>
<div class="sect3">
<h4 id="_multi_cluster_v1_deprecated">Multi-cluster v1 (deprecated)</h4>
<div class="paragraph">
<p>Multi-cluster v1 (the <code>multi-site</code> feature) is deprecated and will be removed in a future major release.
Multi-cluster v2, which uses the <code>stateless</code> feature, is the recommended replacement.
It simplifies the deployment architecture by eliminating the external Infinispan cluster and its cross-site replication.</p>
</div>
<div class="paragraph">
<p>If you are using <code>--features=multi-site</code>, migrate to <code>--features=stateless</code>.
For migration instructions, see <a href="https://www.keycloak.org/high-availability/multi-cluster-v2/migrate-from-v1-to-v2">Migrating from multi-cluster v1 to v2</a> in the High Availability Guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_support_for_encrypted_pem_files_for_tls_certificate_and_private_key">Support for encrypted PEM files for TLS certificate and private key</h4>
<div class="paragraph">
<p>Deploying Keycloak with encrypted private keys previously required converting them to an unencrypted format or using a keystore, adding operational complexity.</p>
</div>
<div class="paragraph">
<p>Keycloak now supports encrypted PKCS#8 private keys in PEM format for HTTPS configuration.
Use the new <code>--https-certificate-key-file-password</code> option to provide the decryption password.
The management interface also supports this via <code>--https-management-certificate-key-file-password</code>.
For details, see &lt;@links.server id="enabletls"/&gt;.</p>
</div>
</div>
<div class="sect3">
<h4 id="_login_failures_now_stored_in_the_database">Login failures now stored in the database</h4>
<div class="paragraph">
<p>Brute force detection data is now persisted in the database by default, so temporarily locked-out users remain locked out across cluster restarts.
Deployments using the <code>multi-site</code> or <code>clusterless</code> features continue to store login failures in the external Infinispan cluster.
The previous in-memory behavior is available as <code>login-failures:v1</code> but is deprecated.
For details, see the <a href="https://www.keycloak.org/docs/26.8.0/upgrading/">Upgrading Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_first_class_cli_options_for_cluster_and_node_name">First-class CLI options for cluster and node name</h4>
<div class="paragraph">
<p>The embedded cache cluster name and node name can now be configured with the new <code>--cache-embedded-cluster-name</code> and <code>--cache-embedded-node-name</code> CLI options, replacing the low-level SPI options that were previously required.</p>
</div>
<div class="paragraph">
<p>By default, the node name is a random value generated on each start, making it difficult to correlate metrics, logs, and JGroups diagnostics across restarts.
Setting a stable node name is especially useful for observability tools such as Grafana dashboards and log aggregation.</p>
</div>
<div class="paragraph">
<p>When deploying with the Keycloak Operator, the node name is now automatically set to the Kubernetes pod name (for example, <code>keycloak-0</code>).
For standalone deployments on Kubernetes, set <code>KC_CACHE_EMBEDDED_NODE_NAME</code> using the downward API to inject the pod name.
For non-Kubernetes deployments, pass <code>--cache-embedded-node-name=&lt;name&gt;</code> with a value that uniquely identifies each node.</p>
</div>
</div>
<div class="sect3">
<h4 id="_automatic_non_blocking_index_creation_for_large_tables">Automatic non-blocking index creation for large tables</h4>
<div class="paragraph">
<p>When upgrading Keycloak with large database tables, index creation was previously skipped during schema migration to avoid blocking startup.
Operators had to create the missing indexes manually.</p>
</div>
<div class="paragraph">
<p>Keycloak now automatically creates skipped indexes in the background after startup using non-blocking index creation on PostgreSQL, Oracle, MySQL/MariaDB, and supported Microsoft SQL Server editions.
Invalid PostgreSQL indexes left by failed previous attempts are detected and recreated automatically.
On databases without non-blocking support, Keycloak continues to log the SQL for manual execution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_vert_x_based_outbound_http_client_experimental">Vert.x-based outbound HTTP client (experimental)</h4>
<div class="paragraph">
<p>Keycloak uses the Apache HTTP Client for all outgoing connections to external services such as identity providers, OCSP responders, and backchannel logout endpoints.
As Keycloak already runs on Vert.x/Netty for inbound traffic, using a separate HTTP stack for outbound connections adds unnecessary complexity and dependency overhead.</p>
</div>
<div class="paragraph">
<p>Keycloak now provides an experimental Vert.x-based HTTP client that replaces the Apache HTTP Client with Vert.x/Netty for all outgoing connections.
To enable it, start Keycloak with <code>--features=http-client:v2</code>.</p>
</div>
<div class="paragraph">
<p>When enabled, all outgoing HTTP traffic uses the Vert.x HTTP client.
Existing configuration options work the same way.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/server/outgoinghttp">Configuring outgoing HTTP requests</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_helm_chart_operator_install_experimental">Helm Chart Operator install (experimental)</h4>
<div class="paragraph">
<p>Keycloak now releases an experimental Helm chart to install the Operator.</p>
</div>
<div class="paragraph">
<p>For installation instructions, see the <a href="https://www.keycloak.org/guides#operator">Operator  Guide</a>.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_organizations">Organizations</h3>
<div class="sect3">
<h4 id="_shared_identity_providers_across_organizations">Shared identity providers across organizations</h4>
<div class="paragraph">
<p>Identity providers can now be linked to multiple organizations, enabling scenarios such as a single corporate identity provider serving users across different business units or subsidiaries, each represented as a separate organization. Each identity provider link carries its own auto-membership and membership type configuration, allowing fine-grained control over how users are onboarded per organization.</p>
</div>
<div class="paragraph">
<p>Domain routing has been moved from the identity provider to the domain entity. Each domain can independently specify which identity provider handles authentication and whether users are auto-redirected. The domain gate ensures cross-organization isolation&#8201;&#8212;&#8201;a user is only auto-added to an organization that claims their email domain, even when multiple organizations share the same identity provider.</p>
</div>
<div class="paragraph">
<p>New identity provider links created after upgrading default to the Unmanaged membership type. Existing links are migrated with the Managed type to preserve previous behavior.</p>
</div>
<div class="paragraph">
<p>For setup instructions and common configuration patterns, see <a href="https://www.keycloak.org/docs/26.8.0/server_admin/#common-organization-setup-recipes_server_administration_guide">Common setup recipes</a> in the Server Administration Guide. For migration details, see the <a href="https://www.keycloak.org/docs/26.8.0/upgrading/">Upgrading Guide</a>.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_themes">Themes</h3>
<div class="sect3">
<h4 id="_redesigned_identity_provider_buttons_on_the_login_page">Redesigned identity provider buttons on the login page</h4>
<div class="paragraph">
<p>The social identity provider section on the login page has been refreshed with updated icons, a new divider layout, and improved button labels.</p>
</div>
<div class="paragraph">
<p>If you have a custom login theme, see the <a href="https://www.keycloak.org/docs/26.8.0/upgrading/">Upgrading Guide</a> for details on what changed.</p>
</div>
</div>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50444">#50444</a> [CVE-2026-12388] IdP mapper admin role escalation <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50618">#50618</a> [CVE-2026-14781] OIDC broker applies id_token email_verified to userinfo email, marking unverified addresses as verified <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51865">#51865</a> [CVE-2026-19608] Name-only group claims let same-name groups satisfy path-specific group policies <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52168">#52168</a> CVE-2026-54515 CVE-2026-59889 com.fasterxml.jackson.core:jackson-databind	2.22.0 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52169">#52169</a> CVE-2026-59903 io.netty:netty-codec-http:4.1.136.Final <code>dist/quarkus</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47295">#47295</a> LDAP bind credentials sent to new server when connection URL is changed <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49022">#49022</a> SAML ECP endpoint returns inconsistent Content-Type on error responses <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49220">#49220</a> Client GET endpoints return raw client secrets to view-clients role holders <code>admin/rbac</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49239">#49239</a> Stop storing client private keys in the database and deprecate generate endpoints <code>admin/rbac</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49242">#49242</a> SMTP masked credential substitution does not verify destination fields haven't changed <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49610">#49610</a> Document trust boundaries for attribute-based conditions with self-registration enabled <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49784">#49784</a> UserInfo Endpoint: Add null-check for SignatureProvider when validating JWT bearer tokens <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49785">#49785</a> UserInfo Endpoint: Handle malformed Content-Type header gracefully <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50123">#50123</a> Client baseUrl URI-scheme validation missing during realm and partial import <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50124">#50124</a> OIDC: Inverted return value in `compareSessionIdWithSessionCookie()` backwards-compatibility path <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50131">#50131</a> Client Policies: `allowed-protocol-mappers` enforcement missing for Admin REST API   protocol mapper operations <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50135">#50135</a> OIDC: PAR request URIs stored in single-use cache without realm binding <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50368">#50368</a> OID4VCI: Account API delete endpoint for issued verifiable credentials missing ownership validation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50468">#50468</a> Parameterized Scopes: Pre-authentication username enumeration via username/delegation scope types </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50469">#50469</a> Parameterized Scopes: First-match prefix resolution allows permissive scope to shadow stricter scope </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50470">#50470</a> Parameterized Scopes: CustomRegexScopeType applies admin regex to unbounded attacker input without length cap </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50471">#50471</a> SCIM: Missing lower-bound validation on count parameter in list operations <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50473">#50473</a> SCIM: Groups endpoint members operations do not enforce isAdminUser check <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50475">#50475</a> SCIM: PATCH operations list has no size limit — missing maxOperations enforcement <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50489">#50489</a> Client API v2: Temporary client creation via addClient() shim bypasses realm-level authorization <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50493">#50493</a> Client API v2: Operator disables TLS hostname verification for admin connection <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50517">#50517</a> OID4VCI: key_attestations_required not enforced when key_attestation header absent from proof JWT <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50518">#50518</a> OID4VCI: Key attestation x5c chain validated against system cacerts with no EKU or revocation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50520">#50520</a> OID4VCI: Unbounded expire parameter on /create-credential-offer allows indefinite pre-auth codes <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50521">#50521</a> OID4VCI: getAttestationRequirements() hardcodes proof-type key to jwt ignoring other types <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50523">#50523</a> OID4VCI: LD-VC signer fetches remote @context URLs over HTTP with no allowlist or cache <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50524">#50524</a> OID4VCI: User-editable did attribute used as credential subject with realm-local uniqueness only <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50533">#50533</a> Identity Broker v2: Wrong-IdP token returned after account-linking due to un-namespaced session note <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50602">#50602</a> Handling HTTP/2 connection coalescing issues originating from wildcard certificates <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50749">#50749</a> OID4VC JWT proof JWK claim type confusion crashes proof validation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50934">#50934</a> Credential request decryption accepts RSA1_5 for RSA-OAEP-256 encryption keys <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50965">#50965</a> URI client-policy executors omit OIDC front-channel logout URI <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50985">#50985</a> SCIM Users filter leaks hidden group membership under FGAP <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50986">#50986</a> SCIM Groups filter leaks hidden user membership under FGAP <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50987">#50987</a> SCIM reads and filters bypass user-profile view permissions for mapped attributes <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50988">#50988</a> Workflow group membership events confuse slash-named groups with nested paths <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50989">#50989</a> Workflow role grant events match client and realm roles by bare name <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50991">#50991</a> SCIM user writes bypass user-profile edit permissions for custom attributes <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50999">#50999</a> Same-second refresh-token rotation allows stale token replay <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51109">#51109</a> SD-JWT verification accepts signatures whose algorithm differs from the JWS header <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51127">#51127</a> Persistent User Sessions: cache-miss unconditionally re-hydrates cache from DB, resurrecting deleted sessions <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51139">#51139</a> Server info exposes database operational details to view-realm administrators <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51158">#51158</a> User partial filters ignore ancestor group membership denies <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51211">#51211</a> SAML: Add signature verification for inbound LogoutResponse messages <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51212">#51212</a> JOSE: Base64Url decoder throws unchecked exception on padding-only input <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51241">#51241</a> Client update admin events retain private-key attributes <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51242">#51242</a> Registration access token regeneration stores live bearer tokens in admin events <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51243">#51243</a> RP-initiated logout can suppress upstream broker logout with forged initiating_idp <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51276">#51276</a> Unrestricted Class.forName() on query parameter in ComponentResource.getSubcomponentConfig <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51311">#51311</a> Unauthenticated NullPointerException (HTTP 500) on OIDC Dynamic Client Registration PUT via the "scope" field (CWE-476) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51328">#51328</a> Client type read-only client properties can be bypassed during registration <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51535">#51535</a> Admin API v2 client update does not clean up stale rotated secret attributes <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51699">#51699</a> Missing security headers on root-path redirect when http-relative-path is configured <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52013">#52013</a> [OID4VCI] unauthenticated RSA1_5 padding oracle in OID4VCI credential requests <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52058">#52058</a> Add warning about dynamic urls to reflect the danger of hostname pollution <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52105">#52105</a> OID4VC issued credential deletion not scoped to path user or realm <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52106">#52106</a> SAML metadata key cache is not invalidated on client updates <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52398">#52398</a> Concurrent completion of one WebAuthn registration ceremony persists multiple passwordless credentials <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52400">#52400</a> LDAP password-policy response control parser defects — warning/error tag collision (forced-password-change forgery and suppression) plus uncaught NumberFormatException login failure <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52598">#52598</a> SCIM membership PATCH events omit the changed relationship from audit trail <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52599">#52599</a> SCIM legacy query roles infer cross-resource memberships when FGAP is disabled <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52640">#52640</a> SCIM Group DELETE bypasses administrative-resource protection through cascade </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52642">#52642</a> SCIM user deletion skips security-state cleanup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52644">#52644</a> Absence-based completion predicate cannot distinguish consumed from never-persisted events </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52645">#52645</a> Bulk HQL executeUpdate bypasses AsyncCommitIntegrator security classification </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52646">#52646</a> Concurrent failures at brute-force reset boundary can erase newly recorded attempts </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52650">#52650</a> LoginFailureEntity async commit classification can discard failure counters after failover <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52651">#52651</a> Multi-Cluster v2 RPO "No data loss" conflicts with default async commit of ephemeral data <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52664">#52664</a> Password denylist can be bypassed under Turkish locale <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52665">#52665</a> Same-name client role authorizes victim-targeted credential offers via role namespace confusion <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52666">#52666</a> Reusing a rotated OID4VCI refresh token repeatedly reissues credential authority <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52667">#52667</a> User-editable mapped attribute can extend an SD-JWT credential beyond the issuer-configured lifetime <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52668">#52668</a> Credential issuance ignores the administrator-approved attribute snapshot <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52669">#52669</a> Unauthenticated credential requests trigger private-key JWE decryption before bearer authentication <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52670">#52670</a> Refreshing a stolen targeted offer lets another user bypass offer-required issuance <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52671">#52671</a> OID4VCI SD-JWT issuance makes array claims all-or-nothing disclosures <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52681">#52681</a> kcadm preserves world-readable permissions on existing config files <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52684">#52684</a> SCIM search writes raw filter values to debug logs <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52691">#52691</a> Token exchange provider routing allows delegation tokens to bypass actor validation via standard exchange <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52696">#52696</a> Recovered sites can enforce stale security configuration for up to one hour <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52732">#52732</a> [OID4VCI] Make sure that OID4VCI access token usable just for credential endpoint <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52919">#52919</a> OID4VCI: Preventing memory leak and adding decompression limit <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53166">#53166</a> Realm import resets organization-IdP link policy to permissive defaults <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53307">#53307</a> Identity-provider reads disclose organization links outside the caller's scope <code>identity-brokering</code></li>
</ul>

<h3>Deprecated features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44062">#44062</a> Should Kerberos Credential delegation be deprecated? </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51921">#51921</a> Deprecate legacy OIDC client switches from 'OpenID Connect Compatibility Modes' <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52121">#52121</a> Deprecate volatile sessions and allow opting out of session caching </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52923">#52923</a> Deprecate 'Full scope allowed' client switch <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53219">#53219</a> Deprecate other client registration providers than OIDC </li>
</ul>

<h3>Removed features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/51897">#51897</a> Deprecate route from AUTH_SESSION_ID cookie for sticky sessions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52130">#52130</a> Deprecate clusterless feature </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52480">#52480</a> EOL Keycloak Realm Operator </li>
</ul>

<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/16738">#16738</a> Supported client secret rotation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48899">#48899</a> SSF: Add support for RiscAccountPurged event <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50644">#50644</a> [OID4VP] Support direct_post.jwt (encrypted) response mode <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50876">#50876</a> update admin client tests to use sort and filter </li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/16947">#16947</a> group.spec.ts does not contain example of how to add attributes while creating groups <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/22524">#22524</a> Improve WebAuthn error messages <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/22962">#22962</a> SAML Responses with Invalid Signatures <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/27437">#27437</a> Accept encrypted PEM TLS certificate key </li>
<li><a href="https://github.com/keycloak/keycloak/issues/32080">#32080</a> Infinispan: LoginFailures cache should not be unbounded </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40211">#40211</a> Add link to clients in UsedBy hint for auth-flows listing in admin ui  <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40246">#40246</a> Selecting value in combobox not default listed <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43741">#43741</a> Parametrized client_id in the organization invite link and invite token <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44605">#44605</a> Infinispan metrics should not contain a dynamic node label </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44963">#44963</a> PassKey "User verification requirement" error's are not translated <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46555">#46555</a> Concurrent Index creation on PostgreSQL and other databases for DB migrations <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47921">#47921</a> Account Console: Add per-application session termination on the Applications page <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47945">#47945</a> Good proxy instructions for a production ready Keycloak setup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48063">#48063</a> refresh_expires_in is 0 for offline tokens when Offline Session Max Limited is disabled, but server enforces Offline Session Idle <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48216">#48216</a> KeyCloak Admin Client - Support Jackson 3 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48349">#48349</a> Upgrade FreeMarker to the most recent version </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48448">#48448</a> DNS Rebinding attacks to create bling SSRF <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48847">#48847</a> Update Vale </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49039">#49039</a> Signed JWT - Federated: support managed Kubernetes (EKS, GKE, AKS) via dynamic OIDC issuer discovery <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49044">#49044</a> Better memory management with argon2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49056">#49056</a> Make the Roles field optional on the client Authorization Evaluate tab </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49297">#49297</a> Add `invite-user` workflow step <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49493">#49493</a> [SAST] Restrict direct access to `issuedFor` variable </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49549">#49549</a> Upgrade to Quarkus 3.40 LTS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49767">#49767</a> Refactor SSF to use keycloak-admin-client and react hook form </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49874">#49874</a> How to create a JFR recording with JDK standard tools <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49968">#49968</a> Switch internal HTTP client from Apache to Vert.x/Netty </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50159">#50159</a> Make UuidUnmodified more generic so that we can use it on multiple fields <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50221">#50221</a> Add default non-endpoint methods to the admin api v2 interfaces as needed for typing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50695">#50695</a> [OID4VCI] Implement missing HAIP conformance tests <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50803">#50803</a> Document the Password Policy SPI in the Server Developer Guide </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50911">#50911</a> Ensure consistent transaction rollback across all error response paths <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50948">#50948</a> Sorting Applications in Account Console </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50970">#50970</a> Missing index on WORKFLOW_STATE.SCHEDULED_STEP_TIMESTAMP causes full filter scan in getDueScheduledSteps <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50992">#50992</a> Redesign identity provider buttons on the login page <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51214">#51214</a> Improve runtime when building user representations via User Profile <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51263">#51263</a> Organization group-by-path endpoint returns a brief representation instead of a full representation <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51273">#51273</a> Upgrade to Quarkus 3.37.4 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51305">#51305</a> Token Exchange Delegation for Clients <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51310">#51310</a> Upgrade to Quarkus 3.38 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51359">#51359</a> Complete Identity Provider support in the Test Framework Realm DSL <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51400">#51400</a> SCIM user serialization creates ~200x more UserProfile instances than necessary </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51402">#51402</a> SCIM search/list executes unconditional COUNT(*) query on every request </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51403">#51403</a> SCIM filter string is parsed twice through ANTLR4 grammar per request </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51413">#51413</a> [CIMD] Resource Indicators with CIMD </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51428">#51428</a> Ensure consistent transaction rollback in SCIM error response paths <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51432">#51432</a> Upgrade to Quarkus 3.38.1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51450">#51450</a> Unify QR code and divider components in the login theme <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51451">#51451</a> [OID4VP] Improve cross-device login page layout <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51455">#51455</a> Unify OTP setup buttons to use shared `buttons` macro <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51481">#51481</a> Introduce dedicated delegation permission for token exchange delegation <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51489">#51489</a> Add actor to impersonation tokens and details to event logs <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51506">#51506</a> Skip unnecessary provider initialization for non-server commands <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51528">#51528</a> Authentication events should distinguish primary vs rotated client secret </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51537">#51537</a> Improve help text for admin permissions (FGAP) fields <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51676">#51676</a> Distinguish between Login Theme and Account Console for an already existing Mail in Keycloak </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51685">#51685</a> SCIM should also return a forbidden response status for schemas and resourceTypes if the query is present in the request </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51687">#51687</a> SCIM filtered search should leverage the Infinispan entity cache <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51701">#51701</a> Store provider.jar mtime in seconds in keycloak-persisted.properties for Quarkus re-augmentation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51797">#51797</a> Keycloak with jdbc-ping stack failed to create a cluster after the MariaDB restore procedure <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51808">#51808</a> Retarget quarkus-next to Quarkus 3.39 branch after 3.x branch was dropped </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51851">#51851</a> Avoid contention on IDX_USER_SESSION_EXPIRATION_* indexes on MS SQL/MySQL </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51854">#51854</a> Optimize index sizes for session storage in the database </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51855">#51855</a> Client configuration changes are not propagated between sites <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51900">#51900</a> Avoid updates to IDX_USER_SESSION_EXPIRATION_LAST_REFRESH on every token refresh </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51938">#51938</a> Upgrade to Quarkus 3.39.0.CR1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51968">#51968</a> Don't wrap exceptions when running tests remotely in the new test framework </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52012">#52012</a> Extend asynchronous commit optimization to SQL Server and Oracle </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52126">#52126</a> Deprecate in-memory login failures and make persistent login failures the default </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52127">#52127</a> Upgrade to Quarkus 3.39.1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52268">#52268</a> Organization authenticator drops the typed username when falling through to the default identity-provider-redirector (no login_hint) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52356">#52356</a> Upgrade to Quarkus 3.39.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52722">#52722</a> Upgrade to Infinispan 16.0.15 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52943">#52943</a> Upgrade to Quarkus 3.40.0.CR1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52988">#52988</a> Cache parsed theme resource declarations to avoid re-parsing them on every login page render <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52992">#52992</a> Cache the resolved max-length configuration for OIDC request parameters <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52994">#52994</a> Avoid building the WebAuthn trust verifier on every login <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53010">#53010</a> MCP Documentation for 26.8 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/53211">#53211</a> Add session bucket and coarse-grained timestamp to ROOT_AUTH_SESSION for reduced index contention <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53242">#53242</a> SAML broker: IdP-initiated logout fails with HTTP 500 and is rolled back when the IdP has no single logout service URL <code>identity-brokering</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/41394">#41394</a> Flow steps back when changing locale or refreshing page (Regression of #30520 / #30644) <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41433">#41433</a> After update from 26.0 to 26.1 extent account theme keycloak.v3 is not working for custom components <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44832">#44832</a> User creation problem with default groups defined, with identity provider and federated openldap <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47482">#47482</a> [quarkus-next] ConcurrentModificationException in parallel Quarkus build steps <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48043">#48043</a> [OID4VCI] c_nonce Replay <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48188">#48188</a> [OID4VCI] Issuance with Authorization Code Flow assumes same client_id for offer creation and redemption <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48858">#48858</a>  'view-clients' bypasses 'view-users' restriction via 'client-scoped' endpoints <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49077">#49077</a> NullPointerException in ResourceIndicatorsPostProcessor when access token audience is null <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49236">#49236</a> SSF: Client scopes ssf.read and ssf.manage not created when SSF enabled for existing realm <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49731">#49731</a> Creating a new realm from json using kcadm gives a PK violation on KEYCLOAK_ROLE despite it only being defined once in the JSON. <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49891">#49891</a> [OID4VCI] CNF is not included in sd-jwt when number_of_decoys is not explicitly configured <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49964">#49964</a> Malformed Content-Type header causes HTTP 500 on token endpoints instead of RFC 6749 §5.2 compliant 400 <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50110">#50110</a> Keycloak doesn't honor `--https-trust-store-type` when automatically creating the Trust Store <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50178">#50178</a> Scope-based permission accepts a scope not associated with the selected resource (Admin REST API) <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50190">#50190</a> Admin Console: saving attributes fails when the attribute key is "constructor", "toString", or another Object.prototype name <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50209">#50209</a> LifeSciences Login does not work anymore in Keycloak version 26.6.3 <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50228">#50228</a> SearchQuery.getFields() exceptions <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50362">#50362</a> [CIMD] Claude Desktop authentication rejected by Keycloak: jwt-bearer grant type incompatible with public client <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50535">#50535</a> Admin UI: Resource search does not work in Authorization Evaluate “Resources and Scopes - Key” selector <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50590">#50590</a> ConcurrentModificationException in OrganizationAdapter.setAttributes on concurrent PUT /organizations/{id} <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50596">#50596</a> User federation synchronizations will always evict all users of a realm from the users cache <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50629">#50629</a> REVOKE_GRANT_ERROR prevents logout except when account console is open in another tab <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50684">#50684</a> SAML broker artifact binding fails to validate signed nested Response inside ArtifactResponse: Cannot resolve element with ID <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50687">#50687</a> UI shows inherited role as non-inherited when the same role is also assigned manually <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50691">#50691</a> Email not lowercased in "Always Read Value From LDAP" delegate (incomplete fix from #43254) <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50694">#50694</a> Nightly Conformance tests are failing <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50700">#50700</a> Exporting a realm with users says it needs file parameter, which is provided <code>admin/cli</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50720">#50720</a> Trusted SSF event emission persists verbatim event payload in admin events <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50788">#50788</a> Putting --optimized before command gives confusing error message <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50791">#50791</a> NPE thrown on null secret in AbstractOauth2IdentityProdivder <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50796">#50796</a> ClientManager.isInternalClient checks only for "master" realm <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50800">#50800</a> SCIM: query-users role returns empty Resources array despite correct totalResults <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50807">#50807</a> Dynamic client registration: "scope" member in the request suppresses realm default client scopes on the created client <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50812">#50812</a> Synthetic SSF emit accepts mismatched user and tenant subjects when only the tenant is subscribed <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50813">#50813</a> Keycloak does not apply connect timeout when Oracle runs in XA mode <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50845">#50845</a> Duplicate of #46382, #46178, #46433 : reporting because none were actually fixed for this case. <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50854">#50854</a> NPE in executor configuration validation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50860">#50860</a> Empty or null description causes duplicate "Allowed field:" <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50877">#50877</a> [DOC] FGAPv2: Clarify that manage scope on users and manage-members on group include creating users <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50907">#50907</a> [kcw] `kcw dev` greps incorrect Keycloak version </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50944">#50944</a> Flaky Admin UI E2E test: `initial-access.spec.ts` <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50975">#50975</a> Admin UI E2E test failures - SSF Stream <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50994">#50994</a> Flaky admin UI tests <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51004">#51004</a> Legacy OIDC broker token exchange accepts ID tokens issued to a different audience <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51018">#51018</a> Typo in "Integrating with Model Context Protocol (MCP)" (mcp-authz-server.adoc) <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51064">#51064</a> Flaky test: org.keycloak.testsuite.forms.BrowserFlowTest#testUserWithOneAdditionalFactorOtpSuccess <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51073">#51073</a> Flaky test: org.keycloak.testsuite.forms.MultipleTabsLoginTest#multipleTabsParallelLoginTestWithAuthSessionExpiredAndRequiredAction <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51074">#51074</a> Flaky test: org.keycloak.testsuite.forms.MultipleTabsLoginTest#multipleTabsParallelLoginTestWithAuthSessionExpiredInTheMiddle <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51075">#51075</a> Flaky test: org.keycloak.testsuite.forms.MultipleTabsLoginTest#multipleTabsParallelLoginTestWithAuthSessionExpiredAndRefreshInTab1 <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51076">#51076</a> Flaky test: org.keycloak.testsuite.forms.MultipleTabsLoginTest#multipleTabsParallelLoginTest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51100">#51100</a> Recovery codes have numeric input field despite alphanumeric codes being generated <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51113">#51113</a> Usage of second class configuration may not be masked in show-config <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51123">#51123</a> Logout fails when IdP is disabled <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51128">#51128</a> PreparedStatement can have at most 65,535 parameters <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51137">#51137</a> Token exchange and JWT grants ignore use-lightweight-access-token policy <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51146">#51146</a> Test Authentication fails after correcting LDAP connection URL until configuration is saved <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51153">#51153</a> SCIM filter parentPath not saved/restored in visitValuePath, breaks nested valuePath <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51155">#51155</a> SCIM PATCH does not enforce attribute mutability <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51156">#51156</a> SCIM PATCH NPE when request body contains "schemas": null <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51169">#51169</a> Flaky test: org.keycloak.testsuite.forms.RecoveryAuthnCodesAuthenticatorTest#test09recoveryAuthnCodesWithThresholdConfigured <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51187">#51187</a> [OID4VCI] Handling of realm optional client scopes <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51191">#51191</a> OID4VPVerifierTestBase failure in CI <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51201">#51201</a> Labeler fails to set the version in the main branch <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51213">#51213</a> Admin API v2: SAML string-attribute mapper does not remove attributes on explicit null or omission <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51253">#51253</a> Do not pass the client for Delegation parameterized scope type <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51256">#51256</a> Flaky test: org.keycloak.testsuite.webauthn.registration.passwordless.PwdLessOtherSettingsTest#apiInvalidStateErrorMessage <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51262">#51262</a> Unable to select authorization scopes beyond the first 100 in Scope-Based Permissions <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51269">#51269</a> LDAP Enabled switch remains interactive for users with view-realm only <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51330">#51330</a> Account already existed page button has no gap and no hover on effect <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51347">#51347</a> [OID4VCI] Incorrect metadata for key_attestations_required <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51352">#51352</a> Better server error message and handling if email sender is disabled in configuration <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51361">#51361</a> InvalidPathException when running test cases in embedded mode on Windows <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51372">#51372</a> Admin Console: changing the search term while on a later page keeps the old page offset and shows no results <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51396">#51396</a> `truststore-paths` certificates are ignored by `FileTruststoreProviderFactory`: it silently falls back to the JDK `cacerts` because it is initialized before `TruststoreBuilder` <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51398">#51398</a> Pin resolved identity to prevent consent transfer on user recreation <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51401">#51401</a> SCIM filter predicates handle case-insensitive matching incorrectly <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51415">#51415</a> Workflow add-required-action does not allow all available required actions <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51423">#51423</a> [UX] account console nav on mobile not closing after selecting a page <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51437">#51437</a> Enabling parameterized-scopes breaks the built-in organization:<alias> scope <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51496">#51496</a> Deleting a user attribute deletes all custom message localizations of default language en <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51498">#51498</a> Admin console Realm Settings delete uses display name instead of realm name (regression from #48084) <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51512">#51512</a> Flaky test: org.keycloak.testsuite.webauthn.registration.AuthAttachmentRegisterTest#authenticatorAttachmentPlatform <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51525">#51525</a> SCIM filtered PATCH remove deletes all values for multivalued extension attributes <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51527">#51527</a> Admin v2 API PATCH bypasses client secret rotation policy <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51531">#51531</a> Composite realm role mappings endpoint does not scale with the number of realm roles — the #47157 fix was applied only to the client variant <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51536">#51536</a> TypeError crash in Evaluation tab when selecting "Group" resource type <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51550">#51550</a> @InjectSysLogServer from test-framework does not work with defaults anymore <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51552">#51552</a> Refresh Token Introspection <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51559">#51559</a> SPNEGO mutual authentication response token is not returned after successful login <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51571">#51571</a> SSF: Missing event details during user logout trigger NPE <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51590">#51590</a> SCIM: organization groups exposed via the groups attribute on Users <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51600">#51600</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#loginWithExistingUserWithBruteForceEnabled <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51614">#51614</a> SCIM Users groups filter does not exclude organization groups <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51620">#51620</a> Migrate remaining login pages have no override in the keycloak.v2 theme <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51674">#51674</a> Keycloak's password length policy isn't triggered when changing password in FIPS mode <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51682">#51682</a> Exceptions in Kubernetes federated-client-authentication signature verification are silently swallowed with no default-level log trace <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51690">#51690</a> [OID4VCI] Labels for OID4VCI events missing in the admin console <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51692">#51692</a> [OID4VCI] Some error events not reported <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51757">#51757</a> Base implementation of AbstractModelSchema.getAttributeMappers is keyed by model attribute name <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51769">#51769</a> Dutch translation for linkExpirationFormatter produces duplicated value ("12 12 uur") <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51796">#51796</a> Scim complex type attributes are forced to be case-insenitive <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51853">#51853</a> Keycloak Admin Client fails on JS CI <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51913">#51913</a> [quarkus-next] Helm chart CI jobs fail due to missing Quarkus snapshot cache restore <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51934">#51934</a> EXECUTE_ACTION_TOKEN : event impossible to save <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51943">#51943</a> AdditionalHelmTemplateBuildItem class is sometimes missing thought to random order of Helm dependencies <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52041">#52041</a> [OID4VCI] mdoc not properly configurable in admin console client scope tab <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52087">#52087</a> Regression: resource_access claim becomes empty {} when populated via User Attribute mapper with JSON value (since 26.7.1) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52103">#52103</a> Log injection via unsanitized client_id in OIDC logout endpoint <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52147">#52147</a> SCIM resource ID phishing <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52157">#52157</a> Organization invitation fails with invalid_redirect_uri when the organization has no Redirect URL configured <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52166">#52166</a> Client-side password policy validation does not treat underscore _ as a special character <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52167">#52167</a> Securing Client Cluster Node Registration via Client Policy Executor <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52181">#52181</a> Organization invitation is lost when the invitee signs up with a realm-level identity provider <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52186">#52186</a> Fix missing arguments in HardcodedLDAPRoleStorageMapper warning log <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52188">#52188</a> Fine-Grained Admin Permissions v2: Cannot view a user who belongs to a group without "view" permission on that group <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52190">#52190</a> [OID4VCI] Cannot unset values when configuring OID4VCI credential scope <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52197">#52197</a> Admin API v2 returns plaintext client secret to view-clients role holders <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52206">#52206</a> User Profile settings allow mapping multiple attributes to the same SCIM attribute <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52207">#52207</a> User creation via SCIM API does not enforce User Profile "required" validation for core user schema attributes <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52208">#52208</a> SCIM User Partial Update Allows Removing Required User Profile Attributes <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52219">#52219</a> Duplicate English text in generateKeysDescription message key <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52223">#52223</a> SCIM API allows updating username even when the Edit username setting is disabled <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52224">#52224</a> SCIM API allows removing username despite it being required <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52229">#52229</a> SCIM API does not enforce User Profile validators <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52230">#52230</a> Missing detailed audit information in group / relam role operatons <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52285">#52285</a> Unsafe workflow pattern in labeler <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52287">#52287</a> Workflows: notify-user email template hardcodes English text, so notifications cannot be fully translated <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52338">#52338</a> DatabaseIndexCheckerTest.testDetectsAndRecreatesInvalidIndexOnPostgresql fails on Aurora <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52378">#52378</a> Admin REST OpenAPI schema types groups-in-role responses as UserRepresentation <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52396">#52396</a> Organization missing from the login form model on the invitation confirm-membership page <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52421">#52421</a> [OID4VCI] Server-side validations for "Supported proof types" and "Cryptographic binding methods" <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52441">#52441</a> DPoPBindEnforcerExecutor requires DPoP on client create/update, defeating its own refresh-token-only binding option <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52475">#52475</a> Admin console crashes with a raw TypeError when a group request returns 404 <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52491">#52491</a> Integer overflow in OIDC re-auth max_age comparison (OIDCLoginProtocol) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52497">#52497</a> Flaky operator test: KeycloakDeploymentTest.testDeploymentDurability fails with "already exists" <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52502">#52502</a> Flaky test: org.keycloak.testsuite.forms.BruteForceTest#testExceedMaxTemporaryLockouts <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52506">#52506</a> Operator CI jobs missing Maven cache restore — dependency download failures <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52568">#52568</a> ResourceIndicatorsPostProcessor error does not log appropriate error event <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52574">#52574</a> Regression in 26.7.0: DefaultClientSessionContext.getScopeString() no longer attaches "openid" scope on token refresh when the client omits it from the request <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52580">#52580</a> ClosingStream does not close underlying stream when terminal operation throws an exception <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52583">#52583</a> HHH90010101 warning logged during SCIM concurrent requests due to orphaned Hibernate before-completion callbacks <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52586">#52586</a> HHH100503 INFO message logged during concurrent SCIM requests after constraint violation <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52587">#52587</a> Organization group: removeMember should fail when user is not a member <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52610">#52610</a> Stateless JPA providers: race condition between INSERT ON CONFLICT DO NOTHING and concurrent DELETE <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52611">#52611</a> Cluster event poller: uncaught ClassCastException on malformed event data <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52612">#52612</a> JpaRevokedTokenProvider uses deprecated Time.currentTime() (int) instead of Time.currentTimeSeconds() (long) <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52647">#52647</a> First cluster-readiness probe returns UP before asynchronous CP check completes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52654">#52654</a> Unable to re login after deleting the Identity Provider configurations <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52659">#52659</a> BruteForceTest.testCacheExpiryForTemporaryLockout test is failing after switch to persistent login failures <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52673">#52673</a> SCIM Group PUT overwrites externalId despite schema declaring it immutable <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52675">#52675</a> SCIM Groups endpoints expose and modify service-account membership <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52676">#52676</a> CVE-2026-4633 User enumeration via identity-first login when Organizations feature is enabled <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52706">#52706</a> NO_PROXY entries with leading dots or spaces after commas silently fail <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52710">#52710</a> Test framework silently ignores database reuse when testcontainers reuse is not enabled <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52714">#52714</a> Flaky operator tests: testDeploymentDurability and testDeploymentUpgrade fail with 409 due to leftover StatefulSet <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52720">#52720</a> JWT Authorization Grant cannot be configured with Organization-linked IdPs <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52761">#52761</a> Consent screen returns HTTP 500 for a user in more than one organization (regression in 26.7.0) <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52767">#52767</a> Admin Console: Client scopes Evaluate tab does not refresh generated tokens when the user changes <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52785">#52785</a> Device flow does not throw error if scope parameter contains a scope not permitted for client <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52798">#52798</a> NullPointerException when POSTing null payload to /admin/realms/{realm}/groups <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52804">#52804</a> Flaky test: org.keycloak.tests.webauthn.registration.passwordless.PwdLessOtherSettingsTest#apiNotAllowedErrorMessage <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52831">#52831</a> Disabled organization set on session context during broker login callback <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52913">#52913</a> [quick-theme] Login Page Preview stylesheet URL omits the http-relative-path prefix <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52915">#52915</a> #46367 regression in user provider sync behavior <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52938">#52938</a> Admin UI: IdP organization login switches always persisted as false <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53002">#53002</a> Client roles are not displayed in "Effective role scope mappings" in Client Scope Evaluate <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53013">#53013</a> FGAP v2: creating a user into a group via manage-members + manage-membership also requires the undocumented "view" scope on that group <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53034">#53034</a> GrantTypeCondition misses some event types <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53100">#53100</a> Organizations: malformed domain in login username (e.g. user@example;com) causes unhandled ModelValidationException ('Invalid domain format') <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53106">#53106</a> WARN  [io.quarkus.deployment.index.IndexWrapper] (build-44) Failed to index void: Class does not exist in ClassLoader QuarkusClassLoader:Deployment Class Loader: PROD for keycloak@66ce957f <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53107">#53107</a> SSF discovery document (.well-known/ssf-configuration) omits /realms/{realm} path when realm frontendUrl is set <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53117">#53117</a> signingCertificate handling in v2 <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53138">#53138</a> MayAct executor rejects valid delegation when the scope parameter is not the exact stored username <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53140">#53140</a> Skips the ClientID binding checks when the claim is not a string <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53154">#53154</a> prompt=none returns login_required for organization members without local credentials when the broker has "Redirect when email domain matches" <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53163">#53163</a> Upgrade migration can attach a stale IdP route to another organization's domain <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53176">#53176</a> Missing manage-organizations permission check for org group mappers <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53188">#53188</a> Single-valued organization mapper emits an attacker-selected non-member organization <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53220">#53220</a> Admin Console user picker (UserSelect) sends username= contains search, producing leading-wildcard LDAP filters that time out on large directories <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53252">#53252</a> Admin UI IdP mapper tests are flaky: clickSaveMapper clicks Cancel before the save request is sent <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53253">#53253</a> IdentityProviderModel removed getOrganizationId() method <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53290">#53290</a> Organization group representations leak client/realm role metadata to unauthorized admins <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53335">#53335</a> SCIM user PUT/PATCH bypass the user cache: active=false via SCIM does not disable the user for logins <code>scim</code></li>
</ul>

</div>

### 26.7.5 - 2026-09-30
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.5

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50996">#50996</a> [CVE-2026-16103] Incomplete fix for CVE-2026-9798 (Keycloak CIBA brute-force lockout bypass at token redemption) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51278">#51278</a> [CVE-2026-18206] Client policy source-host wildcard domains match non-subdomain suffixes <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51280">#51280</a> [CVE-2026-18203] Group policy child-extension matches sibling group path prefixes <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51281">#51281</a> [CVE-2026-18207] Source-group condition matches duplicate group names and can skip negative-logic enforcement <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51284">#51284</a> [CVE-2026-18208] Inactive out-of-audience introspection responses can include a signed JWT claim <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51285">#51285</a> [CVE-2026-18211] Secure-client-uris localhost exception accepts localhost-prefixed attacker domains <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51781">#51781</a> [CVE-2026-18217] SAML Redirect Binding Parameter Pollution <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52531">#52531</a> CVE-2025-66021 com.googlecode.owasp-java-html-sanitizer:owasp-java-html-sanitizer <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52692">#52692</a> [CVE-2026-89298] Confidential client secret disclosed to view-clients role via Client Registration GET <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52783">#52783</a> [CVE-2026-88770] Device Authorization Grant issues tokens to brute-force-locked accounts (sibling of CVE-2026-9798) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52888">#52888</a> CVE-2026-84939 org.freemarker:freemarker </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52972">#52972</a> CVE-2026-8798 org.bouncycastle:bc-fips <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52974">#52974</a> CVE-2026-13505 org.bouncycastle:bc-fips <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53074">#53074</a> [CVE-2026-93999] Keycloak 26.7.2: token-exchange refresh continues issuing tokens for a disabled audience client <code>token-exchange</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/51340">#51340</a> DCR: Registration access token allows protocol switch from OIDC to SAML <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53024">#53024</a> check-licenses.sh: shell injection via source of dependency pom.properties </li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/52357">#52357</a> Upgrade to Quarkus 3.33.4 <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50739">#50739</a> keycloak 26.7.0 sha1 file is missing <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50903">#50903</a> Missing input length validation on username field causes outsized log generation in  /login-actions/authenticate <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51065">#51065</a> Flaky test: org.keycloak.testsuite.oauth.ClientAuthPostMethodTest#testPostAuthenticationNotAllowedWhenBasicRequested <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51067">#51067</a> Flaky test: org.keycloak.testsuite.oauth.ClientAuthPostMethodTest#testBasicAuthenticationNotAllowedWhenPostRequested <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51304">#51304</a> Upgrade to 26.7.0 crashes under several tested scenarios. LazyInitializationException on non-deterministic getRealmsStream() order after DB dump/restore. <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51761">#51761</a> PAR request URI lifespan is used as a hard cap on interactive login duration <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51778">#51778</a> [quarkus-next] BouncyCastle 1.85 breaks SAML client creation when client ID exceeds 64 characters <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52033">#52033</a> Improve retrieval of large read-only resources via admin API <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52088">#52088</a> New Infinispan node joining the cluster becomes a command target/coordinator before its cache components are ready - ISPN000136 failures during Keycloak rolling restarts <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52153">#52153</a> DEBUG logging breaks persistent client session locking <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52193">#52193</a> Identity Provider Mappers - organization group targets do not resolve <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52257">#52257</a> Event listeners receive the wrong event type when an EventBuilder is reused (e.g. FEDERATED_IDENTITY_LINK is logged and emailed as LOGIN) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52309">#52309</a> Admin Permissions filtering is applied to organization lookups during end-user authentication <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52327">#52327</a> surefire-junit-platform not cached, causing intermittent test failures in CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52329">#52329</a> Flaky test: FlowTest.testRemoveExecutionSubflow fails with stale DELETE admin event <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52331">#52331</a> Flaky SCIM FilterTest.testFilterGroupsByMetaTimestamps due to same-millisecond timing <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52415">#52415</a> Flaky test: WebAuthnTransportLocaleTest.localizationTransportInternal fails with "Cannot logout user" <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52423">#52423</a> Flaky test: MySQLDistTest fails with "process hasn't exited" on slow CI runners <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52428">#52428</a> Flaky test: AttackDetectionResourceTest due to DefaultBlockingBruteForceProtector concurrent login blocking <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52433">#52433</a> Flaky test: registration-policies.spec.ts kebab menu "Delete" item not found after toggle click <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52435">#52435</a> Flaky test: timeout.spec.ts fails with "fetch failed" due to server not ready and hardcoded port <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52460">#52460</a> Remove azure-cli version pin after runner image update removes apt source <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52487">#52487</a> Managing Identity Providers in the admin UI now requires client roles in the realm <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52490">#52490</a> Flaky Admin UI E2E test: "Should show items on next page" in scope.spec.ts <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52493">#52493</a> AuroraDB IT - Create EC2 runner instance fails: RHEL 9.4 AMI deregistered <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52712">#52712</a> WebAuthnPolicyComplianceTest.replayedCredentialRegistration is flaky due to missing sync point <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52716">#52716</a> Flaky CI: junit-jupiter-engine not in Maven cache causes transient test failures <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52868">#52868</a> Flaky test: RecoveryAuthnCodesAuthenticatorTest#test07SetupRecoveryAuthnCodes on Chrome <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53054">#53054</a> ServerConfigClassOrderer comparator violates Comparable contract causing flaky CI failures <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/53069">#53069</a> Format string mismatches in logging statements cause silent argument loss and potential MissingFormatArgumentException <code>core</code></li>
</ul>

</div>

### 26.7.4 - 2026-09-16
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.4

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/52834">#52834</a> [CVE-2026-90997] Default MySQL/MariaDB row counts make stateless replay gates accept reused artifacts </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52835">#52835</a> [CVE-2026-79651] Keycloak Unauthenticated Denial of Service via Unbounded Locale Caching </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52836">#52836</a> [CVE-2026-74909] Incomplete fix: percent-encoded semicolon bypasses matrix parameter stripping in PathMatcher </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52837">#52837</a> [CVE-2026-19607] Username Takeover Leading to Account Lockout </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52838">#52838</a> [CVE-2026-17526] Privilege escalation: the "impersonation" role can impersonate a realm administrator </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52839">#52839</a> [CVE-2026-18212] SAML Redirect DEFLATE helpers leak native zlib state </li>
</ul>





<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/52354">#52354</a> Upgrade to Quarkus 3.33.3.2 <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/49635">#49635</a> Performance issue with 26.6.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51102">#51102</a> Flaky test: org.keycloak.testsuite.oauth.AccessTokenTest#accessTokenRequest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52015">#52015</a> New links errors for https://quarkus.io/guides <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52172">#52172</a> Cached `RealmAdapter.isUserManagedAccessAllowed()` returns `isEnabled()` <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52173">#52173</a> `realm_client` is computed into a client's attributes and then persisted on save <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52233">#52233</a> Oracle 19 full client OCI driver crashes on startup since 26.6.0 — SQLFeatureNotSupportedException on setNetworkTimeout <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52241">#52241</a> Clicking on a sub group in the admin console throws an exception <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52283">#52283</a> Flaky test SessionRestServiceTest.testGetDevicesSessions <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52430">#52430</a> Flaky test: userprofile.spec.ts fails with timeout on "no-users-found-empty-action" in serial suite <code>testsuite</code></li>
</ul>

</div>

### 26.7.3 - 2026-08-31
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.3

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50785">#50785</a> CVE-2026-35563:  LDAP client implementation in version 2.1.7 does not verify if the server certificate matches the intended LDAP hostname <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50997">#50997</a> [CVE-2026-16093] Required signed-JWT assertion policy can be bypassed with unsigned assertion headers <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50998">#50998</a> [CVE-2026-16072] Organization managers can create managed members through stored registration links without manage-users <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51001">#51001</a> [CVE-2026-16108] Realm default-group reads disclose hidden groups under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51002">#51002</a> [CVE-2026-16105] Missing per-role authorization on RoleContainerResource composite endpoints <code>admin/rbac</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51003">#51003</a> [CVE-2026-16089] Authorization codes can be retargeted to another client session <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51005">#51005</a> [CVE-2026-16104] Authenticator config surfaces expose raw reCAPTCHA secrets <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51112">#51112</a> [CVE-2026-16106] Incorrect authorization in admin role-composite deletion allows delegated admin to remove privileged child roles <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51142">#51142</a> [CVE-2026-17059] Information disclosure: GET /roles/{role}/users returns user PII without the per-user view filter <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51279">#51279</a> [CVE-2026-18218] Client not-before revocation is ignored when realm not-before is older but nonzero <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51282">#51282</a> [CVE-2026-18215] Microsoft external access-token exchange bypasses configured tenant <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51283">#51283</a> [CVE-2026-18201] Generic identity-provider creation can bind brokers to organizations without manage-organizations <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51286">#51286</a> [CVE-2026-18209] Incomplete fix for redirect_uri OIDC response-parameter injection: forbidden-parameter check (commit 18832bca) inspects only the query string, not the URL fragment <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51287">#51287</a> [CVE-2026-18214] Google external access-token exchange bypasses hosted-domain restriction <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51378">#51378</a> [CVE-2026-18571] FGAP V2: Group assignment bypass during user creation (POST /users) allows adding unpermitted groups <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51379">#51379</a> [CVE-2026-18572] UMA claim token can override the authorization time-policy clock <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51380">#51380</a> [CVE-2026-18573] Client access-type condition evaluates updates against the old client type <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51382">#51382</a> [CVE-2026-18570] Full-scope-disabled client policy validation can be bypassed by omitting fullScopeAllowed <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51745">#51745</a> [CVE-2026-19729] Incomplete fix for CVE-2026-9083 — relative path traversal still enables filesystem probing in 26.6.4 <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52028">#52028</a> [CVE-2026-79652] Keycloak jwt-bearer authorization grant does not enforce consentRequired <code>oidc</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50581">#50581</a> Admin API: User/group role-mapping endpoints disclose hidden client role metadata under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50583">#50583</a> Admin API: Composite role endpoints do not filter child roles by FGAP v2 view permission <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50990">#50990</a> Admin UI extension effective-role endpoints disclose hidden composite roles <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51143">#51143</a> Aggregate policy partial evaluation diverges from runtime semantics under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51144">#51144</a> Partial evaluation misses ancestor group policies with extendChildren <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51202">#51202</a> Client-protocol condition can be bypassed on admin client creation by omitting protocol <code>oidc</code></li>
</ul>





<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50825">#50825</a> Creating an organization without a domain leads to an error <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50963">#50963</a> V1 token-exchange strips the DPoP sender-constraint from a bound access token <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51510">#51510</a> SQLGrammarException: The incoming request has too many parameters <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51523">#51523</a> Sustained high CPU on all nodes after upgrade <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51554">#51554</a> Admin API per-request cost grows super-linearly with realm count since 26.7.1 <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51589">#51589</a> NPE in RoleUtils.expandCompositeRoles when a cached client scope references a deleted role <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51602">#51602</a> Invalid redirect on https://access.redhat.com/products/red-hat-single-sign-on/ <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51707">#51707</a> Lightweight access token role resolution resolves all roles across all realms on every admin API request <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51712">#51712</a> Logout URL does not allow OIDC response parameters in its redirect_url <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51780">#51780</a> SSSD CI job fails: FreeIPA container crashes on ubuntu-24.04 runner image 20260810.271 <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51785">#51785</a> Multiple CVEs inherited from Apache DS used for testing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51790">#51790</a> Java Distribution IT/UT (windows-latest, temurin, 21) times out regularly <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51792">#51792</a> AsyncCommitIntegrator Aurora detection logs "ERROR: function aurora_version() does not exist" in the PostgreSQL server log on every startup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51807">#51807</a> Client scope boundary bypassed when resolving admin roles via KeycloakIdentity <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51902">#51902</a> Index modifiers are not logged if an index is not created due to a threshold <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51920">#51920</a> Error: 1020-HY000: Record has changed since last read in table OFFLINE_CLIENT_SESSION </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51983">#51983</a> [26.7.2] Regression in UI in JS keycloak-admin-client </li>
<li><a href="https://github.com/keycloak/keycloak/issues/52017">#52017</a> SAML ECP faultstring discloses client existence, incomplete fix of CVE-2026-9794 <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/52038">#52038</a> Client session note removals are not persisted with persistent user sessions <code>core</code></li>
</ul>

</div>

### 26.7.2 - 2026-08-19
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.2

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/49570">#49570</a> CVE-2026-45292 OpenTelemetry Java SDK has Unbounded Memory Allocation in W3C Baggage Propagation <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50616">#50616</a> [CVE-2026-14613] Keycloak 26.6.3 Fine-Grained Admin Permissions Bypass via Role Groups Endpoint <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50955">#50955</a> [CVE-2026-59888 and CVE-2026-59889] Upgrade jackson-databind to 2.21.5 to fix  </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50966">#50966</a> [CVE-2026-15945] Group hierarchy search discloses hidden parent groups under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51145">#51145</a> [CVE-2026-17048] Keycloak Admin REST API Leaks Vault-Resolved Rotated Client Secrets <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51832">#51832</a> CVE-2026-15571 Predictable account-linking hash enables account takeover via malicious oidc client </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51833">#51833</a> CVE-2026-18963 Unauthenticated account takeover via reset-credentials flow bypass </li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50844">#50844</a> show-config prints the vault keystore password in cleartext <code>dist/quarkus</code></li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/51344">#51344</a> Upgrade to Quarkus 3.33.3.1 </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50751">#50751</a> Password denylist: false fpp warning on startup with large pre-computed .bloom file <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50849">#50849</a> Correct SCIM name.formated <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50855">#50855</a> Rotated client secret remains valid when the feature is disabled <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51054">#51054</a> Invalid redirect URI on logout from pages with sub-tab hash fragments <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51061">#51061</a> Parameterized UserPropertyMapper exposes target user attributes without permission check <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51087">#51087</a> Passkey icons use wrong color variant when realm disables dark mode <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51088">#51088</a> Verify email not working in incognito browser tab after Keycloak restart <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51131">#51131</a> Warning "Proactive closing of the session was missed - refinements are needed to TransactionSessionHandler related logic" appears <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51154">#51154</a> Upgrade to 26.7.0 fails with preview features as the stateless cluster provider captures a null NodeInfo before postInit <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51164">#51164</a> WebAuthn tests are being skipped in Github workflows <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51182">#51182</a> Large HTTP/2 request headers are rejected with a bare 500 and no log; same request works over HTTP/1.1 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51323">#51323</a> Custom realm-level role named admin cannot be updated in non-master realms after Keycloak 26.7.0 <code>admin/rbac</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51331">#51331</a> Adding org member fails with 500 with stateless:v1 feature enabled <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51407">#51407</a> The dist for Java API docs is empty <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51449">#51449</a> Incorrect query parameter name for "max" </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51476">#51476</a> Invalid link for https://www.ietf.org/rfc/rfc4559.txt <code>docs</code></li>
</ul>

</div>

### 26.7.1 - 2026-08-05
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.1

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/49429">#49429</a> [CVE-2026-9793] JWE request object bypasses requestObjectSignatureAlg enforcement <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50445">#50445</a> [CVE-2026-4629] Privilege escalation via hardcoded role mapper injection in manage-clients <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50569">#50569</a> [CVE-2026-14209] Keycloak Admin UI Extension `brute-force-user` User Disclosure via `search=id:` under FGAP v2 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50615">#50615</a> [CVE-2026-14614] Keycloak 26.6.3 Fine-Grained Admin Permissions Bypass in Client Scope Assignment <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50617">#50617</a> [CVE-2026-14615] FGAP v2 parent group children endpoint bypasses per-child view permission filter <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/51467">#51467</a> CVE-2026-15573 Authorization bypass via unnormalized uri matching in pathmatcher </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51468">#51468</a> CVE-2026-15572 DCR protocol mapper type-swap policy bypass allows privilege escalation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51469">#51469</a> CVE-2026-16100 Unbounded metric cardinality in user event metrics via request-controlled error text </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51470">#51470</a> CVE-2026-16442 SAML idp-initiated broker login bypasses link-only restriction </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51471">#51471</a> CVE-2026-16443 SAML broker metadata import disables response signature validation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51472">#51472</a> CVE-2026-16071 LDAP entry-dn user search bypasses configured users dn boundary </li>
<li><a href="https://github.com/keycloak/keycloak/issues/51473">#51473</a> CVE-2026-16102 Default DCR policy allows role forgery via user property mappers </li>
</ul>






<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50719">#50719</a> WebAuthn authenticator attachment policy is bypassed when the client omits the attachment field <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50750">#50750</a> Clustering test broken in 26.7 release branch <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50836">#50836</a> Kustomize cluster-wide faulty Role&RoleBinding <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50850">#50850</a> New Password is commited when multiple Password Reset is detected <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50882">#50882</a> 500 when client requests `organization` scope with it already set to `Default` <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50928">#50928</a> IllegalFormatConversionException in LiquibaseDBLockProviderFactory and wrong time conversion <code>core</code></li>
</ul>

</div>

### 26.7.0 - 2026-07-09
Source: https://github.com/keycloak/keycloak/releases/tag/26.7.0

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release features new capabilities for users and administrators of Keycloak. The highlights of this release are:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Automate user provisioning with the SCIM API (preview)</p>
</li>
<li>
<p>Simplified multi-cluster high availability without external caches (preview)</p>
</li>
<li>
<p>Enhanced reverse proxy guides with blueprints for HAProxy and Traefik</p>
</li>
<li>
<p>Step-up authentication for SAML clients</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Read on to learn more about each new feature.
If you are upgrading from a previous release, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">also review the changes listed in the upgrading guide</a>.</p>
</div>
<div class="sect2">
<h3 id="_security_and_standards">Security and Standards</h3>
<div class="sect3">
<h4 id="_stronger_security_for_the_identity_brokering_api">Stronger security for the Identity Brokering API</h4>
<div class="paragraph">
<p>The Identity Brokering API allows applications to retrieve tokens obtained from external identity providers during federated login. Version 2 of this API replaces the legacy V1 with a more secure and standards-compliant design:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>Client-level authorization</strong> — access to external tokens is controlled per client using dedicated settings (<strong>Allow retrieve external tokens</strong> and an identity provider allow list) instead of assigning broker roles to individual users.</p>
</li>
<li>
<p><strong>Confidential clients only</strong> — public clients are rejected, ensuring that only authenticated clients can retrieve external tokens.</p>
</li>
<li>
<p><strong>OAuth 2.0 compliant</strong> — the endpoint uses <code>POST</code> and returns standard JSON responses with <code>access_token</code>, <code>error</code>, and <code>error_description</code> fields.</p>
</li>
<li>
<p><strong>Session-based token storage</strong> — a new <strong>Store token in session</strong> option keeps tokens in the user session for faster access, with automatic cleanup on session expiry. Database storage remains available for persistence across sessions.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>V2 is now supported but disabled by default. V1 is deprecated but still enabled by default for backward compatibility. In a future release, V1 will be removed and V2 will become the default.</p>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/docs/26.7.0/server_development/#_identity-brokering-apis">Identity Brokering APIs</a> chapter in the Server Developer Guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_progress_on_verifiable_credentials_oid4vci_experimental">Progress on Verifiable Credentials (OID4VCI) (experimental)</h4>
<div class="paragraph">
<p><a href="https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html">Verifiable Credentials (OID4VCI)</a> allow organizations to issue tamper-proof, cryptographically signed credentials — such as employee badges, academic diplomas, or professional certifications — that users can store in a digital wallet and present to third parties without involving the issuer.</p>
</div>
<div class="paragraph">
<p>OID4VCI remains an experimental feature in Keycloak, but this release brings substantial improvements from both the core team and the community:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Polishing of existing functionality and improving configuration. Everything is now configurable in the admin UI in addition to the admin REST API.</p>
</li>
<li>
<p>Lots of bugs fixed. Improved specification compliance.</p>
</li>
<li>
<p>Conformance with the <a href="https://openid.net/specs/openid4vc-high-assurance-interoperability-profile-1_0.html">OpenID4VC High Assurance Interoperability Profile (HAIP)</a>.
This work involves the introduction of the dedicated Keycloak experimental feature <code>client-auth-abca</code> for <a href="https://datatracker.ietf.org/doc/html/draft-ietf-oauth-attestation-based-client-auth-07">Attestation based client authentication (ABCA)</a>.</p>
</li>
<li>
<p>Management of verifiable credentials for individual users. This involves the ability for an administrator to create a verifiable credential for a user
to indicate that this user can retrieve a verifiable credential, as well as the ability for users to start issuance of a verifiable credential from the Keycloak account console.</p>
</li>
<li>
<p><a href="https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html#name-pre-authorized-code-flow">Pre-authorized code grant</a> support is still experimental and was moved to the dedicated experimental feature <code>oid4vc-vci-preauth-code</code></p>
</li>
<li>
<p>Support for credential refresh interval. Administrators can now configure a separate refresh interval (<code>vc.refresh_interval_in_seconds</code>) in the client scope settings that controls how often wallets must refresh the credential, independent of the credential lifetime. When not explicitly set, defaults to 7 days or the credential lifetime, whichever is smaller. This enables regular credential rotation for enhanced security while maintaining user convenience through automatic refresh using the refresh token. For more information, see the <a href="https://www.keycloak.org/docs/26.7.0/server_admin/#_oid4vci_client_scope">Create Client Scopes with Mappers</a> section in the OID4VCI configuration guide.</p>
</li>
<li>
<p>Documentation updated and improved</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Many community members were involved in the development. Many thanks to <a href="https://github.com/Awambeng">Awambeng</a>,
<a href="https://github.com/Captain-P-Goldfish">Pascal Knüppel</a>, <a href="https://github.com/dominikschlosser">Dominik Schlosser</a>, <a href="https://github.com/forkimenjeckayang">forkimenjeckayang</a>,
<a href="https://github.com/IngridPuppet">Ingrid Kamga</a>, <a href="https://github.com/keshavprashantdeshpande">Keshav Deshpande</a>, <a href="https://github.com/namanONcode">Naman Jain</a>,
<a href="https://github.com/officialasishkumar">Asish Kumar</a>, <a href="https://github.com/Ogenbertrand">Ogen Bertrand</a>, <a href="https://github.com/Oluwatobi-Mustapha">Oluwatobi Mustapha</a>,
<a href="https://github.com/pulsastrix">Hugo Hakim Damer</a>, <a href="https://github.com/rameshkumarkoyya">rameshkumarkoyya</a>, <a href="https://github.com/tdiesler">Thomas Diesler</a> and
<a href="https://github.com/Vitalisn4">Palpable</a> for the contributions!</p>
</div>
</div>
<div class="sect3">
<h4 id="_cross_domain_token_exchange_with_identity_assertion_jwt_grant_experimental">Cross-domain token exchange with Identity Assertion JWT Grant (experimental)</h4>
<div class="paragraph">
<p>When two organizations each run their own authorization server, users often need to re-authenticate when crossing between them — even though their identity was already verified. The <a href="https://datatracker.ietf.org/doc/html/draft-ietf-oauth-identity-assertion-authz-grant">Identity Assertion JWT Authorization Grant (ID-JAG)</a> solves this by allowing one authorization server to present a signed identity assertion to another, which then issues an access token without requiring the user to log in again.</p>
</div>
<div class="paragraph">
<p>Keycloak provides partial experimental support for the Identity Assertion JWT Authorization Grant. It currently implements only the receiving authorization server role, accepting ID-JAG assertions at the token endpoint and issuing access tokens in return. Other parts of the ID-JAG specification are not yet implemented, so the complete flow is not currently supported.</p>
</div>
<div class="paragraph">
<p>To try it out, start Keycloak with the feature <code>identity-assertion-jwt</code> enabled.</p>
</div>
<div class="paragraph">
<p>Many thanks to <a href="https://github.com/bucchi">Yutaka Obuchi</a> for the contribution of this feature!</p>
</div>
</div>
<div class="sect3">
<h4 id="_automate_user_provisioning_with_the_scim_api_preview">Automate user provisioning with the SCIM API (preview)</h4>
<div class="paragraph">
<p><a href="https://datatracker.ietf.org/doc/html/rfc7644">SCIM</a> (System for Cross-domain Identity Management) is a standard protocol for reading and writing identity resources such as users and groups across multiple systems. It enables organizations to automate user provisioning and deprovisioning using widely available tooling — for example, integrating with identity governance platforms, HR systems, or other identity providers.</p>
</div>
<div class="paragraph">
<p>Keycloak has SCIM APIs for managing users and groups within a realm. The implementation covers full CRUD and PATCH operations, filtering and pagination, schema extensions including the Enterprise User extension, and schema discovery endpoints.</p>
</div>
<div class="paragraph">
<p>In this release, the SCIM API is being promoted to a preview feature. In the default profile it is disabled by default; to try it out, enable the <code>scim-api</code> feature.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.7.0/server_admin/#_managing_scim">Managing users and groups through SCIM</a> documentation.</p>
</div>
</div>
<div class="sect3">
<h4 id="_real_time_security_signals_to_downstream_applications_experimental">Real-time security signals to downstream applications (experimental)</h4>
<div class="paragraph">
<p>When a user logs out, changes credentials, or gets disabled in Keycloak, downstream applications typically don&#8217;t learn about it until the next token refresh — leaving a window where stale sessions remain active. The <a href="https://openid.net/specs/openid-sharedsignals-framework-1_0-final.html">OpenID Shared Signals Framework (SSF)</a> closes this gap by letting identity providers push security events to relying parties in near real time.</p>
</div>
<div class="paragraph">
<p>Keycloak can now act as an SSF Transmitter, delivering signed <a href="https://www.rfc-editor.org/info/rfc8417/">Security Event Tokens (SETs)</a> to registered receivers. It supports <a href="https://openid.net/specs/openid-caep-1_0-final.html">CAEP 1.0</a> and <a href="https://openid.net/specs/openid-risc-1_0-final.html">RISC 1.0</a> event profiles with both push (<a href="https://www.rfc-editor.org/info/rfc8935/">RFC 8935</a>) and poll (<a href="https://www.rfc-editor.org/info/rfc8936/">RFC 8936</a>) delivery methods. Events are persisted to a durable outbox so that no signal is lost across restarts, and a cluster-aware background drainer handles retries and exponential backoff. Each realm can opt in individually, and streams, subjects, and event types are managed through the admin console and REST API.</p>
</div>
<div class="paragraph">
<p>To enable SSF, start Keycloak with the feature <code>ssf</code> enabled.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/securing-apps/ssf-support">Shared Signals Framework</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_standardized_authorization_decisions_with_authzen_experimental">Standardized authorization decisions with AuthZen (experimental)</h4>
<div class="paragraph">
<p>Applications that need fine-grained authorization typically call Keycloak&#8217;s proprietary authorization API, coupling them to its internal model. The <a href="https://openid.net/specs/authorization-api-1_0.html">OpenID AuthZEN Authorization API 1.0</a> defines a vendor-neutral protocol between Policy Decision Points (PDPs) and Policy Enforcement Points (PEPs), enabling applications to request authorization decisions through a standard interface.</p>
</div>
<div class="paragraph">
<p>Keycloak now implements the AuthZEN Evaluation API as a PDP. Applications send evaluation requests describing a subject, resource, and action, and Keycloak returns a permit or deny decision based on its configured authorization policies. Both single and batch evaluation endpoints are available.</p>
</div>
<div class="paragraph">
<p>To enable AuthZen, start Keycloak with the feature <code>authzen</code> enabled.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/securing-apps/authzen-authorization">AuthZen Authorization</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_authorize_ai_tools_and_mcp_servers">Authorize AI tools and MCP servers</h4>
<div class="paragraph">
<p>The Model Context Protocol (MCP) is becoming the standard way for AI applications to connect to external tools and data sources. As MCP adoption grows, securing these connections with proper OAuth 2.0 authorization is critical.</p>
</div>
<div class="paragraph">
<p>Keycloak continues to improve its MCP authorization server capabilities. This release adds integration documentation for Claude Code as an MCP client, alongside the existing Visual Studio Code integration. Both use OAuth Client ID Metadata Document (CIMD) for dynamic client registration with PKCE-secured public client flows and localhost callbacks.</p>
</div>
<div class="paragraph">
<p>For setup instructions, see the <a href="https://www.keycloak.org/securing-apps/mcp-authz-server">Integrating with Model Context Protocol (MCP)</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_delegate_access_across_services_with_token_exchange_delegation_experimental">Delegate access across services with Token Exchange Delegation (experimental)</h4>
<div class="paragraph">
<p>In multi-service architectures, a backend service sometimes needs to act on behalf of a user at another service — for example, when a gateway delegates work to a downstream API. Standard Token Exchange handles client-to-client token swaps, but verifying that the requester is authorized to impersonate a specific user requires additional checks.</p>
</div>
<div class="paragraph">
<p>Keycloak introduces token exchange delegation as an experimental feature. It adds a new <code>delegation</code> parameterized scope type that validates whether the requesting user is authorized to act on behalf of the target user before the exchange is granted. The delegation scope requires user consent and is automatically reassessed on token refresh, so revoked impersonation rights take effect immediately.</p>
</div>
<div class="paragraph">
<p>To enable token exchange delegation, start Keycloak with the feature <code>token-exchange-delegation</code> enabled.</p>
</div>
</div>
<div class="sect3">
<h4 id="_step_up_authentication_for_saml_clients">Step-up authentication for SAML clients</h4>
<div class="paragraph">
<p>Step-up authentication allows applications to require a stronger level of authentication for sensitive operations. Previously, this capability was only available for OpenID Connect clients.</p>
</div>
<div class="paragraph">
<p>Keycloak now extends step-up authentication to the SAML protocol, enabling SAML service providers to request a specific authentication context class in their authentication requests. The feature <code>step-up-authentication-saml</code> has been promoted from preview to supported in this release.</p>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/docs/26.7.0/server_admin/#_step-up-authentication-saml">Server Administration Guide</a>.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_administration">Administration</h3>
<div class="sect3">
<h4 id="_declarative_client_management_with_admin_api_v2_experimental">Declarative client management with Admin API v2 (experimental)</h4>
<div class="paragraph">
<p>Keycloak introduces a new REST API for managing OIDC and SAML clients.
The new API provides strict validation, support for declarative configuration, and an accurate OpenAPI specification that enables reliable client generation.
This addresses long-standing limitations of the original Admin REST API.
This is the first resource in the Admin API v2, with additional resources to follow in future releases.</p>
</div>
<div class="paragraph">
<p>The API can be consumed through a Java client, an auto-generated JavaScript client, and a CLI.
The Keycloak Operator uses it to manage clients declaratively via <code>KeycloakOIDCClient</code> and <code>KeycloakSAMLClient</code> custom resources.</p>
</div>
<div class="paragraph">
<p>Enabling this feature also enables the OpenAPI specification endpoint on the management interface, which the CLI uses to adapt its commands to the connected server version.</p>
</div>
<div class="paragraph">
<p>To try it out, enable the <code>client-admin-api:v2</code> feature.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/nightly/admin-api/admin-api-v2">Admin API v2</a> guide and the <a href="https://www.keycloak.org/nightly/operator/managing-clients">Managing Keycloak Clients</a> operator guide.
Feedback is welcome in the <a href="https://github.com/keycloak/keycloak/discussions/50186">Client Admin API v2</a> GitHub Discussion.</p>
</div>
<div class="paragraph">
<p>Thanks to <a href="https://github.com/robson90">Robin Meese</a> for contributing the OpenAPI endpoint on the management interface and the Java admin client,
and to <a href="https://github.com/sschu">Sebastian Schuster</a> for his participation in the Admin API working group and the Go client analysis.</p>
</div>
</div>
<div class="sect3">
<h4 id="_fine_grained_delegation_for_organization_administration">Fine-grained delegation for organization administration</h4>
<div class="paragraph">
<p>Managing organizations in Keycloak previously required the <code>manage-realm</code> role — a high-privilege role that grants far more access than most organization administrators need. This release introduces dedicated admin roles and Fine-Grained Admin Permissions for organizations, allowing administrators to delegate organization management without over-provisioning access.</p>
</div>
<div class="paragraph">
<p>New realm admin roles provide coarse-grained delegation:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>manage-organizations</code> — grants full read and write access to organizations, including creating, updating, and deleting organizations and their members.</p>
</li>
<li>
<p><code>view-organizations</code> — grants read-only access to organizations and their members (also requires <code>view-users</code> or Fine-Grained Admin Permissions for user visibility).</p>
</li>
<li>
<p><code>query-organizations</code> — grants the ability to search and list organizations without full view access, consistent with the <code>query-users</code> / <code>query-clients</code> / <code>query-groups</code> pattern.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>The <code>manage-realm</code> role continues to implicitly grant full organization management access for backward compatibility.</p>
</div>
<div class="paragraph">
<p>For per-organization granularity, organizations are now a first-class resource type in Fine-Grained Admin Permissions. Administrators can create permissions to control which specific organizations a delegated administrator can view or manage — for example, granting access to manage one organization without giving access to all organizations in the realm. When Fine-Grained Admin Permissions is enabled, organization member queries also respect user-level permissions, returning only members the administrator is permitted to view.</p>
</div>
</div>
<div class="sect3">
<h4 id="_automatic_role_inheritance_through_organization_groups">Automatic role inheritance through organization groups</h4>
<div class="paragraph">
<p>Assigning roles to individual organization members does not scale well when an organization has hundreds of users who all need the same permissions. Organization groups now support realm and client role assignments, so administrators can assign a role once to the organization group and have it automatically appear in <code>realm_access</code> and <code>resource_access</code> token claims for all group members.</p>
</div>
<div class="paragraph">
<p>Additionally, the <strong>Organization Group Membership</strong> protocol mapper (OIDC and SAML) can include these roles within the <code>organization</code> claim, organized per organization, by enabling the <strong>Add group role mappings</strong> configuration option.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.7.0/server_admin/#_managing_groups_">Managing organization groups</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_better_passkey_compatibility_with_new_webauthn_policy_options">Better passkey compatibility with new WebAuthn policy options</h4>
<div class="paragraph">
<p>Passkeys let users sign in with biometrics or a security key instead of a password. To work correctly, the server must tell the browser whether it prefers a discoverable credential (a passkey stored on the device) or not — and the previous Yes/No option could not express the increasingly common <code>preferred</code> value.</p>
</div>
<div class="paragraph">
<p>The WebAuthn Policy and WebAuthn Passwordless Policy now provide a <code>Discoverable credential</code> option that follows the current <a href="https://www.w3.org/TR/webauthn/#dom-authenticatorselectioncriteria-residentkey">WebAuthn specification</a>, supporting <code>required</code>, <code>preferred</code>, and <code>discouraged</code> values. This improves compatibility with passkey providers such as iCloud Keychain, Google Password Manager, and 1Password. The previous <code>Require Discoverable Credential</code> option is now deprecated and planned for removal in a future release.</p>
</div>
</div>
<div class="sect3">
<h4 id="_easier_realm_discovery_by_display_name_search">Easier realm discovery by display name search</h4>
<div class="paragraph">
<p>Administrators often give realms short technical names (like <code>acme-prod</code>) but set a human-readable display name (like <code>Acme Corporation</code>). Previously, the admin console search only matched against the technical realm name, making it harder to find realms in large multi-tenant deployments.</p>
</div>
<div class="paragraph">
<p>Realm search now matches against the display name in addition to the realm name, so administrators can find realms by whichever name they remember.</p>
</div>
</div>
<div class="sect3">
<h4 id="_type_safe_validation_for_parameterized_scopes_experimental">Type-safe validation for parameterized scopes (experimental)</h4>
<div class="paragraph">
<p>Parameterized scopes allow OAuth clients to request context-specific access — for example, <code>project:12345</code> to request access to a particular project, or <code>account:savings</code> to scope a token to a specific bank account. Previously, the parameter value was validated only by an optional regex, making it easy to pass invalid or unexpected values.</p>
</div>
<div class="paragraph">
<p>Parameterized scopes can now define a parameter type that validates the captured value at request time. Built-in types include <code>string</code>, <code>integer</code>, <code>boolean</code>, <code>username</code>, and <code>custom</code> (validated against an admin-defined regex). The type is required when creating parameterized scopes with the feature enabled, ensuring that tokens always carry well-formed scope parameters.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.7.0/upgrading/">Upgrading Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_additional_datasources_may_be_excluded_from_health_checks">Additional datasources may be excluded from health checks</h4>
<div class="paragraph">
<p>When using multiple datasources, a failing non-critical datasource can cause the health check endpoint to report the entire deployment as unhealthy. Individual datasources can now be excluded from health checks, so optional or secondary datasources do not trigger unnecessary alerts or affect load balancer routing.</p>
</div>
<div class="paragraph">
<p>Read more about it in the <a href="https://www.keycloak.org/server/db#multiple-datasources">Configure multiple datasources</a> guide.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_configuring_and_running">Configuring and Running</h3>
<div class="sect3">
<h4 id="_enhanced_reverse_proxy_guides_with_blueprints_for_haproxy_and_traefik">Enhanced reverse proxy guides with blueprints for HAProxy and Traefik</h4>
<div class="paragraph">
<p>Running Keycloak in production requires a reverse proxy, but configuring TLS termination, certificate forwarding, and admin API security correctly across different proxies is error-prone.</p>
</div>
<div class="paragraph">
<p>The reverse proxy documentation has been significantly expanded with dedicated step-by-step guides for HAProxy and Traefik covering both TLS passthrough and re-encrypt modes, and also explain the concepts so they can be applied for other proxies as well.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/server/reverseproxy">Using a reverse proxy</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_simplified_multi_cluster_high_availability_without_external_caches_experimental">Simplified multi-cluster high availability without external caches (preview)</h4>
<div class="paragraph">
<p>The existing multi-cluster setup for Keycloak requires deploying and managing an external Infinispan cluster for cross-site session replication, along with vendor-specific fencing infrastructure for automated failover. This adds significant operational complexity and limits deployments to specific environments.</p>
</div>
<div class="paragraph">
<p>Multi-cluster v2 removes the external Infinispan requirement entirely. Keycloak instances connect directly to each other using embedded Infinispan caches and rely on the synchronously replicated database as the single source of truth. Cache invalidation across sites is handled through a database-backed outbox pattern. The load balancer can detect the downtime of a site without requiring external fencing infrastructure.</p>
</div>
<div class="paragraph">
<p>To enable this setup, start Keycloak with the feature <code>stateless</code>. For architecture details and a deployment blueprint, see the <a href="https://www.keycloak.org/high-availability/multi-cluster-v2/introduction">Multi-cluster deployments (v2)</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_keycloak_operator_kustomize_installation">Keycloak Operator kustomize installation</h4>
<div class="paragraph">
<p>Installing the Keycloak Operator on vanilla Kubernetes clusters previously required downloading and applying individual manifest files, making upgrades and customization harder to manage. The Operator can now be installed using kustomize, providing a declarative and reproducible installation method.</p>
</div>
<div class="paragraph">
<p>For installation instructions, see the <a href="https://www.keycloak.org/guides#operator">Operator  Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_cluster_wide_install_mode_for_the_keycloak_operator_preview">Cluster-wide install mode for the Keycloak Operator (preview)</h4>
<div class="paragraph">
<p>Organizations running multiple Keycloak instances across different Kubernetes namespaces previously needed to install a separate Operator in each namespace. The Keycloak Operator now exposes <code>AllNamespaces</code> as a supported OLM install mode, allowing a single Operator instance to reconcile <code>Keycloak</code> custom resources across all namespaces in the cluster. For non-OLM installations, cluster-wide deployment is available through the <code>cluster-wide</code> kustomization overlay.</p>
</div>
<div class="paragraph">
<p>Cluster-wide installation is in preview. For installation instructions and limitations, see the <a href="https://www.keycloak.org/guides#operator">Operator  Guide</a>.</p>
</div>
</div>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/49427">#49427</a> [CVE-2026-9796] Admin role rename TOCTOU bypasses checkAdminRoles — realm-wide escalation from manage-clients <code>admin/rbac</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49430">#49430</a> [CVE-2026-9689] HTTP Parameter Pollution in OIDC redirect URI allows response parameter duplication <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49432">#49432</a> [CVE-2026-9798] CIBA authentication flow bypasses brute-force account lockout <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49766">#49766</a> [CVE-2026-11986] FGAP v1 allows unassigning any role <code>admin/fine-grained-permissions</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/48717">#48717</a> SAML Identity Provider settings in the Admin UI are not asking for signatures by default <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49137">#49137</a> Welcome page admin bootstrap bypasses local-only check when behind a same-host proxy without forwarding headers <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49215">#49215</a> JWT Authorization Grant: namespace jti cache keys and reorder signature verification <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49312">#49312</a> Organization group members endpoint does not check Users permission <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49605">#49605</a> Member's organizations endpoint missing per-org FGAP filtering <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49660">#49660</a> OID4VCI: Missing disabled-client check in PreAuthorizedCodeGrantType <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49838">#49838</a> SD-JWT: Array index shifting in SdJwtVerificationContext leaves undisclosed placeholders in verified payload <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49920">#49920</a> WebAuthn: sign counter updated to stored+1 instead of assertion value <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49921">#49921</a> WebAuthn: challenge not consumed after assertion validation <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49922">#49922</a> FreeMarker: deprecated no-arg Configuration constructor pins engine to legacy 2.3.0   defaults <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49961">#49961</a> Themes: FolderTheme.getTemplate() missing path-containment check <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50074">#50074</a> SSF admin endpoint: missing client-level authorization check exposes push delivery secret <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50316">#50316</a> Use constant-time comparison when validating OTP codes <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50460">#50460</a> SSF push URL allow-list bypass via authority-attached wildcard <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50464">#50464</a> SAML Step-Up: Over-achieved LoA collapses AuthnContextClassRef to AC_UNSPECIFIED on SSO re-entry <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50466">#50466</a> SAML Step-Up: Three robustness issues in LoA mapping and classRef selection <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50481">#50481</a> Cacheless: JpaSingleUseObjectProvider.putIfAbsent() missing lifespan validation present in put() </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50482">#50482</a> Cacheless: Root authentication session lookup uses assert-only realm check — no-op in production </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50483">#50483</a> Cacheless: LoginFailureExpirationAction compares milliseconds vs seconds — rows never reaped </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50488">#50488</a> HAProxy guide: Missing unconditional del-header for Client-Cert before conditional set-header </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50491">#50491</a> Client API v2: Operator secretRef resolves arbitrary Secrets without ownership validation <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50494">#50494</a> Client API v2: Operator prefers HTTP over HTTPS when both are enabled <code>admin/api-v2</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50534">#50534</a> Identity Broker v2: Internal exception message reflected in /token error response <code>oidc</code></li>
</ul>


<h3>Removed features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44013">#44013</a> Deprecate the Twitter IDP implementation due to old twitter4j library <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48104">#48104</a> Remove support for token-exchange-external-internal:v2 <code>token-exchange/federated</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49270">#49270</a> Remove the batching option for the persistent sessions </li>
</ul>

<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/9686">#9686</a> Store the Dynamic Scope parameter to avoid showing the Consent Screen every time there's an authentication </li>
<li><a href="https://github.com/keycloak/keycloak/issues/20128">#20128</a> Add support for `reencrypt` OpenShift Routes to the Operator <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/22042">#22042</a> More flexible imports in custom theme (i.e. CSS media queries) <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35650">#35650</a> Compatibility profiles </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44317">#44317</a> [OID4VCI] Add a client policy to require a credential offer </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46543">#46543</a> Step-up authentication for SAML - supported <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48623">#48623</a> Make the admin client, from the admin-ui more easy to use </li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/9915">#9915</a> Make the consent screen text for dynamic scopes customizable with a reference to the dynamic scope parameter </li>
<li><a href="https://github.com/keycloak/keycloak/issues/10696">#10696</a> Improve WebAuthn tests documentation <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/12223">#12223</a> Dynamic scopes: requested scopes get mixed up between token requests <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17758">#17758</a> [UX Review] Optimize the number box in the Time-policy creation page of client Authorization <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17762">#17762</a> [UX Review] Optimize the initial page of Keys in OIDC client <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17770">#17770</a> Remove unnecessary conditions from code <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17771">#17771</a> Caught errors should have the correct type associated with them <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/22229">#22229</a> UI should prevent admins from defining a dynamic client scope with type Default <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/24436">#24436</a> Account API - "/applications/{clientId}/consent" : Provide option to get enhanced ConsentScopeRepresentation <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/24823">#24823</a> Adding client_id as prefix in client roles mapper <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/26602">#26602</a> Allow user search by direct lookup via username and email </li>
<li><a href="https://github.com/keycloak/keycloak/issues/26699">#26699</a> Nested group members from Active Directory are not showing in Keycloak groups <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/29558">#29558</a> Best practices for detecting support for Passkeys - support for isUserVerifyingPlatformAuthenticatorAvailable()  <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/30328">#30328</a> Add ability to inspect generated SAML response for SAML Clients with client scope mappings <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/31641">#31641</a> Implement organization-specific admin roles with limited permissions <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/32527">#32527</a> Provide default krb5.conf in Docker image or extend migration docs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/34104">#34104</a> Improve robustness of backchannel logout with client sessions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/38632">#38632</a> README.md Other Keycloak Projects </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40026">#40026</a> Support subdomain matching for Organizations in IdP redirect logic </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41164">#41164</a> Redirection Endpoint should be validated not to include a hash in the URL <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42513">#42513</a> Set residentKey instead of requireResidentKey in Webauthn creation request <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42883">#42883</a> FIX multiple LDAP failover & document the possibility of having multiple LDAP URLs in LDAP provider </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43955">#43955</a> Cluster-wide Operator MVP </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45104">#45104</a> Add native "Remember Me" support to WebAuthn/Passkey Authentication Flows <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45292">#45292</a> Search realms by "Display name" in the "Manage realms" view <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45295">#45295</a> Improve client authentication flows <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45497">#45497</a> Introduce granular roles for Organization management (manage-organizations, view-organizations) <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45866">#45866</a> Customize SAML service provider metadata </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45900">#45900</a> Support multiple organization scopes in OIDC token requests <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46435">#46435</a> Good database instructions for a production ready Keycloak setup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46740">#46740</a> Prevent ASCII control characters in query parameters </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46903">#46903</a> A User belonging to multiple organization should be allowed to change his organization choice during login <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46959">#46959</a> Enhance WebAuthn Conditional UI to auto-trigger passkey modal on page load <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46981">#46981</a> Support experimental cluster-wide operator installation by using kubectl <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47174">#47174</a> MySQL/TiDB: Configure DB socket timeouts on the fly during connection creation phase <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47284">#47284</a> Introduce ORGANIZATIONS resource type in Fine-Grained Admin Permissions <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47314">#47314</a> Token Exchange with sender constrained tokens missing cnf claim <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47327">#47327</a> Support mapping existing Realm and Client roles to Organization Groups <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47330">#47330</a> Document provided ProtocolMapper implementations <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47356">#47356</a> Enhancement: Improve the performance of loading large password blacklists </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47383">#47383</a> Add example for health check when using HTTPS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47431">#47431</a> Organization feature will only show linked IDPs if the user has already one linked <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47542">#47542</a> Use client-side Streaming for admin api v2 in the Java client </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47762">#47762</a> Enhance quick-theme .jar generation. <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47851">#47851</a> OrganizationGroupMembershipMapper should support configurable token claim name <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47951">#47951</a> Add Vietnamese (vi) as a translation <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47960">#47960</a> Add CLI options for mTLS database connections </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47963">#47963</a> Update tested configurations for single- and multi-cluster to the recent OpenShift version </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48053">#48053</a> Allow db-connect-timeout to be used for all datasources <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48059">#48059</a> Safeguard against wrong PID in containers <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48088">#48088</a> When a group is granted a role, it should not read all existing role mappings from the database <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48098">#48098</a> Expose hidden management options </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48338">#48338</a> Add details to AdminEvent in UserResource.removeCredential <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48393">#48393</a> [CIMD] Document the existing query-string defense on the MCP Authorization Server docs page </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48420">#48420</a> Upgrade `webauthn4j` to 0.30.3 <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48445">#48445</a> Enable passkeys configuration does not follow best UX <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48539">#48539</a> Update WebAuthn Metadata service data <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48540">#48540</a> Support icons for Passkeys credentials <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48557">#48557</a> Show Groups tab in the account console when user is part of any group <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48588">#48588</a> Fine Grained Authorization v2 : does not work PUT https://i<keycloak>/admin/realms/<realm>/admin-permissions/groups/<group-id> <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48730">#48730</a> DB documentation doesn't state on how to check the transaction isolation for MSSQL </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48755">#48755</a> User deletion latency grows with Infinispan session-cache fill level / size <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48863">#48863</a> Include kid in details of CLIENT_LOGIN event of Signed JWT Client Authentication </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48892">#48892</a> SSF: Track if stream was created by Keycloak or ssfReceiver <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48893">#48893</a> SSF: Remove "audience" field from create stream form <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48962">#48962</a> Add suggestions when features are incorrectly specified <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49037">#49037</a> Expose multi-namespace install modes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49040">#49040</a> Make `AbstractJWTClientValidator` / `FederatedJWTClientValidator` methods `protected` for extensibility </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49177">#49177</a> Remove explicit --shutdown-timeouts configuration from proxy example configurations </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49235">#49235</a> SSF: Move Push timeout settings to SSF Receiver tab <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49248">#49248</a> Consider additional datasources in health checks </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49348">#49348</a> Ensure proper management of thread-bound resources. </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49372">#49372</a> Unify buttons in horizontal layout for Login UI <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49378">#49378</a> Login page title should use full width when locale selector is hidden <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49424">#49424</a> Include subject to email template attributes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49453">#49453</a> Persistent sessions should be written as part of the original main transaction where possible <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49469">#49469</a> Stateless mode: store volatile session data in the database </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49491">#49491</a> Full user representation when querying organization members <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49573">#49573</a> Attribute for clients scopes to always require consent <code>token-exchange/subject-impersonation</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49608">#49608</a> Correct themes README </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49645">#49645</a> Organization member read endpoints should document parent-gated org-level authorization contract <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49711">#49711</a> [Login UI] Improve credential selector layout <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49757">#49757</a> Reverse proxy docs: should not proxy master realm <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49873">#49873</a> How to thread dump with and without virtual threads <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49947">#49947</a> Add OIDF conformance tests to CI <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49988">#49988</a> Docs should describe on how to detect if a graceful shutdown was successful <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50050">#50050</a> SSF: Handle disabled SSF Receiver client <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50087">#50087</a> Generate queryable fields documentation from code <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50134">#50134</a> Refresh client data after invalidating rotated secret in Credentials tab </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50261">#50261</a> MCP Documentation for 26.7 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50327">#50327</a> Improve OAuth Identity and Authorization Chaining Across Domains guide </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50369">#50369</a> Composite-role expansion does an N+1 of `getChildRoles` queries (each with an auto-flush) that dominates Keycloak CPU on the cache-miss path <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50467">#50467</a> Prevent DoS when using complex filter conditions <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50476">#50476</a> Retarget quarkus-next to Quarkus 3.x branch after main switched to 4.0 </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/12142">#12142</a> IdP backchannel logout does not work with session id in logout <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/20649">#20649</a> "Not username" and "Not email" options when creating/changing a password, should ignore letter case when comparing password to email or to username <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/27431">#27431</a> New clients have a JavaScript default policy configured which causes problems on export/import <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/32124">#32124</a> Backchannel logout notification client for Update_Password AIA is not having all the session ids <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/33204">#33204</a> Identity Providers are missing from the login page if I request a reset password for an existing user <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35104">#35104</a> Timestamp overflow in client secret rotation feature leads to next refresh time being set to the past <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/37355">#37355</a> Web Crypto API not available in `login-status-iframe.html` when using admin console from insecure context <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38124">#38124</a> High values for client secret expiration result in expiration dates in the past <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40603">#40603</a> Account UI reports "Something went wrong" if user doesn't have permissions to view applications <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44591">#44591</a> Terms and Conditions Accepted Timestamp <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44620">#44620</a> Possible data loss when scaling Keycloak StatefulSet down (on Kubernetes) <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44741">#44741</a> Device activity does not recognize iOS 26 correct <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45420">#45420</a> [OID4VCI] Wrong typ value for SD-JWT VC <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45494">#45494</a> ScrollForm navigation does not update active section on click or scroll <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45568">#45568</a> Pending auth flow waiting for email verification succeeds even after password reset - providing room for pre-account takeover attacks <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45716">#45716</a> Problem with Standard Token Exchange with Dynamic Scopes feature enabled (Wrong default scopes) <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46083">#46083</a> "Full scope allowed" toggle reverts to previous state when switching between Scope and Mappers tabs in Dedicated scopes <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46088">#46088</a> Newly created resource appears on both current and next page in Authorization Resources tab <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46132">#46132</a> profile scope causes NumberFormatException <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46172">#46172</a> Issues when deleting several realms at the same time <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46463">#46463</a> Input field for device user code is badly formatted <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46634">#46634</a> Brute force detection counter does not work properly <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46742">#46742</a> Keycloak makes network requests to addresses in login certificates before verifying them <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46926">#46926</a> PAR endpoint enforces “Request Object Required” and expects request_uri <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46954">#46954</a> ClearExpiredEvents job crashes app and locks DB when EVENT_ENTITY Table has large amount of records <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46978">#46978</a> Document / validate .conf extension is required for --config-file option <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47017">#47017</a> Remember me does not work when organization scope is enabled on login session. <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47046">#47046</a> [OID4VCI] Credential definition type should include VerifiableCredential <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47061">#47061</a> Duplicated flows can have illegal characters in step name <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47202">#47202</a> DefaultLocaleUpdaterProvider: KEYCLOAK_LOCALE cookie not set for READ_ONLY federated users <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47274">#47274</a> [OID4VCI] Option 'Pre-Authorized code lifespan' should be renamed <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47294">#47294</a> Use SecureRandom instead of Random for D-Bus cookie generation in SSSD federation <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47341">#47341</a> Updating client scope fails if it was saved while the dynamic scopes feature was active in the past <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47386">#47386</a> [OID4VCI] TokenResponse requires credential_identifiers in authorization_details </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47421">#47421</a> Flaky test: org.keycloak.testsuite.model.session.OfflineSessionPersistenceTest#testPersistenceMultipleNodesClientSessionAtSameNode <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47432">#47432</a> The cancel button in the custom UiTabProvider encounters an issue where it redirects to an incorrect URL and triggers an error. <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47477">#47477</a> Flaky test: org.keycloak.testsuite.forms.AuthenticatorSubflowsTest2#testSubflow2 <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47499">#47499</a> Maven windows wrapper trips over whitespace in pathname for setup <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47500">#47500</a> Build Quarkus snapshots in quarkus-next workflow <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47513">#47513</a> Review JwtProofValidator <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47523">#47523</a> The name "master" seems to be hard-coded in places and thus breaks KC_SPI_ADMIN_REALM <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47545">#47545</a> Keycloak ships source maps for Admin UI and Account UI <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47560">#47560</a> Missing default value for max parameter in the Admin REST APIs docs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47659">#47659</a> SRCFG01008 warning in source Quarkus dev mode when kc.log-console-output=default (not reproducible via packaged kc.sh) <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47681">#47681</a> Log Injection and Audit Forgery in OIDC Authorization Endpoint (client_id parameter) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47700">#47700</a> Duplicate entries created in Role Attributes during concurrent setSingleAttribute calls <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47710">#47710</a> updated popover when there is no change <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47733">#47733</a> Able to update Identity Provider alias via admin console and API <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47750">#47750</a> cache-embedded-mtls-enabled maps to a build time property, but is a runtime option <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47832">#47832</a> Flaky test: org.keycloak.testsuite.model.session.OfflineSessionPersistenceTest#testPersistenceClientSessionsMultipleNodes <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47833">#47833</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionPersisterProviderTest#testUserRemoved <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47834">#47834</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionPersisterProviderTest#testExpirationDistribution <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47835">#47835</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionProviderOfflineModelTest#testOfflineSessionLazyLoadingPropagationBetweenNodes <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47898">#47898</a> [OID4VCI] Default client scopes not configured correctly </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47914">#47914</a> Declarative UI: Avoid silent failure to add path params <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47923">#47923</a> account-console client can be deleted despite being a built-in internal client <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47925">#47925</a> Flaky test: org.keycloak.testsuite.model.session.AuthenticationSessionTest#testConcurrentAuthenticationSessionsRemoval <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47958">#47958</a> Admin UI Test is logging to the console <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47966">#47966</a> Client admin v2 API: service account role management fails for client roles <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47967">#47967</a> Generated openapi.yaml drifts on incremental builds <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47970">#47970</a> JDBC_PING2 will stall when in a two-node-split-brain one node dies <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47978">#47978</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionInitializerTest#testUserSessionPropagationBetweenSites <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47979">#47979</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionProviderOfflineModelTest#testOfflineSessionLazyLoading <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47990">#47990</a> Flaky test: org.keycloak.testsuite.model.session.AuthenticationSessionTest#testConcurrentAuthenticationSessionsCreation <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47993">#47993</a> Docs: directory of keycloak-database-update.sql file <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48014">#48014</a> [OID4VCI] credential_offer_uri can only be consumed once </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48024">#48024</a> Relax Client ID validation for the Signed JWT - Federated (Kubernetes Service Accounts) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48035">#48035</a> [OID4VCI] Self-Signed x5c Bypasses Key Attestation Validation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48044">#48044</a> OID4VC QR Code Unbounded Dimensions DoS <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48084">#48084</a> Admin console localizate realm name <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48119">#48119</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#loginWithExistingUserWithBruteForceEnabled <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48120">#48120</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionProviderModelTest#testCreateUserSessionsParallel <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48121">#48121</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionProviderModelTest#testStreamsMarshalling <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48129">#48129</a> Stabilize Operator CI in quarkus-next <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48137">#48137</a> Unhandled NullPointerException on Keycloak Server via GET parameter "key" with unsigned JWT <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48173">#48173</a> Maven cache is never extracted on Azure/Aurora VMs <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48206">#48206</a> Registration with email verification - corner case scenario for pre-account takeover <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48230">#48230</a> Flaky test: org.keycloak.testsuite.model.session.OfflineSessionPersistenceTest#testPersistenceMultipleNodesClientSessionsAtRandomNode <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48284">#48284</a> UiPageProvider components not refreshed on page change <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48357">#48357</a> Restore Quarkus snapshot cache in unit-test-setup for quarkus-next <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48366">#48366</a> OpenAPI spec key reordering on incremental builds <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48392">#48392</a> Migration fails for organization admin roles with LazyInitializationException <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48412">#48412</a> Add option to specify the CA Subject DN in the Client X.509 Authenticator <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48428">#48428</a> Keycloak issues tokens via implicit and hybrid flow when DPoP is enforced for the client <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48441">#48441</a> Flaky test: org.keycloak.testsuite.model.singleUseObject.SingleUseObjectModelTest#testCluster <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48442">#48442</a> Flaky test: org.keycloak.testsuite.model.user.UserModelTest#testAddRemoveUserConcurrent <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48443">#48443</a> Flaky test: org.keycloak.testsuite.model.session.AuthenticationSessionTest#testAuthSessions <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48446">#48446</a> Flaky test: org.keycloak.testsuite.authz.PolicyEvaluationTest# <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48456">#48456</a> Account Console v3: Cannot revoke consent for clients with URL-based or special character clientIds (Regression of #19515) <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48458">#48458</a> Read-only multivalued user profile attributes are not grayed out in the account console <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48459">#48459</a> Role update failes when no name is set <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48487">#48487</a> Improper Authentication for required actions allows front-channel token issuance for disabled user in implicit/hybrid flow <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48514">#48514</a> Permission issue prevents user with manage-identity-provider role to access "realm roles" list when adding hardcoded role mapper <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48559">#48559</a> [quarkus-next] Model tests fail due to ByteBuddy removal from Hibernate runtime classpath <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48561">#48561</a> Quarkus UT (windows-latest) cancelled when ubuntu variant fails <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48566">#48566</a> Admin console assets 404 in 26.6.x: quay.io/keycloak/keycloak:26.6 ships /opt/keycloak/data/tmp as root:root 0755, blocking gzip cache creation <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48589">#48589</a> Test framework startup timeout is ignored in DockerKeycloakDistribution <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48592">#48592</a> Keycloak does an LDAP query with service account UUID when a token from a service account is used for obtaining a Requesting Party Token from a client with Authorization services <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48593">#48593</a> Management endpoint doesn't pick up HTTPS truststore <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48594">#48594</a> [quarkus-next] Aurora CI fails with missing quarkus-bom:999-SNAPSHOT on remote EC2 VM <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48598">#48598</a> HttpDistTest.maxQueuedRequestsTest fails on runners with limited vCPUs <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48610">#48610</a> Neither `INVITE_ORG` nor `REGISTER` event is triggered when a new user is invited to an organization <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48611">#48611</a> Docs: server_admin/topics/overview/how.adoc SAML 2.0 link is broken <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48634">#48634</a> Verify Email gets added to all the users in the realm and blocks getting a REST Token <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48645">#48645</a> `ORGANIZATION_MEMBERSHIP` event with `ACTION` operation is missing `representation` and `detail` fields <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48647">#48647</a> Flaky test: org.keycloak.testsuite.forms.RPInitiatedFrontChannelLogoutTest#testFrontChannelLogoutWithoutSessionRequired <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48654">#48654</a> OrganizationProvider.count() used for existence checks causes severe database lag with large realms <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48666">#48666</a> User Storage Task sync event can lead to deadlocks and outdated information <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48680">#48680</a> Realm display name localization placeholder is not expanded when resolving OTP issuer name <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48721">#48721</a> Introspect endpoint returns "invalid_request" instead of "invalid_client" on client authentication failure (RFC 7662) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48749">#48749</a> Prevent setting different than default decisionStrategy for FGAP <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48771">#48771</a> Identity Provider detail settings allow saving without changes <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48812">#48812</a> AutoUpdate force recreate <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48834">#48834</a> NPE in `OrganizationGroupMembershipMapper` when no `organization` scope is requested <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48862">#48862</a> Flaky test: org.keycloak.testsuite.broker.OidcAdvancedClaimToGroupMapperTest#mapperStillWorksWhenTopLevelGroupIsConvertedToSubGroup <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48868">#48868</a> OIDC bearer-only legacy clients lose client secret after updating basic attributes (name/description) on Keycloak 23 <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48882">#48882</a> Save button on "Create organization" page is not enabled when name is pasted from clipboard <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48903">#48903</a> Regression: forced organization validation in 26.6 even without taking Organizations feature into use <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48917">#48917</a> Missing locale keys in Organization Membership protocol mapper <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48920">#48920</a> Test framework startup timeout is hardcoded to 5 minutes <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48949">#48949</a> JS CI is failing in the Admin UI lint check <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49026">#49026</a> Admin UI: Enter key does not trigger search in Organization Members, Invitations, and User Organizations <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49057">#49057</a> Migration-strategy=manual bypasses DBA workflow for custom providers (re-opening #36525) <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49063">#49063</a> Authorization Evaluate results page hides the last resource behind the action bar <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49069">#49069</a> Missing and incorrect permission checks on organization invitation endpoints <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49083">#49083</a> Error while removing expired entries from database <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49139">#49139</a> Starting FIPS mode in 26.6.1 fails with NoSuchAlgorithmException <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49146">#49146</a> Quick theme login style broken <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49176">#49176</a> SCIM: Incorrect location URL <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49180">#49180</a> Unable to easily provide full certificate chain with HaProxySslClientCertificateLookup <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49185">#49185</a> HttpResponse.setStatus is not generally usable </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49189">#49189</a> LDAP: objectGUID binary attribute not converting to Base64/String in version 26.6.1 and 26.6.2 <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49192">#49192</a> Compilation error because of setSystemPropertyOnServer <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49249">#49249</a> Deprecate KeycloakContext.getRequestHeaders </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49250">#49250</a> SSF: auto-notify-on-login fails with ReadOnlyException for users from a read-only LDAP federation <code>ssf</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49255">#49255</a> PAR authorization request with prompt=create does not open registration page <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49256">#49256</a> Oracle database ignores db-url-properties <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49257">#49257</a> Identity provider broker callback returns HTTP 502 for client-side input validation failures (missing state,    missing code) <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49267">#49267</a> JPA exception mapper swallows some intermediate exceptions <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49272">#49272</a> ReadOnlyAttributeUnchangedValidator.isUnchanged() does not handle omitted read-only attributes <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49310">#49310</a> Backoff retry does not honor the timeout <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49342">#49342</a> Client secret rotation feature. Client Secret and Secret Rotated are always the same <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49388">#49388</a> Dynamic scopes do not work with CIBA <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49441">#49441</a> mutual-tls guide references wrong option <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49451">#49451</a> UI allows invalid role-ldap-mapper configuration when "Use Realm Roles Mapping" is enabled together with Client ID selection. <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49452">#49452</a> Admin UI: Workflows menu link visible to users without sufficient permissions to use it <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49456">#49456</a> [CIMD] secure-redirect-uris-enforcer is not enforced for CIMD public clients during authorization requests <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49457">#49457</a> [CIMD] Client policy executor auto-configuration is not applied when a public client is created through CIMD <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49481">#49481</a> admin-client: TokenResponse.expiresIn typed as string but Keycloak returns a number <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49490">#49490</a> [SAST] Dead local stores (Batch 2) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49495">#49495</a> [SAST] Unchecked negative value in `readInteger()` <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49517">#49517</a> French translation for credentials related events are incorrect <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49550">#49550</a> MySQL migration fail due to group replication enforcing PK for `CREATE TABLE ... AS SELECT` <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49571">#49571</a> FilterUtils.unescapeJsonString() incorrectly decodes escaped backslash sequences <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49575">#49575</a> [OID4VCI] Account console "Issue to Wallet" does not work when scope-name different than credential-config-id <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49577">#49577</a> Azure/Aurora "Upload flaky tests" fails with 409 Conflict on duplicate artifact name <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49612">#49612</a> keycloak-admin-client logs errors to the console in fetchWithError <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49644">#49644</a> ExportImportTest is unstable in the windows tests <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49674">#49674</a> Deleting admin-permissions client via v1 Admin API returns unknown_error instead of descriptive validation error <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49702">#49702</a> UserSelect component limits the search results during autocompletion lookup <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49718">#49718</a> FreeMarkerLoginFormsProvider: handleThemeResources called twice per request due to getMessage() in createCommonAttributes <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49720">#49720</a> Organization managed users should not be allowed to link other idps from the account console <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49723">#49723</a> FIPS tests are broken in CI <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49730">#49730</a> `--features=cimd` should add `none` to token_endpoint_auth_methods_supported <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49732">#49732</a> 26.6.2 upgrade: `Cannot invoke "org.keycloak.authorization.model.Resource.getScopes()" because "resourceTypeResource" is null` <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49742">#49742</a> Simplified/ Traditional Chinese is displayed twice in locale selector <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49762">#49762</a> NPE in MgmtPermissions.isRealmAdmin() when using AdminPermissions.evaluator() with FGAP V2 enabled <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49793">#49793</a> OIDC: Client secret generation should ensure sufficient entropy for all configured   HMAC signature algorithms <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49830">#49830</a> 26.6.x upgrade runs unbounded OFFLINE_CLIENT_SESSION REALM_ID backfill, blocking startup on large data sets <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49841">#49841</a> SCIM: ServiceProviderConfig endpoint returns filter.maxResults: 0 instead of 100 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49847">#49847</a> SCIM endpoint returns 500 instead of 404 for unknown resource types <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49869">#49869</a> Fix KcAdmV2EditCLITest.testEditNonExistentResource assertion when client is not found <code>admin/cli</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49908">#49908</a> Admin Console sessions page fails with unknown_error when federated user is deleted while an active session still exists <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49909">#49909</a> Invalid token at openid connection client registration results in 500 instead of 401 <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49952">#49952</a> TokenManager.isValidScope overload ignores provided AuthorizationRequestContext (incomplete #49388 refactor) <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49960">#49960</a> Brute-force detection: Authenticated session token refresh resets lockout counter <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49969">#49969</a> UserInfoEndpoint throws NullPointerException (HTTP 500) for JWTs with null or missing alg header <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49972">#49972</a> SSF Stream empty state shows extra text and refresh button <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49973">#49973</a> SCIM endpoint returns 500 instead of 401 for unauthenticated requests <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49978">#49978</a> Kubernetes identity provider does not use documented default issuer </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50014">#50014</a> Binding authentication flow leads to "flow.undefined" showing in admin ui <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50039">#50039</a> Creating a client with empty `redirectUris` or `webOrigins` causes ORA-01400 (NULL insert) on Oracle database <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50054">#50054</a> Warning of deprecated feature enabled <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50063">#50063</a> Unable to invite user to organization when their email is a substring of an already-invited email <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50092">#50092</a> Events search type filters don't filter while typing <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50128">#50128</a> kcw: line 109: cd: /home/myuser/Downloads: No such file or directory </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50136">#50136</a> StackOverflowError when trying to reset Password of OrganizationUser with FGAP <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50139">#50139</a> Client Secret Rotation docs incorrectly mark feature as experimental instead of preview <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50175">#50175</a> `KcAdmV2ClientCLITest#testListClientsWithFieldsProjection` is failing as query param cannot be exploded anymore <code>admin/cli</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50177">#50177</a> SAML client creation fails with "Error creating X509v1Certificate" when Client ID contains URL query string characters <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50191">#50191</a> Admin UI dynamic Group provider config crashes without GroupsResourceContext in 26.6.3 <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50195">#50195</a> Admin UI E2E realm-settings/general.spec.ts "realm enable/disable switch" failure <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50201">#50201</a> LDAP user federation re-binds the service account on every operation since 26.6.0 (connection pool not reused) <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50268">#50268</a> `TokenManager#invokeTokenPostProcessors` doesn't respect `ProviderFactory#order` <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50286">#50286</a> ConcurrentModificationException reading client-registration policy config under parallel client registration <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50291">#50291</a> PathMatcher.buildUriFromTemplate throws StringIndexOutOfBoundsException for a template with an unclosed brace <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50300">#50300</a> TimeSelector clears input and switches units when value is 0 in Admin Console <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50308">#50308</a> NumberFormatException for PAR request URI lifespan <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50353">#50353</a> Broken reference in rolling updates guide <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50380">#50380</a> Workflow state removeAll() deletes records across all realms on realm removal <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50439">#50439</a> Base2 testsuite (new) often fails with timeout <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50484">#50484</a> [quarkus-next] Config interceptors create SmallRyeConfig during test bootstrap causing ServiceConfigurationError <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50500">#50500</a> User Attribute mapper clears the value when custom attribute is selected <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50515">#50515</a> Kotlin jars are included unnecessarily in the server assembly <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50582">#50582</a> Keycloak 26.x Operator Fails to import a realm if the maxSecondaryAuthFailures field is present </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50633">#50633</a> web-crypto-shim does not work after upgrade to uuid 14 <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/50712">#50712</a> Source and javadoc jars not generated <code>core</code></li>
</ul>

</div>

### 26.6.4 - 2026-06-26
Source: https://github.com/keycloak/keycloak/releases/tag/26.6.4

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50344">#50344</a> CVE-2026-9099 Keycloak: group-admin escalation to realm-admin </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50345">#50345</a> CVE-2026-9083 Keycloak: keycloak: information disclosure through arbitrary filesystem path probing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50347">#50347</a> CVE-2026-9086 Keycloak: keycloak: cross-site scripting (xss) via case-insensitive uri validation bypass </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50349">#50349</a> CVE-2026-9705 Keycloak: keycloak: attacker can re-enable and take over disabled clients via registration access token </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50350">#50350</a> CVE-2026-9795 Keycloak: keycloak: privilege escalation via improper scope mapping enforcement </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50351">#50351</a> CVE-2026-9799 Keycloak: keycloak: unauthorized access to resources via uma permission ticket bypass </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50352">#50352</a> CVE-2026-9800 Keycloak: keycloak policy enforcer: authorization bypass via incorrect uri comparison </li>
<li><a href="https://github.com/keycloak/keycloak/issues/50357">#50357</a> CVE-2026-11800 Keycloak: Authentication bypass via JWT algorithm confusion </li>
</ul>





<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/50100">#50100</a> Upgrade to Quarkus 3.33.2.1 </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47999">#47999</a> [Keycloak JavaScript CI] - Build Keycloak <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49639">#49639</a> Keycloak Admin Client tests fails in CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49700">#49700</a> Incorrect migration guide reference <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49707">#49707</a> Cannot build project due to ISPN protoschema and 26.2 branch <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49733">#49733</a> keycloak-api-docs-dist is not deployable <code>dist/quarkus</code></li>
</ul>

</div>

### 26.6.3 - 2026-06-04
Source: https://github.com/keycloak/keycloak/releases/tag/26.6.3

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47707">#47707</a> CVE-2026-4800 lodash vulnerable to Code Injection via `_.template` imports key names <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47935">#47935</a> [CVE-2026-4874] Server-Side Request Forgery via OIDC token endpoint manipulation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48036">#48036</a> [CVE-2026-37977] CORS Access-Control-Allow-Origin reflected from unverified JWT azp claim on UMA token endpoint <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48709">#48709</a> [CVE-2026-7500] Improper Access Control on Keycloak Server when the account Account API feature is disabled <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48805">#48805</a> CVE-2026-42581 Netty HTTP/1.0 TE+CL Coexistence Bypasses Smuggling Sanitization </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49118">#49118</a> [CVE-2026-8922] OIDC token introspection ignores realm-level notBefore when client-level notBefore is set <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49133">#49133</a> [CVE-2026-8830] Missing server-side WebAuthn validations during credential registration <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49174">#49174</a> [CVE-2026-9088] Group Members Endpoint Bypasses User Profile Permissions <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49175">#49175</a> [CVE-2026-9087] Cross-Session Email Verification Proof Not Bound to Upstream Identity in First-Broker-Login <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49426">#49426</a> [CVE-2026-9802] Server restart resets startupTime, allowing reuse of rotated refresh tokens when revokeRefreshToken=true <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49428">#49428</a> [CVE-2026-9794] SAML ECP faultstring discloses client existence and configuration state <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49431">#49431</a> [CVE-2026-9791] Organization data exposed in tokens and account API when Organizations feature is disabled at realm level <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49433">#49433</a> [CVE-2026-0707] ClientRegistrationAuth DoS via malformed Authorization header (CVE-2026-0707 incomplete fix) <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49434">#49434</a> [CVE-2026-9801] DoS in LDAP federation via malformed PasswordPolicyControl <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49435">#49435</a> [CVE-2026-9704] Privilege escalation via silent subject_token removal in token exchange <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49436">#49436</a> [CVE-2026-9792] ROPC grant bypass in client policy enforcement <code>oidc</code></li>
</ul>

<h3>Weaknesses</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/48978">#48978</a> UNSAFE_PATH_PATTERN regex to cover percent-encoded terminators and control characters <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48986">#48986</a> Authorization Services: NullPointerException in UMA permission grant when stale permission ticket references removed scope <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48987">#48987</a> Account API: Resource sharing endpoints ignore userManagedAccessAllowed realm setting <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49086">#49086</a> Account resource sharing resolves recipient by username before email, granting access to wrong user <code>authorization-services</code></li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/48311">#48311</a> Upgrade to Quarkus 3.33.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48695">#48695</a> Add startup check for missing database indexes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49148">#49148</a> Add SPI option to disable FD_SOCK2 failure detection </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49526">#49526</a> Update to simple-git 3.36.0 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49530">#49530</a> Update to uuid >=13.0.1 </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45957">#45957</a> Handling of CORS requests in the Admin UI ineffective / open for CSRF <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47036">#47036</a> Account ResourceService user endpoint returns excessive user data in UMA-enabled realms <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48324">#48324</a> UMA IS_ADMIN filter breaks ticket finding <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48430">#48430</a> Wildcard redirect URI matching does not enforce host boundary when * is placed directly after hostname <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48432">#48432</a> ClientAdapter using wrong value for isFrontChannelLogout <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48438">#48438</a> Keycloak 26.6.0/26.6.1 exits (code 1) ~100ms after async realm migration completes; migrations not persisted <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48455">#48455</a> ContextNotActiveException during error handling <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48464">#48464</a> Incomplete SCIM schema definition for objects <code>scim</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48529">#48529</a> Broken downstream docs formatting on Kubernetes topic <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48584">#48584</a> Updating Keycloak to 26.6.x fails on SQL Server with case sensitive collation <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48628">#48628</a> Client registerNode and unregisterNode endpoints fail authenticating the client <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48681">#48681</a> ExternalLinksTest: oasis-open.org/standard/saml/ returns 403 in CI causing flaky documentation check <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48716">#48716</a> Missing index IDX_IDP_FOR_LOGIN and IDX_CLIENT_ATT_BY_NAME_VALUE for Microsoft SQL Server <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48744">#48744</a> Input validation/ Unhandled NullPointerException on alg:none JWT in Bearer Authentication <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48792">#48792</a> Virtual Thread checking is not working <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48806">#48806</a> NPE when accessing Account UI and the ACCOUNT feature is disabled <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48877">#48877</a> Keycloak 26.6.1 does not persist UPDATE_PASSWORD for LDAP/AD federated users after temporary password reset <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48904">#48904</a> Consistent 500 on DELETE of realms via non-browser clients calling REST API <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49058">#49058</a> Keycloak fails to run tests with embedded undertow <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49140">#49140</a> Workflows documentation: offboarding example is incorrectly enclosing the list of revoked roles with double quotes <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49149">#49149</a> Disable single thread sender in JGroups <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49151">#49151</a> FIPS jobs fail in CI because java-25-openjdk-devel package is missing <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49163">#49163</a> Enable JGroups message stats <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49194">#49194</a> Use Java 25 again for FIPS jobs <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49222">#49222</a> Incorrect link to Themes documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49224">#49224</a> Broken links in UI Customization Guide <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49263">#49263</a> Use the PostgreSQL driver privacy option `logServerErrorDetail` <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49265">#49265</a> Since Hibernate 7, the workaround to not log-and-throw Hibernate errors does not longer work <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49274">#49274</a> JavaScript CI hangs when installing playwright <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49288">#49288</a> Link issue in the documentation for https://www.rfc-editor.org/rfc/rfc7662 <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49356">#49356</a> SAML async processing leaves a dangling threadlocal transaction <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49611">#49611</a> Realm extensions require Bearer or Drop authorisation <code>admin/api</code></li>
</ul>

</div>

### 26.6.2 - 2026-05-19
Source: https://github.com/keycloak/keycloak/releases/tag/26.6.2

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47485">#47485</a> CVE-2026-33871 HTTP/2 CONTINUATION Frame Flood Denial of Service </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47486">#47486</a> CVE-2026-33870 RFC violation: HTTP Request Smuggling primitive via Chunked Extension Quoted-String Parsing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47932">#47932</a> [CVE-2026-4628] Improper Access Control on Keycloak Server through UMA resource management endpoints via PUT parameters <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48049">#48049</a> [CVE-2026-37980] Stored XSS in select-organization.ftl - FreeMarker HTML-escape insufficient in inline JS handler <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48275">#48275</a> CVE-2026-5588 Bouncy Castle Crypto Package For Java: Use of a Broken or Risky Cryptographic Algorithm vulnerability in bcpkix modules <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48388">#48388</a> [CVE-2026-6856] Acceptable AAGUID policy bypass via packed self-attestation in WebAuthn registration <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48570">#48570</a> [CVE‐2026‐0636, CVE‐2026‐3505, CVE‐2026‐5598] Multiple bouncycastle CVEs <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/49108">#49108</a> [CVE-2026-7307]  Denial of service when sending a crafted request to the /saml endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49109">#49109</a> [CVE-2026-7504]  Security Vulnerability Report: Redirect URI Validation Bypass in Keycloak </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49110">#49110</a> [CVE-2026-7571]  Access token disclosure and implicit flow bypass via forged client data </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49111">#49111</a> [CVE-2026-7507] Session fixation in OIDC login flow leading to account takeover </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49112">#49112</a> [CVE-2026-37982]  Execute-actions token replay allows unauthorized WebAuthn credential enrollment on victim account </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49113">#49113</a> [CVE-2026-37979]  OIDC Introspection endpoint does not enforce audience restriction, leaking claims from lightweight access tokens </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49114">#49114</a> [CVE-2026-37978]  Cross-role PII leakage via evaluate-scopes endpoints bypasses user view permission </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49115">#49115</a> [CVE-2026-4630]  Keycloak Authorization Services Protection API IDOR (Cross-Resource Server Access) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/49116">#49116</a> [CVE-2026-37981]  Broken Access Control in Account Resources User Lookup allows PII enumeration </li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47728">#47728</a> Monitor backups for CNPG - describe how to monitor it in the CNPG for backups installation guide </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47734">#47734</a> Add dedicated "Monitoring Standbys" section to the general installation documentation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48329">#48329</a> JDBC_PING in 26.6 should not fail with 26.7 schema changes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48348">#48348</a> Escape expressions in JS blocks in FTL pages </li>
<li><a href="https://github.com/keycloak/keycloak/issues/48687">#48687</a> Upgrade to Quarkus 3.33.1.1 </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/38526">#38526</a> Duplicate user attribute values cannot be removed <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40602">#40602</a> Account UI reports "Something went wrong" when opening an unknown path <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47882">#47882</a> Broken link in deploy-cnpg <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47901">#47901</a> Realm import with --import-realm fails with ModelValidationException when Admin Permissions is enabled <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47915">#47915</a> FreeMarker templates allow instantiation of new objects and even running OS commands <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47987">#47987</a> FGAP v2 Specific Group permission has no scopes found in resource <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48030">#48030</a> Update to operator version 26.6.0 needs deletion of all objects <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48040">#48040</a> User session limit generates fatal error <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48094">#48094</a> Wrong referenced resource type in Workflow handling for clients <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48123">#48123</a> Clarify canonicalization in X.509 authentication <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48143">#48143</a> Ordering of permission and policy calls leads to exposure of a client ID <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48185">#48185</a> Deleted workflow still attempting to run <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48241">#48241</a> JavaScript Injection in frontchannel-logout.ftl via frontchannel-logout.title <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48259">#48259</a> Kubernetes identity providers docs still mention it to be a preview feature <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48313">#48313</a> No escape approach for JS code inside the front channel logout FTL <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48536">#48536</a> Review migration guide for rolling updates changes <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48629">#48629</a> WindowsServiceDistTest.testServiceLifecycle fails on slower runners due to insufficient startup timeout <code>ci</code></li>
</ul>

</div>

### 26.6.1 - 2026-04-15
Source: https://github.com/keycloak/keycloak/releases/tag/26.6.1

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47276">#47276</a> CVE-2026-4366 Blind Server-Side Request Forgery (SSRF) via HTTP Redirect Handling <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47619">#47619</a> CVE-2026-4633 Keycloak user enumeration via identity-first login <code>core</code></li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47839">#47839</a> Update CloudNativePG to 1.29 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47909">#47909</a> Database data at rest encryption </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/47435">#47435</a> AuroraDB IT CI workflow not cleaning up databases <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47737">#47737</a> deploy-testsuite profile is incomplete, causing discrete testsuite execution to fail <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47776">#47776</a> False session type of access token in offline_access refresh token flow with scope parameter without offline_access scope <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47827">#47827</a> az vm create fails with JSON parsing error <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47872">#47872</a> v26.6.0 Operator flood logs with warnings <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47889">#47889</a> Not possible to sync latest keycloak-admin-client to keycloak-client <code>admin/client-java</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47904">#47904</a> @keycloak/keycloak-admin-client fails to install in version 26.6.0 <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47905">#47905</a> invalid package reference in keycloak-admin-ui <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47908">#47908</a> MigrateTo26_6_0 modifies custom browser flows, breaking existing realm authentication <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47929">#47929</a> User profile multiselect options not highlighted as selected in dropdown <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47955">#47955</a> IdentityProviderAuthenticator creates an infinite redirect loop when an IdP returns an error (e.g. access_denied) and the login was initiated with kc_idp_hint <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48015">#48015</a> Missing explicit docs anchor for organizations <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/48032">#48032</a> Endpoint Response Text during Bootstrap contains Typo: Boostrap <code>dist/quarkus</code></li>
</ul>

</div>

### 26.6.0 - 2026-04-08
Source: https://github.com/keycloak/keycloak/releases/tag/26.6.0

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release features new capabilities for users and administrators of Keycloak. The highlights of this release are:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>JWT Authorization Grant</strong>, enabling external-to-internal token exchange using externally signed JWT assertions.</p>
</li>
<li>
<p><strong>Federated client authentication</strong>, eliminating the need to manage individual client secrets in Keycloak.</p>
</li>
<li>
<p><strong>Workflows</strong>, enabling administrators to automate realm administrative tasks such as user and client lifecycle management.</p>
</li>
<li>
<p><strong>Zero-downtime patch releases</strong>, allowing rolling updates within a minor release stream without service downtime.</p>
</li>
<li>
<p>The <strong>Keycloak Test Framework</strong>, replacing the previous Arquillian-based solution.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>All of these features are now fully supported and no longer in preview.
Read on to learn more about each new feature.
If you are upgrading from a previous release, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">also review the changes listed in the upgrading guide</a>.</p>
</div>
<div class="sect2">
<h3 id="_security_and_standards">Security and Standards</h3>
<div class="sect3">
<h4 id="_jwt_authorization_grant_supported">JWT Authorization Grant (supported)</h4>
<div class="paragraph">
<p>JWT Authorization Grant (<a href="https://datatracker.ietf.org/doc/html/rfc7523">RFC 7523</a>) is designed to implement external-to-internal token exchange use cases. This grant allows using externally signed JWT assertions to request OAuth 2.0 access tokens.</p>
</div>
<div class="paragraph">
<p>In this release, JWT Authorization Grant is promoted from preview to supported. See the <a href="https://www.keycloak.org/securing-apps/jwt-authorization-grant">JWT Authorization Grant guide</a> for additional details.</p>
</div>
</div>
<div class="sect3">
<h4 id="_federated_client_authentication_supported">Federated client authentication (supported)</h4>
<div class="paragraph">
<p>Federated client authentication allows clients to leverage existing credentials once a trust relationship with another issuer exists. It eliminates the need to assign and manage individual secrets for each client in Keycloak.</p>
</div>
<div class="paragraph">
<p>Federated client authentication is now promoted to supported, including support for client assertions issued by external OpenID Connect identity providers and Kubernetes Service Accounts.</p>
</div>
<div class="paragraph">
<p>Since the OAuth SPIFFE Client Authentication specification is still in draft status, this feature remains a preview feature in Keycloak.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_guide_about_demonstrating_proof_of_possession_dpop">New guide about Demonstrating Proof-of-Possession (DPoP)</h4>
<div class="paragraph">
<p>A new guide for OAuth 2.0 Demonstrating Proof-of-Possession (DPoP) in the Securing applications Guides provides information on how to mitigate the risk of stolen tokens by making tokens sender-constrained.</p>
</div>
<div class="paragraph">
<p>See <a href="https://www.keycloak.org/nightly/securing-apps/dpop">Securing applications with DPoP</a> for more details.</p>
</div>
</div>
<div class="sect3">
<h4 id="_identity_brokering_apis_v2_preview">Identity Brokering APIs V2 (preview)</h4>
<div class="paragraph">
<p>A new preview version 2 for the Identity Brokering APIs is introduced in this release. When brokering is used during the authentication process, Keycloak allows you to store tokens and responses issued by the external Identity Provider. Applications can call a specific endpoint to retrieve those tokens, which, in turn, can be used to get extra user information or invoke endpoints in the external trust domain. The new version improves the token retrieval endpoint to substitute the internal to external Token Exchange (use case for the <a href="https://www.keycloak.org/securing-apps/token-exchange#_legacy-token-exchange">legacy Token Exchange V1</a>).</p>
</div>
<div class="paragraph">
<p>For more information, see the chapter <a href="https://www.keycloak.org/docs/26.6.0/server_development/#_identity-brokering-apis">Identity Brokering APIs</a> in the Server Developer Guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_step_up_authentication_for_saml_preview">Step-up authentication for SAML (preview)</h4>
<div class="paragraph">
<p>The feature <code>step-up-authentication-saml</code> extends the step-up authentication to include the SAML protocol and clients. This feature is in preview mode. Additional information is available in the <a href="https://www.keycloak.org/docs/26.6.0/server_admin/#_step-up-authentication-saml">Server Administration Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_oauth_client_id_metadata_document_experimental">OAuth Client ID Metadata Document (experimental)</h4>
<div class="paragraph">
<p><a href="https://www.ietf.org/archive/id/draft-ietf-oauth-client-id-metadata-document-01.html">OAuth Client ID Metadata Document (CIMD)</a> is an emerging standard that defines a JSON document format for describing OAuth 2.0 client metadata. Since version 2025-11-25, the Model Context Protocol (MCP) requires an authorization server to comply with CIMD. Keycloak now includes experimental support for CIMD, allowing it to serve as an authorization server for MCP version 2025-11-25 or later.</p>
</div>
<div class="paragraph">
<p>See <a href="https://www.keycloak.org/securing-apps/mcp-authz-server">Integrating with Model Context Protocol (MCP)</a> for the updated guide including CIMD.</p>
</div>
<div class="paragraph">
<p>Many thanks to <a href="https://github.com/tnorimat">Takashi Norimatsu</a> for the contribution.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_administration">Administration</h3>
<div class="sect3">
<h4 id="_workflows_supported">Workflows (supported)</h4>
<div class="paragraph">
<p>Workflows allow administrators to automate and orchestrate realm administrative tasks, bringing key capabilities of Identity Governance and Administration (IGA) to Keycloak. By defining workflows in YAML format, you can automate the lifecycle of realm resources such as users and clients based on events, conditions, and schedules.</p>
</div>
<div class="paragraph">
<p>In this release, Workflows is promoted from preview to supported. This release also includes new built-in steps, a troubleshooting guide, and various improvements to the workflow engine.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.6.0/server_admin/#_managing_workflows">Managing workflows</a> chapter in the Server Administration Guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_organization_groups">Organization groups</h4>
<div class="paragraph">
<p>Organizations now support isolated group hierarchies, allowing each organization to manage its own teams and departments without naming conflicts across the realm. This update includes Identity Provider mappers to automatically assign federated users to organization groups based on external claims. Group membership is automatically included in OIDC tokens and SAML assertions when an organization context is requested.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.6.0/server_admin/#_managing_groups_">Managing organization groups</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_groups_scope_for_user_membership_changes">New Groups scope for user membership changes</h4>
<div class="paragraph">
<p>Fine-Grained Admin Permissions (FGAP) now includes a new <code>Groups</code> scope: <code>manage-membership-of-members</code>.</p>
</div>
<div class="paragraph">
<p>This scope is now used as the group-side bridge for evaluating user-side <code>manage-group-membership</code> permissions based on a user&#8217;s current group memberships.
The existing <code>manage-membership</code> scope keeps its current behavior for target group membership management operations.</p>
</div>
</div>
<div class="sect3">
<h4 id="_looking_up_client_secrets_via_the_vault_spi">Looking up client secrets via the Vault SPI</h4>
<div class="paragraph">
<p>Secrets for clients can now be managed and looked up by the Vault SPI.</p>
</div>
<div class="paragraph">
<p>Thank you to <a href="https://github.com/tsaarni">Tero Saarni</a> for contributing this change.</p>
</div>
</div>
<div class="sect3">
<h4 id="_forcing_password_change_for_ldap_users">Forcing password change for LDAP users</h4>
<div class="paragraph">
<p>There is now initial support for LDAP password policy control.
The support is limited to prompting users to update their password when the LDAP server indicates that the password must be changed.
Previously, Keycloak let the user in and ignored the mandatory password reset.
There is a new optional setting &#8220;Enable LDAP password policy&#8221; in the LDAP advanced settings to enable this.</p>
</div>
<div class="paragraph">
<p>Thank you to <a href="https://github.com/tsaarni">Tero Saarni</a> for contributing this change.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_configuring_and_running">Configuring and Running</h3>
<div class="sect3">
<h4 id="_java_25_support">Java 25 support</h4>
<div class="paragraph">
<p>Keycloak now supports running with OpenJDK 25.
The server container image continues to use OpenJDK 21 for now to support FIPS mode. For details, see the
note in the FIPS guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_zero_downtime_patch_releases_supported">Zero-downtime patch releases (supported)</h4>
<div class="paragraph">
<p>Zero-downtime patch releases allow you to perform rolling updates when upgrading to a newer patch version within the same <code>major.minor</code> release stream without service downtime.</p>
</div>
<div class="paragraph">
<p>In this release, zero-downtime patch releases are promoted to supported and enabled by default.
When using the Keycloak Operator, set the update strategy to <code>Auto</code> to benefit from this functionality.</p>
</div>
<div class="paragraph">
<p>For more details on the Operator configuration, see the <a href="https://www.keycloak.org/operator/rolling-updates">Avoiding downtime with rolling updates</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_installation_instructions_for_cloudnativepg">Installation instructions for CloudNativePG</h4>
<div class="paragraph">
<p>For those running Keycloak on Kubernetes, there is now a guide on how to deploy a PostgreSQL database on Kubernetes by leveraging the CloudNativePG Operator and how to connect Keycloak to the database.</p>
</div>
<div class="paragraph">
<p>See <a href="https://www.keycloak.org/nightly/high-availability/single-cluster/deploy-cnpg">Deploying CloudNativePG in multiple availability zones</a> in the High Availability Guide for details.</p>
</div>
</div>
<div class="sect3">
<h4 id="_simplified_database_operations">Simplified database operations</h4>
<div class="paragraph">
<p>Several new command line options simplify the database operations for Keycloak and remove the need to use raw JDBC connection options:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Configure TLS for the database connection.</p>
</li>
<li>
<p>Database connection timeouts.</p>
</li>
<li>
<p>Transaction timeouts with production-ready defaults.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>It also verifies the correct UTF-8 character encoding of the database at startup and prints a warning if this is not the case.</p>
</div>
<div class="paragraph">
<p>When running on orchestrators like Kubernetes, the startup and liveness probes return UP during database migrations, simplifying upgrades by removing the need to adjust the probes during upgrades.</p>
</div>
<div class="paragraph">
<p>See the migration guide for additional details on each aspect.</p>
</div>
</div>
<div class="sect3">
<h4 id="_graceful_shutdown_of_http_stack">Graceful shutdown of HTTP stack</h4>
<div class="paragraph">
<p>To allow rolling updates for configuration changes or version updates, a graceful shutdown of Keycloak nodes prevents users from seeing error responses when logging in or refreshing their tokens when nodes shut down.</p>
</div>
<div class="paragraph">
<p>Starting with this version, Keycloak supports a graceful shutdown of the HTTP stack.
This includes delaying a shutdown after receiving a termination signal, connection draining for HTTP/1.1 and HTTP/2 connections during that period, and a shutdown timeout to finish ongoing requests.</p>
</div>
<div class="paragraph">
<p>The defaults are a shutdown delay and a shutdown timeout of one second each.
This should be a good fit for setups where the reverse proxy is using TLS edge termination or re-encryption and the reverse proxy is notified about the Keycloak node shutting down at the same time as the Keycloak node.
This is a common setup, for example, in Kubernetes environments.</p>
</div>
<div class="paragraph">
<p>Users should adjust those values depending on their proxy setup.
See the section <a href="https://www.keycloak.org/server/reverseproxy#graceful-http-shutdown">Graceful HTTP shutdown</a> in the reverse proxy guide for more information.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_kcraw_prefix_for_environment_variables_to_preserve_literal_values">New <code>KCRAW_</code> prefix for environment variables to preserve literal values</h4>
<div class="paragraph">
<p>Keycloak now supports a <code>KCRAW_</code> prefix for environment variables to preserve values containing <code>$</code> characters exactly as written, without expression evaluation.</p>
</div>
<div class="paragraph">
<p>When using the standard <code>KC_</code> prefix, Keycloak (via SmallRye Config) evaluates expressions in values (for example, <code>${some_key}</code> is resolved and <code>$$</code> is collapsed to <code>$</code>).
This can silently modify passwords or secrets injected by a secrets manager or orchestration tool where manual escaping is not feasible.</p>
</div>
<div class="paragraph">
<p>Setting <code>KCRAW_&lt;KEY&gt;</code> instead of <code>KC_&lt;KEY&gt;</code> preserves the value exactly as provided.</p>
</div>
<div class="paragraph">
<p>See the <a href="https://www.keycloak.org/server/configuration#kcraw-prefix">Preserving literal values with the KCRAW_ prefix</a> section in the Server Configuration guide for details.</p>
</div>
</div>
<div class="sect3">
<h4 id="_automatic_reload_of_lists_with_disallowed_passwords">Automatic reload of lists with disallowed passwords</h4>
<div class="paragraph">
<p>When a list of disallowed passwords (also known as blacklist) changes, it is automatically reloaded. This avoids the need for a server restart when the list changes.</p>
</div>
<div class="paragraph">
<p>Thank you to <a href="https://github.com/tsaarni">Tero Saarni</a> for contributing this change.</p>
</div>
</div>
<div class="sect3">
<h4 id="_automatic_truststore_initialization_on_kubernetes_and_openshift">Automatic truststore initialization on Kubernetes and OpenShift</h4>
<div class="paragraph">
<p>Keycloak now automatically discovers and trusts cluster certificate authorities when running on Kubernetes or OpenShift, without requiring the Operator to preconfigure the truststore.</p>
</div>
<div class="paragraph">
<p>If present in the container filesystem, the following certificates are added to the system truststore at startup:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>/var/run/secrets/kubernetes.io/serviceaccount/ca.crt</code> (Kubernetes service account CA)</p>
</li>
<li>
<p><code>/var/run/secrets/kubernetes.io/serviceaccount/service-ca.crt</code> (OpenShift service CA)</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>This behavior is enabled by default and can be controlled with the server option <code>--truststore-kubernetes-enabled=true|false</code> (default: <code>true</code>).</p>
</div>
<div class="paragraph">
<p>Most deployments do not require any action. If you relied on the Operator to manage these truststore entries previously, the server now performs the same function directly.</p>
</div>
</div>
<div class="sect3">
<h4 id="_client_certificate_lookup_providers_for_traefik_and_envoy">Client certificate lookup providers for Traefik and Envoy</h4>
<div class="paragraph">
<p>You can now use new client certificate lookup providers for Traefik and Envoy proxies.
For details, see the <a href="https://www.keycloak.org/server/reverseproxy#_enabling_client_certificate_lookup">Enabling Client Certificate Lookup</a> section of the documentation.</p>
</div>
</div>
<div class="sect3">
<h4 id="_configurable_kubernetes_service_name_and_port_in_the_keycloak_operator">Configurable Kubernetes Service name and port in the Keycloak Operator</h4>
<div class="paragraph">
<p>The Keycloak Operator now supports overriding the name and port of the Kubernetes Service it creates for a Keycloak deployment.</p>
</div>
<div class="paragraph">
<p>Previously, the Service name was always derived as <code>&lt;cr-name&gt;-service</code> and the Service port always matched the container port.
You can now use the <code>spec.http.serviceName</code>, <code>spec.http.serviceHttpsPort</code>, and <code>spec.http.serviceHttpPort</code> fields to
configure these independently.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/operator/advanced-configuration">Advanced configuration</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_sensitive_information_is_not_displayed_in_the_http_access_log">Sensitive information is not displayed in the HTTP Access log</h4>
<div class="paragraph">
<p>If you are using the HTTP Access logging capability, sensitive information is omitted.
This means that tokens in the 'Authorization' HTTP header and specific sensitive cookies are not shown.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/server/logging#http-access-logging">Configuring HTTP access logging</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_configurable_log_file_rotation">Configurable log file rotation</h4>
<div class="paragraph">
<p>It is now possible to configure log file rotation when using Keycloak&#8217;s built-in file logging handler.
This includes a simple option to fully disable log rotation, which is useful when using an external log rotation solution such as <code>logrotate</code>.</p>
</div>
<div class="paragraph">
<p>To disable log file rotation:</p>
</div>
<div class="listingblock">
<div class="content">
<pre class="highlight"><code class="language-bash" data-lang="bash">bin/kc.sh start --log="console,file" --log-file-rotation-enabled=false</code></pre>
</div>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/server/logging/file">File logging</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_http_access_logs_in_a_dedicated_file">HTTP access logs in a dedicated file</h4>
<div class="paragraph">
<p>HTTP access logs can now be written to a dedicated file, separate from the server logs.
This makes it easier to process and archive access logs independently for security auditing and compliance monitoring.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/server/logging#http-access-logging">Configuring HTTP access logging</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_customizable_service_fields_in_json_log_output">Customizable service fields in JSON log output</h4>
<div class="paragraph">
<p>Keycloak now provides native options to customize the <code>service.name</code> and <code>service.environment</code> fields in JSON log output across all log handlers (console, file, and syslog).</p>
</div>
<div class="paragraph">
<p>Previously, when using the ECS format, <code>service.name</code> and <code>service.environment</code> could not be overridden through Keycloak configuration.
This made it difficult to align JSON log fields with OpenTelemetry resource attributes.</p>
</div>
<div class="paragraph">
<p>You can now set these fields using <code>log-service-name</code> and <code>log-service-environment</code>.</p>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/server/logging#customize-service-fields">Configuring logging</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_and_updated_translations">New and updated translations</h4>
<div class="paragraph">
<p>New translations for Indonesian and Armenian were added. A warm welcome to the new language maintainers for these languages!
There are also new language maintainers for the Swedish translation, who translated all remaining message keys. Thank you so much!</p>
</div>
<div class="paragraph">
<p>Follow the translation progress on the <a href="https://www.keycloak.org/translations">translation status page</a>, help translate, and read the translation guide on how to add additional languages.</p>
</div>
</div>
<div class="sect3">
<h4 id="_right_to_left_language_support_in_the_account_ui">Right-to-left language support in the Account UI</h4>
<div class="paragraph">
<p>Support for right-to-left (RTL) languages was added to the Login UI, Admin UI, and email templates several releases ago. This release adds initial RTL support to the Account UI, which completes this effort.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_observability">Observability</h3>
<div class="sect3">
<h4 id="_telemetry_configuration_via_the_keycloak_cr">Telemetry configuration via the Keycloak CR</h4>
<div class="paragraph">
<p>Keycloak now supports configuring the OpenTelemetry properties via the Keycloak CR when using the Operator.
These properties are shared among the available OpenTelemetry components - logs, metrics, and traces.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/observability/telemetry">Centralize your observability stack with OpenTelemetry</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_custom_request_headers_for_opentelemetry">Custom request headers for OpenTelemetry</h4>
<div class="paragraph">
<p>It is now possible to set request headers for exporting telemetry via OpenTelemetry Protocol (OTLP).
This is mainly useful for providing tokens in the request.</p>
</div>
<div class="paragraph">
<p>You can specify these headers via the <code>telemetry-header-&lt;header&gt;</code> wildcard option, which accepts any custom header name.
Alternatively, use <code>telemetry-logs-header-&lt;header&gt;</code> for OpenTelemetry Logs or <code>telemetry-metrics-header-&lt;header&gt;</code> for OpenTelemetry Metrics.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/observability/telemetry">Centralize your observability stack with OpenTelemetry</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_service_monitor_annotations_and_labels_via_the_keycloak_cr">Service Monitor annotations and labels via the Keycloak CR</h4>
<div class="paragraph">
<p>It is now possible to configure service monitor labels and annotations via the Keycloak CR when using the Operator.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/operator/advanced-configuration#_servicemonitor">Advanced Configuration Operator</a> guide.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_extension_development">Extension Development</h3>
<div class="sect3">
<h4 id="_keycloak_test_framework_supported">Keycloak Test Framework (supported)</h4>
<div class="paragraph">
<p>The Keycloak Test Framework, based on JUnit 6, is now fully supported.</p>
</div>
<div class="paragraph">
<p>It replaces the previous solution built on top of Arquillian and JUnit 4.
Behind the scenes, the framework handles the lifecycle of Keycloak, the database, and any injected resources such as realms and clients.</p>
</div>
<div class="paragraph">
<p>Tests simply declare what they want, including specific configuration, and the framework takes care of the rest.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://github.com/keycloak/keycloak/tree/main/test-framework#readme">Keycloak Test Framework</a>.</p>
</div>
</div>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>


<h3>Deprecated features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45156">#45156</a> Deprecate Token Exchange v1 </li>
</ul>


<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/10155">#10155</a> Step-up authentication for SAML clients <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/13102">#13102</a> Add support for specifying `client.secret` using vault <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39888">#39888</a> Workflows </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42634">#42634</a> Federated client authentication </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43144">#43144</a> OAuth Identity and Authorization Chaining Across Domains </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43146">#43146</a> New test framework </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43152">#43152</a> Authorization Grants </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43252">#43252</a> Zero-downtime upgrades between patch releases of Keycloak </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43257">#43257</a> Support a Kubernetes Native Database </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43507">#43507</a> Add support for Organization-specific Groups </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43576">#43576</a> Authorization grant for social providers <code>token-exchange/federated</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44833">#44833</a> [OID4VCI] Make natural_person configuration available in all formats <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45106">#45106</a> OAuth Client ID Metadata Document </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45284">#45284</a> CIMD - Persistent CIMD <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46633">#46633</a> keycloak operator: add support for different port and name for the kubernetes service definition in the keycloak CRD </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47011">#47011</a> Add debug helper utility to the test framework <code>test-framework</code></li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/10618">#10618</a> Enhancements to logging config <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/14523">#14523</a> Add support for enforced password change with LDAP federation <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17904">#17904</a> Support RTL UI <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/19374">#19374</a> Allow absolute path for cache-config-file? <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/19453">#19453</a> The default database transaction timeout should not be applied to Liquibase or data migrations <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/20618">#20618</a> Support enabling access logs <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/27986">#27986</a> Remove Liquibase dependency version from Keycloak root pom </li>
<li><a href="https://github.com/keycloak/keycloak/issues/33160">#33160</a> Add support for X509 client certificate lookup for Envoy </li>
<li><a href="https://github.com/keycloak/keycloak/issues/33198">#33198</a> Introduce `resourcesCommonUrl` for E-Mail templates <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/33818">#33818</a> Request for Enhancement: Make x509cert-lookup SPI public </li>
<li><a href="https://github.com/keycloak/keycloak/issues/34435">#34435</a> OTEL: Add tracing ID to user facing error message <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35298">#35298</a> Reverse proxy provided context path not working despite setting X-Forwarded-Prefix header <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/36226">#36226</a> Provide a read only view of Identity Provider Mappers configuration screen to the Keycloak Admin UI </li>
<li><a href="https://github.com/keycloak/keycloak/issues/36710">#36710</a> Have a first-class CLI option to change Keycloak's transaction timeout <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38884">#38884</a> Upgrade command rolling updates for patch releases / step 3: Infinispan/JGroups support </li>
<li><a href="https://github.com/keycloak/keycloak/issues/38888">#38888</a> Avoid breaking DB changes during patch releases </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40902">#40902</a> More fully document operator upgrade scenarios, in particular with custom images <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41330">#41330</a> Improve logging of JpaUserSessionPersisterProvider#expire </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41353">#41353</a> Provide HTTP access logs written to file with rotation <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41629">#41629</a> Remove Tracing workaround in Infinispan/JGroups classes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42256">#42256</a> DB Connection Pool acquisition timeout errors on database failover  <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42626">#42626</a> Provide a way to add custom labels to generated ServiceMonitor </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42747">#42747</a> Make DPoP docs more detailed <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42876">#42876</a> dev mode should bind only to localhost if possible </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42900">#42900</a> Move the logic of scanning Kubernetes CA to Keycloak <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43589">#43589</a> Gracefully shutting down HTTP stack </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43701">#43701</a> Improve SimpleHttp API <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43829">#43829</a> Add createdTimestamp filter (before/after) to /admin/realms/{realm}/users </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44090">#44090</a> ErrorId for error screens and logging </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44101">#44101</a> Allow re-using server when running tests with the new framework </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44364">#44364</a> Improve client creation with PKCE in admin console <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44424">#44424</a> findClientSessionsClientIds performance issue <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44459">#44459</a> Adding the log to the required action to show the cause of syntax violation of the LDAP policy <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44846">#44846</a> [OID4VCI]: Ensure OID4VCI optional fields are saved cleanly and use defaults <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44849">#44849</a> [OID4VCI] Add UI support for `vc.credential_signing_alg` in OID4VCI client scopes <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44973">#44973</a> Hide Remember Me session settings when Remember Me is disabled in realm login settings </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45006">#45006</a> [OID4VCI] Add support for user did as subject id <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45188">#45188</a> Upgrade to quarkus 3.30.5 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45220">#45220</a> OTEL: Ability to specify headers for exporters <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45231">#45231</a> [OID4VCI] Generate pre-authorized codes using the JWT format <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45254">#45254</a> Admin UI javascript bundle should have source mapping </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45278">#45278</a> Upgrade to Quarkus 3.33.x LTS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45281">#45281</a> Add missing Swedish translations for admin theme messages <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45322">#45322</a> Linking user with idp fails with generic message if user is already linked <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45337">#45337</a> Upgrade to Quarkus 3.31 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45348">#45348</a> OTEL: Add Telemetry options to Keycloak CR <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45360">#45360</a> Document that the the HA architectures are tested with Openshift 4.18 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45467">#45467</a> Management interface endpoint lists available endpoints <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45620">#45620</a> Change default not-before validation to 10 second instead of 0 <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45623">#45623</a> Avoid unnecessary warning logs during the operator tests execution <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45629">#45629</a> HTTP access log written to file should be in a separate directory <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45689">#45689</a> When a user joins a role or group, it should not read all existing roles and groups from the database </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45704">#45704</a> Invite existing users from Admin UI <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45718">#45718</a> Improve error message when organization name cannot be used as alias </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45795">#45795</a> Promote Keycloak and KeycloakRealmImport CRDs to v2beta1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45841">#45841</a> Add revert button to client credentials page </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45880">#45880</a> SAMLEndpoint - increase extensibility by increasing accessibility of some private fields/methods </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45882">#45882</a> Use GroupResource context in Groups so that Group components can be reused </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45884">#45884</a> Testframework core has dependency on testcontainers </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45898">#45898</a> Supported Configurations guide </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45909">#45909</a> Add theme clarification blurb to Realm Settings <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45941">#45941</a> Do not use deprecated test containers in tests <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45944">#45944</a> OTEL: Use suggested 'code.function.name' for span attributes <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45965">#45965</a> [OID4VCI] Revisit and fix OAuthClient.credentialRequest() <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45992">#45992</a> Clarify operator instructions involving Wildcard certificates and OpenShift </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45996">#45996</a> Enforce `LF` line endings on `*.tsx` files with `.gitattributes` </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45999">#45999</a> [OID4VCI] Revisit and fix OAuthClient.credentialOfferUriRequest() <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46001">#46001</a> [OID4VCI] Revisit and fix OAuthClient.credentialOfferRequest() <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46043">#46043</a> Upgrade to Quarkus 3.31.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46055">#46055</a> [OID4VCI] Confine test realm setup to TestCase.configureTestRealm() </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46156">#46156</a> Add node count and next-node selection to LoadBalancer API </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46164">#46164</a> Separate password and OTP brute force protection to prevent OTP bypass attacks by default </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46255">#46255</a> Upgrade to Quarkus 3.32.0.CR1 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46292">#46292</a> Allow to expose WellKnown provider via ServerMetadataResource </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46304">#46304</a> SPIFFE Identity Provider default TTL too low </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46355">#46355</a> [OID4VCI] Add support for CredentialScopeRepresentation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46395">#46395</a> X509 Certificates passed from Traefik PassTlsClientCert middleware broken since 26.5.0 <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46421">#46421</a> Revisit Infinispan session idle and lifetime settings </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46429">#46429</a> Add username to BrokeredIdentityContext created from JWTBearer Grant <code>token-exchange/federated</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46471">#46471</a> Aggregate client-id field for improved Infinispan query </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46494">#46494</a> Allow customizing federated identity lookup in JWTAuthorizationGrantType </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46531">#46531</a> Consider exposing UUID for admin api v2 resources </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46556">#46556</a> For MSSQL Server, set `sendStringParametersAsUnicode` to `false` by default <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46557">#46557</a> Keycloak should check the Unicode setup of the database on startup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46603">#46603</a> Add Database CLI options for TLS encryption for databases </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46617">#46617</a> MCP Documentation for 26.6 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46626">#46626</a> Allow to configure Client Assertion max expiration for Kubernetes Identity Provider </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46627">#46627</a> Allow to configure Client Assertion max expiration for OIDC Identity Provider </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46657">#46657</a> Passwords containing `$$` or `${` patterns are mangled when set via environment variables (SmallRye expression evaluation) <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46671">#46671</a> Allow custom timeouts in DBLockProvider </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46689">#46689</a> Remove user input reflection in Token Introspection error responses <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46693">#46693</a> Group-level deny policies do not block `manage-group-membership` on group members <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46699">#46699</a> CIMD - Performance: Avoid repeated convertContentFilledList() in verifyUri() </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46701">#46701</a> CIMD - Performance: Single-pass HTTP Cache-Control header lookup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46703">#46703</a> CIMD - Performance: Eliminate double URI parsing in ClientIdUriSchemeCondition.applyPolicy() </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46708">#46708</a> CIMD - Performance: Avoid streaming the directive list multipul times </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46711">#46711</a> Upgrade to Quarkus 3.32.1 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46728">#46728</a> Use quarkus properties ahead of keycloak defaults or map from values </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46757">#46757</a> Upgrade to jackson-core 2.21.1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46765">#46765</a> Adding missing question mark </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46781">#46781</a> IdP alias is not clickable in organization's Identity Providers tab <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46796">#46796</a> Document that export is not a backup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46809">#46809</a> Set a default connection timeout for all databases types </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46872">#46872</a> Be more explicit on how to enable OTel Logs and Metrics in Operator <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46874">#46874</a> Be more explicit in using the OTel Logs level <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46890">#46890</a> Upgrade to Quarkus 3.32.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46936">#46936</a> Reduce tightly coupling between client policy contexts and conditions/executors <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46964">#46964</a> Adding more Hungarian translations </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46972">#46972</a> Clarify credentials field availability in GET /admin/realms/{realm}/users documentation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47038">#47038</a> Translation support for UI theme descriptions <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47081">#47081</a> Upgrade to Quarkus 3.32.3 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47130">#47130</a> Upgrade to Quarkus 3.33.0.CR1 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47140">#47140</a> Add CLI option for database connection timeout and provide it into quarkus.datasource.jdbc.login-timeout </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47146">#47146</a> Keycloak: no native option to customize JSON log service.name and service.environment fields <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47163">#47163</a> Enhancement: Password denylist file changes should not require server restart </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47187">#47187</a> Asynchronous server initialization </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47229">#47229</a> Identity Provider redirection via kc_idp_hint in Pushed Authorization Request <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47416">#47416</a> Async startup doesn't be enabled when the health check is not enabled </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47535">#47535</a> Polishing CNPG installation docs </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47667">#47667</a> Update release-notes for CIMD </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/22569">#22569</a> Provide descriptions for default realm-management roles <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/26946">#26946</a> Multiple protocolMappers with the same name. <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/28970">#28970</a> Documention about the default db-schema is ambiguous <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/36593">#36593</a> Built-in authentication flows are not updated for KC 26 <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/37231">#37231</a> Set New Password Multiple Times via Password Reset Function <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38991">#38991</a> [Test framework] Embedded server -> dependency download error when no version is specified <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39127">#39127</a> Incorrect return code with JWT algorithm set to none <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40510">#40510</a> Organization flow do not redirect when credentials exist <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40753">#40753</a> Resource leak: FileInputStream in Util.readProperties(File) is never closed .SAST <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40921">#40921</a> Reject invalid resource IDs in permission creation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41165">#41165</a> Feishu login has been continuously failing as an identity provider <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41630">#41630</a> Warning log message SRCFG01008: The value default has been converted by a Boolean Converter to "false" <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41924">#41924</a> Internal server error after changing Admin UI theme to "base" - An old, persisted problem <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42222">#42222</a> Federation Cache Policy details not shown when editing provider in Keycloak 26.3+ <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42836">#42836</a> Organization selection changes after token refresh <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42839">#42839</a> UserInfo endpoint returns incorrect organization claim <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43198">#43198</a> Operator status patching of keycloak failed <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43201">#43201</a> entity mappings not working on 26.4 <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43356">#43356</a> Keycloak tests framework - issue to identify distribution directory inside ZIP file when version string uses suffix <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43613">#43613</a> case insensitive match on organization identity provider domain - In case 'ANY' option is chosen <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43726">#43726</a> Slow evaluation of client roles with dots for role mapper and others <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43757">#43757</a> Code Examples in Authentication SPI Documentation Don't Match Quickstarts Repository <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43854">#43854</a> OID4VCI credentials have invalid subject id value <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43949">#43949</a> MultivaluedString in mappers is not saved to backend with shown default value <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43991">#43991</a> Keycloak operator - Reconciliation failure <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44099">#44099</a> Out of memory after 3-4 restarts of embedded server <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44100">#44100</a> Issue with starting server results in connection refused exception in test <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44132">#44132</a> Bug -> Keycloak preview feature "scripts" is enabled by default <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44283">#44283</a> Flaky test: org.keycloak.testsuite.federation.ldap.LDAPGroupMapperTest#test06_addingUserToNewKeycloakGroup <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44403">#44403</a> DCR endpoint ignores client's requested token_endpoint_auth_method <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44425">#44425</a> [Keycloak JS CI] Admin UI E2E Firefox failure <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44498">#44498</a> [quick-theme] Logo and Favicon problem <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44574">#44574</a> Unable to find contextual data of type: org.keycloak.models.KeycloakSession <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44598">#44598</a> SAML user created with null username when mapped attribute missing <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44622">#44622</a> OID4VCI functionality should be disabled for the realm when "Verified Credentials" switch is disabled <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44637">#44637</a> Fail to import the realm with OID4VCI enabled <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44670">#44670</a> CredentialEndpoint can be invoked with incorrect access token <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44678">#44678</a> Inconsistent search when using wildcards <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44699">#44699</a> Not able to find key for credential signature if client scope was saved from admin console <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44737">#44737</a> CredentialRequest requires that client scope is assigned as 'Optional' <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44784">#44784</a> link to reset-credentials ignores default locale AND ui_locales <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44803">#44803</a> Unhandled IllegalArgumentException in SAMLRequestParser <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44807">#44807</a> [OID4VCI] Default values are not set for ClientScope <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44819">#44819</a> Missing validation error label on UI when editing a user <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44824">#44824</a> Keycloak retains mapped firstName value and does not nullify it when upstream identity provider stops sending the claim <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44875">#44875</a> [OID4VCI] CredentialSignerException: Proof Type null is not supported for format ldp_vc <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44905">#44905</a> Email is not updated based on upstream IdP email <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44961">#44961</a> Authorization_details added to token-response even when should not be <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45005">#45005</a> [OID4VCI] Revisit and fix /credential_offer_uri endpoint  <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45058">#45058</a> Base theme: "user properties" and "register" required mark is missing the required class <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45069">#45069</a> Base theme: `login-config-totp`, `label`s have hardcoded `control-label` instead of `${properties.kcLabelClass!}` <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45160">#45160</a> NullPointer when using JwsHeader.builder().withx5c(certificate) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45162">#45162</a> Missing icons in v2 keycloak login theme <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45163">#45163</a> Guide refers to no longer existing Docker Registry <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45164">#45164</a> Base theme: `login-config-totp`, buttons are not wrapped in a `kcFormGroupClass` <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45209">#45209</a> [OID4VCI] Issuer metadata contains unwanted 'id' for credential_configurations_supported <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45219">#45219</a> User REST Admin API - count and search returns different amount of users <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45227">#45227</a> Accessibility: Improve authenticator selector for screen readers and keyboard navigation <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45252">#45252</a> `.env.test` overrides values from environment <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45272">#45272</a> EventOptionsTest failing due to missing verifiable_credential options <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45324">#45324</a> Affirmative Aggregated Policies do not evaluate correctly for admin console <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45385">#45385</a> [OID4VCI] No key for id ... and algorithm ... available <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45406">#45406</a> SearchDropdown clear button doesn't reset form fields, URI search broken <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45422">#45422</a> Organizations login leaks IdP aliases when no Organization is resolved (IdP/tenant enumeration) <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45425">#45425</a> OpenApiDistTest fails in CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45428">#45428</a> Admin UI: Wrong redirect for permissions    accessed via resource details <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45446">#45446</a> [OID4VCI] Default value for vc.credential_build_config.hash_algorithm causes _sd_alg to be invalid due to case sensitivity <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45485">#45485</a> [OID4VCI] Inconsistencies in well-known OID4VC metadata (Same metadata for all formats) <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45488">#45488</a> Filename not being displayed during imports <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45501">#45501</a> ConcurrentModificationException in KeycloakProcessor#configureProfile <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45519">#45519</a> User profile Attribute multiselect inputType not working since 26.4.0 <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45522">#45522</a> LoggingDistTest.httpAccessLogNotNamedPattern is not stable <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45539">#45539</a> Avoid using some blacklist/whitelist wording in UI and docs <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45561">#45561</a> NPE in Authorization Evaluation when parentPolicy is null during concurrent authz deletes <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45564">#45564</a> Wrong nesting of semaphore release handling in Argon2 hashing <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45586">#45586</a> Missing help text in Admin UI for adding client policy conditions <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45587">#45587</a> SecureClientUrisExecutor doesn't allow for "+" weborigin <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45606">#45606</a> Document back channel request limitations <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45669">#45669</a> Unable to resolve current project as a dependency to test framework server config <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45694">#45694</a> Unvalidated URL Construction in ResourceAdminManager via Matrix Parameter Injection <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45724">#45724</a> [OID4VCI] Inconsistencies in OID4VCI metadata related to cryptographic bindings and proofs <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45727">#45727</a> Refactor `SessionsResource` for better memory usage and performance <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45733">#45733</a> Admin UI theme logo not displaying from theme properties <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45738">#45738</a> clients-registrations/default GET endpoint does not rotate Registration Access Token as documented <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45740">#45740</a> `client-access-type` condition in Client Policy does not trigger for token request events <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45747">#45747</a> Confusing admin behavior when multiple IDPs in a realm have the same issuer URL <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45748">#45748</a> [OID4VCI] OpenID4VCI User Attribute Mapper does not support nested claims <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45750">#45750</a> Test framework doesn't stop running Keycloak instance if reuse is turned off <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45760">#45760</a> Disabled organisation should not execute invitations <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45812">#45812</a> ROPC: invalid_grant Error Response not RFC Compliant <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45818">#45818</a> There is no save button on the TokenTab <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45829">#45829</a> Useless warning logged when querying credentials for a user in a realm with password history enabled <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45859">#45859</a> [OID4VCI] Duplicate processing of authorization_details from AuthorizationDetailsProcessorManager <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45875">#45875</a> Workflows execution bypasses admin permission boundaries (manage-realm -> realm-admin) <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45877">#45877</a> UiPageProvider components not filtered by implementation in the Admin UI <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45881">#45881</a> Flaky test: org.keycloak.testsuite.oauth.OfflineTokenTest#offlineTokenBrowserFlow <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45888">#45888</a> ServiceMonitor is not created due to missing fields <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45917">#45917</a> LDAP mapper of type "group-ldap-mapper" does not expose "objectGUID" for group in GUID format <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45921">#45921</a> `Config should not be initialized until profile is determined` throw from Maven using embedded Keycloak <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45922">#45922</a> Flaky test: org.keycloak.testsuite.forms.LevelOfAssuranceFlowTest#optionalClaimNotReachedSucceeds <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45924">#45924</a> Make sure disabled organization is ignored when re-authenticating <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45947">#45947</a> Selecting condition type when creating a client policy is too wide <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45971">#45971</a> Paths with spaces are not decoded when trying to discover providers JAR file <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45986">#45986</a> [KEYCLOAK CI] - AuroraDB IT - Run Aurora new database tests on EC2 <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45993">#45993</a> [quarkus-next] Fix build failure due to missing build step ordering constraints <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46006">#46006</a> JpaOrganizationProvider.searchGroupsByName ignores search parameter <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46009">#46009</a> Client sessions pagination does not work <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46010">#46010</a> Missing anti-ID phishing check for getting client <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46015">#46015</a> Duplicate `{client-uuid}` path parameter in OpenAPI spec <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46040">#46040</a> Assign realm users to organization <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46050">#46050</a> AuthorizationServices should prevent org group ids for group policies <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46051">#46051</a> [OIDC4VCI] - Types in JWT_VC <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46075">#46075</a> [quarkus-next] Tests fail due to missing build step ordering constraint on disableHealthCheckBean <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46081">#46081</a> [Keycloak JS CI] `fetchWithError` throwing `NetworkError` <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46084">#46084</a> [quarkus-next] DatasourcesDistTest fails due to Quarkus stdout/stderr capture changes <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46089">#46089</a> Deleting a resource on page 2 shows "No resources found" empty state while resources still exist in Authorization Resources tab <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46095">#46095</a> [quarkus-next] configureResteasy() missing Quarkus build step dependency <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46110">#46110</a> Distribution server sometimes uses wrong pid for started Keycloak server <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46121">#46121</a> Unable to initialize 'jakarta.el.ExpressionFactory' when starting the server in Quarkus' development mode <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46159">#46159</a> Docs: authorization_services/topics/resource-server-default-config.adoc <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46160">#46160</a> Keycloak from `quarkus/tests/junit5` doesn't throw exception when there's a startup failure <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46175">#46175</a> AdminClient in MANAGED_REALM mode has bugs <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46187">#46187</a> [quarkus-next] Update error message for invalid duration in certificate reload test <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46192">#46192</a> Checking non-converted FROM address when sending emails <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46193">#46193</a> [UI Bug] Microsoft/OIDC IdP "Prompt" dropdown saves human-readable label instead of technical value <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46235">#46235</a> Welcome screen URL is not correct with hostname set to url <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46297">#46297</a> [OID4VCI] Attribute did should be added to user profile just if OID4VCI is enabled for the realm </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46314">#46314</a> Bundle issue in account-ui <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46321">#46321</a> [Keycloak CI] Azure and Aurora Migration tests failing <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46322">#46322</a> [Keycloak CI] New database tests fail on Aurora and Azure <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46350">#46350</a> The RestartLoginCookie does not allow for key rotation as it always uses the active key for verification <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46366">#46366</a> Missing `parentId` in the GroupRepresentation of @keycloak/keycloak-admin-client <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46374">#46374</a> [quick-theme] Background is not hot redeployed <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46384">#46384</a> Resource selection not displayed in scope-based permission creation when resource is not in initial results <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46403">#46403</a> Caching or role parsing should be realm specific <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46413">#46413</a> [Admin UI] User's organizations list is delayed/empty until an N+1 cascade of API calls completes <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46445">#46445</a> Org Groups API does not return subGroupCount <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46454">#46454</a> Organization groups not included in user's groups query. <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46455">#46455</a> REST API doesn't allow moving org group to root <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46493">#46493</a> show-config contains log related entries with null values <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46503">#46503</a> Flaky test: org.keycloak.testsuite.webauthn.account.WebAuthnTransportLocaleTest#localizationTransportUSB <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46512">#46512</a> Identity provider display names are not localized in Account Console <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46517">#46517</a> Inconsistent authentication error ordering <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46542">#46542</a> Update dynamic client scope timeout <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46571">#46571</a> NPE when finding an org group by path when Organization feature disabled <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46579">#46579</a> The PR not including arquillian integration tests does not pass GHA Testsuite Deprecation Check <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46606">#46606</a> Admin Console Admin associated roles is not usable for a large number of realms <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46614">#46614</a> Base theme template uses inline styles in delete-account-confirm.ftl <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46628">#46628</a> When renaming the ClientPolicy, added conditions and profiles shouldn't disappear. <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46639">#46639</a> [OID4VCI] Broken issuance due to errnoeous credential_identifier check <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46644">#46644</a> Kiota fails silently when generation fails <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46647">#46647</a> Rfc9440 cert lookup should not treat exceeding the cert length as an error <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46658">#46658</a> SCIM PUT endpoint allows resource modification via body ID override (IDOR) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46667">#46667</a> IntegrationTest sub class @TestSetup called before super class <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46673">#46673</a> Raise minimum maximum number of `poolMaxSize` as value 3 shown in Keycloak example leads to acquisition timeout after switch to JDBC Ping <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46695">#46695</a> CIMD - Config Description Corrections: wildcard instead of regex <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46697">#46697</a> CIMD - typos in comment lines <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46716">#46716</a> UMA permission grant accepts expired ID token claim_token and issues RPT <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46717">#46717</a> UMA permission grant accepts ID token issued to a different client <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46718">#46718</a> UnsupportedOperationException in V1 Token Exchange Audience Validation (FGAPv2 Incompatibility) <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46738">#46738</a> NullPointerException Crash in SessionCodeChecks When Client is Disabled During Authentication Flow <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46745">#46745</a> Enhance network validation for SAML metadata descriptor URLs <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46750">#46750</a> OIDC error responses do not have no-cache headers set (at least not for the userinfo endpoint) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46774">#46774</a> Drawer splitter does not extend full page height in organization groups <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46775">#46775</a> "Duplicate" function does not work correctly for organization groups <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46776">#46776</a> Cannot select a group from search results in "Move to" dialog <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46777">#46777</a> Organization group tree does not show expand toggles for groups with children <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46778">#46778</a> Stale search results persist after clearing search in organization group tree <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46780">#46780</a> Organization group tree search returns flat results instead of hierarchy <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46792">#46792</a> Delete operation does not fire admin event v2 <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46808">#46808</a> Mute noisy "Unable to decode token, payload not found." log <code>adapter/javascript</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46819">#46819</a> ArrayIndexOutOfBoundsException in ArtifactBindingUtils when SAMLart parameter is too short </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46848">#46848</a> NullPointerException in DPoPUtil <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46857">#46857</a> Identity Provider mapper edit form loses ID and Name field values on save <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46860">#46860</a> Cannot run /testsuite anymore - value of org.keycloak.common.Profile.getInstance() is null <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46861">#46861</a> Metadata check: cacheEmbedded.configFile always incompatible because of path <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46883">#46883</a> Flaky test: org.keycloak.testsuite.model.infinispan.EmbeddedInfinispanSplitBrainTest#testLocalCacheClearedOnMergeEvent <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46933">#46933</a> Client-scopes client policy condition not triggered during resource-owner-password-credentials grant request <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46969">#46969</a> Authentication Failure with Mixed-Case Email Domain in Organizations <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46997">#46997</a> Privilege Escalation via silent group resolution fallback in Identity Provider mappers when linked to Organizations <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47002">#47002</a> [quarkus-next] Prometheus rejects user event metrics with inconsistent tag keys <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47025">#47025</a> createCurlContainer method implicitly depends on DockerHub <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47043">#47043</a> Searching for organization groups with `populateHierarchy=true` exposes internal org group <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47045">#47045</a> [OID4VCI] Credential definition must not contain `@context` when not using JSON-LD <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47047">#47047</a> Unused message keys from console based logins <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47051">#47051</a> Search for organization group membership ignores search param <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47055">#47055</a> `Include sub-group users` button does not work for org groups <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47063">#47063</a> NPE when regenerating client secret when client policy with client-updater-context exists <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47080">#47080</a> Do not allow managing invitations if not an invitation of the current organization <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47084">#47084</a> Missing output encoding for organization name in login error messages <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47085">#47085</a> Pin actions/checkout by commit SHA in translation-notify.yml <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47108">#47108</a> Org Groups children API does not return subGroupCount <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47110">#47110</a> LDAP federation configuratation vendor dependent default values not visible in form <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47114">#47114</a> ImmutableAttributeValidator doesn't lowercase emails when checking for changes <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47137">#47137</a> Ensure org group membership checks the org the user is member of <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47139">#47139</a> Performance regression when editing authentication flows after cherry-picking #46654 (realm invalidation triggers expensive role reload) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47157">#47157</a> Composite client role mappings endpoint is slow and degrades under concurrency with many client roles <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47162">#47162</a> Impersonation via Token Exchange fails after upgrade to KC 26.5 (form 26.3): java.lang.UnsupportedOperationException: Not supported in V2 	at org.keycloak.services.resources.admin.fgap.ClientPermissionsV2.canExchangeTo( <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47164">#47164</a> New test framework DisabledForServers annotation does not work <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47201">#47201</a> Env var default gets cut of at {} replacement <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47203">#47203</a> [OID4VCI] Small inconsistencies in some events <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47221">#47221</a> Kiota generate client in calls github <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47251">#47251</a> [OID4VCI] Reduce log volume in CredentialScopeModelUtils <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47271">#47271</a> Use of java.util.Random / Math.random() in OID4VC Nonce and Time Claim Generation <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47321">#47321</a> [KEYCLOAK CI] - Account UI - unknown_error thrown by NetworkError <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47332">#47332</a> Missing release notes entry for OpenTelemetry span attributes location change <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47379">#47379</a> RetryConfig is ignored <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47398">#47398</a> When adding a ClientProfile the Save button functionality is inconsistent <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47412">#47412</a> Typos in docs: OpenTelementry <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47418">#47418</a> Agroal: Login timeout should be smaller than acquisition timeout <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47427">#47427</a> New link error in documentation to facebook <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47444">#47444</a> Inaccuracies in client federation documentation and tooltips <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47452">#47452</a> Deployed Javascript policy description not displayed in the Keycloak console <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47454">#47454</a> Workflows editor uses proportional font instead of monospace <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47473">#47473</a> [quarkus-next] Fix operator controller stalling after JOSDK 5.3.0 event filtering upgrade <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47495">#47495</a> JavaKeystoreKeyProvider generates a new random KID for symmetric keys (HMAC) on every restart or config change <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47536">#47536</a> SCIM Authorization Bypass in User Group Management <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47544">#47544</a> NullPointerException in OID4VCMapper when mapper configuration is missing or empty <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47572">#47572</a> Possible NPE in DefaultKeycloakSession.getComponentProvider() <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47587">#47587</a> [Operator CI] - Test remote - Waiting for more replicas timeout </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47646">#47646</a> Both Clusterless and Volatile-Session suites contains reference to removed test file. <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47675">#47675</a> LDAP Federation:  time of the password change is not being read correctly for "389 DS/RHDS" ldap backend <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47685">#47685</a> NPE when using HttpClient and enabled tracing <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47708">#47708</a> Failing test testNoConfigNoServerShowsV2Hint on Windows <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47720">#47720</a> Release nightly build for API docs is broken <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47753">#47753</a> Decorating LDAP user profile throws NPE preventing login <code>ldap</code></li>
</ul>

</div>

### 26.5.7 - 2026-04-02
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.7

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45493">#45493</a> CVE-2025-14083 keycloak-server: Keycloak: Improper Access Control in Admin REST API leads to information disclosure <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45569">#45569</a> CVE-2026-1002 - io.vertx/vertx-core: static handler component cache can be manipulated to deny the access to static files </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47069">#47069</a> CVE-2026-3429 Improper Access Control for LoA During Credential Deletion <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47716">#47716</a> CVE-2026-4634 Keycloak Application-Level DoS via Scope Processing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47717">#47717</a> CVE-2026-4636 UMA Policy Resource Injection Allows Unauthorized Cross-User Permission Grants </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47718">#47718</a> CVE-2026-3872 Redirect URI validation bypass via ..;/ path traversal in OIDC auth endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/47719">#47719</a> CVE-2026-4282 Privilege escalation via forged authorization codes due to SingleUseObjectProvider isolation flaw </li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/46631">#46631</a> Upgrade to Quarkus 3.27.3 <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45204">#45204</a> Call without Host header throws uncaught error <code>core</code></li>
</ul>

</div>

### 26.5.6 - 2026-03-19
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.6

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45645">#45645</a> CVE-2026-1180 - Blind Server-Side Request Forgery (SSRF) in Keycloak OIDC Dynamic Client Registration via jwks_uri <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45647">#45647</a> CVE-2026-1035 - Keycloak Refresh Token Reuse Bypass via TOCTOU Race Condition <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45650">#45650</a> CVE-2025-14777 - Keycloak IDOR in realm client creating/deleting </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45653">#45653</a> CVE-2025-14082 keycloak-server: Keycloak Admin REST API: Improper Access Control leads to sensitive role metadata information disclosure </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46719">#46719</a> CVE-2026-3121 - Keycloak: Privilege escalation via manage-clients permission </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46723">#46723</a> CVE-2026-3190 - Information Disclosure via improper role enforcement in UMA 2.0 Protection API <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46922">#46922</a> CVE-2026-3911 Keycloak: Information disclosure of disabled user attributes via administrative endpoint <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47062">#47062</a> CVE-2026-2366 Authorization Bypass: Unprivileged tokens can enumerate user organization memberships <code>organizations</code></li>
</ul>





<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45889">#45889</a> Federated user disabled when external DB unavailable, never re-enabled <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46239">#46239</a> AUTH_SESSION_ID cookie reuse causes cross-user session contamination on re-authentication <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46296">#46296</a> UsersResource.search briefRepresentation started to return user attributes <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46379">#46379</a> Unexpected error when logging out with offline session and external IDP <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46459">#46459</a> Operator-built DB config: targetServerType=primary not applied / connection validation not working after master-replica failover (26.5.0) <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46588">#46588</a> Partial LDAP sync duration does not follow the defined value in user federation <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46605">#46605</a> 26.5.4 startup regression with many realms: RealmCacheSession.prepareCachedRealm() scans master admin role composites per realm (O(N²)) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46656">#46656</a> Em-Hyphens in SPI options on cache configuration page <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46663">#46663</a>  JGroups bind port configuration ignored when --cache-embedded-network-bind-port set <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46669">#46669</a> SPIFFE Client assertion throws a NullPointerException if no client is found <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/47079">#47079</a> Do not allow fetching organizations of a member if not a member of the current organization <code>organizations</code></li>
</ul>

</div>

### 26.5.5 - 2026-03-05
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.5

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/46909">#46909</a> CVE-2026-3047 SAML broker: Authentication bypass due to disabled SAML client completing IdP-initiated login </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46910">#46910</a> CVE-2026-3009 Improper Enforcement of Disabled Identity Provider in IdentityBrokerService </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46911">#46911</a> CVE-2026-2603 Disabled SAML IdP still allows IdP-initiated broker login </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46912">#46912</a> CVE-2026-2092 saml broker encrypted assertion injection </li>
</ul>






</div>

### 26.5.4 - 2026-02-20
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.4

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45646">#45646</a> CVE-2026-1190 - Keycloak SAML brokering: Response delay due to unchecked NotOnOrAfter in SubjectConfirmationData <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45649">#45649</a> CVE-2026-0707: Keycloak Authorization Header Parsing Leading to Potential Security Control Bypass </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45776">#45776</a> CVE-2025-5416 keycloak-core: Keycloak Environment Information </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46372">#46372</a> CVE-2026-2575 - Denial of Service due to excessive SAMLRequest decompression <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46462">#46462</a> CVE-2026-2733 Missing Check on Disabled Client for Docker Registry Protocol </li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/46090">#46090</a> New key affinity for session ids </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44488">#44488</a> "Update email" AIA: "Back to Application" URL invokes OIDC callback with missing parameters <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45065">#45065</a> Client deletion timeout due to large number of client roles <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45680">#45680</a> auth_mellon (SAML) authentication fails after upgrade to 26.5.1 (from 26.4.6) <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45728">#45728</a> Information Disclosure of Client Secret on Unauthenticated Config Endpoint <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45874">#45874</a> Disabled organizations still resolve in organization‑aware login flows <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45966">#45966</a> KeycloakRealmImport: Realm created in DB but not visible in Admin Console until restart <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45980">#45980</a> Keycloak cluster with 3 nodes and jdbc-ping stack fails to rejoin after temporary network partition <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46100">#46100</a> Makes Database Query on Every Login Page Load Instead of Using Cache <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46150">#46150</a> Move upgrading note for SAML to 26.5.4 <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46178">#46178</a> Regression: cannot authenticate in keycloak-admin-client <code>adapter/javascript</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46290">#46290</a> Incorrect code used error, leading to "400 / Code already used" during Infinispan state transfers <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46303">#46303</a> JWT Authorization Grant: Always getting “Token was issued too far in the past to be used now” for EntraID issued tokens <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/46312">#46312</a> io.fabric8:docker-maven-plugin:0.40.3:start failed: Cannot invoke "com.google.gson.JsonElement.isJsonNull()" because the return value of "com.google.gson.JsonObject.get(String)" is null <code>ci</code></li>
</ul>

</div>

### 26.5.3 - 2026-02-10
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.3

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/46144">#46144</a> CVE-2026-1609 Disabled users can still obtain tokens via JWT Authorization Grant </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46145">#46145</a> CVE-2026-1529 Forged invitation JWT enables cross-organization self-registration </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46146">#46146</a> CVE-2026-1486 Logic Bypass in JWT Authorization Grant Allows Authentication via Disabled Identity Providers </li>
<li><a href="https://github.com/keycloak/keycloak/issues/46147">#46147</a> CVE-2025-14778 Incorrect ownership checks in /uma-policy/ </li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/45892">#45892</a> Upgrade minikube for CI tests <code>operator</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44379">#44379</a> Node.js admin client does not refresh tokens <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45459">#45459</a> k8s multiple restart (oomkilled) in v26.5.0-0 during startup because of RAM <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45662">#45662</a> Increase in startup memory consumption in post 26.5 versions <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45677">#45677</a> Hibernate Validator is enabled by default when not used <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45708">#45708</a> Unpexted value '' in mixed-cluster-compatibility-tests <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45745">#45745</a> mixed-cluster-compatibility-tests fail due to incorrectly masked content in 26.5 branch <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45755">#45755</a> Broken YAML indentation in operator rolling updates doc <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45780">#45780</a> Remove fatal log messages from `ConsistentHash` </li>
</ul>

</div>

### 26.5.2 - 2026-01-23
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.2

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44994">#44994</a> CVE-2025-67735 - netty-codec-http: Request Smuggling via CRLF Injection <code>dependencies</code></li>
</ul>




<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/43443">#43443</a> Keycloak should warn when ISPN or JGROUPS is running in debug level logging </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45498">#45498</a> Ignore OpenAPI artifacts when disabled <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44785">#44785</a> Can not get through SSO login if using a custom attribute with default value <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45015">#45015</a> Deadlock in Infinispan virtual threads <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45250">#45250</a> IDToken contains duplicate address claims <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45333">#45333</a> User admin events don't show role, group mapping, reset password like events <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45396">#45396</a> Database Migration fails when updating to 26.5.0 on MS SQL <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45415">#45415</a> cache-remote-host becomes mandatory at build time when using clusterless feature <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45417">#45417</a> Unmanaged Attributes Type (Only administrators can view) allows admin API to set Unmanaged Attributes <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45474">#45474</a> Admin REST API document is not up to date <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45526">#45526</a> Regression (26.5.1): Organizations domain resolution fails on MariaDB/MySQL due to ORG/ORG_DOMAIN collation mismatch <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45533">#45533</a> Keycloak should not allow matrix parameters in URLs as we don't use them <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45570">#45570</a> CVE-2025-66560 - io.quarkus/quarkus-rest: Quarkus REST Worker Thread Exhaustion Vulnerability </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45584">#45584</a> Keycloak supported specs should list DPoP as supported <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45590">#45590</a> OIDCIdentityProviderConfig issuer configuration <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45597">#45597</a> Possible mismatch of charset/collation between columns on mysql/mariadb <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45651">#45651</a> CVE-2025-14559 keycloak-services: Keycloak keycloak-services: Business logic flaw allows unauthorized token issuance for disabled users </li>
</ul>

</div>

### 26.5.1 - 2026-01-14
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.1

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>





<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44863">#44863</a> x-robots HTTP header missing for static Keycloak resources, and REST endpoint responses </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45009">#45009</a> Performance improvement: Missing indexes on BROKER_LINK table columns </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45182">#45182</a> Allow full managing of realms from master realm without global admin role </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/43975">#43975</a> Test Framework -> Embedded server -> Maven execution failure: Failed to read script file from: scripts/default-policy.js <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44371">#44371</a> 403 Forbidden when assigning realm-management client roles despite FGAP disabled (regression in 26.4.0+) <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44417">#44417</a> Security issue with Organization feature exposes and fills the account name automatically in user/password form <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44783">#44783</a> Create Realm button is missing when user has create-realm role <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44860">#44860</a> Admin UI: slow response time listing second user page <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45003">#45003</a> Bug in JWTClientAuthenticator and JWTClientSecretAuthenticator causes NPE <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45093">#45093</a> Enable visibility of Role Mapping tab for users with view-users role <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45107">#45107</a> Failed upgrade to 26.4.7 - sql generated for manual database upgrade contains invalid statements <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45116">#45116</a> Realm-level admininistrators can no longer use Admin Console since 26.3.0 (UI fails to render) <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45185">#45185</a> ExternalLinkTest fails due to missing _adding_context_for_log_messages anchor <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45226">#45226</a> Failure when decrypting SAML Response since 26.5.0 <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45239">#45239</a> Upgrade to 26.5.0 failing due to FK_ORG_INVITATION_ORG constraint <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45257">#45257</a> Creating IdentityProvider with latest java admin-client may fail against Keycloak server 26.4 or older <code>admin/client-java</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45307">#45307</a> UI Bug: WebAuthn passkey list is broken in keycloak v2 theme <code>login/ui</code></li>
</ul>

</div>

### 26.5.0 - 2026-01-06
Source: https://github.com/keycloak/keycloak/releases/tag/26.5.0

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release features new capabilities for users and administrators of Keycloak. The highlights of this release are:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Workflows to automate administrative tasks and process within a realm.</p>
</li>
<li>
<p>JWT Authorization Grants, our recommended alternative to external to internal token exchange.</p>
</li>
<li>
<p>Guide for using Keycloak as an authorization server for Model Context Protocol (MCP) servers.</p>
</li>
<li>
<p>Authenticating clients with Kubernetes service account tokens to avoid static client secrets.</p>
</li>
<li>
<p>OpenTelemetry support for metrics and logging, combining all observability information in this popular standard.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Read on to learn more about each new feature. If you are upgrading from a previous release, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">review also the changes listed in the upgrading guide</a>.</p>
</div>
<div class="sect2">
<h3 id="_security_and_standards">Security and Standards</h3>
<div class="sect3">
<h4 id="_jwt_authorization_grant_preview">JWT Authorization Grant (preview)</h4>
<div class="paragraph">
<p>Keycloak 26.5 introduces a new feature called JWT Authorization Grant, which adds support for <a href="https://datatracker.ietf.org/doc/html/rfc7523">RFC 7523</a> to use external signed JWT assertions to request OAuth 2.0 access tokens.</p>
</div>
<div class="paragraph">
<p>To accept signed JWT assertions, a trust relationship must be established between the external provider and Keycloak. This trust relationship can be configured through an identity provider in a dedicated section of the OpenID Connect v1.0 identity provider, or through the new JWT Authorization Grant identity provider.</p>
</div>
<div class="paragraph">
<p>JWT Authorization Grant is recommended as an alternative to <a href="https://www.keycloak.org/securing-apps/token-exchange#_external-token-to-internal-token-exchange">External to internal token exchange V1</a>.
This feature is in preview, and additional details are available in the <a href="https://www.keycloak.org/securing-apps/jwt-authorization-grant">dedicated documentation</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_using_keycloak_as_an_authorization_server_for_model_context_protocol_mcp_servers">Using Keycloak as an authorization server for Model Context Protocol (MCP) servers</h4>
<div class="paragraph">
<p>Using Keycloak as an authorization server for Model Context Protocol (MCP) servers is becoming popular, so this release ships additional documentation on how to do this.</p>
</div>
<div class="paragraph">
<p>See <a href="https://www.keycloak.org/securing-apps/mcp-authz-server">Integrating with Model Context Protocol (MCP)</a> for the new guide.</p>
</div>
<div class="paragraph">
<p>Many thanks to <a href="https://github.com/tnorimat">Takashi Norimatsu</a> for the contribution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_cors_enhancements">CORS enhancements</h4>
<div class="paragraph">
<p>CORS (Cross Origin Resource Sharing) is a browser security feature that controls how web pages on one domain can request resources from a different domain.</p>
</div>
<div class="paragraph">
<p>For the OpenID Connect Dynamic Client Registration, you can now specify which CORS headers are allowed via the client registration access policies.</p>
</div>
<div class="paragraph">
<p>For the overall CORS configuration, you can now allow environment specific headers to be allowed using the SPI option <code>spi-cors--default--allowed-headers</code>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_logout_confirmation_page">Logout confirmation page</h4>
<div class="paragraph">
<p>The client logout configuration now includes an option to show a logout confirmation page. When enabled, users will see a &#8220;You are logged out&#8221; confirmation page upon successful logout.</p>
</div>
<div class="paragraph">
<p>Many thanks to <a href="https://github.com/slaskawi">Sebastian Łaskawiec</a> for the contribution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_hiding_openid_connect_scopes_from_the_discovery_endpoint">Hiding OpenID Connect scopes from the discovery endpoint</h4>
<div class="paragraph">
<p>Previously, all scopes of an OpenID Connect client were advertised in the discovery endpoint.</p>
</div>
<div class="paragraph">
<p>In some situation you might want to avoid it, as the calling client, for example, an MCP server might not support it, or you might want to hide some scopes for preventing their discovery via public APIs.</p>
</div>
<div class="paragraph">
<p>You can now prevent this by disabling <strong>Include in OpenID Provider Metadata</strong>.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_administration">Administration</h3>
<div class="sect3">
<h4 id="_workflows_preview">Workflows (preview)</h4>
<div class="paragraph">
<p>Keycloak introduces a new preview feature called Workflows, which allows administrators to
automate administrative tasks and process within a realm, introducing a key capability for Identity Governance and Administration (IGA).</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/docs/26.5.0/server_admin/#_managing_workflows">Server Administration Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_federated_client_authentication_preview">Federated client authentication (preview)</h4>
<div class="paragraph">
<p>Federated client authentication remains preview due to receiving a number of enhancements and fixes.</p>
</div>
<div class="paragraph">
<p>There is now preview support to use Kubernetes service accounts tokens as credentials for clients, which avoids static secrets for OpenID Connect clients.</p>
</div>
<div class="paragraph">
<p>See <a href="https://www.keycloak.org/docs/latest/server_admin/index.html#_identity_broker_kubernetes">Kubernetes identity providers</a> in the Server Administration Guide for details.</p>
</div>
</div>
<div class="sect3">
<h4 id="_organization_invitation_management">Organization invitation management</h4>
<div class="paragraph">
<p>Organization administrators can now manage organization invitations through both the Admin Console and REST API:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>View all sent invitations with their current status (Pending, Expired)</p>
</li>
<li>
<p>Resend pending invitations to recipients</p>
</li>
<li>
<p>Delete invitation records from the system</p>
</li>
<li>
<p>Filter invitations by status for easier management</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>All invitations are now persistently stored in the database, providing better tracking and management capabilities.</p>
</div>
<div class="paragraph">
<p>The invitation management features are available in the <strong>Invitations</strong> tab when managing an organization in the Admin Console, and through the Organizations REST API endpoints under <code>/admin/realms/{realm}/orgs/{orgId}/invitations</code>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_event_user_session_deleted">New event <code>USER_SESSION_DELETED</code></h4>
<div class="paragraph">
<p>For each expired user session there is a new user event <code>USER_SESSION_DELETED</code> fired.
This event is published approximately 3-10 minutes after the session has expired depending on job scheduling and load on the system.
By default, this event is not persisted.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_configuring_and_running">Configuring and Running</h3>
<div class="sect3">
<h4 id="_containers_for_powerpc_64_bit_little_endian_architecture">Containers for PowerPC 64-bit Little Endian architecture</h4>
<div class="paragraph">
<p>The containers for both the Keycloak and its operator are not available as well for the PowerPC 64-bit Little Endian (ppc64le) architecture. This is in addition to the existing amd64 and arm64.</p>
</div>
<div class="paragraph">
<p>We expect this to allow users to optimize their usage of open hardware and power consumption.</p>
</div>
</div>
<div class="sect3">
<h4 id="_improved_server_response_times">Improved server response times</h4>
<div class="paragraph">
<p>Authentication, user, and client sessions are now created on the respective Keycloak node and avoid extra remote calls to neighbors when reading or writing them to the embedded caches.
When you have sticky sessions enabled in your loadbalancer, you will benefit from this feature automatically, and you should see reduced response times when authenticating users.</p>
</div>
<div class="paragraph">
<p>Expired user sessions are now deleted from the database in small batches, instead of issuing a delete statements that affects the whole table.
This should allow for better response times when there are a lot of sessions in the table.</p>
</div>
</div>
<div class="sect3">
<h4 id="_enhanced_http_performance_preview">Enhanced HTTP performance (preview)</h4>
<div class="paragraph">
<p>You can now enable a more efficient way to handle JSON data in the HTTP layer.
This change increases throughput by ~5%, stabilizes response times, and reduces system resource usage.</p>
</div>
<div class="paragraph">
<p>In order to apply it, you need to explicitly enable the feature <code>http-optimized-serializers</code>.</p>
</div>
<div class="admonitionblock note">
<table>
<tr>
<td class="icon">
<div class="title">Note</div>
</td>
<td class="content">
This feature is <strong>preview</strong>.
We gather more feedback about potential issues in <a href="https://github.com/keycloak/keycloak/discussions/43484">this discussion</a>. We appreciate any feedback.
</td>
</tr>
</table>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/server/configuration-production">Configuring Keycloak for production</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_configure_retry_behavior_for_outgoing_http_requests">Configure retry behavior for outgoing HTTP requests</h4>
<div class="paragraph">
<p>Keycloak has now more flexibility how to configure retrying of outgoing HTTP requests. This is useful for handling transient network errors or temporary unavailability
of the service where Keycloak needs to send HTTP request. Retry behavior is disabled by default and must be explicitly enabled.
More details are available in the <a href="https://www.keycloak.org/server/outgoinghttp">Outgoing HTTP requests documentation</a>.</p>
</div>
<div class="paragraph">
<p>Many thanks to <a href="https://github.com/chance-coleman">Chance Coleman</a> for the contribution.</p>
</div>
</div>
<div class="sect3">
<h4 id="_enabledisable_features_via_a_single_option">Enable/disable features via a single option</h4>
<div class="paragraph">
<p>You can now enable or disable individual features using the <code>feature-&lt;name&gt;</code> option (like <code>feature-spiffe=enabled</code>).</p>
</div>
<div class="paragraph">
<p>This provides a more fine-grained way to manage features and eliminates the need to maintain long lists of enabled or disabled features.</p>
</div>
<div class="paragraph">
<p>The <code>feature-&lt;name&gt;</code> option takes precedence over both <code>features</code> and <code>features-disabled</code>.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/server/features">Enabling and disabling features</a> guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_client_certificate_lookup_compliant_with_rfc_9440">Client certificate lookup compliant with RFC 9440</h4>
<div class="paragraph">
<p>You can now use a new client certificate lookup provider that is compliant with <a href="https://datatracker.ietf.org/doc/html/rfc9440">RFC 9440</a>.
This enables native support e.g. for Caddy and other reverse proxies that follow the RFC.
For details, navigate to <a href="https://www.keycloak.org/server/reverseproxy#_enabling_client_certificate_lookup">Enabling Client Certificate Lookup</a> section of the documentation.</p>
</div>
</div>
<div class="sect3">
<h4 id="_running_keycloak_as_a_windows_service">Running Keycloak as a Windows service</h4>
<div class="paragraph">
<p>Keycloak can now be installed and run as a Windows service using Apache Commons Daemon (Procrun). The new <code>tools windows-service</code> CLI subcommand simplifies service installation and uninstallation.</p>
</div>
<div class="paragraph">
<p>The service runs <code>kc.bat start</code> as an external process, ensuring all environment variables and configuration files are respected. This provides seamless integration with the Windows Services management console and enables automatic startup on system boot without requiring a user to be logged on.</p>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/server/windows-service">Running Keycloak as a Windows Service</a> guide.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_observability">Observability</h3>
<div class="sect3">
<h4 id="_opentelemetry_enhancements">OpenTelemetry enhancements</h4>
<div class="sect4">
<h5 id="_opentelemetry_logs_preview">OpenTelemetry Logs (preview)</h5>
<div class="paragraph">
<p>Keycloak now supports exporting logs to OpenTelemetry collectors, enabling centralized log management.
This preview feature allows you to export Keycloak logs to any OpenTelemetry-compatible backend and use the same OpenTelemetry collector for logs, metrics and traces.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/observability/telemetry">Centralize your observability stack with OpenTelemetry</a> guide.</p>
</div>
</div>
<div class="sect4">
<h5 id="_opentelemetry_metrics_experimental">OpenTelemetry Metrics (experimental)</h5>
<div class="paragraph">
<p>Keycloak now provides the experimental support for exporting metrics to OpenTelemetry collectors by using the <a href="https://quarkus.io/guides/telemetry-micrometer-to-opentelemetry">Micrometer-to-OpenTelemetry bridge</a>.
This experimental feature allows you to export Keycloak metrics to any OpenTelemetry-compatible backend and use the same OpenTelemetry collector for logs, metrics and traces.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/observability/telemetry">Centralize your observability stack with OpenTelemetry</a> guide.</p>
</div>
</div>
<div class="sect4">
<h5 id="_export_traces_with_custom_request_headers">Export traces with custom request headers</h5>
<div class="paragraph">
<p>It is now possible to set request headers for exporting traces via OpenTelemetry Protocol (OTLP).
It is mainly useful for providing tokens in the request.</p>
</div>
<div class="paragraph">
<p>You can specify these headers via the <code>tracing-header-&lt;header&gt;</code> wildcard option, accepting any custom header name.</p>
</div>
<div class="paragraph">
<p>For more details, see the  <a href="https://www.keycloak.org/observability/tracing">Root cause analysis with tracing</a> guide.</p>
</div>
</div>
</div>
<div class="sect3">
<h4 id="_mdc_logging_feature_supported">MDC Logging feature (supported)</h4>
<div class="paragraph">
<p>The <code>log-mdc:v1</code> feature has been promoted from a preview feature to a supported feature.</p>
</div>
<div class="paragraph">
<p>MDC enables Keycloak to enrich log entries with contextual information such as realm, client, user ID and IP address, significantly improving debugging and observability.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/server/logging#_adding_context_for_log_messages">Adding context for log messages</a> guide.</p>
</div>
</div>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>


<h3>Deprecated features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44121">#44121</a> Deprecate Fine-Grained Admin Permissions v1 <code>admin/fine-grained-permissions</code></li>
</ul>

<h3>Removed features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/42905">#42905</a> Remove PostgreSQL 13.x support </li>
</ul>

<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/20761">#20761</a> Support Caddy as a Reverse Proxy Provider for Client Certificate Authentication <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/37704">#37704</a> Support for running Keycloak as a Windows Service </li>
<li><a href="https://github.com/keycloak/keycloak/issues/38809">#38809</a> Feature Request: Track Pending Organization Invitations in Keycloak Admin Console </li>
<li><a href="https://github.com/keycloak/keycloak/issues/39221">#39221</a> Admin API v2: Blueprint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41261">#41261</a> OpenTelemetry Support <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42482">#42482</a> Possibility to backchannel logout the clients belonging to a specific user session </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42912">#42912</a> Containers for ppc64le </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43020">#43020</a> Secure Client-Initiated Renegotiation - disable by default <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43106">#43106</a> Expose scheduled tasks and start time </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44312">#44312</a> Add support to use `kcw` with remote test server <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44458">#44458</a> Expose a configuration option to always display a logout confirmation screen </li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/8863">#8863</a> Add CORS support to OIDC dynamic client registration endpoints </li>
<li><a href="https://github.com/keycloak/keycloak/issues/10388">#10388</a> Allow to hide client scopes from scopes_supported in discovery endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/12682">#12682</a> Allow CORS Access-Control-Allow-Headers customization <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/14509">#14509</a> Allow configuration for SMTP timeouts via configuration </li>
<li><a href="https://github.com/keycloak/keycloak/issues/15502">#15502</a> Ability to remove offline_access tokens from the Account Management client and/or Admin interface <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17268">#17268</a> [KC 20+] Obsolete/wrong documentation about service accounts?  </li>
<li><a href="https://github.com/keycloak/keycloak/issues/22938">#22938</a> Fine-grained admin permission client manage does not work for an Authorization enabled client <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/33009">#33009</a> Delete Client and role's admin event doesn't have representation while other delete entities have the representation <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/33146">#33146</a> Prevent users configuring max-count=-1 for caches with a default upper-bound <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35836">#35836</a> SMTP Timeout Override </li>
<li><a href="https://github.com/keycloak/keycloak/issues/38843">#38843</a> Set `automountServiceAccountToken: false` on Keycloak pods <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39881">#39881</a> Picture of the token-exchange flow in the documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40799">#40799</a> Provide a way to add custom labels to Realm Import job of Keycloak operator </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41006">#41006</a> [OTel] Micrometer to OpenTelemetry bridge support for metrics <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41007">#41007</a> Including OTLP headers for authorization </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41019">#41019</a> Validate client session session timeout and lifetime settings on edit <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41205">#41205</a> Make MDC logging supported </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41263">#41263</a> [OTel] Provide general options for telemetry settings <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41264">#41264</a> [OTel] Introduce preview support for OpenTelemetry Logs <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41425">#41425</a> Add more fields to the Welcome Page </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42124">#42124</a> Add operation to cancel a workflow execution for a resource </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42223">#42223</a> Create a LocalCacheProvider SPI </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42386">#42386</a> [RLM] Review the action execution thread model </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42401">#42401</a> Add configurable retry logic for OCSP certificate validation checks <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42445">#42445</a> Default to log color enabled </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42446">#42446</a> Make picocli auto color match the quarkus logic </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42618">#42618</a> [RLM] - Allow updating workflow conditions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42644">#42644</a> No longer able to set a Keycloak Admin Client timeout <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42687">#42687</a> [RLM] - Ability to define workflows with YAML </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42694">#42694</a> Workflows: review test coverage <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42695">#42695</a> Workflows: Add OpenAPI annotations to all API methods </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42696">#42696</a> [RLM] Review implemented conditions and add toPredicate implementation </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42704">#42704</a> SELECT COUNT(*) FROM called multiple times for an index creation <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42715">#42715</a> incorrect flow with login_hint specified for user in org email domain <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42776">#42776</a> Session cache affinity </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42835">#42835</a> Make API endpoint linkable in documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42910">#42910</a> [RLM] - Restarting a workflow for a resource based on the step chain <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42911">#42911</a> [RLM] - Canceling workflows for a given resources when a new event is triggered </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42913">#42913</a> [RLM] - Allow using time-based tokens when setting fields that expect a period or time </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42917">#42917</a> Chore: Add missing translations for Korean (ko) </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42945">#42945</a> [PERF] Jackson reflection-free serialization/deserialization <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42961">#42961</a> [RLM] - Cache expressions using as a component note </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42990">#42990</a> Hide read-only email attribute in update profile context with update email enabled <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42991">#42991</a> Final review and update for UPDATE_EMAIL documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43015">#43015</a> Log FIPS provider using info debug level </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43076">#43076</a> Add rate limiter for sending verification emails in context of update email </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43125">#43125</a> Divide logging guide to sub-guides for every log handler <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43137">#43137</a> [RLM] Review naming of events to be in the past tense <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43156">#43156</a> [Docs] Warn users about printing headers in HTTP access logs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43183">#43183</a> Relax CORS policy on credential offer endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43214">#43214</a> [OID4VC] Ensure authorization_details from PAR requests are properly returned in token responses for conformace tests <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43256">#43256</a> Expiry event for user sessions and timely DB removal of sessions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43351">#43351</a> Make pending email verification attribute removable by admin <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43357">#43357</a> JDBC_PING should publish its physical address on startup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43360">#43360</a> Add the user session in the session context when it is validated or created </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43362">#43362</a> Reduce the number entity manager flushes when creating a realm </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43365">#43365</a> When reading events for the database, read them read-only </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43421">#43421</a> All config formatting for list options could be improved </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43450">#43450</a> Workflows UI needs to implement authorization <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43456">#43456</a> Run time comparisons in SD-JWT and SD-JWT VP verification with account of possible clock skew </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43466">#43466</a> Picocli refinements </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43509">#43509</a> Role authorization for workflows. <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43512">#43512</a> Export default routes from npm UI packages </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43536">#43536</a> Remove need to specify workflow condition parameter in double quotes <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43537">#43537</a> Fix inconsistencies in workflow condition evaluation <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43538">#43538</a> Ensure delete-user step doesn't trigger removal of federated user from federation provider <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43541">#43541</a> Ability to enable/disable feature via single property </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43559">#43559</a> Add validation for Workflwow, Condition and Steps fields <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43604">#43604</a> Warn or error on duplicate options <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43611">#43611</a> Allow non-optimized start to run without a separate vm launch </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43643">#43643</a> Upgrade to Quarkus 3.27.1 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43650">#43650</a> SPIFFE should support OIDC JWK endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43660">#43660</a> Add operation to retrieve the workflows that are currently active for a resource <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43661">#43661</a> Allow groups to be referenced by path in workflow conditions <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43665">#43665</a> Workflows UI must allow for definition of workflows using YAML <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43666">#43666</a> Admin client should be able to handle YAML payloads for workflows <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43694">#43694</a> Avoid using UserCredentialManager from user storage extensions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43715">#43715</a> Provide a way to evaluate event properties when matching events to workflows <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43777">#43777</a> Add missing secret warning status </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43801">#43801</a> [OID4VCI] Handling KeyAttestationRequired properly <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43802">#43802</a> Add autofocus property to  "Sign in with passkey" button in keycloak.v2 login theme. </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43843">#43843</a> [Login UI v2] Configurable Password Visibility-Toggle Icons </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43912">#43912</a> Store workflows YAML definition as a blob <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43931">#43931</a> Downscoping for standard token exchange <code>token-exchange/standard</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44005">#44005</a> Improve error message for the HTTPS material loading <code>observability</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44164">#44164</a> Add pagination and search by name capabilities to the workflows endpoint <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44183">#44183</a> Allow UI to retrieve Workflow definitions without their ids <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44266">#44266</a> Provide additional benchmarks for more than 100k users </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44274">#44274</a> Keycloak compatibility with PostgreSQL 18 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44296">#44296</a> Avoid un-escaped strings in the login templates for HTML entities <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44396">#44396</a> Ignore null values when serializing workflows using YAML <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44494">#44494</a> Support EDB 18 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44500">#44500</a> HttpClient provider should allow connectionRequestTimeout to be settable </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44518">#44518</a> Disable state transfer for session caches when persistent sessions are enabled </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44548">#44548</a> Add MariaDB to MySQL description and specify SQL to support UTF-8 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44571">#44571</a> MCP Documentation for 26.5 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44611">#44611</a> Document recommended transaction isolation level for MS SQL in guides and warn if wrong level is detected on startup </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44621">#44621</a> [OID4VCI] Realign naming of attribute configuring algorithms for credential signing <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44634">#44634</a> Enhance health check docs </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44645">#44645</a> Improve workflow concurrency settings to allow cancelling a workflow based on an event <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44708">#44708</a> Improvements to the notify step <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44736">#44736</a> Fix OID4VCI Wallet Interoperability Issues (Draft 15 Compatibility & Metadata Compliance) <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44753">#44753</a> Avoid using HTML in backend messages in the login theme </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44787">#44787</a> Avoid flushing user information in batch mode </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44789">#44789</a> Allow restarting the step chain at a specific position <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44801">#44801</a> Infinispan: LoginFailures entries should expire </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44842">#44842</a> Publish an event for logging out a single session or all sessions or all sessions via the Account Console <code>events</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44843">#44843</a> Publish an event when the UserSessionLImitsAuthenticator terminates an older session <code>events</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44865">#44865</a> Allow running scheduled workflows <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44890">#44890</a> Update the Quarkus README for better clarity </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44910">#44910</a> Validate client session timeout and lifetime settings on realm settings edit </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44915">#44915</a> Add Basque (eu) translation support for Keycloak UI </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44936">#44936</a> Support running test methods on the server side </li>
<li><a href="https://github.com/keycloak/keycloak/issues/45070">#45070</a> ServiceMonitor is not created by keycloak operator <code>docs</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/26374">#26374</a> Workflow failure: Quarkus IT - FipsDistTest#testUnsupportedHttpsPkcs12KeyStoreInStrictMode <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/30939">#30939</a> Vulnerability in brute force detection settings <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/31401">#31401</a> Kcadm.sh: (Better) Error messages on 302 redirect responses </li>
<li><a href="https://github.com/keycloak/keycloak/issues/34868">#34868</a> [Jenkins Operator CI] - Test remote - ClusteringTest on OpenShift <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38438">#38438</a> Avoid 'duplicated mappers' Quarkus message for kc.dir <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38506">#38506</a> keycloak-test-framework-bom manages more dependencies than intended <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38991">#38991</a> [Test framework] Embedded server -> dependency download error when no version is specified <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39660">#39660</a> Failed shouldPreventPathFileSeparatorInVaultSecretId test on Windows <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40058">#40058</a> [FGAP] Make additional rest endpoints respect permissions <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40712">#40712</a> Authorization -> Evaluate: always returns "No search results" <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40756">#40756</a> Wrong dependency registering in the testsuite <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40965">#40965</a> Group permission denies to view user <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40990">#40990</a> Fallback to English translations for unknown locale despite German being the realm default <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41270">#41270</a> Cannot save new attribute group <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41271">#41271</a> Changing user profile attribute results in an error everytime <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41292">#41292</a> openid-connect flow is missing response type on language change <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42000">#42000</a> Incorrect logic of getArray() in ComponentModelScope <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42166">#42166</a> [Keycloak CI - Store MSSQL] GroupTest.createMultiDeleteMultiReadMulti:157 <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42225">#42225</a> Slow initial GET /admin/realms/{realm}/users with cache enabled and large max parameter <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42470">#42470</a> UserStorageProviderModel parameter in ImportSynchronization.sync() method contains stale configuration data <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42541">#42541</a> Searching by non-searchable attributes returns all clients <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42552">#42552</a> Missing license field and miscellaneous fields in NPM packages <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42565">#42565</a> Standard Token Exchange: chain of exchanges eventually fails <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42588">#42588</a> Key Type is not EC: ECDSA <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42601">#42601</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#testPostBrokerLoginFlowWithOTP <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42676">#42676</a> Security Defenses realm settings lost when switching between Headers and Brute Force Detection tabs (v25+) <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42794">#42794</a> [Windows] Make TrustedHostClientRegistrationPolicyTest Robust to Canonical Hostname localhost <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42795">#42795</a> [Windows] Stabilize ResourceLoaderTest <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42851">#42851</a> Group description missing on partial import <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42907">#42907</a> Race condition in authorization service leads to NullPointerException when evaluating permissions during concurrent resource deletion <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42914">#42914</a> Make sure TestEventsListenerProvider does not reuse the events in memory <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42960">#42960</a> KC_VERBOSE is not honored for a fast start <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42971">#42971</a> create clients without required value <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43022">#43022</a> Incorrect Basic Auth encoding for OIDC IDentity Provider when Client ID contains colon <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43034">#43034</a> Saving Client “Advanced” sets Request Object signature/encryption attributes to “any” even when not changed <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43042">#43042</a> Avoid NPE in FederatedJWTClientAuthenticator when checking for supported assertion types <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43061">#43061</a> Option description stuck with link <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43070">#43070</a> Update email page with pending verification email messages prefilled with old email <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43080">#43080</a> Fix punctuation for deleteConfirmGroup_one message <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43082">#43082</a> ExternalLinksTest is broken due to missing path parameters <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43084">#43084</a> Fix anchors in the documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43087">#43087</a> "Service accounts roles" should be "Service account roles" <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43091">#43091</a> Duplicate Email Fields on Temporarily Locked Out Sign In With Organization Identity-First Login <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43096">#43096</a> keycloak-operator 26.4.0 missing clusterrole permissions <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43104">#43104</a> Release notes fix for update email <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43160">#43160</a> Regression in DEBUG_PORT handling since 26.4.0 – host binding (*:port / 0.0.0.0:port) no longer works <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43161">#43161</a> Restarting an user session broken for persistent sessions <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43164">#43164</a> Keycloak docs state that only TLSv1.3 is used <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43166">#43166</a> Backend url misses the path with reverse proxy <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43191">#43191</a> Upgrade guide for 26.4.0 should mention new minimal PostgreSQL server version 13 requirement <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43195">#43195</a> Field "Created at" shows "Invalid Date" when created through KeycloakRealmImport </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43202">#43202</a> IntComponent doesn't show if a field is required <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43212">#43212</a> Document missing artifact dependency for UserStoragePrivateUtil <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43218">#43218</a> Cannot revoke access token generated by Standard Token Exchange <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43244">#43244</a> UI crash on admin `/users/add-user` since 26.4.0 <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43254">#43254</a> Make sure username and email attributes are lower cased when fetching their values from LDAP object <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43262">#43262</a> XPathAttributeMapperTest fails on Ubuntu with OpenJDK 17 <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43263">#43263</a> FIPS1402JWKTest and FIPS1402SecureRandomTest fails on Ubuntu with OpenJDK 25 <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43264">#43264</a> SdJwtTest and UndisclosedClaimTest fails on Windows with OpenJDK 17 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43269">#43269</a> Keycloak 26.4 returns a different error response on a token request without Client Assertion (private_key_jwt client authentication) from Keycloak 26.3 does <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43270">#43270</a> Keycloak 26.4 returns a different error response on a CIBA backchannel authentication request without Client Assertion (private_key_jwt client authentication) from Keycloak 26.3 does <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43286">#43286</a> Broken links on DB server configuration guide <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43304">#43304</a> SAML Client - Encrypt assertions toggle shows wrong dialog text (Client signature required) <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43323">#43323</a> Sessions not removed when user is deleted <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43328">#43328</a> "Remember me" user sessions remain valid after "remember me" realm setting is disabled <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43331">#43331</a> NullPointerException when disabling Admin Permissions (FGAP) in Realm - GET /users returns 500 <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43335">#43335</a> First JDBC_PING initialization happens in the JTA transaction context <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43349">#43349</a> Client session may be lost during session restart <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43394">#43394</a> SPIFFE client authentication does not work when JWT SVID includes `iss` claim </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43417">#43417</a> Spotless fails on `main` <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43447">#43447</a> [quarkus-next] DatasourcesConfigurationTest fails <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43459">#43459</a> Invalid YAML in advanced Operator configurations <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43460">#43460</a> FGAP/UI: `reset-password` succeeds but UI shows 403 without Users:manage <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43477">#43477</a> Flaky test: org.keycloak.testsuite.webauthn.account.WebAuthnSigningInTest#setUpLinksTest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43505">#43505</a> DPoP proof replay check doesn't consider clock skew <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43515">#43515</a> Social provider icons not displayed when alias differs from provider type <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43516">#43516</a> Deleting Client is slow and fails when a lot of client sessions exist <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43523">#43523</a> [Keycloak JavaScript CI] - Admin UI E2E (chromium) <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43532">#43532</a> kcadm.ssh config credentials fails when there is a % in the client secret <code>admin/cli</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43544">#43544</a> Intra-document links not rendered in downstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43547">#43547</a> Unrecognized field "kty" (class org.keycloak.jose.jwk.JSONWebKeySet), not marked as ignorable (one known property: "keys"]) <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43561">#43561</a> Server does not shutdown gracefully when started with --optimized <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43564">#43564</a> Invalid liquibase check sum for jpa-changelog-2.5.0.xml <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43578">#43578</a> "admin" client role now requires server admin user <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43579">#43579</a> 403 Forbidden when assigning realm-management client roles with realm-admin despite FGAP disabled (regression in 26.4.0+) <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43596">#43596</a> FGAP: user can no longer open account management page, broken by `reset-password` <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43621">#43621</a> Version 26.4.1 breaks existing ldap users with capital letters in username <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43637">#43637</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#loginWithExistingUserWithBruteForceEnabled <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43639">#43639</a> Local user can't login when ldap error <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43674">#43674</a> Setting "Backchannel logout session required" displayed incorrectly <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43682">#43682</a> When syncing roles, the database layer can see deadlocks </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43687">#43687</a> H2 database URL augmentation does not consider db-url-properties <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43698">#43698</a> Role Mapper is updating the user every time on login <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43713">#43713</a> Flaky test: org.keycloak.testsuite.oauth.ClientAuthSignedJWTTest#testClientWithGeneratedKeysJKS <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43717">#43717</a> Unused message properties for the LDAP mappers <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43718">#43718</a> Email Not Persisted During Registration When "Email as Username" is Enabled and User Edit Permission is Disabled <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43720">#43720</a> Wrongly spelled LDAP edit mode in the docs <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43723">#43723</a> Only add the none verifier when attestation conveyance preference is none (or default) <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43734">#43734</a> Refresh token allowed for offline session even the related scope is removed </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43736">#43736</a> FGAP V2: reset-password scope error when viewing users with Group permissions only <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43738">#43738</a> UPDATE_EMAIL action invalidates old email <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43744">#43744</a> Increased memory usage due to leaking KeycloakSession instances <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43752">#43752</a> LDAP synchronization happens too often in a cluster and always clears the cache <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43754">#43754</a> Flaky test: org.keycloak.testsuite.federation.ldap.LDAPProvidersIntegrationTest#updateLDAPUsernameTest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43755">#43755</a> Flaky test: org.keycloak.testsuite.account.AccountRestServiceTest#listApplicationsWithoutPermission <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43759">#43759</a> QuarkusKeycloakSession not garbage collected when running Liquibase <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43761">#43761</a> QuarkusKeycloakSession kept in memory for each timer <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43763">#43763</a> Normalizing of Keycloak URLs not documented <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43774">#43774</a> Under OLMv1 service monitor check uses wrong namespace <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43785">#43785</a> QuarkusKeycloakSession leak in DeclarativeUserProfileProvider <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43793">#43793</a> import does not seem to run db migration <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43812">#43812</a> Admin console sends non-JSON payload with content-type: application/json <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43818">#43818</a> typos in Docs: server_admin/topics/sso-protocols/con-oidc-auth-flows.adoc <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43819">#43819</a> partial import fails to overwrite existing groups <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43832">#43832</a> Cannot issue vc of type oid4vc_natural_person <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43835">#43835</a> useHash hook does not correctly extract hash from pushState URL <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43845">#43845</a> [quarkus-next] Removed exception escaped OTel attribute <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43853">#43853</a> Ensure the logout endpoint removes the authentication session <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43863">#43863</a> JS CI failing after normalization <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43867">#43867</a> JS Policy is used in the "Default Policy" for Authorization <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43883">#43883</a> Creating group policy on a client uses "manage-clients" role if FGAP V1 is disabled <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43886">#43886</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionProviderOfflineModelTest#testLoadUserSessionsWithNotDeletedOfflineClientSessions <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43933">#43933</a> AUTH_SESSION_ID cookie has the incorrect route <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43948">#43948</a> Adding a client mapper stays on creation screen, with error on second save <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43973">#43973</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#testPostBrokerLoginFlowWithOTP <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43993">#43993</a> MessageFormatterMethod does not detect/map SimpleNumber causing IllegalArgumentException <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44010">#44010</a> Ordering attributes will unset the unmanaged attribute policy <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44031">#44031</a> Can't build  keycloak 26.4.4 with quarkus.launch.rebuild=true <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44056">#44056</a> Allow only normalized URLs in requests caused a regression in view authz permission details in Admin Consol <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44057">#44057</a> Retrieving row count to evaluate index creation takes a long time on PostgreSQL and big tables  <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44113">#44113</a> Missing message properties when redenring pages for organization invites <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44116">#44116</a> [OID4VCI] Credential Offer must be created by Issuer not Holder <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44117">#44117</a> DockerClientTest failure <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44125">#44125</a> Double-encoding of query parameter values (e.g. acr_values) for version 26.4 <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44127">#44127</a> [Test Framework] Distribution server - logger output exception <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44156">#44156</a> [BUG] 'master' realm lockout due to NullPointerException when "Conditional 2FA" is moved before "Username Password Form" <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44163">#44163</a> Disabling/enabling workflows result in validation errors and the name is missing from representation <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44179">#44179</a> Test failure in operator KeycloakIngressTest.testIngressTLSTermination <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44187">#44187</a> [Keycloak Docs CI] Broken links <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44189">#44189</a> [jdbc-ping] SQLIntegrityConstraintViolationException: Duplicate entry <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44217">#44217</a> OIDC identity provider should allow to setup JWKS URL (or hardcoded keys) when JWT authorization grant enabled <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44229">#44229</a> Unexpected FORMAT_FAILURE error when using cache-config-file with feature-disabled=persistent-user-sessions <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44246">#44246</a> Inconsistent formatting or RFC references <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44256">#44256</a> [OID4VCI] JWT VC Issuer Metadata well-known endpoint should be available at /.well-known/jwt-vc-issuer/realms/{realm} <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44257">#44257</a> OIDC Dynamic Client Registration update problem when Service Account was enabled/ disabled <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44268">#44268</a> Tests for Admin Client fail <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44269">#44269</a> Admin Client creates malformed paths for requests <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44278">#44278</a> Stack trace in browser console when updating password <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44280">#44280</a> Unsupported Pod template can cause AUTO logic to keep StatefulSet at 0 replicas <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44287">#44287</a> Caching of static theme resources in dev mode is disabled <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44289">#44289</a> Failure when decrypting SAML Assertions with HSM provided key <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44329">#44329</a> View-Group Permission shows Users in User-List <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44341">#44341</a> Grammar error in LDAP federation group mapper <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44342">#44342</a> Logical error in Danish email verification message - tells users to ignore if they DID create account <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44349">#44349</a> Upgrade with Mysql and migration-strategy=manual when db user has non alter table permissions <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44377">#44377</a> Unlocalized date format in (email messages) <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44387">#44387</a> Description of Passkey is not escaped on the login screen <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44398">#44398</a> Delete user step in workflows is not removing other scheduled steps the user might have <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44399">#44399</a> Workflows are restarting on any event instead of the one that activates it <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44400">#44400</a> Removing a user's group is not activating workflows that use the user-group-membership-removed event <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44419">#44419</a> Compilation failure in OID4VCTimeNormalizationSdJwtTest </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44430">#44430</a> NPE when importing SAML EntityDescriptor without SPSSODescriptor <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44438">#44438</a> Intermittent ConcurrentModificationException during SAML initialization causing status code 400 for clients <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44455">#44455</a> ClassCastException on mixing AddressMapper with ClaimMapper <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44480">#44480</a> Wrong persistent group permissions when multiple group membership changes happen in the same request <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44522">#44522</a> The existence of an organization attribute called “id” is not validated <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44540">#44540</a> [admin-api-v2] Create client does not return 201 status code <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44543">#44543</a> Missing Romanian locale from Supported locales <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44552">#44552</a> Manual sync not executed because of the last sync time <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44558">#44558</a> LDAP group mapper executed multiple times in the same request <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44577">#44577</a> Remote Infinispan should return count per client only for the current realm <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44586">#44586</a> [admin-api-v2] Incorrect DTO/DAO mapping <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44606">#44606</a> Unhandled error caused by unknown SAML tag during XML parsing <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44626">#44626</a> Compilation failure in JWTAuthorizationGrantJWTClaimsClientPoliciesTest <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44642">#44642</a> Credential offer endpoint has parameter user_id, but expects username <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44661">#44661</a> Moved link in developer.mozilla.org <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44700">#44700</a> ModelTests are broken after consolidating config logic <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44702">#44702</a> Alias in JWT Authorization Grant idp should not be editable <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44712">#44712</a> Keycloak throws a 500 when invalid Accept header <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44725">#44725</a> Typo: missing '>' on closing </form> in keycloak.v2 link-idp-action.ftl <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44735">#44735</a> No "Sign in with Passkey" on first step with organization:<alias> scope <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44742">#44742</a> OID4VCIssuerEndpoint.getCredentialOfferPreflight uses incorrect name of the parameter <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44776">#44776</a> Chrome and Firefox broken with new test framework on GtiHub Actions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44779">#44779</a> OID4VC metadata endpoint returns deferred_credential_endpoint even if not supported <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44791">#44791</a> Workflows look up entries from the database on each event </li>
<li><a href="https://github.com/keycloak/keycloak/issues/44793">#44793</a> CredentialRequest with credentialIdentifier does not work when credential-offer was created by OAuth2 authorization_code grant <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44796">#44796</a> Claims configued by OID4VCI protocol mappers as mandatory are not enforced to be mandatory <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44802">#44802</a> Notification_id returned from the credential response <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44908">#44908</a> Run on server with remote uses old classes <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44918">#44918</a> Workflow tests failing in CI <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44940">#44940</a> JWTClientSecretAuthenticator throws NPE if client assertion is not set <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44947">#44947</a> Test framework supplier dependencies broken <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44956">#44956</a> Remove unused azure-credentials input from azure-create-database action <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44966">#44966</a> Missing message keys for USER_SESSION_DELETED <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44971">#44971</a> DefaultCryptoSdJwsTest.shouldValidateAgeSinceIssued_IfJwtIsTooOld() sometimes fails in CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44990">#44990</a> Cannot run arquillian testsuite with quarkus-embedded due to dependency conflict <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45001">#45001</a> Workflows documentation references wrong events <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45020">#45020</a> ${kc.org} Organisation Confirm Membership Title in messages_de.properties should be ${kc.org.name} <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45023">#45023</a> [Docs CI] ExternalLinksTest.checkExternalLinks:41 Broken links (1) in guide 'server_admin' <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45040">#45040</a> Docs: upgrading/topics/changes/changes-26_4_6.adoc <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45052">#45052</a> Default redirect URI for an organization should be the Home URL of the account client <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45077">#45077</a> Workflows documentation has non-working workflow examples <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45085">#45085</a> Missing repeatHelp translation key in Time policy <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45108">#45108</a> Admin UI: User attribute filter reset does not refresh user list <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45114">#45114</a> AdminEvent.getResourcePath() returns paths with duplicated slashes (//) after upgrading Keycloak (26.4.1 → 26.4.7) <code>admin/client-java</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/45133">#45133</a> AdminUI test Sessions › Add session data is broken <code>admin/ui</code></li>
</ul>

</div>

### 26.4.7 - 2025-12-01
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.7

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>





<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/43156">#43156</a> [Docs] Warn users about printing headers in HTTP access logs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43643">#43643</a> Upgrade to Quarkus 3.27.1 <code>dist/quarkus</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44438">#44438</a> Intermittent ConcurrentModificationException during SAML initialization causing status code 400 for clients <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44480">#44480</a> Wrong persistent group permissions when multiple group membership changes happen in the same request <code>core</code></li>
</ul>

</div>

### 26.4.6 - 2025-11-25
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.6

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release adds filtering of LDAP referrals by default.
This change enhances security and aligns with best practices for LDAP configurations.</p>
</div>
<div class="paragraph">
<p>If you can not upgrade to this release yet, we recommend disabling LDAP referrals in all LDAP providers in all of your realms.</p>
</div>
<div class="paragraph">
<p>For detailed upgrade instructions, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">review the upgrading guide</a>.</p>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>

<h3>Security fixes</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/44478">#44478</a> CVE-2025-13467 Deserialization of untrusted data in ldap user federation </li>
</ul>





<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/43323">#43323</a> Sessions not removed when user is deleted <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43738">#43738</a> UPDATE_EMAIL action invalidates old email <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43754">#43754</a> Flaky test: org.keycloak.testsuite.federation.ldap.LDAPProvidersIntegrationTest#updateLDAPUsernameTest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43812">#43812</a> Admin console sends non-JSON payload with content-type: application/json <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44125">#44125</a> Double-encoding of query parameter values (e.g. acr_values) for version 26.4 <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44187">#44187</a> [Keycloak Docs CI] Broken links <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44189">#44189</a> [jdbc-ping] SQLIntegrityConstraintViolationException: Duplicate entry <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44229">#44229</a> Unexpected FORMAT_FAILURE error when using cache-config-file with feature-disabled=persistent-user-sessions <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44269">#44269</a> Admin Client creates malformed paths for requests <code>admin/client-js</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44287">#44287</a> Caching of static theme resources in dev mode is disabled <code>core</code></li>
</ul>

</div>

### 26.4.5 - 2025-11-12
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.5

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>




<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/42601">#42601</a> Flaky test: org.keycloak.testsuite.broker.KcOidcBrokerTest#testPostBrokerLoginFlowWithOTP <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43212">#43212</a> Document missing artifact dependency for UserStoragePrivateUtil <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43564">#43564</a> Invalid liquibase check sum for jpa-changelog-2.5.0.xml <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43718">#43718</a> Email Not Persisted During Registration When "Email as Username" is Enabled and User Edit Permission is Disabled <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43793">#43793</a> import does not seem to run db migration <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43883">#43883</a> Creating group policy on a client uses "manage-clients" role if FGAP V1 is disabled <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44010">#44010</a> Ordering attributes will unset the unmanaged attribute policy <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44031">#44031</a> Can't build  keycloak 26.4.4 with quarkus.launch.rebuild=true <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44056">#44056</a> Allow only normalized URLs in requests caused a regression in view authz permission details in Admin Consol <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/44117">#44117</a> DockerClientTest failure <code>testsuite</code></li>
</ul>

</div>

### 26.4.4 - 2025-11-07
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.4

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>



<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/10388">#10388</a> Allow to hide client scopes from scopes_supported in discovery endpoint </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43076">#43076</a> Add rate limiter for sending verification emails in context of update email </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43509">#43509</a> Role authorization for workflows. <code>admin/api</code></li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/41270">#41270</a> Cannot save new attribute group <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41271">#41271</a> Changing user profile attribute results in an error everytime <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43082">#43082</a> ExternalLinksTest is broken due to missing path parameters <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43091">#43091</a> Duplicate Email Fields on Temporarily Locked Out Sign In With Organization Identity-First Login <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43160">#43160</a> Regression in DEBUG_PORT handling since 26.4.0 – host binding (*:port / 0.0.0.0:port) no longer works <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43460">#43460</a> FGAP/UI: `reset-password` succeeds but UI shows 403 without Users:manage <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43505">#43505</a> DPoP proof replay check doesn't consider clock skew <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43516">#43516</a> Deleting Client is slow and fails when a lot of client sessions exist <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43578">#43578</a> "admin" client role now requires server admin user <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43579">#43579</a> 403 Forbidden when assigning realm-management client roles with realm-admin despite FGAP disabled (regression in 26.4.0+) <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43596">#43596</a> FGAP: user can no longer open account management page, broken by `reset-password` <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43621">#43621</a> Version 26.4.1 breaks existing ldap users with capital letters in username <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43682">#43682</a> When syncing roles, the database layer can see deadlocks </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43698">#43698</a> Role Mapper is updating the user every time on login <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43723">#43723</a> Only add the none verifier when attestation conveyance preference is none (or default) <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43734">#43734</a> Refresh token allowed for offline session even the related scope is removed </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43736">#43736</a> FGAP V2: reset-password scope error when viewing users with Group permissions only <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43744">#43744</a> Increased memory usage due to leaking KeycloakSession instances <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43759">#43759</a> QuarkusKeycloakSession not garbage collected when running Liquibase <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43761">#43761</a> QuarkusKeycloakSession kept in memory for each timer <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43763">#43763</a> Normalizing of Keycloak URLs not documented <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43774">#43774</a> Under OLMv1 service monitor check uses wrong namespace <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43785">#43785</a> QuarkusKeycloakSession leak in DeclarativeUserProfileProvider <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43853">#43853</a> Ensure the logout endpoint removes the authentication session <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43863">#43863</a> JS CI failing after normalization <code>testsuite</code></li>
</ul>

</div>

### 26.4.2 - 2025-10-23
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.2

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>



<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/42991">#42991</a> Final review and update for UPDATE_EMAIL documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43351">#43351</a> Make pending email verification attribute removable by admin <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43650">#43650</a> SPIFFE should support OIDC JWK endpoint </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/26374">#26374</a> Workflow failure: Quarkus IT - FipsDistTest#testUnsupportedHttpsPkcs12KeyStoreInStrictMode <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/30939">#30939</a> Vulnerability in brute force detection settings <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43022">#43022</a> Incorrect Basic Auth encoding for OIDC IDentity Provider when Client ID contains colon <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43191">#43191</a> Upgrade guide for 26.4.0 should mention new minimal PostgreSQL server version 13 requirement <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43244">#43244</a> UI crash on admin `/users/add-user` since 26.4.0 <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43544">#43544</a> Intra-document links not rendered in downstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43561">#43561</a> Server does not shutdown gracefully when started with --optimized <code>core</code></li>
</ul>

</div>

### 26.4.1 - 2025-10-16
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.1

<div>

<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>


<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/43020">#43020</a> Secure Client-Initiated Renegotiation - disable by default <code>dist/quarkus</code></li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/42990">#42990</a> Hide read-only email attribute in update profile context with update email enabled <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43357">#43357</a> JDBC_PING should publish its physical address on startup </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/40965">#40965</a> Group permission denies to view user <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41292">#41292</a> openid-connect flow is missing response type on language change <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42565">#42565</a> Standard Token Exchange: chain of exchanges eventually fails <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42676">#42676</a> Security Defenses realm settings lost when switching between Headers and Brute Force Detection tabs (v25+) <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42907">#42907</a> Race condition in authorization service leads to NullPointerException when evaluating permissions during concurrent resource deletion <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43042">#43042</a> Avoid NPE in FederatedJWTClientAuthenticator when checking for supported assertion types <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43070">#43070</a> Update email page with pending verification email messages prefilled with old email <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43096">#43096</a> keycloak-operator 26.4.0 missing clusterrole permissions <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43104">#43104</a> Release notes fix for update email <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43161">#43161</a> Restarting an user session broken for persistent sessions <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43164">#43164</a> Keycloak docs state that only TLSv1.3 is used <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43218">#43218</a> Cannot revoke access token generated by Standard Token Exchange <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43254">#43254</a> Make sure username and email attributes are lower cased when fetching their values from LDAP object <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43269">#43269</a> Keycloak 26.4 returns a different error response on a token request without Client Assertion (private_key_jwt client authentication) from Keycloak 26.3 does <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43270">#43270</a> Keycloak 26.4 returns a different error response on a CIBA backchannel authentication request without Client Assertion (private_key_jwt client authentication) from Keycloak 26.3 does <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43286">#43286</a> Broken links on DB server configuration guide <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43304">#43304</a> SAML Client - Encrypt assertions toggle shows wrong dialog text (Client signature required) <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43328">#43328</a> "Remember me" user sessions remain valid after "remember me" realm setting is disabled <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43335">#43335</a> First JDBC_PING initialization happens in the JTA transaction context <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43349">#43349</a> Client session may be lost during session restart <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43394">#43394</a> SPIFFE client authentication does not work when JWT SVID includes `iss` claim </li>
<li><a href="https://github.com/keycloak/keycloak/issues/43459">#43459</a> Invalid YAML in advanced Operator configurations <code>docs</code></li>
</ul>

</div>

### 26.4.0 - 2025-09-30
Source: https://github.com/keycloak/keycloak/releases/tag/26.4.0

<div>
    <h2>Highlights</h2>
<div class="paragraph">
<p>This release features new capabilities focused on security enhancements, deeper integration, and improved server administration. The highlights of this release are:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Passkeys for seamless, passwordless authentication of users.</p>
</li>
<li>
<p>Federated Client Authentication to use SPIFFE or Kubernetes service account tokens for client authentication.</p>
</li>
<li>
<p>Simplified deployments across multiple availability zones to boost availability.</p>
</li>
<li>
<p>FAPI 2 Final: Keycloak now supports the final specifications of FAPI 2.0 Security Profile and FAPI 2.0 Message Signing.</p>
</li>
<li>
<p>DPoP: The OAuth 2.0 Demonstrating Proof-of-Possession at the Application Layer (DPoP) is now fully supported. Improvements include the ability to bind only refresh tokens for public clients, and securing all Keycloak endpoints with DPoP tokens.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Read on to learn more about each new feature. If you are upgrading from a previous release, <a href="https://www.keycloak.org/docs/latest/upgrading/index.html">review also the changes listed in the upgrading guide</a>.</p>
</div>
<div class="sect2">
<h3 id="_security_and_standards">Security and Standards</h3>
<div class="sect3">
<h4 id="_passkeys_integration_supported">Passkeys integration (supported)</h4>
<div class="paragraph">
<p>Passkeys are now seamlessly integrated in the Keycloak login forms using both conditional and modal UIs. To activate the integration in the realm, go to <strong>Authentication</strong>, <strong>Policies</strong>, <strong>Webauthn Passwordless Policy</strong> and switch <strong>Enable Passkeys</strong> to enabled.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#passkeys_server_administration_guide">Passkeys</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_fapi_2_final_supported">FAPI 2 Final (supported)</h4>
<div class="paragraph">
<p>Keycloak has support for the latest versions of FAPI 2 specifications. Specifications <strong>FAPI 2.0 Security Profile</strong> and <strong>FAPI 2.0 Message Signing</strong> are already promoted to Final and Keycloak supports them.
Keycloak client policies support
the final versions and corresponding client profiles for FAPI 2 are passing the FAPI conformance test suite.</p>
</div>
<div class="paragraph">
<p>Apart from some very minor polishing of existing policies, Keycloak has new client profiles (<code>fapi-2-dpop-security-profile</code> and <code>fapi-2-dpop-message-signing</code>) for the clients that use DPoP and are intended to be FAPI 2 compliant.</p>
</div>
<div class="paragraph">
<p>Thank you to <a href="https://github.com/tnorimat">Takashi Norimatsu</a> for contributing this.</p>
</div>
<div class="paragraph">
<p>For more details, see the <a href="https://www.keycloak.org/securing-apps/oidc-layers#_fapi-support">Securing applications Guides</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_dpop_supported">DPoP (supported)</h4>
<div class="paragraph">
<p>Keycloak has support for OAuth 2.0 Demonstrating Proof-of-Possession at the Application Layer (DPoP), which was a preview feature since Keycloak 23. Also, the supported version includes some improvements and minor capabilities of the DPoP feature such as the following:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Possibility to make only refresh tokens of a public client to be DPoP bound and omit the binding of an access token.</p>
</li>
<li>
<p>All Keycloak endpoints that are secured by bearer token can now handle DPoP tokens. This includes, for example, the Admin REST API and Account REST API.</p>
</li>
<li>
<p>Possibility to require the <code>dpop_jkt</code> parameter in the OIDC authentication request.</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Thanks to
<a href="https://github.com/tnorimat">Takashi Norimatsu</a> and <a href="https://github.com/dteleguin">Dmitry Telegin</a> for their contributions to the DPoP feature.</p>
</div>
<div class="paragraph">
<p>For more information, see the <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#_dpop-bound-tokens">DPoP section</a> in the documentation.</p>
</div>
</div>
<div class="sect3">
<h4 id="_fips_140_2_mode_now_supports_eddsa">FIPS 140-2 mode now supports EdDSA</h4>
<div class="paragraph">
<p>With the upgrade to Bouncy Castle 2.1.x, the algorithm EdDSA can now be used.</p>
</div>
</div>
<div class="sect3">
<h4 id="_listing_supported_oauth_standards_on_one_page">Listing supported OAuth standards on one page</h4>
<div class="paragraph">
<p>A new guide lists <a href="https://www.keycloak.org/securing-apps/specifications">all implemented OpenID Connect related specifications</a>.
Thank you to <a href="https://github.com/tnorimat">Takashi Norimatsu</a> for contributing this.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_integration">Integration</h3>
<div class="sect3">
<h4 id="_federated_client_authentication_preview">Federated client authentication (preview)</h4>
<div class="paragraph">
<p>Identity providers are now able to federate client authentication. This allows clients to authenticate with SPIFFE JWT SVIDs,
Kubernetes service account tokens, or tokens issued by an OpenID Connect identity provider.</p>
</div>
<div class="paragraph">
<p>This feature is currently preview, and expected to become supported in 26.5.</p>
</div>
</div>
<div class="sect3">
<h4 id="_automatic_certificate_management_for_saml_clients">Automatic certificate management for SAML clients</h4>
<div class="paragraph">
<p>The SAML clients can now be configured to automatically download the signing and encrypting certificates from the SP entity metadata descriptor endpoint. In order to use this new feature, in the client <strong>Settings</strong> tab, section <strong>Signature and Encryption</strong>, configure the <strong>Metadata descriptor URL</strong> option (the URL where the SP metadata information with the certificates is published) and activate <strong>Use metadata descriptor URL</strong>. The certificates will be automatically downloaded and cached in the <code>public-key-storage</code> SPI from that URL.
This also allows for seamless rotation of certificates.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#_client-saml-configuration">Creating a SAML client</a> in the Server Administration Guide.</p>
</div>
</div>
<div class="sect3">
<h4 id="_serving_as_an_authorization_server_in_mcp">Serving as an authorization server in MCP</h4>
<div class="paragraph">
<p>MCP (Model Context Protocol) is an open-source standard for connecting AI applications to external systems. Using MCP, AI applications can connect to data sources, tools and workflows enabling them to access key information and perform tasks.</p>
</div>
<div class="paragraph">
<p>To comply with MCP specification, this version provides its OAuth 2.0 Server Metadata via a well-known URI whose format complies with RFC 8414 OAuth 2.0 Authorization Server Metadata specification. Therefore, Keycloak users can now use Keycloak as an authorization server for MCP.</p>
</div>
<div class="paragraph">
<p>The latest MCP specification 2025-06-18 additionally requires support for resource indicators which are currently not implemented in Keycloak.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_administration">Administration</h3>
<div class="sect3">
<h4 id="_update_email_workflow_supported">Update Email Workflow (supported)</h4>
<div class="paragraph">
<p>Users can now update their email addresses in a more secure and consistent flow. Accounts are forced to both re-authenticate and verify their emails before any account updates.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#_update-email-workflow">Update Email Workflow</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_optional_email_domain_for_organizations">Optional email domain for organizations</h4>
<div class="paragraph">
<p>In earlier versions, each organization required at least one email domain, which was a limitation for some scenarios.
Starting with this release, an email domain is optional.
Thank you to <a href="https://github.com/SferaDev">Alexis Rico</a> for contributing this.</p>
</div>
<div class="paragraph">
<p>When no domain is specified, organization members will not be validated against domain restrictions during authentication and profile validation.</p>
</div>
</div>
<div class="sect3">
<h4 id="_hiding_identity_providers_from_the_account_console">Hiding identity providers from the Account Console</h4>
<div class="paragraph">
<p>You can now control which identity providers appear in the Account Console based on different options using
the <code>Show in Account console</code> setting. You can choose to show only those linked with a user or hide them completely.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#_general-idp-config">General configuration</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_enforce_recovery_codes_setup_after_setting_up_otp">Enforce recovery codes setup after setting up OTP</h4>
<div class="paragraph">
<p>If you have enabled OTPs and recovery codes as a second factor for authentication, you can configure the OTP required action to ask users to set up recovery codes once they set up an OTP.
Thank you to <a href="https://github.com/dasniko">Niko Köbler</a> for contributing this.</p>
</div>
</div>
<div class="sect3">
<h4 id="_new_conditional_authenticator">New conditional authenticator</h4>
<div class="paragraph">
<p>The <strong>Conditional - credential</strong> is a new authenticator that checks if a specific credential type has been used (or not used) during the authentication process. This condition is related to the Passkeys feature. It is added by Keycloak to the default browser flow to skip 2FA in case a passkey was used to log in as the primary credential.</p>
</div>
<div class="paragraph">
<p>For more information about conditional flows, see <a href="https://www.keycloak.org/docs/26.4.0/server_admin/#conditions-in-conditional-flows">Conditions in conditional flows</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_translations_managed_by_weblate">Translations managed by Weblate</h4>
<div class="paragraph">
<p>The Keycloak distribution now includes 35 community translations, with Kazakh, Azerbaijani and Slovenian added in this release.
Community volunteers now maintain some of the translations in <a href="https://hosted.weblate.org/projects/keycloak/">Weblate</a> to keep them up to date.</p>
</div>
<div class="paragraph">
<p>If you want to volunteer to maintain an existing or a new translation via Weblate, you can find the necessary steps in the <a href="https://github.com/keycloak/keycloak/blob/main/docs/translation.md">translation guidelines</a>.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_configuring_and_running">Configuring and Running</h3>
<div class="sect3">
<h4 id="_enhancements_for_single_cluster_and_multi_cluster_setups">Enhancements for single-cluster and multi-cluster setups</h4>
<div class="paragraph">
<p>This release renamed multi-site to multi-cluster.
The updated documentation describes
how Keycloak clusters can be optionally distributed across multiple availability-zones within a region for increased availability.
The Keycloak Operator now deploys Keycloak across multiple availability zones within a Kubernetes cluster by default. Keycloak also detects split-brains within a cluster.</p>
</div>
<div class="paragraph">
<p>This change should provide better availability for users who are running Keycloak in Kubernetes clusters that span multiple availability zones.</p>
</div>
</div>
<div class="sect3">
<h4 id="_support_for_additional_databases_and_versions">Support for additional databases and versions</h4>
<div class="paragraph">
<p>With this release, we added support for the following new database vendors:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>EnterpriseDB (EDB) Advanced 17.6</p>
</li>
<li>
<p>Azure SQL Database and Azure SQL Managed Instance</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Where the previous documentation stated only tested database version, it now states all the supported database versions as well.</p>
</div>
</div>
<div class="sect3">
<h4 id="_expose_management_interface_via_http">Expose management interface via HTTP</h4>
<div class="paragraph">
<p>Previous versions exposed the management endpoint only via HTTPS when the main interface was using HTTPS.</p>
</div>
<div class="paragraph">
<p>Set the new option <code>http-management-scheme</code> to <code>http</code> to have the management interface use HTTP rather than inheriting the HTTPS settings of the main interface.
This allows monitoring those endpoints in environments where no TLS client is available.</p>
</div>
</div>
<div class="sect3">
<h4 id="_expose_health_endpoints_on_the_main_https_port">Expose health endpoints on the main HTTP(S) port</h4>
<div class="paragraph">
<p>With <code>health-enabled</code> set to true, you may set the <code>http-management-health-enabled</code> to <code>false</code> to indicate that health endpoints should be exposed on the main HTTP(s) port instead of the
management port. When this option is <code>false</code> you should block unwanted external traffic to <code>/health</code> at your proxy.</p>
</div>
<div class="paragraph">
<p>This allows using the health endpoints in environments where the load balancer might need access to those ports to direct traffic to the correct nodes.</p>
</div>
</div>
<div class="sect3">
<h4 id="_specify_a_tlssecret_on_the_keycloak_cr_ingress_spec">Specify a <code>tlsSecret</code> on the Keycloak CR <code>ingress</code> spec</h4>
<div class="paragraph">
<p>To support basic TLS termination (edge) deployments by the operator, you may now set the Keycloak CR <code>spec.ingress.tlsSecret</code> field to a TLS Secret name in the namespace.</p>
</div>
</div>
<div class="sect3">
<h4 id="_additional_datasources_configuration_supported">Additional datasources configuration (supported)</h4>
<div class="paragraph">
<p>Some Keycloak use cases like User Federation might require connecting to additional databases.
This was possible only through specifying unsupported raw Quarkus properties in previous Keycloak versions. In this release, there are now dedicated server options for additional datasources. This allows users to leverage additional databases in their extensions in a supported and user-friendly way.</p>
</div>
<div class="paragraph">
<p>Read more about it in the <a href="https://www.keycloak.org/server/db#configure-multiple-datasources">Configure multiple datasources</a> guide.</p>
</div>
</div>
</div>
<div class="sect2">
<h3 id="_observability">Observability</h3>
<div class="sect3">
<h4 id="_operator_creates_a_servicemonitor_automatically">Operator creates a ServiceMonitor automatically</h4>
<div class="paragraph">
<p>The Operator now provisions a <code>ServiceMonitor</code> for the management endpoint if metrics are enabled and the
<code>monitoring.coreos.com/v1:ServiceMonitor</code> Custom Resource Definition is present on the Kubernetes cluster. The
specification of the <code>ServiceMonitor</code> takes into account the various management endpoint configurations, to ensure that
metrics can be scraped without any additional configuration. If you do not want a <code>ServiceMonitor</code> to be created, you can disable
this by setting <code>spec.serviceMonitor.enabled: false</code>. For more details, see the <a href="https://www.keycloak.org/guides#operator">Operator  Guide</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_http_access_logging_of_incoming_http_requests">HTTP access logging of incoming HTTP requests</h4>
<div class="paragraph">
<p>Keycloak supports HTTP access logging to record details of incoming HTTP requests.
While access logs are often used for debugging and traffic analysis, they are also important for security auditing and compliance monitoring.</p>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://www.keycloak.org/server/logging">Configuring logging</a>.</p>
</div>
</div>
<div class="sect3">
<h4 id="_showing_context_information_in_log_messages_preview">Showing context information in log messages (preview)</h4>
<div class="paragraph">
<p>You can now add context information via the mapped diagnostic context (MDC) to each log message like the realm or the client that initiated the request.
This helps you to track down a warning or error message in the log to a specific caller or environment
Thank you to <a href="https://github.com/eicki">Björn Eickvonder</a> for contributing this.</p>
</div>
<div class="paragraph">
<p>For more details on this opt-in feature, see <a href="https://www.keycloak.org/server/logging">Configuring logging</a>.</p>
</div>
</div>
</div>
<h2>Upgrading</h2>
<p>Before upgrading refer to <a href="https://www.keycloak.org/docs/latest/upgrading/#migration-changes">the migration guide</a> for a complete list of changes.</p>

<h2>All resolved issues</h2>


<h3>New features</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/19732">#19732</a> "linked-accounts" endpoint  displays all Identity providers <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40237">#40237</a> Add option "Requires short state parameter" to OIDC IDP <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40696">#40696</a> Wrap deprecated passkeys authenticator behind the feature <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41316">#41316</a> Test suites config for the new test framework <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41357">#41357</a> Disable tests for specific databases and servers in test framework <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42313">#42313</a> Experimental SPIFFE identity provider </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42742">#42742</a> Supported EnterpriseDB Advanced 17 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42743">#42743</a> Supported Azure SQL </li>
</ul>

<h3>Enhancements</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/10063">#10063</a> Display transport media for WebAuthn authenticators in Account console <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/14644">#14644</a> External IDP tokens are not refreshed automatically for OAuth2 & OIDC IDPs when retrieving the external token <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/17028">#17028</a> SAML: Adapter SP seamless certificate rotation <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/19213">#19213</a> Allow enabling debug and verbose via environment variables <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/21816">#21816</a> Expose Keycloak config errors in the Keycloak CR status field <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/22730">#22730</a> REST API returns different amount of users <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/23972">#23972</a> Improve handling config options in scripts preventing re-augmentation  </li>
<li><a href="https://github.com/keycloak/keycloak/issues/25668">#25668</a> Remove duplication of MP config initialization <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/26277">#26277</a> DPoP: Allow to only DPoP-bind refresh tokens and still issue access tokens of type Bearer <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/26995">#26995</a> Bad performance when requesting events of a user </li>
<li><a href="https://github.com/keycloak/keycloak/issues/27025">#27025</a> Move import/export validation to the Property Mappers <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/28846">#28846</a> Allow the target attribute on <a> in the kcSanitize <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/29295">#29295</a> Exact match in users/count </li>
<li><a href="https://github.com/keycloak/keycloak/issues/30095">#30095</a> High Availability guides should make distinction between single-site and multi-site deployments <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/31285">#31285</a> Make domains for organisations optional </li>
<li><a href="https://github.com/keycloak/keycloak/issues/32129">#32129</a> Automatically create external caches for MULTI_SITE deployments </li>
<li><a href="https://github.com/keycloak/keycloak/issues/32569">#32569</a> Verify email when using UPDATE_EMAIL action without depending on realm wide setting </li>
<li><a href="https://github.com/keycloak/keycloak/issues/33942">#33942</a> Make sure Keycloak endpoints have DPoP validation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/34114">#34114</a> Operator: Support ConfigMaps for `Keycloak.spec.truststores` </li>
<li><a href="https://github.com/keycloak/keycloak/issues/34206">#34206</a> Move to single approach for setting `Robots` specifications: prefer `X-Robots-Tag` header to `<meta>` tags <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/34244">#34244</a> Enable branding without code changes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/34777">#34777</a> [Operator] Use TLS secret for Ingress <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35441">#35441</a> Add FAPI 2.0 + DPoP security profile as default profile of client policies <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/36160">#36160</a> Default values for User attributes. </li>
<li><a href="https://github.com/keycloak/keycloak/issues/36268">#36268</a> Configuration is not available outside of quarkus modules </li>
<li><a href="https://github.com/keycloak/keycloak/issues/37363">#37363</a> Allow custom labels on Operator Ingress <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/37600">#37600</a> Experimental support for authenticating clients with Kubernetes Service Accounts </li>
<li><a href="https://github.com/keycloak/keycloak/issues/38126">#38126</a> Improve documentation for the HEALTHCHECK Dockerfile directive <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38897">#38897</a> Add WASM support to the MimeTypeUtil </li>
<li><a href="https://github.com/keycloak/keycloak/issues/39293">#39293</a> [OID4VCI] Update credential format identifier of SD-JWT VCs from `vc+sd-jwt` to `dc+sd-jwt` <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39299">#39299</a> Improve docs, and possibly defaults, around ldap pooling </li>
<li><a href="https://github.com/keycloak/keycloak/issues/39342">#39342</a> Description for using too many threads / connections is incomplete <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39658">#39658</a> OpenTelemetry Tracing: Visualize JGroups communication <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39812">#39812</a> Add filter to include/fill MDC with request specific data for json logging </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40061">#40061</a> Redundant null-checks. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40067">#40067</a> Always null field in KeySelectorUtilizingKeyNameHint. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40069">#40069</a> Possible dereference of Null </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40226">#40226</a> Review and update the documentation regarding the UPDATE EMAIL feature </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40227">#40227</a> Make UPDATE_EMAIL a supported feature </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40231">#40231</a> Improve javadoc for admin-client methods with injecting own resteasyClient <code>admin/client-java</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40296">#40296</a> Update docs how to verify that a cluster has formed </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40377">#40377</a> Allow to expose IDP custom config values to Keycloak themes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40388">#40388</a> Write documentation for additional datasources <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40406">#40406</a> Create ServiceMonitor via KC Operator </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40464">#40464</a> Improve extensibility of custom AccountConsole endpoint handling <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40481">#40481</a> Provide CLI Parameters for jgroups.* options <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40592">#40592</a> Upgrade to the Quarkus 3.24.2 version <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40619">#40619</a> When editing protocol mappers, shows required properties <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40629">#40629</a> Signs of fall-through behavior. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40630">#40630</a> Double check when working with multithreading. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40659">#40659</a> Possible Dereference of Null. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40660">#40660</a> Resources leak. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40677">#40677</a> Redundant null checks - operator new. SAST </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40683">#40683</a> Remove workaround for handling Syslog counting framing </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40687">#40687</a> Remove workaround for PostgreSQL and Liquibase </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40739">#40739</a> Avoid floating promises in UI code <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40761">#40761</a> Change naming for disabling additional datasource </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40792">#40792</a> Changing default passwordless webauthn policy to follow recommended values in the documentation <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40851">#40851</a> Upgrade to Infinispan 15.0.16.Final </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40855">#40855</a> External-internal token exchange independent from FGAP v1 <code>token-exchange/federated</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40858">#40858</a> Check cluster is correctly formed in ClusteredKeycloakServer <code>test-framework</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40874">#40874</a> Update code and documentation for import of a new realm </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40875">#40875</a> Improve memory footprint of single file realm import </li>
<li><a href="https://github.com/keycloak/keycloak/issues/40923">#40923</a> Compliant with RFC8414, return server metadata at /.well-known/oauth-authorization-server/realms/{realm} <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40926">#40926</a> More secure call of Facebook debug token <code>token-exchange/federated</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40933">#40933</a> Allow configure encryption details for SAML clients <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40962">#40962</a> Update limitations of the preview feature rolling updates for patch releases <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40970">#40970</a> Run clustering compatibility tests on release/x.y branches </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41014">#41014</a> Operator auto update hash <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41022">#41022</a> Allow Features to declare that they support Rolling upgrades </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41034">#41034</a> Improve logging for client sessions load </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41045">#41045</a> Update email feature only enabled if the required action is enabled at the realm </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41074">#41074</a> Import client sessions into Infinispan concurrently for persistent sessions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41119">#41119</a> FAPI 2.0 Security Profile Final - only accept its issuer identifier value as a string in the aud claim received in client authentication assertions <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41120">#41120</a> FAPI 2.0 Security Profile Final - Add FAPI 2.0 Final security profile as default profile of client policies <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41121">#41121</a> FAPI 2.0 Security Profile Final - Documentation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41138">#41138</a> Implement CompatibilityMetadataProvider for Cache CLI args </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41151">#41151</a> Update Traditional Chinese locale to latest version </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41161">#41161</a> Require setting DB kind for additional datasources <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41172">#41172</a> Upgrade to Quarkus 3.24.3 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41176">#41176</a> Document supported OIDC/OAuth2 standards <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41186">#41186</a> Upgrade to Quarkus 3.25.0 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41192">#41192</a> Improve handling of datasource name specified in `persistence.xml` files <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41208">#41208</a> MDC logging should contain the authentication session and user session ID </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41214">#41214</a> Document configuration changes that prevent rolling updates </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41219">#41219</a> Document spi-user-sessions--infinispan--use-batches </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41222">#41222</a> Provide DB SQL options support for additional datasources <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41229">#41229</a> Remove obsolete code for the Liquibase LogHistoryService <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41239">#41239</a> Migrate to zh-Hans / zh-Hant for simplified and traditional Chinese <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41246">#41246</a> Upgrade to Quarkus 3.24.4 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41257">#41257</a> Upgrade to Infinispan 15.0.18.Final <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41259">#41259</a> Passkeys support in IdpUsernamePasswordForm <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41283">#41283</a> Update ua-parser to 1.6.1 </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41293">#41293</a> Remove obsolete Liquibase FK snapshot generator <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41297">#41297</a> Implement CompatibilityMetadataProvider for DB options </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41303">#41303</a> Allow for health check on main interface </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41312">#41312</a> FAPI 2.0 Message Signing Final - Add FAPI 2.0 Final message singning as default profile of client policies <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41313">#41313</a> FAPI 2.0 Message Signing Final - Documentation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41328">#41328</a> Utilise table to display Features </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41335">#41335</a> Kerberos "Server Principal" value should automatically trim leading/trailing whitespace </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41352">#41352</a> Provide simple HTTP access logs <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41354">#41354</a> Avoid OTP when logging in with passkey </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41374">#41374</a> Upgrade to Quarkus 3.24.5 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41405">#41405</a> Add log details about client assertion for client authentication with Client-JWT </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41455">#41455</a> Adds TiDB into the database test matrix </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41459">#41459</a> Query parameter "claims" not forwarded to external provider <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41551">#41551</a> Support for key size 3072 in rsa-generated key providers </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41556">#41556</a> Switch passkeys to supported <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41557">#41557</a> Update passkeys documentation after they are supported <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41558">#41558</a> Ensure cache configuration has correct number of owners </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41559">#41559</a> Simplify Cache Configuration file by removing built-in cache configurations </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41561">#41561</a> Detect and handle KC split brain clusters </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41585">#41585</a> Refactor high-availability guide to include both single and multi cluster architectures </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41613">#41613</a> Ability to display 'authenticator provider' of the WebAuthn credential <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41625">#41625</a> Login[v2]: "Update email" screen is not polished <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41666">#41666</a> Default to stretched clusters on Kubernetes when possible </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41670">#41670</a> Allow forwarding the `claims` parameter from the initial authorization request to brokered OPs </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41717">#41717</a> Upgrade to Quarkus 3.25.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41729">#41729</a> Define default topologySpreadConstraints </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41765">#41765</a> Add Azerbaijani translations <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41766">#41766</a> Add the ability to set abritrary environment variables in Keycloak CR </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41820">#41820</a> Add a warning about provider jars </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41831">#41831</a> Improve autocomplete on mobile for OTP field </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41836">#41836</a> Add config option to Configure OTP action to automatically add RecoveryCodes action upon OTP creation. </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41837">#41837</a> Remove OIDCLoginProtocolService.certsHead() <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41870">#41870</a> Kazakh (kk) locale support with translations <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41898">#41898</a> Clarify the documentation on automatic database schema downgrades <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41901">#41901</a> FGAP v2: RESET_PASSWORD capability for USERS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41933">#41933</a> Configure topology information in Infinispan </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41934">#41934</a> Infinispan 15.0.19.Final </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41950">#41950</a> Log applied cache configurations as part of debug logs </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42016">#42016</a> More flexible handling  of params, headers and entities for SimpleHTTP </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42030">#42030</a> Could the list of supported DPoP algorithms be dynamically retrieved? <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42031">#42031</a> Minor enhancements in the DPoP related codebase <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42032">#42032</a> Switch DPoP feature to supported <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42047">#42047</a> Skip configuring `jdbc-ping` stack in local mode </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42094">#42094</a> keycloak oob (out-of-band) copy button <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42096">#42096</a> Concurrently update the remote caches </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42180">#42180</a> Cache UserAgent parsing result </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42186">#42186</a> Document network latency requirements for stretched clusters </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42191">#42191</a> Document mtls considerations for probes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42203">#42203</a> Upgrade to Quarkus 3.27 LTS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42269">#42269</a> Some 409 API responses are missing from the OpenAPI spec <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42274">#42274</a> Session IDs and auth codes have less than 128 bits of entropy </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42283">#42283</a> More efficient secure ID generator </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42286">#42286</a> Support EdDSA for DPoP <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42293">#42293</a> Set Liquibase DB type based on the `db` option <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42300">#42300</a> Validate wait_timeout parameter on MySQL and MariaDB </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42304">#42304</a> Document tested and supported configurations for single-cluster deployments </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42305">#42305</a> Document that single-cluster deployments expect all Keycloak instances to serve traffic </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42308">#42308</a> Support Aurora PostgreSQL 17.5 in Keycloak's nightly run </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42342">#42342</a> Upgrade to Quarkus 3.26.2 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42356">#42356</a> Support MariaDB 11.8 LTS </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42358">#42358</a> Remove usage of the term "stretched" from single-cluster HA guides </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42374">#42374</a> Concurrent update embedded caches and database </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42381">#42381</a> [RLM] - Validate actions that support aggregating actions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42382">#42382</a> [RLM] - Immediate policies should not allow setting a time to their actions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42384">#42384</a> [RLM] Allow adding and removing actions to existing policies </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42385">#42385</a> [RLM] Scheduled time of actions should be based on the previous action </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42389">#42389</a> [RLM] Review the available event names to makre more explicit the resource type and the operation they are related to </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42392">#42392</a> Link to quay IO website for the Keycloak image in upstream <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42409">#42409</a> Wrong form to enter username and password for an unknown user <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42499">#42499</a> Follow-up: FAPI 2.0 Message Signing final version support - updating the link to the final spec <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42525">#42525</a> Catch specific expeception and add logging when there is no active request context </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42532">#42532</a> Edit Keycloak 26.4 release notes </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42547">#42547</a> Replace UUID with composite key for client session cache <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42564">#42564</a> Edit Keycloak 26.4 Upgrading Guide </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42628">#42628</a> Lazy load client sessions </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42697">#42697</a> [RLM] - Improve the Workflow JSON schema </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42705">#42705</a> Document Caffeine cache metrics </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42728">#42728</a> DPoP: documentation update <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42733">#42733</a> Test JDK 25 in CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42740">#42740</a> Possibility to enforce authorization code binding to DPoP <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42746">#42746</a> Polishing of client switch on DPoP <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42751">#42751</a> Allow EdDSA keys in the JWTClientCredentialsProvider to authenticate clients <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42755">#42755</a> [OID4VCI] Filter supported_enc_algorithms to only include asymmetric algorithms <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42756">#42756</a> Add missing Swedish translation for login theme </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42888">#42888</a> [RLM] - Allow defining steps in a workflow that can run immediate or scheduled </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42916">#42916</a> [RLM] - Dot not allow updates to workflow properties that impact the scheduled steps <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42927">#42927</a> Update OID4VCI documentation with new .well-known URL format <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42955">#42955</a> Use JDK 25 Temurin in GHA CI <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43017">#43017</a> OID4VCI in the release notes for 26.4.0 <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43035">#43035</a> Allow setting max age to the update email action </li>
</ul>

<h3>Bugs</h3>
<ul>
<li><a href="https://github.com/keycloak/keycloak/issues/26972">#26972</a> NginxProxySslClientCertificateLookupFactory unable to work with custom trust stores <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35825">#35825</a> Per client session idle time capped by realm level client idle timeout <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/35932">#35932</a> Importing a realm takes more than 1 minute when multiple others exist. <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/36716">#36716</a> invalid_request when authenticating using PAR (Pushed Authorization Request) while Kerberos is enabled <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38016">#38016</a> User session limit exceeded for both realm and client removes the wrong session <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38556">#38556</a> Consistent behaviour for User API getUsers and count <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38924">#38924</a> `--debug` does not work with docker container version of Keycloak <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/38928">#38928</a> Can't install Keycloak Operator on OpenShift via OperatorHub on ARM <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39079">#39079</a> AuthenticationFlowException when a user tries a password grant using a service account <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39091">#39091</a> Flaky test: org.keycloak.testsuite.cluster.JGroupsCertificateRotationClusterTest#testCoordinatorHasScheduleTask <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39122">#39122</a> Export fails with an unexpected error if the realm does not exist <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39608">#39608</a> Getting Keycloak exception with request 500 status code on /account with semicolon in URL <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39609">#39609</a> Users searchAttributes broken for empty value <code>admin/client-java</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39766">#39766</a> [Keycloak Operator CI] - Test local apiserver - Kube API Server did not start properly <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39854">#39854</a> Flaky test: org.keycloak.testsuite.cluster.PermissionTicketInvalidationClusterTest#crudWithFailover <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/39864">#39864</a> IdP redirect fails when user belongs to multiple organizations with organization:* scope <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40160">#40160</a> Action Tokens Copy Nonce Into JTI <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40192">#40192</a> REST Admin API - ClientsResource response with 200 OK even needed roles are missing <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40368">#40368</a> NPE during loading user groups with concurrent deletion <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40374">#40374</a> Random but frequent duplicate key value violates unique constraint \"constraint_offl_us_ses_pk2\" errors <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40383">#40383</a> KC should connect to a writer instance of PostgreSQL automatically <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40398">#40398</a> ModelDuplicateException on next login after deleting an account and back-channel logout <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40463">#40463</a> Login to Account Console produces two consecutive LOGIN events <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40557">#40557</a> Uploading JSON import in UI causes extreme lag or entirely unresponsive page since 26.1 <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40680">#40680</a> Inconsistency between UserModel.isMemberOf and RoleUtils.isMember (with LDAP involved) <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40713">#40713</a> Unable to configure TLS reloading in Keycloak version 26.2.0 or later <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40754">#40754</a> UserSession Offline removed from DB if not in cache <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40782">#40782</a> Flaky test: org.keycloak.testsuite.cluster.RealmInvalidationClusterTest#crudWithFailover <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40784">#40784</a> Default jdbc-ping cluster setup for distributed caches fails in Oracle <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40786">#40786</a> Typo in Consent Scope Representation <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40788">#40788</a> Custom scope display name not shown in Account UI <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40818">#40818</a> Identity provider links list is limited to 100 entries for a user in the admin UI <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40838">#40838</a> Mark options for additional datasources as preview <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40857">#40857</a> Unbounded login_hint Parameter Can Corrupt KC_RESTART Cookie and Break Login Flow <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40890">#40890</a> Keycloak Operator 26.3.0 fails to update to 26.3.0 <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40903">#40903</a> Proxy detection needs tweaked for insecure context warning <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40930">#40930</a> Docs: server_development/topics/themes.adoc <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40932">#40932</a> [Operator] UpdateTest.testImageChange throws TimeoutException <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40935">#40935</a> NPE thrown when encoding a token without having a client set in the session <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40945">#40945</a> Unclear documentation for setting management server as http when main server is https <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40954">#40954</a> Keycloak 26.3.0 Regression: Failed to login if web-authn is disabled <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40959">#40959</a> Update "Enabling and disabling features" documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40975">#40975</a> Make passkeys feature dependent on web_authn <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40977">#40977</a> Loglevel recorded from build phase <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40980">#40980</a> Can't update security-admin-console via admin UI with volatile sessions <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40984">#40984</a> Backchannel logout token with an unexpected signature algorithm key <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40995">#40995</a> LDAP /  ModelException: At least one condition should be provided to OR query <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/40997">#40997</a> Wildcard mappers should be implicitly handled and value propagated <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41008">#41008</a> Missing signin with passkeys feature when FORCED_REAUTHENTICATION = true <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41018">#41018</a> Flaky test: org.keycloak.testsuite.cluster.ClientInvalidationClusterTest#crudWithFailover <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41023">#41023</a> Can't send e-mails to international e-mail addresses: bad UTF-8 syntax <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41029">#41029</a> DOC: 'Running Keycloak in a Container' inconsistent <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41035">#41035</a> Skip update email required action if email attribute is not writable </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41037">#41037</a> WebAuthN Setup: OperationError: A request is already pending. <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41038">#41038</a> FIPS errors in CI </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41041">#41041</a> Able to create a client without entering Client ID <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41044">#41044</a> Federated users incorrectly listed on first load due to uninitialized userProfileProvidersEnabled <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41080">#41080</a> Permission evaluatio for resource type Clients broken <code>admin/fine-grained-permissions</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41082">#41082</a> Multiple primary key defined when attempting to upgrade after 26.3.0 <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41098">#41098</a> Locked out after upgrade to 26.3.1 due to missing sub in lightweight access token <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41103">#41103</a> Service Account users now showing in the User List <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41105">#41105</a> Unknown relation when removing realm role with --db-schema configured <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41117">#41117</a> NUL byte characters are sent from query parameters to the database causing SQL exception <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41140">#41140</a> Blank Tab in Client Registration Access Policies <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41148">#41148</a> org.keycloak.authentication.forms.RegistrationPassword#validate -> java.lang.UnsupportedOperationException <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41152">#41152</a> Docs use em-dashes instead of double dashes for SPI options in regular text <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41170">#41170</a> 'exp' and 'iat' missing from claims_supported entry in OpenID Endpoint Configuration <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41181">#41181</a> FAPI 2.0 Message Singing Final - PAR endpoind does not return an appropriate error regarding a request object <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41184">#41184</a> CVE-2025-48924 - Uncontrolled Recursion vulnerability in Apache Commons Lang </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41188">#41188</a> UserResources.addFederatedIdentity is missing OpenApi @Consumes annotation <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41204">#41204</a> UpdateTest CI failures <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41228">#41228</a> [quarkus-next] Migration tests failed for MySQL-based DB drivers <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41235">#41235</a> Group imports performance <code>import-export</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41242">#41242</a> Re-authentication with passkeys not easily possible <code>authentication/webauthn</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41268">#41268</a> `--optimized` flag and providers jar are incompatible when used with tools changing `last-modify-date` <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41287">#41287</a> Failing test in account console <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41289">#41289</a> Account test failing <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41290">#41290</a> Concurrent starts with JDBC_PING lead to a split cluster <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41295">#41295</a> Avoid additional execution of Liquibase changelog lock table statement <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41299">#41299</a> [quarkus-next] Missing comment generated by Liquibase executor in the custom script <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41331">#41331</a> Prevent sending massive amount of emails if a user clicks multiple times to get a new verify email link <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41339">#41339</a> Add and delete bundle test failing <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41388">#41388</a> Welcome page creates an temporary user <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41390">#41390</a> JDBC_PING2 doesn't merge split clusters after a while <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41418">#41418</a> Access to user details for restricted admin fails after enabling organizationin realm <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41421">#41421</a> Broken link securing-cache-communication in caching docs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41423">#41423</a> Duplicate IDs in generated all configuration docs <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41427">#41427</a> Parallel token exchange fails if client session is expired <code>token-exchange</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41466">#41466</a> [quarkus-next] @QuarkusTest fetches JARs again when executed <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41468">#41468</a> [quarkus-next] [windows] ClassNotFoundException: JvmOptionsBuilder <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41469">#41469</a> Uncaught exception cases unclosed spans in tracing <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41474">#41474</a> File choosing tests fail on Windows <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41488">#41488</a> Synchronize Maven surefire plugin with Quarkus <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41491">#41491</a> ExternalLinks are broken in documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41520">#41520</a> LDAP Import: KERBEROS_PRINCIPAL not updated when UserPrincipal changes and KERBEROS_PRINCIPAL was null on creation <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41532">#41532</a> LDAP Sync all users takes unexpectedly long in 26.3 (> 30 min) <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41537">#41537</a> Getting error 405 "Method Not Allowed" when calling the "certs" endpoint with HEAD method <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41598">#41598</a> Kerberos playwright test flaky <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41609">#41609</a> RejectImplicitGrantExecutor does not return an error when a PAR request includes Implicit or Hybrid response type <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41620">#41620</a> Typos and AsciiDoc formatting in token exchange <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41624">#41624</a> Duplicate fields in RealmRepresentation in OpenAPI JSON file <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41641">#41641</a> Cannot use `dev-file` for additional datasources <code>storage</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41643">#41643</a> Test SMTP connection fails when no port is specified <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41648">#41648</a> Flaky user profile test <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41653">#41653</a> Flaky test: org.keycloak.testsuite.oid4vc.issuance.signing.OID4VCIssuerWellKnownProviderTest#testMetaDataEndpointIsCorrectlySetup <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41662">#41662</a> TiDB Many WAITING threads during high load scenario <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41663">#41663</a> Typo in the caching doc <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41669">#41669</a> Keycloak SAML Adapter subsystem does not work in WildFly 37 <code>adapter/saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41677">#41677</a> Provider default regression <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41683">#41683</a> SAML test is flaky <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41701">#41701</a> The same text shows up twice on the e-mail validity confirmation screen <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41711">#41711</a> Another flaky SAML test <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41728">#41728</a> Node.js v22.18.0 causes JavaScript CI to fail </li>
<li><a href="https://github.com/keycloak/keycloak/issues/41744">#41744</a> Weblate does not show zh_hant for the admin UI <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41752">#41752</a> Flaky Organization test <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41755">#41755</a> Forwarded `claims` parameter from the initial authorization request to brokered OPs is not URL encoded <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41792">#41792</a> docs: Non interactive logout options missing documentation <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41799">#41799</a> Authorization filtering causes NullPointerException with "Null keys are not supported!" in searchForUserStream (26.3.1+) <code>account/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41801">#41801</a> Lack of coordination in database creation in 26.3.0 causes deployment failures (Reopen) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41804">#41804</a> OIDC identity provider token refresh fails with JsonMapperException <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41808">#41808</a> CVE-2025-7962 In Jakarta Mail 2.0.2 it is possible to preform a SMTP Injection by utilizing the \r and \n UTF-8 characters to separate different messages <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41821">#41821</a> Fix Jandex version collision to allow running tests using auth-server-quarkus-embedded <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41823">#41823</a> Test flaky due to dual certificates <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41834">#41834</a> Clicking email confirmation links in Outlook results in a "stale link" error <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41842">#41842</a> memberOf attribute empty or values with a DN that does not match the role base DN fetches all roles <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41854">#41854</a> KeycloakSession javadoc references keycloak-server.json <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41860">#41860</a> Unbalanced HTML in login form templates <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41897">#41897</a> Hibernate 7.1 breaks TiDB support <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41903">#41903</a> [Operator CI] - Test local apiserver - Could not load class with name KeycloakDistConfiguratorTest <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41906">#41906</a> Backwards incompatible changes to 26.3.0 cause NullPointerException when requesting /certificates/jwt.credential/generate-and-download <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41909">#41909</a> Admin console provider info shows "Add providers" <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41913">#41913</a> [Store IT] - UserSessionRefreshTimePolicyTest unstable <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41914">#41914</a> Role mapping `account.manage-account-links` not sufficient for Client initiated account linking <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41937">#41937</a> Display name for requireAction.idp_link, requireAction.delete_credential and requireAction.update_user_locale not mapping correctly <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41942">#41942</a> Uncaught server error: org.keycloak.models.ModelException: Database operation failed : Sync LDAP Groups to Keycloak (Custom Provider) <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41945">#41945</a> After upgrade to 26.3: Not possible to use Credentials having not-unique label <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/41994">#41994</a> Check for non-ascii local part on emails depending on SMTP configuration <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42006">#42006</a> Fix flaky tests for personal info in account console <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42012">#42012</a> Client session timestamp not updated in the database if running multiple nodes <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42018">#42018</a> Realm overrides test is flaky <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42033">#42033</a> [RLM] NPE during user authentication <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42044">#42044</a> Dynamic client authentication configuration uses wrong config <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42046">#42046</a> KeycloakRealmImport placeholder replacement provides access to sensitive environment variables. <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42050">#42050</a> Recovery Codes are shown as "another way" even if not configured <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42052">#42052</a> User Profile attribute annotation "inputType" yields in not savable attribute <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42057">#42057</a> [Operator] Update job incorrectly inherits podTemplate configuration from unsupported.podTemplate <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42069">#42069</a> Fix common failures when running the admin console tests on Firefox </li>
<li><a href="https://github.com/keycloak/keycloak/issues/42114">#42114</a> "Session/EntityManager is closed" during  application startup "singleFile" users import <code>testsuite</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42139">#42139</a> Backwards compatibility awareness <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42142">#42142</a> Dedicated client scope mappers missing <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42158">#42158</a> Bug in configuration keycoak via keycloak.conf <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42159">#42159</a> Docs: authorization_services/topics/permission-typed-resource-permission.adoc <code>authorization-services</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42164">#42164</a> [Keycloak CI - Docs] Broken links <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42165">#42165</a> [Keycloak CI - Admin UI, Account UI, Account E2E UI] Installing PNMP Error <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42178">#42178</a> Integer validation error not shown for user profile fields <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42182">#42182</a> Validation errors for required actions don't show translated messages <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42201">#42201</a> Local access required if KC_BOOTSTRAP_ADMIN_CLIENT_ID is set but not KC_BOOTSTRAP_ADMIN_USERNAME <code>login/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42208">#42208</a> Audience mapper not honored when requesting organization scope <code>authentication</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42213">#42213</a> Importing SAML IdP metadata sets Validate Signatures to false even if signing certificate is provided <code>saml</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42263">#42263</a> Quarkus config (quarkus.properties) not picked up after 26.3.0 <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42270">#42270</a> Missing double-dash in the events documentation <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42276">#42276</a> Admin UI hides local users when LDAP provider fails (generic error shown; forces workaround) <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42278">#42278</a> Flaky test: org.keycloak.testsuite.model.session.UserSessionConcurrencyTest#testConcurrentNotesChange <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42334">#42334</a> Experimental features enabled warning shown multiple times <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42335">#42335</a> Colored output is lost during startup <code>dist/quarkus</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42339">#42339</a> Allowed Client Scopes add openid scope in scope list <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42360">#42360</a> LDAP mapper test is flaky <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42369">#42369</a> Missing client session offline settings on realm level in the admin UI <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42375">#42375</a> Client to be included cannot be configured for the OID4VCITargetRoleMapper anymore <code>oid4vc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42390">#42390</a> OIDC fails if doens't have email mapper if a LDAP exists <code>ldap</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42403">#42403</a> ui-shared: Accessibility of Switch control <code>admin/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42405">#42405</a> Old hmac-generated (32bit) is recreated when order is changed in realm keys ui <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42408">#42408</a> Organization without email domain shows an error when trying to link an Identity Provider <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42419">#42419</a> Client authenticators executed multiple times <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42426">#42426</a> Guides contain broken ha links <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42496">#42496</a> Compilation error in RolePolicyConditionProvider <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42575">#42575</a> Locale selector displays incorrect label for Chinese <code>translations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42650">#42650</a> Failing device-activitiy test in account-ui tests <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42652">#42652</a> NullPointerException when persisting a client session <code>infinispan</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42678">#42678</a> Operator ClusterRoleBinding contains hardcoded namespace <code>operator</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42706">#42706</a> Incorrect scheme in the WWW-Authenticate when Authorization: DPoP used <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42716">#42716</a> The core class EdECUtilsImpl is not present in the sources jar <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42726">#42726</a> Update of sssd should add IFP section to the configuration <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42736">#42736</a> Reset password in admin UI with 'not recently used' password policy leads to error 'Device already exists with the same name' <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42737">#42737</a> The new email is mandatory error for update profile action with enabled update email <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42752">#42752</a> Keycloak build broken <code>ci</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42765">#42765</a> Can't log in to admin and account console due to Web Crypto API not being available <code>account/ui</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42769">#42769</a> Missing switch "ID Token as detached signature" in the admin console client settings <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42770">#42770</a> Introduce pending email verification message for UPDATE_EMAIL <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42786">#42786</a> Inconsistent spelling auth WebAuthn <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42792">#42792</a> IDX_EVENT_ENTITY_USER_ID_TYPE missing column EVENT_TIME <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42828">#42828</a> Remove environment information from the server-info <code>admin/api</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42833">#42833</a> Add validation of workflow steps also when adding single step to workflow <code>workflows</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42837">#42837</a> Identify-First form should disallow empty entry <code>organizations</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42856">#42856</a> Broken external link in documentation for npm.js.com <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42867">#42867</a> LOGIN event without a user session <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42877">#42877</a> Valid scope parameter in access token request is rejected with invalid_scope error <code>oidc</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42887">#42887</a> SPIFFE IdP added to login screen when created via browser <code>identity-brokering</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42918">#42918</a> Typo in the latest documentation <code>docs</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42922">#42922</a> Dynamic Client Registration invalidates the realm cache <code>core</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42949">#42949</a> Username containing a '#' is truncated in Admin Console when hiding inherited roles <code>user-profile</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/42958">#42958</a> Upgrade bc-fips dependencies <code>dependencies</code></li>
<li><a href="https://github.com/keycloak/keycloak/issues/43002">#43002</a> Delete workflow has wrong messages. <code>admin/ui</code></li>
</ul>

</div>

## https://www.keycloak.org/docs/latest/upgrading/index.html

Source: https://www.keycloak.org/docs/latest/upgrading/index.html

-

Upgrading Guide
-

-

## Upgrading Guide

Table of Contents

- Upgrading Keycloak

- Migration Changes

- Migrating to 26.8.2

- Breaking changes

- Notable changes

- Migrating to 26.8.1

- Breaking changes

- Notable changes

- Migrating to 26.8.0

- Breaking changes

- Notable changes

- Deprecated features

- Migrating to 26.7.5

- Breaking changes

- Migrating to 26.7.4

- Breaking changes

- Migrating to 26.7.3

- Breaking changes

- Deprecated features

- Migrating to 26.7.2

- Breaking changes

- Migrating to 26.7.1

- Breaking changes

- Notable changes

- Migrating to 26.7.0

- Breaking changes

- Notable changes

- Deprecated features

- Removed features

- Migrating to 26.6.5

- Breaking changes

- Notable changes

- Deprecated features

- Removed features

- Migrating to 26.6.4

- Breaking changes

- Notable changes

- Migrating to 26.6.3

- Breaking changes

- Notable changes

- Migrating to 26.6.2

- Breaking changes

- Notable changes

- Migrating to 26.6.1

- Manual migration if you migrated to 26.6.0

- Breaking changes

- Migrating to 26.6.0

- Breaking changes

- Notable changes

- Deprecated features

- Migrating to 26.5.7

- Notable changes

- Migrating to 26.5.5

- Notable changes

- Migrating to 26.5.4

- Breaking changes

- Notable changes

- Migrating to 26.5.2

- Notable changes

- Migrating to 26.5.1

- Notable changes

- Migrating to 26.5.0

- Breaking changes

- Notable changes

- Deprecated features

- Removed features

- Migrating to 26.4.6

- Notable changes

- Deprecated features

- Migrating to 26.4.3

- Breaking changes

- Notable changes

- Deprecated features

- Migrating to 26.4.2

- Breaking changes

- Deprecated features

- Migrating to 26.4.1

- Notable changes

- Migrating to 26.4.0

- Breaking changes

- Notable changes

- Deprecated features

- Migrating to 26.3.0

- Breaking changes

- Notable changes

- Deprecated features

- Removed features

- Migrating to 26.2.0

- Breaking changes

- Notable changes

- Migrating to 26.1.3

- Notable changes

- Migrating to 26.1.0

- Breaking changes

- Notable changes

- Deprecation notices

- Migrating to 26.0.6

- Security improvements for the key resolvers

- Migrating to 26.0.0

- Infinispan marshalling changes

- Operator no longer defaults to proxy=passthrough

- New method in ClusterProvider API

- Group-related events no longer fired when removing a realm

- Automatic redirect from root to relative path

- Operator scheduling defaults

- Operator&#8217;s default CPU and memory limits/requests

- Deprecations in keycloak-common module

- Consistent usage of UTF-8 charset for URL encoding

- Configuring the LDAP Connection Pool

- Custom Footer in Login Theme

- Persisting revoked access tokens across restarts

- Highly available multi-site deployments

- External Infinispan in a single-site setup

- Admin Bootstrapping and Recovery

- Application Initiated Required Action redirect now contains kc_action Parameter

- Deprecations in keycloak-services module

- Identity Providers no longer available from the realm representation

- CLI import placeholder replacement

- New Java API to search realms by name

- Keystore and trust store default format change

- Improving performance for selection of identity providers

- Removal of GELF logging handler

- Paths for common theme resources have changed

- Additional datasources now require using XA

- Hostname v1 feature removed

- Proxy option removed

- All user sessions are persisted by default

- Grace period for idle sessions removed when persistent sessions are enabled

- Support for legacy redirect_uri parameter and SPI options has been removed

- Additional validations on the --optimized startup option

- Adapter and misc BOM files are removed

- keycloak-test-helper is removed

- JEE admin-client is removed

- New generalized event types for credentials

- --import-realm option can import the master realm

- BouncyCastle FIPS updated

- setOrCreateChild() method removed from JavaScript Admin Client

- Keycloak JS

- Stricter startup behavior for build-time options

- Features renamed

- Migrating to 25.0.3

- Concurrent login requests are blocked by default when brute force is enabled

- Migrating to 25.0.2

- Improving performance for deletion of user consents

- Migrating to 25.0.0

- New Hostname options

- Persistent user sessions

- Metrics for embedded caches enabled by default

- Metrics for HTTP endpoints enabled by default

- Argon2 password hashing

- Limiting memory usage when consuming HTTP responses

- Hostname Verification Policy

- Addressed 'You are already logged in' for expired authentication sessions

- Removed a model module

- XA Transaction Changes

- Removed offline session preloading

- Specify cache options at runtime

- kcadm and kcreg changes

- Removing custom user attribute indexes

- New default client scope basic

- Removed session_state claim

- sub claim is added to access token via protocol mapper

- Nonce claim is only added to the ID token

- Changed userId for events related to refresh token

- Using older javascript adapter

- Default http-pool-max-threads reduced

- Management port for metrics and health endpoints

- Escaping slashes in group paths

- Change to class EnvironmentDependentProviderFactory

- Removal of the deprecated LinkedIn provider

- Improved performance of findGrantedResources and findGrantedOwnerResources queries

- Removing deprecated methods from AccessToken, IDToken, and JsonWebToken classes

- Method getExp added to SingleUseObjectKeyModel

- Method encode deprecated on PasswordHashProvider

- CollectionUtil intersection method removed

- Resteasy util class is deprecated

- Small changes in session lifespan and idle calculations

- External Infinispan requirements

- Oracle Database driver not part of the distribution

- Deprecated theme variables

- Methods to get and set current refresh token in client session are now deprecated

- Migrating to 24.0.4

- Partial update to user attributes when updating users through the Admin User API is no longer supported

- Migrating to 24.0.3

- Changes to the org.keycloak.userprofile.UserProfileDecorator interface

- Changes in redirect URI verification when using wildcards

- Deprecated Account REST endpoint for removing credential

- Migrating to 24.0.2

- Changes to Password Hashing

- Migrating to 24.0.0

- Changes to the Welcome theme

- Changes to the Account Console theme customization

- Keycloak JS imports might need to be updated

- Features Changes

- User Profile Changes

- Truststore Changes

- Deprecated --proxy option

- Changes to the user representation in both Admin API and Account contexts

- https-client-auth is a build time option

- Sequential loading of offline sessions and remote sessions

- Deprecated offline session preloading

- Infinispan metrics use labels for cache manager and cache names

- User attribute value length extension

- The Admin send-verify-email API now uses the same email verification template

- Removal of the deprecated mode for SAML encryption

- Changes to Password Hashing

- Operator Referenced Resource Polling

- Renaming JPA provider configuration options for migration

- Renaming model modules

- Temporary lockout log replaced with event

- Operator Customization Property Keys

- Keycloak CR resources options

- Updates to cookies

- Internal algorithm changed from HS256 to HS512

- Different JVM memory settings when running in a container

- GELF log handler has been deprecated

- Migrating to 23.0.5

- Changes in jboss-logging event messages

- Migrating to 23.0.4

- Fix handling of Groups.getSubGroups briefRepresentation parameter

- Migrating to 23.0.2

- Valid redirect URIs for clients are always compared with exact string matching

- Operator -secrets-store Secret

- Migrating to 23.0.0

- Added iss parameter to OAuth 2.0/OpenID Connect Authentication Response

- Wildcard characters handling

- Language files for themes default to UTF-8 encoding

- Changes to the value format of claims mapped by the realm and client role mappers

- Changes to password fields in Login UI

- Default Keycloak CR Hostname

- The deprecated auto-build CLI option was removed

- kc.sh and shell metacharacters

- Removed RegistrationProfile form action

- Deprecated methods from data providers and models

- GroupProvider changes

- GroupRepresentation changes

- New endpoint for Group Admin API

- RESTEeasy Reactive

- Partial export requires manage-realm permission

- Removal of the options to trim the event&#8217;s details length

- User Profile updates

- Removal of the Map Store

- Removed namespaces from our translations

- Migrating to 22.0.4

- A new parameter for specify max length of email local part

- Migrating to 22.0.2

- Never expires option removed from client advanced settings combos

- New LinkedIn OpenID Connect social provider

- Migrating to 22.0.0

- Transition from Java EE to Jakarta EE

- Upgrade to Quarkus 3

- Upgrade to Hibernate ORM 6

- Legacy Promise API removed from Keycloak JS adapter

- Export and Import perform an automatic build

- Renamed Keycloak Admin client artifacts

- Passthrough proxy mode changes

- Consistent fallback message resolving for all themes

- UserQueryProvider changes

- LDAPStorageProvider search changes

- Deprecation of Keycloak OpenID Connect Adapters

- Deprecation of Keycloak JEE SAML Adapter

- Changes for openshift-integration feature

- Removing third party dependencies

- Context and dependency injection no longer enabled to JAX-RS Resources

- Upgrading your custom JAX-RS resources

- Deprecated methods from data providers and models

- Multiple Keycloak instances

- k8s.keycloak.org/v2alpha1 changes

- Keycloak supports IPv4/IPv6 dual stack

- Migrating to 21.1.0

- Javascript engine available by default on the classpath

- Change of the default Client ID mapper of Service Account Client

- Keycloak JS adapter must be instantiated with the new operator

- Migrating to 21.0.2

- Terms and Conditions user attribute migration

- Migrating to 21.0.0

- Keycloak uses Micrometer for metrics

- Deprecated RSA_SHA1 and DSA_SHA1 algorithms for SAML

- SAML SP metadata changes

- Deprecated methods from user session provider were removed

- Custom themes using old admin console won&#8217;t work

- Curl has been removed from the container

- Migrating to 20.0.0

- RESTEasy Version Update

- H2 Version Update

- Breaking changes in the new version of Keycloak Operator

- OLM channel was changed to fast

- Deprecated methods from data providers and models were removed

- Migrating to 19.0.2

- OpenID Connect Logout Prompt

- Deploying scripts through SAML javascript protocol mapper

- UserInfo Endpoint Changes

- Migrating to 19.0.0

- New Admin Console is now the default console

- Changes to the server configuration and startup

- Potentially breaking changes to the health endpoints

- Changes using GELF / centralized log management

- Changes affecting developers

- Deprecated podDisruptionBudget in the legacy Keycloak Operator

- Deployment changes in the new Keycloak Operator

- Migrating to 18.0.0

- Step-up authentication

- OpenID Connect Logout

- Removal of the upload-scripts feature

- Account console Patternfly upgrade

- Quarkus distribution: Split metrics-enabled option into health-enabled and metrics-enabled

- Migrating to 17.0.0

- Default distribution is now powered by Quarkus

- Migrating from the preview Quarkus distribution

- Client Policies Migration : client-scopes

- Liquibase upgraded to version 4.6.2

- Migrating to 16.0.0

- WildFly 25 upgrade

- Proxy environment variables

- Deprecated features in the Keycloak Operator

- Keycloak Operator examples including unsupported Metrics extension

- Migrating to 14.0.0

- Client policies migration

- Migrating to 13.0.0

- Manual migration step needed

- Upgrade to Wildfly 23

- Upgrade to Wildfly 22

- Migrating to 12.0.2

- Read-only attributes

- Valid Request URIs

- Migrating to 13.0.0

- Upgrade to Wildfly 22

- Migrating to 12.0.0

- Upgrade to Wildfly 21

- Skip creation of user session for the Docker protocol authentication

- Upgrade to PatternFly 4

- Client Credentials Grant without refresh token by default

- Migrating to 11.0.0

- Upgrade to Wildfly 20

- LDAP no-import bugfix

- UserModel changes

- Instagram IdP migrated to new the API

- Non-standard token introspection endpoint removed

- Migrating to 9.0.1

- Legacy promise in JavaScript adapter

- Duplicated top level groups

- Migrating to 9.0.0

- Improved handling of user locale

- Deprecated methods in token representation Java classes

- Migrating to 8.0.2

- More authentication flows changes

- Migrating to 8.0.0

- New default Hostname provider

- Upgrade to Wildfly 18

- Deploying scripts to the server

- Client credentials in the JavaScript adapter

- Authentication flows changes

- User credentials changes

- Migrating to 7.0.0

- Upgrade to Wildfly 17

- Migrating to 6.0.0

- Upgrade to Wildfly 16

- New optional client scope

- Ability to propagate prompt=none to default IDP

- Migrating to 5.0.0

- Upgrade to Wildfly 15

- Migrating to 4.8.2

- Google Identity Provider updated to use Google Sign-in authentication system

- LinkedIn social broker updated to Version 2 of LinkedIn APIs

- Migrating to 4.6.0

- New default client scopes

- JavaScript adapter promise

- Microsoft Identity Provider updated to use the Microsoft Graph API

- Upgrade to Wildfly 14

- Migrating to 4.4.0

- Upgrade to Wildfly 13

- Migration to 4.3.0

- Hostname configuration

- Migrating to 4.0.0

- Client Templates changed to Client Scopes

- Changes to Authorization Services

- Migrating to 3.4.2

- Added session_state parameter to OpenID Connect Authentication Response

- Migrating to 3.2.0

- New password hashing algorithms

- ID Token requires scope=openid

- Authentication sessions and Action tokens

- Migrating to 2.5.1

- Migration of old offline tokens

- Migrating to 2.5.0

- Changes to the Infinispan caches

- Migrating to 2.4.0

- Server SPI split into Server SPI and Sever SPI Private

- Key encryption algorithm in SAML assertions

- Infinispan caches realms and users are always local

- Migrating to 2.3.0

- Default max results on paginated endpoints

- realm-public-key adapter property not recommended

- Added Infinispan cache keys

- Migrating to 2.2.0

- databaseSchema property deprecated

- Changes in Client&#8217;s Valid Redirect URIs

- Authenticate by default removed from Identity Providers

- Migrating to 2.0.0

- Upgrading from 1.0.0.Final no longer supported

- Migrating to 1.9.5

- Default password hashing interval increased to 20K

- Migrating to 1.9.3

- Add User script renamed

- Migrating to 1.9.2

- Adapter option auth-server-url-for-backend-requests removed

- Migrating to 1.9.0

- Themes and providers directory moved

- Adapter subsystems only bring in dependencies if Keycloak is on

- Client Registration service endpoints moved

- Session state parameter in authentication response renamed

- Deprecated OpenID Connect endpoints

- Updates to theme templates

- Module and source code reorganization

- For adapters, session id changed after login

- SAML SP Client adapter changes

- Migrating to 1.8.0

- Admin account

- OAuth2 token introspection

- Migrating to 1.7.0.CR1

- Direct access grants disabled by default for clients

- Option 'Update Profile On First Login' moved from Identity provider to Review Profile authenticator

- Element 'form-error-page' in web.xml not supported anymore

- IdentityProviderMapper changes

- Migrating to 1.6.0.Final

- Option that refresh tokens are not reusable anymore

- Some packages renamed

- Persisting user sessions

- Migrating to 1.5.0.Final

- Realm and User cache providers

- Uses Session providers

- Contact details removed from registration and account management

- Migrating to 1.3.0.Final

- Direct Grant API always enabled

- Database changed

- UserFederationProvider changed

- WildFly 9.0.0.Final

- WildFly, JBoss EAP and JBoss AS7 adapters

- Migrating from 1.2.0.Beta1 to 1.2.0.RC1

- Distribution changes

- Database changed

- Application and OAuth client merge

- Migrating from 1.1.0.Final to 1.2.0.Beta1

- Database changed

- iss in access and id tokens

- OpenID Connect endpoints

- Theme changes

- Claims changes

- Social migration to identity brokering

- Migrating from 1.1.0.Beta1 to 1.1.0.Beta2

- Migrating from 1.0.x.Final to 1.1.0.Beta1

- Migrating from 1.0 RC-1 to RC-2

- Migrating from 1.0 Beta 4 to RC-1

- Migrating from 1.0 Beta 1 to Beta 4

- Migrating from 1.0 Alpha 4 to Beta 1

- Migrating from 1.0 Alpha 2 to Alpha 3

- Migrating from 1.0 Alpha 1 to Alpha 2

- Upgrading the Keycloak server

- Preparing for an upgrade

- Downloading the Keycloak server

- Migrating the database

- Migration timeout configuration

- Automatic relational database migration

- Manual relational database migration

- Migrating themes

- Migrating templates

- Migrating messages

- Migrating styles

- Upgrading Keycloak adapters

- Compatibility with older adapters

- Upgrading the EAP adapter

- Upgrading the JavaScript adapter

- Upgrading the Node.js adapter

Upgrading

-
Getting Started

-
Securing applications

-
Server Administration

-
Server Developer

-
Authorization Services

-
Release Notes

Version 26.8.2

### Upgrading Keycloak

Edit this section
Report an issue

This guide describes how to upgrade Keycloak. Use the following procedures in this order:

-
Review the migration changes from the previous version of Keycloak.

-
Upgrade the Keycloak server.

-
Upgrade the Keycloak adapters.

-
Upgrade the Keycloak Client Libraries (Admin client, Authorization client, Policy enforcer). These are released independently of the Keycloak server
and could be typically updated independently of the Keycloak server as the last released version of the client libraries should be compatible with the last released version of
the Keycloak server. For more information, see the Upgrading Keycloak Client libraries.

### Migration Changes

Edit this section
Report an issue

#### Migrating to 26.8.2

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Protocol mapper management restricted to realm administrators

By default, protocol mapper create, update, and delete operations on clients and client scopes through the Admin REST API now require the
caller to have permission to manage the realm.
Previously, a delegated administrator with only permission to manage clients could create or update protocol mappers on
clients and client scopes, which allowed a privilege-escalation path where admin roles or other sensitive claims could be
mapped into tokens or assertions.

After upgrading, any callers that create, update, or delete protocol mappers on clients or client scopes through the Admin
REST API must have realm management permission — for example, by holding the manage-realm role when role-based access
control is used — unless explicitly delegated.

If a realm administrator wants delegated administrators with permissions to manage clients (or client scopes) to be able to
create, update, or delete protocol mappers, they must specify the allowed protocol mapper types in the Allowed protocol mapper types for client administrators
option. In the admin console, this is located in the Realm settings tab of the particular realm. If this list is empty (which is the default),
client administrators cannot manage any protocol mappers.

###### Allowed Protocol Mapper Types restricted in Client Registration Policies

As part of the same security fix, the permitted protocol mappers during OpenID Connect Dynamic Client Registration (DCR) client CRUD operations are now restricted.

While the default Client Registration Policies (both the Anonymous and Authenticated registration contexts) still contain the standard list of built-in mapper types (such as user property, user attribute, address, full name, pairwise subject, and SAML role list mappers) in their Allowed Protocol Mapper Types list, they are not sufficient by default.

After upgrading, the allowed protocol mappers for DCR operations are the intersection of the realm-level Allowed protocol mapper types for client administrators option
and the policy-level Allowed Protocol Mapper Types list. Since the realm-level option is empty by default, new clients cannot include protocol mappers and DCR updates
cannot add, modify, or delete protocol mappers, until the realm administrator explicitly configures the permitted mapper types in the realm settings. Existing mappers
of a disallowed type may still be included unchanged in an update.

Before adding mapper types to either configuration, carefully evaluate the security implications. Allowing protocol mapper creation
via DCR effectively grants the registering party the ability to shape token claims. Only add mapper types that are
absolutely required, and prefer managing protocol mappers through the Admin Console under a fully privileged realm
administrator account.

If you rely on Dynamic Client Registration to register clients with protocol mappers, review the mappers that your
registration flow requires and add only those specific mapper types to BOTH the policy in Clients >
Client Registration and the Allowed protocol mapper types for client administrators option in Realm Settings.

###### Admin REST API now enforces an audience check

To align with the OAuth 2.0 security recommendations (RFC 9700), the Admin REST API now verifies that bearer access tokens were issued specifically for the Admin API.
Previously, any access token was accepted regardless of its intended audience, as long as its subject had administrative access to the target realm, whether granted through realm admin roles or Fine-Grained Admin Permissions.

A new built-in client scope, kc-admin-api, provides this capability. The scope adds the realm&#8217;s Admin REST API base URL (for example, https://auth.example.com/admin/realms/my-realm, resolved from the configured frontend URL)
as an audience to the tokens issued for clients that have the scope.
The Admin REST API now requires the token to both carry this audience and include the kc-admin-api scope, so access is tied to this specific built-in scope rather than to any token that happens to carry a matching audience.
On upgrade, this client scope is created in every realm and assigned as a default client scope to the built-in clients used to access the Admin API (admin-cli and security-admin-console), so out-of-the-box access keeps working.

If you use your own clients and service accounts to obtain tokens for the Admin REST API, you must assign the kc-admin-api client scope to those clients (as a default or optional scope). Otherwise, their tokens will be rejected with a 401 Unauthorized response.

You can disable this check by setting --spi-admin&#8212;&#8203;audience-check-enabled=false. Disabling the check is strongly discouraged, as it removes an important layer of defense against token misuse.

During rolling upgrades, old cluster nodes without the Admin API audience mapper would issue admin tokens lacking the required audience attribute.
These tokens would be rejected with 401 errors when routed to upgraded nodes that enforce the audience check.

###### Limit size of InputStream on SOAP endpoints

All SAML SOAP binding endpoints introduced size limit (120000 bytes) on the request to prevent server resources exhaustion. This might prevent current Keycloak server operation.

If you want to increase/decrease this limit, start the server with the option spi-login-protocol&#8212;&#8203;saml&#8212;&#8203;max-soap-message-request-size.

Increasing limit to 512KB

bin/kc.[sh|bat] --spi-login-protocol--saml--max-soap-message-request-size=524288

For information see the login-protocol provider configuration in the All provider configuration Guide.

###### SAML identity broker requires a valid bearer subject confirmation

An assertion consumed by the SAML identity broker must now contain at least one <SubjectConfirmation> using the bearer method (urn:oasis:names:tc:SAML:2.0:cm:bearer) that validates successfully, including a <SubjectConfirmationData> element as required by the SAML V2.0 Web Browser SSO Profile.
Keycloak now rejects the login when the assertion carries no such bearer confirmation, for example when it only declares an unsupported method such as holder-of-key (urn:oasis:names:tc:SAML:2.0:cm:holder-of-key), or when the bearer confirmation has no <SubjectConfirmationData>.

Previously, when no bearer confirmation was present, subject confirmation validation was skipped and the assertion was accepted.
Because Keycloak cannot verify non-bearer confirmation methods (holder-of-key requires proof of possession of the bound key), accepting such assertions could let a proof-of-possession assertion be replayed as a bearer credential.

If you rely on Keycloak brokering an upstream identity provider, make sure that provider issues assertions with a bearer <SubjectConfirmation>, which is required by the SAML V2.0 Web Browser SSO Profile.
Keycloak does not support a subject confirmation method other than urn:oasis:names:tc:SAML:2.0:cm:bearer.

###### SAML identity broker now rejects assertions with a ProxyRestriction condition

When Keycloak acts as a SAML identity broker, it consumes the assertion issued by the upstream identity provider and issues a new assertion to the downstream client.
An assertion carrying a <ProxyRestriction> condition asks the receiving party to enforce a restriction on further assertion issuance. Keycloak does not support this condition, so it
now rejects any incoming assertion that contains a <ProxyRestriction> condition instead of brokering it. Assertions that do not carry a <ProxyRestriction> condition continue to be accepted.

Previously, the <ProxyRestriction> condition was parsed but never enforced, so these assertions were accepted contrary to the SAML 2.0 specification.

This behavior is controlled by a new Reject proxy restriction switch on the SAML Identity Provider settings, which is enabled by default.
If you rely on Keycloak brokering assertions from an upstream identity provider that sets a <ProxyRestriction> condition, disable this switch on the corresponding Identity Provider to keep accepting those assertions.
Note that Keycloak does not fully support <ProxyRestriction>: when the switch is disabled, the condition is ignored and is not propagated to the assertion issued to the downstream client, without any security validation.

###### SAML adapter now validates IdP issuer in responses and logout requests

The Keycloak SAML adapter now validates that the Issuer element in SAML responses, assertions, and logout requests
matches the IdP entity ID configured in the adapter&#8217;s keycloak-saml.xml (the entityID attribute on the <IDP>
element). Previously, the adapter verified signatures, audience, recipient, and time conditions but did not check
whether the assertion actually came from the expected identity provider.

Additionally, the adapter installation endpoints (KeycloakSamlClientInstallation and
KeycloakSamlSubsystemCliInstallation) now generate the actual realm URL as the IdP entity ID instead of the
hardcoded placeholder idp.

After upgrading, existing adapter configurations that use entityID="idp" (or any value that does not match the
realm URL returned by the Keycloak server) must be updated. The correct value is the realm base URL, for example
http://localhost:8080/realms/myrealm. The easiest way to obtain the correct value is to re-download the adapter
configuration from the Keycloak Admin Console (Clients > your-saml-client > Installation).

If the entityID in your adapter configuration does not match the issuer sent by the Keycloak server, SAML login
and logout will fail with an extraction failure error.

###### Tokens issued by the standard token exchange cannot outlive the subject token

Previously, the exp claim of the access token and the ID token issued by the standard token exchange was computed from the request time and the configured access token lifespan, with no relation to the subject_token, so a requester client could exchange each issued token again before it expired and extend the lifetime of the identity indefinitely. Starting with this release, the exp claim of both tokens is capped by the exp claim of the subject_token, and expires_in is reduced accordingly.

To restore the previous behavior, enable the new switch Allow exchange token expiration after subject token expiration on the requester client, in the OpenID Connect Compatibility Modes section of the Advanced tab, or set the standard.token.exchange.allowTokenExpirationAfterSubjectTokenExpiration client attribute. Keeping it off is recommended.

The cap applies to access and ID tokens only. Refresh tokens are controlled by the separate switch Allow refresh token in Standard Token Exchange, which is unchanged.

With Allow exchange token expiration after subject token expiration off and Allow refresh token in Standard Token Exchange on, the access token expiration can still be increased indirectly: the requester client exchanges for a refresh token, which is not capped, and refreshes it for an access token with the regular lifespan.

See the Token exchange Documentation for more information.

###### Stricter CIBA request validation

Keycloak now treats the following names as reserved internal authentication request claims for Client Initiated Backchannel Authentication (CIBA) requests:
sub, iss, aud, azp, jti, exp, iat, nbf, typ, and auth_result_id.
A CIBA request that supplies any of these names as a standalone form parameter is now rejected with an invalid_request error.
Signed authentication request objects supplied through request or request_uri can contain required JWT claims such as iss, aud, exp, iat, nbf, and jti.
All reserved names are excluded from the additional parameters copied into the internal authentication request, preventing both overwrites of existing claims and assignment to initially unset claims during deserialization.
This filtering does not replace signature verification or JWT claim validation.
Signature verification is performed for signed requests; additional checks of the issuer, audience, and validity period are performed when an applicable client policy enables the secure-ciba-signed-authn-req executor.

If your client uses these names for application-specific data, rename those parameters and update any custom authentication channel that consumes them.
Continue to include protocol claims required by signed authentication request objects.

Before issuing a new auth_req_id, Keycloak also validates that additional claims with non-null values retain their names after serialization and deserialization.
Additional claims with null values are omitted during serialization and do not cause validation to fail.
Requests that fail this validation are rejected before an authentication channel request is sent.
Custom extensions must not add additional claims that become internal authentication request properties during deserialization, even if those properties are initially unset and no duplicate JSON claim names are produced.

These checks apply to new authentication requests. They do not add duplicate-claim validation when redeeming previously issued auth_req_id values.

###### Client registration policies restrict default roles and full scope (CVE-2026-109081)

Dynamic Client Registration can no longer change the realm-wide default-role composite through the deprecated defaultRoles field, and authenticated registration can no longer enable fullScopeAllowed, unless a realm administrator removes the corresponding client registration policies.

Starting with this release:

-
A Default Roles Disabled client registration policy is added to both the anonymous and authenticated client registration policies (including during migration of existing realms).
While this policy is present, create or update requests that would add, change, or remove roles in the realm default-roles-<realm> composite through defaultRoles are rejected with HTTP 403 Forbidden.

-
The existing Full Scope Disabled policy (scope) is also added to the authenticated client registration policies (it was already present for anonymous registration).
Newly registered clients through authenticated Dynamic Client Registration have fullScopeAllowed disabled, and updates that try to enable it are rejected with HTTP 403 Forbidden.

Realm administrators who intentionally want Dynamic Client Registration to manage these settings can remove the corresponding policies under Clients &#8594; Client registration &#8594; Client registration policies.
Removing them restores the previous behavior and should be done only when the security implications are understood.
Use the Admin REST API to manage realm default roles and full scope when the policies remain in place.

This migration installs a new client registration policy provider that earlier 26.8.x nodes do not know.
A rolling upgrade is therefore not supported for this change; shut down the cluster and upgrade all nodes together (or use a recreate update) so that older nodes never process Dynamic Client Registration requests against the new policy components.

###### Auto-linking requires a trusted email (CVE-2026-97175)

Identity provider auto-linking now blocks the link when the IdP email is not verified and Trust Email is not enabled on the identity provider.
This prevents an attacker who controls a brokered account with an unverified email from being automatically linked to a victim&#8217;s existing consumer account.

If you use auto-link flows with a SAML or custom identity provider that does not set the email_verified claim, enable Trust Email on that identity provider to preserve the previous behavior.

###### Realm client session statistics respect client visibility

The Admin REST API endpoint GET /admin/realms/{realm}/client-session-stats now returns online and offline session statistics only for clients the caller is allowed to view.
It continues to require the view-realm or manage-realm role.
Previously, either realm role allowed callers to retrieve statistics for clients they could not view.
After upgrading, such callers receive fewer entries, or an empty list if no clients with sessions are visible to them.

Client visibility follows the same permission checks as the client-specific session count endpoints across RBAC, fine-grained admin permissions v1, and v2:

-
The view-clients and manage-clients admin roles grant visibility to all clients.

-
Fine-grained admin permissions v1 grant client visibility through the view, configure, or manage permission.

-
Fine-grained admin permissions v2 keep the Clients view and manage scopes independent. When access is granted only through fine-grained permissions, manage alone does not grant visibility.

Counts for visible clients continue to include all their sessions, independently of the caller&#8217;s permission to view the associated users.

###### SAML back-channel SLO via SessionIndex requires client signature

Back-channel SAML single logout that identifies the session with SessionIndex (no browser cookie) now requires the initiating client to have Client signature required (saml.client.signature) enabled.
Without a verified signature, the Issuer field is not authenticated and could be forged to terminate another client&#8217;s session.

Browser-based (front-channel) logout that carries the user&#8217;s SSO cookie is unchanged and still works for clients that do not require signatures.

If a SAML client uses back-channel SLO with SessionIndex and has Client signature required set to OFF, either:

-
Enable Client signature required and configure the client&#8217;s signing certificate, then sign LogoutRequest messages, or

-
Prefer front-channel logout so the browser cookie authenticates the request.

Newly created SAML clients already default to requiring client signatures. Deployments that import realm JSON may still have unsigned clients and are the primary group affected by this change.

###### Email verification before domain-based organization membership

Automatic membership through a linked identity provider now requires a verified email address when the organization has configured domains.
Previously, a matching email domain could grant membership before email verification. The first broker login flow now verifies an unverified address before granting membership, even when the realm&#8217;s Verify email setting is disabled.
If email delivery is unavailable, users whose addresses require local verification cannot complete onboarding.

Before upgrading:

-
Configure and test the realm&#8217;s outgoing SMTP settings under Realm settings &#8594; Email so users can receive verification links. Test first login with an unverified address matching an organization domain.

-
Review each linked identity provider&#8217;s Trust Email setting. Enable it only if the provider establishes ownership of the email addresses it supplies; do not enable it just to bypass verification.

An OpenID Connect provider returning email_verified=false still requires local verification even with Trust Email enabled. An address changed during first-login profile review also requires verification, so email delivery must work for these cases.

Existing memberships are not removed or revalidated. Review memberships previously granted from unverified addresses and remove any that should not have been granted.
Organizations without domains and invitation-based membership are unaffected. The verification requirement applies to both managed and unmanaged automatic membership, including through shared identity providers.

If verification is completed in another browser or the original authentication session is lost, users must sign in through the same identity provider account again and follow the account-linking prompts.
Verification of an unchanged address is preserved for the next onboarding retry within the configured email-verification lifespan, including with FORCE synchronization. If that temporary state expires or is lost, verification may be requested again; a different unverified address still requires verification.
Identity provider mappers using IMPORT are not replayed on this retry. Check any attributes, roles, or group assignments that onboarding relies on those mappers to supply.

Custom identity providers that synchronize email outside AbstractIdentityProvider should implement UserAuthenticationIdentityProvider.updateBrokeredEmail to expose their email verification policy before organization membership is granted.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Custom truststore in kcadm and kcreg now rejects self-signed certificates not present in the truststore

When kcadm or kcreg is configured with a custom truststore (via --truststore or config truststore), a self-signed server certificate is now only accepted if it has been explicitly imported into that truststore. Previously, any self-signed certificate was accepted regardless of the truststore contents.

If you use a custom truststore and connect to a Keycloak server with a self-signed certificate, ensure that certificate is imported into your truststore:

keytool -exportcert -alias <server-alias> -keystore <server-keystore.p12> \
  -storepass <password> -file server.crt -rfc

keytool -importcert -alias <server-alias> -file server.crt \
  -keystore <truststore.p12> -storepass <password> -noprompt

Deployments using CA-signed certificates or a truststore that already contains the server certificate are not affected.

###### In-flight browser logouts may restart during a rolling upgrade (CVE-2026-107124)

A new LOGOUT_USER_SESSION_ID auth note is now stored on every logout authentication session.
This note is used to ensure that a logout session is only reused for the same user session, preventing session reuse attacks.

The root authentication session of a browser logout now has a random id instead of the id of the user session.
That id is stored in a new LOGOUT_ROOT_SESSION_ID user session note, so that the logout session can be found again when the browser returns from an identity provider without the AUTH_SESSION_ID cookie, for example after a cross-site POST.

During a rolling upgrade, logout authentication sessions created by older nodes will not carry these notes.
If a browser is mid-logout on an older node and the request is subsequently handled by an upgraded node, the reuse guard will not match and the logout flow will restart from the beginning.
The same applies if a logout started on an upgraded node is continued on an older node.
If the browser also returns from the identity provider without the AUTH_SESSION_ID cookie, the values saved at the start of the logout, such as post_logout_redirect_uri and state, are not found, and the user is not redirected back to the client.
The logout will still complete correctly; the only observable effect is that the browser goes through the logout redirect sequence a second time or is not redirected back to the client.
No user action is required.

###### The admin-permissions client is treated as an internal client

When fine-grained admin permissions V2 are enabled on a realm, the admin-permissions client holds the whole authorization model of that realm.
This client is now treated as an internal client, the same way the realm-management client already is, so it can no longer be managed through the Admin REST API.
Previously, an administrator with a manage permission on clients could update it, including changing its clientId, even though the access.manage field returned for the client was already false.

After upgrading, requests that update the admin-permissions client are rejected with a 403 status.
Requests that delete it are also rejected with a 403 status, where previously they were rejected with a 400 status.
Configuring the permissions and the policies of the realm is not affected, as it requires the manage-realm role rather than a permission on the client.

###### User storage periodic sync runs at the configured period again

Periodic full and changed-users synchronization for a user storage provider now starts every fullSyncPeriod or changedSyncPeriod seconds, as documented.
A regression caused a sync to run only on every other scheduled tick, so the effective interval was about twice the configured period, whenever a single sync took longer than roughly one second.
The provider&#8217;s last-sync time is now recorded when a sync starts rather than when it finishes, so the schedule no longer drifts by the sync duration.

If you previously lowered fullSyncPeriod or changedSyncPeriod to compensate for the doubled interval, review those values.

###### Parsing SAML 1.1 requests disabled by default

SAML protocol version 1.1 has never been supported by Keycloak. However, parsers for the SAML 1.1 version have been enabled by mistake. From this release on they are disabled by default and can be re-enabled using --spi-login-protocol&#8212;&#8203;saml&#8212;&#8203;enable-saml11=true option when starting the server.

If you are using obsolete SAML 1.1 protocol you should stop using it as soon as possible.

For information see the login-protocol provider configuration in the All provider configuration Guide.

#### Migrating to 26.8.1

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### SMTP StartTLS is required when enabled (CVE-2026-107121)

Previously, when a realm SMTP configuration had Enable StartTLS enabled, Keycloak used opportunistic STARTTLS.
If the SMTP server did not advertise STARTTLS, or a network attacker stripped the advertisement, Keycloak continued and sent credentials and message content in plaintext.

Starting with this release, when StartTLS is enabled, Keycloak requires a successful STARTTLS upgrade before authentication or message data is sent.
If the SMTP server does not support STARTTLS, sending email fails instead of falling back to plaintext.

If email delivery fails after upgrading, verify that your SMTP server supports STARTTLS, or disable Enable StartTLS if you intentionally use plaintext SMTP without TLS.

###### X.509 authenticators process key usage and extended key usage validations correctly

The X.509 user authenticators (X509/Validate Username Form for browser authentication and X509/Validate Username for direct access grants) include two optional configuration settings for key usage and extended key usage. These settings allow administrators to validate the presence of specific purposes within the corresponding certificate extensions. Previously, validation only occurred if the extension was marked as critical in the certificate. Starting with this version, validation is performed regardless of the critical status.

Although the previous behavior was considered a bug, a new provider option is available for each authenticator to revert to the legacy validation if necessary.

bin/kc.[sh|bat] start --spi-authenticator--auth-x509-client-username-form--legacy-critical-behavior true \
  --spi-authenticator--direct-grant-auth-x509-username--legacy-critical-behavior true

See X.509 client certificate user authentication for more information.

###### X.509 authenticators load CRL files only from the conf directory

Keycloak now loads a CRL file for X.509 client certificate authentication only when the file path resolves to a location inside the conf directory of the Keycloak installation.
This applies to the CRL Path option and to CRL distribution points that contain a file path.

If a CRL file is stored outside the conf directory, move or mount the file into the conf directory and set the CRL Path option to the file path relative to that directory.

###### Limiting the size of CRL and OCSP responses for X.509 authenticators

Previously, Keycloak applied a general limit to the size of responses received from external HTTP servers. Starting with this release, the same limit also applies when X.509 authenticators load CRLs over HTTP or communicate with OCSP servers. By default, responses are limited to 10 MB to help prevent denial-of-service attacks.

You can use the following provider option to increase or decrease the limit.

Restricting the consumed responses to 1 MB

bin/kc.[sh|bat] --spi-connections-http-client-default-max-consumed-response-size=1000000

###### Mandatory signature validation for OIDC identity provider backchannel logout tokens

Keycloak now always validates the signature of backchannel logout tokens received from external OIDC identity providers, regardless of the Validate Signatures setting on the identity provider configuration. This change addresses CVE-2026-18569, where an unauthenticated attacker could forge unsigned logout tokens (using alg=none) to force-logout targeted users when signature validation was disabled.

The OIDC Back-Channel Logout 1.0 specification mandates that logout tokens MUST be signed and that alg=none is explicitly prohibited. Keycloak now enforces this requirement.

Other token types (ID tokens, access tokens) continue to respect the Validate Signatures setting as before.

If your OIDC identity provider has Validate Signatures set to OFF and uses backchannel logout, you must configure the identity provider&#8217;s public key so that Keycloak can validate logout token signatures. Either:

-
Set Use JWKS URL to ON and configure the JWKS URL pointing to the external IDP&#8217;s JWKS endpoint, or

-
Provide the IDP&#8217;s public key directly via the Validating Public Key field and, if needed, its key ID via the Validating Public Key Id field.

###### Identity provider client secret must be re-entered when changing its destination (CVE-2026-15943)

When reading an OpenID Connect, OAuth 2.0, or social identity provider through the Admin REST API, the clientSecret is returned masked as .
Previously, an update that sent this masked value back always kept the stored secret, even if the request also changed where that secret is sent.
A user with the manage-identity-providers role could therefore point the identity provider at an attacker-controlled token endpoint and have Keycloak send the real client secret there.

Starting with this release, the stored secret is kept only when the fields that determine where and how it is sent are unchanged: clientId, clientAuthMethod, tokenUrl, tokenIntrospectionUrl, and baseUrl (GitHub and OpenShift), as well as tenantId (Microsoft) and sandbox (PayPal).
If any of these change while the request still contains the masked value, the update is rejected with HTTP 400 Bad Request and the identity provider is left unchanged.
To apply such a change, include the actual clientSecret in the request.
The Admin Console clears the Client Secret field automatically when one of these fields is edited so that you can enter it again.

The providerId of an existing identity provider can no longer be changed through an update request; sending a different value is rejected with HTTP 400 Bad Request.

Scripts and tools that read an identity provider, modify one of the fields above, and write it back (for example, kcadm.sh update identity-provider/instances/<alias> -s config.tokenUrl=&#8230;&#8203;) must now also pass the client secret (-s config.clientSecret=&#8230;&#8203;).
Updates that change other settings, or that use a ${vault.<key>} expression as the secret, are not affected.

Custom identity providers whose secret is sent to a destination derived from provider-specific configuration can take part in this check by overriding IdentityProviderModel#canReuseMaskedClientSecret in the model returned by IdentityProviderFactory#createConfig().
Providers extending OAuth2IdentityProviderConfig can instead override getClientSecretDestinationConfigKeys() and isClientSecretDestinationChanged().

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Kerberos username/password authenticator performs local service-ticket round trip

Previously, the Kerberos provider authenticated the user only against the KDC server by performing an AS-REQ/AS-REP exchange. Consequently, authentication could succeed against an unintended or rogue KDC if it was inadvertently selected. This applied only to direct Kerberos username and password authentication, never to browser-based SPNEGO/negotiate authentication.

Starting with this release, after authenticating the user, Keycloak performs an additional service-ticket round trip for its configured service principal. A service ticket is requested using TGS-REQ/TGS-REP and validated with the configured local keytab.

Although no issues are expected, the previous behavior can be restored with the following provider options for the LDAP and Kerberos standalone providers:

bin/kc.[sh|bat] start --spi-storage--ldap--disable-kerberos-authentication-round-trip true \
  --spi-storage--kerberos--disable-kerberos-authentication-round-trip true

###### Registration access tokens are rejected by client registration endpoints of a different protocol

Updating or deleting a client through a client registration endpoint whose protocol does not match the client, such as using a SAML client&#8217;s registration access token against the openid-connect endpoint, is now rejected with 400 invalid_client, matching the behavior that already applied to read requests. Use the protocol-agnostic clients-registrations/default endpoint or the Admin REST API to manage clients of other protocols.

###### Semicolons are no longer treated as query parameter delimiters

Previously Keycloak treated the semicolon (;) as a query parameter delimiter in addition to the ampersand (&), so a request such as /path?a=1;b=2 was parsed as two parameters.
Because different layers of the server applied this rule inconsistently, the parameters used to process a request could differ from those used to verify its signature.
Keycloak now treats the semicolon as a literal character, so the same request yields a single parameter.
If any of your clients rely on the semicolon as a query parameter delimiter, update them to use the ampersand instead.

###### Conditional OTP authenticator now requires a trusted proxy for header-based rules

The Skip OTP for Header (SKIP_OTP_FOR_HTTP_HEADER) option in the Conditional OTP authenticator now verifies both that Keycloak is configured in reverse proxy mode (via --proxy-headers) and that the request arrived through a trusted proxy. If proxy headers are not configured, or if the proxy is not trusted, the skip-header rule is ignored and OTP is not skipped.

The Force OTP for Header (FORCE_OTP_FOR_HTTP_HEADER) option is not affected by this change because forcing OTP is always the safer direction.

Both options should only be used when Keycloak is configured in reverse proxy mode with headers correctly overwritten by the proxy. Without this, any client can inject a matching header value in their request and influence the OTP decision. See Header filtering recommendations for more details.

#### Migrating to 26.8.0

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Client secret no longer returned for view-only client permissions

The Admin REST API endpoints for retrieving client representations (GET /admin/realms/{realm}/clients and GET /admin/realms/{realm}/clients/{id}) no longer include the client secret in the response when the caller only has view-clients permission.
To view the client secret, the caller must have manage-clients permission.

Previously, any caller with the view-clients role could read client secrets from the API response, which posed a security risk as it allowed read-only administrators to access sensitive credentials.
After upgrading, callers with only view-clients permission will see a masked placeholder () instead of the actual secret value.

If you have delegated administrators or automation that reads client secrets using the view-clients role, ensure they are granted the manage-clients realm admin role or equivalent manage permission on the Clients resource type.

###### initiating_idp logout parameter ignored by default

The initiating_idp query parameter on the OIDC RP-initiated logout endpoint is now ignored by default.
This parameter suppressed the logout at the upstream identity provider for the referenced broker.

After upgrading, Keycloak always performs the upstream identity provider logout during a browser logout, regardless of the initiating_idp parameter.
To handle logout initiated by an upstream identity provider, rely on the standard OIDC back-channel or front-channel logout mechanisms instead.

To temporarily restore the previous behavior, enable the allow-initiating-idp-logout-param server option for the OpenID Connect provider.
This option is deprecated and will be removed in a future release.

###### X509 user authentication requires CA Subject DN

Following the changes made to the X509 client authenticator, in this release the user counterparts also require the Certificate Authority subject DN option.
The new configuration attribute is multi-valued and identifies the trusted anchor CA (or CAs) for user certificates.
The new option is now compulsory in the admin console.
Additionally, the option Revalidate Client Certificate should always be enabled to get the root certificate for the chain and check its subject DN, so it is now deprecated and no longer presented in the console.
Previous configurations still work to maintain backwards compatibility, but the new behavior will be enforced in the next major version.

Note that Keycloak&#8217;s trust store (or mTLS store) is shared across all realms.
The new configuration allows specifying the correct CAs for user certificates and avoids interference with other unrelated CAs.

Revalidating certificates can be problematic in certain installations (for example if a proxy is configured for TLS termination and the certificates are passed to Keycloak using headers).
The trust-store or mTLS store in Keycloak should always be configured correctly to validate the client certificate chain.
Please see Using a reverse proxy and Configuring trusted certificates for mTLS, for more information if you are using a TLS termination proxy and X509 client authentication.

###### Disabled clients are no longer added to the token audience

A disabled or removed client is never added to the aud claim of a token, and its client roles are not present in the resource_access claim.
Tokens are still issued, only without that client, so logins and refreshes keep succeeding.
This change addresses CVE-2026-93999.

For more details, see Disabled clients and the audience in the Server Administration Guide.

###### Resource URI matching in Authorization Services normalizes matrix parameters, dot segments, percent-encoding, and query/fragment components

When matching an incoming request URI against a resource URI configured in Authorization Services (the policy enforcer and the UMA permission endpoint), the URI is now normalized before comparison:

-
Matrix parameters (for example ;jsessionid=...), including percent-encoded (%3B), are stripped.

-
Dot segments (for example /foo/../admin, /./admin), including percent-encoded (%2E%2E, %2e.), are resolved.

-
Percent-encoded slashes (%2F) are decoded, and any duplicate slashes this produces are collapsed.

-
A trailing slash is stripped.

-
The query string and fragment are dropped before matching, so a resource configured for /api/admin also matches, for example, /api/admin?foo=bar and /api/admin#section.

This prevents a mutated form of a protected resource&#8217;s URI from evading its configured policy and falling through to a more permissive resource, such as a catch-all /* resource.

Resources configured with a full absolute URI (a scheme and authority, for example https://my.domain/api/admin) are unaffected beyond their path component — the scheme and authority are preserved, and only the path is normalized.

If your Authorization Services configuration relies on distinguishing resources by matrix parameters, dot segments, trailing slashes, or query string/fragment content in the resource URI, review your resource and policy configuration, since these are now treated as equivalent to their normalized form.

###### Identity provider mappers no longer grant administrative roles by default (CVE-2026-12388)

Identity provider mappers can grant realm roles to brokered users or add them to groups.
Previously, an administrator who only held the manage-identity-providers permission could configure such a mapper to grant an administrative role or to add users to a group that carries administrative roles, escalating their own privileges beyond what that permission is meant to allow.

Identity providers now have an allowAdminRoleMapping setting that controls whether their mappers may assign administrative roles, either directly or through group membership.
The setting defaults to false, including for identity providers that already exist when you upgrade.
While it is disabled, any mapper that would grant an administrative role or add a user to a group that carries administrative roles is blocked, both when the mapper is created or updated and when a user logs in through the broker.
Only an administrator with the manage-realm permission can enable the setting.

After upgrading, if you rely on identity provider mappers to assign administrative roles or to add brokered users to groups that carry administrative roles, an administrator with the manage-realm permission must enable Allow granting admin roles via mappers on each affected identity provider.
Note that this change does not remove existing role or group assignments that may have been previously granted by identity provider mappers. If such removal is needed it needs to be done explicitly.

##### Notable changes

###### Secrets referenced by OIDC Client CRs now require a label

Kubernetes Secrets referenced via spec.client.auth.secretRef in a KeycloakOIDCClient CR must now carry the label operator.keycloak.org/kind: KeycloakOIDCClient.
Without this label the operator treats the Secret as missing and reports a HasErrors status condition on the CR, even if the Secret exists.

This change prevents arbitrary Secrets in the namespace from being read by the operator.

If you already have Secrets used by OIDC Client CRs, add the required label before upgrading:

kubectl label secret <secret-name> operator.keycloak.org/kind=KeycloakOIDCClient

###### Refresh token expiration now reflects the session idle timeout

When Offline Session Max Limited is disabled (the default), offline refresh tokens previously had no exp claim and the token response returned refresh_expires_in: 0.
The server still enforced the Offline Session Idle timeout and rejected refresh attempts after that window with invalid_grant.
For all refresh tokens, the exp claim and refresh_expires_in were previously based only on the client session idle and max lifespan timeouts, without considering the user session idle timeout.

Offline refresh tokens now always include an exp claim.
For all refresh tokens (online and offline), the expiration is now capped by the user session idle timeout, so refresh_expires_in reflects the minimum of the session idle timeout and any client-specific session idle timeout.
This allows clients to proactively refresh before the idle window closes instead of encountering unexpected invalid_grant errors.

###### NO_PROXY entries with leading dots or spaces after commas now parsed correctly

NO_PROXY entries with a leading dot (for example, .corp.com) or whitespace after a comma (for example, localhost, internal.corp.com) previously failed to match silently, causing traffic to go through the proxy despite the exclusion rule.
Both patterns are now handled correctly.

If your deployment relied on this broken parsing and routed traffic through the proxy intentionally by using a leading-dot entry as a no-op, that traffic will now bypass the proxy after upgrading.

###### kcadm and kcreg now enforce owner-only permissions on existing configuration files

The kcadm and kcreg CLI tools now set owner-only file permissions (0600) on their configuration files every time credentials are written, not only when the file is first created.
Previously, if a configuration file already existed with broader permissions (for example, 0644), the tools would store access tokens and other sensitive credentials without restricting the file permissions, which posed a security risk as it allowed other users on the same system to read the stored tokens.

After upgrading, any pre-existing configuration file with group- or world-readable permissions will be automatically restricted to owner-only access the next time kcadm config credentials or kcreg config credentials is executed.
No manual action is required.

###### Login failures now stored in the database by default

Login failure data for brute force detection is now stored in the database by default, instead of only in the embedded Infinispan loginFailures cache.
This ensures that temporarily locked-out users remain locked out across cluster restarts, and reduces memory consumption from accumulated login failure entries.

This change is controlled by the new login-failures versioned feature.
The previous in-memory behavior (login-failures:v1) is deprecated.
To restore it, set --features=login-failures:v1.
Note that login-failures:v1 is incompatible with the stateless feature.

Deployments using the multi-site or clusterless features continue to store login failure data in the external Infinispan cluster, regardless of the login-failures feature version.

As a trade-off, users may observe increased database connection usage and higher CPU usage on the database.

The option spi-brute-force-protector-default-brute-force-detector-allow-concurrent-requests is deprecated and has no effect with login-failures:v2.
Instead, concurrent logins for the same user are executed serially for each node.

###### Stateless feature promoted from preview to supported

The stateless feature has been promoted from preview to supported.
It is disabled by default and can be enabled with --features=stateless.

If you previously relied on --features=preview to enable the stateless feature, you must now enable it explicitly with --features=stateless, as --features=preview no longer activates supported features.

###### Clusterless feature will be removed

The experimental clusterless feature will be removed in a future release.
The stateless feature is the successor for running Keycloak without depending on an external Infinispan cluster.
While clusterless offloads all session data to an external Infinispan cluster, stateless stores session data in the database and uses the embedded Infinispan only as a cache.

If you are using --features=clusterless, migrate to --features=stateless before upgrading to a future release.

###### AuthZEN changes

The experimental AuthZEN endpoints now require the caller to authenticate with a confidential client&#8217;s access token.
Previously, a user&#8217;s access token was also accepted.

###### Client session listings filter sessions by user visibility

The Admin REST API endpoints for listing client sessions (GET /admin/realms/{realm}/clients/{id}/user-sessions and GET /admin/realms/{realm}/clients/{id}/offline-sessions) now filter out sessions belonging to users that the caller does not have permission to view.
Previously, any caller with the view-clients role could see all user sessions for a client, potentially exposing user identities to callers without the view-users role.
After upgrading, callers without view-users permission will see fewer results from these endpoints.

###### Administrators that can map a role can also view it

An administrator that is allowed to map a role to a user is now also allowed to view that role. This applies to the manage-users realm admin role, to the map-role and map-roles permissions of fine-grained admin permissions V1, and to the map-role operation of the Roles resource type in fine-grained admin permissions V2.

Previously, viewing a realm role additionally required the view-realm role, or a view permission on the client for a client role. As a result, the role mappings of a user or group returned by GET /admin/realms/{realm}/users/{id}/role-mappings and GET /admin/realms/{realm}/groups/{id}/role-mappings omitted the roles an
administrator could map but not view, the client-level endpoints GET /admin/realms/{realm}/users/{id}/role-mappings/clients/{client} and GET /admin/realms/{realm}/groups/{id}/role-mappings/clients/{client} returned 403 Forbidden without a view permission on the client, and the realmRoles and clientRoles of a group returned by GET /admin/realms/{realm}/groups/{id} were filtered by the same rule.

Now all these endpoints return the roles the administrator is allowed to view or map, and filter out the remaining roles instead of returning 403 Forbidden.

After upgrading, these administrators can also read the role through GET /admin/realms/{realm}/roles-by-id/{id}, including its attributes and composites. Reading the management permission references of a role with fine-grained admin permissions V1 still requires permission to view the realm or the client the role belongs to.
Roles that an administrator can neither view nor map remain hidden. The only difference for these administrators is that the client-level role mapping endpoints now return an empty list instead of 403 Forbidden when they have no view permission on the client.

###### Client Secret Rotation is now enabled by default

The client-secret-rotation feature has been promoted from preview to supported and is now enabled by default.
If you previously enabled this feature explicitly with --features=client-secret-rotation or --features=preview, that configuration is no longer required.

###### SCIM API is now enabled by default

The scim-api feature has been promoted from preview to supported and is now enabled by default. If you previously enabled this feature explicitly with --features=scim-api or --features=preview, that configuration is no longer required.

###### show-config now masks all SPI option values

The show-config command now masks all SPI option values.
The command is not currently aware of provider factory configuration property metadata, so it cannot determine whether a property is marked as isSecret.

###### Redesigned identity provider buttons on the login page

The social identity provider section on the login page has been redesigned with updated icons and layout.
For details, see the GitHub issue.
Custom login themes that override social-providers.ftl or apply CSS targeting the identity provider icons may render incorrectly after upgrading.

Test your custom login theme to ensure the identity provider buttons display correctly.

###### Extension migration when using the Vert.x HTTP client

When the experimental Vert.x HTTP client is enabled (--features=http-client:v2), getHttpClient() returns a compatibility bridge that translates Apache API calls to Vert.x internally, so existing extensions continue to work without changes.

Extension providers should migrate to one of:

-
SimpleHttp.create(session) for general HTTP calls (GET, POST, PUT, DELETE with headers, parameters, and JSON/form bodies).

-
The provider-neutral helper methods on HttpClientProvider: getString(uri), getInputStream(uri), postText(uri, text).

These APIs work identically with both the Apache and Vert.x clients. For details, see the Configuring outgoing HTTP requests guide.

###### Token introspection act claim now uses user ID for sub

The token introspection endpoint previously set the act.sub field to the impersonator&#8217;s username.
It now uses the impersonator&#8217;s user ID to be consistent with the act claim in JWT access tokens and ID tokens.
The preferred_username field has been added to the introspection act object for consumers that need the impersonator&#8217;s username.

If you have resource servers that parse act.sub from introspection responses and expect a username, update them to read act.preferred_username instead.

###### Group policy matching for bare group names (CVE-2026-19608)

Group-based policies in Authorization Services use the groups claim from the token as the first source of truth.
When the claim is not defined or empty, the policy falls back to the user&#8217;s actual group memberships from the realm.
Bare group names in token claims are now resolved to top-level realm groups only.
Previously, a bare name like Admins in a group claim would match any group named Admins regardless of its position in the group hierarchy.
This allowed users who are members of one group to satisfy policies targeting a different group with the same name at a different path.

If your deployment uses the Group Membership protocol mapper with Full group path disabled and relies on group policies targeting nested groups, enable Full group path in the protocol mapper configuration so that tokens include the complete group path (for example, /Organization/Admins instead of Admins).

Group names that contain slashes (for example, a group named /Organization/Admins) are now resolved as top-level group names first, before being treated as paths.
This prevents a group name from being confused with a nested group path.

Group policies that use full group paths in claims are not affected unless a top-level group name is identical to a nested group path.
In that ambiguous case, the top-level group name takes precedence.

###### Token exchange delegation now requires FGAP V2 permissions

The experimental token exchange delegation feature no longer uses the impersonation role from the realm-management client to authorize delegation.
Instead, delegation is controlled exclusively through Fine-grained admin permissions version 2 (FGAP V2) using the new delegate scope on the Users resource type and the delegate-members scope on the Groups resource type.

If you were previously using delegation with the impersonation role, you need to:

-
Enable Admin Permissions (FGAP V2) on your realm.

-
Create a User permission with the delegate scope and assign a policy targeting the administrators or service accounts that should be allowed to delegate.
Alternatively, create a Group permission with the delegate-members scope to grant delegation for members of a specific group.

FGAP V1 does not support delegation permissions.

###### Token exchange delegation scope renamed from delegation to delegation:user

The parameterized client scope used by the experimental token exchange delegation feature has been renamed from delegation to delegation:user to better reflect that this scope targets delegation to a specific user (administrator).

The full scope format in token requests changes from delegation:<administrator> to delegation:user:<administrator>.
For example, a scope value that was previously delegation:admin1 is now delegation:user:admin1.

During migration, the delegation:user and delegation:client client scopes are automatically created in existing realms as Optional client scopes.
Delegation also requires configuring a delegation permission through FGAP V2. If you had a delegation client scope from a previous version, it can be safely removed after migration.
Update clients and automation to request delegation:user:<administrator>.

###### Email is no longer marked as verified by other flows

Previously, some flows marked the email of a user as verified even though their purpose was not email verification.
This could make an account registered by a different party than the owner of the email address look trusted.
An email is now marked as verified only when the user completes an email verification.
This changes the behavior of identity provider account linking by email, of admin-initiated action emails that do not include the Verify Email action, and of the verifiable credential offer emails of the OID4VCI feature.
The Trust Email setting of identity providers and LDAP federation is not affected, as it is an explicit decision of the administrator to trust the email from the external source.

###### Offline session expiration indexes rebuilt with session bucket and coarse refresh columns

The OFFLINE_USER_SESSION table has a new LAST_SESSION_REFRESH_COARSE column and updated indexes IDX_USER_SESSION_EXPIRATION_CREATED and IDX_USER_SESSION_EXPIRATION_LAST_REFRESH.
On PostgreSQL and Microsoft SQL Server, IDX_OFFLINE_USS_BY_BROKER_SESSION_ID is also rebuilt as a filtered index.
If the table contains more than 300000 entries, Keycloak will skip the index creation by default during the automatic schema migration and instead log the SQL statement on the console during migration to be applied manually after Keycloak&#8217;s startup.
See the Upgrading Guide for details on how to configure a different limit.

###### Automatic non-blocking index creation after startup

When Keycloak skips creating an index during schema migration because the table exceeds the row count threshold, the index checker now automatically creates the missing index in the background after startup on databases that support non-blocking index creation.
This applies to PostgreSQL (CREATE INDEX CONCURRENTLY), Oracle (CREATE INDEX &#8230;&#8203; ONLINE), MySQL/MariaDB (online DDL by default), and Microsoft SQL Server Enterprise, Developer, and Azure SQL editions (CREATE INDEX &#8230;&#8203; WITH (ONLINE = ON)).

On PostgreSQL, if an invalid index exists from a previously failed CREATE INDEX CONCURRENTLY, Keycloak detects it, drops it, and recreates it automatically.

On databases that do not support non-blocking index creation, or when the migration strategy is set to manual or validate, Keycloak continues to log the SQL statement for manual execution without creating the index automatically.

###### Disabling caching of persistent user sessions

Caching of persistent user sessions in the embedded Infinispan can be disabled.
Recent optimizations to the database layer, including async commits, improved indexes, and cheaper refresh-date updates, make persistent sessions without caching a viable option.
Disabling the cache reduces memory usage and network traffic between nodes, enabling smoother rolling updates.

Users may observe increased database connection usage and higher CPU usage on the database if they are using token introspection or token exchange extensively.
For users already using persistent sessions, the database&#8217;s own caching layer should prevent any additional IOPS.

To disable caching, set --spi-user-sessions--infinispan--use-caches=false.

###### Certificate Common Name truncated to 64 characters

When Keycloak generates self-signed certificates (for example, during SAML client creation), the Common Name (CN) is now truncated to 64 characters to comply with the RFC 5280 ub-common-name upper bound.
Previously, values longer than 64 characters, such as long client IDs, were used as-is.
With the BouncyCastle 1.85 update, this caused certificate generation to fail.

If you have tooling that inspects the CN of Keycloak-generated certificates and expects it to match a value longer than 64 characters, be aware that the CN may now be shorter.

###### Transaction isolation level changed to READ COMMITTED for MySQL and MariaDB in stateless mode

When the stateless feature is enabled, Keycloak now sets the transaction isolation level to READ COMMITTED for MySQL and MariaDB.
This prevents deadlocks that occur under concurrent logins.
If binary logging is enabled with binlog_format = STATEMENT, this change will cause write operations to fail.
Keycloak logs an error at startup when it detects this incompatible setting.

See the Transaction isolation level in stateless mode section in the database configuration guide for details on binlog_format requirements.

Changing the default transaction isolation level for all modes is being considered for a future release.

###### Galera Cluster considerations

Galera Cluster is not a supported database configuration for Keycloak.
The guidance in this section is provided on a best-effort basis.
Before reporting bugs, reproduce them with a supported database configuration first.

On a multi-writer Galera setup, concurrent writes to the same row on different nodes can trigger certification failures, and asynchronous replication can cause stale reads.
Keycloak logs an error at startup when it detects Galera with wsrep_sync_wait = 0.

See the Galera Cluster section in the database configuration guide for recommended settings and limitations.

###### Asynchronous commit on MS SQL Server and Oracle databases

The asynchronous commit optimization, previously available only on PostgreSQL, now also supports MS SQL Server and Oracle databases.
Transactions that update only ephemeral tables like persisted user sessions, client sessions, login failures, or events will use delayed/asynchronous commit, improving throughput.
Logouts will still force a synchronous commit.

On MS SQL Server, the DBA must enable delayed durability first: ALTER DATABASE &#8230;&#8203; SET DELAYED_DURABILITY = ALLOWED.
On Oracle, no database-level configuration is required.
On both databases, the optimization is automatically disabled when using XA datasources (--transaction-xa-enabled=true).

You can opt out of this feature by setting --spi-connections-jpa--quarkus--async-commit=false.

###### Stateless feature requires a distinct cluster name

The stateless feature now requires --cache-embedded-cluster-name to be set explicitly to a value other than the default ISPN.
Keycloak refuses to start if the stateless feature is enabled and this option is missing or still set to ISPN.

Previously, the cluster name had to be configured through the low-level SPI option spi-cache-embedded--default--cluster-name (or the environment variable KC_SPI_CACHE_EMBEDDED__DEFAULT__CLUSTER_NAME).
This option is now superseded by the first-class CLI option --cache-embedded-cluster-name (environment variable KC_CACHE_EMBEDDED_CLUSTER_NAME).

If you use the stateless feature, add --cache-embedded-cluster-name=<unique-name> to your startup command with a name that is unique per deployment.
Two deployments sharing the same database must use different cluster names so that cross-cluster cache invalidation works correctly.

###### First-class CLI options for cluster and node name

The embedded cache cluster name and node name are now configurable with the first-class CLI options --cache-embedded-cluster-name (environment variable KC_CACHE_EMBEDDED_CLUSTER_NAME) and --cache-embedded-node-name (environment variable KC_CACHE_EMBEDDED_NODE_NAME).
These replace the low-level SPI options spi-cache-embedded--default--cluster-name and spi-cache-embedded--default--node-name.
The SPI options continue to work but the new CLI options are recommended.

The node name appears in Infinispan and JGroups log messages, metrics tags, and management tools.
By default, a random name is generated on each start, which makes it difficult to correlate metrics and logs across restarts.
Setting a stable node name improves observability, especially with tools such as Grafana dashboards and log aggregation.

Keycloak Operator

When deploying with the Keycloak Operator, this is now set automatically to the Kubernetes Pod name.
No additional configuration is needed.

Standalone Kubernetes deployments (without the Operator)

Add the following environment variable to your pod spec to set the node name to the Pod name:

env:
  - name: KC_CACHE_EMBEDDED_NODE_NAME
    valueFrom:
      fieldRef:
        fieldPath: metadata.name

Bare-metal or VM deployments

Pass --cache-embedded-node-name=<name> with a value that uniquely identifies each node, for example the hostname.

###### Validating cluster names when using jdbc-ping discovery

Keycloak nodes that use the jdbc-ping cluster stack periodically check whether other Keycloak deployments with a different cluster name are connecting to the same database.
If this is detected and the stateless feature is not enabled, each node logs an error and reports itself as unhealthy via the health endpoint.

The stateless feature provides the cross-cluster cache invalidation mechanism that makes it safe for separate Keycloak deployments to share a database.
Without it, realm and authorization data cached by one deployment is never invalidated when the other deployment makes a change, which leads to stale caches and incorrect behavior.

Impact on blue-green deployments

A standard blue-green upgrade keeps only one cluster active at a time: the old cluster is fully shut down before the new one starts receiving traffic.
With this strategy, both clusters never run simultaneously, so no second cluster name is ever visible in the database and this check does not trigger.

If your blue-green process involves a brief overlap period where both clusters are up concurrently — for example, to pre-warm caches — and you use distinct cluster names without the stateless feature, both deployments will log errors and report unhealthy during that window.
This is intentional: without the stateless feature, neither deployment invalidates the other&#8217;s caches, which is unsafe when both are serving traffic at the same time.

Recommendations

-
Single cluster: no action required.
The check does not trigger.

-
Blue-green with only one cluster active at a time: no action required.
The check does not trigger because both clusters are never running simultaneously.

-
Blue-green with a concurrent overlap period and distinct cluster names, without stateless: the unhealthy status during the overlap is expected and correct.
Either accept the brief unhealthy window, avoid running both clusters concurrently, or enable the stateless feature.

-
Multiple independent deployments sharing the same database: enable the stateless feature and assign each deployment a unique cluster name via --cache-embedded-cluster-name.
Without stateless, cross-deployment cache invalidation does not work and serving traffic from multiple deployments simultaneously leads to incorrect behavior.

###### Quarkus upgraded from 3.33 to 3.40

Keycloak now runs on Quarkus 3.40 (up from 3.33 in 26.7.0).
This upgrade brings internal improvements across the Quarkus platform.
While no user-facing configuration changes are required, custom extensions or providers that depend on Quarkus-internal APIs should be retested.

###### Organization identity providers now support many-to-many linking

The relationship between identity providers and organizations has changed from many-to-one to many-to-many. Previously, an organization could have multiple identity providers, but each identity provider could only be linked to a single organization. A single identity provider can now be linked to multiple organizations, with independent per-association configuration for auto-membership and membership type.

During migration, the following changes are applied automatically:

-
Existing identity provider-to-organization links are migrated to the new ORG_IDENTITY_PROVIDER join table with AUTO_MEMBERSHIP=true and MEMBERSHIP_TYPE=MANAGED, preserving the previous default behavior. New links created after the upgrade default to MEMBERSHIP_TYPE=UNMANAGED.

-
The ORGANIZATION_ID column is removed from the IDENTITY_PROVIDER table.

-
The ORG_DOMAIN table is extended with new columns for domain routing: REALM_ID, IDP_ID (identity provider routing), and AUTO_REDIRECT. Each domain is now a first-class entity with its own routing configuration.

-
Three identity provider configuration entries are migrated to the new ORG_DOMAIN columns and then removed:

-
kc.org.domain&#8201;&#8212;&#8201;migrated to ORG_DOMAIN.IDP_ID (identity provider routing). If the value was ANY, all domains of the organization receive the identity provider routing, except those listed in the exclusion list below.

-
kc.org.broker.redirect.mode.email-matches&#8201;&#8212;&#8201;migrated to ORG_DOMAIN.AUTO_REDIRECT

-
kc.org.excluded.domains&#8201;&#8212;&#8201;excluded domains are migrated with IDP_ID=NULL (no routing)

The concept of domain exclusions no longer exists as a separate setting. Instead, each domain now has its own identity provider routing configuration. A domain that previously appeared in the exclusion list is migrated with no identity provider assigned (IDP_ID=NULL), which means users with that email domain see the standard login form instead of being redirected. To achieve the same effect going forward, edit the domain in the organization&#8217;s Domains tab and leave the Identity provider field empty. Conversely, to start routing a previously excluded domain, select the desired identity provider from the dropdown.

-
Several display settings previously configured on the organization&#8217;s identity provider link dialog have moved to the identity provider&#8217;s own Settings page at the realm level, under the Organization settings section:

-
Hide on login page when organization is not resolved

-
Show on login page for unlinked members

-
Identity provider mappers that target organization groups now store the target organization ID explicitly in the mapper configuration (orgId field). Previously, the organization was inferred implicitly, which only worked when the identity provider was linked to a single organization. During migration, existing mappers that target organization groups are automatically backfilled with the appropriate organization ID. After upgrading, if your identity provider is now linked to multiple organizations, create separate mappers for each organization&#8217;s groups.

After upgrading, verify the domain routing and per-association configuration in the admin console:

-
Navigate to each organization&#8217;s Domains tab to confirm identity provider routing and auto-redirect settings.

-
Navigate to each organization&#8217;s Identity providers tab to confirm auto-membership and membership type.

-
If you use the Admin REST API to manage identity provider-organization links, update your integrations. The organizationId field on IdentityProviderRepresentation has been replaced by a list of organization links accessible through the organization identity provider endpoints.

For details on the new configuration model, see Managing identity providers and Managing organization domains in the Server Administration Guide.

###### Default JPA persistence unit renamed to <default>

Keycloak&#8217;s default JPA persistence unit is now configured through Quarkus Hibernate ORM properties instead of an internal persistence.xml. As a result, the default persistence unit, previously named keycloak-default, is now Quarkus' default (unnamed) persistence unit, reported as <default>.

If a custom provider archive defines multiple persistence units within a single persistence.xml and an entity-less unit should load META-INF/orm.xml, explicitly declare the standard <mapping-file>META-INF/orm.xml</mapping-file> element in that <persistence-unit> to ensure its entities are properly bound and to prevent cross-unit mapping collisions.

###### New executor to secure client cluster node registration

A new client policy executor, secure-client-node-hostname, is available to address server-side request forgery (SSRF) via the legacy adapter cluster node registration endpoint (/clients-managements/register-node).
Without this executor, a confidential client could register an attacker-chosen hostname that Keycloak would later use as the destination for management callbacks such as logout propagation and push-revocation.

This protection is opt-in and is not active after upgrading unless explicitly configured.

If your deployment uses the legacy adapter node registration feature (Wildfly/JBoss adapter or any application that calls register-node directly), add the secure-client-node-hostname executor to a client policy and configure at least one allowed hostname pattern. Node registrations that do not match any pattern are rejected.

Hostnames must be supplied as a DNS name or IP address without a port number. Port suffixes (for example, app.example.com:8443) are always rejected regardless of the configured patterns.

If you plan to enable this executor, audit the registeredNodes map for any affected clients before activating the policy. Any entry that contains a port suffix will no longer be accepted at registration time. Follow these steps in order:

-
Delete each existing registeredNodes entry that would not satisfy the intended allowlist, using the admin API endpoint DELETE /admin/realms/{realm}/clients/{id}/nodes/{node} or via the admin console.

-
Enable the policy with the secure-client-node-hostname executor added.

-
Register each replacement hostname through POST /admin/realms/{realm}/clients/{id}/nodes so that the new entry is validated against the active policy.

Re-registering a replacement hostname without first deleting the old entry leaves the old key in the map, which Keycloak continues using for management callbacks regardless of the active policy.

##### Deprecated features

The following sections provide details on deprecated features.

###### Client registration providers default, install, and saml2-entity-descriptor

The following client registration endpoints are now deprecated and will be removed in a future major release:

-
/realms/<realm>/clients-registrations/default — Keycloak Client Representation provider

-
/realms/<realm>/clients-registrations/install/<clientId> — Adapter Installation Configuration provider

-
/realms/<realm>/clients-registrations/saml2-entity-descriptor — SAML Entity Descriptor provider

These endpoints are not backed by any specification. For default, use either the Admin REST API or the standards-compliant OpenID Connect dynamic client registration endpoint (/realms/<realm>/clients-registrations/openid-connect). For install, retrieve adapter configuration with GET /admin/realms/<realm>/clients/<client-uuid>/installation/providers/<provider-id>. For saml2-entity-descriptor, first convert the descriptor with POST /admin/realms/<realm>/client-description-converter, then create the returned client representation with POST /admin/realms/<realm>/clients.

A WARN-level log message is now emitted whenever these endpoints are invoked.

###### Multi-cluster v1 (multi-site feature) is deprecated

The multi-site feature, used for multi-cluster v1 deployments with an external Infinispan cluster, is deprecated and will be removed in a future major release.
The stateless feature (multi-cluster v2) is the recommended replacement.
It stores session data in the database, eliminating the need for an external Infinispan cluster, its cross-site replication, and the associated fencing automation.

If you are using --features=multi-site, migrate to --features=stateless before upgrading to a future release.
For detailed migration instructions, see Migrating from multi-cluster v1 to v2 in the High Availability Guide.

###### Client certificate REST API endpoints for key pair management

Several REST API endpoints under /admin/realms/{realm}/clients/{id}/certificates/{attr} that deal with server-side key pair generation or private key storage are now deprecated:

-
POST &#8230;&#8203;/generate&#8201;&#8212;&#8201;Generates a key pair on the server.
Clients should generate their own key pairs locally and upload only the public certificate.

-
POST &#8230;&#8203;/upload&#8201;&#8212;&#8201;Superseded by POST &#8230;&#8203;/upload-certificate, which is functionally identical but not deprecated.

-
POST &#8230;&#8203;/download&#8201;&#8212;&#8201;Downloads a keystore containing the client&#8217;s private key.
Clients should manage their own private keys.

-
POST &#8230;&#8203;/generate-and-download&#8201;&#8212;&#8201;Generates a key pair and returns the private key as a keystore download.
Clients should generate their own key pairs locally.

These endpoints no longer store private keys in the database.
The generate endpoint returns the private key in the response but only persists the public certificate.
The generate-and-download endpoint returns the private key in the keystore download but only persists the public certificate.

Use the POST &#8230;&#8203;/upload-certificate endpoint to upload a public certificate or JWKS after generating your key pair locally.

###### Introspection endpoint 'jwt' extension

The proprietary Keycloak extension for invoking the introspection endpoint with the HTTP header Accept: application/jwt instead of Accept: application/json is now deprecated.
If you have a lightweight access token that you want to exchange for a full access token, use Token Exchange instead.

###### 'Full scope allowed' switch on clients is deprecated

The Full Scope Allowed switch on OIDC clients is deprecated and will be removed in a future release.

When Full Scope Allowed is enabled (which is the default for new clients), every access token issued for that client contains all roles the authenticated user holds across all clients and the realm.
This is convenient during early development, but is a security risk in production: a single compromised token grants access to every resource the user can reach.
The correct approach is to disable Full Scope Allowed and explicitly configure role scope mappings so that each client&#8217;s tokens contain only the roles that client actually needs.

####### Deprecation warning in the server log

Starting with this release, Keycloak logs a WARN-level message at token-issuance time for every client that still has Full Scope Allowed enabled.
The warning is suppressed for the built-in admin clients security-admin-console and admin-cli (see below).

To silence the warning for all other clients temporarily, disable logging for the category org.keycloak.protocol.oidc.endpoints.TokenEndpoint.full-scope-allowed.
However, the recommended action is to keep the warning enabled and instead migrate the clients that produce it, so that your deployment is prepared for the full removal of the switch in a future release.

####### Built-in admin clients

The built-in clients security-admin-console and admin-cli currently have Full Scope Allowed enabled and the deprecation warning is intentionally suppressed for them.
The Keycloak team will fix these clients in an upcoming release as part of the planned migration path.

It is not strictly needed to manually disable Full Scope Allowed for these clients in your own environment.
Disabling it manually can break Admin Console login immediately, and may require additional manual migration steps in future Keycloak upgrades.
If you prefer to disable it for the built-in clients, you may need additional steps, for example, create a client scope with the appropriate role scopes and add that client scope to the built-in admin clients.
Keycloak will provide a migration path for both cases (environments where built-in admin clients still have Full Scope Allowed enabled and environments where it has already been disabled).

####### How to migrate your own clients

-
For each client that triggers the deprecation warning in the log, open the client in the Admin Console, navigate to Client scopes → the dedicated client scope → Scope, and disable Full Scope Allowed.

-
Explicitly add the role scope mappings that the client requires under the same Scope tab or on the linked client scopes.

-
Use the Client scopes → Evaluate tool (See details here) to verify that the resulting token contains exactly the roles the client needs.

To enforce that all newly created or updated clients in a realm have Full Scope Allowed disabled automatically, configure a client policy with the full-scope-disabled executor.
See Enforcing Full Scope Allowed to be disabled in the Server Administration Guide for step-by-step instructions, including how to exclude built-in clients from the policy.

###### Client switches in the 'OpenID Connect Compatibility Modes'

Several client switches in the admin console under OpenID Connect Compatibility Modes were introduced for backwards compatibility with older OIDC/OAuth2 client adapters.
These switches are now deprecated and will be removed in a future version.
Some were deprecated in previous versions.
The newly deprecated switches are:

-
Exclude Session State From Authentication Response

-
Exclude Issuer From Authentication Response

-
Use lower-case bearer type in token responses

Update your client applications if you still rely on these switches, as they will be removed in a future version.

###### Option Revalidate Client Certificate is deprecated for the X509 user authenticators

As described in the breaking changes section, the option Revalidate Client Certificate is deprecated for the X509 user authenticators.
This option was used to revalidate the certificate chain presented by the user against the server trust store.
In the future, revalidation will always be performed and the trust store should be configured accordingly.

###### HttpResponse#getStatus() and setStatus(int) in server SPI

org.keycloak.http.HttpResponse#getStatus() and org.keycloak.http.HttpResponse#setStatus(int) are now deprecated.
These methods are not useful for JAX-RS resource endpoints because the JAX-RS runtime usually determines the final HTTP status from the endpoint return value or exception.
Use JAX-RS response handling for setting and observing status codes in resource endpoints.

###### Route in AUTH_SESSION_ID cookie for sticky sessions

Having the load balancer route appended to the AUTH_SESSION_ID cookie is now deprecated.

Since the optimizations in 26.6, sticky sessions no longer bring a significant benefit given the complex setup on the proxy side to get this working.
Authentication sessions are created on the node where the browser starts the session, and while a session may move to another node on a subsequent request, the overhead is low.
Most interactions such as backchannel calls and token refreshes do not use cookies and are distributed across nodes regardless.
The recommendation is to aim for an even distribution of load across Keycloak nodes instead of using sticky sessions.

The options spi-sticky-session-encoder--infinispan--should-attach-route and spi-sticky-session-encoder--remote--should-attach-route will be removed in a future release.

The setting is still enabled by default to avoid breaking existing setups.
To avoid the deprecation warning at startup, set those SPI options to false.

###### Disabling persistent user sessions (volatile sessions) is deprecated

Disabling the persistent-user-sessions feature (volatile sessions) is deprecated and will be removed in a future release.
Persistent user sessions will become the only supported mode.
If you have explicitly disabled persistent user sessions with --features-disabled=persistent-user-sessions, remove this option before upgrading to a future release.

###### In-memory login failures (login-failures:v1) is deprecated

The previous default of storing login failure data only in the in-memory Infinispan cache (login-failures:v1) is deprecated and will be removed in a future release.
Login failures are now stored in the database by default (login-failures:v2).
If you have explicitly enabled login-failures:v1, plan to remove this option before upgrading to a future release.

###### Use refresh tokens for client credentials grant switch on clients is deprecated

The Use refresh tokens for client credentials grant switch on clients is deprecated and will be removed in a future release.
This switch was introduced solely for backwards compatibility and it is discouraged to use service accounts together with refresh tokens.

Instead of using a refresh token to obtain a new access token, clients should always send a new client credentials grant request with their client credentials.
This approach avoids the overhead of managing refresh tokens for machine-to-machine flows and aligns with the recommended practices for OAuth 2.0 service accounts.

###### Kerberos credential delegation is deprecated

Kerberos credential delegation (the gss delegation credential protocol mapper) is now deprecated for security reasons and will be removed in a future release.

###### Keycloak Realm Operator reached end of life

The Keycloak Realm Operator has reached its end of life and its repository will be archived.

The Realm Operator was introduced as a temporary workaround to compensate mainly for
the missing Client custom resources in the Keycloak Operator.
Its KeycloakRealm and KeycloakClient custom resources are superseded by the following Keycloak Operator custom resources:

-
KeycloakRealmImport to create realm imports.
For more details, see the Realm Import guide.

-
KeycloakOIDCClient and KeycloakSAMLClient, available as a preview feature, to manage OIDC and SAML clients declaratively.
For more details, see the Managing Keycloak Clients guide.

#### Migrating to 26.7.5

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Client policy source groups condition matches the full group path

The client-updater-source-groups client policy condition now matches groups by their full path instead of the simple group name. A configured value without a leading slash is treated as a top level group, so a condition configured with topGroup matches /topGroup and keeps behaving as before. Top level groups configured by their simple name do not require any change.

Only the conditions configured with the simple name of a subgroup need to be updated to the full path of that group, for example /topGroup/level2group.

###### OrganizationProvider#getByAlias no longer has a default implementation

org.keycloak.organization.OrganizationProvider#getByAlias(String) is now an abstract method. If you provide a custom OrganizationProvider, you must implement it.

The implementation must perform an unfiltered lookup of the organization with the given alias. The previous default implementation delegated to getAllStream, which applies fine-grained admin permission filters.

Consequently, getByAlias and getByMember(UserModel) are no longer subject to Fine-grained admin permissions, like getById(String) and getByDomainName(String). Administrative callers are expected to check access to the returned organization themselves.

#### Migrating to 26.7.4

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Resource URI matching in Authorization Services normalizes matrix parameters, dot segments, percent-encoding, and query/fragment components

When matching an incoming request URI against a resource URI configured in Authorization Services (the policy enforcer and the UMA permission endpoint), the URI is now normalized before comparison:

-
Matrix parameters (for example ;jsessionid=...), including percent-encoded (%3B), are stripped.

-
Dot segments (for example /foo/../admin, /./admin), including percent-encoded (%2E%2E, %2e.), are resolved.

-
Percent-encoded slashes (%2F) are decoded, and any duplicate slashes this produces are collapsed.

-
A trailing slash is stripped.

-
The query string and fragment are dropped before matching, so a resource configured for /api/admin also matches, for example, /api/admin?foo=bar and /api/admin#section.

This prevents a mutated form of a protected resource&#8217;s URI from evading its configured policy and falling through to a more permissive resource, such as a catch-all /* resource.

Resources configured with a full absolute URI (a scheme and authority, for example https://my.domain/api/admin) are unaffected beyond their path component — the scheme and authority are preserved, and only the path is normalized.

If your Authorization Services configuration relies on distinguishing resources by matrix parameters, dot segments, trailing slashes, or query string/fragment content in the resource URI, review your resource and policy configuration, since these are now treated as equivalent to their normalized form.

#### Migrating to 26.7.3

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Authorization services claim handling changes

Two changes affect how claims are handled in the authorization services token endpoint:

-
Claims with the kc. prefix are now reserved for server-controlled evaluation context attributes (such as kc.time.date_time, kc.client.id, and kc.realm.name). User-supplied claims with this prefix, whether pushed via claim_token or via the UMA permission ticket, are filtered out before policy evaluation. If your authorization policies rely on custom claims that start with kc., rename them to use a different prefix.

-
When both a UMA permission ticket and a claim_token contain claims with the same key, ticket claims now take precedence. Previously, claim_token claims would silently override ticket claims on collision. This change ensures that claims set by the resource server when creating the permission ticket cannot be overridden by the requesting party.

###### OIDC parameters in redirect URIs rejected by default

Redirect URIs (redirect_uri and post_logout_redirect_uri) containing OIDC response parameters such as state, code, or session_state are now rejected by default. These parameters conflict with the parameters that Keycloak attaches to the redirect URI after authentication or logout, potentially causing HTTP Parameter Pollution. This check also covers parameters in the URI fragment (used with response_mode=fragment).

If you used post_logout_redirect_uri pointing directly to the Keycloak OIDC login page (for example post_logout_redirect_uri=\https://mykchost/realms/myrealm/protocol/openid-connect/auth?response_type=code&client_id=myclient&#8230;&#8203;), replace it with a callback URL pointing to your application (for example post_logout_redirect_uri=\https://myapp/logout-callback) and ensure that opening that callback URL in your application redirects to Keycloak OIDC login.

To temporarily allow the previous behavior, enable the allow-oidc-params-in-redirect-uris server option in the OpenID Connect provider configuration. A per-client override is also available via the allow.oidc.params.in.redirect.uris client attribute, allowing gradual migration of individual clients. Both options are deprecated and will be removed in Keycloak 27.

##### Deprecated features

The following sections provide details on deprecated features.

###### Organization invitation link no longer exposed in API responses

The inviteLink field in OrganizationInvitationRepresentation is deprecated and is no longer returned in Admin REST API responses from the organization invitation endpoints.

Previously, the invitation link containing the signed registration token was stored and returned in the representation. The invitation link is still sent via email to the intended recipient.

The getInviteLink() and setInviteLink() methods on OrganizationInvitationRepresentation are deprecated and will be removed in a future major version. If your code reads inviteLink from invitation API responses, it will now receive null.

The "Copy invite link" action has also been removed from the admin console invitations management UI.

#### Migrating to 26.7.2

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Legacy client-initiated account linking endpoint disabled by default

The deprecated legacy client-initiated account linking endpoint (/realms/{realm}/broker/{provider}/link) is now disabled by default. Migrate to Application Initiated Actions (AIA) with kc_action=idp_link. See Client initiated account linking for details.

To temporarily restore the previous behavior, see OpenID Connect provider configuration and enable allow-client-initiated-account-linking server option. This option is deprecated and will be removed in a future release.

#### Migrating to 26.7.1

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Client scope assignment now enforces client scope permissions

The client scope assignment endpoints on a specific client now require the caller to have manage permission on client scopes, in addition to the existing manage permission on the target client.
The listing endpoints for default and optional client scopes now return an empty list if the caller lacks view permission on client scopes.

If you have delegated administrators that assign client scopes using Fine-Grained Admin Permissions, ensure they also have the manage-clients realm admin role or a type-level manage permission on the Clients resource type.

###### Stricter checks in the Admin API for admin roles granted via protocol mappers

In this release, access to the Admin API is only granted to users with admin roles that are directly assigned to them,
either through direct role assignments or group memberships. Admin roles granted via protocol mappers will no longer grant
Admin API access.

This change was made to enhance security in realm administration delegation scenarios. Developers with limited realm
administration permissions who have access to manage client protocol mappers or client scopes could previously map admin
roles into tokens and gain unintended access to the Admin API. This is no longer possible.

If your existing deployment was relying on admin roles granted via protocol mappers to access the Admin API, you should
update your configuration to directly assign admin roles to users or groups instead.

To verify if your deployment is affected, review any client protocol mappers that map admin roles to tokens. For each mapper
found, ensure the affected users and service accounts have the required admin roles directly assigned either through direct role assignments or
through group memberships. You can verify this in the Keycloak Admin Console by checking the user&#8217;s role assignments and
group memberships in the target realm.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Group hierarchy search returns stripped ancestors under Fine-Grained Admin Permissions

When Fine-Grained Admin Permissions is enabled and a delegated administrator has view permission on a group but not on its ancestors, the Admin REST API now returns the full group hierarchy with non-viewable ancestor groups represented as stripped representations. Stripped ancestor representations contain only id, name, path, parentId, and description — sensitive fields such as attributes, realmRoles, clientRoles, and access are omitted.

The subGroupCount field on stripped ancestors reflects the number of visible children included in the response, not the total number of children in the database. This prevents leaking information about groups the administrator cannot access.

In the admin console, non-viewable ancestor groups now appear greyed out and are not clickable in the group tree and breadcrumb navigation. Clicking a viewable child group navigates to its details as expected. Note that when a delegated administrator has view permission only on groups that are not at the top level, the Groups page initially appears empty. The administrator must use the search field to locate their permitted groups.

#### Migrating to 26.7.0

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Test Framework representation builders

The test framework provides a number of builders to simplify creating representations. These can be used on their own,
but are also used by RealmConfig, ClientConfig and UserConfig implementations.

Some builders had the suffix ConfigBuilder, while others had the shorter syntax Builder. They are all now renamed to use
the shorter suffix Builder to keep things consistent.

Additionally, some methods were updated for consistency across the builders:

-
RoleBuilder method setSingleAttribute renamed to attribute

-
UserBuilder method roles renamed to realmRoles

-
RealmBuilder method client and addClient replaced with clients

-
RealmBuilder method user and addUser replaced with users

-
RealmBuilder method addRole replaced with realmRoles

-
RealmBuilder method addClientRole replaced with clientRoles

-
RealmBuilder method addAuthenticationFlow replaced with authenticationFlows

-
RealmBuilder method addClientScope replaced with clientScopes

-
RealmBuilder method identityProvider renamed to identityProviders

-
RealmBuilder method identityProviderMapper renamed to identityProviderMappers

-
RealmBuilder method requiredAction renamed to requiredActions

###### Identity Provider alias is now immutable

The alias of an Identity Provider can no longer be changed after creation via the Admin REST API. Attempts to update the alias will result in a 400 Bad Request error.
Previously, although the admin console UI already treated the alias as read-only, the REST API still allowed alias changes.

###### Organization member query returns brief user representation by default

When querying organization members using the Admin REST API (GET /admin/realms/{realm}/organizations/{id}/members), a brief user representation is now returned by default.
To retrieve the full user representation, pass ?briefRepresentation=false as a query parameter.
The single-member endpoint (GET /admin/realms/{realm}/organizations/{id}/members/{member-id}) continues to return the full representation.

###### X509 client authentication requires CA Subject DN

Since this release, the X509 client authentication, which allows a client to authenticate by presenting a certificate in the mutual TLS (mTLS) handshake, requires configuring a new option called Certificate Authority subject DN to identify the trusted anchor CA for the client certificate. As the Keycloak&#8217;s trust-store (or mTLS store) is shared for all the realms, the new option allows identifying the correct CA of the certificate and avoids interference with other unrelated CAs.

The new option is compulsory in the administration console when configuring X509 credentials for the client. Currently, previous configurations without the CA subject DN still work to maintain backward compatibility. In the next major version, the validation will be present at the server side, making any update, creation, or import invalid if the new configuration option is not present. If you use the X509 authenticator for clients, ensure you add this new attribute to avoid issues in the future.

Additionally, the option Allow regex pattern comparison is deprecated. This option allows configuring a regexp instead of the exact DN of the client certificate. It is now deprecated and will be removed in a future version. The certificate for the client should be unambiguously identified.

For the client registration service, there is a new client policy executor named tls-client-auth-ca-subject-dn which can be used to assign a default CA subject DN. The executor can also enforce the configured CA DN to reject unwanted CAs.

In general, all this new configuration requires Keycloak to always revalidate the trusted anchors for the client certificate. This feature can be problematic in certain configurations (for example if a proxy is configured for TLS termination and the certificates are passed to Keycloak using headers). The trust-store or mTLS store in Keycloak should always be configured correctly to validate the client certificate chain. Please see Using a reverse proxy and Configuring trusted certificates for mTLS, for more information if you are using a TLS termination proxy and X509 client authentication.

###### The view-system admin role no longer exists

The view-system admin role, introduced in version 26.5.4, was immediately marked as deprecated. In this release, the role
has been removed for security reasons.

Access to full server information is now restricted to users in the master realm holding the manage-realm role.

If you are still relying on the view-system role, you should consider accessing the full server information using a user
(or service account) from the master realm and granted with manage-realm admin roles.

Before upgrading, you should check if any of your users, service accounts, or groups are still relying on the
view-system role and review their access controls to ensure they have the necessary permissions to access the server
information after the upgrade. The manage-realm admin role is a high-privileged role and should only be granted to
highly-trusted accounts.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Stricter validation of resource URI templates in Authorization Services

Resource URI templates used in Authorization Services are now validated more strictly when creating or updating resources via the Admin REST API.
The documented patterns — named placeholders like /api/{id}/info, trailing wildcards like /api/*, suffix patterns like /*.html, and combinations like /api/{id}/files/* — continue to work unchanged.

The following malformed URI patterns, which previously were silently accepted but either never matched any URI or could cause runtime errors during authorization evaluation:

-
Empty placeholders, for example /api/{}/foo

-
Placeholder names containing a slash, for example /api/{client/id}/foo

-
Wildcards in the middle of a path, for example /api/*/info

-
Suffix patterns with an empty file extension, for example /*.

-
Stray closing braces outside a placeholder, for example /api/{id}/foo}/bar

Before upgrading, you can check for affected resources by querying the Admin REST API for each client that uses Authorization Services:

GET /admin/realms/{realm}/clients/{client-id}/authz/resource-server/resource

Inspect the uris field of each resource and verify that:

-
All {...} placeholders have matching braces, are not empty, and do not contain / in the parameter name.

-
Wildcards (*) appear only at the end of the URI as /* or as a suffix pattern like /*.html with a non-empty extension.

Resources with malformed URI templates should be corrected before upgrading.
After the upgrade, existing resources with malformed templates will continue to be stored, but they may not match request URIs as intended.
Any update to such a resource will require fixing the URI template at the same time, as the stricter validation applies to all create and update operations.

###### Organization invitation filters use exact matching

The email, firstName, and lastName query parameters on the organization invitations list endpoint (GET /admin/realms/{realm}/orgs/{orgId}/invitations) now use case-insensitive exact matching instead of substring matching.

If you rely on partial matching for these fields, use the search query parameter instead, which performs case-insensitive substring matching across email, firstName, and lastName fields.

###### Dynamic Scopes feature renamed to Parameterized Scopes

The experimental feature dynamic-scopes has been renamed to parameterized-scopes. If you enabled this feature using --features=dynamic-scopes, update your configuration to use --features=parameterized-scopes.

The corresponding Java model methods in ClientScopeModel (isDynamicScope(), setIsDynamicScope(), getDynamicScopeRegexp()) and constants (IS_DYNAMIC_SCOPE, DYNAMIC_SCOPE_REGEXP) have been deprecated in favor of their parameterized counterparts. The deprecated methods and constants will be removed in a future major release. The underlying database attribute names (is.dynamic.scope, dynamic.scope.regexp) are automatically migrated to is.parameterized.scope and parameterized.scope.regexp during upgrade.

###### Asynchronous commit on PostgreSQL databases

Transactions that update only ephemeral tables like persisted user sessions, client sessions, login failures, or events will use PostgreSQL&#8217;s async commit feature.
Logouts will still force a synchronous commit.

You can opt out of this feature by setting --spi-connections-jpa--quarkus--async-commit=false

###### Parameterized scopes now require a parameter type

When the parameterized-scopes feature is enabled, creating or updating a parameterized scope via the Admin REST API now requires a parameterized.scope.type attribute. Available types are string, integer, boolean, username, and custom. The custom type additionally requires a parameterized.scope.regexp attribute with a valid regular expression. Requests using the old regexp-only format (without a type) are rejected.

During upgrade, existing parameterized scopes are automatically migrated to preserve their current behavior:

-
Scopes with the default <scope-name>:* regexp are set to the string type and the regexp is removed.

-
Scopes with a custom regexp are set to the custom type and the scope name prefix is stripped from the regexp.

-
Scopes with no regexp are set to the string type.

No manual action is required — the migration ensures existing scopes continue to work as before.

###### Verify email required before credentials setup during user self-registration

When user self-registration is enabled for the realm together with Verify Email, users will not see a password field by default
on the registration screen. After registering their profile, the user is required to verify their email and then can set up a password
(or optionally other credentials like OTP or Passkey) as a subsequent step. It is possible to disable this and keep the old behavior by
enabling the switch Always set password on register form in the realm registration flow, on the Password validation authenticator. Note
that this option is deprecated and exists mostly for backward compatibility. It may be removed in the future.

For the details, see the Server Administration Guide.

###### Socket timeouts and query timeouts for database connections

For all database connections, Keycloak now sets a socket read timeout matching the respective transaction timeout to prevent long hanging threads. For PostgreSQL databases, it additionally sets a query timeout.

###### Generated system truststore format follows the active crypto provider

The generated system truststore created from conf/truststores, --truststore-paths, and automatically discovered Kubernetes or OpenShift CA certificates now uses the generated truststore format preferred by the active crypto provider.

For most deployments, no configuration change is needed. Non-FIPS and FIPS non-strict mode continue to generate a PKCS12 truststore when PKCS12 is supported.

In strict FIPS mode, the generated system truststore now uses BCFKS instead of PKCS12. If you have automation that reads the generated truststore file directly from the data directory, update it to expect keycloak-truststore.bcfks with truststore type BCFKS instead of keycloak-truststore.p12 with truststore type PKCS12.

This change only affects the generated system truststore. Explicit truststore files configured with options such as --https-trust-store-file still use their configured type or the type detected from the file extension.

###### Configure TOTP and Update password required actions moved after Verify Email

In relation to the previous point, the required actions Configure OTP and Update password have been reordered to appear after Verify Email.
This is done automatically for new realms or during a server update. If you prefer the old order, you can manually reorder them.

###### Shutdown timeout extended

Previous versions waited for one second for HTTP requests to finish during the shutdown of a node.

The current version extends the timeout to ten seconds by default. In setups that use distributed caches, it now also waits for caches to rebalance before shutting down, preventing a possible data loss.
When there are no ongoing HTTP requests, and caches are already rebalanced, the shutdown will finish immediately as before. With that, we expect most customers to not observe a change in the behavior of Keycloak.

As before, for any rolling update or scaling up or down, this must be done one node at a time for all clustered setups of Keycloak.

Use the shutdown-timeout option to adjust the timeout to your environment. Restore the original behavior by setting it to 1s.

###### Extensions must not restart a Keycloak transaction

This change might affect custom Keycloak extensions.

The implicit transaction handling in Keycloak previously assumed that a transaction is started once per session, which is usually request-scoped. If it was started a second time, this might have led to an inconsistent state.

Starting with this version, this is now enforced and a session&#8217;s transaction can only be started once. This prevents difficult-to-track errors and lost commits. It also ensures that at the start of the transaction, all nested transactions are started if they have not been started earlier.

A transaction is started automatically before the REST endpoint code is invoked, even if the session was created earlier in a filter.

As before, transactions can be nested, which will pause the outer transaction once the nested transaction starts, and will resume the outer transaction once the nested transaction ends.

###### Organization group representations now include role mappings

Organization group representations returned by the Admin REST API now include realmRoles and clientRoles fields. Previously, these fields were null for organization groups. They are now empty lists/maps by default, and populated when roles are assigned to the group. If your code checks for null to detect organization groups or conditionally processes role mappings, update it to handle the new behavior.

###### Realm search now matches by display name

When searching for realms in the admin console, the search now also matches against the realm&#8217;s display name in addition to the realm name.

As part of this change, the displayName attribute has been promoted from a realm attribute to a dedicated column on the realm entity.

Before migrating, check the current value of the displayName attribute for your realms. If the current value of displayName attribute
exceeds 255 characters, it will be truncated during migration.

###### LDAP binary attribute decoding is now configurable

The User Attribute LDAP mapper now includes a Decode Binary Attribute As configuration option that controls how binary LDAP attributes are decoded. The available values are:

-
auto (default for new mappers) — decodes as UUID when the LDAP attribute matches the configured UUID LDAP attribute (e.g. objectGUID in Active Directory), base64 otherwise.

-
base64 — always returns a base64-encoded string.

-
uuid — always decodes the value as a UUID/GUID string. If the binary value is not exactly 16 bytes (the size of a UUID), the decoder falls back to base64 encoding.

This change reverts a regression introduced in 26.6.1 where the objectGUID binary attribute format was silently changed from base64 to UUID string for user attribute mappers. Existing binary attribute mappers are automatically migrated to use base64 decoding to preserve their current behavior. If you were relying on the UUID string format introduced in 26.6.x, explicitly set the decoder to uuid after upgrading.

The Group LDAP mapper also includes a new Decode UUID Attribute to UUID Format toggle. When enabled, the UUID LDAP attribute (e.g. objectGUID in Active Directory) listed in "Mapped Group Attributes" is decoded to UUID string format instead of base64. New group mappers default to enabled (UUID format). Existing group mappers are automatically migrated to disabled (base64) to preserve their current behavior.

###### DPoP not supported for implicit and hybrid flows

DPoP (Demonstrating Proof of Possession) is no longer supported for implicit and hybrid flows. If a client has the Require DPoP bound tokens option enabled, authorization requests using implicit or hybrid response types will be rejected with an error.

This change improves security by preventing the use of DPoP with flows that issue access tokens in the front channel, where the sender-constrained token model cannot be properly enforced.

###### Token Exchange with Sender-constrained tokens allowed for scope changes

Standard Token Exchange now accepts sender-constrained tokens when a client is requesting an exchange of their own token.
This change allows token audience changes and up/down scoping and is applicable to both DPoP-bound tokens and X.509 certificate-bound tokens (mTLS).

If you attempt to exchange a sender-constrained token using a different client, the request will be rejected with an invalid_request error.
For more details, see the Token Exchange guide.

###### HAProxy certificate lookup provider

The HaProxySslClientCertificateLookup implementation has deprecated support for configuring --spi-x509cert-lookup&#8212;&#8203;haproxy&#8212;&#8203;ssl-cert-chain-prefix
as HAProxy does not provide a built-in mechanism to forward individual intermediate certificates as dedicated HTTP headers.
Consequently, this solution does not work when more than one intermediate certificate is used. Existing deployments of
HaProxySslClientCertificateLookup will continue to work with ssl-cert-chain-prefix as before, but a deprecation warning
will now be logged.

Users of ssl-cert-chain-prefix should instead make use of --spi-x509cert-lookup&#8212;&#8203;haproxy&#8212;&#8203;ssl-cert-chain.
See the Reverse Proxy guide for more details.

###### Async Custom REST Endpoints should not be used

Async custom REST endpoints using AsyncResponse or returning an async type such as CompletableFuture or CompletionState should not be used. If you are using them, be aware that the KeycloakSession used to initiate the request will be immediately closed - it will not remain open for the entire lifespan of the request - and that you are fully responsible for transaction management in the async work.

###### KeycloakContext refinements when no request is active

The KeycloakContext provided by KeycloakSession for async work will typically not have an active request. The JavaDocs for methods now describe when a
ContextNotActiveException is thrown, and some of the logic is now tolerant to returning values even if no request is active. Please review places where you are
catching ContextNotActiveException in your extension logic against the new JavaDocs.

###### Service accounts excluded from user queries by ID

When querying users by ID through the Admin REST API, service accounts are no longer included in the results. Service accounts are internal to their associated clients and should not be exposed through general user queries. This aligns with the existing behavior for user search operations. If you need to access a service account, use the dedicated client service account endpoints.

###### FreeMarker configuration upgraded to version 2.3.32

The FreeMarker template engine now uses VERSION_2_3_32 defaults instead of the legacy 2.3.0 defaults. This brings improved security defaults and correctness fixes from newer FreeMarker versions. Custom themes that rely on legacy FreeMarker behavior — such as deprecated directives, undocumented template syntax, or accessing Java internals via ?api — may be affected. Test your custom themes after upgrading.

###### Client secret generation now generates longer secrets

Newly generated client secrets always use 86 characters to provide enough entropy for HS512 regardless of the configured token endpoint signing algorithm. Previously, the secret length varied based on the signing algorithm, which could result in secrets with insufficient cryptographic strength for some use cases. This increases the minimum length of generated secrets. Existing client secrets are not affected — only secrets generated after upgrading use the new length. If your application imposes a maximum length on stored client secrets, you may need to increase it. See #49793 for more details.

###### Token post-processors now respect ProviderFactory order

Custom OIDCAccessTokenResponseMapperProvider implementations are now invoked in the order defined by their ProviderFactory#order() method when processing token responses. Previously, the invocation order was undefined due to a bug, which could cause incorrect results when multiple post-processors depend on each other. If your deployment uses multiple custom token post-processors, verify that their order() values produce the expected sequence.

###### Custom provider changesets included in manual migration exports

When using --spi-connections-jpa&#8212;&#8203;quarkus&#8212;&#8203;migration-strategy=manual, the generated SQL file now includes changesets from custom internal JpaEntityProvider implementations. Previously, only Keycloak&#8217;s built-in changesets were exported. This change ensures that manual migration scripts contain all required database changes for custom providers.

###### RefreshTokenProvider SPI introduced

The refresh token processing logic has been extracted from TokenManager into a dedicated internal RefreshTokenProvider SPI. This refactoring makes refresh token handling pluggable, allowing custom extensions to override the default behavior through the standard SPI mechanism. Custom extensions that previously overrode or intercepted refresh token handling through TokenManager should be reviewed for compatibility. The default implementation (DefaultRefreshTokenProvider) preserves the previous behavior.

###### Default AES key size increased to 256 bits

The default key size for newly generated AES key providers (aes-generated) has been increased from 128 bits to 256 bits for improved security.
CNSA 2.0 requires AES-256 for national security systems. AES-128 is not approved for classified data in the post-quantum era.
Existing realms are not affected - only newly created key providers use the new default.

To migrate an existing realm, add a new aes-generated key provider with key size 32 and a higher priority.
The old provider can be removed once all sessions using the old key have expired.

###### Login theme changes may affect custom themes

Several visual changes were made to the login theme in this release:

-
Action buttons across login theme pages now use a consistent horizontal layout.

-
The passkey authentication page and the signing-in page in the account console now display vendor-specific icons for registered passkeys and security keys, making it easier to identify the correct device.

If you use a custom theme that overrides these pages, verify that your customizations work as expected after upgrading.

###### Additional datasources may be excluded from health checks

When using multiple datasources, individual datasources can now be excluded from the health check endpoint. This allows deployments with optional or non-critical datasources to avoid false negatives in health monitoring. Read more about it in the Configure multiple datasources guide.

###### Session cookies now use SHA-384

The KC_AUTH_SESSION_HASH and KEYCLOAK_SESSION cookies are now hashed with SHA-384 instead of SHA-256. Although SHA-256 is still safe, CNSA 2.0 specifies SHA-384 as the minimum required hashing algorithm for national security systems.

No configuration change is required, and active sessions are not affected. After upgrading, an old KEYCLOAK_SESSION cookie no longer matches the new format and is silently replaced on the user&#8217;s next request. Users with a valid session stay logged in; only users whose session has already expired have to log in again, as they normally would.

##### Deprecated features

The following sections provide details on deprecated features.

###### Twitter Identity Broker deprecated for removal

In this release, the Twitter Identity Broker is deprecated for removal.
It relies on Twitter&#8217;s legacy OAuth 1.0a endpoints.

As X (formerly Twitter) now supports OAuth 2.0, it is recommended to use the generic OAuth v2 identity provider configured against the X OAuth 2.0 endpoints instead.
For the migration steps, see the Twitter section in the Server Administration Guide.

The broker remains enabled by default for backward compatibility. If you no longer use it, you can disable the
twitter-broker feature using the features-disabled server option:

--features-disabled=twitter-broker

The twitter-broker feature is planned for removal in a future release.

###### Identity Brokering API V1 is deprecated

The Identity Brokering API V1 is now deprecated but remains enabled by default for backward compatibility. See the Release Notes for more details.

###### Switch Bearer-only on OpenID Connect clients is deprecated

The switch Bearer only on OIDC clients is now deprecated and will be removed in a future version.

The switch could be used to specify that a client acts only as a service, which cannot authenticate using any grant type or obtain tokens issued to itself. However, a bearer-only client can
already be configured by creating an OIDC client without any grants supported.

The switch is already unavailable in the admin console client settings, but it was still possible to use it, for example, by directly updating a client through the admin REST API.
In the future, this will no longer be possible.

###### Option Allow regex pattern comparison is deprecated for the X509 client authenticator

The option Allow regex pattern comparison is deprecated for the X509 client authenticator. This option allows configuring a Java regular expression instead of the exact DN for the client certificate subject DN. As noted in the breaking changes section, this option is now deprecated and will be removed in a future version. The certificate for the client should be unambiguously identified for security reasons.

###### Deprecation of SHA1 hashing functions in Keycloak 27

NIST is going to fully retire SHA1 hashing function in 2030. Keycloak will remove all uses of SHA1 in version 27.

Consider SHA1 hashing retired in all uses within Keycloak. Users should configure other secure hashing functions as soon as possible (for example SHA2, SHA3).

###### WebAuthn policy option Require Discoverable Credential deprecated in favor of Discoverable Credential

The WebAuthn policy option Require Discoverable Credential (requireResidentKey) is deprecated and planned to be removed in the future.
A new option Discoverable Credential (residentKey) is available in the WebAuthn Policy and WebAuthn Passwordless Policy, following the current WebAuthn specification.
Unlike the deprecated Yes/No option, it supports the values required, preferred and discouraged, and is sent to the browser as authenticatorSelection.residentKey during the registration of WebAuthn credentials.

The deprecated option keeps working and is only used when Discoverable Credential is left as not specified.
A warning is logged when the deprecated option is set to a concrete value.
The corresponding realm representation attributes webAuthnPolicyRequireResidentKey and webAuthnPolicyPasswordlessRequireResidentKey are deprecated in favor of webAuthnPolicyResidentKey and webAuthnPolicyPasswordlessResidentKey.

##### Removed features

The following features have been removed from this release.

###### Experimental token-exchange-external-internal:v2 feature removed

The experimental and undocumented feature token-exchange-external-internal:v2 has been removed. This feature was superseded by the standard Token Exchange, which provides the same functionality. If you enabled this feature via --features=token-exchange-external-internal:v2, remove this configuration option and use the standard Token Exchange feature instead.

###### Batching option for persistent user sessions removed

The internal SPI options to enable writing updates to persistent sessions in batches have been removed.
Batching has been disabled in previous releases by default, and its performance proved to be lower than with batching disabled, leading to its removal in this release.

The options spi-user-sessions&#8212;&#8203;infinispan&#8212;&#8203;use-batches and spi-user-sessions&#8212;&#8203;infinispan&#8212;&#8203;max-batch-size have been removed without replacement.

#### Migrating to 26.6.5

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Stricter checks in the Admin API for admin roles granted via protocol mappers

In this release, access to the Admin API is only granted to users with admin roles that are directly assigned to them,
either through direct role assignments or group memberships. Admin roles granted via protocol mappers will no longer grant
Admin API access.

This change was made to enhance security in realm administration delegation scenarios. Developers with limited realm
administration permissions who have access to manage client protocol mappers or client scopes could previously map admin
roles into tokens and gain unintended access to the Admin API. This is no longer possible.

If your existing deployment was relying on admin roles granted via protocol mappers to access the Admin API, you should
update your configuration to directly assign admin roles to users or groups instead.

To verify if your deployment is affected, review any client protocol mappers that map admin roles to tokens. For each mapper
found, ensure the affected users and service accounts have the required admin roles directly assigned either through direct role assignments or
through group memberships. You can verify this in the Keycloak Admin Console by checking the user&#8217;s role assignments and
group memberships in the target realm.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### <TODO>

##### Deprecated features

The following sections provide details on deprecated features.

###### <TODO>

##### Removed features

The following features have been removed from this release.

###### <TODO>

#### Migrating to 26.6.4

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Files for the Java Keystore provider should be placed inside a fixed realm directory

The Java Keystore provider allows the realm administrator to load keys from an encrypted Java keystore file instead of the Keycloak&#8217;s database. Since this release, the path of the file is restricted to be inside a folder whose name should be the realm name and, in turn, this realm folder should be inside a fixed main directory for keystores (by default the data directory, ${kc.home.dir}/data). For example, for a realm called test, all keystore files should be located under ${kc.home.dir}/data/test. This way, Keycloak avoids leaking information from the File System and the keys are isolated between realms.

The main keystores directory, where the different realm folders are located, can be customized using a provider startup option:

kc.[sh|bat] start --spi-keys--java-keystore--keystores-path /path/to/keystores

When a keystore is created or updated, the keystore configuration option is checked to be a file under the commented realm folder. If the keystore is outside its boundaries, the operation fails. This new behavior means that existing keystores continue working but cannot be updated or modified until the file is copied to an allowed path. Imports from a previous configuration, with store files outside the realm folder, will fail in the same way.

If you are using a Java Keystore file to provide keys for a realm, please copy the keystore inside the appropriate realm folder and update the java-keystore provider configuration accordingly.

For more information, see Configuring realm keys chapter in the Server Administration Guide.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Registration Access Tokens cannot be used when client is disabled

Registration Access Tokens (RAT) can no longer be used to retrieve, update, or delete a client when the client is disabled.

If you attempt to use a RAT to manage a disabled client, the request will be rejected with an HTTP 401 Unauthorized response. To manage a disabled client, you must use admin credentials instead of the client&#8217;s RAT.

Note that a RAT can still be used to disable a client, but once the client is disabled, the RAT can no longer be used to enable it again or perform other operations.

#### Migrating to 26.6.3

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Valid redirect URIs for clients do not accept wildcards for hostname anymore

The wildcard comparison for valid redirect URIs does not affect the hostname anymore. Previously patterns like https://example.com* were accepted and lead to allow unintended domains like https://example.com.other.domain.com. Since this release, the hostname does not accept such type of wildcard and those patterns will be managed as if the wildcard is after the hostname https://example.com/*. The full wildcard for the hostname https://* is still accepted because its interpretation cannot be misunderstood.

Note that OAuth 2.0 recommends exact string matching in the Security Best Current Practice and draft for OAuth 2.1 enforces it. Keycloak recommends to not use any wildcard valid redirect URI for clients. See Unspecific redirect URIs in the Server Administration Guide for more information.

###### Client scope evaluation now enforces access to the user when generating tokens

In previous versions of Keycloak, client scope evaluation allow generating tokens without necessarily having
the necessary admin roles or permissions to access the user.

In this release, client scope evaluation now requires at the very least the view-users admin role granted to the
realm administrator or any permission that grants the view scope on the user.

###### User profile metadata no longer returned on user search

When searching for users using the Admin REST API, the user profile metadata is no longer included for each user in the search results.

This change was made to improve performance of user search operations, as fetching user profile metadata for each user can be resource-intensive.
The user profile metadata can still be retrieved when fetching a specific user by their identifier.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Maximum length of the token parameters in the OIDC token endpoint

When the OIDC token endpoint request (or OAuth2 token endpoint request) is sent, a new limit exists for the maximum length of "token" OIDC/OAuth2 parameter. The maximum length of each "normal" parameter is still 4,000 characters as in previous version.
However maximum length of the "token" parameter is increased to 20,000 characters. Also when limit for the "token" parameter is reached, the parameter will not be ignored, but request will fail.

As "token" parameter is considered a parameter containing possibly long token (for example long JWT or SAML assertion) with unbounded data (For example possibly big amount of roles inside JWT).
Applies for example for parameters like subject_token sent in case of the Token exchange grant.

If you want to increase or lower those numbers, start the server with the option req-token-params-default-max-size for the default maximum length of the
OIDC/OAuth2 token parameter or you can use something such as req-params-max-size for one specific parameter. For more details, see the login-protocol provider configuration in the All provider configuration Guide.

###### CORS requests with an invalid Origin are now rejected before endpoint logic runs

Cross-origin requests sent to OIDC endpoints (such as the token, userinfo, token revocation, logout, and PAR endpoints) are now validated against the client&#8217;s configured Web Origins before the endpoint reaches its authentication and request-processing logic. Previously, requests carrying an Origin header that did not match any of the client&#8217;s allowed Web Origins could be processed up to the point where the response was about to be returned, which could result in inconsistent error responses depending on how far the request progressed.

After this change, such requests are rejected immediately with a CORS failure returning Forbidden (403) HTTP error status. There is no behavior change for same-origin requests (no Origin header) or for cross-origin requests whose Origin is already permitted by the client&#8217;s Web Origins configuration.

###### Extensions must not restart a Keycloak transaction

This change might affect custom Keycloak extensions.

The implicit transaction handling in Keycloak previously assumed that a transaction is started once per session, which is usually request-scoped. If it was started a second time, this might have led to an inconsistent state.

Starting with this version, this is now enforced and a session&#8217;s transaction can only be started once. This prevents difficult-to-track errors and lost commits. It also ensures that at the start of the transaction, all nested transactions are started if they have not been started earlier.

A transaction is started automatically before the REST endpoint code is invoked, even if the session was created earlier in a filter.

As before, transactions can be nested, which will pause the outer transaction once the nested transaction starts, and will resume the outer transaction once the nested transaction ends.

###### Validation of client_session_host parameter

The client_session_host parameter is now validated against the client&#8217;s registered nodes and management URL.

This parameter is sent by clients during token refresh and is used when the ${application.session.host} placeholder is present in a client&#8217;s backchannel logout URL configuration.

It was primarily used by legacy adapters that have been removed.

This improves security by ensuring that only trusted, pre-registered hosts can be used in backchannel logout URLs.

#### Migrating to 26.6.2

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Token introspection now validates audience claim

The OAuth2 token introspection endpoint now validates that the authenticated client is present in the token&#8217;s audience (aud) claim before allowing introspection.

Previously, any authenticated client could introspect any valid token. Now, the introspection endpoint returns {"active": false} if the authenticated client is not in the token&#8217;s audience.

####### Migration

To temporarily restore the previous behavior, enable the backwards compatibility option either server-wide or per-client.

See OpenID Connect provider configuration to enable the server-wide configuration option allow-token-introspection-without-audience-check.

For the per-client option, navigate to Clients → select the client that performs the introspection → Advanced → OpenID Connect Compatibility Modes → enable Allow token introspection without audience check.

The per-client option is configured on the client that performs the introspection (the authenticated client), not the client that issued the token.

Both server-wide and per-client options are deprecated and will be removed in a future release. They log warnings for each introspection request without audience validation.

Recommended migration path:

-
After upgrade: Enable server-wide option temporarily to restore previous behavior

-
Identify affected clients: Monitor server logs for warnings about introspection without audience validation

-
Fix each client: Either add audience protocol mapper to include introspecting client in token&#8217;s aud, or enable per-client option

-
Test and disable: Verify all introspection flows work, then disable server-wide option

For lightweight access tokens, the audience claim may only be present in the introspection response (not in the token itself). The audience check validates the transformed token returned by introspection, ensuring proper validation for both standard and lightweight tokens.

Refresh and offline tokens are not subject to the audience check, because their aud claim is the realm rather than a set of clients, and audience protocol mappers do not apply to them. Such a token can be introspected only by the client it was issued for (azp), and the compatibility options above do not relax that rule. Keycloak detects refresh and offline tokens from the token itself, so this applies whether or not token_type_hint is provided.

###### UserInfo endpoint rejects lightweight access tokens

The UserInfo endpoint now rejects lightweight access tokens by default. Lightweight access tokens contain minimal claims and are designed for token introspection.

Previously, lightweight access tokens were accepted by the UserInfo endpoint. Now, the UserInfo endpoint returns a 401 Unauthorized error when called with a lightweight access token.

####### Migration

To temporarily restore the previous behavior, enable the backwards compatibility option either server-wide or per-client.

See OpenID Connect provider configuration to enable the server-wide configuration option allow-userinfo-with-lightweight-access-token.

For the per-client option, navigate to Clients → select the client that issues tokens → Advanced → OpenID Connect Compatibility Modes → enable Allow UserInfo with lightweight access token.

The per-client option is configured on the client that issues the token (the azp claim).

Both server-wide and per-client options are deprecated and will be removed in a future release. They log warnings for each UserInfo request with a lightweight token.

Recommended alternatives to lightweight tokens for UserInfo:

-
Use token introspection instead: The token introspection endpoint is designed to work with lightweight tokens and will return the full claims

-
Exchange lightweight token for full access token: Use token exchange to convert a lightweight token to a full access token, then call UserInfo with the full token

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### WebAuthn acceptable AAGUIDs option restricts authenticators strictly

The WebAuthn policy presents the option Acceptable AAGUIDs to restrict the authenticators that are allowed to register new credentials. The AAGUID (Authenticator Attestation Global Unique Identifier) is an identifier for the authenticator&#8217;s type (e.g., make and model). This option requires the Attestation conveyance preference to be configured too (normally Direct), in order to force the authenticator to include the attestation inside the registration data.

Since this release, when this option is set up, the attestation is required to be present and signed with a valid certificate for the Keycloak trust-store. The None attestation format is explicitly not permitted. Previously, there were some corner cases in which a self attestation was accepted. The change is expected to be harmless, but maybe there are combinations of authenticators and WebAuthn policies that can present issues.

See chapter Managing policy in the Server Administration Guide for more information.

###### Workflow schedule synchronization across cluster nodes

A new cluster event was introduced to synchronize workflow scheduled settings across cluster nodes. You might see errors when updating workflow definitions during a rolling update when upgrading from 26.6.x. Defer updating workflow definitions until the rolling update has completed.

###### Required actions are one-time actions by default

Since this release, all Required Actions are now one-time actions by default to ensure they cannot be reused once completed. This change impacts the email action tokens created by the execute-actions-email endpoint, which is executed via the Credential reset button in the Admin console. Any action token generated through this endpoint (with whatever reset actions) is now strictly one-time use, ensuring that once a user completes the required steps, the token is immediately invalidated.

#### Migrating to 26.6.1

##### Manual migration if you migrated to 26.6.0

Edit this section
Report an issue

The migration to 26.6.0 might have introduced the Organization sub-flow to your custom browser flow in case they were bound to the browser flow binding type.

If you upgrade from 26.5.x or earlier directly to 26.6.1, this does not apply to you.

If you have migrated to 26.6.0, review your custom browser flow in each realm and remove the Organization sub-flow if this is not desired.

Once you upgraded to 26.6.1, you should see in the built-in browser flow the Organization sub-flow.

##### Breaking changes

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Outgoing HTTP connections do not follow redirects

Since this release, the HTTP connections originated from the Keycloak server do not follow redirects by default. The HTTP result will be the redirect status (3xx) code, and the Location header will not be automatically fetched. With this change, the server avoids retrieving unwanted redirects that can bypass allowed URLs defined by client policies or other future configurations.

The new option allow-redirects (SPI connections-http-client, provider default) is available to revert to the previous behavior. This option is deprecated and will be removed in a future version.

bin/kc.[sh|bat] start --spi-connections-http-client--default--allow-redirects true

See Outgoing HTTP requests documentation for more information.

###### Client scope evaluation now enforces access to the user when generating tokens

In previous versions of Keycloak, client scope evaluation allow generating tokens without necessarily having
the necessary admin roles or permissions to access the user.

In this release, client scope evaluation now requires at the very least the view-users admin role granted to the
realm administrator or any permission that grants the view scope on the user.

#### Migrating to 26.6.0

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### JavaScript-based policies can now only be deployed if the scripts feature is enabled

In this version, JavaScript-based policies can only be deployed if the scripts feature is enabled.

Until now, JavaScript-based policies were always enabled regardless of the scripts feature flag. However, this behavior
was causing confusion as users expected that disabling the scripts feature would also disable JavaScript-based policies.
It was also not aligned with how other script-based features work in Keycloak.

If you have existing JavaScript-based policies, make sure to enable the scripts feature when starting Keycloak.

###### Stricter Validation for Client URIs (secure-client-uris)

The 'secure-client-uris' client policy executor has been updated to enforce stricter validation on Client URIs. This aligns with FAPI 2.0 security requirements by mandating TLS (HTTPS) for client endpoints.

HTTPS Enforcement: The following URIs must now use the https scheme. Existing clients configured with http in these fields will fail validation during updates:
'Post logout redirect URIs', 'Logo URL', 'Policy URL', and 'Terms of Service URL'.

Expanded Wildcard Support: The + wildcard character is now allowed in 'Valid post logout redirect URIs' and 'Web origins'.
Configuring + defers validation to the client&#8217;s standard 'Valid redirect URIs'. Since redirect URIs are already checked for HTTPS, using the wildcard maintains FAPI 2.0 compliance while reducing configuration duplication.

Administrators must ensure that all configured URIs for the fields listed above use https. Clients attempting to update or register with http in these fields will fail validation when using the 'secure-client-uris' executor.

###### The Identity Provider issuer should be unique for the JWT authorization grant and client assertions

The JWT authorization grant and the client assertion authentication use the issuer claim passed in the assertion to locate the Identity Provider defined in Keycloak, and that provider validates the claims and signature in the assertion. Since this version, the issuer configuration option must uniquely identify one provider. The grant operation or the assertion client authentication fails if more providers are returned for a single issuer. In the same way, the Identity Providers, when configured to allow the JWT authorization grant or client assertions, are validated to have a unique issuer defined in their configuration. Any update or add operation will fail if the issuer collides with another provider.

If you have identity providers defined with the same issuer and tested the JWT authorization grants or client assertions features, please update the providers accordingly before the upgrade. You can update the issuer or disable the provider to avoid the duplicates.

###### Endpoints are opened while Keycloak is initializing

Keycloak now opens its HTTP(S) and Management ports while initialization is still in progress when the health endpoints are enabled.
This resolves problems with long-running migrations on platforms like Kubernetes where a migration might otherwise be aborted, leaving the database in a potentially inconsistent state.

If you use a proxy or load balancer, configure an HTTP health check with the path /health/ready to ensure traffic is only routed to the server once it is fully ready.

If this behavior is not desired or an HTTP health check is not possible, start Keycloak with --server-async-bootstrap=false to revert to the previous behavior where ports are opened only after initialization completes.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Usage of second-class options

In prior releases, the introduction of a first-class option with a default would cause the second-class option (typically spi or quarkus properties) to no longer be used at all.

For example, spi-truststore&#8212;&#8203;file&#8212;&#8203;hostname-verification-policy was marked as deprecated after the introduction of tls-hostname-verifier. However, since
tls-hostname-verifier included a default, direct usage of spi-truststore&#8212;&#8203;file&#8212;&#8203;hostname-verification-policy was no longer considered.

To ensure that the further introduction of new first-class options does not immediately break existing configurations, the logic for determining the value of a second-class option
will now consider the direct usage of the second-class value ahead of a default, or derived default, from the first-class option.

Please review the server startup to see if there are any warnings about the continued usage of second-class options, and update them accordingly.

###### New option for transaction timeout

A new option transaction-default-timeout has been introduced to configure the default transaction timeout in Keycloak.

While using Quarkus properties directly is not the supported way to configure Keycloak, some users may have used quarkus.transaction-manager.default-transaction-timeout to customize the transaction timeout.
If you are using this Quarkus property, the new transaction-default-timeout CLI option, when set, will take precedence and override your configuration when upgrading to this version.

To maintain your desired transaction timeout configuration, migrate to using the transaction-default-timeout CLI option and remove the quarkus.transaction-manager.default-transaction-timeout property from your configuration.

###### Dev Mode defaults to localhost

When running the server in dev mode on a platform other than Windows Subsystem For Linux, the http-host setting will default to localhost.
This ensures your dev instance won&#8217;t be accessible from
other machines. If you want the previous behavior of binding to all interfaces, then explicitly set http-host to 0.0.0.0.

###### Graceful shutdown of HTTP stack

Starting with this version, Keycloak will apply a shutdown delay and a shutdown timeout of one second each to allow a graceful termination.

Users should adjust those values depending on their proxy setup.
See the section Graceful HTTP shutdown in the reverse proxy guide for more information.

###### X-Forwarded-Prefix Header is now supported

With proxy-headers set to xforwarded, the server can determine the proxy context path from the X-Forwarded-Prefix header.

###### New brute force locking mechanism

There is a new brute force locking mechanism applied to all brute force modes. It is called Secondary Authentication Failures Lockout. The brute force protector counts secondary authentication failures only (for example OTP), and when the maximum specified number is reached, the account is permanently locked even in temporary locking modes. This prevents attacks on second factor authenticators such as OTP when the attacker has already guessed the password.

This new brute force locking mechanism also changes the original behavior of brute force protection. It is applied only to a subset of authentication mechanisms (passwords, OTP, and recovery codes).

###### Client secret authentication method

OIDC specification has multiple client authentication methods. Two of them, client_secret_basic and client_secret_post, are implemented in Keycloak by Client Id and Secret
client authenticator. Until now, when the OIDC client registration request was sent with the attribute token_endpoint_auth_method set to client_secret_basic or client_secret_post,
Keycloak allowed the client to authenticate with both client_secret_basic and client_secret_post methods and did not preserve the single method specified in the OIDC client
registration request. Now the specified method is respected, so for example when the OIDC client registration is sent with token_endpoint_auth_method set to client_secret_post, then
it is required to authenticate the client with the client secret sent as a parameter in the POST request body.

It is still possible to make the OIDC client allow both methods, and clients migrated from previous versions are set by default to allow authentication with both methods.

###### Zero-downtime patch releases enabled by default

Zero-downtime patch releases are now enabled by default. This feature, previously in preview as rolling-updates:v2, allows you to perform rolling updates when upgrading to a newer patch version within the same major.minor release stream without service downtime.

The rolling-updates:v2 feature flag is no longer required.

When using the Keycloak Operator, set the update strategy to Auto to benefit from this functionality.

For more details on the Operator configuration, see the Avoiding downtime with rolling updates guide.

###### Infinispan 16 upgrade

Keycloak now uses Infinispan 16.0 for embedded distributed caching. This upgrade brings improved performance, enhanced security, and better support for zero-downtime upgrades in patch releases.

If you are using an external Infinispan server, for example in a multi-cluster setup, you should upgrade to version 16.0 as this is the version Keycloak was tested with.

When upgrading the external Infinispan, the following changes are necessary:

-
Enable the legacy metrics to ensure that alerts and dashboard still receive the same metrics as before. See External Infinispan metrics and where to add legacy: true to the ConfigMap.

-
Define indexing.startupMode=NONE in your Cache configurations. See Deploying Infinispan for examples.

###### Adjusted default clock-skew for not-before JWT token checks

Previous versions of Keycloak tested the issued-at timestamp with a clock-skew of zero seconds by default if this value was provided in a token.
By default, access tokens issued by Keycloak used for the admin API or for the user info endpoint do not contain a not-before claim, but customized setups might have it.
In a setup with such a claim configured and with clocks that were not fully synchronized, this could lead to rejecting tokens on a node that lagged behind, as it would consider the tokens not valid yet.

Starting with this version, Keycloak will honor a clock skew of 10 seconds for the issued-at timestamp by default, which is aligned with best practices such as the FAPI 2.0 Security Profile.

This applies to all places where no explicit clock skew is configured, except for JWT Client Assertions that have a hardcoded clock skew of 15 seconds.
It does not affect any explicitly configured clock skew, for example in identity providers, where an individual clock skew can be configured.

###### The base themes are now abstract

All the base themes are now tagged as abstract, and they are not listed in the admin console to be selected (Realm Settings &#8594; Themes tab). They were always intended to be only extended but not used directly. If you use one of them, it will continue working (or not working) in the same way, but cannot be selected using the admin console anymore. Please select one of the available default themes or create your own one.

###### Truststore initialization moved to the server

Keycloak now automatically discovers and trusts cluster certificate authorities when running on Kubernetes or OpenShift, without relying on the Operator to preconfigure the truststore. Specifically, if present in the container filesystem, the following files are added to the system truststore at runtime:

-
/var/run/secrets/kubernetes.io/serviceaccount/ca.crt (Kubernetes service account CA)

-
/var/run/secrets/kubernetes.io/serviceaccount/service-ca.crt (OpenShift service CA)

This behavior is enabled by default and can be controlled with the server option:

-
--truststore-kubernetes-enabled=true|false (default: true)

No changes are required for most deployments.
If you previously relied on the Operator to manage these truststore entries, the server now performs the same function directly.

when https-client-auth is set to required or request without an explicit https-trust-store-file, mTLS client certificate validation falls back to the system truststore. With truststore-kubernetes-enabled=true, this means certificates signed by the Kubernetes cluster CA will be accepted as valid client certificates. If this is not desired, either set https-trust-store-file explicitly or disable truststore-kubernetes-enabled.

For details, see the server guide section "Cluster CA certificates (Kubernetes and OpenShift)" in the Truststore guide.

If you are deploying Keycloak by using the Keycloak Operator and your deployment relies on trusting the Kubernetes CA, upgrade custom Keycloak images first. This ensures that the Kubernetes CAs remain trusted for the entire duration of the upgrade.

If you cannot upgrade the custom image first nor are able to simultaneously upgrade the operator with the custom images, it is recommended to explicitly configure the truststore path in the Keycloak Custom Resource prior to changing the Operator version. This ensures that Pods using older custom images continue to trust the cluster CA during the upgrade procedure:

apiVersion: k8s.keycloak.org/v2alpha1
kind: Keycloak
metadata:
  name: keycloak
spec:
  automountServiceAccountToken: true
  additionalOptions:
    - name: truststore-paths
      value: "/var/run/secrets/kubernetes.io/serviceaccount/ca.crt,/var/run/secrets/kubernetes.io/serviceaccount/service-ca.crt"

###### New database indexes on the OFFLINE_CLIENT_SESSION table

The OFFLINE_CLIENT_SESSION table now contains two additional indexes IDX_OFFLINE_CSS_BY_CLIENT_AND_REALM and IDX_OFFLINE_CSS_BY_USER_SESSION_AND_OFFLINE to improve performance.

If the table contains more than 300000 entries, Keycloak will skip the index creation by default during the automatic schema migration and instead log the SQL statement on the console during migration to be applied manually after Keycloak&#8217;s startup.
See the Upgrading Guide for details on how to configure a different limit.

###### New REALM_ID column in the OFFLINE_CLIENT_SESSION table

A new REALM_ID column has been added to the OFFLINE_CLIENT_SESSION table.
During the automatic schema migration, Keycloak populates this column by copying the REALM_ID value from the corresponding row in the OFFLINE_USER_SESSION table, matching on USER_SESSION_ID and OFFLINE_FLAG.

This migration can take a significant amount of time depending on the number of rows in the table and the available system resources.
From our tests with PostgreSQL, a table with 10 million rows takes approximately 1320 seconds to update, processing approximately 7500 rows per second.

We recommend increasing the transaction timeout to accommodate larger tables.
See Migration timeout configuration for details on how to configure a longer timeout.

Alternatively, users can perform the migration manually.
See Manual relational database migration for details on how to apply the database changes manually.

This migration requires downtime.
Do not run Keycloak 26.6 alongside older versions during or after this migration.
Older versions do not populate the new REALM_ID column, which prevents Keycloak 26.6 from finding the data.
In the worst case, if the data is not found, Keycloak may attempt to insert a row with the same primary key, causing constraint violations.

###### UserSessionProvider API changes

The internal UserSessionProvider interface received new methods for efficient streaming of user sessions, in both speed and memory.
The streaming instances are read-only, meaning they will not change.
The previous methods have been deprecated.
Custom providers should implement these new methods to avoid performance penalties.
They should avoid keeping the returned items in memory, for example by binding them to the current transaction, in case the invoker needs to analyze all data.

A similar change was done for the UserSessionPersisterProvider.

###### Updated HTTP status code for invalid_grant errors in the Resource Owner Password Credentials Grant

Authentication failures resulting in an invalid_grant now correctly return an HTTP 400 status code instead of 401 for the Resource Owner Password Credentials and UMA Permission grants. This change was done to properly follow the OAuth 2.0 Authorization Framework specification.

###### Sender-constrained tokens are now rejected in Standard Token Exchange

Standard Token Exchange now rejects all sender-constrained tokens (as defined in RFC 7800) used as the subject_token parameter. This includes both DPoP-bound tokens and X.509 certificate-bound tokens (mTLS).

This change ensures better security and alignment with the OAuth 2.0 Token Exchange specification. Sender-constrained tokens are bound to specific clients and should not be exchanged across different contexts.

If you attempt to exchange a sender-constrained token, the request will be rejected with an invalid_request error. For more details, see the Token Exchange guide.

###### Re-indexing required for external Infinispan Server

With the clusterless feature enabled and persistent-user-sessions disabled, a re-index is required due to schema changes.
Keycloak triggers the re-index on startup, but this may delay server startup depending on the number of sessions stored, and/or return incorrect results during the re-index process.

###### Automatic database connection properties for the MS SQL Server driver

When running with the MS SQL server, Keycloak needs to ensure consistent and predictable string parameter handling with the database.
Starting with this release, and when using the MS SQL Server JDBC driver, Keycloak sets the sendStringParametersAsUnicode property to false by default.
This change prevents the driver from automatically sending string parameters as Unicode unless explicitly required, which can reduce overhead and avoid unexpected performance or query-plan issues in some environments.

You can override this behavior by setting your own value for the sendStringParametersAsUnicode property in the database connection URL or configuration, for example by adding ;sendStringParametersAsUnicode=true to the connection URL.

###### New CLI options for transaction timeout configuration

Two new CLI options are now available to control transaction timeout behavior:

-
transaction-default-timeout: Controls the transaction timeout for regular transactions.
The default value is 5 minutes, which is the same value used by the current Keycloak version.

-
transaction-setup-timeout: Controls the timeout for transactions used by database schema migration, import, and export commands.
The default value is 30 minutes, as these operations may take a while to complete for large datasets.

The provider configuration spi-dblock&#8212;&#8203;jpa&#8212;&#8203;lock-wait-timeout option has been replaced with the CLI option transaction-setup-timeout.

###### New columns for tracking resource creation and modification timestamps

The USER_ENTITY table now has a new column LAST_MODIFIED_TIMESTAMP, and the KEYCLOAK_GROUP table now has two new columns CREATED_TIMESTAMP and LAST_MODIFIED_TIMESTAMP. These columns track when users and groups were created and last modified.

For existing users and groups created before this upgrade, these columns will be NULL. Newly created or modified resources will have these timestamps populated automatically.

###### Database character encoding checks during startup

Keycloak will log a warning if the database is not configured to use UTF-8 encoding.
This check applies to all supported databases.

For details on configuring UTF-8 encoding for your database, see the Configuring the database guide.

As part of this change, the database configuration documentation has been updated:

-
For MySQL and MariaDB, the documentation now recommends using utf8mb4 as the character set.
The previously documented utf8mb3 (or utf8) character set has been removed from the documentation due to its limitations in storing certain Unicode characters.

-
Previously recommended JDBC driver settings for Oracle, MySQL, and MariaDB have been removed from the documentation, as current versions of these databases use appropriate default values.

###### New CLI options for database TLS configuration

New CLI options are now available to configure TLS encryption for database connections in a vendor-independent way:

-
db-tls-mode: Sets the TLS mode for the database connection.
Valid values are disabled (default) and verify-server.
When set to disabled, Keycloak does not configure TLS and the driver&#8217;s default behavior applies.
When set to verify-server, encryption and server identity verification are enabled.

-
db-tls-trust-store-file: The path to the truststore file containing the database server certificate or Certificate Authority (CA) certificate.

-
db-tls-trust-store-password: The password to access the truststore file.

-
db-tls-trust-store-type: The type of the truststore file (for example, JKS or PKCS12).

These options replace the need to configure vendor-specific JDBC properties manually. Keycloak automatically translates them to the appropriate driver-specific settings.

As an alternative to specifying a truststore file with db-tls-trust-store-file, you can use --truststore-paths to add the certificate to the Java truststore.

See the Secure the database connection section of the database guide for more details and examples.

###### New --db-connect-timeout option for database connection and login timeout

A new CLI option --db-connect-timeout sets the JDBC driver connection timeout and login timeout.
It defaults to 10s to improve failover behavior and startup resilience during network issues.

###### New KCRAW_ prefix for environment variables to preserve literal values

Keycloak now supports a KCRAW_ prefix for environment variables as an alternative to the standard KC_ prefix.
If you are already using the KCRAW_ prefix for another purpose, please migrate to a new key prefix.

See the Preserving literal values with the KCRAW_ prefix section in the Server Configuration guide for details.

##### Deprecated features

The following sections provide details on deprecated features.

###### Deprecation of specific tracing properties in Keycloak CR

The tracing.serviceName and tracing.resourceAttributes fields of the Keycloak CR are now deprecated.
You should use the new telemetry.serviceName and telemetry.resourceAttributes fields that are shared among all OpenTelemetry components - logs, metrics, and traces.

###### Deprecation of tracing span attributes for HTTP requests

The OpenTelemetry tracing span attributes code.function and code.namespace are deprecated for the HTTP request spans when tracing is enabled.
These attributes will be removed in the next major release, and only the fully qualified code.function.name span attribute will stay.

###### Deprecation of legacy Token Exchange

The feature Legacy token exchange version 1 (V1), although in preview for a very long time, is now marked as deprecated. It will never reach the supported status. Legacy Token Exchange will be removed in a future version, when its functionality can be totally or partially replaced by the supported version 2 and other features.

###### UserSessionProvider deprecations

The methods getUserSessionsStream(RealmModel realm, ClientModel client), getUserSessionsStream(RealmModel realm, ClientModel client, Integer firstResult, Integer maxResults), and getOfflineUserSessionsStream(RealmModel realm, ClientModel client, Integer firstResult, Integer maxResults) are deprecated for removal.
They are replaced with read-only alternatives to reduce memory consumption.
See the UserSessionProvider API changes section in notable changes for further information.

###### Non-UTF-8 database character encoding deprecated

Running Keycloak on a database that is not using UTF-8 as its character set is now deprecated.

In the current version Keycloak will log a warning if the database is not configured to use UTF-8 encoding. Future versions might refuse to work with a database that is not configured to use UTF-8 encoding.

###### Keycloak and KeycloakRealmImport CRDs v2beta1 version

To better capture the maturity of Operator CRDs for the Keycloak and KeycloakRealmImport, the resources now include a v2beta1 version.
The previous v2alpha1 version for these resources is deprecated but still served. You can keep using it, but we recommend upgrading to v2beta1 at your earliest convenience.
There are currently no differences in the schema between the two versions,
so you will just need to update the relevant apiVersion references.

If you are running multiple operator instances in different namespaces on the same cluster and using OLM, installing or upgrading to the 26.6 operator will prevent older operator versions (such as 26.4) from being installed or upgraded.
Existing 26.4 operator installations will remain unaffected and will keep reconciling existing Keycloak 26.4 deployments.
This is because CRDs are cluster-scoped and the introduction of the v2beta1 version in the CRD will cause OLM to block any operator whose CRD does not include this version.
If you have multiple operator instances, upgrade all of them to 26.6.
Upgrading the operator does not require upgrading your Keycloak images at the same time — the 26.6 operator can manage instances running older images.
See the Truststore initialization moved to the server section for a configuration change that may be needed when running older images with the 26.6 operator.

#### Migrating to 26.5.7

##### Notable changes

Edit this section
Report an issue

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Maximum length of the parameters in the OIDC token endpoint

When the OIDC token endpoint request (or OAuth2 token endpoint request) is sent, a new limit exists for the maximum length of every OIDC/OAuth2 parameter. The maximum length of each parameter is 4,000 characters,
which is aligned with the same limit, which already exists for the parameters sent to OIDC/OAuth authentication request.

If you want to increase or lower those numbers, start the server with the option req-params-default-max-size for the default maximum length of the
OIDC/OAuth2 parameters or you can use something such as req-params-max-size for one specific parameter. For more details, see the login-protocol provider configuration in the All provider configuration Guide.

#### Migrating to 26.5.5

##### Notable changes

Edit this section
Report an issue

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### HTTP Access log does not contain specific sensitive information

Specific sensitive information is omitted from the HTTP Access log, such as the value of the Authorization HTTP header. Moreover, values of specific sensitive Keycloak cookies, such as KEYCLOAK_SESSION, KEYCLOAK_IDENTITY, or AUTH_SESSION_ID, are also omitted.

#### Migrating to 26.5.4

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### The SAML broker and adapter now check the SubjectConfirmationData element for the bearer type

Now Keycloak, when acting as a SAML Service Provider (SP) in identity brokering or in the adapter, validates the SubjectConfirmationData for the type urn:oasis:names:tc:SAML:2.0:cm:bearer defined in the standard. The elements NotBefore, NotOnOrAfter and Recipient, when present in the assertion, are checked to be in the valid time range and to be the correct destination URI respectively. Previously, similar values were checked for other parts of the SAML response (for example the Conditions element or the destination attribute).

To prepare for the upgrade, verify that the Identity Provider or adapter configurations allow for a sufficient clock skew for the time attributes.

If you see any issue after the upgrade related to this element, please configure the external IdP to set the correct values for the subject confirmation element.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### More changes for the server-info system information

In version 26.4.0, the server-info endpoint changed to just return the system information for administrators in the admin realm. Nevertheless, the version property was detected to be needed by some products that interact with Keycloak. Now that property is included for administrators in the realm with permission manage-realm.

The workaround of the view-system permission is more restricted too. It can only be assigned by administrators in the master realm using FGAP. This permission will be deleted in a future version.

###### Maximum inflating size for the SAML redirect binding

Since this release, the Keycloak SAML implementation limits the data that can be inflated through the REDIRECT binding. The default maximum size is 128KB, the decompression stops when that value is exceeded and returns an error. The option spi-login-protocol&#8212;&#8203;saml&#8212;&#8203;max-inflating-size can be used to increase the default limit.

Increasing limit to 512KB

bin/kc.[sh|bat] --spi-login-protocol--saml--max-inflating-size=524288

The same restriction is applied for the Keycloak SAML Galleon feature pack. Although, in this case, you need to add a system property to the Wildfly/EAP server to change the default maximum size: -Dorg.keycloak.adapters.saml.maxInflatingSize=524288.

#### Migrating to 26.5.2

##### Notable changes

Edit this section
Report an issue

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Usage of virtual threads for embedded caches

Previously virtual threads were used when at least two CPU cores were available.
Starting with this version, virtual threads are only used when at least four CPU cores are available.
This change should prevent deadlocks due to pinned virtual threads.

###### Accepting URL paths without a semicolon

Previously Keycloak accepted HTTP requests with paths containing a semicolon (;).
When processing them, it handled them as of RFC 3986 as a separator for matrix parameters, which basically ignored those parts.
As this has led to a hard-to-configure URL filtering, for example, in reverse proxies, this is now disabled, and Keycloak responds with an HTTP 400 response code.

To analyze rejected requests in the server log, enable debug logging for org.keycloak.quarkus.runtime.services.RejectNonNormalizedPathFilter.

To revert to the previous behavior and to accept matrix parameters set the option http-accept-non-normalized-paths to true.
With this configuration, enable and review the HTTP access log to identify problematic requests.

#### Migrating to 26.5.1

##### Notable changes

Edit this section
Report an issue

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### New database indexes on the BROKER_LINK table

The BROKER_LINK table now contains two additional indexes IDX_BROKER_LINK_USER_ID and IDX_BROKER_LINK_IDENTITY_PROVIDER to improve performance.

If the table contains more than 300000 entries, Keycloak will skip the index creation by default during the automatic schema migration and instead log the SQL statement on the console during migration to be applied manually after Keycloak&#8217;s startup.
See the Upgrading Guide for details on how to configure a different limit.

#### Migrating to 26.5.0

##### Breaking changes

Edit this section
Report an issue

Breaking changes are identified as those that might require changes for existing users to their configurations or applications.
In minor or patch releases, Keycloak will only introduce breaking changes to fix bugs.

###### Loopback Hostname Verification on Windows

Setups on Windows that previously relied on custom machine names or non-standard hostnames for loopback (for example, 127.0.0.1 resolving to a custom name) may require updates to their trusted domain configuration. Only localhost and *.localhost are now recognized for loopback verification.

Keycloak now consistently normalizes loopback addresses to localhost for domain verification across all platforms. This change ensures predictable behavior for trusted domain checks, regardless of the underlying OS.

###### Validation of client session timeouts

Previous versions did not validate client settings against the realm settings for SSO session idle and max lifetime, including the remember me settings of the realm.
This leads to those settings either not being effective with unexpected results to administrators,
or to refresh tokens issued where the user session might have already expired when the client was trying to refresh the token.

Keycloak now validates when creating or updating realms that on the realm level the Client session settings do not exceed the SSO session settings.

It also validates that a client specific settings for Client Session Idle and Client Session Max does not exceed the realm settings when a client is created or updated, and will show a validation error when the validation fails.
It does currently not validate an individual&#8217;s client settings when the realm SSO settings or remember me changes, though this might change in future releases.

You are only affected by the change:

-
if you have configured a client-specific Client Session Idle and Client Session Max setting in the Advanced tab of the client configuration that exceeds the realm settings, or

-
if you configured on the realm level client session settings that exceed the realm session settings.

If you are affected by the change, you will see error messages the next time you update or import an affected client or realm.

##### Notable changes

Notable changes may include internal behavior changes that prevent common misconfigurations, bugs that are fixed, or changes to simplify running Keycloak.
It also lists significant changes to internal APIs.

###### Welcome Page now includes additional user profile fields

The Welcome Page, used to create the initial administrative user, now includes optional fields for First name, Last name, and Email. These fields allow administrators to provide additional profile information when creating the initial admin user. All new fields are optional and do not affect the existing functionality.

###### PostgreSQL version updates

The latest major release of PostgreSQL 18 is now supported.

We also updated the docs on how to use a TLS certificate for the JDBC-connection when connecting to a PostgreSQL database.

###### EnterpriseDB Advanced 18 support

EDB 18 is now tested and supported in addition to the existing EDB 17 support.

###### Method UserProfile#toRepresentation(boolean) added

The UserProf