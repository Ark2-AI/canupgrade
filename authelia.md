# Authelia upstream notes

Fetched 2026-12-12T20:26:25.519Z. Cite the Source URL of the section you used, never this file.

## https://github.com/authelia/authelia

### v4.39.28 - 2026-09-17
Source: https://github.com/authelia/authelia/releases/tag/v4.39.28

### Docker Container
* `docker pull authelia/authelia:4.39.28`
* `docker pull ghcr.io/authelia/authelia:4.39.28`

### v4.39.27 - 2026-09-15
Source: https://github.com/authelia/authelia/releases/tag/v4.39.27

### Bug Fixes

* **handlers:** use correct status code for consent redirects ([#13155](https://github.com/authelia/authelia/issues/13155)) ([b1d294e](https://github.com/authelia/authelia/commit/b1d294ead32aeb3f5fedba75ffa3ac95e060796b)) by @james-d-elliott
* **middlewares:** include query in envoy authz path ([#13167](https://github.com/authelia/authelia/issues/13167)) ([2bd25ba](https://github.com/authelia/authelia/commit/2bd25ba98eac54c5c363b062baeac9d35aa4ac44)) by @james-d-elliott
* **oidc:** pre-configured consent saved twice ([#13154](https://github.com/authelia/authelia/issues/13154)) ([58ee25d](https://github.com/authelia/authelia/commit/58ee25d22392686c51e862dde6f5093a1527eb75)), closes [#13153](https://github.com/authelia/authelia/issues/13153) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.27`
* `docker pull ghcr.io/authelia/authelia:4.39.27`

### v4.39.26 - 2026-09-12
Source: https://github.com/authelia/authelia/releases/tag/v4.39.26

### Bug Fixes

* **oidc:** allow conformant alg none jarm ([#13110](https://github.com/authelia/authelia/issues/13110)) ([2ce5b5b](https://github.com/authelia/authelia/commit/2ce5b5b89855db119fba28203589d030d8fef926)) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.26`
* `docker pull ghcr.io/authelia/authelia:4.39.26`

### v4.39.25 - 2026-09-10
Source: https://github.com/authelia/authelia/releases/tag/v4.39.25

### Bug Fixes

* **notification:** smtp ipv6 literal addresses ([#13051](https://github.com/authelia/authelia/issues/13051)) ([ffa6a89](https://github.com/authelia/authelia/commit/ffa6a897840eed73365ff4047d27376a1620b698)), closes [#13041](https://github.com/authelia/authelia/issues/13041) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.25`
* `docker pull ghcr.io/authelia/authelia:4.39.25`

### v4.39.24 - 2026-09-09
Source: https://github.com/authelia/authelia/releases/tag/v4.39.24

### Bug Fixes

* **suites:** preserve log colours under go test -json ([#13048](https://github.com/authelia/authelia/issues/13048)) ([c004538](https://github.com/authelia/authelia/commit/c004538983bbd65d8cdb585f6464c29b5a1dbae2)) by @nightah
* **suites:** restore single log group in suite test output ([#13050](https://github.com/authelia/authelia/issues/13050)) ([84d2f55](https://github.com/authelia/authelia/commit/84d2f55911359459ee2bfa563bd2c67817802ab9)) by @nightah

### Docker Container
* `docker pull authelia/authelia:4.39.24`
* `docker pull ghcr.io/authelia/authelia:4.39.24`

### v4.39.23 - 2026-09-08
Source: https://github.com/authelia/authelia/releases/tag/v4.39.23

### Bug Fixes

* **configuration:** remove the website attribute ([#12981](https://github.com/authelia/authelia/issues/12981)) ([09bbe50](https://github.com/authelia/authelia/commit/09bbe500371d73c50b0403f7f29e272b98f46ce9)), closes [#12969](https://github.com/authelia/authelia/issues/12969) by @james-d-elliott
* **oidc:** client auth config strategy ([#12976](https://github.com/authelia/authelia/issues/12976)) ([2a146c8](https://github.com/authelia/authelia/commit/2a146c874e67eaab107028936199b94842b2c26e)), closes [#12974](https://github.com/authelia/authelia/issues/12974) by @james-d-elliott
* **oidc:** client credentials subject foreign key violation ([#13032](https://github.com/authelia/authelia/issues/13032)) ([fe1c228](https://github.com/authelia/authelia/commit/fe1c2284db353e1877d44fe6b6409b6c54cdc7bd)), closes [#13018](https://github.com/authelia/authelia/issues/13018) by @james-d-elliott
* **oidc:** resource indicators grant ([#12973](https://github.com/authelia/authelia/issues/12973)) ([01f1d1e](https://github.com/authelia/authelia/commit/01f1d1ec1403ff08e7e833b1084ccfc197b21aa9)), closes [#12970](https://github.com/authelia/authelia/issues/12970) by @james-d-elliott
* **oidc:** use resource strategy to match granted resource ([#12992](https://github.com/authelia/authelia/issues/12992)) ([6226457](https://github.com/authelia/authelia/commit/6226457d93174b5c85618e446d81cc16bc1f0ad6)), closes [#12984](https://github.com/authelia/authelia/issues/12984) by @james-d-elliott
* **storage:** unbound query ([#12967](https://github.com/authelia/authelia/issues/12967)) ([a78fb02](https://github.com/authelia/authelia/commit/a78fb0251cdea2edc2e3a9ef010c2122f3fa9ac4)) by @james-d-elliott
* **suites:** add missing pnpm-workspace-yaml to duo-api dockerfile ([#13031](https://github.com/authelia/authelia/issues/13031)) ([2d01124](https://github.com/authelia/authelia/commit/2d01124d82628579a4d8d8bf6b6514058af50184)) by @nightah
* **web:** block cancellation while dialog is closing ([#13014](https://github.com/authelia/authelia/issues/13014)) ([9b8f57c](https://github.com/authelia/authelia/commit/9b8f57caa35953d930bade7d7fd2a1a976d99291)) by @james-d-elliott
* **web:** re-enable reset password form after failure ([#12993](https://github.com/authelia/authelia/issues/12993)) ([97af8f7](https://github.com/authelia/authelia/commit/97af8f74080edac0463c71259f13b8cae122a1ee)), closes [#12990](https://github.com/authelia/authelia/issues/12990) by @james-d-elliott
* **web:** webauthn description error never shows ([#13015](https://github.com/authelia/authelia/issues/13015)) ([cced4e6](https://github.com/authelia/authelia/commit/cced4e6cdf5b448e80d3a9925d708d0739089dfa)) by @james-d-elliott

### New Contributors
* @dcskinner made their first contribution in https://github.com/authelia/authelia/pull/12941

### Docker Container
* `docker pull authelia/authelia:4.39.23`
* `docker pull ghcr.io/authelia/authelia:4.39.23`

### v4.39.22 - 2026-09-03
Source: https://github.com/authelia/authelia/releases/tag/v4.39.22

### Bug Fixes

* **storage:** access token jwt upgrade ([#12958](https://github.com/authelia/authelia/issues/12958)) ([84e41e5](https://github.com/authelia/authelia/commit/84e41e55baaf3d6444644533d4814c0d48c06327)), closes [#12957](https://github.com/authelia/authelia/issues/12957) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.22`
* `docker pull ghcr.io/authelia/authelia:4.39.22`

### v4.39.21 - 2026-09-03
Source: https://github.com/authelia/authelia/releases/tag/v4.39.21

### Bug Fixes

* **api:** missing and misleading endpoints ([#12728](https://github.com/authelia/authelia/issues/12728)) ([b6de5c0](https://github.com/authelia/authelia/commit/b6de5c05a29f4ff27f92841d85db5a8866ef9073)) by @james-d-elliott
* **authentication:** pooled client skip ([#12554](https://github.com/authelia/authelia/issues/12554)) ([7c34973](https://github.com/authelia/authelia/commit/7c3497394e76de013606eded16dcb8602a097684)) by @james-d-elliott
* **authentication:** stale user database aliases ([#12755](https://github.com/authelia/authelia/issues/12755)) ([0c310f9](https://github.com/authelia/authelia/commit/0c310f96fb12ec166004e9b9e802da822cf1f577)) by @james-d-elliott
* **authentication:** uncessary read lock ([#12620](https://github.com/authelia/authelia/issues/12620)) ([e0c4097](https://github.com/authelia/authelia/commit/e0c40973167318d421d36caa27b0521a5027ffd3)) by @james-d-elliott
* **authorization:** deprecated wildcard consistency and did ([#12340](https://github.com/authelia/authelia/issues/12340)) ([aed96e8](https://github.com/authelia/authelia/commit/aed96e83f9dd148d7ad7a818d412922f7d6b0b1c)) by @james-d-elliott
* **configuration:** add authelia.pam to scopes in schema ([#12705](https://github.com/authelia/authelia/issues/12705)) ([d769794](https://github.com/authelia/authelia/commit/d769794a50c4f7a43fdf32d2cc745812b917b263)) by @hendrik1120
* **configuration:** jwk type direct not usable ([#12756](https://github.com/authelia/authelia/issues/12756)) ([8942052](https://github.com/authelia/authelia/commit/894205202c3c8746f786246d2b16ff7fb8c77d31)) by @james-d-elliott
* correct defects across the web frontend and the suites ([#12804](https://github.com/authelia/authelia/issues/12804)) ([daec9a3](https://github.com/authelia/authelia/commit/daec9a3737720a05ab731b1a29812308de02d9d3)) by @nightah
* data structure issues ([#12704](https://github.com/authelia/authelia/issues/12704)) ([deadaf9](https://github.com/authelia/authelia/commit/deadaf92f64ae43501ddb8e1cf1060dfdb4fbe86)) by @james-d-elliott
* **handlers:** always log proper error ([#12595](https://github.com/authelia/authelia/issues/12595)) ([8d57d0c](https://github.com/authelia/authelia/commit/8d57d0c386295376654337a706149f50b9402dca)) by @Crowley723
* **handlers:** incorrect middleware use ([#12339](https://github.com/authelia/authelia/issues/12339)) ([62b73a7](https://github.com/authelia/authelia/commit/62b73a73cb1337596f11b32ae84d3791f3ba143e)) by @james-d-elliott
* **handlers:** use regeneration more frequently ([#12858](https://github.com/authelia/authelia/issues/12858)) ([bf517e6](https://github.com/authelia/authelia/commit/bf517e6bdadbcf4e7206532fcc99dfda21e9b569)) by @james-d-elliott
* **handler:** treat empty basic parameter as malformed ([#12550](https://github.com/authelia/authelia/issues/12550)) ([2299998](https://github.com/authelia/authelia/commit/229999829ce1b256e78af5ec1c647b6a7d3671cb)) by @james-d-elliott
* **logging:** incorrect multi writer order ([#12761](https://github.com/authelia/authelia/issues/12761)) ([ff9db2c](https://github.com/authelia/authelia/commit/ff9db2c02fd775de5bda60be305836ef335ef9ce)) by @james-d-elliott
* **metrics:** missing record invocation ([#12267](https://github.com/authelia/authelia/issues/12267)) ([a9a5c65](https://github.com/authelia/authelia/commit/a9a5c65e2000a56dc7e262e7f39a85aa37a88ed3)) by @james-d-elliott
* **middlewares:** include the error a session was not retrieved with ([#12868](https://github.com/authelia/authelia/issues/12868)) ([e77f3ac](https://github.com/authelia/authelia/commit/e77f3ac5e917d41468e75fac3ed7f5b1f935e771)) by @nightah
* **ntp:** strict response validation ([#12551](https://github.com/authelia/authelia/issues/12551)) ([4c26b9d](https://github.com/authelia/authelia/commit/4c26b9dd786d1f0dff9ff3009b28359acbbc4486)) by @james-d-elliott
* **oidc:** client credentials at jwt missing sub ([#12372](https://github.com/authelia/authelia/issues/12372)) ([1a1fdb2](https://github.com/authelia/authelia/commit/1a1fdb2a6fdcc41d20d6726b4a322deba0610514)) by @james-d-elliott
* **random:** nominal entropy reduction ([#12765](https://github.com/authelia/authelia/issues/12765)) ([503e292](https://github.com/authelia/authelia/commit/503e2920a9221a87670c0f833cfb9d055442bdf0)) by @james-d-elliott
* **service:** stale errors and shutdown blocks ([#12762](https://github.com/authelia/authelia/issues/12762)) ([01fa1df](https://github.com/authelia/authelia/commit/01fa1df81bf6b0daae313da0b599abfbd3097d54)) by @james-d-elliott
* **storage:** use aad and hkdf ([#12447](https://github.com/authelia/authelia/issues/12447)) ([404331c](https://github.com/authelia/authelia/commit/404331c384037ccab35c7558e6e01118b8117df1)) by @james-d-elliott
* **storage:** webauthn issuer aad derivation ([#12754](https://github.com/authelia/authelia/issues/12754)) ([760a4b6](https://github.com/authelia/authelia/commit/760a4b6d7b369168dc98244fa6b9d91773ee1ccf)) by @james-d-elliott
* **templates:** ineffectual checksum functions ([#12757](https://github.com/authelia/authelia/issues/12757)) ([30ffca5](https://github.com/authelia/authelia/commit/30ffca54809df9ff197df34a2e54df999441149a)) by @james-d-elliott
* **utils:** domain canonical case handling ([#12146](https://github.com/authelia/authelia/issues/12146)) ([368631e](https://github.com/authelia/authelia/commit/368631ecc5a9c6bcf2ff5f892ad443b890dd945e)) by @james-d-elliott

### Performance Improvements

* **server:** serve pre-compressed embedded assets ([#12816](https://github.com/authelia/authelia/issues/12816)) ([402eb4d](https://github.com/authelia/authelia/commit/402eb4dcf9c1dbceb4cbc9ac0c717277f0136f2c)) by @nightah

### New Contributors
* @Samuel-BF made their first contribution in https://github.com/authelia/authelia/pull/12411
* @mvanhorn made their first contribution in https://github.com/authelia/authelia/pull/12446
* @TowyTowy made their first contribution in https://github.com/authelia/authelia/pull/12484
* @jmp1985 made their first contribution in https://github.com/authelia/authelia/pull/12307
* @LilPhyziX made their first contribution in https://github.com/authelia/authelia/pull/12515
* @Alvinwylim made their first contribution in https://github.com/authelia/authelia/pull/12331
* @tuxinaut made their first contribution in https://github.com/authelia/authelia/pull/12588
* @mrrudy made their first contribution in https://github.com/authelia/authelia/pull/12618
* @sa20001 made their first contribution in https://github.com/authelia/authelia/pull/12528
* @Dacid99 made their first contribution in https://github.com/authelia/authelia/pull/12692
* @Eugeny made their first contribution in https://github.com/authelia/authelia/pull/12763
* @Christoph-Wagner made their first contribution in https://github.com/authelia/authelia/pull/12764
* @helgeklein made their first contribution in https://github.com/authelia/authelia/pull/12780

### Docker Container
* `docker pull authelia/authelia:4.39.21`
* `docker pull ghcr.io/authelia/authelia:4.39.21`

### v4.39.20 - 2026-05-26
Source: https://github.com/authelia/authelia/releases/tag/v4.39.20

## Security Fixes

This release contains important security fixes. We encourage users to update as soon as practical.

The following advisories accompany this release:

- [Edge Case Access Control Rule Domain Miss Due to Lack of Canonicalization](https://github.com/authelia/authelia/security/advisories/GHSA-j748-h363-wqj8) reported by @j0hndo, fixed by @james-d-elliott, reviewed by @nightah and @Crowley723 
- [Missing Username Canonicalization in Basic Auth when using LDAP ](https://github.com/authelia/authelia/security/advisories/GHSA-hjj4-hfjm-fmrj) reported by @Nadav0077, fixed by @james-d-elliott, reviewed by @nightah and @Crowley723 

### Bug Fixes

* **authentication:** incorrect bind mode ([#12094](https://github.com/authelia/authelia/issues/12094)) ([dc1d1d6](https://github.com/authelia/authelia/commit/dc1d1d6f1fa59890565fd06d94e6007414b4a465)) by @james-d-elliott
* **authorization:** case-insensitive domain matching [security] ([#12169](https://github.com/authelia/authelia/issues/12169)) ([b6d1d60](https://github.com/authelia/authelia/commit/b6d1d60baa02f216fdb19f5dfeaf2e805829508a)) by @james-d-elliott
* **authorization:** oauth2 client credentials considered anonymous ([#12141](https://github.com/authelia/authelia/issues/12141)) ([54de0c9](https://github.com/authelia/authelia/commit/54de0c9b783a946882673b4d6b85ac9d85157573)) by @james-d-elliott
* **configuration:** add default attributes to freeipa ([#12155](https://github.com/authelia/authelia/issues/12155)) ([f8203be](https://github.com/authelia/authelia/commit/f8203beb780c79dbbd15b010fd473c4478699ff0)) by @kaysond
* **configuration:** include specific warning about ports ([#12145](https://github.com/authelia/authelia/issues/12145)) ([033533e](https://github.com/authelia/authelia/commit/033533ec9a60152544b77fd3534670b43e6158e1)) by @james-d-elliott
* **configuration:** preserve dots in map key names during koanf remap ([#11803](https://github.com/authelia/authelia/issues/11803)) ([211a4cd](https://github.com/authelia/authelia/commit/211a4cd1a4ac27a994dc70523e09a75e7064f95b)) by @nightah
* **expression:** add missing extensions ([#11226](https://github.com/authelia/authelia/issues/11226)) ([4c7ffd3](https://github.com/authelia/authelia/commit/4c7ffd348c484f282e0828144e0ac46bf150a5c3)) by @james-d-elliott
* **handlers:** basic auth username canonicalization [security] ([#12170](https://github.com/authelia/authelia/issues/12170)) ([b8985b5](https://github.com/authelia/authelia/commit/b8985b57b70acdff8f204ed426ff619e763461ad)) by @james-d-elliott
* **handlers:** hoist issuer checks ([#12160](https://github.com/authelia/authelia/issues/12160)) ([ab5dca7](https://github.com/authelia/authelia/commit/ab5dca7329f9cb0567bfa10895c703cc1e2458e8)) by @james-d-elliott
* **metrics:** ensure unknown bans are measured ([#11999](https://github.com/authelia/authelia/issues/11999)) ([3adae90](https://github.com/authelia/authelia/commit/3adae9081c41032986c7dfabb74b3202a6359927)), closes [#11972](https://github.com/authelia/authelia/issues/11972) by @james-d-elliott
* **metrics:** go collectors not registered ([#11894](https://github.com/authelia/authelia/issues/11894)) ([9cd8812](https://github.com/authelia/authelia/commit/9cd88129ee98c2a757ccc1aa18e8b73dcc46d64c)) by @james-d-elliott
* **middlewares:** add rate limit exclusions ([#12159](https://github.com/authelia/authelia/issues/12159)) ([17397cd](https://github.com/authelia/authelia/commit/17397cdceceef0482b98c9bcad12dc8aef874405)) by @james-d-elliott
* **session:** add startup check for backend connectivity ([#12157](https://github.com/authelia/authelia/issues/12157)) ([8149b6f](https://github.com/authelia/authelia/commit/8149b6fd06ee9cfa0ba0277974eb7834263dfc2a)) by @nightah
* **storage:** harden one-time code consumption ([#12095](https://github.com/authelia/authelia/issues/12095)) ([9dc3eb6](https://github.com/authelia/authelia/commit/9dc3eb6d97a4a84457817a0b49f64aed85f5200f)) by @james-d-elliott
* **storage:** incorrect query used for auth code by req id ([#12139](https://github.com/authelia/authelia/issues/12139)) ([dc6365d](https://github.com/authelia/authelia/commit/dc6365dea566e192513a7679521ef792a9cc14d5)) by @james-d-elliott
* **web:** quote peer dependency versions in pnpm-workspace ([#12049](https://github.com/authelia/authelia/issues/12049)) ([1fb10aa](https://github.com/authelia/authelia/commit/1fb10aa82dd83c1454d6f6172ec32fbd1f7d2149)), closes [#12032](https://github.com/authelia/authelia/issues/12032) by @nightah

### New Contributors
* @nicomem made their first contribution in https://github.com/authelia/authelia/pull/11885
* @TanguyBaudrin made their first contribution in https://github.com/authelia/authelia/pull/11750
* @turtleinarock made their first contribution in https://github.com/authelia/authelia/pull/11912
* @rpadovani made their first contribution in https://github.com/authelia/authelia/pull/11720
* @arylatt made their first contribution in https://github.com/authelia/authelia/pull/11899
* @dubwoc made their first contribution in https://github.com/authelia/authelia/pull/11933

### Docker Container
* `docker pull authelia/authelia:4.39.20`
* `docker pull ghcr.io/authelia/authelia:4.39.20`

### v4.39.19 - 2026-04-12
Source: https://github.com/authelia/authelia/releases/tag/v4.39.19

### Bug Fixes

* **handlers:** oauth2 inconsistent error messages ([#11745](https://github.com/authelia/authelia/issues/11745)) ([dcae991](https://github.com/authelia/authelia/commit/dcae9914bf4103f109b1739298ea52fdf420fa97)) by @james-d-elliott
* **middlewares:** issuer domain suffix check ([#11758](https://github.com/authelia/authelia/issues/11758)) ([c6c8c0c](https://github.com/authelia/authelia/commit/c6c8c0c22a5c509b461412d3745bf2fe20dfc422)) by @james-d-elliott
* **middlewares:** misleading issuer error ([#11749](https://github.com/authelia/authelia/issues/11749)) ([6ceeb2c](https://github.com/authelia/authelia/commit/6ceeb2c59ba7ecd11cd36e9631d988e1bdd6526e)) by @james-d-elliott
* **server:** healthcheck env written late ([#11639](https://github.com/authelia/authelia/issues/11639)) ([d259426](https://github.com/authelia/authelia/commit/d2594266d56d3126771847b90f52d6bf11c7c0bf)) by @james-d-elliott

### New Contributors
* @Phur3ouZ made their first contribution in https://github.com/authelia/authelia/pull/11736
* @ishanjain28 made their first contribution in https://github.com/authelia/authelia/pull/11757

### Docker Container
* `docker pull authelia/authelia:4.39.19`
* `docker pull ghcr.io/authelia/authelia:4.39.19`

### v4.39.18 - 2026-04-10
Source: https://github.com/authelia/authelia/releases/tag/v4.39.18

### Bug Fixes

* **duo:** remove incorrect response code check for successful api calls ([#11723](https://github.com/authelia/authelia/issues/11723)) ([310844b](https://github.com/authelia/authelia/commit/310844b38605f7cbcbfe2b0ce2ae0e078229921b)) by @Crowley723

### Docker Container
* `docker pull authelia/authelia:4.39.18`
* `docker pull ghcr.io/authelia/authelia:4.39.18`

### v4.39.17 - 2026-04-09
Source: https://github.com/authelia/authelia/releases/tag/v4.39.17

### Bug Fixes

* **authentication:** cache miss in edge case ([#11541](https://github.com/authelia/authelia/issues/11541)) ([2df41dd](https://github.com/authelia/authelia/commit/2df41dd6949294151858810ffd8fbc3a1b6931e6)) by @james-d-elliott
* **authentication:** fix ldapv3 version check ([#11454](https://github.com/authelia/authelia/issues/11454)) ([f24ef6b](https://github.com/authelia/authelia/commit/f24ef6b235f5900d6c6f00946a357ad639c46f0c)) by @atoerien
* **authorization:** amr consistency ([#11637](https://github.com/authelia/authelia/issues/11637)) ([4c92b2a](https://github.com/authelia/authelia/commit/4c92b2a537d9eb7a87c88a536208a42a66a45858)) by @james-d-elliott
* **handlers:** recovered deref panic for otc ([#11500](https://github.com/authelia/authelia/issues/11500)) ([1cc0d3d](https://github.com/authelia/authelia/commit/1cc0d3d61160372f90251a059f910e63696d3192)) by @james-d-elliott
* **middlewares:** stricter domain matching ([#11685](https://github.com/authelia/authelia/issues/11685)) ([675d8b7](https://github.com/authelia/authelia/commit/675d8b7d00dfa1740c7a8779bc7256091c37fbcc)) by @james-d-elliott
* **ntp:** use full precision latency calculation ([#11644](https://github.com/authelia/authelia/issues/11644)) ([ed4c486](https://github.com/authelia/authelia/commit/ed4c486356ae2833b9d4c1e416c540485c6576a1)) by @james-d-elliott
* **oidc:** configurable rate limits ([#11696](https://github.com/authelia/authelia/issues/11696)) ([f66d3bb](https://github.com/authelia/authelia/commit/f66d3bb3063484cfce583ec009abffb93376ad2b)) by @james-d-elliott

### New Contributors
* @atoerien made their first contribution in https://github.com/authelia/authelia/pull/11454
* @gardient made their first contribution in https://github.com/authelia/authelia/pull/11511
* @yarikoptic made their first contribution in https://github.com/authelia/authelia/pull/11612
* @CarrotManMatt made their first contribution in https://github.com/authelia/authelia/pull/11700

### Docker Container
* `docker pull authelia/authelia:4.39.17`
* `docker pull ghcr.io/authelia/authelia:4.39.17`

### v4.39.16 - 2026-03-14
Source: https://github.com/authelia/authelia/releases/tag/v4.39.16

### Security Fixes

This release fixes security issues. For more information please see GHSA-gmfg-3v4q-9qr4.

### Bug Fixes

* **authentication:** discovery check too strict ([#11350](https://github.com/authelia/authelia/issues/11350)) ([5c1633b](https://github.com/authelia/authelia/commit/5c1633b767f28675cbcc3c7d723e9865fd506b80)), closes [#10840](https://github.com/authelia/authelia/issues/10840) by @james-d-elliott
* **authentication:** excessive filter escape ([#11285](https://github.com/authelia/authelia/issues/11285)) ([10f7603](https://github.com/authelia/authelia/commit/10f7603eb89ac0ca1bff1c8917a96e9c40900c01)), closes [#11284](https://github.com/authelia/authelia/issues/11284) by @james-d-elliott
* **configuration:** max retries default ([#11173](https://github.com/authelia/authelia/issues/11173)) ([f29bb95](https://github.com/authelia/authelia/commit/f29bb95e1040a9d19e8cd558e992456b24912737)) by @james-d-elliott
* disable npm scripts for docker dev build ([#11044](https://github.com/authelia/authelia/issues/11044)) ([4da3c53](https://github.com/authelia/authelia/commit/4da3c53b40b575105ff904ce193bf3f906f6e78c)) by @Crowley723
* ignore node modules for vite watchers ([#11412](https://github.com/authelia/authelia/issues/11412)) ([c8070f2](https://github.com/authelia/authelia/commit/c8070f283b6c593e8d6cca04f5810fd7dc515d08)) by @Crowley723
* improve root directory finding ([#11029](https://github.com/authelia/authelia/issues/11029)) ([d4529e3](https://github.com/authelia/authelia/commit/d4529e3899f007a25af0f4a739cc422c7e99f9db)) by @Crowley723
* **middlewares:** strip path incorrect match criteria ([#11402](https://github.com/authelia/authelia/issues/11402)) ([75a3b99](https://github.com/authelia/authelia/commit/75a3b99033f6530f0190fe1f42e9517fa40edda1)) by @james-d-elliott
* **oidc:** jwt profile claims policy hydration ([#10663](https://github.com/authelia/authelia/issues/10663)) ([24ee120](https://github.com/authelia/authelia/commit/24ee1205fc9ce9afbbed3c5b2bd4bb0b9c2e27cf)) by @james-d-elliott
* **server:** sanitise language cookie ([#11341](https://github.com/authelia/authelia/issues/11341)) ([ed66b2b](https://github.com/authelia/authelia/commit/ed66b2b2ce14a296e1aa654562caa53acfe4b860)) by @nightah
* **web:** ui stuck state enrolling 2fa ([#11367](https://github.com/authelia/authelia/issues/11367)) ([52f01f2](https://github.com/authelia/authelia/commit/52f01f2fa75d9ddacd40873168d76c4e74ea21a2)), closes [#10859](https://github.com/authelia/authelia/issues/10859) by @Br1an67

### New Contributors
* @kapec94 made their first contribution in https://github.com/authelia/authelia/pull/10841
* @n0rad made their first contribution in https://github.com/authelia/authelia/pull/10854
* @fortellerq made their first contribution in https://github.com/authelia/authelia/pull/11001
* @caiocdcs made their first contribution in https://github.com/authelia/authelia/pull/11045
* @spomata made their first contribution in https://github.com/authelia/authelia/pull/10999
* @xaabi6 made their first contribution in https://github.com/authelia/authelia/pull/11081
* @TheSander562 made their first contribution in https://github.com/authelia/authelia/pull/10899
* @moedtm made their first contribution in https://github.com/authelia/authelia/pull/10896
* @AlexViridi made their first contribution in https://github.com/authelia/authelia/pull/11130
* @tonyaellie made their first contribution in https://github.com/authelia/authelia/pull/11187
* @kiaraly made their first contribution in https://github.com/authelia/authelia/pull/11176
* @louisonsarlinmagnus made their first contribution in https://github.com/authelia/authelia/pull/11210
* @x0k made their first contribution in https://github.com/authelia/authelia/pull/11227
* @tomaszduda23 made their first contribution in https://github.com/authelia/authelia/pull/11225
* @wischi-chr made their first contribution in https://github.com/authelia/authelia/pull/9867
* @FlorianObermayer made their first contribution in https://github.com/authelia/authelia/pull/11248
* @andreasbrett made their first contribution in https://github.com/authelia/authelia/pull/11257
* @Br1an67 made their first contribution in https://github.com/authelia/authelia/pull/11367
* @tkf144 made their first contribution in https://github.com/authelia/authelia/pull/11399

### Docker Container
* `docker pull authelia/authelia:4.39.16`
* `docker pull ghcr.io/authelia/authelia:4.39.16`

### v4.39.15 - 2025-11-29
Source: https://github.com/authelia/authelia/releases/tag/v4.39.15

## [4.39.15](https://github.com/authelia/authelia/compare/v4.39.14...v4.39.15) (2025-11-29)


### Bug Fixes

* **authentication:** error determining ldap server health ([#10753](https://github.com/authelia/authelia/issues/10753)) ([b6e14c7](https://github.com/authelia/authelia/commit/b6e14c75b2528b19f45a4659d4b6b91c3f7657c7)) by @james-d-elliott
* **configuration:** defaults not applied to server authz ([#10793](https://github.com/authelia/authelia/issues/10793)) ([73bee22](https://github.com/authelia/authelia/commit/73bee22caf2513fc9d3628506e22fb52ed66a7d2)) by @james-d-elliott

### New Contributors
* @rowanarts made their first contribution in https://github.com/authelia/authelia/pull/10652
* @mayswind made their first contribution in https://github.com/authelia/authelia/pull/10723

### Docker Container
* `docker pull authelia/authelia:4.39.15`
* `docker pull ghcr.io/authelia/authelia:4.39.15`

### v4.39.14 - 2025-11-09
Source: https://github.com/authelia/authelia/releases/tag/v4.39.14

## [4.39.14](https://github.com/authelia/authelia/compare/v4.39.13...v4.39.14) (2025-11-09)


### Bug Fixes

* **authentication:** ldap pool deadlock ([#10527](https://github.com/authelia/authelia/issues/10527)) ([279c1be](https://github.com/authelia/authelia/commit/279c1bee78d44b4e8721dc76042da543364c83d1)), closes [#9936](https://github.com/authelia/authelia/issues/9936) [#10392](https://github.com/authelia/authelia/issues/10392) by @james-d-elliott
* **authentication:** referrals not chased ([#10608](https://github.com/authelia/authelia/issues/10608)) ([5ddb457](https://github.com/authelia/authelia/commit/5ddb4578a4ef2f6bfe857d4e659280669303dbdc)), closes [#10569](https://github.com/authelia/authelia/issues/10569) by @james-d-elliott
* **authentication:** remove singleflight debug logging ([#10628](https://github.com/authelia/authelia/issues/10628)) ([4c1c6ee](https://github.com/authelia/authelia/commit/4c1c6ee5d6fd38e082d997ee1833aecb6a785ade)) by @Crowley723
* **expression:** shallow value resolution ([#10582](https://github.com/authelia/authelia/issues/10582)) ([bc0fb6c](https://github.com/authelia/authelia/commit/bc0fb6c7104f91769d3ec5bc0c1f2e68d051d141)), closes [#10558](https://github.com/authelia/authelia/issues/10558) by @james-d-elliott

### New Contributors
* @Allexio made their first contribution in https://github.com/authelia/authelia/pull/10615
* @sohnemann made their first contribution in https://github.com/authelia/authelia/pull/10629
* @rachelf42 made their first contribution in https://github.com/authelia/authelia/pull/10534
* @jagg2 made their first contribution in https://github.com/authelia/authelia/pull/10688

### Docker Container
* `docker pull authelia/authelia:4.39.14`
* `docker pull ghcr.io/authelia/authelia:4.39.14`

### v4.39.13 - 2025-10-12
Source: https://github.com/authelia/authelia/releases/tag/v4.39.13

## [4.39.13](https://github.com/authelia/authelia/compare/v4.39.12...v4.39.13) (2025-10-12)


### Bug Fixes

* **authentication:** basic auth cache multi-flight ([#10522](https://github.com/authelia/authelia/issues/10522)) ([e25b66c](https://github.com/authelia/authelia/commit/e25b66cce6fd9572e82b760029ada71b33e3e245)) by @james-d-elliott
* **regulation:** pool deadline error incorrectly logged ([#10521](https://github.com/authelia/authelia/issues/10521)) ([4b45d48](https://github.com/authelia/authelia/commit/4b45d48d3c0e737241e95776a4271763527eabb2)) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.13`
* `docker pull ghcr.io/authelia/authelia:4.39.13`

### v4.39.12 - 2025-10-08
Source: https://github.com/authelia/authelia/releases/tag/v4.39.12

## [4.39.12](https://github.com/authelia/authelia/compare/v4.39.11...v4.39.12) (2025-10-08)


### Bug Fixes

* **storage:** oauth2 device code constraints ([#10484](https://github.com/authelia/authelia/issues/10484)) ([26f3b89](https://github.com/authelia/authelia/commit/26f3b89bd305365b193541d518b1ce47480d5de3)), closes [#10404](https://github.com/authelia/authelia/issues/10404) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.12`
* `docker pull ghcr.io/authelia/authelia:4.39.12`

### v4.39.11 - 2025-10-01
Source: https://github.com/authelia/authelia/releases/tag/v4.39.11

## [4.39.11](https://github.com/authelia/authelia/compare/v4.39.10...v4.39.11) (2025-10-01)


### Bug Fixes

* **handlers:** webauthn experimental 2fa default redirection ([#10426](https://github.com/authelia/authelia/issues/10426)) ([8c76ea3](https://github.com/authelia/authelia/commit/8c76ea3a7b7f4db864dfd51fbb1f93a3c56285f6)) by @nightah
* **oidc:** remember consent ignored ([#10384](https://github.com/authelia/authelia/issues/10384)) ([5cd17eb](https://github.com/authelia/authelia/commit/5cd17eb1cbf9a5249c11c41805036313a4dfdf19)) by @james-d-elliott
* **web:** consent remember ux ([#10347](https://github.com/authelia/authelia/issues/10347)) ([e9a4047](https://github.com/authelia/authelia/commit/e9a404771c50d49e069d25fd88c03971500ffda8)) by @james-d-elliott

### New Contributors
* @gene1wood made their first contribution in https://github.com/authelia/authelia/pull/10340

### Docker Container
* `docker pull authelia/authelia:4.39.11`
* `docker pull ghcr.io/authelia/authelia:4.39.11`

### v4.39.10 - 2025-09-15
Source: https://github.com/authelia/authelia/releases/tag/v4.39.10

## [4.39.10](https://github.com/authelia/authelia/compare/v4.39.9...v4.39.10) (2025-09-15)


### Bug Fixes

* **web:** dynamically set html lang tag ([#10297](https://github.com/authelia/authelia/issues/10297)) ([a1f594d](https://github.com/authelia/authelia/commit/a1f594da097de49e5aca620513b2b681ce477708)), closes [#8729](https://github.com/authelia/authelia/issues/8729) by @nightah

### New Contributors
* @lenzfilipski made their first contribution in https://github.com/authelia/authelia/pull/10312

### Docker Container
* `docker pull authelia/authelia:4.39.10`
* `docker pull ghcr.io/authelia/authelia:4.39.10`

### v4.39.9 - 2025-09-09
Source: https://github.com/authelia/authelia/releases/tag/v4.39.9

## [4.39.9](https://github.com/authelia/authelia/compare/v4.39.8...v4.39.9) (2025-09-09)


### Bug Fixes

* authelia apt repository ([#10255](https://github.com/authelia/authelia/issues/10255)) ([e3573cd](https://github.com/authelia/authelia/commit/e3573cd56f586573398a6f63fa6bea49f02efecf)) by @nightah
* goreleaser .deb postinstall script failure ([#10227](https://github.com/authelia/authelia/issues/10227)) ([b01d8bb](https://github.com/authelia/authelia/commit/b01d8bb07479939292167261aa91f0ce36ca0a04)) by @nightah

### Docker Container
* `docker pull authelia/authelia:4.39.9`
* `docker pull ghcr.io/authelia/authelia:4.39.9`

### v4.39.8 - 2025-09-02
Source: https://github.com/authelia/authelia/releases/tag/v4.39.8

## [4.39.8](https://github.com/authelia/authelia/compare/v4.39.7...v4.39.8) (2025-09-02)


### Bug Fixes

* set config file type ([#10201](https://github.com/authelia/authelia/issues/10201)) ([d9af3c6](https://github.com/authelia/authelia/commit/d9af3c6a8c810b80eb22bdfad1e7a2690d536b06)), closes [#10198](https://github.com/authelia/authelia/issues/10198) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.8`
* `docker pull ghcr.io/authelia/authelia:4.39.8`

### v4.39.7 - 2025-08-31
Source: https://github.com/authelia/authelia/releases/tag/v4.39.7

## [4.39.7](https://github.com/authelia/authelia/compare/v4.39.6...v4.39.7) (2025-08-31)


### Bug Fixes

* **oidc:** consent form not restored ([#10152](https://github.com/authelia/authelia/issues/10152)) ([73811c7](https://github.com/authelia/authelia/commit/73811c73fbfda3369b9833f729b40da77c98a8ad)) by @nick-oconnor
* **web:** remove invalid fragment and use array ([#10093](https://github.com/authelia/authelia/issues/10093)) ([cbfdeaa](https://github.com/authelia/authelia/commit/cbfdeaad20799973b3bf3c73e15443513f801b02)) by @Crowley723

### New Contributors
* @grasshide made their first contribution in https://github.com/authelia/authelia/pull/10007
* @mjm made their first contribution in https://github.com/authelia/authelia/pull/10063
* @yash-garg made their first contribution in https://github.com/authelia/authelia/pull/10067
* @ckoepp made their first contribution in https://github.com/authelia/authelia/pull/10111
* @billcarsoon made their first contribution in https://github.com/authelia/authelia/pull/10114
* @Wobak made their first contribution in https://github.com/authelia/authelia/pull/10103
* @f0sh made their first contribution in https://github.com/authelia/authelia/pull/10131
* @nick-oconnor made their first contribution in https://github.com/authelia/authelia/pull/10152
* @thesyntaxslinger made their first contribution in https://github.com/authelia/authelia/pull/9874
* @PtrTeixeira made their first contribution in https://github.com/authelia/authelia/pull/10179

### Docker Container
* `docker pull authelia/authelia:4.39.7`
* `docker pull ghcr.io/authelia/authelia:4.39.7`

### v4.39.6 - 2025-08-09
Source: https://github.com/authelia/authelia/releases/tag/v4.39.6

## [4.39.6](https://github.com/authelia/authelia/compare/v4.39.5...v4.39.6) (2025-08-09)

### Notable Changes

OpenID Connect 1.0 client registrations incorrectly allowed `none` as a `authorization_signed_response_alg` value, this is no longer the case and if you specified this value you'll have to either remove it or update it to the new correct default of `RS256`.

### Bug Fixes

* **commands:** missing header list header ([#9956](https://github.com/authelia/authelia/issues/9956)) ([6a31393](https://github.com/authelia/authelia/commit/6a313938f7b68c16dd7c8b9e6505f41070fa8668)) by @peter-
* **configuration:** healthchecks for unix are unhealthy ([#9988](https://github.com/authelia/authelia/issues/9988)) ([76e0702](https://github.com/authelia/authelia/commit/76e070253617f4d02b999b0a27b25b7e0809cb20)) by @Crowley723
* **oidc:** alg none allowed for jarm ([#10045](https://github.com/authelia/authelia/issues/10045)) ([86e8c4b](https://github.com/authelia/authelia/commit/86e8c4b0e751e36734dfa8f50ff8565534710f9a)) by @james-d-elliott
* **regulation:** ip not marked ([#9949](https://github.com/authelia/authelia/issues/9949)) ([b731a0c](https://github.com/authelia/authelia/commit/b731a0ca179383721f78e25bff0a3aaf62e89525)) by @james-d-elliott

### New Contributors
* @peter- made their first contribution in https://github.com/authelia/authelia/pull/9956

### Docker Container
* `docker pull authelia/authelia:4.39.6`
* `docker pull ghcr.io/authelia/authelia:4.39.6`

### v4.39.5 - 2025-07-13
Source: https://github.com/authelia/authelia/releases/tag/v4.39.5

## [4.39.5](https://github.com/authelia/authelia/compare/v4.39.4...v4.39.5) (2025-07-13)


### Bug Fixes

* **configuration:** allow claim name override ([#9714](https://github.com/authelia/authelia/issues/9714)) ([1ce7c5e](https://github.com/authelia/authelia/commit/1ce7c5e2197ed9efe9ccd0d14ba198de2e7dd138)), closes [#9687](https://github.com/authelia/authelia/issues/9687) by @james-d-elliott
* **configuration:** default pbkdf2 iterations ([#9694](https://github.com/authelia/authelia/issues/9694)) ([8173ba4](https://github.com/authelia/authelia/commit/8173ba4f69ac90c013f7dc6dc0d5cb0d446a01a0)) by @james-d-elliott
* **embed:** unable to run services ([#9619](https://github.com/authelia/authelia/issues/9619)) ([e77c6bc](https://github.com/authelia/authelia/commit/e77c6bc7c7421989347e467c11ba6e977c27ef8f)) by @james-d-elliott
* **notifier:** disable require tls ineffectual ([#9803](https://github.com/authelia/authelia/issues/9803)) ([6bddcc6](https://github.com/authelia/authelia/commit/6bddcc6d5ba1e9653e59f81e5f9ae66077507922)) by @bishtawi
* **oidc:** authorize request relies on session update ([#9678](https://github.com/authelia/authelia/issues/9678)) ([fcd2bba](https://github.com/authelia/authelia/commit/fcd2bba97e7154bb17a0e60daec9d2e99f0f32b9)), closes [#9677](https://github.com/authelia/authelia/issues/9677) by @james-d-elliott
* **storage:** change key operator ([#9618](https://github.com/authelia/authelia/issues/9618)) ([b582afb](https://github.com/authelia/authelia/commit/b582afb87d811999d4170505388ee2a4b0a3b7e6)) by @james-d-elliott
* **webauthn:** allow relaxed cache policy ([#9696](https://github.com/authelia/authelia/issues/9696)) ([5e56d20](https://github.com/authelia/authelia/commit/5e56d2054610659bf644fcad76fb6046ad3bdb78)) by @james-d-elliott
* **web:** csp inline style error ([#9642](https://github.com/authelia/authelia/issues/9642)) ([46c49f1](https://github.com/authelia/authelia/commit/46c49f11d36f0719b987e2902155030179d8a58e)) by @james-d-elliott

### New Contributors
* @yieldhog made their first contribution in https://github.com/authelia/authelia/pull/9605
* @cschug made their first contribution in https://github.com/authelia/authelia/pull/9586
* @Callumpy made their first contribution in https://github.com/authelia/authelia/pull/9653
* @fredrikekre made their first contribution in https://github.com/authelia/authelia/pull/9711
* @arcoast made their first contribution in https://github.com/authelia/authelia/pull/9754
* @bishtawi made their first contribution in https://github.com/authelia/authelia/pull/9803
* @jimangel made their first contribution in https://github.com/authelia/authelia/pull/9808
* @maxhomann made their first contribution in https://github.com/authelia/authelia/pull/9813
* @vigneshmanick made their first contribution in https://github.com/authelia/authelia/pull/9837

### Docker Container
* `docker pull authelia/authelia:4.39.5`
* `docker pull ghcr.io/authelia/authelia:4.39.5`

### v4.39.4 - 2025-05-25
Source: https://github.com/authelia/authelia/releases/tag/v4.39.4

## [4.39.4](https://github.com/authelia/authelia/compare/v4.39.3...v4.39.4) (2025-05-25)


### Bug Fixes

* **configuration:** oidc enc generated kid invalid chars ([#9493](https://github.com/authelia/authelia/issues/9493)) ([15f2a1a](https://github.com/authelia/authelia/commit/15f2a1a19ad899106fbd5f0fd77ecea23401949d)) by @james-d-elliott
* **oidc:** explicit consent flow failure ([#9562](https://github.com/authelia/authelia/issues/9562)) ([a3f62b3](https://github.com/authelia/authelia/commit/a3f62b3c688c5e173e2996c06f97e9cdd22126b5)) by @james-d-elliott
* **web:** add missing translations ([#9496](https://github.com/authelia/authelia/issues/9496)) ([9d8fd85](https://github.com/authelia/authelia/commit/9d8fd85813eaa8731b4efece1c11759116a0e6d9)) by @michelheusschen
* **web:** adjust contrast for iv buttons and text input ([#9570](https://github.com/authelia/authelia/issues/9570)) ([f040e41](https://github.com/authelia/authelia/commit/f040e411be5e8c5dc23275d3a16fc952387ea4f3)) by @Crowley723

### New Contributors
* @michelheusschen made their first contribution in https://github.com/authelia/authelia/pull/9496
* @Mohagames205 made their first contribution in https://github.com/authelia/authelia/pull/9552

### Docker Container
* `docker pull authelia/authelia:4.39.4`
* `docker pull ghcr.io/authelia/authelia:4.39.4`

### v4.39.3 - 2025-05-11
Source: https://github.com/authelia/authelia/releases/tag/v4.39.3

## [4.39.3](https://github.com/authelia/authelia/compare/v4.39.2...v4.39.3) (2025-05-11)

_**Important Note:** The [v4.39.2](https://github.com/authelia/authelia/releases/tag/v4.39.2) release inadvertently removed the legacy OpenID Connect 1.0 endpoints which have not been documented at least in the last 3 years either at the discovery document or on the website. While these changes were technically unintentional right at this moment they were going to be hard removed at some point before we graduated OpenID Connect 1.0 out of a experimental/beta state and users had previously been notified of this change, as such we're going to leave them as is. Users should refer to [our documentation](https://www.authelia.com/integration/openid-connect/introduction/#discoverable-endpoints) as well as their instances [discovery endpoints](https://www.authelia.com/integration/openid-connect/introduction/#well-known-discovery-endpoints) to obtain the correct URLs. The URLs that potentially may need updating are as follows: the URL `/api/oidc/jwks` previously handled requests for the JSON Web Key Set Endpoint, the URL `/api/oidc/authorize` previously also handled requests for the Authorization Endpoint, the URL `/api/oidc/introspect` previously also handled requests for the Introspection Endpoint, and the URL `/api/oidc/revoke` previously also handled requests for the Revocation Endpoint._

### Bug Fixes

* **oidc:** rfc9068 jwt strategy not configured ([#9479](https://github.com/authelia/authelia/issues/9479)) ([785eab9](https://github.com/authelia/authelia/commit/785eab9c3a977a1c1d43d5e0f9198041b79b0991)), closes [#9478](https://github.com/authelia/authelia/issues/9478) by @james-d-elliott
* **web:** fetch webauthn when disabled ([#9482](https://github.com/authelia/authelia/issues/9482)) ([bc318fa](https://github.com/authelia/authelia/commit/bc318faffc5e4605e4e9e786c9d0ec4e9e92cac0)) by @james-d-elliott
* **web:** no redirection to completion view ([#9480](https://github.com/authelia/authelia/issues/9480)) ([0a4c2f2](https://github.com/authelia/authelia/commit/0a4c2f22b76ad9dae62ca39120df08470a1d70f6)) by @james-d-elliott

### Docker Container
* `docker pull authelia/authelia:4.39.3`
* `docker pull ghcr.io/authelia/authelia:4.39.3`

### v4.39.2 - 2025-05-10
Source: https://github.com/authelia/authelia/releases/tag/v4.39.2

## [4.39.2](https://github.com/authelia/authelia/compare/v4.39.1...v4.39.2) (2025-05-10)

_**Important Note:** The [v4.39.2](https://github.com/authelia/authelia/releases/tag/v4.39.2) release inadvertently removed the legacy OpenID Connect 1.0 endpoints which have not been documented in the last 3 years either at the discovery document or on the website. While these changes were technically unintentional right at this moment they were going to be hard removed at some point before we graduated OpenID Connect 1.0 out of a experimental/beta state, as such we're going to leave them as is. Users should refer to [our documentation](https://www.authelia.com/integration/openid-connect/introduction/#discoverable-endpoints) as well as their instances [discovery endpoints](https://www.authelia.com/integration/openid-connect/introduction/#well-known-discovery-endpoints) to obtain the correct URLs._

### Bug Fixes

* **commands:** incorrect flag mapping ([#9292](https://github.com/authelia/authelia/issues/9292)) ([6b358ef](https://github.com/authelia/authelia/commit/6b358ef5b201672fedc433d26cc004cd50ee4535)) by @james-d-elliott
* **configuration:** missing oidc alg validations ([#9267](https://github.com/authelia/authelia/issues/9267)) ([694cf9e](https://github.com/authelia/authelia/commit/694cf9ee98112dd06af0a71de11378e8ce8a44aa)) by @james-d-elliott
* **configuration:** yescrypt not configurable ([#9241](https://github.com/authelia/authelia/issues/9241)) ([0f6c1dc](https://github.com/authelia/authelia/commit/0f6c1dcdc8d9892e3506d2d53e4edfba5a8b4b1c)) by @james-d-elliott
* **oidc:** consent semantics not enforced ([#9331](https://github.com/authelia/authelia/issues/9331)) ([04c27fe](https://github.com/authelia/authelia/commit/04c27fef7bd1715a621bda3d9910317c997b051a)) by @james-d-elliott
* **oidc:** consent subject binding too early ([#9302](https://github.com/authelia/authelia/issues/9302)) ([3ebed86](https://github.com/authelia/authelia/commit/3ebed86c189abd30d9166ae9688bad82674ffd01)) by @james-d-elliott
* **oidc:** device authorization flow ([#9429](https://github.com/authelia/authelia/issues/9429)) ([f6001ff](https://github.com/authelia/authelia/commit/f6001ffe39cbd11e00ec9ae2cf9f3577fcdb16a9)) by @james-d-elliott
* **oidc:** ensure stateful userinfo token use ([#9385](https://github.com/authelia/authelia/issues/9385)) ([9b2de99](https://github.com/authelia/authelia/commit/9b2de99878990e191068317b3da9c5a7a278218e)), closes [#9382](https://github.com/authelia/authelia/issues/9382) by @james-d-elliott
* **oidc:** include missing id token claims in implicit flow ([#9238](https://github.com/authelia/authelia/issues/9238)) ([1313776](https://github.com/authelia/authelia/commit/13137760d9df066165710ecb3ee2a9511a956ec9)) by @james-d-elliott
* **oidc:** missing device code handlers ([#9265](https://github.com/authelia/authelia/issues/9265)) ([b0cf8c5](https://github.com/authelia/authelia/commit/b0cf8c52443583870cd95e2b4dd8128a17504afe)) by @james-d-elliott
* **oidc:** missing grant handlers ([#9272](https://github.com/authelia/authelia/issues/9272)) ([25f79d0](https://github.com/authelia/authelia/commit/25f79d0c9543d2343bbfbd555e7dc663ab2c561c)) by @james-d-elliott
* **webauthn:** metadata errors too vague ([#9012](https://github.com/authelia/authelia/issues/9012)) ([1eaf858](https://github.com/authelia/authelia/commit/1eaf858a0a086676091558f3117ff9bbe809baef)) by @james-d-elliott
* **webauthn:** passkey compliance workaround ([#9278](https://github.com/authelia/authelia/issues/9278)) ([0a3e633](https://github.com/authelia/authelia/commit/0a3e6335dc206686a8d8a3be7f9ca086640d3b0f)), closes [#9094](https://github.com/authelia/authelia/issues/9094) by @james-d-elliott
* **web:** differing password ux ([#9243](https://github.com/authelia/authelia/issues/9243)) ([aef2966](https://github.com/authelia/authelia/commit/aef29664637f36414619ec0eb5af8c46d08608e9)) by @james-d-elliott
* **web:** display name is mislabeled as username ([#9108](https://github.com/authelia/authelia/issues/9108)) ([b05026c](https://github.com/authelia/authelia/commit/b05026cd4912118e7b68920b028049b8b63392a1)) by @Crowley723
* **web:** unified peek button for password fields ([#9311](https://github.com/authelia/authelia/issues/9311)) ([ec34a3f](https://github.com/authelia/authelia/commit/ec34a3f4c093863c79b65313f4c7f7474d0e9eed)) by @Crowley723


### Performance Improvements

* **configuration:** decode hooks improvements ([#9338](https://github.com/authelia/authelia/issues/9338)) ([8dbdfdc](https://github.com/authelia/authelia/commit/8dbdfdcd6322a0c3a6d52c91dd9f3cfc4af124b8)) by @james-d-elliott

### New Contributors
* @GuiPoM made their first contribution in https://github.com/authelia/authelia/pull/9039
* @Entepotenz made their first contribution in https://github.com/authelia/authelia/pull/9064
* @Minei3oat made their first contribution in https://github.com/authelia/authelia/pull/9144
* @austonpramodh made their first contribution in https://github.com/authelia/authelia/pull/9134
* @oilervoss made their first contribution in https://github.com/authelia/authelia/pull/9138
* @avesst made their first contribution in https://github.com/authelia/authelia/pull/9077
* @SteinTokvam made their first contribution in https://github.com/authelia/authelia/pull/9325
* @tomekrzymyszkiewicz made their first contribution in https://github.com/authelia/authelia/pull/9360
* @ThomasSteinbach made their first contribution in https://github.com/authelia/authelia/pull/9397

### Docker Container
* `docker pull authelia/authelia:4.39.2`
* `docker pull ghcr.io/authelia/authelia:4.39.2`

### v4.39.1 - 2025-03-18
Source: https://github.com/authelia/authelia/releases/tag/v4.39.1

## [4.39.1](https://github.com/authelia/authelia/compare/v4.39.0...v4.39.1) (2025-03-18)


### Bug Fixes

* **configuration:** cache lifespan scheme case ([#8983](https://github.com/authelia/authelia/issues/8983)) ([16a447b](https://github.com/authelia/authelia/commit/16a447bdcd09a04a06f0c845fd465fa5d60add6c)), closes [#8981](https://github.com/authelia/authelia/issues/8981) by @james-d-elliott
* notifier startup check ignored ([#8977](https://github.com/authelia/authelia/issues/8977)) ([212b1b5](https://github.com/authelia/authelia/commit/212b1b59a9921fab56e2affe151d61aad8a231ee)), closes [#8975](https://github.com/authelia/authelia/issues/8975) by @james-d-elliott
* **oidc:** claims nil value not checked ([#8982](https://github.com/authelia/authelia/issues/8982)) ([6cc1909](https://github.com/authelia/authelia/commit/6cc1909e58f3789de8554e2d0e78347ea09eb8df)), closes [#8979](https://github.com/authelia/authelia/issues/8979) by @james-d-elliott
* **oidc:** multiple subject matching regression ([#8998](https://github.com/authelia/authelia/issues/8998)) ([377ddd1](https://github.com/authelia/authelia/commit/377ddd1a9296f9d22a9041e16878a9d2d938c943)) by @lhns
* session retrieval failure with in-built memory provider ([#9004](https://github.com/authelia/authelia/issues/9004)) ([7a750da](https://github.com/authelia/authelia/commit/7a750daa47c8f01ac3e79ee4babbc296f03abadd)) by @nightah
* **storage:** cached_data table value size ([#8984](https://github.com/authelia/authelia/issues/8984)) ([3f5e747](https://github.com/authelia/authelia/commit/3f5e747b41ef391a1f58b0958ee6645652fc7531)) by @james-d-elliott
* **suites:** sambaldap certs with negative serial numbers ([#9007](https://github.com/authelia/authelia/issues/9007)) ([0558ad2](https://github.com/authelia/authelia/commit/0558ad28fa41c45e79979394a66b4b0551309847)) by @nightah
* **web:** appbar layout ([#8987](https://github.com/authelia/authelia/issues/8987)) ([c661154](https://github.com/authelia/authelia/commit/c661154d46144b9febf923964efe6bca45f2799a)) by @james-d-elliott
* **web:** broken horizontal margin ([#8988](https://github.com/authelia/authelia/issues/8988)) ([3f2aa0d](https://github.com/authelia/authelia/commit/3f2aa0d57259c20da03546d473a65bfa1ccf4ff7)) by @james-d-elliott
* **web:** duo sign in failure ([#8986](https://github.com/authelia/authelia/issues/8986)) ([d514f8a](https://github.com/authelia/authelia/commit/d514f8ac9a0089fd0eb7f87156461b341c5df9ee)) by @james-d-elliott

### New Contributors
* @GeistFighter made their first contribution in https://github.com/authelia/authelia/pull/8978
* @lhns made their first contribution in https://github.com/authelia/authelia/pull/8998

### Docker Container
* `docker pull authelia/authelia:4.39.1`
* `docker pull ghcr.io/authelia/authelia:4.39.1`

### v4.39.0 - 2025-03-16
Source: https://github.com/authelia/authelia/releases/tag/v4.39.0

# [4.39.0](https://github.com/authelia/authelia/compare/v4.38.19...v4.39.0) (2025-03-16)

## Summary

Please see the [Authelia Blog: 4.39 Release Notes](https://www.authelia.com/blog/4.39-release-notes/) for human readable summaries of the changes. It's important to note some critical changes have occurred in this release that warrant some user attention. 

Specific critical changes which are detailed in the [Authelia Blog: 4.39 Release Notes](https://www.authelia.com/blog/4.39-release-notes/) to watch out for:

1. Changes that will require manual intervention in some scenarios:
    * The default claims for ID Tokens minted by the Authelia OpenID Connect 1.0 Identity Provider have changed.
2. Changes that shouldn't require manual intervention but are significant enough to cause issues in some edge cases:
    * The official Authelia container has been heavily changed.
    * The official Systemd Units which are packaged in AUR packages, DEB packages, and the GitHub artifacts archives have been heavily changed.

## Detailed Changes

### Bug Fixes

* **i18n:** lack of privacy policy message consistency ([#8845](https://github.com/authelia/authelia/issues/8845)) ([a091374](https://github.com/authelia/authelia/commit/a0913741aff359252e5c61600b30d4ffa7d6ea3f)) by @Crowley723
* **web:** radio group spacing on mobile and uncentered icons ([#8843](https://github.com/authelia/authelia/issues/8843)) ([ff88332](https://github.com/authelia/authelia/commit/ff883328c129f89c104456ec588e630dbc36b1fc)) by @hendrik1120
* **web:** workflow id missing from passkey first factor ([#8951](https://github.com/authelia/authelia/issues/8951)) ([f948399](https://github.com/authelia/authelia/commit/f9483997190a55974eccbc2b8f6e87c41302b392)), closes [#8950](https://github.com/authelia/authelia/issues/8950) by @tcx4c70


### Features

* **authentication:** additional and custom attributes ([#8078](https://github.com/authelia/authelia/issues/8078)) ([34932a8](https://github.com/authelia/authelia/commit/34932a845ec6a090147c37f8d5ddac9f334888d2)) by @james-d-elliott
* **authentication:** ldap connection pooling ([#7217](https://github.com/authelia/authelia/issues/7217)) ([0af038e](https://github.com/authelia/authelia/commit/0af038e0ced689db90da480876a0bb26d78c6fb9)) by @james-d-elliott
* **authentication:** permit empty base dn ([#8112](https://github.com/authelia/authelia/issues/8112)) ([4b50771](https://github.com/authelia/authelia/commit/4b50771701d95fcca956649b05c4d73fd37fb793)) by @james-d-elliott
* build from authelia/base base image ([#8884](https://github.com/authelia/authelia/issues/8884)) ([7d1adff](https://github.com/authelia/authelia/commit/7d1adffab57d038dad929431549e874abfdcb7b0)) by @nightah
* **configuration:** listen on file descriptor ([#5973](https://github.com/authelia/authelia/issues/5973)) ([df67550](https://github.com/authelia/authelia/commit/df675506299150e897fa8f8b061d450901ee80cd)) by @oliverpool
* **configuration:** reusable definitions ([#8077](https://github.com/authelia/authelia/issues/8077)) ([a9d1986](https://github.com/authelia/authelia/commit/a9d1986fa9dec8701ee73b05aa99781f4bbe5f18)) by @james-d-elliott
* **configuration:** support abstract unix socket ([#7662](https://github.com/authelia/authelia/issues/7662)) ([3fc0378](https://github.com/authelia/authelia/commit/3fc0378ac36ec34cf275f51a6c98b5f19553d0cf)) by @DCsunset
* **docker:** implement shellcheck recommendations ([#7474](https://github.com/authelia/authelia/issues/7474)) ([c7a8e58](https://github.com/authelia/authelia/commit/c7a8e5814278ad56e74e745a9904817429b0d373)) by @jonasgeiler
* **embed:** make authelia embedable ([#8841](https://github.com/authelia/authelia/issues/8841)) ([9241731](https://github.com/authelia/authelia/commit/9241731a4dd5592b4a02b5352c903b4d06b6f4ab)), closes [#5803](https://github.com/authelia/authelia/issues/5803) by @james-d-elliott
* **handlers:** basic authz caching ([#8320](https://github.com/authelia/authelia/issues/8320)) ([05fa254](https://github.com/authelia/authelia/commit/05fa254f27e6a1eee89abe8c5512d27de77cd7e7)), closes [#5006](https://github.com/authelia/authelia/issues/5006) by @james-d-elliott
* **logging:** reopen on sighup ([#7140](https://github.com/authelia/authelia/issues/7140)) ([16e44cb](https://github.com/authelia/authelia/commit/16e44cb13e01f97d878110b99ca032470190609e)), closes [#4964](https://github.com/authelia/authelia/issues/4964) by @james-d-elliott
* **metrics:** record passkey logins separately ([#8866](https://github.com/authelia/authelia/issues/8866)) ([6759988](https://github.com/authelia/authelia/commit/6759988ce044b5be7d74239405603bda993441f4)) by @james-d-elliott
* **middlewares:** tokenized bucket rate limit ([#8321](https://github.com/authelia/authelia/issues/8321)) ([ef5051b](https://github.com/authelia/authelia/commit/ef5051b0c3b55349e5be4026131ef22844a729a9)), closes [#7353](https://github.com/authelia/authelia/issues/7353) [#1947](https://github.com/authelia/authelia/issues/1947) by @james-d-elliott
* **oidc:** authorization policy network criteria ([#8079](https://github.com/authelia/authelia/issues/8079)) ([f67097c](https://github.com/authelia/authelia/commit/f67097c6cb7fe14ccac071b37d6323e17b377506)) by @james-d-elliott
* **oidc:** claims parameter support ([#8081](https://github.com/authelia/authelia/issues/8081)) ([111344e](https://github.com/authelia/authelia/commit/111344eaea4fd0c32ce58a181b94414ae639fe2b)), closes [#2868](https://github.com/authelia/authelia/issues/2868) by @james-d-elliott
* **oidc:** merged id token claims ([#8851](https://github.com/authelia/authelia/issues/8851)) ([eadf0ba](https://github.com/authelia/authelia/commit/eadf0ba3010a7d0648a30f93c146a8f21694d999)), closes [#8619](https://github.com/authelia/authelia/issues/8619) by @james-d-elliott
* **oidc:** prompt parameter support ([#8080](https://github.com/authelia/authelia/issues/8080)) ([9c718b3](https://github.com/authelia/authelia/commit/9c718b39888bbaafdbc623acd0efd2138b6b8068)), closes [#2596](https://github.com/authelia/authelia/issues/2596) by @james-d-elliott
* **oidc:** rfc7516 jwt encryption ([#8083](https://github.com/authelia/authelia/issues/8083)) ([684c8e2](https://github.com/authelia/authelia/commit/684c8e21b88bf71a5a1fb6bb58a2b706225946f6)) by @james-d-elliott
* **oidc:** rfc8628 oauth 2.0 device code grant ([#8082](https://github.com/authelia/authelia/issues/8082)) ([e7d387e](https://github.com/authelia/authelia/commit/e7d387ed9169dcdb4e8171db8ed20ec6ef376e0a)) by @james-d-elliott
* **regulation:** ip bans and unbanning ([#7230](https://github.com/authelia/authelia/issues/7230)) ([5e40d97](https://github.com/authelia/authelia/commit/5e40d974e9a8ef6ff0fce09873d2c03720e7ca45)) by @james-d-elliott
* **storage:** allow peer authentication ([#8161](https://github.com/authelia/authelia/issues/8161)) ([4b8d2ce](https://github.com/authelia/authelia/commit/4b8d2cea86e75af1d573d1f3b85f6dfd067fa92c)) by @james-d-elliott
* **storage:** allow postgres failover ([#7775](https://github.com/authelia/authelia/issues/7775)) ([2934c16](https://github.com/authelia/authelia/commit/2934c16dd0895789a75313ad661920c42e1b5169)) by @james-d-elliott
* use dedicated system user for systemd unit ([#4982](https://github.com/authelia/authelia/issues/4982)) ([e33d729](https://github.com/authelia/authelia/commit/e33d7290adc942c3243eb75b0360c06caa04a575)), closes [#3736](https://github.com/authelia/authelia/issues/3736) by @feinedsquirrel
* **web:** add new oled theme ([#8838](https://github.com/authelia/authelia/issues/8838)) ([e02a2db](https://github.com/authelia/authelia/commit/e02a2db3d3e523d88b352ac253dc664799939ae3)) by @Crowley723
* **webauthn:** passkeys ([#7942](https://github.com/authelia/authelia/issues/7942)) ([197b455](https://github.com/authelia/authelia/commit/197b45521f5e3799d0b9ef1ec0000d4f83abdee9)), closes [#2827](https://github.com/authelia/authelia/issues/2827) [#2761](https://github.com/authelia/authelia/issues/2761) by @james-d-elliott
* **web:** change password ([#7676](https://github.com/authelia/authelia/issues/7676)) ([f4abcb3](https://github.com/authelia/authelia/commit/f4abcb34b757e40467344ffdd7cec9f77f46a227)), closes [#3548](https://github.com/authelia/authelia/issues/3548) by @Crowley723
* **web:** language picker ([#6716](https://github.com/authelia/authelia/issues/6716)) ([2f1afa1](https://github.com/authelia/authelia/commit/2f1afa1f0621211a33e1a18aa94aae1ea4936e38)) by @mind-ar

### New Contributors
* @DCsunset made their first contribution in https://github.com/authelia/authelia/pull/7662
* @gensyn made their first contribution in https://github.com/authelia/authelia/pull/8793
* @rm76 made their first contribution in https://github.com/authelia/authelia/pull/8894
* @oliverpool made their first contribution in https://github.com/authelia/authelia/pull/5973
* @jonasgeiler made their first contribution in https://github.com/authelia/authelia/pull/7474
* @tcx4c70 made their first contribution in https://github.com/authelia/authelia/pull/8951
* @allendema made their first contribution in https://github.com/authelia/authelia/pull/8957
* @feinedsquirrel made their first contribution in https://github.com/authelia/authelia/pull/4982

### Docker Container
* `docker pull authelia/authelia:4.39.0`
* `docker pull ghcr.io/authelia/authelia:4.39.0`

### v4.38.19 - 2025-02-16
Source: https://github.com/authelia/authelia/releases/tag/v4.38.19

## [4.38.19](https://github.com/authelia/authelia/compare/v4.38.18...v4.38.19) (2025-02-16)


### Bug Fixes

* **configuration:** authz endpoint errors with forward slash ([#8654](https://github.com/authelia/authelia/issues/8654)) ([d382bb0](https://github.com/authelia/authelia/commit/d382bb07b5b269086c3ae18bf03f1dfd0863a149)) by @james-d-elliott
* **configuration:** unregisterable domains not accepted ([#8663](https://github.com/authelia/authelia/issues/8663)) ([5811888](https://github.com/authelia/authelia/commit/58118882de6df4718ac2457e99b4f0f95fb95cf6)) by @wangweixuan
* **handlers:** regulation flow ([#8683](https://github.com/authelia/authelia/issues/8683)) ([d4a5418](https://github.com/authelia/authelia/commit/d4a54189aa6563912f9427b96dcb01eacafa785c)) by @james-d-elliott
* **notifier:** smtp log fails to serialize ([#8570](https://github.com/authelia/authelia/issues/8570)) ([ba3a877](https://github.com/authelia/authelia/commit/ba3a877f1bebea0271f295a2c795bc3d465111ac)), closes [#8569](https://github.com/authelia/authelia/issues/8569) by @james-d-elliott

### New Contributors
* @0xSysR3ll made their first contribution in https://github.com/authelia/authelia/pull/8603
* @Shaamallow made their first contribution in https://github.com/authelia/authelia/pull/8664
* @npondel made their first contribution in https://github.com/authelia/authelia/pull/8668
* @diogotcorreia made their first contribution in https://github.com/authelia/authelia/pull/8741
* @pizzapim made their first contribution in https://github.com/authelia/authelia/pull/8724
* @Mobiletainment made their first contribution in https://github.com/authelia/authelia/pull/8739
* @AbelLykens made their first contribution in https://github.com/authelia/authelia/pull/8706

### Docker Container
* `docker pull authelia/authelia:4.38.19`
* `docker pull ghcr.io/authelia/authelia:4.38.19`