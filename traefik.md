# Traefik upstream notes

Fetched 2026-12-26T11:26:59.007Z. Cite the Source URL of the section you used, never this file.

## https://github.com/traefik/traefik

### v3.8.3 - 2026-12-17
Source: https://github.com/traefik/traefik/releases/tag/v3.8.3

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v383).

**CVE fixed:**
- Advisory [GHSA-7vpc-68c2-vjw4](https://github.com/traefik/traefik/security/advisories/GHSA-7vpc-68c2-vjw4)
- Advisory [GHSA-h7j7-gm2j-mq6j](https://github.com/traefik/traefik/security/advisories/GHSA-h7j7-gm2j-mq6j)
- Advisory [GHSA-jh7r-pf92-7jp8](https://github.com/traefik/traefik/security/advisories/GHSA-jh7r-pf92-7jp8)

**Bug fixes:**
- **[accesslogs]** Add TLSCurve access log field ([#12714](https://github.com/traefik/traefik/pull/12714) @jacobsee)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.0 ([#14510](https://github.com/traefik/traefik/pull/14510) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.1 ([#14519](https://github.com/traefik/traefik/pull/14519) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.3 ([#14537](https://github.com/traefik/traefik/pull/14537) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.3 ([#14549](https://github.com/traefik/traefik/pull/14549) @rtribotte)
- **[docker]** Bump github.com/docker/cli to v29.10.2 ([#14514](https://github.com/traefik/traefik/pull/14514) @jnoordsij)
- **[k8s/gatewayapi]** Support TLS options on Gateway listeners ([#14539](https://github.com/traefik/traefik/pull/14539) @rtribotte)
- **[logs, middleware, tcp]** Change log level from ERROR to DEBUG for rejected IPs in TCP IPAllowList ([#13586](https://github.com/traefik/traefik/pull/13586) @craftydomops)
- **[metrics, otel]** Use s unit for the OpenTelemetry last config reload success gauge ([#14545](https://github.com/traefik/traefik/pull/14545) @kpdagrt22)
- **[middleware]** Avoid per-token allocations when parsing Accept-Encoding ([#14414](https://github.com/traefik/traefik/pull/14414) @youkoulayley)
- **[middleware, k8s/ingress-nginx]** Derive the ingress-nginx auth identity headers from the request ([#14367](https://github.com/traefik/traefik/pull/14367) @youkoulayley)
- **[tls, k8s/gatewayapi]** Support TLS options on BackendTLSPolicy ([#14532](https://github.com/traefik/traefik/pull/14532) @rtribotte)
- **[tls, server, tcp]** Apply the entryPoint readTimeout to the TLS handshake of TCP routers ([#14431](https://github.com/traefik/traefik/pull/14431) @rtribotte)
- **[webui]** Bump webui dependencies ([#14518](https://github.com/traefik/traefik/pull/14518) @gndz07)

**Documentation:**
- **[tls]** Test and document ML-DSA certificates with mutual TLS ([#14102](https://github.com/traefik/traefik/pull/14102) @Enucatl)

### v3.7.23 - 2026-12-17
Source: https://github.com/traefik/traefik/releases/tag/v3.7.23

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3723).

**CVE fixed:**
- Advisory [GHSA-7vpc-68c2-vjw4](https://github.com/traefik/traefik/security/advisories/GHSA-7vpc-68c2-vjw4)
- Advisory [GHSA-h7j7-gm2j-mq6j](https://github.com/traefik/traefik/security/advisories/GHSA-h7j7-gm2j-mq6j)
- Advisory [GHSA-jh7r-pf92-7jp8](https://github.com/traefik/traefik/security/advisories/GHSA-jh7r-pf92-7jp8)

**Bug fixes:**
- **[accesslogs]** Add TLSCurve access log field ([#12714](https://github.com/traefik/traefik/pull/12714) @jacobsee)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.3 ([#14537](https://github.com/traefik/traefik/pull/14537) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.3 ([#14549](https://github.com/traefik/traefik/pull/14549) @rtribotte)
- **[docker]** Bump github.com/docker/cli to v29.10.2 ([#14514](https://github.com/traefik/traefik/pull/14514) @jnoordsij)
- **[middleware]** Avoid per-token allocations when parsing Accept-Encoding ([#14414](https://github.com/traefik/traefik/pull/14414) @youkoulayley)
- **[middleware, k8s/ingress-nginx]** Derive the ingress-nginx auth identity headers from the request ([#14367](https://github.com/traefik/traefik/pull/14367) @youkoulayley)
- **[tls, k8s/gatewayapi]** Support TLS options on BackendTLSPolicy ([#14532](https://github.com/traefik/traefik/pull/14532) @rtribotte)
- **[tls, server, tcp]** Apply the entryPoint readTimeout to the TLS handshake of TCP routers ([#14431](https://github.com/traefik/traefik/pull/14431) @rtribotte)
- **[webui]** Bump webui dependencies ([#14518](https://github.com/traefik/traefik/pull/14518) @gndz07)

**Documentation:**
- **[tls]** Test and document ML-DSA certificates with mutual TLS ([#14102](https://github.com/traefik/traefik/pull/14102) @Enucatl)

### v2.11.67 - 2026-12-17
Source: https://github.com/traefik/traefik/releases/tag/v2.11.67

**CVE fixed:**
- Advisory [GHSA-7vpc-68c2-vjw4](https://github.com/traefik/traefik/security/advisories/GHSA-7vpc-68c2-vjw4)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.10.3 ([#14549](https://github.com/traefik/traefik/pull/14549) @rtribotte)
- **[docker]** Bump github.com/docker/cli to v29.10.2 ([#14514](https://github.com/traefik/traefik/pull/14514) @jnoordsij)
- **[tls, server, tcp]** Apply the entryPoint readTimeout to the TLS handshake of TCP routers ([#14431](https://github.com/traefik/traefik/pull/14431) @rtribotte)

### v3.8.2 - 2026-12-10
Source: https://github.com/traefik/traefik/releases/tag/v3.8.2

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v382).

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.9.0 ([#14467](https://github.com/traefik/traefik/pull/14467) @ldez)
- **[otel]** Use By unit for OpenTelemetry bytes metrics ([#14464](https://github.com/traefik/traefik/pull/14464) @rtribotte)
- **[plugins]** Bump Go toolchain to go1.27.5 and yaegi/v2 to v2.0.2 ([#14496](https://github.com/traefik/traefik/pull/14496) @kevinpollet)
- **[plugins]** Bump github.com/tetratelabs/wazero to v1.12.0 ([#14502](https://github.com/traefik/traefik/pull/14502) @ump45nose)
- **[tls, service]** Add TLS options to servers transport ([#14468](https://github.com/traefik/traefik/pull/14468) @rtribotte)
- **[tls, service]** Add TLS options to TCP servers transport ([#14504](https://github.com/traefik/traefik/pull/14504) @rtribotte)

**Documentation:**
- **[tls]** Document servers transport options affecting post-quantum key exchange ([#14462](https://github.com/traefik/traefik/pull/14462) @rtribotte)
- Link the official Docker image in README ([#14480](https://github.com/traefik/traefik/pull/14480) @amazon7737)

### v3.7.22 - 2026-12-10
Source: https://github.com/traefik/traefik/releases/tag/v3.7.22

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3722).

**Bug fixes:**
- **[tls, service]** Add TLS options to TCP servers transport ([#14504](https://github.com/traefik/traefik/pull/14504) @rtribotte)
- **[tls, service]** Add TLS options to servers transport ([#14468](https://github.com/traefik/traefik/pull/14468) @rtribotte)

**Documentation:**
- **[tls]** Document servers transport options affecting post-quantum key exchange ([#14462](https://github.com/traefik/traefik/pull/14462) @rtribotte)
- Link the official Docker image in README ([#14480](https://github.com/traefik/traefik/pull/14480) @amazon7737)

### v2.11.66 - 2026-12-10
Source: https://github.com/traefik/traefik/releases/tag/v2.11.66

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21166).

**Bug fixes:**
- **[tls, service]** Add TLS options to servers transport ([#14468](https://github.com/traefik/traefik/pull/14468) @rtribotte)

**Documentation:**
- Link the official Docker image in README ([#14480](https://github.com/traefik/traefik/pull/14480) @amazon7737)

### v3.8.1 - 2026-12-07
Source: https://github.com/traefik/traefik/releases/tag/v3.8.1

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v381).

**CVE fixed:**
- Advisory [GHSA-h422-c34x-hh7w](https://github.com/traefik/traefik/security/advisories/GHSA-h422-c34x-hh7w)
- Advisory [GHSA-m3gr-xf9r-m4pm](https://github.com/traefik/traefik/security/advisories/GHSA-m3gr-xf9r-m4pm)
- Advisory [GHSA-mr26-95m4-7g93](https://github.com/traefik/traefik/security/advisories/GHSA-mr26-95m4-7g93)
- Advisory [GHSA-wggr-xpvg-397w](https://github.com/traefik/traefik/security/advisories/GHSA-wggr-xpvg-397w)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.8.2 ([#14413](https://github.com/traefik/traefik/pull/14413) @ldez)
- **[fastproxy]** Do not block FastProxy requests waiting for the response headers ([#14308](https://github.com/traefik/traefik/pull/14308) @kevinpollet)
- **[http3]** Bump github.com/quic-go/quic-go to v0.66.0 ([#14373](https://github.com/traefik/traefik/pull/14373) @jnoordsij)
- **[k8s/crd, k8s/gatewayapi]** Consider endpoints with a nil ready condition as ready ([#14223](https://github.com/traefik/traefik/pull/14223) @zl86790)
- **[k8s/ingress]** Fallback to ClusterIP when published service has no ExternalIPs ([#13357](https://github.com/traefik/traefik/pull/13357) @goingforstudying-ctrl)
- **[k8s/ingress, k8s/crd, k8s/gatewayapi]** Reject cross-provider references when crossProviderNamespaces is empty ([#14384](https://github.com/traefik/traefik/pull/14384) @youkoulayley)
- **[kv]** Bump go.etcd.io/etcd modules to v3.7.4 ([#14429](https://github.com/traefik/traefik/pull/14429) @amazon7737)
- **[metrics]** Fix open connections gauge with StatsD and InfluxDB2 ([#14374](https://github.com/traefik/traefik/pull/14374) @rtribotte)
- **[plugins]** Resolve WASM plugin mounts with os.Root ([#14435](https://github.com/traefik/traefik/pull/14435) @juliens)
- **[server]** Fix TLS options shared across routers on the same entry point ([#14421](https://github.com/traefik/traefik/pull/14421) @kevinpollet)
- **[service]** Warn when a mirroring service has no maxBodySize limit ([#14416](https://github.com/traefik/traefik/pull/14416) @kunalvirwal)
- **[tls]** Support post-quantum curve preferences and warn when none is set ([#14453](https://github.com/traefik/traefik/pull/14453) @rtribotte)
- **[tls]** Fix panic when serving a nil default TLS certificate ([#14407](https://github.com/traefik/traefik/pull/14407) @lingyicute)
- **[tls, file]** Do not ignore unreadable CA files ([#14430](https://github.com/traefik/traefik/pull/14430) @youkoulayley)

**Documentation:**
- **[k8s]** Fix crossProviderNamespaces default in documentation ([#14399](https://github.com/traefik/traefik/pull/14399) @kevinpollet)
- **[middleware, service]** Warn on unlimited body buffering in mirroring, failover and forwardAuth ([#14415](https://github.com/traefik/traefik/pull/14415) @kunalvirwal)
- **[plugins]** Document Yaegi v2 opt-in on the Extend Traefik page ([#14368](https://github.com/traefik/traefik/pull/14368) @nmengin)
- Add v3.8 to supported version docs ([#14369](https://github.com/traefik/traefik/pull/14369) @jnoordsij)
- Document that the Forwarded header is passed through unchanged ([#14385](https://github.com/traefik/traefik/pull/14385) @emilevauge)
- Update active support end date for v3.7 ([#14370](https://github.com/traefik/traefik/pull/14370) @kevinpollet)

### v3.7.21 - 2026-12-07
Source: https://github.com/traefik/traefik/releases/tag/v3.7.21

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3721).

**CVE fixed:**
- Advisory [GHSA-h422-c34x-hh7w](https://github.com/traefik/traefik/security/advisories/GHSA-h422-c34x-hh7w)
- Advisory [GHSA-m3gr-xf9r-m4pm](https://github.com/traefik/traefik/security/advisories/GHSA-m3gr-xf9r-m4pm)
- Advisory [GHSA-mr26-95m4-7g93](https://github.com/traefik/traefik/security/advisories/GHSA-mr26-95m4-7g93)
- Advisory [GHSA-wggr-xpvg-397w](https://github.com/traefik/traefik/security/advisories/GHSA-wggr-xpvg-397w)

**Bug fixes:**
- **[k8s/ingress, k8s/crd, k8s/gatewayapi]** Reject cross-provider references when crossProviderNamespaces is empty ([#14384](https://github.com/traefik/traefik/pull/14384) @youkoulayley)
- **[plugins]** Resolve WASM plugin mounts with os.Root ([#14435](https://github.com/traefik/traefik/pull/14435) @juliens)
- **[server]** Fix TLS options shared across routers on the same entry point ([#14421](https://github.com/traefik/traefik/pull/14421) @kevinpollet)
- **[service]** Warn when a mirroring service has no maxBodySize limit ([#14416](https://github.com/traefik/traefik/pull/14416) @kunalvirwal)
- **[tls]** Support post-quantum curve preferences and warn when none is set ([#14453](https://github.com/traefik/traefik/pull/14453) @rtribotte)
- **[tls, file]** Do not ignore unreadable CA files ([#14430](https://github.com/traefik/traefik/pull/14430) @youkoulayley)

**Documentation:**
- **[k8s]** Fix crossProviderNamespaces default in documentation ([#14399](https://github.com/traefik/traefik/pull/14399) @kevinpollet)
- **[middleware, service]** Warn on unlimited body buffering in mirroring, failover and forwardAuth ([#14415](https://github.com/traefik/traefik/pull/14415) @kunalvirwal)
- Update active support end date for v3.7 ([#14370](https://github.com/traefik/traefik/pull/14370) @kevinpollet)

### v2.11.65 - 2026-12-07
Source: https://github.com/traefik/traefik/releases/tag/v2.11.65

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21165).

**CVE fixed:**
- Advisory [GHSA-h422-c34x-hh7w](https://github.com/traefik/traefik/security/advisories/GHSA-h422-c34x-hh7w)
- Advisory [GHSA-m3gr-xf9r-m4pm](https://github.com/traefik/traefik/security/advisories/GHSA-m3gr-xf9r-m4pm)
- Advisory [GHSA-wggr-xpvg-397w](https://github.com/traefik/traefik/security/advisories/GHSA-wggr-xpvg-397w)

**Bug fixes:**
- **[k8s/ingress, k8s/crd, k8s/gatewayapi]** Reject cross-provider references when crossProviderNamespaces is empty ([#14384](https://github.com/traefik/traefik/pull/14384) @youkoulayley)
- **[server]** Fix TLS options shared across routers on the same entry point ([#14421](https://github.com/traefik/traefik/pull/14421) @kevinpollet)
- **[service]** Warn when a mirroring service has no maxBodySize limit ([#14416](https://github.com/traefik/traefik/pull/14416) @kunalvirwal)
- **[tls]** Support post-quantum curve preferences and warn when none is set ([#14453](https://github.com/traefik/traefik/pull/14453) @rtribotte)
- **[tls, file]** Do not ignore unreadable CA files ([#14430](https://github.com/traefik/traefik/pull/14430) @youkoulayley)

### v3.8.0 - 2026-11-23
Source: https://github.com/traefik/traefik/releases/tag/v3.8.0

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v380).

**CVE fixed:**
- Advisory [GHSA-3rh5-223h-cpwr](https://github.com/traefik/traefik/security/advisories/GHSA-3rh5-223h-cpwr)
- Advisory [GHSA-42x2-976f-ph52](https://github.com/traefik/traefik/security/advisories/GHSA-42x2-976f-ph52)
- Advisory [GHSA-9657-c2gv-wjpj](https://github.com/traefik/traefik/security/advisories/GHSA-9657-c2gv-wjpj)

**Enhancement:**
- **[acme]** Add reusePrivateKey option ([#13004](https://github.com/traefik/traefik/pull/13004) @ldez)
- **[docker, k8s/ingress, middleware, k8s/crd, k8s/gatewayapi]** Add per router responding timeouts ([#13537](https://github.com/traefik/traefik/pull/13537) @sdelicata)
- **[k8s]** Strip managedFields in informers ([#13396](https://github.com/traefik/traefik/pull/13396) @kevinpollet)
- **[k8s, k8s/gatewayapi]** Support BackendTLSPolicy for TLSRoute ([#13332](https://github.com/traefik/traefik/pull/13332) @kevinpollet)
- **[k8s, nomad]** Remove redundant provider config hashing ([#13446](https://github.com/traefik/traefik/pull/13446) @kevinpollet)
- **[k8s/crd]** Add new forwarding timeouts in ServersTransport ([#12716](https://github.com/traefik/traefik/pull/12716) @LBF38)
- **[k8s/crd]** Resolve urn:k8s:configmap: in a plugin configuration ([#14118](https://github.com/traefik/traefik/pull/14118) @emilevauge)
- **[k8s/gatewayapi]** Support Backend TLS policy for gRPC backends ([#13265](https://github.com/traefik/traefik/pull/13265) @KirylJazzSax)
- **[k8s/gatewayapi]** Update Gateway API statuses once routing config is built ([#13327](https://github.com/traefik/traefik/pull/13327) @AnatoleLucet)
- **[k8s/gatewayapi]** Consume TCPRoute through its v1 version and drop Gateway API v1.5.x support ([#13626](https://github.com/traefik/traefik/pull/13626) @rtribotte)
- **[k8s/gatewayapi]** Isolate the Kubernetes Gateway API listeners ([#13738](https://github.com/traefik/traefik/pull/13738) @rtribotte)
- **[k8s/gatewayapi]** Add Gateway API ListenerSet (GEP-1713) support ([#12909](https://github.com/traefik/traefik/pull/12909) @mydoomfr)
- **[k8s/gatewayapi]** Add GatewayClass option ([#14029](https://github.com/traefik/traefik/pull/14029) @kevinpollet)
- **[k8s/gatewayapi]** Support Gateway client certificate validation ([#14129](https://github.com/traefik/traefik/pull/14129) @gndz07)
- **[k8s/gatewayapi]** Support HTTPRoute backendRequest timeout ([#14130](https://github.com/traefik/traefik/pull/14130) @rtribotte)
- **[k8s/gatewayapi]** Support Gateway backend client certificate ([#14119](https://github.com/traefik/traefik/pull/14119) @nmengin)
- **[k8s/gatewayapi]** Support HTTPRoute retry ([#14127](https://github.com/traefik/traefik/pull/14127) @Neffi42)
- **[k8s/gatewayapi]** Support HTTPRoute RequestMirror filter ([#14123](https://github.com/traefik/traefik/pull/14123) @juliens)
- **[k8s/gatewayapi]** Support ClusterTrustBundle CA certificate references ([#13410](https://github.com/traefik/traefik/pull/13410) @aliamerj)
- **[k8s/gatewayapi]** Support Gateway API listener filters ([#14320](https://github.com/traefik/traefik/pull/14320) @rtribotte)
- **[k8s/ingress]** Add reportNodeInternalIPs option to report node internal IPs in Ingress status ([#12920](https://github.com/traefik/traefik/pull/12920) @qwerty8811)
- **[k8s/ingress]** Optimize loadService calls for multiple paths sharing the same service host:port ([#13407](https://github.com/traefik/traefik/pull/13407) @nandorKollar)
- **[k8s/ingress-nginx]** Add disableHTTPEntryPoint option ([#13354](https://github.com/traefik/traefik/pull/13354) @sinashahoveisi)
- **[metrics]** Add QUERY to the recognized HTTP methods for metrics labeling ([#13667](https://github.com/traefik/traefik/pull/13667) @Nelwhix)
- **[middleware]** Supports configuring a minimum number of requests for circuit breaker ([#13459](https://github.com/traefik/traefik/pull/13459) @hanxiantao)
- **[middleware]** Add a tap middleware ([#13962](https://github.com/traefik/traefik/pull/13962) @emilevauge)
- **[middleware]** Expose disableRequestBuffer and disableResponseBuffer for buffering middleware ([#13029](https://github.com/traefik/traefik/pull/13029) @zalbiraw)
- **[middleware, k8s/gatewayapi]** Add Gateway API HTTPRoute CORS filter ([#13437](https://github.com/traefik/traefik/pull/13437) @AnatoleLucet)
- **[middleware, k8s/ingress-nginx]** Support nginx.ingress.kubernetes.io/limit-allowlist annotation ([#12918](https://github.com/traefik/traefik/pull/12918) @foxcool)
- **[middleware, service, k8s/ingress-nginx]** Add optional X-Forwarded-Scheme and X-Scheme headers in forwarded headers middleware ([#12914](https://github.com/traefik/traefik/pull/12914) @qwerty8811)
- **[otel]** Build OTel resource once ([#13923](https://github.com/traefik/traefik/pull/13923) @kasader)
- **[plugins]** Add Yaegi v2 as an experimental runtime for plugins ([#14276](https://github.com/traefik/traefik/pull/14276) @juliens)
- **[plugins]** Update Yaegi v2 and add fileMapping and mounts settings ([#14303](https://github.com/traefik/traefik/pull/14303) @juliens)
- **[rules]** Support double wildcard in Host and HostSNI matchers ([#13882](https://github.com/traefik/traefik/pull/13882) @rtribotte)
- **[tls, service, k8s/gatewayapi]** Support TLS and Backend TLS Policy SAN validation ([#13249](https://github.com/traefik/traefik/pull/13249) @aliamerj)

**Bug fixes:**
- **[accesslogs]** Escape double quotes in quoted log fields ([#13180](https://github.com/traefik/traefik/pull/13180) @KaanSimsek)
- **[acme]** Bump github.com/go-acme/lego/v5 ([#13359](https://github.com/traefik/traefik/pull/13359) @juliens)
- **[acme]** Bump software.sslmate.com/src/go-pkcs12 to v0.7.3 ([#13477](https://github.com/traefik/traefik/pull/13477) @rtribotte)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.3.1 ([#13547](https://github.com/traefik/traefik/pull/13547) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.4.1 ([#13759](https://github.com/traefik/traefik/pull/13759) @ldez)
- **[acme]** Disable recursive nss propagation by default for DNS challenge ([#13830](https://github.com/traefik/traefik/pull/13830) @rtribotte)
- **[acme]** Do not require recursive nameservers propagation by default for the DNS-01 challenge ([#13710](https://github.com/traefik/traefik/pull/13710) @amazon7737)
- **[acme]** Close the newly created ACME storage file on Windows ([#13860](https://github.com/traefik/traefik/pull/13860) @datrixlab)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.1 ([#13929](https://github.com/traefik/traefik/pull/13929) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.2 ([#13952](https://github.com/traefik/traefik/pull/13952) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.6.0 ([#14166](https://github.com/traefik/traefik/pull/14166) @ldez)
- **[acme]** Bump github.com/go-jose/go-jose/v4 to v4.1.6 ([#14165](https://github.com/traefik/traefik/pull/14165) @Mheaus)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.7.0 ([#14343](https://github.com/traefik/traefik/pull/14343) @ldez)
- **[acme, logs]** Bump github.com/go-acme/lego/v5 ([#13154](https://github.com/traefik/traefik/pull/13154) @ldez)
- **[acme, tls]** Ignore negated matchers when parsing rule domains ([#13725](https://github.com/traefik/traefik/pull/13725) @rtribotte)
- **[acme, tls]** Keep the OCSP staple cache janitor alive ([#14257](https://github.com/traefik/traefik/pull/14257) @rtribotte)
- **[authentication]** Limit BasicAuth password length ([#14168](https://github.com/traefik/traefik/pull/14168) @Neffi42)
- **[authentication]** Support connection-bound authentication schemes in Proxy-Authorization ([#14203](https://github.com/traefik/traefik/pull/14203) @Neffi42)
- **[authentication, service]** Support NTLM and Kerberos authentication in ForwardAuth ([#14084](https://github.com/traefik/traefik/pull/14084) @juliens)
- **[authentication, service, k8s/ingress-nginx]** Support NTLM and Kerberos in ForwardAuth and ingress-nginx auth-url ([#14091](https://github.com/traefik/traefik/pull/14091) @juliens)
- **[consulcatalog, nomad]** Build a collision-free item key in the Consul Catalog and Nomad providers ([#13741](https://github.com/traefik/traefik/pull/13741) @rtribotte)
- **[docker]** Bump github.com/docker/cli to v29.8.1 ([#13934](https://github.com/traefik/traefik/pull/13934) @kevinpollet)
- **[docker, docker/swarm, http, k8s/knative]** Redact static provider fields ([#14305](https://github.com/traefik/traefik/pull/14305) @jspdown)
- **[docker, ecs]** Migrate to github.com/moby/moby modules ([#12672](https://github.com/traefik/traefik/pull/12672) @thaJeztah)
- **[docker, ecs]** Migrate to github.com/moby/moby modules ([#13053](https://github.com/traefik/traefik/pull/13053) @mmatur)
- **[fastproxy]** Reject out-of-range status codes from backends when using FastProxy ([#13635](https://github.com/traefik/traefik/pull/13635) @gndz07)
- **[fastproxy]** Bump github.com/valyala/fasthttp to v1.73.0 ([#13769](https://github.com/traefik/traefik/pull/13769) @mmatur)
- **[fastproxy]** Isolate NTLM and Negotiate backend connections in FastProxy ([#13914](https://github.com/traefik/traefik/pull/13914) @kevinpollet)
- **[fastproxy]** Add a non-regression test for CR/LF in FastProxy request headers ([#13642](https://github.com/traefik/traefik/pull/13642) @mturac)
- **[fastproxy]** Fix concurrent buffer reads on upgraded connections ([#14023](https://github.com/traefik/traefik/pull/14023) @juliens)
- **[file]** Improve file provider behavior regarding dangling symlinks ([#12449](https://github.com/traefik/traefik/pull/12449) @fh-yuxiao-zeng)
- **[file]** Include the filename in file provider configuration errors ([#13527](https://github.com/traefik/traefik/pull/13527) @lazerg)
- **[healthcheck, cli]** Fix the default address of partially configured internal entry points ([#13939](https://github.com/traefik/traefik/pull/13939) @amazon7737)
- **[http3]** Bump github.com/quic-go/quic-go to v0.59.1 ([#13300](https://github.com/traefik/traefik/pull/13300) @rtribotte)
- **[http3]** Bump github.com/quic-go/quic-go to v0.61.0 ([#13688](https://github.com/traefik/traefik/pull/13688) @jnoordsij)
- **[http3]** Apply read timeout, idle timeout, and max header bytes for HTTP/3 ([#13717](https://github.com/traefik/traefik/pull/13717) @gndz07)
- **[http3]** Dedicate a transport per HTTP/3 client connection ([#13812](https://github.com/traefik/traefik/pull/13812) @sdelicata)
- **[http3]** Bump github.com/quic-go/quic-go to v0.64.1 ([#14132](https://github.com/traefik/traefik/pull/14132) @janpachol)
- **[http3]** Bump github.com/quic-go/quic-go to v0.65.0 ([#14258](https://github.com/traefik/traefik/pull/14258) @amazon7737)
- **[k8s]** Index Kubernetes EndpointSlice by service name ([#13395](https://github.com/traefik/traefik/pull/13395) @kevinpollet)
- **[k8s]** Detect EndpointSlice condition changes ([#13405](https://github.com/traefik/traefik/pull/13405) @kevinpollet)
- **[k8s]** Sort endpointslices to keep backend IPs consistent across rebuilds ([#13406](https://github.com/traefik/traefik/pull/13406) @kevinpollet)
- **[k8s]** Fix panic when endpointslice port value or name is nil ([#13481](https://github.com/traefik/traefik/pull/13481) @kevinpollet)
- **[k8s]** Fix typos in docs and an OCSP log message ([#13722](https://github.com/traefik/traefik/pull/13722) @MsfPablo)
- **[k8s]** Split YAML test fixtures on CRLF document separators ([#13866](https://github.com/traefik/traefik/pull/13866) @masharma2004)
- **[k8s, k8s/gatewayapi]** Fix ExtensionRef filters on backendRefs to resolve against the HTTPRoute namespace ([#13462](https://github.com/traefik/traefik/pull/13462) @gndz07)
- **[k8s, k8s/ingress-nginx]** Fix ingress-nginx ssl passthrough status updates ([#13212](https://github.com/traefik/traefik/pull/13212) @nickmnt)
- **[k8s, k8s/ingress-nginx]** Fix redirect www host with a non-numeric port ([#13708](https://github.com/traefik/traefik/pull/13708) @mmatur)
- **[k8s/crd]** Remove cross-provider sanitization for Kubernetes service loading ([#13087](https://github.com/traefik/traefik/pull/13087) @rtribotte)
- **[k8s/crd]** Fix cross-provider ref check for Kubernetes CRD provider ([#13121](https://github.com/traefik/traefik/pull/13121) @rtribotte)
- **[k8s/crd]** Fix cross-provider ref check for TCP ServersTransport in Kubernetes CRD provider ([#13458](https://github.com/traefik/traefik/pull/13458) @gndz07)
- **[k8s/crd]** Fix cross-namespace service reference check in Kubernetes CRD provider ([#13573](https://github.com/traefik/traefik/pull/13573) @gndz07)
- **[k8s/crd]** Prevent generated name collisions in the Kubernetes CRD provider ([#13656](https://github.com/traefik/traefik/pull/13656) @rtribotte)
- **[k8s/crd]** Add an option to restrict the namespace of the default TLS resources ([#13665](https://github.com/traefik/traefik/pull/13665) @rtribotte)
- **[k8s/crd]** Scope generated Kubernetes Service names to their parent in the CRD provider ([#13668](https://github.com/traefik/traefik/pull/13668) @rtribotte)
- **[k8s/crd]** Name failover generated services after the referenced Kubernetes Service ([#13677](https://github.com/traefik/traefik/pull/13677) @rtribotte)
- **[k8s/crd]** Add safe naming option to avoid collisions for Kubernetes CRD provider ([#13689](https://github.com/traefik/traefik/pull/13689) @gndz07)
- **[k8s/crd]** Allow observability metadata on child routers ([#14018](https://github.com/traefik/traefik/pull/14018) @bunnysayzz)
- **[k8s/crd, k8s]** Fix safeNaming test missing read & timeout ([#13752](https://github.com/traefik/traefik/pull/13752) @gndz07)
- **[k8s/gatewayapi]** Escape exact gRPC method matches ([#13201](https://github.com/traefik/traefik/pull/13201) @nickmnt)
- **[k8s/gatewayapi]** Bump github.com/moby/spdystream to v0.5.1 ([#13252](https://github.com/traefik/traefik/pull/13252) @kevinpollet)
- **[k8s/gatewayapi]** Change default values and expose configuration for Kubernetes client QPS and Burst ([#13277](https://github.com/traefik/traefik/pull/13277) @kevinpollet)
- **[k8s/gatewayapi]** Fix BackendTLSPolicy status update ([#13306](https://github.com/traefik/traefik/pull/13306) @AnatoleLucet)
- **[k8s/gatewayapi]** Reject cross-provider references with backendRefs.namespace ([#13322](https://github.com/traefik/traefik/pull/13322) @youkoulayley)
- **[k8s/gatewayapi]** Avoid collisions for Gateway API services names ([#13367](https://github.com/traefik/traefik/pull/13367) @rtribotte)
- **[k8s/gatewayapi]** Add missing Gateway API features in conformance tests ([#13356](https://github.com/traefik/traefik/pull/13356) @AnatoleLucet)
- **[k8s/gatewayapi]** Ignore other gateways parentRefs and update route parent statuses only for managed gateways ([#13397](https://github.com/traefik/traefik/pull/13397) @rtribotte)
- **[k8s/gatewayapi]** Avoid router name collisions in Kubernetes Gateway API provider ([#13580](https://github.com/traefik/traefik/pull/13580) @gndz07)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.1 ([#13589](https://github.com/traefik/traefik/pull/13589) @rtribotte)
- **[k8s/gatewayapi]** Preserve encoded path segments in Gateway API URLRewrite and RequestRedirect ([#13641](https://github.com/traefik/traefik/pull/13641) @gndz07)
- **[k8s/gatewayapi]** Fix Gateway API router rules ([#13645](https://github.com/traefik/traefik/pull/13645) @rtribotte)
- **[k8s/gatewayapi]** Fix HTTP/GRPC routes conflict ([#13421](https://github.com/traefik/traefik/pull/13421) @AnatoleLucet)
- **[k8s/gatewayapi]** Allow configuring gateways ([#13819](https://github.com/traefik/traefik/pull/13819) @kevinpollet)
- **[k8s/gatewayapi]** Stable sort Gateways to keep the TLS certificate order stable ([#13911](https://github.com/traefik/traefik/pull/13911) @rl-io)
- **[k8s/gatewayapi]** Do not create the Gateway API routers a previous one shadows ([#13946](https://github.com/traefik/traefik/pull/13946) @rtribotte)
- **[k8s/gatewayapi]** Do not let TLSRoute routers shadow TCPRoute routers ([#13953](https://github.com/traefik/traefik/pull/13953) @rtribotte)
- **[k8s/gatewayapi]** Fix TLSRoute router name collision across listeners sharing an entry point ([#13959](https://github.com/traefik/traefik/pull/13959) @rtribotte)
- **[k8s/gatewayapi]** Report the BackendTLSPolicy ancestor in the namespace of its Gateway ([#13964](https://github.com/traefik/traefik/pull/13964) @rtribotte)
- **[k8s/gatewayapi]** Report the GRPCRoute and TLSRoute BackendTLSPolicy ancestors in the namespace of their Gateway ([#13966](https://github.com/traefik/traefik/pull/13966) @rtribotte)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.2 ([#13984](https://github.com/traefik/traefik/pull/13984) @kevinpollet)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.3 ([#14017](https://github.com/traefik/traefik/pull/14017) @rtribotte)
- **[k8s/gatewayapi]** Default HTTPRoute backend scheme to HTTP when no appProtocol ([#13935](https://github.com/traefik/traefik/pull/13935) @Tyagiquamar)
- **[k8s/gatewayapi]** Fix Gateway API conformance suite setup with the containerd image store ([#14089](https://github.com/traefik/traefik/pull/14089) @Neffi42)
- **[k8s/gatewayapi]** Preserve Gateway status conditions owned by other controllers ([#14128](https://github.com/traefik/traefik/pull/14128) @Neffi42)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.7.0-rc.3 ([#14125](https://github.com/traefik/traefik/pull/14125) @Neffi42)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.7.0 ([#14204](https://github.com/traefik/traefik/pull/14204) @rtribotte)
- **[k8s/gatewayapi]** Keep Gateway InsecureFrontendValidationMode condition owned by Traefik ([#14217](https://github.com/traefik/traefik/pull/14217) @colinlabs)
- **[k8s/gatewayapi]** Log Gateway API informer list and watch errors ([#14313](https://github.com/traefik/traefik/pull/14313) @kunalvirwal)
- **[k8s/ingress]** Avoid ingress path matcher injection and backport 11d251415 ([#13227](https://github.com/traefik/traefik/pull/13227) @rtribotte)
- **[k8s/ingress]** Enforce crossProviderNamespace for Kubernetes Ingress service middleware ([#13670](https://github.com/traefik/traefik/pull/13670) @gndz07)
- **[k8s/ingress, k8s/crd, k8s/gatewayapi]** Add CrossProviderNamespaces option  ([#13094](https://github.com/traefik/traefik/pull/13094) @rtribotte)
- **[k8s/ingress-nginx]** Add ipAllowListStrategy option for allowlist/whitelist annotations ([#12932](https://github.com/traefik/traefik/pull/12932) @mathieuherbert)
- **[k8s/ingress-nginx]** Fix regressions after refacto of the ingress-nginx provider ([#13086](https://github.com/traefik/traefik/pull/13086) @juliens)
- **[k8s/ingress-nginx]** Fix typo in default CORS allowed headers ([#13088](https://github.com/traefik/traefik/pull/13088) @mliang2)
- **[k8s/ingress-nginx]** Trim quotes from proxy_set_header header name ([#13203](https://github.com/traefik/traefik/pull/13203) @crisbal)
- **[k8s/ingress-nginx]** Clear Ssl-Client-* headers when no client certificate is present ([#13260](https://github.com/traefik/traefik/pull/13260) @gndz07)
- **[k8s/ingress-nginx]** Skip ingress when auth-secret resolution fails ([#13323](https://github.com/traefik/traefik/pull/13323) @gndz07)
- **[k8s/ingress-nginx]** Pass endpointslice fencing on ingress-nginx provider ([#13290](https://github.com/traefik/traefik/pull/13290) @Learloj)
- **[k8s/ingress-nginx]** Configure retry according to buffering configuration ([#13039](https://github.com/traefik/traefik/pull/13039) @rtribotte)
- **[k8s/ingress-nginx]** Fix force-ssl-redirect routing 418 when TLS is terminated upstream ([#13386](https://github.com/traefik/traefik/pull/13386) @carloslima)
- **[k8s/ingress-nginx]** Sanitize rewritten target on ingress-nginx provider ([#13506](https://github.com/traefik/traefik/pull/13506) @gndz07)
- **[k8s/ingress-nginx]** Fix redirect with use-regex in IngressNGINX provider ([#13476](https://github.com/traefik/traefik/pull/13476) @AmariahAK)
- **[k8s/ingress-nginx]** Dedupe client-auth TLS options across ingresses sharing a host for ingress-nginx provider ([#13638](https://github.com/traefik/traefik/pull/13638) @gndz07)
- **[k8s/ingress-nginx]** Apply auth, custom-headers, custom errors and ssl-redirect to ingress default backend ([#13575](https://github.com/traefik/traefik/pull/13575) @rtribotte)
- **[k8s/ingress-nginx]** Honor asDefault and exclude internal entrypoints from default selection for ingress-nginx provider ([#13629](https://github.com/traefik/traefik/pull/13629) @gndz07)
- **[k8s/ingress-nginx]** Fix TLS option name collision across namespaces in the ingress-nginx provider ([#13721](https://github.com/traefik/traefik/pull/13721) @gndz07)
- **[k8s/ingress-nginx]** Fix sticky cookie expiration per request ([#13496](https://github.com/traefik/traefik/pull/13496) @makaiver)
- **[k8s/ingress-nginx]** Create HTTP redirect router for ssl-passthrough with force-ssl-redirect ([#13457](https://github.com/traefik/traefik/pull/13457) @mmatur)
- **[k8s/ingress-nginx]** Preserve leading dot in sticky session cookie Domain attribute ([#13456](https://github.com/traefik/traefik/pull/13456) @mmatur)
- **[k8s/ingress-nginx]** Make trailing capture group optional in ImplementationSpecific paths ([#13455](https://github.com/traefik/traefik/pull/13455) @mmatur)
- **[k8s/ingress-nginx]** Support wildcard origins in cors-allow-origin for the ingress-nginx provider ([#13726](https://github.com/traefik/traefik/pull/13726) @kimsehyoung)
- **[k8s/ingress-nginx]** Set the Ssl-Client-* request headers on the Ingress-NGINX HTTP router ([#13912](https://github.com/traefik/traefik/pull/13912) @rtribotte)
- **[k8s/ingress-nginx]** Do not normalize resource names in the ingress-nginx provider ([#13922](https://github.com/traefik/traefik/pull/13922) @kevinpollet)
- **[k8s/ingress-nginx]** Build the ssl-passthrough HTTP route like any other ingress ([#13915](https://github.com/traefik/traefik/pull/13915) @rtribotte)
- **[k8s/ingress-nginx]** Fix the ingress-nginx cross-links between the routing and provider docs ([#13925](https://github.com/traefik/traefik/pull/13925) @simpleqt)
- **[k8s/ingress-nginx]** Remove Authorization header for basic and digest auth  ([#13631](https://github.com/traefik/traefik/pull/13631) @josmo)
- **[k8s/ingress-nginx]** Avoid creating a TLS router for the ssl-passthrough default backend ([#13992](https://github.com/traefik/traefik/pull/13992) @emilevauge)
- **[k8s/ingress-nginx]** Fix Ingress NGINX apply app-root when the Ingress declares no "/" path ([#13601](https://github.com/traefik/traefik/pull/13601) @josmo)
- **[k8s/ingress-nginx]** Apply auth-tls client authentication to the whole host ([#14057](https://github.com/traefik/traefik/pull/14057) @juliens)
- **[k8s/ingress-nginx]** Fix cross-namespace check on shared auth-tls-secret TLS options ([#14066](https://github.com/traefik/traefik/pull/14066) @juliens)
- **[k8s/ingress-nginx]** Avoid generated name collisions across namespaces in the ingress-nginx provider ([#14140](https://github.com/traefik/traefik/pull/14140) @Neffi42)
- **[k8s/ingress-nginx]** Apply host-less auth-tls annotations to the default TLS option ([#14224](https://github.com/traefik/traefik/pull/14224) @rtribotte)
- **[k8s/ingress-nginx]** Apply Ingress NGINX CORS before the redirect annotations ([#14093](https://github.com/traefik/traefik/pull/14093) @lazerg)
- **[k8s/ingress-nginx]** Fix Ssl-Client-* headers when Ingresses share a host ([#14160](https://github.com/traefik/traefik/pull/14160) @Neffi42)
- **[k8s/ingress-nginx]** Apply the upstream vhost after the auth middleware ([#13787](https://github.com/traefik/traefik/pull/13787) @SaiPisey2)
- **[k8s/knative]** Bump knative.dev/pkg to v0.0.0-20261102011501-7b6dcbbe4ea4 ([#14220](https://github.com/traefik/traefik/pull/14220) @kevinpollet)
- **[kv]** Bump kvtools/redis to v1.2.1 ([#13403](https://github.com/traefik/traefik/pull/13403) @ldez)
- **[logs]** Remove unrelated error from nonexistent cert resolver log ([#13469](https://github.com/traefik/traefik/pull/13469) @ArthurHlt)
- **[logs]** Redact the static plugin provider configuration ([#14304](https://github.com/traefik/traefik/pull/14304) @jspdown)
- **[logs, k8s/gatewayapi]** Lower user configuration error logs to debug ([#14159](https://github.com/traefik/traefik/pull/14159) @rtribotte)
- **[logs, metrics, tracing]** Bump go.opentelemetry.io/otel ([#13100](https://github.com/traefik/traefik/pull/13100) @juliens)
- **[logs, middleware]** Allow query parameters to be dropped from RequestPath in access log ([#13091](https://github.com/traefik/traefik/pull/13091) @calinelson)
- **[logs, middleware]** Set access log entry level and time before formatting the OTLP body ([#13767](https://github.com/traefik/traefik/pull/13767) @emilevauge)
- **[logs, middleware, k8s/crd]** Expose IngressRoute metadata in access logs ([#12985](https://github.com/traefik/traefik/pull/12985) @mmatur)
- **[logs, tls, k8s/crd]** Downgrade default TLS resources namespace mismatch log to warning ([#13780](https://github.com/traefik/traefik/pull/13780) @lazerg)
- **[metrics, otel]** Do not force explicit bucket histograms ([#13873](https://github.com/traefik/traefik/pull/13873) @mxab)
- **[middleware]** Reject requests with different paths after StripPrefix and StripPrefixRegex normalisation ([#13215](https://github.com/traefik/traefik/pull/13215) @rtribotte)
- **[middleware]** Fix redis write timeout option configuration ([#13273](https://github.com/traefik/traefik/pull/13273) @bzyy1024)
- **[middleware]** Fix CORS Max-Age set to 0 by default ([#13371](https://github.com/traefik/traefik/pull/13371) @AnatoleLucet)
- **[middleware]** Fix CORS wildcard when allow-credentials is true ([#13368](https://github.com/traefik/traefik/pull/13368) @AnatoleLucet)
- **[middleware]** Fix handle empty unknown-length bodies in mirroring ([#13399](https://github.com/traefik/traefik/pull/13399) @amazon7737)
- **[middleware]** Sanitize replaced path in ReplacePathRegex middleware ([#13466](https://github.com/traefik/traefik/pull/13466) @kevinpollet)
- **[middleware]** Fix panic in retry middleware with Websockets ([#13520](https://github.com/traefik/traefik/pull/13520) @juliens)
- **[middleware]** Disable Zstd support in the gzhttp wrapper ([#13533](https://github.com/traefik/traefik/pull/13533) @kevinpollet)
- **[middleware]** Bump github.com/klauspost/compress to v1.18.7 ([#13587](https://github.com/traefik/traefik/pull/13587) @mmatur)
- **[middleware]** Fix {url} placeholder in customErrors middleware now includes correct scheme ([#13320](https://github.com/traefik/traefik/pull/13320) @AnouarMohamed)
- **[middleware]** Avoid deprecated table.maxn in the rate limiter Lua script ([#13825](https://github.com/traefik/traefik/pull/13825) @lazerg)
- **[middleware]** Fix broken flush, hijack, and deadlines in wrapped ResponseWriters ([#14082](https://github.com/traefik/traefik/pull/14082) @Neffi42)
- **[middleware]** Bump github.com/andybalholm/brotli to v1.2.7 ([#14137](https://github.com/traefik/traefik/pull/14137) @albe2669)
- **[middleware]** Accept uppercase Q weight in compress Accept-Encoding parsing ([#14153](https://github.com/traefik/traefik/pull/14153) @locker95)
- **[middleware]** Bump github.com/vulcand/oxy to v2.3.2 ([#14241](https://github.com/traefik/traefik/pull/14241) @ldez)
- **[middleware]** Bump github.com/klauspost/compress to v1.20.4 ([#14254](https://github.com/traefik/traefik/pull/14254) @Neffi42)
- **[middleware]** Limit Brotli writer memory in the Compress middleware ([#14324](https://github.com/traefik/traefik/pull/14324) @rtribotte)
- **[middleware, authentication]** Add error on basic auth build if users is empty ([#13195](https://github.com/traefik/traefik/pull/13195) @rtribotte)
- **[middleware, authentication]** Fix x-forwarded-port in forward-auth ([#13344](https://github.com/traefik/traefik/pull/13344) @juliens)
- **[middleware, authentication]** Fix auth singleflight key collision ([#13572](https://github.com/traefik/traefik/pull/13572) @mmatur)
- **[middleware, authentication]** Bump github.com/containous/go-http-auth to b975dcaa8c48 ([#13636](https://github.com/traefik/traefik/pull/13636) @kevinpollet)
- **[middleware, authentication]** Prevent user enumeration through the basic auth singleflight key ([#13816](https://github.com/traefik/traefik/pull/13816) @sdelicata)
- **[middleware, authentication, k8s/crd, k8s, k8s/ingress-nginx]** Resolve secret references when building middlewares ([#14083](https://github.com/traefik/traefik/pull/14083) @sdelicata)
- **[middleware, k8s/crd]** Add missing ErrorRequestHeaders field to CRDs ([#13498](https://github.com/traefik/traefik/pull/13498) @kevinpollet)
- **[middleware, k8s/gatewayapi]** Fix Gateway API redirect missing statuses ([#13360](https://github.com/traefik/traefik/pull/13360) @AnatoleLucet)
- **[middleware, k8s/gatewayapi]** Fix request scheme derivation when Gateway API RequestRedirect omits scheme ([#13347](https://github.com/traefik/traefik/pull/13347) @gndz07)
- **[middleware, k8s/gatewayapi]** Fix Host header not being modified by RequestHeaderModifier ([#12805](https://github.com/traefik/traefik/pull/12805) @mihuross)
- **[middleware, k8s/ingress-nginx]** Add app-root middleware with nginx variable interpolation ([#13398](https://github.com/traefik/traefik/pull/13398) @dfeinblatt)
- **[middleware, k8s/ingress-nginx]** Support the ^~ location modifier in ingress-nginx server-snippet ([#13904](https://github.com/traefik/traefik/pull/13904) @ArchitDewan)
- **[middleware, performance]** Limit zstd encoder memory in the Compress middleware ([#14167](https://github.com/traefik/traefik/pull/14167) @juliens)
- **[otel]** Bump go.opentelemetry.io/otel to v1.44.0 ([#13478](https://github.com/traefik/traefik/pull/13478) @rtribotte)
- **[otel]** Bump otlploggrpc and otlploghttp to v0.22.0 ([#13931](https://github.com/traefik/traefik/pull/13931) @kevinpollet)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlptrace to v1.46.0 ([#13932](https://github.com/traefik/traefik/pull/13932) @kevinpollet)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlpmetric to v1.46.0 ([#13933](https://github.com/traefik/traefik/pull/13933) @kevinpollet)
- **[otel]** Bump go.opentelemetry.io/otel/sdk/log to v1.47.0 ([#14315](https://github.com/traefik/traefik/pull/14315) @amazon7737)
- **[otel]** Bump go.opentelemetry.io/otel to v1.47.0 ([#14316](https://github.com/traefik/traefik/pull/14316) @kevinpollet)
- **[plugins]** Fix deterministic randomness in WASM plugins ([#14107](https://github.com/traefik/traefik/pull/14107) @yugfletcher)
- **[plugins]** Bump github.com/traefik/yaegi to v0.16.3 ([#14231](https://github.com/traefik/traefik/pull/14231) @juliens)
- **[rules]** Fix consistency between HostSNI(*) and Host(*) ([#13460](https://github.com/traefik/traefik/pull/13460) @juliens)
- **[rules]** Ignore negated matchers when parsing rule domains ([#13863](https://github.com/traefik/traefik/pull/13863) @rtribotte)
- **[server]** Bump github.com/bytedance/sonic to v1.15.1 ([#13254](https://github.com/traefik/traefik/pull/13254) @kevinpollet)
- **[server]** Move snicheck to ctx instead of simulated routing ([#13214](https://github.com/traefik/traefik/pull/13214) @juliens)
- **[server]** Bump golang.org/x/net to v0.55.0 ([#13251](https://github.com/traefik/traefik/pull/13251) @kevinpollet)
- **[server]** Bump golang.org/x/crypto to v0.52.0 ([#13276](https://github.com/traefik/traefik/pull/13276) @rtribotte)
- **[server]** Bump to github.com/pires/go-proxyproto v0.12.0 ([#13313](https://github.com/traefik/traefik/pull/13313) @timschumi)
- **[server]** Configurable max request header size ([#13353](https://github.com/traefik/traefik/pull/13353) @juliens)
- **[server]** Add an option to remove request headers with underscores ([#13262](https://github.com/traefik/traefik/pull/13262) @youkoulayley)
- **[server]** Defer the CONNECT payload until the backend accepts the tunnel ([#13542](https://github.com/traefik/traefik/pull/13542) @sdelicata)
- **[server]** Discard CONNECT body in forwardauth and reject CONNECT requests with fast proxy ([#13543](https://github.com/traefik/traefik/pull/13543) @sdelicata)
- **[server]** Bump google.golang.org/grpc to v1.82.1 ([#13551](https://github.com/traefik/traefik/pull/13551) @piscue)
- **[server]** Do not add back CONNECT requests to the pool ([#13556](https://github.com/traefik/traefik/pull/13556) @kevinpollet)
- **[server]** Add an entry point option to handle request headers with aliasing names ([#13720](https://github.com/traefik/traefik/pull/13720) @rtribotte)
- **[server]** Build the configuration copy once per change ([#13746](https://github.com/traefik/traefik/pull/13746) @jspdown)
- **[server]** Bump github.com/quic-go/quic-go to v0.62.0 ([#13807](https://github.com/traefik/traefik/pull/13807) @Nelwhix)
- **[server]** Do not forward h2c upgrade headers to the backend ([#13797](https://github.com/traefik/traefik/pull/13797) @sdelicata)
- **[server]** Deny request with an opaque request target ([#13796](https://github.com/traefik/traefik/pull/13796) @sdelicata)
- **[server]** Do not forward request trailer values to the backend ([#13822](https://github.com/traefik/traefik/pull/13822) @rtribotte)
- **[server]** Silence encoded characters warning when some are disallowed ([#13470](https://github.com/traefik/traefik/pull/13470) @Adel-Ayoub)
- **[server]** Bump golang.org/x/crypto to v0.57.0 ([#13930](https://github.com/traefik/traefik/pull/13930) @kevinpollet)
- **[server]** Ensure that the request TLS state is always set ([#13985](https://github.com/traefik/traefik/pull/13985) @rtribotte)
- **[server]** Reject CONNECT requests regardless of HTTP version ([#14031](https://github.com/traefik/traefik/pull/14031) @juliens)
- **[server]** Reject CONNECT method before reaching the muxer ([#14050](https://github.com/traefik/traefik/pull/14050) @juliens)
- **[server]** Add an entry point option to limit the number of request header values ([#14111](https://github.com/traefik/traefik/pull/14111) @juliens)
- **[server]** Fix backend connection leak for NTLM and Kerberos authentication ([#14144](https://github.com/traefik/traefik/pull/14144) @juliens)
- **[server]** Add global default for aliasHeadersStrategy ([#13919](https://github.com/traefik/traefik/pull/13919) @nikolas-sapa)
- **[server]** Bump golang.org/x/net to v0.62.0 ([#14176](https://github.com/traefik/traefik/pull/14176) @kevinpollet)
- **[server]** Validate HTTP Host matcher values ([#13571](https://github.com/traefik/traefik/pull/13571) @Milad93R)
- **[server]** Resolve dot-segments and empty segments with path parameters ([#14188](https://github.com/traefik/traefik/pull/14188) @Neffi42)
- **[server]** Bump golang.org/x/crypto to v0.59.0 ([#14271](https://github.com/traefik/traefik/pull/14271) @kevinpollet)
- **[server, fastproxy]** Fix FastProxy backend connection leak for NTLM and Kerberos ([#14158](https://github.com/traefik/traefik/pull/14158) @juliens)
- **[server, grpc]** Add regression test for gRPC bidirectional streams ([#14037](https://github.com/traefik/traefik/pull/14037) @ozenyunus35)
- **[service]** Dedicate a sticky transport per ServersTransport ([#13838](https://github.com/traefik/traefik/pull/13838) @sdelicata)
- **[service]** Isolate preauthenticated NTLM and Kerberos backend connections ([#13902](https://github.com/traefik/traefik/pull/13902) @kevinpollet)
- **[service]** Fix the second server selection bias in the P2C load balancer ([#13644](https://github.com/traefik/traefik/pull/13644) @lazerg)
- **[service]** Fix SPIFFE configuration for the TCP servers transport ([#14200](https://github.com/traefik/traefik/pull/14200) @simpleqt)
- **[tcp]** Detect TCP connection reset on read when the error is wrapped ([#14046](https://github.com/traefik/traefik/pull/14046) @noakky)
- **[tcp, udp]** Reject negative weights in TCP and UDP weighted services ([#13749](https://github.com/traefik/traefik/pull/13749) @rtribotte)
- **[tls]** Compute resolved tlsOptions after applying models ([#13291](https://github.com/traefik/traefik/pull/13291) @rtribotte)
- **[tls]** Fix snicheck with keepalive ([#13305](https://github.com/traefik/traefik/pull/13305) @juliens)
- **[tls]** Fix routers with same host, different tlsoptions on different entryPoint ([#13329](https://github.com/traefik/traefik/pull/13329) @juliens)
- **[tls]** Fix snicheck for routers with no hosts ([#13333](https://github.com/traefik/traefik/pull/13333) @rtribotte)
- **[tls]** Fix nondeterministic TLS certificate selection on shared SAN ([#13348](https://github.com/traefik/traefik/pull/13348) @rtribotte)
- **[tls]** Add an option to disable the fallback to the default TLS options ([#13639](https://github.com/traefik/traefik/pull/13639) @rtribotte)
- **[tls]** Redact duplicate TLS certificates in provider merge logs ([#13548](https://github.com/traefik/traefik/pull/13548) @xsergos)
- **[tls]** Detect TLS options conflicts on hosts with a trailing dot ([#14192](https://github.com/traefik/traefik/pull/14192) @juliens)
- **[tracing]** Bump github.com/DataDog/dd-trace-go/v2 to 2.8.1 ([#13530](https://github.com/traefik/traefik/pull/13530) @kevinpollet)
- **[udp]** Copy UDP datagrams into right-sized buffers before queuing ([#13941](https://github.com/traefik/traefik/pull/13941) @rtribotte)
- **[websocket]** Fix connection upgrades when backend server is using h2c scheme ([#12967](https://github.com/traefik/traefik/pull/12967) @stffabi)
- **[webui]** Bump react-router and jsdom ([#13301](https://github.com/traefik/traefik/pull/13301) @gndz07)
- **[webui]** Bump axios to v1.17.0 ([#13299](https://github.com/traefik/traefik/pull/13299) @gndz07)
- **[webui]** Bump axios to v1.18.0 ([#13380](https://github.com/traefik/traefik/pull/13380) @gndz07)
- **[webui]** Fix displayed number on details pages ([#13779](https://github.com/traefik/traefik/pull/13779) @gndz07)
- **[webui]** Bump react-router to v7 and vite to v8 ([#13794](https://github.com/traefik/traefik/pull/13794) @gndz07)
- **[webui, tcp]** Fix TCP router service resolution in dashboard flow diagram ([#13155](https://github.com/traefik/traefik/pull/13155) @aliamerj)
- Bump etcd client modules to v3.5.33 ([#13756](https://github.com/traefik/traefik/pull/13756) @mmatur)
- Bump golang.org/x dependencies ([#13699](https://github.com/traefik/traefik/pull/13699) @mmatur)
- Bump golang.org/x/net to v0.60.0 ([#14048](https://github.com/traefik/traefik/pull/14048) @kevinpollet)
- Bump golang.org/x/text to v0.40.0 and golang.org/x/net v0.57.0 ([#13574](https://github.com/traefik/traefik/pull/13574) @mmatur)
- Fix build with GOPROXY=direct ([#12724](https://github.com/traefik/traefik/pull/12724) @mehrdadbn9)

**Documentation:**
- **[accesslogs]** Clarify OriginStatus and DownstreamStatus in access logs documentation ([#13609](https://github.com/traefik/traefik/pull/13609) @rtribotte)
- **[accesslogs]** Clarify that USR1 only reopens the access log file ([#13955](https://github.com/traefik/traefik/pull/13955) @rtribotte)
- **[accesslogs]** Clarify access log buffering behavior ([#13510](https://github.com/traefik/traefik/pull/13510) @amazon7737)
- **[accesslogs]** Remove nonexistent access log fields ([#14255](https://github.com/traefik/traefik/pull/14255) @kunalvirwal)
- **[accesslogs]** Document entryPointName, trace_id and span_id JSON access log fields ([#14302](https://github.com/traefik/traefik/pull/14302) @kunalvirwal)
- **[api]** Fix doubled word in API/dashboard reference docs ([#13663](https://github.com/traefik/traefik/pull/13663) @tokiospeed)
- **[docker]** Remove :ro from docker.sock ([#12656](https://github.com/traefik/traefik/pull/12656) @bluepuma77)
- **[docker]** Update Docker Basic guide to use Traefik v3.7 ([#14141](https://github.com/traefik/traefik/pull/14141) @Saku0512)
- **[docker, consul, ecs]** docs: fix dead anchors across provider reference pages ([#13867](https://github.com/traefik/traefik/pull/13867) @simpleqt)
- **[file]** Replace generated File routing reference page ([#13170](https://github.com/traefik/traefik/pull/13170) @xxsheddy)
- **[k8s]** Document new chart behavior on Gateway API ([#13167](https://github.com/traefik/traefik/pull/13167) @mloiseleur)
- **[k8s]** Align Helm chart documented values with chart v41 ([#13366](https://github.com/traefik/traefik/pull/13366) @mloiseleur)
- **[k8s]** Align certificateRef and indicate ports ([#13473](https://github.com/traefik/traefik/pull/13473) @veenoise)
- **[k8s]** Update redirections block reference in basic.md ([#13723](https://github.com/traefik/traefik/pull/13723) @Larzenegger)
- **[k8s]** Fix formatting in Kubernetes setup guide ([#13742](https://github.com/traefik/traefik/pull/13742) @stefkiourk)
- **[k8s]** Add warning about Ingress API frozen state ([#13783](https://github.com/traefik/traefik/pull/13783) @jnoordsij)
- **[k8s]** Remove namespace reference for providers.kubernetesGateway.labelSelector ([#13790](https://github.com/traefik/traefik/pull/13790) @jnoordsij)
- **[k8s]** docs: fix two dead in-page anchors in reference pages ([#13868](https://github.com/traefik/traefik/pull/13868) @simpleqt)
- **[k8s]** Clarify nativeLB load balancing behavior in Kubernetes reference docs ([#13358](https://github.com/traefik/traefik/pull/13358) @zarko-a)
- **[k8s]** Document the safeNaming impact on cross-provider references ([#13768](https://github.com/traefik/traefik/pull/13768) @lazerg)
- **[k8s/crd]** Fix typo in accesslogs field name ([#13177](https://github.com/traefik/traefik/pull/13177) @PlayMTL)
- **[k8s/crd]** Fix broken CRD reference links in IngressRoute page ([#13375](https://github.com/traefik/traefik/pull/13375) @s3onghyun)
- **[k8s/crd]** Fix duplicated options table in ServersTransport CRD reference ([#13518](https://github.com/traefik/traefik/pull/13518) @rachana5)
- **[k8s/crd]** Fix broken redirect for the Kubernetes CRD reference docs ([#13811](https://github.com/traefik/traefik/pull/13811) @thev1ndu)
- **[k8s/crd]** Fix broken Kubernetes CRD definitions links in CRD reference pages ([#14047](https://github.com/traefik/traefik/pull/14047) @SatvikMishra08)
- **[k8s/crd]** Add Failover TraefikService to the list affected by safeNaming ([#14262](https://github.com/traefik/traefik/pull/14262) @NEwa-05)
- **[k8s/gatewayapi]** Update Helm chart values link for Kubernetes Gateway ([#13063](https://github.com/traefik/traefik/pull/13063) @0054)
- **[k8s/gatewayapi]** Remove experimental note for Gateway API/TLSRoute documentation ([#13392](https://github.com/traefik/traefik/pull/13392) @jnoordsij)
- **[k8s/gatewayapi]** Document Gateway API generated service names change in the migration guide ([#13541](https://github.com/traefik/traefik/pull/13541) @rtribotte)
- **[k8s/gatewayapi]** Clarify v3.7.10 migration guide for Gateway API 1.6.1 ([#13628](https://github.com/traefik/traefik/pull/13628) @rtribotte)
- **[k8s/gatewayapi]** Document the Experimental Channel CRDs requirement of the Kubernetes Gateway provider ([#13634](https://github.com/traefik/traefik/pull/13634) @rtribotte)
- **[k8s/gatewayapi]** Fix broken links in the Gateway API routing page ([#14072](https://github.com/traefik/traefik/pull/14072) @Neffi42)
- **[k8s/gatewayapi]** Bump Gateway API minimal version to v1.7.0 in v3.8.0 migration guide ([#14190](https://github.com/traefik/traefik/pull/14190) @jnoordsij)
- **[k8s/gatewayapi]** Clarify multi-tenancy isolation and document the Traefik Operator ([#14317](https://github.com/traefik/traefik/pull/14317) @nmengin)
- **[k8s/ingress-nginx]** Surface the Ingress status race condition during NGINX coexistence ([#13205](https://github.com/traefik/traefik/pull/13205) @emilevauge)
- **[k8s/ingress-nginx]** Add nginx.ingress.kubernetes.io/enable-global-auth to the list of supported annotations ([#13219](https://github.com/traefik/traefik/pull/13219) @filip2mac)
- **[k8s/ingress-nginx]** Capitalize NGINX in kubernetesIngressNGINX ([#13236](https://github.com/traefik/traefik/pull/13236) @smellems)
- **[k8s/ingress-nginx]** Add Kubernetes Ingress NGINX to the providers list ([#13372](https://github.com/traefik/traefik/pull/13372) @nmengin)
- **[k8s/ingress-nginx]** Fix typo in nginx annotation proxy-buffer-numbers ([#13545](https://github.com/traefik/traefik/pull/13545) @fischerman)
- **[k8s/ingress-nginx]** Clarify auth-url/rewrite-target interaction on ingress-nginx provider ([#13607](https://github.com/traefik/traefik/pull/13607) @gndz07)
- **[k8s/ingress-nginx]** Docs: Update supported server snippet directives ([#13687](https://github.com/traefik/traefik/pull/13687) @rtsui-mk)
- **[k8s/ingress-nginx]** Document that rewrite is supported in configuration-snippet ([#14070](https://github.com/traefik/traefik/pull/14070) @bingtang9)
- **[k8s/ingress-nginx]** List missing ingress-nginx annotations as unsupported ([#14163](https://github.com/traefik/traefik/pull/14163) @lazerg)
- **[metrics]** Fix TOML examples and StatsD defaults in metrics reference ([#13991](https://github.com/traefik/traefik/pull/13991) @ZainnQureshii)
- **[middleware]** Service-level Middleware Documentation ([#12577](https://github.com/traefik/traefik/pull/12577) @xxsheddy)
- **[middleware]** Remove whitespace in HTML tag ([#13160](https://github.com/traefik/traefik/pull/13160) @marbon87)
- **[middleware]** Clarify entryPoint middleware reference format ([#13364](https://github.com/traefik/traefik/pull/13364) @mloiseleur)
- **[middleware]** Clarify buffering middleware defaults ([#13401](https://github.com/traefik/traefik/pull/13401) @amazon7737)
- **[middleware]** Add rejectStatusCode to the ipAllowList middleware configuration example ([#13664](https://github.com/traefik/traefik/pull/13664) @amazon7737)
- **[middleware]** Mark the errors middleware service option as required ([#13684](https://github.com/traefik/traefik/pull/13684) @lazerg)
- **[middleware]** Use a Secret for basicAuth in the Chain middleware Kubernetes example ([#14143](https://github.com/traefik/traefik/pull/14143) @lazerg)
- **[middleware]** Fix grammar in observability and InFlightReq pages ([#14209](https://github.com/traefik/traefik/pull/14209) @m-shahi)
- **[middleware, authentication, k8s/ingress-nginx]** Clarify intentional auth-response-headers gating and absence of stripping incoming X-Forwarded-* headers ([#13342](https://github.com/traefik/traefik/pull/13342) @rtribotte)
- **[middleware, k8s/gatewayapi]** Fix Gateway API conformance report and CRS ruleset links ([#14253](https://github.com/traefik/traefik/pull/14253) @sarankumar1325)
- **[plugins]** Fix typos in plugin type error and documentation ([#14186](https://github.com/traefik/traefik/pull/14186) @sarankumar1325)
- **[rules]** Fix syntax notes in routing rule documentation ([#13501](https://github.com/traefik/traefik/pull/13501) @stevenlele)
- **[security]** Add HTTP/2 header memory exhaustion security documentation ([#13381](https://github.com/traefik/traefik/pull/13381) @emilevauge)
- **[security]** Document the security threat model and settled security decisions ([#13740](https://github.com/traefik/traefik/pull/13740) @emilevauge)
- **[security]** Document the coordinated disclosure embargo for security reports ([#13982](https://github.com/traefik/traefik/pull/13982) @emilevauge)
- **[security]** Fix typo in the Request Path page ([#14036](https://github.com/traefik/traefik/pull/14036) @SethFalco)
- **[security]** Point security announcements to GitHub advisories ([#14099](https://github.com/traefik/traefik/pull/14099) @nmengin)
- **[server]** Fix misleading trailer comments in header strategy handlers ([#13938](https://github.com/traefik/traefik/pull/13938) @AleksaMCode)
- **[service]** Service-level Middleware Documentation ([#13095](https://github.com/traefik/traefik/pull/13095) @nmengin)
- **[service]** Fix incorrect maxIdleConnsPerHost default in ServersTransport reference docs ([#13519](https://github.com/traefik/traefik/pull/13519) @rachana5)
- **[service]** Clarify ServersTransport behavior for the errors middleware in Kubernetes ([#13531](https://github.com/traefik/traefik/pull/13531) @lazerg)
- **[tcp]** Fix 'allows to configure' grammar in TCP ServersTransport ([#13894](https://github.com/traefik/traefik/pull/13894) @fng713)
- **[tls]** Document the TLS options conflict resolution ([#13640](https://github.com/traefik/traefik/pull/13640) @rtribotte)
- **[tls]** Clarify router TLS replaces entrypoint TLS ([#13630](https://github.com/traefik/traefik/pull/13630) @sornapudisuresh)
- Add @LBF38 as a current maintainer ([#13225](https://github.com/traefik/traefik/pull/13225) @emilevauge)
- Add @amazon7737 as a current maintainer ([#13450](https://github.com/traefik/traefik/pull/13450) @emilevauge)
- Add @nandorKollar as a current maintainer ([#13451](https://github.com/traefik/traefik/pull/13451) @emilevauge)
- Add a migration note for CONNECT requests ([#13554](https://github.com/traefik/traefik/pull/13554) @kevinpollet)
- Add ingressClassName to Kubernetes CRD provider migration guide ([#13248](https://github.com/traefik/traefik/pull/13248) @kevinpollet)
- Add the documentation style guide to the Contributing section ([#14061](https://github.com/traefik/traefik/pull/14061) @rachana5)
- Add v3.7 to supported version docs ([#13118](https://github.com/traefik/traefik/pull/13118) @jnoordsij)
- Add version to the dot-segments migration note ([#14248](https://github.com/traefik/traefik/pull/14248) @kevinpollet)
- Adds documentations on maxHeaderBytes ([#13363](https://github.com/traefik/traefik/pull/13363) @juliens)
- Document Redis keyspace notifications requirement ([#13691](https://github.com/traefik/traefik/pull/13691) @omkar619-dev)
- Fix 'allow to match' grammar in TCP HostSNI rules ([#13895](https://github.com/traefik/traefik/pull/13895) @fng713)
- Fix Docker Hub link in README ([#14198](https://github.com/traefik/traefik/pull/14198) @GUOZIJAN)
- Fix X-Forwarded-Prefix documentation for dashboard redirection ([#13472](https://github.com/traefik/traefik/pull/13472) @kevinpollet)
- Fix broken anchor links to Restrict the Scope of Service Discovery ([#14056](https://github.com/traefik/traefik/pull/14056) @SatvikMishra08)
- Fix broken anchors in providers overview, SPIFFE and v3 migration docs ([#14027](https://github.com/traefik/traefik/pull/14027) @SatvikMishra08)
- Fix case-sensitive option anchors ([#13924](https://github.com/traefik/traefik/pull/13924) @simpleqt)
- Fix ceritificate typo in SPIFFE test comments ([#14001](https://github.com/traefik/traefik/pull/14001) @GhostCoder6969)
- Fix changelog v2.11.51 ([#13430](https://github.com/traefik/traefik/pull/13430) @mmatur)
- Fix dead and redirecting external links ([#14139](https://github.com/traefik/traefik/pull/14139) @rachana5)
- Fix grammar in TLS, TCP service, and routing reference docs ([#13461](https://github.com/traefik/traefik/pull/13461) @almightymoon)
- Fix inaccuracies in reference documentation ([#13304](https://github.com/traefik/traefik/pull/13304) @xxsheddy)
- Fix some function names in comments ([#13443](https://github.com/traefik/traefik/pull/13443) @blackflytech)
- Fix the end anchor in the single-test example ([#13898](https://github.com/traefik/traefik/pull/13898) @amazon7737)
- Fix v3.7.11 migration guide ([#13730](https://github.com/traefik/traefik/pull/13730) @gndz07)
- Fix version in migration guide ([#13434](https://github.com/traefik/traefik/pull/13434) @kevinpollet)
- Move AI assistance disclosure to the pull request description ([#14194](https://github.com/traefik/traefik/pull/14194) @Neffi42)
- Move Jean-Baptiste Doumenjou and Mathieu Lonjaret to past maintainers ([#13736](https://github.com/traefik/traefik/pull/13736) @emilevauge)
- Polish grammar in migration guides ([#13174](https://github.com/traefik/traefik/pull/13174) @quyentonndbs)
- Reduce SECURITY.md to a pointer to the security documentation ([#13732](https://github.com/traefik/traefik/pull/13732) @emilevauge)
- Remove redundant period in README ([#14068](https://github.com/traefik/traefik/pull/14068) @mxmrnn)
- Remove retired Go Report Card badge ([#13637](https://github.com/traefik/traefik/pull/13637) @yardenshoham)
- Restore the systemd socket activation documentation ([#13701](https://github.com/traefik/traefik/pull/13701) @lazerg)
- Tell scanning agents to read the security policy and decisions pages ([#13753](https://github.com/traefik/traefik/pull/13753) @emilevauge)
- Update download and GitHub star counts ([#14193](https://github.com/traefik/traefik/pull/14193) @tomatokoolaid)
- Update end of support dates ([#13712](https://github.com/traefik/traefik/pull/13712) @nmengin)
- Update version support policy starting with v3.6 ([#13627](https://github.com/traefik/traefik/pull/13627) @nmengin)

### v3.7.20 - 2026-11-23
Source: https://github.com/traefik/traefik/releases/tag/v3.7.20

**CVE fixed:**
- Advisory [GHSA-3rh5-223h-cpwr](https://github.com/traefik/traefik/security/advisories/GHSA-3rh5-223h-cpwr)
- Advisory [GHSA-42x2-976f-ph52](https://github.com/traefik/traefik/security/advisories/GHSA-42x2-976f-ph52)
- Advisory [GHSA-9657-c2gv-wjpj](https://github.com/traefik/traefik/security/advisories/GHSA-9657-c2gv-wjpj)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.7.0 ([#14343](https://github.com/traefik/traefik/pull/14343) @ldez)
- **[acme, tls]** Keep the OCSP staple cache janitor alive ([#14257](https://github.com/traefik/traefik/pull/14257) @rtribotte)
- **[docker, docker/swarm, http, k8s/knative]** Redact static provider fields ([#14305](https://github.com/traefik/traefik/pull/14305) @jspdown)
- **[k8s]** Split YAML test fixtures on CRLF document separators ([#13866](https://github.com/traefik/traefik/pull/13866) @masharma2004)
- **[k8s/ingress-nginx]** Apply the upstream vhost after the auth middleware ([#13787](https://github.com/traefik/traefik/pull/13787) @SaiPisey2)
- **[logs]** Redact the static plugin provider configuration ([#14304](https://github.com/traefik/traefik/pull/14304) @jspdown)
- **[middleware]** Limit Brotli writer memory in the Compress middleware ([#14324](https://github.com/traefik/traefik/pull/14324) @rtribotte)
- **[middleware, k8s/ingress-nginx]** Support the ^~ location modifier in ingress-nginx server-snippet ([#13904](https://github.com/traefik/traefik/pull/13904) @ArchitDewan)
- **[otel]** Bump go.opentelemetry.io/otel/sdk/log to v1.47.0 ([#14315](https://github.com/traefik/traefik/pull/14315) @amazon7737)
- **[otel]** Bump go.opentelemetry.io/otel to v1.47.0 ([#14316](https://github.com/traefik/traefik/pull/14316) @kevinpollet)
- **[tls]** Detect TLS options conflicts on hosts with a trailing dot ([#14192](https://github.com/traefik/traefik/pull/14192) @juliens)

**Documentation:**
- **[accesslogs]** Document entryPointName, trace_id and span_id JSON access log fields ([#14302](https://github.com/traefik/traefik/pull/14302) @kunalvirwal)
- **[k8s/crd]** Add Failover TraefikService to the list affected by safeNaming ([#14262](https://github.com/traefik/traefik/pull/14262) @NEwa-05)
- **[middleware, k8s/gatewayapi]** Fix Gateway API conformance report and CRS ruleset links ([#14253](https://github.com/traefik/traefik/pull/14253) @sarankumar1325)

### v2.11.64 - 2026-11-23
Source: https://github.com/traefik/traefik/releases/tag/v2.11.64

**CVE fixed:**
- Advisory [GHSA-9657-c2gv-wjpj](https://github.com/traefik/traefik/security/advisories/GHSA-9657-c2gv-wjpj)

**Bug fixes:**
- **[logs]** Redact the static plugin provider configuration ([#14304](https://github.com/traefik/traefik/pull/14304) @jspdown)
- **[otel]** Bump go.opentelemetry.io/otel to v1.47.0 ([#14316](https://github.com/traefik/traefik/pull/14316) @kevinpollet)
- **[tls]** Detect TLS options conflicts on hosts with a trailing dot ([#14192](https://github.com/traefik/traefik/pull/14192) @juliens)

### v3.8.0-rc.3 (pre-release) - 2026-11-13
Source: https://github.com/traefik/traefik/releases/tag/v3.8.0-rc.3

**Enhancement:**
- **[plugins]** Add Yaegi v2 as an experimental runtime for plugins ([#14276](https://github.com/traefik/traefik/pull/14276) @juliens)

**Bug fixes:**
- **[http3]** Bump github.com/quic-go/quic-go to v0.65.0 ([#14258](https://github.com/traefik/traefik/pull/14258) @amazon7737)
- **[middleware]** Bump github.com/klauspost/compress to v1.20.4 ([#14254](https://github.com/traefik/traefik/pull/14254) @Neffi42)
- **[server]** Bump golang.org/x/crypto to v0.59.0 ([#14271](https://github.com/traefik/traefik/pull/14271) @kevinpollet)

**Documentation:**
- **[accesslogs]** Remove nonexistent access log fields ([#14255](https://github.com/traefik/traefik/pull/14255) @kunalvirwal)
- **[metrics]** Fix TOML examples and StatsD defaults in metrics reference ([#13991](https://github.com/traefik/traefik/pull/13991) @ZainnQureshii)

### v3.7.19 - 2026-11-13
Source: https://github.com/traefik/traefik/releases/tag/v3.7.19

**Bug fixes:**
- **[http3]** Bump github.com/quic-go/quic-go to v0.65.0 ([#14258](https://github.com/traefik/traefik/pull/14258) @amazon7737)
- **[middleware]** Bump github.com/klauspost/compress to v1.20.4 ([#14254](https://github.com/traefik/traefik/pull/14254) @Neffi42)
- **[server]** Bump golang.org/x/crypto to v0.59.0 ([#14271](https://github.com/traefik/traefik/pull/14271) @kevinpollet)

**Documentation:**
- **[accesslogs]** Remove nonexistent access log fields ([#14255](https://github.com/traefik/traefik/pull/14255) @kunalvirwal)
- **[metrics]** Fix TOML examples and StatsD defaults in metrics reference ([#13991](https://github.com/traefik/traefik/pull/13991) @ZainnQureshii)

### v2.11.63 - 2026-11-13
Source: https://github.com/traefik/traefik/releases/tag/v2.11.63

**Bug fixes:**
- **[middleware]** Bump github.com/klauspost/compress to v1.20.4 ([#14254](https://github.com/traefik/traefik/pull/14254) @Neffi42)
- **[server]** Bump golang.org/x/crypto to v0.59.0 ([#14271](https://github.com/traefik/traefik/pull/14271) @kevinpollet)

### v3.8.0-rc.2 (pre-release) - 2026-11-10
Source: https://github.com/traefik/traefik/releases/tag/v3.8.0-rc.2

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v380).

**CVE fixed:**
- Advisory [GHSA-ccgh-9g52-6vwg](https://github.com/traefik/traefik/security/advisories/GHSA-ccgh-9g52-6vwg)
- Advisory [GHSA-cp28-5662-543f](https://github.com/traefik/traefik/security/advisories/GHSA-cp28-5662-543f)
- Advisory [GHSA-p956-6gvv-mxqp](https://github.com/traefik/traefik/security/advisories/GHSA-p956-6gvv-mxqp)
- Advisory [GHSA-x5pf-cqh3-2gv8](https://github.com/traefik/traefik/security/advisories/GHSA-x5pf-cqh3-2gv8)
- Advisory [GHSA-rr42-h8r2-f28g](https://github.com/traefik/traefik/security/advisories/GHSA-rr42-h8r2-f28g)

**Bug fixes:**
- **[authentication]** Limit BasicAuth password length ([#14168](https://github.com/traefik/traefik/pull/14168) @Neffi42)
- **[authentication]** Support connection-bound authentication schemes in Proxy-Authorization ([#14203](https://github.com/traefik/traefik/pull/14203) @Neffi42)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.7.0 ([#14204](https://github.com/traefik/traefik/pull/14204) @rtribotte)
- **[k8s/gatewayapi]** Keep Gateway InsecureFrontendValidationMode condition owned by Traefik ([#14217](https://github.com/traefik/traefik/pull/14217) @colinlabs)
- **[k8s/ingress-nginx]** Apply host-less auth-tls annotations to the default TLS option ([#14224](https://github.com/traefik/traefik/pull/14224) @rtribotte)
- **[k8s/ingress-nginx]** Apply Ingress NGINX CORS before the redirect annotations ([#14093](https://github.com/traefik/traefik/pull/14093) @lazerg)
- **[k8s/ingress-nginx]** Fix Ssl-Client-* headers when Ingresses share a host ([#14160](https://github.com/traefik/traefik/pull/14160) @Neffi42)
- **[k8s/knative]** Bump knative.dev/pkg to v0.0.0-20261102011501-7b6dcbbe4ea4 ([#14220](https://github.com/traefik/traefik/pull/14220) @kevinpollet)
- **[middleware]** Accept uppercase Q weight in compress Accept-Encoding parsing ([#14153](https://github.com/traefik/traefik/pull/14153) @locker95)
- **[middleware]** Bump github.com/vulcand/oxy to v2.3.2 ([#14241](https://github.com/traefik/traefik/pull/14241) @ldez)
- **[middleware, performance]** Limit zstd encoder memory in the Compress middleware ([#14167](https://github.com/traefik/traefik/pull/14167) @juliens)
- **[plugins]** Fix deterministic randomness in WASM plugins ([#14107](https://github.com/traefik/traefik/pull/14107) @yugfletcher)
- **[plugins]** Bump github.com/traefik/yaegi to v0.16.3 ([#14231](https://github.com/traefik/traefik/pull/14231) @juliens)
- **[server]** Validate HTTP Host matcher values ([#13571](https://github.com/traefik/traefik/pull/13571) @Milad93R)
- **[server]** Resolve dot-segments and empty segments with path parameters ([#14188](https://github.com/traefik/traefik/pull/14188) @Neffi42)
- **[server, grpc]** Add regression test for gRPC bidirectional streams ([#14037](https://github.com/traefik/traefik/pull/14037) @ozenyunus35)
- **[service]** Fix SPIFFE configuration for the TCP servers transport ([#14200](https://github.com/traefik/traefik/pull/14200) @simpleqt)
- **[tcp]** Detect TCP connection reset on read when the error is wrapped ([#14046](https://github.com/traefik/traefik/pull/14046) @noakky)

**Documentation:**
- **[k8s/gatewayapi]** Bump Gateway API minimal version to v1.7.0 in v3.8.0 migration guide ([#14190](https://github.com/traefik/traefik/pull/14190) @jnoordsij)
- **[k8s/ingress-nginx]** List missing ingress-nginx annotations as unsupported ([#14163](https://github.com/traefik/traefik/pull/14163) @lazerg)
- **[middleware]** Use a Secret for basicAuth in the Chain middleware Kubernetes example ([#14143](https://github.com/traefik/traefik/pull/14143) @lazerg)
- **[middleware]** Fix grammar in observability and InFlightReq pages ([#14209](https://github.com/traefik/traefik/pull/14209) @m-shahi)
- **[plugins]** Fix typos in plugin type error and documentation ([#14186](https://github.com/traefik/traefik/pull/14186) @sarankumar1325)
- Add version to the dot-segments migration note ([#14248](https://github.com/traefik/traefik/pull/14248) @kevinpollet)
- Fix broken anchors in providers overview, SPIFFE and v3 migration docs ([#14027](https://github.com/traefik/traefik/pull/14027) @SatvikMishra08)
- Fix dead and redirecting external links ([#14139](https://github.com/traefik/traefik/pull/14139) @rachana5)
- Fix Docker Hub link in README ([#14198](https://github.com/traefik/traefik/pull/14198) @GUOZIJAN)
- Move AI assistance disclosure to the pull request description ([#14194](https://github.com/traefik/traefik/pull/14194) @Neffi42)
- Update download and GitHub star counts ([#14193](https://github.com/traefik/traefik/pull/14193) @tomatokoolaid)

### v3.7.18 - 2026-11-10
Source: https://github.com/traefik/traefik/releases/tag/v3.7.18

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3718).

**CVE fixed:**
- Advisory [GHSA-ccgh-9g52-6vwg](https://github.com/traefik/traefik/security/advisories/GHSA-ccgh-9g52-6vwg)
- Advisory [GHSA-cp28-5662-543f](https://github.com/traefik/traefik/security/advisories/GHSA-cp28-5662-543f)
- Advisory [GHSA-p956-6gvv-mxqp](https://github.com/traefik/traefik/security/advisories/GHSA-p956-6gvv-mxqp)
- Advisory [GHSA-x5pf-cqh3-2gv8](https://github.com/traefik/traefik/security/advisories/GHSA-x5pf-cqh3-2gv8)
- Advisory [GHSA-rr42-h8r2-f28g](https://github.com/traefik/traefik/security/advisories/GHSA-rr42-h8r2-f28g)

**Bug fixes:**
- **[authentication]** Limit BasicAuth password length ([#14168](https://github.com/traefik/traefik/pull/14168) @Neffi42)
- **[authentication]** Support connection-bound authentication schemes in Proxy-Authorization ([#14203](https://github.com/traefik/traefik/pull/14203) @Neffi42)
- **[k8s/ingress-nginx]** Apply host-less auth-tls annotations to the default TLS option ([#14224](https://github.com/traefik/traefik/pull/14224) @rtribotte)
- **[k8s/ingress-nginx]** Apply Ingress NGINX CORS before the redirect annotations ([#14093](https://github.com/traefik/traefik/pull/14093) @lazerg)
- **[k8s/ingress-nginx]** Fix Ssl-Client-* headers when Ingresses share a host ([#14160](https://github.com/traefik/traefik/pull/14160) @Neffi42)
- **[k8s/knative]** Bump knative.dev/pkg to v0.0.0-20261102011501-7b6dcbbe4ea4 ([#14220](https://github.com/traefik/traefik/pull/14220) @kevinpollet)
- **[middleware]** Accept uppercase Q weight in compress Accept-Encoding parsing ([#14153](https://github.com/traefik/traefik/pull/14153) @locker95)
- **[middleware]** Bump github.com/vulcand/oxy to v2.3.2 ([#14241](https://github.com/traefik/traefik/pull/14241) @ldez)
- **[middleware, performance]** Limit zstd encoder memory in the Compress middleware ([#14167](https://github.com/traefik/traefik/pull/14167) @juliens)
- **[plugins]** Fix deterministic randomness in WASM plugins ([#14107](https://github.com/traefik/traefik/pull/14107) @yugfletcher)
- **[plugins]** Bump github.com/traefik/yaegi to v0.16.3 ([#14231](https://github.com/traefik/traefik/pull/14231) @juliens)
- **[server]** Validate HTTP Host matcher values ([#13571](https://github.com/traefik/traefik/pull/13571) @Milad93R)
- **[server]** Resolve dot-segments and empty segments with path parameters ([#14188](https://github.com/traefik/traefik/pull/14188) @Neffi42)
- **[server, grpc]** Add regression test for gRPC bidirectional streams ([#14037](https://github.com/traefik/traefik/pull/14037) @ozenyunus35)
- **[service]** Fix SPIFFE configuration for the TCP servers transport ([#14200](https://github.com/traefik/traefik/pull/14200) @simpleqt)
- **[tcp]** Detect TCP connection reset on read when the error is wrapped ([#14046](https://github.com/traefik/traefik/pull/14046) @noakky)

**Documentation:**
- **[k8s/ingress-nginx]** List missing ingress-nginx annotations as unsupported ([#14163](https://github.com/traefik/traefik/pull/14163) @lazerg)
- **[middleware]** Use a Secret for basicAuth in the Chain middleware Kubernetes example ([#14143](https://github.com/traefik/traefik/pull/14143) @lazerg)
- **[middleware]** Fix grammar in observability and InFlightReq pages ([#14209](https://github.com/traefik/traefik/pull/14209) @m-shahi)
- **[plugins]** Fix typos in plugin type error and documentation ([#14186](https://github.com/traefik/traefik/pull/14186) @sarankumar1325)
- Add version to the dot-segments migration note ([#14248](https://github.com/traefik/traefik/pull/14248) @kevinpollet)
- Fix Docker Hub link in README ([#14198](https://github.com/traefik/traefik/pull/14198) @GUOZIJAN)
- Fix broken anchors in providers overview, SPIFFE and v3 migration docs ([#14027](https://github.com/traefik/traefik/pull/14027) @SatvikMishra08)
- Fix dead and redirecting external links ([#14139](https://github.com/traefik/traefik/pull/14139) @rachana5)
- Move AI assistance disclosure to the pull request description ([#14194](https://github.com/traefik/traefik/pull/14194) @Neffi42)
- Update download and GitHub star counts ([#14193](https://github.com/traefik/traefik/pull/14193) @tomatokoolaid)

### v2.11.62 - 2026-11-10
Source: https://github.com/traefik/traefik/releases/tag/v2.11.62

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21162).

**CVE fixed:**
- Advisory [GHSA-cp28-5662-543f](https://github.com/traefik/traefik/security/advisories/GHSA-cp28-5662-543f)
- Advisory [GHSA-p956-6gvv-mxqp](https://github.com/traefik/traefik/security/advisories/GHSA-p956-6gvv-mxqp)
- Advisory [GHSA-rr42-h8r2-f28g](https://github.com/traefik/traefik/security/advisories/GHSA-rr42-h8r2-f28g)

**Bug fixes:**
- **[authentication]** Limit BasicAuth password length ([#14168](https://github.com/traefik/traefik/pull/14168) @Neffi42)
- **[authentication]** Support connection-bound authentication schemes in Proxy-Authorization ([#14203](https://github.com/traefik/traefik/pull/14203) @Neffi42)
- **[plugins]** Bump github.com/traefik/yaegi to v0.16.3 ([#14231](https://github.com/traefik/traefik/pull/14231) @juliens)
- **[server]** Resolve dot-segments and empty segments with path parameters ([#14188](https://github.com/traefik/traefik/pull/14188) @Neffi42)

### v3.8.0-rc.1 (pre-release) - 2026-10-30
Source: https://github.com/traefik/traefik/releases/tag/v3.8.0-rc.1

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.8/migrate/v3/#v380).

**Enhancement:**
- **[acme]** Add reusePrivateKey option ([#13004](https://github.com/traefik/traefik/pull/13004) @ldez)
- **[docker, k8s/ingress, middleware, k8s/crd, k8s/gatewayapi]** Add per router responding timeouts ([#13537](https://github.com/traefik/traefik/pull/13537) @sdelicata)
- **[k8s]** Strip managedFields in informers ([#13396](https://github.com/traefik/traefik/pull/13396) @kevinpollet)
- **[k8s, k8s/gatewayapi]** Support BackendTLSPolicy for TLSRoute ([#13332](https://github.com/traefik/traefik/pull/13332) @kevinpollet)
- **[k8s, nomad]** Remove redundant provider config hashing ([#13446](https://github.com/traefik/traefik/pull/13446) @kevinpollet)
- **[k8s/crd]** Add new forwarding timeouts in ServersTransport ([#12716](https://github.com/traefik/traefik/pull/12716) @LBF38)
- **[k8s/crd]** Resolve urn:k8s:configmap: in a plugin configuration ([#14118](https://github.com/traefik/traefik/pull/14118) @emilevauge)
- **[k8s/gatewayapi]** Add Gateway API ListenerSet (GEP-1713) support ([#12909](https://github.com/traefik/traefik/pull/12909) @mydoomfr)
- **[k8s/gatewayapi]** Add GatewayClass option ([#14029](https://github.com/traefik/traefik/pull/14029) @kevinpollet)
- **[k8s/gatewayapi]** Consume TCPRoute through its v1 version and drop Gateway API v1.5.x support ([#13626](https://github.com/traefik/traefik/pull/13626) @rtribotte)
- **[k8s/gatewayapi]** Isolate the Kubernetes Gateway API listeners ([#13738](https://github.com/traefik/traefik/pull/13738) @rtribotte)
- **[k8s/gatewayapi]** Support Backend TLS policy for gRPC backends ([#13265](https://github.com/traefik/traefik/pull/13265) @KirylJazzSax)
- **[k8s/gatewayapi]** Support ClusterTrustBundle CA certificate references ([#13410](https://github.com/traefik/traefik/pull/13410) @aliamerj)
- **[k8s/gatewayapi]** Support Gateway backend client certificate ([#14119](https://github.com/traefik/traefik/pull/14119) @nmengin)
- **[k8s/gatewayapi]** Support Gateway client certificate validation ([#14129](https://github.com/traefik/traefik/pull/14129) @gndz07)
- **[k8s/gatewayapi]** Support HTTPRoute backendRequest timeout ([#14130](https://github.com/traefik/traefik/pull/14130) @rtribotte)
- **[k8s/gatewayapi]** Support HTTPRoute RequestMirror filter ([#14123](https://github.com/traefik/traefik/pull/14123) @juliens)
- **[k8s/gatewayapi]** Support HTTPRoute retry ([#14127](https://github.com/traefik/traefik/pull/14127) @Neffi42)
- **[k8s/gatewayapi]** Update Gateway API statuses once routing config is built ([#13327](https://github.com/traefik/traefik/pull/13327) @AnatoleLucet)
- **[k8s/ingress]** Add reportNodeInternalIPs option to report node internal IPs in Ingress status ([#12920](https://github.com/traefik/traefik/pull/12920) @qwerty8811)
- **[k8s/ingress]** Optimize loadService calls for multiple paths sharing the same service host:port ([#13407](https://github.com/traefik/traefik/pull/13407) @nandorKollar)
- **[k8s/ingress-nginx]** Add disableHTTPEntryPoint option ([#13354](https://github.com/traefik/traefik/pull/13354) @sinashahoveisi)
- **[metrics]** Add QUERY to the recognized HTTP methods for metrics labeling ([#13667](https://github.com/traefik/traefik/pull/13667) @Nelwhix)
- **[middleware]** Add a tap middleware ([#13962](https://github.com/traefik/traefik/pull/13962) @emilevauge)
- **[middleware]** Expose disableRequestBuffer and disableResponseBuffer for buffering middleware ([#13029](https://github.com/traefik/traefik/pull/13029) @zalbiraw)
- **[middleware]** Supports configuring a minimum number of requests for circuit breaker ([#13459](https://github.com/traefik/traefik/pull/13459) @hanxiantao)
- **[middleware, k8s/gatewayapi]** Add Gateway API HTTPRoute CORS filter ([#13437](https://github.com/traefik/traefik/pull/13437) @AnatoleLucet)
- **[middleware, k8s/ingress-nginx]** Support nginx.ingress.kubernetes.io/limit-allowlist annotation ([#12918](https://github.com/traefik/traefik/pull/12918) @foxcool)
- **[middleware, service, k8s/ingress-nginx]** Add optional X-Forwarded-Scheme and X-Scheme headers in forwarded headers middleware ([#12914](https://github.com/traefik/traefik/pull/12914) @qwerty8811)
- **[otel]** Build OTel resource once ([#13923](https://github.com/traefik/traefik/pull/13923) @kasader)
- **[rules]** Support double wildcard in Host and HostSNI matchers ([#13882](https://github.com/traefik/traefik/pull/13882) @rtribotte)
- **[tls, service, k8s/gatewayapi]** Support TLS and Backend TLS Policy SAN validation ([#13249](https://github.com/traefik/traefik/pull/13249) @aliamerj)

**Bug fixes:**
- **[accesslogs]** Escape double quotes in quoted log fields ([#13180](https://github.com/traefik/traefik/pull/13180) @KaanSimsek)
- **[acme]** Bump github.com/go-acme/lego/v5 ([#13359](https://github.com/traefik/traefik/pull/13359) @juliens)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.3.1 ([#13547](https://github.com/traefik/traefik/pull/13547) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.4.1 ([#13759](https://github.com/traefik/traefik/pull/13759) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.1 ([#13929](https://github.com/traefik/traefik/pull/13929) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.2 ([#13952](https://github.com/traefik/traefik/pull/13952) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.6.0 ([#14166](https://github.com/traefik/traefik/pull/14166) @ldez)
- **[acme]** Bump github.com/go-jose/go-jose/v4 to v4.1.6 ([#14165](https://github.com/traefik/traefik/pull/14165) @Mheaus)
- **[acme]** Bump software.sslmate.com/src/go-pkcs12 to v0.7.3 ([#13477](https://github.com/traefik/traefik/pull/13477) @rtribotte)
- **[acme]** Close the newly created ACME storage file on Windows ([#13860](https://github.com/traefik/traefik/pull/13860) @datrixlab)
- **[acme]** Disable recursive nss propagation by default for DNS challenge ([#13830](https://github.com/traefik/traefik/pull/13830) @rtribotte)
- **[acme]** Do not require recursive nameservers propagation by default for the DNS-01 challenge ([#13710](https://github.com/traefik/traefik/pull/13710) @amazon7737)
- **[acme, logs]** Bump github.com/go-acme/lego/v5 ([#13154](https://github.com/traefik/traefik/pull/13154) @ldez)
- **[acme, tls]** Ignore negated matchers when parsing rule domains ([#13725](https://github.com/traefik/traefik/pull/13725) @rtribotte)
- **[authentication, service]** Support NTLM and Kerberos authentication in ForwardAuth ([#14084](https://github.com/traefik/traefik/pull/14084) @juliens)
- **[authentication, service, k8s/ingress-nginx]** Support NTLM and Kerberos in ForwardAuth and ingress-nginx auth-url ([#14091](https://github.com/traefik/traefik/pull/14091) @juliens)
- **[consulcatalog, nomad]** Build a collision-free item key in the Consul Catalog and Nomad providers ([#13741](https://github.com/traefik/traefik/pull/13741) @rtribotte)
- **[docker]** Bump github.com/docker/cli to v29.8.1 ([#13934](https://github.com/traefik/traefik/pull/13934) @kevinpollet)
- **[docker, ecs]** Migrate to github.com/moby/moby modules ([#12672](https://github.com/traefik/traefik/pull/12672) @thaJeztah)
- **[docker, ecs]** Migrate to github.com/moby/moby modules ([#13053](https://github.com/traefik/traefik/pull/13053) @mmatur)
- **[fastproxy]** Add a non-regression test for CR/LF in FastProxy request headers ([#13642](https://github.com/traefik/traefik/pull/13642) @mturac)
- **[fastproxy]** Bump github.com/valyala/fasthttp to v1.73.0 ([#13769](https://github.com/traefik/traefik/pull/13769) @mmatur)
- **[fastproxy]** Fix concurrent buffer reads on upgraded connections ([#14023](https://github.com/traefik/traefik/pull/14023) @juliens)
- **[fastproxy]** Isolate NTLM and Negotiate backend connections in FastProxy ([#13914](https://github.com/traefik/traefik/pull/13914) @kevinpollet)
- **[fastproxy]** Reject out-of-range status codes from backends when using FastProxy ([#13635](https://github.com/traefik/traefik/pull/13635) @gndz07)
- **[file]** Improve file provider behavior regarding dangling symlinks ([#12449](https://github.com/traefik/traefik/pull/12449) @fh-yuxiao-zeng)
- **[file]** Include the filename in file provider configuration errors ([#13527](https://github.com/traefik/traefik/pull/13527) @lazerg)
- **[healthcheck, cli]** Fix the default address of partially configured internal entry points ([#13939](https://github.com/traefik/traefik/pull/13939) @amazon7737)
- **[http3]** Apply read timeout, idle timeout, and max header bytes for HTTP/3 ([#13717](https://github.com/traefik/traefik/pull/13717) @gndz07)
- **[http3]** Bump github.com/quic-go/quic-go to v0.59.1 ([#13300](https://github.com/traefik/traefik/pull/13300) @rtribotte)
- **[http3]** Bump github.com/quic-go/quic-go to v0.61.0 ([#13688](https://github.com/traefik/traefik/pull/13688) @jnoordsij)
- **[http3]** Bump github.com/quic-go/quic-go to v0.64.1 ([#14132](https://github.com/traefik/traefik/pull/14132) @janpachol)
- **[http3]** Dedicate a transport per HTTP/3 client connection ([#13812](https://github.com/traefik/traefik/pull/13812) @sdelicata)
- **[k8s]** Detect EndpointSlice condition changes ([#13405](https://github.com/traefik/traefik/pull/13405) @kevinpollet)
- **[k8s]** Fix panic when endpointslice port value or name is nil ([#13481](https://github.com/traefik/traefik/pull/13481) @kevinpollet)
- **[k8s]** Fix typos in docs and an OCSP log message ([#13722](https://github.com/traefik/traefik/pull/13722) @MsfPablo)
- **[k8s]** Index Kubernetes EndpointSlice by service name ([#13395](https://github.com/traefik/traefik/pull/13395) @kevinpollet)
- **[k8s]** Sort endpointslices to keep backend IPs consistent across rebuilds ([#13406](https://github.com/traefik/traefik/pull/13406) @kevinpollet)
- **[k8s, k8s/gatewayapi]** Fix ExtensionRef filters on backendRefs to resolve against the HTTPRoute namespace ([#13462](https://github.com/traefik/traefik/pull/13462) @gndz07)
- **[k8s, k8s/ingress-nginx]** Fix ingress-nginx ssl passthrough status updates ([#13212](https://github.com/traefik/traefik/pull/13212) @nickmnt)
- **[k8s, k8s/ingress-nginx]** Fix redirect www host with a non-numeric port ([#13708](https://github.com/traefik/traefik/pull/13708) @mmatur)
- **[k8s/crd]** Add an option to restrict the namespace of the default TLS resources ([#13665](https://github.com/traefik/traefik/pull/13665) @rtribotte)
- **[k8s/crd]** Add safe naming option to avoid collisions for Kubernetes CRD provider ([#13689](https://github.com/traefik/traefik/pull/13689) @gndz07)
- **[k8s/crd]** Allow observability metadata on child routers ([#14018](https://github.com/traefik/traefik/pull/14018) @bunnysayzz)
- **[k8s/crd]** Fix cross-namespace service reference check in Kubernetes CRD provider ([#13573](https://github.com/traefik/traefik/pull/13573) @gndz07)
- **[k8s/crd]** Fix cross-provider ref check for Kubernetes CRD provider ([#13121](https://github.com/traefik/traefik/pull/13121) @rtribotte)
- **[k8s/crd]** Fix cross-provider ref check for TCP ServersTransport in Kubernetes CRD provider ([#13458](https://github.com/traefik/traefik/pull/13458) @gndz07)
- **[k8s/crd]** Name failover generated services after the referenced Kubernetes Service ([#13677](https://github.com/traefik/traefik/pull/13677) @rtribotte)
- **[k8s/crd]** Prevent generated name collisions in the Kubernetes CRD provider ([#13656](https://github.com/traefik/traefik/pull/13656) @rtribotte)
- **[k8s/crd]** Remove cross-provider sanitization for Kubernetes service loading ([#13087](https://github.com/traefik/traefik/pull/13087) @rtribotte)
- **[k8s/crd]** Scope generated Kubernetes Service names to their parent in the CRD provider ([#13668](https://github.com/traefik/traefik/pull/13668) @rtribotte)
- **[k8s/crd, k8s]** Fix safeNaming test missing read & timeout ([#13752](https://github.com/traefik/traefik/pull/13752) @gndz07)
- **[k8s/gatewayapi]** Add missing Gateway API features in conformance tests ([#13356](https://github.com/traefik/traefik/pull/13356) @AnatoleLucet)
- **[k8s/gatewayapi]** Allow configuring gateways ([#13819](https://github.com/traefik/traefik/pull/13819) @kevinpollet)
- **[k8s/gatewayapi]** Avoid collisions for Gateway API services names ([#13367](https://github.com/traefik/traefik/pull/13367) @rtribotte)
- **[k8s/gatewayapi]** Avoid router name collisions in Kubernetes Gateway API provider ([#13580](https://github.com/traefik/traefik/pull/13580) @gndz07)
- **[k8s/gatewayapi]** Bump github.com/moby/spdystream to v0.5.1 ([#13252](https://github.com/traefik/traefik/pull/13252) @kevinpollet)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.1 ([#13589](https://github.com/traefik/traefik/pull/13589) @rtribotte)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.2 ([#13984](https://github.com/traefik/traefik/pull/13984) @kevinpollet)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.3 ([#14017](https://github.com/traefik/traefik/pull/14017) @rtribotte)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.7.0-rc.3 ([#14125](https://github.com/traefik/traefik/pull/14125) @Neffi42)
- **[k8s/gatewayapi]** Change default values and expose configuration for Kubernetes client QPS and Burst ([#13277](https://github.com/traefik/traefik/pull/13277) @kevinpollet)
- **[k8s/gatewayapi]** Default HTTPRoute backend scheme to HTTP when no appProtocol ([#13935](https://github.com/traefik/traefik/pull/13935) @Tyagiquamar)
- **[k8s/gatewayapi]** Do not create the Gateway API routers a previous one shadows ([#13946](https://github.com/traefik/traefik/pull/13946) @rtribotte)
- **[k8s/gatewayapi]** Do not let TLSRoute routers shadow TCPRoute routers ([#13953](https://github.com/traefik/traefik/pull/13953) @rtribotte)
- **[k8s/gatewayapi]** Escape exact gRPC method matches ([#13201](https://github.com/traefik/traefik/pull/13201) @nickmnt)
- **[k8s/gatewayapi]** Fix BackendTLSPolicy status update ([#13306](https://github.com/traefik/traefik/pull/13306) @AnatoleLucet)
- **[k8s/gatewayapi]** Fix Gateway API conformance suite setup with the containerd image store ([#14089](https://github.com/traefik/traefik/pull/14089) @Neffi42)
- **[k8s/gatewayapi]** Fix Gateway API router rules ([#13645](https://github.com/traefik/traefik/pull/13645) @rtribotte)
- **[k8s/gatewayapi]** Fix HTTP/GRPC routes conflict ([#13421](https://github.com/traefik/traefik/pull/13421) @AnatoleLucet)
- **[k8s/gatewayapi]** Fix TLSRoute router name collision across listeners sharing an entry point ([#13959](https://github.com/traefik/traefik/pull/13959) @rtribotte)
- **[k8s/gatewayapi]** Ignore other gateways parentRefs and update route parent statuses only for managed gateways ([#13397](https://github.com/traefik/traefik/pull/13397) @rtribotte)
- **[k8s/gatewayapi]** Preserve encoded path segments in Gateway API URLRewrite and RequestRedirect ([#13641](https://github.com/traefik/traefik/pull/13641) @gndz07)
- **[k8s/gatewayapi]** Preserve Gateway status conditions owned by other controllers ([#14128](https://github.com/traefik/traefik/pull/14128) @Neffi42)
- **[k8s/gatewayapi]** Reject cross-provider references with backendRefs.namespace ([#13322](https://github.com/traefik/traefik/pull/13322) @youkoulayley)
- **[k8s/gatewayapi]** Report the BackendTLSPolicy ancestor in the namespace of its Gateway ([#13964](https://github.com/traefik/traefik/pull/13964) @rtribotte)
- **[k8s/gatewayapi]** Report the GRPCRoute and TLSRoute BackendTLSPolicy ancestors in the namespace of their Gateway ([#13966](https://github.com/traefik/traefik/pull/13966) @rtribotte)
- **[k8s/gatewayapi]** Stable sort Gateways to keep the TLS certificate order stable ([#13911](https://github.com/traefik/traefik/pull/13911) @rl-io)
- **[k8s/ingress]** Avoid ingress path matcher injection and backport 11d251415 ([#13227](https://github.com/traefik/traefik/pull/13227) @rtribotte)
- **[k8s/ingress]** Enforce crossProviderNamespace for Kubernetes Ingress service middleware ([#13670](https://github.com/traefik/traefik/pull/13670) @gndz07)
- **[k8s/ingress, k8s/crd, k8s/gatewayapi]** Add CrossProviderNamespaces option  ([#13094](https://github.com/traefik/traefik/pull/13094) @rtribotte)
- **[k8s/ingress-nginx]** Add ipAllowListStrategy option for allowlist/whitelist annotations ([#12932](https://github.com/traefik/traefik/pull/12932) @mathieuherbert)
- **[k8s/ingress-nginx]** Apply auth, custom-headers, custom errors and ssl-redirect to ingress default backend ([#13575](https://github.com/traefik/traefik/pull/13575) @rtribotte)
- **[k8s/ingress-nginx]** Apply auth-tls client authentication to the whole host ([#14057](https://github.com/traefik/traefik/pull/14057) @juliens)
- **[k8s/ingress-nginx]** Avoid creating a TLS router for the ssl-passthrough default backend ([#13992](https://github.com/traefik/traefik/pull/13992) @emilevauge)
- **[k8s/ingress-nginx]** Avoid generated name collisions across namespaces in the ingress-nginx provider ([#14140](https://github.com/traefik/traefik/pull/14140) @Neffi42)
- **[k8s/ingress-nginx]** Build the ssl-passthrough HTTP route like any other ingress ([#13915](https://github.com/traefik/traefik/pull/13915) @rtribotte)
- **[k8s/ingress-nginx]** Clear Ssl-Client-* headers when no client certificate is present ([#13260](https://github.com/traefik/traefik/pull/13260) @gndz07)
- **[k8s/ingress-nginx]** Configure retry according to buffering configuration ([#13039](https://github.com/traefik/traefik/pull/13039) @rtribotte)
- **[k8s/ingress-nginx]** Create HTTP redirect router for ssl-passthrough with force-ssl-redirect ([#13457](https://github.com/traefik/traefik/pull/13457) @mmatur)
- **[k8s/ingress-nginx]** Dedupe client-auth TLS options across ingresses sharing a host for ingress-nginx provider ([#13638](https://github.com/traefik/traefik/pull/13638) @gndz07)
- **[k8s/ingress-nginx]** Do not normalize resource names in the ingress-nginx provider ([#13922](https://github.com/traefik/traefik/pull/13922) @kevinpollet)
- **[k8s/ingress-nginx]** Fix cross-namespace check on shared auth-tls-secret TLS options ([#14066](https://github.com/traefik/traefik/pull/14066) @juliens)
- **[k8s/ingress-nginx]** Fix force-ssl-redirect routing 418 when TLS is terminated upstream ([#13386](https://github.com/traefik/traefik/pull/13386) @carloslima)
- **[k8s/ingress-nginx]** Fix Ingress NGINX apply app-root when the Ingress declares no "/" path ([#13601](https://github.com/traefik/traefik/pull/13601) @josmo)
- **[k8s/ingress-nginx]** Fix redirect with use-regex in IngressNGINX provider ([#13476](https://github.com/traefik/traefik/pull/13476) @AmariahAK)
- **[k8s/ingress-nginx]** Fix regressions after refacto of the ingress-nginx provider ([#13086](https://github.com/traefik/traefik/pull/13086) @juliens)
- **[k8s/ingress-nginx]** Fix sticky cookie expiration per request ([#13496](https://github.com/traefik/traefik/pull/13496) @makaiver)
- **[k8s/ingress-nginx]** Fix the ingress-nginx cross-links between the routing and provider docs ([#13925](https://github.com/traefik/traefik/pull/13925) @simpleqt)
- **[k8s/ingress-nginx]** Fix TLS option name collision across namespaces in the ingress-nginx provider ([#13721](https://github.com/traefik/traefik/pull/13721) @gndz07)
- **[k8s/ingress-nginx]** Fix typo in default CORS allowed headers ([#13088](https://github.com/traefik/traefik/pull/13088) @mliang2)
- **[k8s/ingress-nginx]** Honor asDefault and exclude internal entrypoints from default selection for ingress-nginx provider ([#13629](https://github.com/traefik/traefik/pull/13629) @gndz07)
- **[k8s/ingress-nginx]** Make trailing capture group optional in ImplementationSpecific paths ([#13455](https://github.com/traefik/traefik/pull/13455) @mmatur)
- **[k8s/ingress-nginx]** Pass endpointslice fencing on ingress-nginx provider ([#13290](https://github.com/traefik/traefik/pull/13290) @Learloj)
- **[k8s/ingress-nginx]** Preserve leading dot in sticky session cookie Domain attribute ([#13456](https://github.com/traefik/traefik/pull/13456) @mmatur)
- **[k8s/ingress-nginx]** Remove Authorization header for basic and digest auth  ([#13631](https://github.com/traefik/traefik/pull/13631) @josmo)
- **[k8s/ingress-nginx]** Sanitize rewritten target on ingress-nginx provider ([#13506](https://github.com/traefik/traefik/pull/13506) @gndz07)
- **[k8s/ingress-nginx]** Set the Ssl-Client-* request headers on the Ingress-NGINX HTTP router ([#13912](https://github.com/traefik/traefik/pull/13912) @rtribotte)
- **[k8s/ingress-nginx]** Skip ingress when auth-secret resolution fails ([#13323](https://github.com/traefik/traefik/pull/13323) @gndz07)
- **[k8s/ingress-nginx]** Support wildcard origins in cors-allow-origin for the ingress-nginx provider ([#13726](https://github.com/traefik/traefik/pull/13726) @kimsehyoung)
- **[k8s/ingress-nginx]** Trim quotes from proxy_set_header header name ([#13203](https://github.com/traefik/traefik/pull/13203) @crisbal)
- **[kv]** Bump kvtools/redis to v1.2.1 ([#13403](https://github.com/traefik/traefik/pull/13403) @ldez)
- **[logs]** Remove unrelated error from nonexistent cert resolver log ([#13469](https://github.com/traefik/traefik/pull/13469) @ArthurHlt)
- **[logs, k8s/gatewayapi]** Lower user configuration error logs to debug ([#14159](https://github.com/traefik/traefik/pull/14159) @rtribotte)
- **[logs, metrics, tracing]** Bump go.opentelemetry.io/otel ([#13100](https://github.com/traefik/traefik/pull/13100) @juliens)
- **[logs, middleware]** Allow query parameters to be dropped from RequestPath in access log ([#13091](https://github.com/traefik/traefik/pull/13091) @calinelson)
- **[logs, middleware]** Set access log entry level and time before formatting the OTLP body ([#13767](https://github.com/traefik/traefik/pull/13767) @emilevauge)
- **[logs, middleware, k8s/crd]** Expose IngressRoute metadata in access logs ([#12985](https://github.com/traefik/traefik/pull/12985) @mmatur)
- **[logs, tls, k8s/crd]** Downgrade default TLS resources namespace mismatch log to warning ([#13780](https://github.com/traefik/traefik/pull/13780) @lazerg)
- **[metrics, otel]** Do not force explicit bucket histograms ([#13873](https://github.com/traefik/traefik/pull/13873) @mxab)
- **[middleware]** Avoid deprecated table.maxn in the rate limiter Lua script ([#13825](https://github.com/traefik/traefik/pull/13825) @lazerg)
- **[middleware]** Bump github.com/andybalholm/brotli to v1.2.7 ([#14137](https://github.com/traefik/traefik/pull/14137) @albe2669)
- **[middleware]** Bump github.com/klauspost/compress to v1.18.7 ([#13587](https://github.com/traefik/traefik/pull/13587) @mmatur)
- **[middleware]** Disable Zstd support in the gzhttp wrapper ([#13533](https://github.com/traefik/traefik/pull/13533) @kevinpollet)
- **[middleware]** Fix broken flush, hijack, and deadlines in wrapped ResponseWriters ([#14082](https://github.com/traefik/traefik/pull/14082) @Neffi42)
- **[middleware]** Fix CORS Max-Age set to 0 by default ([#13371](https://github.com/traefik/traefik/pull/13371) @AnatoleLucet)
- **[middleware]** Fix CORS wildcard when allow-credentials is true ([#13368](https://github.com/traefik/traefik/pull/13368) @AnatoleLucet)
- **[middleware]** Fix handle empty unknown-length bodies in mirroring ([#13399](https://github.com/traefik/traefik/pull/13399) @amazon7737)
- **[middleware]** Fix panic in retry middleware with Websockets ([#13520](https://github.com/traefik/traefik/pull/13520) @juliens)
- **[middleware]** Fix redis write timeout option configuration ([#13273](https://github.com/traefik/traefik/pull/13273) @bzyy1024)
- **[middleware]** Fix {url} placeholder in customErrors middleware now includes correct scheme ([#13320](https://github.com/traefik/traefik/pull/13320) @AnouarMohamed)
- **[middleware]** Reject requests with different paths after StripPrefix and StripPrefixRegex normalisation ([#13215](https://github.com/traefik/traefik/pull/13215) @rtribotte)
- **[middleware]** Sanitize replaced path in ReplacePathRegex middleware ([#13466](https://github.com/traefik/traefik/pull/13466) @kevinpollet)
- **[middleware, authentication]** Add error on basic auth build if users is empty ([#13195](https://github.com/traefik/traefik/pull/13195) @rtribotte)
- **[middleware, authentication]** Bump github.com/containous/go-http-auth to b975dcaa8c48 ([#13636](https://github.com/traefik/traefik/pull/13636) @kevinpollet)
- **[middleware, authentication]** Fix auth singleflight key collision ([#13572](https://github.com/traefik/traefik/pull/13572) @mmatur)
- **[middleware, authentication]** Fix x-forwarded-port in forward-auth ([#13344](https://github.com/traefik/traefik/pull/13344) @juliens)
- **[middleware, authentication]** Prevent user enumeration through the basic auth singleflight key ([#13816](https://github.com/traefik/traefik/pull/13816) @sdelicata)
- **[middleware, authentication, k8s/crd, k8s, k8s/ingress-nginx]** Resolve secret references when building middlewares ([#14083](https://github.com/traefik/traefik/pull/14083) @sdelicata)
- **[middleware, k8s/crd]** Add missing ErrorRequestHeaders field to CRDs ([#13498](https://github.com/traefik/traefik/pull/13498) @kevinpollet)
- **[middleware, k8s/gatewayapi]** Fix Gateway API redirect missing statuses ([#13360](https://github.com/traefik/traefik/pull/13360) @AnatoleLucet)
- **[middleware, k8s/gatewayapi]** Fix Host header not being modified by RequestHeaderModifier ([#12805](https://github.com/traefik/traefik/pull/12805) @mihuross)
- **[middleware, k8s/gatewayapi]** Fix request scheme derivation when Gateway API RequestRedirect omits scheme ([#13347](https://github.com/traefik/traefik/pull/13347) @gndz07)
- **[middleware, k8s/ingress-nginx]** Add app-root middleware with nginx variable interpolation ([#13398](https://github.com/traefik/traefik/pull/13398) @dfeinblatt)
- **[otel]** Bump go.opentelemetry.io/otel to v1.44.0 ([#13478](https://github.com/traefik/traefik/pull/13478) @rtribotte)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlpmetric to v1.46.0 ([#13933](https://github.com/traefik/traefik/pull/13933) @kevinpollet)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlptrace to v1.46.0 ([#13932](https://github.com/traefik/traefik/pull/13932) @kevinpollet)
- **[otel]** Bump otlploggrpc and otlploghttp to v0.22.0 ([#13931](https://github.com/traefik/traefik/pull/13931) @kevinpollet)
- **[rules]** Fix consistency between HostSNI(*) and Host(*) ([#13460](https://github.com/traefik/traefik/pull/13460) @juliens)
- **[rules]** Ignore negated matchers when parsing rule domains ([#13863](https://github.com/traefik/traefik/pull/13863) @rtribotte)
- **[server]** Add an entry point option to handle request headers with aliasing names ([#13720](https://github.com/traefik/traefik/pull/13720) @rtribotte)
- **[server]** Add an entry point option to limit the number of request header values ([#14111](https://github.com/traefik/traefik/pull/14111) @juliens)
- **[server]** Add an option to remove request headers with underscores ([#13262](https://github.com/traefik/traefik/pull/13262) @youkoulayley)
- **[server]** Add global default for aliasHeadersStrategy ([#13919](https://github.com/traefik/traefik/pull/13919) @nikolas-sapa)
- **[server]** Build the configuration copy once per change ([#13746](https://github.com/traefik/traefik/pull/13746) @jspdown)
- **[server]** Bump github.com/bytedance/sonic to v1.15.1 ([#13254](https://github.com/traefik/traefik/pull/13254) @kevinpollet)
- **[server]** Bump github.com/quic-go/quic-go to v0.62.0 ([#13807](https://github.com/traefik/traefik/pull/13807) @Nelwhix)
- **[server]** Bump golang.org/x/crypto to v0.52.0 ([#13276](https://github.com/traefik/traefik/pull/13276) @rtribotte)
- **[server]** Bump golang.org/x/crypto to v0.57.0 ([#13930](https://github.com/traefik/traefik/pull/13930) @kevinpollet)
- **[server]** Bump golang.org/x/net to v0.55.0 ([#13251](https://github.com/traefik/traefik/pull/13251) @kevinpollet)
- **[server]** Bump golang.org/x/net to v0.62.0 ([#14176](https://github.com/traefik/traefik/pull/14176) @kevinpollet)
- **[server]** Bump google.golang.org/grpc to v1.82.1 ([#13551](https://github.com/traefik/traefik/pull/13551) @piscue)
- **[server]** Bump to github.com/pires/go-proxyproto v0.12.0 ([#13313](https://github.com/traefik/traefik/pull/13313) @timschumi)
- **[server]** Configurable max request header size ([#13353](https://github.com/traefik/traefik/pull/13353) @juliens)
- **[server]** Defer the CONNECT payload until the backend accepts the tunnel ([#13542](https://github.com/traefik/traefik/pull/13542) @sdelicata)
- **[server]** Deny request with an opaque request target ([#13796](https://github.com/traefik/traefik/pull/13796) @sdelicata)
- **[server]** Discard CONNECT body in forwardauth and reject CONNECT requests with fast proxy ([#13543](https://github.com/traefik/traefik/pull/13543) @sdelicata)
- **[server]** Do not add back CONNECT requests to the pool ([#13556](https://github.com/traefik/traefik/pull/13556) @kevinpollet)
- **[server]** Do not forward h2c upgrade headers to the backend ([#13797](https://github.com/traefik/traefik/pull/13797) @sdelicata)
- **[server]** Do not forward request trailer values to the backend ([#13822](https://github.com/traefik/traefik/pull/13822) @rtribotte)
- **[server]** Ensure that the request TLS state is always set ([#13985](https://github.com/traefik/traefik/pull/13985) @rtribotte)
- **[server]** Fix backend connection leak for NTLM and Kerberos authentication ([#14144](https://github.com/traefik/traefik/pull/14144) @juliens)
- **[server]** Move snicheck to ctx instead of simulated routing ([#13214](https://github.com/traefik/traefik/pull/13214) @juliens)
- **[server]** Reject CONNECT method before reaching the muxer ([#14050](https://github.com/traefik/traefik/pull/14050) @juliens)
- **[server]** Reject CONNECT requests regardless of HTTP version ([#14031](https://github.com/traefik/traefik/pull/14031) @juliens)
- **[server]** Silence encoded characters warning when some are disallowed ([#13470](https://github.com/traefik/traefik/pull/13470) @Adel-Ayoub)
- **[server, fastproxy]** Fix FastProxy backend connection leak for NTLM and Kerberos ([#14158](https://github.com/traefik/traefik/pull/14158) @juliens)
- **[service]** Dedicate a sticky transport per ServersTransport ([#13838](https://github.com/traefik/traefik/pull/13838) @sdelicata)
- **[service]** Fix the second server selection bias in the P2C load balancer ([#13644](https://github.com/traefik/traefik/pull/13644) @lazerg)
- **[service]** Isolate preauthenticated NTLM and Kerberos backend connections ([#13902](https://github.com/traefik/traefik/pull/13902) @kevinpollet)
- **[tcp, udp]** Reject negative weights in TCP and UDP weighted services ([#13749](https://github.com/traefik/traefik/pull/13749) @rtribotte)
- **[tls]** Add an option to disable the fallback to the default TLS options ([#13639](https://github.com/traefik/traefik/pull/13639) @rtribotte)
- **[tls]** Compute resolved tlsOptions after applying models ([#13291](https://github.com/traefik/traefik/pull/13291) @rtribotte)
- **[tls]** Fix nondeterministic TLS certificate selection on shared SAN ([#13348](https://github.com/traefik/traefik/pull/13348) @rtribotte)
- **[tls]** Fix routers with same host, different tlsoptions on different entryPoint ([#13329](https://github.com/traefik/traefik/pull/13329) @juliens)
- **[tls]** Fix snicheck for routers with no hosts ([#13333](https://github.com/traefik/traefik/pull/13333) @rtribotte)
- **[tls]** Fix snicheck with keepalive ([#13305](https://github.com/traefik/traefik/pull/13305) @juliens)
- **[tls]** Redact duplicate TLS certificates in provider merge logs ([#13548](https://github.com/traefik/traefik/pull/13548) @xsergos)
- **[tracing]** Bump github.com/DataDog/dd-trace-go/v2 to 2.8.1 ([#13530](https://github.com/traefik/traefik/pull/13530) @kevinpollet)
- **[udp]** Copy UDP datagrams into right-sized buffers before queuing ([#13941](https://github.com/traefik/traefik/pull/13941) @rtribotte)
- **[websocket]** Fix connection upgrades when backend server is using h2c scheme ([#12967](https://github.com/traefik/traefik/pull/12967) @stffabi)
- **[webui]** Bump axios to v1.17.0 ([#13299](https://github.com/traefik/traefik/pull/13299) @gndz07)
- **[webui]** Bump axios to v1.18.0 ([#13380](https://github.com/traefik/traefik/pull/13380) @gndz07)
- **[webui]** Bump react-router and jsdom ([#13301](https://github.com/traefik/traefik/pull/13301) @gndz07)
- **[webui]** Bump react-router to v7 and vite to v8 ([#13794](https://github.com/traefik/traefik/pull/13794) @gndz07)
- **[webui]** Fix displayed number on details pages ([#13779](https://github.com/traefik/traefik/pull/13779) @gndz07)
- **[webui, tcp]** Fix TCP router service resolution in dashboard flow diagram ([#13155](https://github.com/traefik/traefik/pull/13155) @aliamerj)
- Bump etcd client modules to v3.5.33 ([#13756](https://github.com/traefik/traefik/pull/13756) @mmatur)
- Bump golang.org/x dependencies ([#13699](https://github.com/traefik/traefik/pull/13699) @mmatur)
- Bump golang.org/x/net to v0.60.0 ([#14048](https://github.com/traefik/traefik/pull/14048) @kevinpollet)
- Bump golang.org/x/text to v0.40.0 and golang.org/x/net v0.57.0 ([#13574](https://github.com/traefik/traefik/pull/13574) @mmatur)
- Fix build with GOPROXY=direct ([#12724](https://github.com/traefik/traefik/pull/12724) @mehrdadbn9)

**Documentation:**
- **[accesslogs]** Clarify access log buffering behavior ([#13510](https://github.com/traefik/traefik/pull/13510) @amazon7737)
- **[accesslogs]** Clarify OriginStatus and DownstreamStatus in access logs documentation ([#13609](https://github.com/traefik/traefik/pull/13609) @rtribotte)
- **[accesslogs]** Clarify that USR1 only reopens the access log file ([#13955](https://github.com/traefik/traefik/pull/13955) @rtribotte)
- **[api]** Fix doubled word in API/dashboard reference docs ([#13663](https://github.com/traefik/traefik/pull/13663) @latent-9)
- **[docker]** Remove :ro from docker.sock ([#12656](https://github.com/traefik/traefik/pull/12656) @bluepuma77)
- **[docker]** Update Docker Basic guide to use Traefik v3.7 ([#14141](https://github.com/traefik/traefik/pull/14141) @Saku0512)
- **[docker, consul, ecs]** docs: fix dead anchors across provider reference pages ([#13867](https://github.com/traefik/traefik/pull/13867) @simpleqt)
- **[file]** Replace generated File routing reference page ([#13170](https://github.com/traefik/traefik/pull/13170) @xxsheddy)
- **[k8s]** Add warning about Ingress API frozen state ([#13783](https://github.com/traefik/traefik/pull/13783) @jnoordsij)
- **[k8s]** Align certificateRef and indicate ports ([#13473](https://github.com/traefik/traefik/pull/13473) @veenoise)
- **[k8s]** Align Helm chart documented values with chart v41 ([#13366](https://github.com/traefik/traefik/pull/13366) @mloiseleur)
- **[k8s]** Clarify nativeLB load balancing behavior in Kubernetes reference docs ([#13358](https://github.com/traefik/traefik/pull/13358) @zarko-a)
- **[k8s]** docs: fix two dead in-page anchors in reference pages ([#13868](https://github.com/traefik/traefik/pull/13868) @simpleqt)
- **[k8s]** Document new chart behavior on Gateway API ([#13167](https://github.com/traefik/traefik/pull/13167) @mloiseleur)
- **[k8s]** Document the safeNaming impact on cross-provider references ([#13768](https://github.com/traefik/traefik/pull/13768) @lazerg)
- **[k8s]** Fix formatting in Kubernetes setup guide ([#13742](https://github.com/traefik/traefik/pull/13742) @stefkiourk)
- **[k8s]** Remove namespace reference for providers.kubernetesGateway.labelSelector ([#13790](https://github.com/traefik/traefik/pull/13790) @jnoordsij)
- **[k8s]** Update redirections block reference in basic.md ([#13723](https://github.com/traefik/traefik/pull/13723) @Larzenegger)
- **[k8s/crd]** Fix broken CRD reference links in IngressRoute page ([#13375](https://github.com/traefik/traefik/pull/13375) @s3onghyun)
- **[k8s/crd]** Fix broken Kubernetes CRD definitions links in CRD reference pages ([#14047](https://github.com/traefik/traefik/pull/14047) @SatvikMishra08)
- **[k8s/crd]** Fix broken redirect for the Kubernetes CRD reference docs ([#13811](https://github.com/traefik/traefik/pull/13811) @thev1ndu)
- **[k8s/crd]** Fix duplicated options table in ServersTransport CRD reference ([#13518](https://github.com/traefik/traefik/pull/13518) @rachana5)
- **[k8s/crd]** Fix typo in accesslogs field name ([#13177](https://github.com/traefik/traefik/pull/13177) @PlayMTL)
- **[k8s/gatewayapi]** Clarify v3.7.10 migration guide for Gateway API 1.6.1 ([#13628](https://github.com/traefik/traefik/pull/13628) @rtribotte)
- **[k8s/gatewayapi]** Document Gateway API generated service names change in the migration guide ([#13541](https://github.com/traefik/traefik/pull/13541) @rtribotte)
- **[k8s/gatewayapi]** Document the Experimental Channel CRDs requirement of the Kubernetes Gateway provider ([#13634](https://github.com/traefik/traefik/pull/13634) @rtribotte)
- **[k8s/gatewayapi]** Fix broken links in the Gateway API routing page ([#14072](https://github.com/traefik/traefik/pull/14072) @Neffi42)
- **[k8s/gatewayapi]** Remove experimental note for Gateway API/TLSRoute documentation ([#13392](https://github.com/traefik/traefik/pull/13392) @jnoordsij)
- **[k8s/gatewayapi]** Update Helm chart values link for Kubernetes Gateway ([#13063](https://github.com/traefik/traefik/pull/13063) @0054)
- **[k8s/ingress-nginx]** Add Kubernetes Ingress NGINX to the providers list ([#13372](https://github.com/traefik/traefik/pull/13372) @nmengin)
- **[k8s/ingress-nginx]** Add nginx.ingress.kubernetes.io/enable-global-auth to the list of supported annotations ([#13219](https://github.com/traefik/traefik/pull/13219) @filip2mac)
- **[k8s/ingress-nginx]** Capitalize NGINX in kubernetesIngressNGINX ([#13236](https://github.com/traefik/traefik/pull/13236) @smellems)
- **[k8s/ingress-nginx]** Clarify auth-url/rewrite-target interaction on ingress-nginx provider ([#13607](https://github.com/traefik/traefik/pull/13607) @gndz07)
- **[k8s/ingress-nginx]** Docs: Update supported server snippet directives ([#13687](https://github.com/traefik/traefik/pull/13687) @rtsui-mk)
- **[k8s/ingress-nginx]** Document that rewrite is supported in configuration-snippet ([#14070](https://github.com/traefik/traefik/pull/14070) @bingtang9)
- **[k8s/ingress-nginx]** Fix typo in nginx annotation proxy-buffer-numbers ([#13545](https://github.com/traefik/traefik/pull/13545) @fischerman)
- **[k8s/ingress-nginx]** Surface the Ingress status race condition during NGINX coexistence ([#13205](https://github.com/traefik/traefik/pull/13205) @emilevauge)
- **[middleware]** Add rejectStatusCode to the ipAllowList middleware configuration example ([#13664](https://github.com/traefik/traefik/pull/13664) @amazon7737)
- **[middleware]** Clarify buffering middleware defaults ([#13401](https://github.com/traefik/traefik/pull/13401) @amazon7737)
- **[middleware]** Clarify entryPoint middleware reference format ([#13364](https://github.com/traefik/traefik/pull/13364) @mloiseleur)
- **[middleware]** Mark the errors middleware service option as required ([#13684](https://github.com/traefik/traefik/pull/13684) @lazerg)
- **[middleware]** Remove whitespace in HTML tag ([#13160](https://github.com/traefik/traefik/pull/13160) @marbon87)
- **[middleware]** Service-level Middleware Documentation ([#12577](https://github.com/traefik/traefik/pull/12577) @xxsheddy)
- **[middleware, authentication, k8s/ingress-nginx]** Clarify intentional auth-response-headers gating and absence of stripping incoming X-Forwarded-* headers ([#13342](https://github.com/traefik/traefik/pull/13342) @rtribotte)
- **[rules]** Fix syntax notes in routing rule documentation ([#13501](https://github.com/traefik/traefik/pull/13501) @stevenlele)
- **[security]** Add HTTP/2 header memory exhaustion security documentation ([#13381](https://github.com/traefik/traefik/pull/13381) @emilevauge)
- **[security]** Document the coordinated disclosure embargo for security reports ([#13982](https://github.com/traefik/traefik/pull/13982) @emilevauge)
- **[security]** Document the security threat model and settled security decisions ([#13740](https://github.com/traefik/traefik/pull/13740) @emilevauge)
- **[security]** Fix typo in the Request Path page ([#14036](https://github.com/traefik/traefik/pull/14036) @SethFalco)
- **[security]** Point security announcements to GitHub advisories ([#14099](https://github.com/traefik/traefik/pull/14099) @nmengin)
- **[server]** Fix misleading trailer comments in header strategy handlers ([#13938](https://github.com/traefik/traefik/pull/13938) @AleksaMCode)
- **[service]** Clarify ServersTransport behavior for the errors middleware in Kubernetes ([#13531](https://github.com/traefik/traefik/pull/13531) @lazerg)
- **[service]** Fix incorrect maxIdleConnsPerHost default in ServersTransport reference docs ([#13519](https://github.com/traefik/traefik/pull/13519) @rachana5)
- **[service]** Service-level Middleware Documentation ([#13095](https://github.com/traefik/traefik/pull/13095) @nmengin)
- **[tcp]** Fix 'allows to configure' grammar in TCP ServersTransport ([#13894](https://github.com/traefik/traefik/pull/13894) @fng713)
- **[tls]** Clarify router TLS replaces entrypoint TLS ([#13630](https://github.com/traefik/traefik/pull/13630) @sornapudisuresh)
- **[tls]** Document the TLS options conflict resolution ([#13640](https://github.com/traefik/traefik/pull/13640) @rtribotte)
- Add @amazon7737 as a current maintainer ([#13450](https://github.com/traefik/traefik/pull/13450) @emilevauge)
- Add @LBF38 as a current maintainer ([#13225](https://github.com/traefik/traefik/pull/13225) @emilevauge)
- Add @nandorKollar as a current maintainer ([#13451](https://github.com/traefik/traefik/pull/13451) @emilevauge)
- Add a migration note for CONNECT requests ([#13554](https://github.com/traefik/traefik/pull/13554) @kevinpollet)
- Add ingressClassName to Kubernetes CRD provider migration guide ([#13248](https://github.com/traefik/traefik/pull/13248) @kevinpollet)
- Add the documentation style guide to the Contributing section ([#14061](https://github.com/traefik/traefik/pull/14061) @rachana5)
- Add v3.7 to supported version docs ([#13118](https://github.com/traefik/traefik/pull/13118) @jnoordsij)
- Adds documentations on maxHeaderBytes ([#13363](https://github.com/traefik/traefik/pull/13363) @juliens)
- Document Redis keyspace notifications requirement ([#13691](https://github.com/traefik/traefik/pull/13691) @omkar619-dev)
- Fix 'allow to match' grammar in TCP HostSNI rules ([#13895](https://github.com/traefik/traefik/pull/13895) @fng713)
- Fix broken anchor links to Restrict the Scope of Service Discovery ([#14056](https://github.com/traefik/traefik/pull/14056) @SatvikMishra08)
- Fix case-sensitive option anchors ([#13924](https://github.com/traefik/traefik/pull/13924) @simpleqt)
- Fix ceritificate typo in SPIFFE test comments ([#14001](https://github.com/traefik/traefik/pull/14001) @GhostCoder6969)
- Fix changelog v2.11.51 ([#13430](https://github.com/traefik/traefik/pull/13430) @mmatur)
- Fix grammar in TLS, TCP service, and routing reference docs ([#13461](https://github.com/traefik/traefik/pull/13461) @almightymoon)
- Fix inaccuracies in reference documentation ([#13304](https://github.com/traefik/traefik/pull/13304) @xxsheddy)
- Fix some function names in comments ([#13443](https://github.com/traefik/traefik/pull/13443) @blackflytech)
- Fix the end anchor in the single-test example ([#13898](https://github.com/traefik/traefik/pull/13898) @amazon7737)
- Fix v3.7.11 migration guide ([#13730](https://github.com/traefik/traefik/pull/13730) @gndz07)
- Fix version in migration guide ([#13434](https://github.com/traefik/traefik/pull/13434) @kevinpollet)
- Fix X-Forwarded-Prefix documentation for dashboard redirection ([#13472](https://github.com/traefik/traefik/pull/13472) @kevinpollet)
- Move Jean-Baptiste Doumenjou and Mathieu Lonjaret to past maintainers ([#13736](https://github.com/traefik/traefik/pull/13736) @emilevauge)
- Polish grammar in migration guides ([#13174](https://github.com/traefik/traefik/pull/13174) @quyentonndbs)
- Reduce SECURITY.md to a pointer to the security documentation ([#13732](https://github.com/traefik/traefik/pull/13732) @emilevauge)
- Remove redundant period in README ([#14068](https://github.com/traefik/traefik/pull/14068) @mxmrnn)
- Remove retired Go Report Card badge ([#13637](https://github.com/traefik/traefik/pull/13637) @yardenshoham)
- Restore the systemd socket activation documentation ([#13701](https://github.com/traefik/traefik/pull/13701) @lazerg)
- Tell scanning agents to read the security policy and decisions pages ([#13753](https://github.com/traefik/traefik/pull/13753) @emilevauge)
- Update end of support dates ([#13712](https://github.com/traefik/traefik/pull/13712) @nmengin)
- Update version support policy starting with v3.6 ([#13627](https://github.com/traefik/traefik/pull/13627) @nmengin)

### v3.7.17 - 2026-10-30
Source: https://github.com/traefik/traefik/releases/tag/v3.7.17

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3717).

**CVE fixed:**
- Advisory [GHSA-xv5x-242w-7hf7](https://github.com/traefik/traefik/security/advisories/GHSA-xv5x-242w-7hf7)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.6.0 ([#14166](https://github.com/traefik/traefik/pull/14166) @ldez)
- **[acme]** Bump github.com/go-jose/go-jose/v4 to v4.1.6 ([#14165](https://github.com/traefik/traefik/pull/14165) @Mheaus)
- **[http3]** Bump github.com/quic-go/quic-go to v0.64.1 ([#14132](https://github.com/traefik/traefik/pull/14132) @janpachol)
- **[k8s/gatewayapi]** Preserve Gateway status conditions owned by other controllers ([#14128](https://github.com/traefik/traefik/pull/14128) @Neffi42)
- **[k8s/ingress-nginx]** Avoid generated name collisions across namespaces in the ingress-nginx provider ([#14140](https://github.com/traefik/traefik/pull/14140) @Neffi42)
- **[logs, k8s/gatewayapi]** Lower user configuration error logs to debug ([#14159](https://github.com/traefik/traefik/pull/14159) @rtribotte)
- **[middleware]** Bump github.com/andybalholm/brotli to v1.2.7 ([#14137](https://github.com/traefik/traefik/pull/14137) @albe2669)
- **[middleware]** Fix broken flush, hijack, and deadlines in wrapped ResponseWriters ([#14082](https://github.com/traefik/traefik/pull/14082) @Neffi42)
- **[middleware, authentication, k8s/crd, k8s, k8s/ingress-nginx]** Resolve secret references when building middlewares ([#14083](https://github.com/traefik/traefik/pull/14083) @sdelicata)
- **[server]** Add an entry point option to limit the number of request header values ([#14111](https://github.com/traefik/traefik/pull/14111) @juliens)
- **[server]** Add global default for aliasHeadersStrategy ([#13919](https://github.com/traefik/traefik/pull/13919) @nikolas-sapa)
- **[server]** Bump golang.org/x/net to v0.62.0 ([#14176](https://github.com/traefik/traefik/pull/14176) @kevinpollet)
- **[server]** Fix backend connection leak for NTLM and Kerberos authentication ([#14144](https://github.com/traefik/traefik/pull/14144) @juliens)
- **[server, fastproxy]** Fix FastProxy backend connection leak for NTLM and Kerberos ([#14158](https://github.com/traefik/traefik/pull/14158) @juliens)

**Documentation:**
- **[docker]** Update Docker Basic guide to use Traefik v3.7 ([#14141](https://github.com/traefik/traefik/pull/14141) @Saku0512)
- **[security]** Point security announcements to GitHub advisories ([#14099](https://github.com/traefik/traefik/pull/14099) @nmengin)

### v2.11.61 - 2026-10-30
Source: https://github.com/traefik/traefik/releases/tag/v2.11.61

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21161).

**CVE fixed:**
- Advisory [GHSA-xv5x-242w-7hf7](https://github.com/traefik/traefik/security/advisories/GHSA-xv5x-242w-7hf7)

**Bug fixes:**
- **[acme]** Bump github.com/go-jose/go-jose/v4 to v4.1.6 ([#14165](https://github.com/traefik/traefik/pull/14165) @Mheaus)
- **[server]** Add an entry point option to limit the number of request header values ([#14111](https://github.com/traefik/traefik/pull/14111) @juliens)
- **[server]** Bump golang.org/x/net to v0.62.0 ([#14176](https://github.com/traefik/traefik/pull/14176) @kevinpollet)
- **[server]** Fix backend connection leak for NTLM and Kerberos authentication ([#14144](https://github.com/traefik/traefik/pull/14144) @juliens)

### v3.7.16 - 2026-10-20
Source: https://github.com/traefik/traefik/releases/tag/v3.7.16

**CVE fixed:**
- Advisory [GHSA-hrpp-p4fc-wwf8](https://github.com/traefik/traefik/security/advisories/GHSA-hrpp-p4fc-wwf8)

**Bug fixes:**
- **[authentication, service, k8s/ingress-nginx]** Support NTLM and Kerberos in ForwardAuth and ingress-nginx auth-url ([#14091](https://github.com/traefik/traefik/pull/14091) @juliens)
- **[authentication, service]** Support NTLM and Kerberos authentication in ForwardAuth ([#14084](https://github.com/traefik/traefik/pull/14084) @juliens)
- **[k8s/gatewayapi]** Fix Gateway API conformance suite setup with the containerd image store ([#14089](https://github.com/traefik/traefik/pull/14089) @Neffi42)

**Documentation:**
- **[k8s/ingress-nginx]** Document that rewrite is supported in configuration-snippet ([#14070](https://github.com/traefik/traefik/pull/14070) @bingtang9)

### v2.11.60 - 2026-10-20
Source: https://github.com/traefik/traefik/releases/tag/v2.11.60

**CVE fixed:**
- Advisory [GHSA-hrpp-p4fc-wwf8](https://github.com/traefik/traefik/security/advisories/GHSA-hrpp-p4fc-wwf8)

**Bug fixes:**
- **[authentication, service]** Support NTLM and Kerberos authentication in ForwardAuth ([#14084](https://github.com/traefik/traefik/pull/14084) @juliens)

### v3.7.15 - 2026-10-15
Source: https://github.com/traefik/traefik/releases/tag/v3.7.15

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3715).

**CVE fixed:**
- Advisory [GHSA-p8wx-ph99-xgcr](https://github.com/traefik/traefik/security/advisories/GHSA-p8wx-ph99-xgcr)
- Advisory [GHSA-ww7c-q3mv-xx22](https://github.com/traefik/traefik/security/advisories/GHSA-ww7c-q3mv-xx22)
- Advisory [GHSA-28hp-c82p-8vqj](https://github.com/traefik/traefik/security/advisories/GHSA-28hp-c82p-8vqj)

**Bug fixes:**
- **[server]** Reject CONNECT requests regardless of HTTP version ([#14031](https://github.com/traefik/traefik/pull/14031) @juliens)
- **[server]** Reject CONNECT method before reaching the muxer ([#14050](https://github.com/traefik/traefik/pull/14050) @juliens)
- **[k8s/crd]** Allow observability metadata on child routers ([#14018](https://github.com/traefik/traefik/pull/14018) @bunnysayzz)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.3 ([#14017](https://github.com/traefik/traefik/pull/14017) @rtribotte)
- **[k8s/gatewayapi]** Default HTTPRoute backend scheme to HTTP when no appProtocol ([#13935](https://github.com/traefik/traefik/pull/13935) @Tyagiquamar)
- **[k8s/ingress-nginx]** Apply auth-tls client authentication to the whole host ([#14057](https://github.com/traefik/traefik/pull/14057) @juliens)
- **[k8s/ingress-nginx]** Fix cross-namespace check on shared auth-tls-secret TLS options ([#14066](https://github.com/traefik/traefik/pull/14066) @juliens)
- **[fastproxy]** Add a non-regression test for CR/LF in FastProxy request headers ([#13642](https://github.com/traefik/traefik/pull/13642) @mturac)
- **[fastproxy]** Fix concurrent buffer reads on upgraded connections ([#14023](https://github.com/traefik/traefik/pull/14023) @juliens)
- Bump golang.org/x/net to v0.60.0 ([#14048](https://github.com/traefik/traefik/pull/14048) @kevinpollet)

**Documentation:**
- **[security]** Fix typo in the Request Path page ([#14036](https://github.com/traefik/traefik/pull/14036) @SethFalco)
- **[k8s/crd]** Fix broken Kubernetes CRD definitions links in CRD reference pages ([#14047](https://github.com/traefik/traefik/pull/14047) @SatvikMishra08)
- **[k8s]** Document the safeNaming impact on cross-provider references ([#13768](https://github.com/traefik/traefik/pull/13768) @lazerg)
- **[k8s/gatewayapi]** Fix broken links in the Gateway API routing page ([#14072](https://github.com/traefik/traefik/pull/14072) @Neffi42)
- Fix broken anchor links to Restrict the Scope of Service Discovery ([#14056](https://github.com/traefik/traefik/pull/14056) @SatvikMishra08)
- Add the documentation style guide to the Contributing section ([#14061](https://github.com/traefik/traefik/pull/14061) @rachana5)
- Remove redundant period in README ([#14068](https://github.com/traefik/traefik/pull/14068) @mxmrnn)

### v2.11.59 - 2026-10-15
Source: https://github.com/traefik/traefik/releases/tag/v2.11.59

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21159).

**Bug fixes:**
- **[server]** Reject CONNECT requests regardless of HTTP version ([#14031](https://github.com/traefik/traefik/pull/14031) @juliens)
- **[server]** Reject CONNECT method before reaching the muxer ([#14050](https://github.com/traefik/traefik/pull/14050) @juliens)
- Bump golang.org/x/net to v0.60.0 ([#14048](https://github.com/traefik/traefik/pull/14048) @kevinpollet)

### v3.7.14 - 2026-10-06
Source: https://github.com/traefik/traefik/releases/tag/v3.7.14

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3714).

**CVE fixed:**
- Advisory [GHSA-53qr-784g-cj35](https://github.com/traefik/traefik/security/advisories/GHSA-53qr-784g-cj35)
- Advisory [GHSA-cw35-4q88-3rmp](https://github.com/traefik/traefik/security/advisories/GHSA-cw35-4q88-3rmp)
- Advisory [GHSA-fh26-gfpp-7xxx](https://github.com/traefik/traefik/security/advisories/GHSA-fh26-gfpp-7xxx)
- Advisory [GHSA-mwrr-6hp4-pxr6](https://github.com/traefik/traefik/security/advisories/GHSA-mwrr-6hp4-pxr6)
- Advisory [GHSA-qm9f-w54v-q2qh](https://github.com/traefik/traefik/security/advisories/GHSA-qm9f-w54v-q2qh)
- Advisory [GHSA-qvj7-gq9c-hp7q](https://github.com/traefik/traefik/security/advisories/GHSA-qvj7-gq9c-hp7q)
- Advisory [GHSA-rv2h-qh7j-xrjw](https://github.com/traefik/traefik/security/advisories/GHSA-rv2h-qh7j-xrjw)
- Advisory [GHSA-mhjw-hmjv-p99x](https://github.com/traefik/traefik/security/advisories/GHSA-mhjw-hmjv-p99x)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.1 ([#13929](https://github.com/traefik/traefik/pull/13929) @ldez)
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.5.2 ([#13952](https://github.com/traefik/traefik/pull/13952) @ldez)
- **[acme]** Close the newly created ACME storage file on Windows ([#13860](https://github.com/traefik/traefik/pull/13860) @datrixlab)
- **[docker]** Bump github.com/docker/cli to v29.8.1 ([#13934](https://github.com/traefik/traefik/pull/13934) @kevinpollet)
- **[fastproxy]** Isolate NTLM and Negotiate backend connections in FastProxy ([#13914](https://github.com/traefik/traefik/pull/13914) @kevinpollet)
- **[k8s/gatewayapi]** Allow configuring gateways ([#13819](https://github.com/traefik/traefik/pull/13819) @kevinpollet)
- **[k8s/gatewayapi]** Bump sigs.k8s.io/gateway-api to v1.6.2 ([#13984](https://github.com/traefik/traefik/pull/13984) @kevinpollet)
- **[k8s/gatewayapi]** Do not create the Gateway API routers a previous one shadows ([#13946](https://github.com/traefik/traefik/pull/13946) @rtribotte)
- **[k8s/gatewayapi]** Do not let TLSRoute routers shadow TCPRoute routers ([#13953](https://github.com/traefik/traefik/pull/13953) @rtribotte)
- **[k8s/gatewayapi]** Fix HTTP/GRPC routes conflict ([#13421](https://github.com/traefik/traefik/pull/13421) @AnatoleLucet)
- **[k8s/gatewayapi]** Fix TLSRoute router name collision across listeners sharing an entry point ([#13959](https://github.com/traefik/traefik/pull/13959) @rtribotte)
- **[k8s/gatewayapi]** Report the BackendTLSPolicy ancestor in the namespace of its Gateway ([#13964](https://github.com/traefik/traefik/pull/13964) @rtribotte)
- **[k8s/gatewayapi]** Stable sort Gateways to keep the TLS certificate order stable ([#13911](https://github.com/traefik/traefik/pull/13911) @rl-io)
- **[k8s/ingress-nginx]** Build the ssl-passthrough HTTP route like any other ingress ([#13915](https://github.com/traefik/traefik/pull/13915) @rtribotte)
- **[k8s/ingress-nginx]** Do not normalize resource names in the ingress-nginx provider ([#13922](https://github.com/traefik/traefik/pull/13922) @kevinpollet)
- **[k8s/ingress-nginx]** Fix the ingress-nginx cross-links between the routing and provider docs ([#13925](https://github.com/traefik/traefik/pull/13925) @simpleqt)
- **[k8s/ingress-nginx]** Make trailing capture group optional in ImplementationSpecific paths ([#13455](https://github.com/traefik/traefik/pull/13455) @mmatur)
- **[k8s/ingress-nginx]** Remove Authorization header for basic and digest auth  ([#13631](https://github.com/traefik/traefik/pull/13631) @josmo)
- **[k8s/ingress-nginx]** Set the Ssl-Client-* request headers on the Ingress-NGINX HTTP router ([#13912](https://github.com/traefik/traefik/pull/13912) @rtribotte)
- **[k8s/ingress-nginx]** Support wildcard origins in cors-allow-origin for the ingress-nginx provider ([#13726](https://github.com/traefik/traefik/pull/13726) @kimsehyoung)
- **[logs, middleware, k8s/crd]** Expose IngressRoute metadata in access logs ([#12985](https://github.com/traefik/traefik/pull/12985) @mmatur)
- **[middleware]** Avoid deprecated table.maxn in the rate limiter Lua script ([#13825](https://github.com/traefik/traefik/pull/13825) @lazerg)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlpmetric to v1.46.0 ([#13933](https://github.com/traefik/traefik/pull/13933) @kevinpollet)
- **[otel]** Bump go.opentelemetry.io/otel/exporters/otlp/otlptrace to v1.46.0 ([#13932](https://github.com/traefik/traefik/pull/13932) @kevinpollet)
- **[otel]** Bump otlploggrpc and otlploghttp to v0.22.0 ([#13931](https://github.com/traefik/traefik/pull/13931) @kevinpollet)
- **[rules]** Ignore negated matchers when parsing rule domains ([#13863](https://github.com/traefik/traefik/pull/13863) @rtribotte)
- **[server]** Bump golang.org/x/crypto to v0.57.0 ([#13930](https://github.com/traefik/traefik/pull/13930) @kevinpollet)
- **[server]** Silence encoded characters warning when some are disallowed ([#13470](https://github.com/traefik/traefik/pull/13470) @Adel-Ayoub)
- **[service]** Dedicate a sticky transport per ServersTransport ([#13838](https://github.com/traefik/traefik/pull/13838) @sdelicata)
- **[service]** Fix the second server selection bias in the P2C load balancer ([#13644](https://github.com/traefik/traefik/pull/13644) @lazerg)
- **[service]** Isolate preauthenticated NTLM and Kerberos backend connections ([#13902](https://github.com/traefik/traefik/pull/13902) @kevinpollet)
- **[udp]** Copy UDP datagrams into right-sized buffers before queuing ([#13941](https://github.com/traefik/traefik/pull/13941) @rtribotte)
- **[webui]** Bump react-router to v7 and vite to v8 ([#13794](https://github.com/traefik/traefik/pull/13794) @gndz07)
- Fix build with GOPROXY=direct ([#12724](https://github.com/traefik/traefik/pull/12724) @mehrdadbn9)

**Documentation:**
- **[accesslogs]** Clarify access log buffering behavior ([#13510](https://github.com/traefik/traefik/pull/13510) @amazon7737)
- **[accesslogs]** Clarify that USR1 only reopens the access log file ([#13955](https://github.com/traefik/traefik/pull/13955) @rtribotte)
- **[k8s]** Clarify nativeLB load balancing behavior in Kubernetes reference docs ([#13358](https://github.com/traefik/traefik/pull/13358) @zarko-a)
- **[security]** Document the coordinated disclosure embargo for security reports ([#13982](https://github.com/traefik/traefik/pull/13982) @emilevauge)
- **[server]** Fix misleading trailer comments in header strategy handlers ([#13938](https://github.com/traefik/traefik/pull/13938) @AleksaMCode)
- **[tcp]** Fix 'allows to configure' grammar in TCP ServersTransport ([#13894](https://github.com/traefik/traefik/pull/13894) @fng713)
- Fix 'allow to match' grammar in TCP HostSNI rules ([#13895](https://github.com/traefik/traefik/pull/13895) @fng713)
- Fix case-sensitive option anchors ([#13924](https://github.com/traefik/traefik/pull/13924) @simpleqt)
- Fix the end anchor in the single-test example ([#13898](https://github.com/traefik/traefik/pull/13898) @amazon7737)

### v2.11.58 - 2026-10-06
Source: https://github.com/traefik/traefik/releases/tag/v2.11.58

**CVE fixed:**
- Advisory [GHSA-cw35-4q88-3rmp](https://github.com/traefik/traefik/security/advisories/GHSA-cw35-4q88-3rmp)
- Advisory [GHSA-fh26-gfpp-7xxx](https://github.com/traefik/traefik/security/advisories/GHSA-fh26-gfpp-7xxx)
- Advisory [GHSA-qm9f-w54v-q2qh](https://github.com/traefik/traefik/security/advisories/GHSA-qm9f-w54v-q2qh)
- Advisory [GHSA-2272-4vv8-65ww](https://github.com/traefik/traefik/security/advisories/GHSA-2272-4vv8-65ww)
- Advisory [GHSA-mhjw-hmjv-p99x](https://github.com/traefik/traefik/security/advisories/GHSA-mhjw-hmjv-p99x)

**Bug fixes:**
- **[docker]** Bump github.com/docker/cli to v29.8.1 ([#13934](https://github.com/traefik/traefik/pull/13934) @kevinpollet)
- **[rules]** Ignore negated matchers when parsing rule domains ([#13863](https://github.com/traefik/traefik/pull/13863) @rtribotte)
- **[server]** Bump golang.org/x/crypto to v0.57.0 ([#13930](https://github.com/traefik/traefik/pull/13930) @kevinpollet)
- **[server]** Ensure that the request TLS state is always set ([#13985](https://github.com/traefik/traefik/pull/13985) @rtribotte)
- **[service]** Dedicate a sticky transport per ServersTransport ([#13838](https://github.com/traefik/traefik/pull/13838) @sdelicata)
- **[service]** Isolate preauthenticated NTLM and Kerberos backend connections ([#13902](https://github.com/traefik/traefik/pull/13902) @kevinpollet)
- **[udp]** Copy UDP datagrams into right-sized buffers before queuing ([#13941](https://github.com/traefik/traefik/pull/13941) @rtribotte)

### v3.7.13 - 2026-09-04
Source: https://github.com/traefik/traefik/releases/tag/v3.7.13

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3713).

**CVE fixed:**
- Advisory [GHSA-qqjf-53cj-pwvv](https://github.com/traefik/traefik/security/advisories/GHSA-qqjf-53cj-pwvv)
- Advisory [GHSA-f52w-8j3h-j724](https://github.com/traefik/traefik/security/advisories/GHSA-f52w-8j3h-j724)
- Advisory [GHSA-v67p-phpq-fc8x](https://github.com/traefik/traefik/security/advisories/GHSA-v67p-phpq-fc8x)
- Advisory [GHSA-w4v4-9rw7-5326](https://github.com/traefik/traefik/security/advisories/GHSA-w4v4-9rw7-5326)
- Advisory [GHSA-2272-4vv8-65ww](https://github.com/traefik/traefik/security/advisories/GHSA-2272-4vv8-65ww)
- Advisory [GHSA-8fcf-v89g-xpg6](https://github.com/traefik/traefik/security/advisories/GHSA-8fcf-v89g-xpg6)

**Bug fixes:**
- **[acme]** Bump github.com/go-acme/lego/v5 to v5.4.1 ([#13759](https://github.com/traefik/traefik/pull/13759) @ldez)
- **[acme]** Disable recursive nss propagation by default for DNS challenge ([#13830](https://github.com/traefik/traefik/pull/13830) @rtribotte)
- **[acme]** Do not require recursive nameservers propagation by default for the DNS-01 challenge ([#13710](https://github.com/traefik/traefik/pull/13710) @amazon7737)
- **[acme, tls]** Ignore negated matchers when parsing rule domains ([#13725](https://github.com/traefik/traefik/pull/13725) @rtribotte)
- **[consulcatalog, nomad]** Build a collision-free item key in the Consul Catalog and Nomad providers ([#13741](https://github.com/traefik/traefik/pull/13741) @rtribotte)
- **[http3]** Dedicate a transport per HTTP/3 client connection ([#13812](https://github.com/traefik/traefik/pull/13812) @sdelicata)
- **[k8s/ingress-nginx]** Fix sticky cookie expiration per request ([#13496](https://github.com/traefik/traefik/pull/13496) @makaiver)
- **[k8s/ingress-nginx]** Create HTTP redirect router for ssl-passthrough with force-ssl-redirect ([#13457](https://github.com/traefik/traefik/pull/13457) @mmatur)
- **[k8s/ingress-nginx]** Preserve leading dot in sticky session cookie Domain attribute ([#13456](https://github.com/traefik/traefik/pull/13456) @mmatur)
- **[logs, middleware]** Set access log entry level and time before formatting the OTLP body ([#13767](https://github.com/traefik/traefik/pull/13767) @emilevauge)
- **[logs, tls, k8s/crd]** Downgrade default TLS resources namespace mismatch log to warning ([#13780](https://github.com/traefik/traefik/pull/13780) @lazerg)
- **[middleware]** Fix {url} placeholder in customErrors middleware now includes correct scheme ([#13320](https://github.com/traefik/traefik/pull/13320) @AnouarMohamed)
- **[middleware, authentication]** Prevent user enumeration through the basic auth singleflight key ([#13816](https://github.com/traefik/traefik/pull/13816) @sdelicata)
- **[server]** Build the configuration copy once per change ([#13746](https://github.com/traefik/traefik/pull/13746) @jspdown)
- **[server]** Do not forward h2c upgrade headers to the backend ([#13797](https://github.com/traefik/traefik/pull/13797) @sdelicata)
- **[server]** Deny request with an opaque request target ([#13796](https://github.com/traefik/traefik/pull/13796) @sdelicata)
- **[server]** Do not forward request trailer values to the backend ([#13822](https://github.com/traefik/traefik/pull/13822) @rtribotte)
- **[server]** Bump github.com/quic-go/quic-go to v0.62.0 ([#13807](https://github.com/traefik/traefik/pull/13807) @Nelwhix)
- **[tls]** Redact duplicate TLS certificates in provider merge logs ([#13548](https://github.com/traefik/traefik/pull/13548) @xsergos)
- **[webui]** Fix displayed number on details pages ([#13779](https://github.com/traefik/traefik/pull/13779) @gndz07)

**Documentation:**
- **[k8s]** Add warning about Ingress API frozen state ([#13783](https://github.com/traefik/traefik/pull/13783) @jnoordsij)
- **[k8s]** Remove namespace reference for providers.kubernetesGateway.labelSelector ([#13790](https://github.com/traefik/traefik/pull/13790) @jnoordsij)
- **[k8s/crd]** Fix broken redirect for the Kubernetes CRD reference docs ([#13811](https://github.com/traefik/traefik/pull/13811) @thev1ndu)
- Tell scanning agents to read the security policy and decisions pages ([#13753](https://github.com/traefik/traefik/pull/13753) @emilevauge)

### v2.11.57 - 2026-09-04
Source: https://github.com/traefik/traefik/releases/tag/v2.11.57

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v2.11/migration/v2/#v21157).

**CVE fixed:**
- Advisory [GHSA-qqjf-53cj-pwvv](https://github.com/traefik/traefik/security/advisories/GHSA-qqjf-53cj-pwvv)
- Advisory [GHSA-f52w-8j3h-j724](https://github.com/traefik/traefik/security/advisories/GHSA-f52w-8j3h-j724)
- Advisory [GHSA-w4v4-9rw7-5326](https://github.com/traefik/traefik/security/advisories/GHSA-w4v4-9rw7-5326)

**Bug fixes:**
- **[acme]** Disable recursive nss propagation by default for DNS challenge ([#13830](https://github.com/traefik/traefik/pull/13830) @rtribotte)
- **[http3]** Dedicate a transport per HTTP/3 client connection ([#13812](https://github.com/traefik/traefik/pull/13812) @sdelicata)
- **[server]** Deny request with an opaque request target ([#13796](https://github.com/traefik/traefik/pull/13796) @sdelicata)
- **[server]** Do not forward h2c upgrade headers to the backend ([#13797](https://github.com/traefik/traefik/pull/13797) @sdelicata)

### v3.7.12 - 2026-08-26
Source: https://github.com/traefik/traefik/releases/tag/v3.7.12

**Important:** Please read the [migration guide](https://doc.traefik.io/traefik/v3.7/migrate/v3/#v3712).

**CVE fixed:**
- Advisory [GHSA-cjr6-pf59-jq29](https://github.com/traefik/traefik/security/advisories/GHSA-cjr6-pf59-jq29)
- Advisory [GHSA-7ghq-v6jf-g56c](https://github.com/traefik/traefik/security/advisories/GHSA-7ghq-v6jf-g56c)
- Advisory [GHSA-rf44-j88r-hh8c](https://github.com/traefik/traefik/security/advisories/GHSA-rf44-j88r-hh8c)

**Bug fixes:**
- **[fastproxy]** Bump github.com/valyala/fasthttp to v1.73.0 ([#13769](https://github.com/traefik/traefik/pull/13769) @mmatur)
- **[file]** Include the filename in file provider configuration errors ([#13527](https://github.com/traefik/traefik/pull/13527) @lazerg)
- **[http3]** Apply read timeout, idle timeout, and max header bytes for HTTP/3 ([#13717](https://github.com/traefik/traefik/pull/13717) @gndz07)
- **[k8s]** Fix typos in docs and an OCSP log message ([#13722](https://github.com/traefik/traefik/pull/13722) @MsfPablo)
- **[k8s, k8s/ingress-nginx]** Fix redirect www host with a non-numeric port ([#13708](https://github.com/traefik/traefik/pull/13708) @mmatur)
- **[k8s/ingress-nginx]** Fix TLS option name collision across namespaces in the ingress-nginx provider ([#13721](https://github.com/traefik/traefik/pull/13721) @gndz07)
- **[server]** Add an entry point option to handle request headers with aliasing names ([#13720](https://github.com/traefik/traefik/pull/13720) @rtribotte)
- **[tcp, udp]** Reject negative weights in TCP and UDP weighted services ([#13749](https://github.com/traefik/traefik/pull/13749) @rtribotte)
- Bump etcd client modules to v3.5.33 ([#13756](https://github.com/traefik/traefik/pull/13756) @mmatur)

**Documentation:**
- **[k8s]** Update redirections block reference in basic.md ([#13723](https://github.com/traefik/traefik/pull/13723) @Larzenegger)
- **[k8s]** Fix formatting in Kubernetes setup guide ([#13742](https://github.com/traefik/traefik/pull/13742) @stefkiourk)
- **[security]** Document the security threat model and settled security decisions ([#13740](https://github.com/traefik/traefik/pull/13740) @emilevauge)
- **[service]** Clarify ServersTransport behavior for the errors middleware in Kubernetes ([#13531](https://github.com/traefik/traefik/pull/13531) @lazerg)
- Fix v3.7.11 migration guide ([#13730](https://github.com/traefik/traefik/pull/13730) @gndz07)
- Move Jean-Baptiste Doumenjou and Mathieu Lonjaret to past maintainers ([#13736](https://github.com/traefik/traefik/pull/13736) @emilevauge)
- Reduce SECURITY.md to a pointer to the security documentation ([#13732](https://github.com/traefik/traefik/pull/13732) @emilevauge)
- Update end of support dates ([#13712](https://github.com/traefik/traefik/pull/13712) @nmengin)

## https://doc.traefik.io/traefik/migrate/v3/

Source: https://doc.traefik.io/traefik/migrate/v3/

-

        -

        Traefik Migration Documentation - Traefik

    -
    -

        -

        -
        -

      -

      -

      -

      -

          Skip to content

            Initializing search

  -

      Setup

  -

      Expose

  -

      Docker

  -

      Swarm

  -

      Secure

  -

      Observe

  -

      Extend

  -

      Govern

  -

      Migrate

        -

    v3.8.2

        -

    v3.8.1

        -

    v3.7.23

        -

    v3.7.22

        -

    v3.8.0

          -

    Wildcard Host Matching

          -

    peerCertURI option deprecation

          -

    Kubernetes CRD Provider

          -

    Tap Middleware

          -

    Buffering Middleware

          -

    Router Responding Timeouts

          -

    Mirroring Service

          -

    Ingress-NGINX Provider: TLS options

          -

    BasicAuth Password Length

          -

    Dot-Segments with Path Parameters

        -

    v3.7.21

        -

    v3.7.18

        -

    v3.7.17

        -

    v3.7.16

        -

    v3.7.15

        -

    v3.7.14

        -

    v3.7.13

        -

    v3.7.12

        -

    v3.7.11

        -

    v3.7.10

        -

    v3.7.9

        -

    v3.7.8

        -

    v3.7.7

        -

    v3.7.6

        -

    v3.7.3

        -

    v3.7.1

        -

    v3.7.0

        -

    v3.6.25

        -

    v3.6.24

        -

    v3.6.22

        -

    v3.6.19

        -

    v3.6.17

        -

    v3.6.16

        -

    v3.6.15

        -

    v3.6.14

        -

    v3.6.9

        -

    v3.6.8

        -

    v3.6.7

        -

    v3.6.4

        -

    v3.6.2

        -

    v3.6.0

        -

    v3.5.4

        -

    v3.5.2

        -

    v3.5.0

        -

    v3.4.5

        -

    v3.4.1

        -

    v3.3 to v3.4

          -

    Rule Syntax Configuration

        -

    v3.3.6

        -

    v3.3.5

        -

    v3.3.4

        -

    v3.2 to v3.3

        -

    v3.2.2

        -

    v3.2.1

        -

    v3.1 to v3.2

        -

    v3.1.0 to v3.1.1

        -

    v3.0 to v3.1

  -

      Traefik v2 to v3

  -

      Traefik v2 minor migrations

  -

      Traefik v1 to v2

  -

      Reference

  -

      Docker

  -

      Swarm

  -

      Hashicorp

  -

      KV Stores

  -

      Others

  -

      EntryPoints

  -

      API & Dashboard

  -

      TLS

  -

      SPIFFE

  -

      OCSP

  -

      Observability

  -

      Experimental

  -

      Options List

  -

      Routing Configuration

  -

      Load Balancing

  -

      TLS

  -

      Middlewares

  -

      TCP

  -

      Service

  -

      ServersTransport

  -

      TLS

  -

      Middlewares

  -

      UDP

  -

      Service

  -

      Kubernetes

  -

      TCP

  -

      UDP

  -

      Ingress

  -

      Ingress NGINX

  -

      Knative

  -

      Label & Tag Providers

  -

      File

  -

      Security

  -

      Deprecation Notices

  -

      Contributing

  -

      Data Collection

  -

      Advocating

  -

      Maintainers

  -

      Maintainer's Guidelines

  -

      FAQ

    GitHub

        -

    v3.8.2

        -

    v3.8.1

        -

    v3.7.23

        -

    v3.7.22

        -

    v3.8.0

          -

    Wildcard Host Matching

          -

    peerCertURI option deprecation

          -

    Kubernetes CRD Provider

          -

    Tap Middleware

          -

    Buffering Middleware

          -

    Router Responding Timeouts

          -

    Mirroring Service

          -

    Ingress-NGINX Provider: TLS options

          -

    BasicAuth Password Length

          -

    Dot-Segments with Path Parameters

        -

    v3.7.21

        -

    v3.7.18

        -

    v3.7.17

        -

    v3.7.16

        -

    v3.7.15

        -

    v3.7.14

        -

    v3.7.13

        -

    v3.7.12

        -

    v3.7.11

        -

    v3.7.10

        -

    v3.7.9

        -

    v3.7.8

        -

    v3.7.7

        -

    v3.7.6

        -

    v3.7.3

        -

    v3.7.1

        -

    v3.7.0

        -

    v3.6.25

        -

    v3.6.24

        -

    v3.6.22

        -

    v3.6.19

        -

    v3.6.17

        -

    v3.6.16

        -

    v3.6.15

        -

    v3.6.14

        -

    v3.6.9

        -

    v3.6.8

        -

    v3.6.7

        -

    v3.6.4

        -

    v3.6.2

        -

    v3.6.0

        -

    v3.5.4

        -

    v3.5.2

        -

    v3.5.0

        -

    v3.4.5

        -

    v3.4.1

        -

    v3.3 to v3.4

          -

    Rule Syntax Configuration

        -

    v3.3.6

        -

    v3.3.5

        -

    v3.3.4

        -

    v3.2 to v3.3

        -

    v3.2.2

        -

    v3.2.1

        -

    v3.1 to v3.2

        -

    v3.1.0 to v3.1.1

        -

    v3.0 to v3.1

## Migration: Steps needed between the versions&para;

This guide provides detailed migration steps for upgrading between different Traefik v3 versions. Each section covers breaking changes, deprecations, and configuration updates required for a smooth transition.

### v3.8.3&para;

#### TCP IPAllowList rejection log level&para;

Starting with v3.8.3, the TCP IPAllowList middleware logs a rejected connection at the DEBUG level instead of the ERROR level,
to be consistent with its HTTP counterpart, and because a rejected connection is the expected outcome of the middleware,
not a Traefik malfunction.

Setups relying on those ERROR logs (alerting rules, log-based monitoring) must watch the DEBUG level instead.

#### Kubernetes Gateway API: Backend TLS Options&para;

Starting with v3.8.3, the options of a BackendTLSPolicy accept the traefik.io/tls-min-version, traefik.io/tls-max-version, traefik.io/tls-cipher-suites and traefik.io/tls-curve-preferences keys,
to configure the TLS settings of the connections to the backends.
This is the way to remove the post-quantum warning logged for the backends of a BackendTLSPolicy,
by setting traefik.io/tls-min-version to VersionTLS13, and only listing post-quantum key exchanges in traefik.io/tls-curve-preferences.

A BackendTLSPolicy with any other traefik.io/ option, which was ignored before, is no longer accepted,
and the routes to its backend are not served.

#### Kubernetes Gateway API: Listener TLS Options&para;

Starting with v3.8.3, the tls.options of an HTTPS or TLS listener in Terminate mode accept the traefik.io/tls-min-version, traefik.io/tls-max-version, traefik.io/tls-cipher-suites, traefik.io/tls-curve-preferences and traefik.io/tls-sni-strict keys,
to configure the TLS settings of the listener.
This is the way to remove the post-quantum warning logged for the HTTPS listeners,
by setting traefik.io/tls-min-version to VersionTLS13, and only listing post-quantum key exchanges in traefik.io/tls-curve-preferences.

A listener in Terminate mode with any other traefik.io/ option, which was ignored before, is no longer accepted.
HTTPS listeners of different Gateway resources with overlapping hostnames on the same port must declare the same TLS options,
otherwise the listeners of the newer Gateway resources are reported as Conflicted.

#### Last Config Reload Success Metric Unit with OpenTelemetry&para;

Starting with v3.8.3, and when using OpenTelemetry, the unit of the traefik_config_last_reload_success metric changes from ms to s, to match its value, which is a timestamp in seconds.
Backends that add the unit to the metric name, such as the Prometheus exporter of the OpenTelemetry Collector, rename traefik_config_last_reload_success_milliseconds to traefik_config_last_reload_success_seconds.

#### Compress Middleware: Quality Values&para;

Starting with v3.8.3, the Compress middleware only accepts the quality values defined by RFC 9110 in the Accept-Encoding request header: a number between 0 and 1 with at most three decimals (for example q=0.5 or q=1.0).
An encoding with any other weight, such as q=.5, q=0.1234 or q=2, is now ignored, as if the client did not list it.
Before, such a weight was accepted as is.

#### Ingress-NGINX Provider: Forward Auth Headers&para;

Starting with v3.8.3, when the nginx.ingress.kubernetes.io/auth-url annotation or the globalAuthURL option is set,
the Ingress-NGINX provider sets the X-Original-Url, X-Original-Uri, X-Original-Method, X-Auth-Request-Redirect, X-Real-IP and X-Scheme headers of the auth request from the incoming request, as ingress-nginx does,
and removes the X-Sent-From header.
A value received for these headers is no longer forwarded to the auth service.
For example, an X-Real-IP header set by a load balancer in front of Traefik is not used:
X-Real-IP is the first address of the X-Forwarded-For header when the entrypoint trusts the forwarded headers, and the IP address of the connection otherwise.

The X-Original-Url, X-Original-Uri and X-Auth-Request-Redirect headers, and the $request_uri and $escaped_request_uri variables, now keep the original request path when rewrite-target or a rewrite directive changes it, as ingress-nginx does.
The X-Original-Uri header sent to the custom-http-errors backend also keeps the original request path.

### v3.8.2&para;

#### Servers Transport: TLS Options&para;

Starting with v3.8.2, the HTTP servers transport and the tls section of the TCP servers transport accept a curvePreferences field,
with the same values as the TLS options,
to require a post-quantum key exchange on the connections to the backends.
The TCP servers transport also accepts the cipherSuites, minVersion and maxVersion fields, as the HTTP one.
The cipherSuites, minVersion, maxVersion and curvePreferences options are also available in the install configuration,
for the default HTTP
and TCP servers transports.

To use these new options with the ServersTransport and ServersTransportTCP resources, the Kubernetes CRDs must be updated in the cluster before upgrading Traefik.
To do so, please apply the CRDs manifest for v3.8:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

The cipherSuites, minVersion, maxVersion and curvePreferences fields now apply on top of spiffe, instead of being rejected.
Only serverName, insecureSkipVerify, rootCAs, certificates and peerCertSANs still cannot be combined with spiffe.

An HTTP servers transport that sets minVersion without maxVersion is no longer rejected.
Before, Traefik logged an error and used the default TLS configuration for this servers transport, ignoring all its TLS fields.
These fields now apply, and the backends that do not support the minimum TLS version are refused.

#### Strict HTTP Servers Transport&para;

Starting with v3.8.2, the new core.strictHTTPServersTransport install configuration option
disables the fallback to the default TLS configuration for the HTTP servers transports with invalid TLS options:
the routers using them are in error instead.

The option is disabled by default, to preserve the existing behavior, but enabling it is recommended.
Without it, Traefik logs a warning for each servers transport that falls back to the default TLS configuration.

The Kubernetes CRD provider no longer corrects the invalid cipherSuites, minVersion and maxVersion of a ServersTransport resource,
which are now handled as with the other providers.
Without the option, such a servers transport now falls back to the default TLS configuration, ignoring all its TLS fields,
instead of only the invalid ones.
A minVersion equal to the maxVersion is no longer replaced by VersionTLS12.

#### Post-Quantum Warning&para;

Starting with v3.8.2, Traefik logs a warning for every TLS option, HTTP servers transport, and TCP servers transport with a tls section,
including the default ones, that does not only allow TLS 1.3 and post-quantum key exchanges.
The warning for the TLS options is logged on every configuration update.

To remove the warning, set minVersion to VersionTLS13, and only list post-quantum key exchanges in curvePreferences.
The clients and backends that do not support them are then refused.

Please check out the TLS Algorithms documentation for more details.

### v3.8.1&para;

#### WASM Plugin Mounts&para;

Starting with v3.8.1, a WASM plugin only accesses the files of the directories mounted with the settings.mounts option:

- A symbolic link with a target outside the mounted directory is no longer followed, and accessing it fails.

- A symbolic link with an absolute target is no longer followed, even when the target is inside the mounted directory.

- The plugin can no longer create symbolic links in a mounted directory.

The symbolic links with a relative target inside the mounted directory are still followed.
For instance, a Kubernetes ConfigMap, Secret or projected volume still works when the root of the volume is mounted.

When a plugin needs the target of such a symbolic link, mount the directory containing the target as well, and make the plugin read the file from this mount.

#### File Provider: Unreadable CA Files&para;

Starting with v3.8.1, the file provider no longer ignores a clientAuth.caFiles or rootCAs entry
that exists but cannot be read (a directory, or a file without read permission).
The TLS option that references it fails, and its routers no longer accept TLS connections.
The servers transport that references it rejects every backend certificate.

#### Post-Quantum Key Exchange in TLS Options&para;

Starting with v3.8.1, the curvePreferences field of the TLS options accepts the post-quantum key exchanges:
the hybrids X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024, enabled by default,
and the pure MLKEM1024, which is only offered when listed.

Traefik now logs a warning when a TLS option sets curvePreferences without any post-quantum key exchange,
as the connections using it are exposed to "harvest now, decrypt later" attacks.
To remove the warning, add a post-quantum key exchange to curvePreferences, or remove curvePreferences to use the defaults.

Please check out the TLS Algorithms documentation for more details.

### v3.7.23&para;

#### Kubernetes Gateway API: Backend TLS Options&para;

Starting with v3.7.23, the options of a BackendTLSPolicy accept the traefik.io/tls-min-version, traefik.io/tls-max-version, traefik.io/tls-cipher-suites and traefik.io/tls-curve-preferences keys,
to configure the TLS settings of the connections to the backends.
This is the way to remove the post-quantum warning logged for the backends of a BackendTLSPolicy,
by setting traefik.io/tls-min-version to VersionTLS13, and only listing post-quantum key exchanges in traefik.io/tls-curve-preferences.

A BackendTLSPolicy with any other traefik.io/ option, which was ignored before, is no longer accepted,
and the routes to its backend are not served.

#### Compress Middleware: Quality Values&para;

Starting with v3.7.23, the Compress middleware only accepts the quality values defined by RFC 9110 in the Accept-Encoding request header: a number between 0 and 1 with at most three decimals (for example q=0.5 or q=1.0).
An encoding with any other weight, such as q=.5, q=0.1234 or q=2, is now ignored, as if the client did not list it.
Before, such a weight was accepted as is.

#### Ingress-NGINX Provider: Forward Auth Headers&para;

Starting with v3.7.23, when the nginx.ingress.kubernetes.io/auth-url annotation or the globalAuthURL option is set,
the Ingress-NGINX provider sets the X-Original-Url, X-Original-Uri, X-Original-Method, X-Auth-Request-Redirect, X-Real-IP and X-Scheme headers of the auth request from the incoming request, as ingress-nginx does,
and removes the X-Sent-From header.
A value received for these headers is no longer forwarded to the auth service.
For example, an X-Real-IP header set by a load balancer in front of Traefik is not used:
X-Real-IP is the first address of the X-Forwarded-For header when the entrypoint trusts the forwarded headers, and the IP address of the connection otherwise.

The X-Original-Url, X-Original-Uri and X-Auth-Request-Redirect headers, and the $request_uri and $escaped_request_uri variables, now keep the original request path when rewrite-target or a rewrite directive changes it, as ingress-nginx does.
The X-Original-Uri header sent to the custom-http-errors backend also keeps the original request path.

### v3.7.22&para;

#### Servers Transport: TLS Options&para;

Starting with v3.7.22, the HTTP servers transport and the tls section of the TCP servers transport accept a curvePreferences field,
with the same values as the TLS options,
to require a post-quantum key exchange on the connections to the backends.
The TCP servers transport also accepts the cipherSuites, minVersion and maxVersion fields, as the HTTP one.
The cipherSuites, minVersion, maxVersion and curvePreferences options are also available in the install configuration,
for the default HTTP
and TCP servers transports.

To use these new options with the ServersTransport and ServersTransportTCP resources, the Kubernetes CRDs must be updated in the cluster before upgrading Traefik.
To do so, please apply the CRDs manifest for v3.7:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.7/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

The cipherSuites, minVersion, maxVersion and curvePreferences fields now apply on top of spiffe, instead of being rejected.
Only serverName, insecureSkipVerify, rootCAs, certificates and peerCertURI still cannot be combined with spiffe.

An HTTP servers transport that sets minVersion without maxVersion is no longer rejected.
Before, Traefik logged an error and used the default TLS configuration for this servers transport, ignoring all its TLS fields.
These fields now apply, and the backends that do not support the minimum TLS version are refused.

#### Strict HTTP Servers Transport&para;

Starting with v3.7.22, the new core.strictHTTPServersTransport install configuration option
disables the fallback to the default TLS configuration for the HTTP servers transports with invalid TLS options:
the routers using them are in error instead.

The option is disabled by default, to preserve the existing behavior, but enabling it is recommended.
Without it, Traefik logs a warning for each servers transport that falls back to the default TLS configuration.

The Kubernetes CRD provider no longer corrects the invalid cipherSuites, minVersion and maxVersion of a ServersTransport resource,
which are now handled as with the other providers.
Without the option, such a servers transport now falls back to the default TLS configuration, ignoring all its TLS fields,
instead of only the invalid ones.
A minVersion equal to the maxVersion is no longer replaced by VersionTLS12.

#### Post-Quantum Warning&para;

Starting with v3.7.22, Traefik logs a warning for every TLS option, HTTP servers transport, and TCP servers transport with a tls section,
including the default ones, that does not only allow TLS 1.3 and post-quantum key exchanges.
The warning for the TLS options is logged on every configuration update.

To remove the warning, set minVersion to VersionTLS13, and only list post-quantum key exchanges in curvePreferences.
The clients and backends that do not support them are then refused.

Please check out the TLS Algorithms documentation for more details.

### v3.8.0&para;

#### Kubernetes Gateway API Provider&para;

Starting with v3.8.0, the Kubernetes Gateway API provider requires the Gateway API CRDs to be updated to v1.7.0.

TCPRoute has graduated to the Standard channel and is now consumed through its v1 version, so it no longer requires the experimentalChannel option.
As a result, the experimentalChannel option does not enable any resource at the moment.
It only enables the listener filters, and can be safely removed from the install configuration when they are not used.

Existing TCPRoute objects are preserved and served through their v1 version once the CRDs are updated.
The Standard channel CRDs no longer serve the deprecated v1alpha2 version, so manifests still authored as gateway.networking.k8s.io/v1alpha2 are rejected by the apiserver and must be updated to gateway.networking.k8s.io/v1.

Apply Updated CRDs:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.7.0/standard-install.yaml

For the experimental channel:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.7.0/experimental-install.yaml

##### RBAC Rights Reduction&para;

Starting with v3.8.0, the Kubernetes Gateway API provider RBACs only grant the rights the provider uses:
the watched resources are only listed and watched, and ReferenceGrant resources have no status to update.

Therefore, in the corresponding RBACs (see KubernetesGateway provider RBACs) the get verb and the referencegrants/status right have been removed.
Existing RBACs keep working, and these rights can be safely removed from them.

Optional RBAC Updates:

  ...
  - apiGroups:
      - ""
    resources:
      - services
      - secrets
      - configmaps
    verbs:
      # Remove this verb from your RBAC
      # - get
      - list
      - watch
  ...
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - gatewayclasses
      - gateways
      - httproutes
      - grpcroutes
      - tcproutes
      - tlsroutes
      - referencegrants
      - backendtlspolicies
      - listenersets
    verbs:
      # Remove this verb from your RBAC
      # - get
      - list
      - watch
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - gatewayclasses/status
      - gateways/status
      - httproutes/status
      - grpcroutes/status
      - tcproutes/status
      - tlsroutes/status
      # Remove this resource from your RBAC
      # - referencegrants/status
      - backendtlspolicies/status
      - listenersets/status
    verbs:
      - update
  ...

##### Listener Isolation&para;

Starting with v3.8.0, the Kubernetes Gateway API provider generates a multi-layer router structure for HTTP and TLS-terminated (HTTPS) listeners.

Each server name such a listener defines now produces a parent router, holding the listener entry point and, for a TLS-terminated (HTTPS) listener, its TLS configuration.
The routers built from the HTTPRoute and GRPCRoute resources attached to that listener become child routers of this parent.

A parent router is scoped to the requests its server name is the most specific match for, which isolates the listeners of a Gateway from each other:
a request is only handled by the routes of the listener that matches it best.

This change is internal to the provider: no configuration update is required.
However, if you inspect the generated dynamic configuration,
for example through the API,
you will see these new parent and child routers instead of the previous flat, per-route routers.

##### Listener TLS Options&para;

The parent router of a TLS-terminated (HTTPS) listener carries a set of TLS options
dedicated to that listener, which is what allows Traefik to answer a misdirected request with a 421 Misdirected Request.

As a consequence, the default TLS options is not applied to those listeners anymore.
Starting with v3.8.3, the TLS settings of a listener can be configured with its TLS options.

For the same reason, a server name served both by a listener and by a router coming from another provider,
on the same entry point, is now served with two different sets of TLS options.
Traefik reports this as a conflict, and falls back to the default TLS options for that server name,
or disables the routers involved when the core.strictTLSOptions option is enabled.

##### ListenerSet Support&para;

Starting with v3.8.0, the Kubernetes Gateway API provider supports ListenerSet resources from the Standard channel.

Therefore, in the corresponding RBACs (see KubernetesGateway provider RBACs) the listenersets and listenersets/status rights have been added.

Required RBAC Updates:

  ...
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - listenersets
    verbs:
      - get
      - list
      - watch
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - listenersets/status
    verbs:
      - update
  ...

##### ClusterTrustBundle Support&para;

Starting with v3.8.0, the Kubernetes Gateway API provider supports ClusterTrustBundle references
in the caCertificateRefs of BackendTLSPolicy resources and of the Gateway frontend TLS validation.

This requires the cluster to serve the certificates.k8s.io/v1 API, available since Kubernetes v1.37.
When the API is not served, or when Traefik is not allowed to watch ClusterTrustBundle resources, such references are reported as unsupported kinds.

Therefore, in the corresponding RBACs (see KubernetesGateway provider RBACs) the clustertrustbundles right has been added.

Required RBAC Updates:

  ...
  - apiGroups:
      - certificates.k8s.io
    resources:
      - clustertrustbundles
    verbs:
      - list
      - watch
  ...

##### Listener Filters&para;

Starting with v3.8.0, the Kubernetes Gateway API provider supports the listener filters (spec.listeners[].filters),
the pre-routing filters defined by GEP-5224 in the Experimental channel.
They run on every request accepted on an HTTP or HTTPS listener, before the route matching.

This support requires the Experimental Channel CRDs, and the experimentalChannel option,
which also makes the GatewayClass advertise the GatewayListenerFilters feature.

Only the ExtensionRef filter type, referencing a Traefik Middleware resource, is supported.

Listeners declaring filters

Before v3.8.0, the filters of a listener were ignored.
As the specification forbids skipping a filter, a listener declaring filters is now not accepted when they cannot be applied:
without the experimentalChannel option, with an ExternalAuth filter, or with an ExtensionRef filter referencing an unsupported resource.

##### labelSelector option deprecation&para;

Starting with v3.8.0, the labelSelector option of the Kubernetes Gateway API provider is deprecated and will be removed in the next major version.
The new gatewayClass option replaces it and selects the GatewayClass to watch by name.
When both options are set Traefik  will now raise an error.

#### Wildcard Host Matching&para;

Starting with v3.8.0, the Host and HostSNI matchers support a double wildcard prefix:
Host(`**.example.com`) matches every subdomain of example.com, nested ones included,
where Host(`*.example.com`) keeps matching its direct subdomains only.

The stars of a double wildcard do not count toward the length of the rule its default priority is computed from,
so that such a router always ranks below the single wildcard and the exact hosts it covers.
The default priority of the existing rules is unchanged.

As ACME only issues single-level wildcard certificates, the ACME certificate resolvers refuse a **.example.com domain,
and a Host(`**.example.com`) router gets no certificate.

#### peerCertURI option deprecation&para;

Starting with v3.8.0, the peerCertURI option is deprecated in the ServersTransport and ServersTransportTCP configurations and will be removed in the next major version.
The new peerCertSANs option replaces it and supports multiple Subject Alternative Names (SANs) of type URI or DNSName.

Please check out the ServersTransport and ServersTransportTCP documentation for more details.

#### Kubernetes CRD Provider&para;

To use the new peerCertSANs field on ServersTransport and ServersTransportTCP resources with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

##### ConfigMap references in plugin configurations&para;

Starting with v3.8.0, a string of a plugin configuration in the form urn:k8s:configmap:<configmap name>:<key> is replaced with the value of that key of the ConfigMap.
Until v3.8.0, the plugin received this string as is.

If the ConfigMap or the key does not exist, or if the reference is malformed, the Middleware is left out of the routing configuration.
See Referencing a Secret or a ConfigMap in a plugin configuration.

#### Tap Middleware&para;

Starting with v3.8.0, the new tap middleware sends a copy of the requests and the responses going through it to Traefik services, as JSON records.

##### Kubernetes CRD Provider&para;

To use the new tap middleware with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

#### Buffering Middleware&para;

Starting with v3.8.0, the buffering middleware supports the new disableRequestBuffer and disableResponseBuffer options.

##### Kubernetes CRD Provider&para;

To use the new disableRequestBuffer and disableResponseBuffer options with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

#### Router Responding Timeouts&para;

Starting with v3.8.0, the new router option respondingTimeouts, which includes readTimeout and writeTimeout, can be used to override the entry point timeouts for a given router.

##### Kubernetes CRD Provider&para;

To use the new respondingTimeouts option on IngressRoute routes with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

#### Mirroring Service&para;

Starting with v3.8.0, the mirroring service supports the new streamBody option,
which streams the request body to the mirrors instead of buffering it in memory.

##### Kubernetes CRD Provider&para;

To use the new streamBody option on TraefikService resources with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.8/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

#### Ingress-NGINX Provider: TLS options&para;

Starting with v3.8.0, the Ingress-NGINX provider generates a TLS option per host, named after the host, and every TLS router of the host references it, like the server block of ingress-nginx.
The settings of the default TLS option, such as minVersion or cipherSuites, thus no longer apply to the Ingress hosts.
The client certificate authentication (nginx.ingress.kubernetes.io/auth-tls-secret) declared on a rule without host now applies to every TLS request matching no other host, through the default TLS option generated by the provider, as with the ingress-nginx default server.
An Ingress without rules no longer enables client certificate authentication, as with ingress-nginx.

#### BasicAuth Password Length&para;

Starting with v3.8.0, the BasicAuth middleware rejects the passwords longer than 1024 bytes
with a 401 Unauthorized response.
This limit is not configurable.

The users with such a password have to change it to a shorter one.

#### Dot-Segments with Path Parameters&para;

Starting with v3.8.0, when the sanitizePath entry point option is enabled (default),
a .., . or empty segment with path parameters is now resolved like a plain dot-segment or duplicate slash,
for instance /foo/.;bar/baz is forwarded as /foo/baz, /foo/..;bar/baz as /baz and /foo/;bar/baz as /foo/baz.

### v3.7.21&para;

#### WASM Plugin Mounts&para;

Starting with v3.7.21, a WASM plugin only accesses the files of the directories mounted with the settings.mounts option:

- A symbolic link with a target outside the mounted directory is no longer followed, and accessing it fails.

- A symbolic link with an absolute target is no longer followed, even when the target is inside the mounted directory.

- The plugin can no longer create symbolic links in a mounted directory.

The symbolic links with a relative target inside the mounted directory are still followed.
For instance, a Kubernetes ConfigMap, Secret or projected volume still works when the root of the volume is mounted.

When a plugin needs the target of such a symbolic link, mount the directory containing the target as well, and make the plugin read the file from this mount.

#### File Provider: Unreadable CA Files&para;

Starting with v3.7.21, the file provider no longer ignores a clientAuth.caFiles or rootCAs entry
that exists but cannot be read (a directory, or a file without read permission).
The TLS option that references it fails, and its routers no longer accept TLS connections.
The servers transport that references it rejects every backend certificate.

#### Post-Quantum Key Exchange in TLS Options&para;

Starting with v3.7.21, the curvePreferences field of the TLS options accepts the post-quantum key exchanges:
the hybrids X25519MLKEM768, SecP256r1MLKEM768 and SecP384r1MLKEM1024, enabled by default,
and the pure MLKEM1024, which is only offered when listed.

Traefik now logs a warning when a TLS option sets curvePreferences without any post-quantum key exchange,
as the connections using it are exposed to "harvest now, decrypt later" attacks.
To remove the warning, add a post-quantum key exchange to curvePreferences, or remove curvePreferences to use the defaults.

Please check out the TLS Algorithms documentation for more details.

### v3.7.18&para;

#### Ingress-NGINX Provider: TLS options&para;

Starting with v3.7.18, the Ingress-NGINX provider generates a TLS option per host, named after the host, and every TLS router of the host references it, like the server block of ingress-nginx.
The settings of the default TLS option, such as minVersion or cipherSuites, thus no longer apply to the Ingress hosts.
The client certificate authentication (nginx.ingress.kubernetes.io/auth-tls-secret) declared on a rule without host now applies to every TLS request matching no other host, through the default TLS option generated by the provider, as with the ingress-nginx default server.
An Ingress without rules no longer enables client certificate authentication, as with ingress-nginx.

#### BasicAuth Password Length&para;

Starting with v3.7.18, the BasicAuth middleware rejects the passwords longer than 1024 bytes
with a 401 Unauthorized response.
This limit is not configurable.

The users with such a password have to change it to a shorter one.

#### Dot-Segments with Path Parameters&para;

Starting with v3.7.18, when the sanitizePath entry point option is enabled (default),
a .., . or empty segment with path parameters is now resolved like a plain dot-segment or duplicate slash,
for instance /foo/.;bar/baz is forwarded as /foo/baz, /foo/..;bar/baz as /baz and /foo/;bar/baz as /foo/baz.

### v3.7.17&para;

Starting with v3.7.17, Traefik is built with Go 1.27.

#### GODEBUG TLS Settings&para;

Go 1.27 removed the tlsrsakex, tls10server and tls3des GODEBUG settings.
Setting them in the GODEBUG environment variable has no effect anymore.

For the incoming connections, the RSA key exchange and 3DES cipher suites, as well as TLS 1.0 and 1.1,
can still be enabled with the cipherSuites and minVersion fields of the TLS options,
referenced in the TLS configuration of a router or of an entrypoint.

For the connections to the backends, they can still be enabled with the cipherSuites and minVersion fields of the ServersTransport.

Please check out the go documentation for more details.

#### Maximum Number of Request Header Values&para;

Go 1.27 limits the number of header values a request can carry to 500.

A request exceeding this limit is rejected with a 431 Request Header Fields Too Large response,
for HTTP/1 and HTTP/2.
This limit can be changed with the new maxHeaderValueCount entry point option.

As the rejection happens before the routing, the rejected requests are not reported in the access logs.

Please check out the go documentation for more details.

#### Ingress-NGINX Provider: generated names&para;

Until v3.7.17, the Ingress-NGINX provider joined the namespace and the resource names with dashes
in the names of the routers, services, middlewares and serversTransports it generates.
An Ingress named dev-web in the team namespace and an Ingress named web in the team-dev namespace thus produced the same names,
and one silently overrode the other.

Starting with v3.7.17, the generated names include the length of the namespace and of each resource name:
the router of an Ingress named whoami in the default namespace is now default-7-whoami-6-rule-0-path-0 instead of default-whoami-rule-0-path-0.
The routers of an Ingress defaultBackend now also include the index of their rule (default-7-whoami-6-rule-0-default-backend),
and the TCP routers of an Ingress carrying the nginx.ingress.kubernetes.io/ssl-passthrough annotation keep the dots of their host.
Dashboards, alerts, API queries and references from other providers relying on the previous names must be updated.

### v3.7.16&para;

#### Kubernetes CRD and Ingress-NGINX Providers: Secret references in middlewares&para;

Until v3.7.16, the routing configuration of a middleware held the values that the provider read from Kubernetes Secrets.

Starting with v3.7.16, it holds a reference to the Secret key instead, in the form urn:k8s:secret:<secret name>:<key>.
Traefik reads the value when it builds the middleware, so the behavior of the middleware does not change.
The API, the dashboard and the support dump show the references.

### v3.7.15&para;

#### CONNECT Requests&para;

Starting with v3.7.15, Traefik rejects every CONNECT request with a 501 Not Implemented response,
whatever the HTTP version used by the client, and never forwards it to the backend.

HTTP/1 CONNECT requests were already rejected since v3.7.9.
CONNECT requests sent over HTTP/2 or HTTP/3 could seem to work in some cases,
but they were not handled specifically, while a CONNECT tunnel requires a dedicated handling to be safe.
For security reasons, Traefik now rejects them as well.

As the rejection happens before the routing, the rejected requests are not reported in the access logs.
They are only visible at the DEBUG log level.

To tunnel traffic through a forward proxy exposed by Traefik, route it with a TCP router instead.

#### Kubernetes Gateway API Provider: backend protocol&para;

Until v3.7.15, the Kubernetes Gateway API provider used HTTPS to reach the backend of an HTTPRoute
when the Service port had no appProtocol and was either the port 443 or a port whose name starts with https.

Starting with v3.7.15, the port number and the port name do not select HTTPS anymore,
and such a backend is reached with plain HTTP.
This follows the Gateway API specification, where only the appProtocol of the Service port or a BackendTLSPolicy selects the protocol used to reach the backend.
To keep using HTTPS, set the Service port appProtocol to https, or attach a BackendTLSPolicy to the Service.

### v3.7.14&para;

#### Ingress-NGINX Provider: generated names&para;

Until v3.7.14, the Ingress-NGINX provider replaced the dots of the Ingress and Secret names with dashes
in the names of the routers, services, serversTransports and TLS options it generates.
Two resources named my.ingress and my-ingress thus produced the same names, and one silently overrode the other.

Starting with v3.7.14, the resource names are kept as is: the router of an Ingress named my.ingress
is now default-my.ingress-rule-0-path-0 instead of default-my-ingress-rule-0-path-0.
Dashboards, alerts and API queries relying on the previous names must be updated.

The routers and middlewares generated on the HTTP entry points for an Ingress carrying the nginx.ingress.kubernetes.io/ssl-passthrough annotation are renamed as well.
They are now named after the Ingress rule and path they come from, <namespace>-<ingress>-rule-<rule index>-path-<path index> instead of <namespace>-<ingress>-<host>-http.

#### Kubernetes Gateway API Provider: routes that match a request equally well&para;

Until v3.7.14, two routes on the same listener could give routers with the very same rule.
This occurs, for example, with a route that has no host name and a route that has the host name of the listener.
One of the two routes served the requests, but you could not know which one.
The route could also change at each reload of the configuration.

Starting with v3.7.14, only the route that has precedence serves the requests.
The specification gives precedence to the older route, then to the first route in alphabetical order by {namespace}/{name}.
Traefik does not create the routers of the other routes.
Traefik writes a warning in the log, and gives the name of the router that serves the rule.

#### Kubernetes Gateway API Provider: TLSRoute router names&para;

Until v3.7.14, a TLSRoute attached to several TLS listeners sharing an entry point gave routers with the same name,
and only one of them was kept.

Starting with v3.7.14, the hash suffix of the TLSRoute router names is also derived from the router rule,
so the names of all the TLSRoute routers, and of the services derived from them, change.
Dashboards, alerts and API queries relying on the previous names must be updated.

#### OpenTelemetry Metrics: exponential histograms&para;

Until v3.7.14, the traefik_*_request_duration_seconds histograms were always exported with explicit buckets,
even when OTEL_EXPORTER_OTLP_METRICS_DEFAULT_HISTOGRAM_AGGREGATION was set to base2_exponential_bucket_histogram.

Starting with v3.7.14, these histograms follow this environment variable,
and the metrics.otlp.explicitBoundaries option only applies to explicit bucket histograms.
Dashboards and alerts relying on the bucket series of these histograms must be updated when the exponential aggregation is enabled.

### v3.7.13&para;

#### h2c Upgrade Requests&para;

Starting with v3.7.13, Traefik does not forward the Upgrade: h2c and HTTP2-Settings request headers
to the backends anymore.

Traefik does not implement the deprecated h2c upgrade mechanism, it only serves unencrypted HTTP/2 with prior knowledge.
Forwarding those headers let a backend accept an upgrade that Traefik itself had not negotiated with the client.

A backend that used to accept such an upgrade now serves those requests over HTTP/1.1.
To reach a backend over unencrypted HTTP/2, declare its servers with the h2c scheme:

File (YAML)## Dynamic configuration
http:
  services:
    my-service:
      loadBalancer:
        servers:
        - url: "h2c://private-ip-server-1:8080"

File (TOML)## Dynamic configuration
[http.services]
  [http.services.my-service.loadBalancer]

    [[http.services.my-service.loadBalancer.servers]]
      url = "h2c://private-ip-server-1:8080"

The providers exposing a scheme instead of a server URL take it the same way,
with the traefik.http.services.<service_name>.loadbalancer.server.scheme=h2c label,
the scheme: h2c option of the Kubernetes CRD,
or the traefik.ingress.kubernetes.io/service.serversscheme: h2c Kubernetes Ingress annotation.

#### Request Target Validation&para;

Starting with v3.7.13, a request whose target is rootless, that is a target made of a scheme followed by
something that does not start with a slash, is rejected with a 400 Bad Request response.
Such a target is none of the four forms allowed by rfc9112#section-3.2.

A rootless target, for instance http:example.com/admin, carries no path,
hence escaping the path handling and the routing rules while still designating a resource on the backend.
This rejection is not configurable, as allowing such a target would reintroduce the bypass.

As the validation happens before the routing, the rejected requests are not reported in the access logs.
They are only visible at the DEBUG log level.

#### Consul Catalog and Nomad: colliding service configurations&para;

The Consul Catalog and the Nomad providers build the configuration of each service instance separately,
and then merge all of them together. Until v3.7.13, the instances were identified by the normalized
concatenation of their node, service name and service ID, which is ambiguous: two distinct instances could
produce the same identifier, and the configuration of all but the last of them was silently discarded.

Starting with v3.7.13, this identifier is unambiguous, and every instance contributes to the merge.

Newly detected conflicts

The configurations that were previously discarded are now merged. A router or a middleware defined by
several instances is only kept if all of them define it identically, and a service only if the instances
agree on everything but their servers, which are then pooled together. Otherwise the resource is removed
altogether, an error is logged, and a router served before the upgrade can disappear.
The merge order changes as well, and with it the order of the servers of a load-balancer.

### v3.7.12&para;

#### AliasHeadersStrategy&para;

From version v3.7.12 onwards, a new aliasHeadersStrategy entry point option deprecates and replaces the
underscoreHeadersStrategy option introduced in v3.6.20.

Go canonicalizes header names on dashes only, so it handles X-Auth-User, X_Auth_User and X.Auth.User as three
distinct headers, while the backends deriving their variable names from the header names (CGI, WSGI, PHP, NGINX, ...)
uppercase the name and replace every character that is neither a letter nor a digit with an underscore: for them,
the three names above are the same HTTP_X_AUTH_USER variable.

The underscoreHeadersStrategy option only handles the header names containing an underscore character,
which leaves the other aliasing forms untouched. Its behavior is unchanged.
Underscores are only one of the characters building such an alias: every character HTTP allows in a header name except
the letters, the digits and the dash does, that is !, #, $, %, &, ', *, +, ., ^, _, `, |
and ~. The aliasHeadersStrategy option handles them all:

- keep (default): request headers with an aliasing name are forwarded as is.

- delete: any request header whose name contains a character which is neither a letter, a digit, nor a dash is silently removed from the request.

- reject: any request carrying a header whose name contains a character which is neither a letter, a digit, nor a dash is rejected with a 400 Bad Request response.

The default value is keep, so the existing behavior is preserved.

File (YAML)entryPoints:
  websecure:
    address: ':443'
    http:
      aliasHeadersStrategy: delete

File (TOML)[entryPoints.websecure]
  address = ":443"

  [entryPoints.websecure.http]
    aliasHeadersStrategy = "delete"

CLI--entryPoints.websecure.address=:443
--entryPoints.websecure.http.aliasHeadersStrategy=delete

Setting underscoreHeadersStrategy logs a deprecation warning.
Configuring both options with different values makes the install configuration invalid.

Traefik now logs a warning at startup for every entry point left without this option configured,
as the middlewares managing request headers rely on it to not be spoofed with an aliasing name.

Please check out the entry point aliasHeadersStrategy option
and the Headers with Aliasing Names documentation for more details.

#### TCP and UDP Weighted Services: Negative Weights&para;

Negative weights in a TCP or UDP weighted service are now rejected when the service is built.
Such a configuration previously made the load-balancer selection loop endlessly while holding its lock,
which consumed a CPU core and blocked every subsequent connection to that service until Traefik was restarted.

A weighted service declaring a negative weight is now reported as disabled in the API, with the error attached,
and the routers referencing it are not created.
Replace any negative weight with a positive one, or with 0 to take a child service out of the rotation.

#### TCP and UDP Weighted Services: Child Service Errors&para;

When a child of a TCP or UDP weighted service cannot be built, for instance because it does not exist,
the parent weighted service is now reported as disabled in the API, with the error attached,
as the HTTP weighted service already was.
Such a parent service previously reported neither an error nor a status.

This only changes what is reported: the routers referencing the parent service were already not created.

### v3.7.11&para;

#### Safe naming configuration option&para;

Starting with v3.7.11, the new safeNaming provider option enables collision-safe naming for the routers,
middlewares and services generated by the Kubernetes CRD provider, instead of the current naming scheme, under
which names can collide across namespaces or resources.

Generated names are derived from the identity of the object they come from instead of being flattened and
normalized, and the ones generated for a route are derived from the route index instead of its rule. For example,
for a Kubernetes Service named whoami and an IngressRoute named test.route, both in the default namespace:

default-whoami-80                          ->    default_whoami_80
default-test-route-6b204d94623b3df4370c    ->    default_test.route_0

The option is disabled by default, which preserves the existing behavior.

Observability

These names are user-visible: they appear in the dashboard and API, in the access logs RouterName and ServiceName fields,
and in the router and service labels of the metrics.
Dashboards, alerting rules, and log queries that match on Kubernetes CRD router, middleware or service names must be updated accordingly
when safeNaming is enabled.

Cross-provider references

The generated names are also the ones the other providers reference. When safeNaming is enabled, a namespaced
@kubernetescrd reference, such as the traefik.ingress.kubernetes.io/router.middlewares annotation on an Ingress,
must be of form namespace_name@kubernetescrd instead of namespace-name@kubernetescrd.
A reference left in the legacy form is not resolved, and the routers using it are not created.

Please check out the safeNaming provider documentation for more details.

#### Conflicting TLS options&para;

The TLS options are configured on a router, but they are applied during the TLS handshake, before the routing occurs,
and are therefore mapped to the host names found in the router rule rather than to the router itself.
When several routers on the same entry point serve the same host name with different TLS options,
Traefik cannot decide which options to apply, and falls back to the default TLS options for that host name.

The default TLS options being the fallback of the conflict resolution, they should not be less secure than the options
they can replace: a router relying on a mutual TLS authentication (clientAuth), for example, no longer enforces it
if a conflict on its host name falls back to default TLS options that do not require it.
See GHSA-g55h-rg46-x9c5 for more details.

Starting with v3.7.11, the new core.strictTLSOptions install configuration option disables this fallback:
the routers involved in the conflict are marked in error and are not built at all.

The option is disabled by default, to preserve the existing behavior, but enabling it is recommended:

File (YAML)## Install configuration
core:
  strictTLSOptions: true

File (TOML)## Install configuration
[core]
  strictTLSOptions = true

CLI## Install configuration
--core.strictTLSOptions=true

Disabled routers

This option fails closed: a conflict disables all the routers serving the conflicting host name
on the concerned entry point, until the conflict is resolved.

Please check out the Conflicting TLS Options documentation for more details.

#### Kubernetes CRD: cluster-wide default TLSOption and TLSStore&para;

In the Kubernetes CRD provider, the TLSOption and the TLSStore named default are cluster-wide, whatever
the namespace they are defined in. Anyone allowed to create one in a single namespace can therefore replace the
TLS policy, mutual TLS authentication included, of the routers that do not reference TLS options explicitly.

Starting with v3.7.11, the new defaultTLSResourcesNamespace provider option reserves these resources
to a namespace the cluster operator controls.

The option is empty by default, to preserve the existing behavior, but setting it is recommended:

File (YAML)## Install configuration
providers:
  kubernetesCRD:
    defaultTLSResourcesNamespace: traefik

File (TOML)## Install configuration
[providers.kubernetesCRD]
  defaultTLSResourcesNamespace = "traefik"

CLI## Install configuration
--providers.kubernetescrd.defaultTLSResourcesNamespace=traefik

Ignored resources

A default resource defined outside of the configured namespace is ignored, and cannot be referenced
under its namespaced name either. For a TLSStore, this also applies to the certificates it defines.

Please check out the Kubernetes CRD provider documentation for more details.

### v3.7.10&para;

#### Kubernetes Gateway API Provider: generated router, middleware, and service names&para;

Starting with v3.7.10, the Kubernetes Gateway API provider derives the hash suffix of the router names it generates from all the route, Gateway, and listener identifying fields, instead of from the route rule alone.
This is required to prevent distinct routes whose namespace, name, Gateway, and listener happen to concatenate to the same string from colliding on a single generated router name.

Generated router names keep the same overall shape:

<route kind>-<route namespace>-<route name>-gw-<gateway namespace>-<gateway name>-ep-<entry point>-<rule index>-<hash>

but the <hash> suffix changes, since it is no longer computed from the route rule alone.

For example, an HTTPRoute named http-app-1 in the default namespace previously generated the router httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-af329269dd38031b03e3 and is now generated as
httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-799bcbf0c2317c5d1c93.

Middleware names are derived from the router name, so they change accordingly, for example <router name>-requestheadermodifier-0.

Generated service names were previously built from the backend reference only:

<backend namespace>-<backend name>-<port>

They are now prefixed with the route rule they are generated for:

<router name>-svc-<backend namespace>-<backend name>-<backend index>

For example, a whoami backend in the default namespace previously exposed as default-whoami-http-80@kubernetesgateway is now exposed as
httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-799bcbf0c2317c5d1c93-svc-default-whoami-0@kubernetesgateway.

Observability

These names are user-visible: they appear in the dashboard and API, in the access logs RouterName and ServiceName fields, and in the router/service labels of the metrics.
Dashboards, alerting rules, and log queries that match on Gateway API router, middleware, or service names must be updated accordingly.

#### Kubernetes Gateway API Provider&para;

Starting with v3.7.10, the Kubernetes Gateway API provider supports version v1.6.1 of the specification.

TCPRoute graduated to the Standard channel in Gateway API v1.6.0, with a new v1 version.
Traefik v3.7 still watches TCPRoute through its v1alpha2 version,
which the Standard channel CRDs no longer serve.

If you use TCPRoute and upgrade to Gateway API v1.6.1 CRDs,
you must install the experimental channel CRDs.
The experimentalChannel option remains required to enable TCPRoute support in Traefik.

Standard channel CRDs with experimentalChannel enabled

Traefik cannot watch the v1alpha2 version of TCPRoute, and the Kubernetes Gateway provider
never completes its startup: no Gateway API resource is served, not only TCPRoute.
No error is logged, Traefik keeps running, and other providers are unaffected.

Traefik v3.7 remains backward compatible with the v1.5.x CRDs: upgrading the CRDs in the cluster is only required to rely on the v1.6.1 resources.

Upcoming in v3.8

Traefik v3.8 will require updating the Gateway API CRDs to v1.6.x, and in return the experimentalChannel option will no longer be needed for TCPRoute.

(Optional) Apply v1.6.1 CRDs:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.1/standard-install.yaml

For the experimental channel (needed for TCPRoute):

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.6.1/experimental-install.yaml

### v3.7.9&para;

#### HTTP/1 CONNECT requests&para;

Starting with v3.7.9, HTTP/1 CONNECT requests are rejected with a 501 Not Implemented response.

HTTP/1 CONNECT requests were not functional before this change, so this rejection makes it explicit.

### v3.7.8&para;

#### Kubernetes CRD: Errors middleware errorRequestHeaders&para;

The errorRequestHeaders option, introduced in v3.6.15 for the Errors middleware,
was not exposed on the Kubernetes CRD provider.
Starting with v3.7.8, it can now be configured on the Middleware CRD.

To use this new option, the Kubernetes CRDs must be updated in the cluster before upgrading Traefik.
To do so, please apply the CRDs manifest for v3.7:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.7/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

Please check out the Error Pages middleware documentation for more details.

### v3.7.7&para;

#### Wildcard Host matcher&para;

From version v3.7.7 onwards, the Host matcher treats a bare * as a catch-all, consistent with the TCP HostSNI(*) matcher.
Host(`*`) now matches every request regardless of its host, including requests with no host at all.

Previously, the * was treated as a single wildcard label, so Host(`*`) only matched hosts made of a single segment (e.g. localhost) and not multi-segment hosts (e.g. example.com).

Please check out the HTTP routing rules documentation for more details.

### v3.7.6&para;

#### Kubernetes Gateway API Provider: generated service and middleware names&para;

Starting with v3.7.6, the Kubernetes Gateway API provider derives the name of the services and middlewares it generates from the route rule they belong to, instead of from the backend reference alone.
This is required to prevent distinct route rules referencing the same backend from colliding on a single generated configuration.

Generated service names were previously built from the backend reference only:

<backend namespace>-<backend name>-<port>

They are now prefixed with the route rule they are generated for:

<route kind>-<route namespace>-<route name>-gw-<gateway namespace>-<gateway name>-ep-<entry point>-<rule index>-<rule hash>-svc-<backend namespace>-<backend name>-<backend index>

For example, a whoami backend in the default namespace previously exposed as default-whoami-http-80@kubernetesgateway is now exposed as
httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-af329269dd38031b03e3-svc-default-whoami-0@kubernetesgateway.

Observability

These names are user-visible: they appear in the dashboard and API, in the access logs ServiceName field, and in the service label of the metrics.
Dashboards, alerting rules, and log queries that match on Gateway API service names must be updated accordingly.

#### UnderscoreHeadersStrategy&para;

Deprecated since v3.7.12

Please use the aliasHeadersStrategy option instead,
which handles every aliasing character instead of the underscore only.

From version v3.6.20 onwards, a new underscoreHeadersStrategy entry point option defines how request headers with
underscores in their names are handled before routing:

- keep (default): request headers with underscores are forwarded as is.

- delete: any request header whose name contains an underscore character is silently removed from the request.

- reject: any request carrying a header whose name contains an underscore character is rejected with a 400 Bad Request response.

The default value is keep, so the existing behavior is preserved.

This option exists because underscores are valid characters in HTTP header names, but Go canonicalizes header names only on dashes.
As a result, a middleware managing a header in its dash form (e.g. X-Auth-User set by the ForwardAuth authResponseHeaders option)
does not see, and therefore cannot overwrite or remove, an underscore variant of that header (e.g. X_Auth_User).

Many backends map both forms to the same variable (CGI, WSGI, PHP, NGINX, ...): for them, X-Auth-User and X_Auth_User
are the same header. Against such a backend, a client can smuggle the underscore variant past a middleware that only manages
the dash form, and have the backend read the spoofed value, bypassing the protection the middleware was meant to provide.

Security

When an entry point fronts a backend that interprets underscores and dashes in header names identically,
keeping the default keep strategy is not recommended, as it leaves the backend open to the header spoofing described above.
Set underscoreHeadersStrategy to delete or reject on such entry points.

### v3.7.3&para;

#### Kubernetes Gateway API Provider&para;

Starting with v3.7.3, the QPS and Burst values of the Kubernetes client used by the Kubernetes Gateway API provider have been increased to 50 and 100 respectively (10x the default values of the Kubernetes client).

The Kubernetes Gateway API provider writes status updates intensively to comply with the Kubernetes Gateway API specification.
This change helps avoid performance issues related to Kubernetes API rate limiting, which can increase the setup time when a new routing configuration is built.

These values are configurable through the kubernetesGateway.qps
and kubernetesGateway.burst provider options.

#### BasicAuth Middleware&para;

From version v3.7.3 onwards, the BasicAuth middleware requires a non-empty users configuration in order to be built successfully.
Previously, the middleware would be built successfully but always return a 401 status code for any request.
Now, an error occurs and any routers using it will be unmounted. For the same request, a 404 status code is served instead of a 401 status code.

#### StripPrefix and StripPrefixRegex Middleware&para;

From version v3.7.3 onwards, the StripPrefix middleware and the StripPrefixRegex middleware reject requests (400 Bad Request)
when stripping the configured prefix produces a path that differs from its normalised form
(i.e. a path containing . or .. segments that would be collapsed by normalisation).

This prevents the stripped path from being interpreted as a different resource by the upstream service.

Examples with a configured prefix of /api:

Request path
Path after strip
Normalised path
Result

/api/foo
/foo
/foo
200 (sent)

/api/
/
/
200 (sent)

/api./foo
/./foo
/foo
400

/api../foo
/../foo
/foo
400

### v3.7.1&para;

#### Kubernetes providers: crossProviderNamespaces&para;

In v3.7.1, a new crossProviderNamespaces option is available on the Kubernetes CRD, Ingress, and Gateway providers.

Traefik offers the possibility to reference resources from one provider to another (cross-provider references).

However, in the context of Kubernetes providers,
those references (e.g. myservice@kubernetescrd) allow a user to cross namespace boundaries,
as well as exposing @internal services, that only the operator should be able to expose.

This new crossProviderNamespaces option restricts in which namespaces Kubernetes resources are allowed to use cross-provider references.

The behavior is as follows:

Value
Behavior

not set
All Kubernetes resources can declare cross-provider references.

[]
Every Kubernetes resource declaring a cross-provider reference is rejected.

["ns-a"]
Only Kubernetes resources in the listed namespaces can declare cross-provider references.

Please check out the Kubernetes CRD, Kubernetes Ingress,
and Kubernetes Gateway provider documentation for more details.

### v3.7.0&para;

#### Ingress NGINX Provider&para;

Starting with v3.7.0, the Ingress NGINX provider now supports the nginx.ingress.kubernetes.io/custom-headers annotation to add custom headers to the response forwarded to the client.

Therefore, in the corresponding RBACs (see KubernetesIngressNGINX provider RBACs) the configmaps right has been added.

Required RBAC Updates:

  ...
  - apiGroups:
      - ""
    resources:
      - configmaps
    verbs:
      - list
      - watch
  ...

#### Kubernetes Gateway API Provider&para;

Starting with v3.7.0, the Kubernetes Gateway API provider supports version v1.5.1 of the specification,
which requires the Gateway API CRDs to be updated.

TLSRoute has graduated to the Standard channel and no longer requires the experimentalChannel option.
The experimentalChannel option is now only needed for TCPRoute.

Apply Updated CRDs:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.5.1/standard-install.yaml

For the experimental channel:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.5.1/experimental-install.yaml

#### Kubernetes CRD Provider&para;

To use the new options of the retry middleware or the new ingressClassName field with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.7/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

#### Wildcard Host and HostSNI&para;

Since v3.7.0, the Host and HostSNI matchers support wildcard subdomain matching (e.g., *.example.com).
This allows matching any direct subdomain of a domain with a single-level wildcard prefix.
For example, *.example.com matches foo.example.com but not foo.bar.example.com or example.com itself.

This feature is only available with the v3 rule syntax (the default).

##### TLSOptions with Wildcard Domains&para;

Since v3.7.0, TLSOptions can now be associated with routers using wildcard Host and HostSNI matchers (e.g., Host(*.example.com)).
This enables configuring different TLS options for wildcard domains.

Previously, TLSOptions selection was limited to exact Host matches, and using HostRegexp or wildcards would fall back to the default TLS options with a warning message like: No domain found in rule HostRegexp(...) the TLS option foo cannot be applied.

Note: TLSOptions for HostRegexp matchers remains unsupported. Use wildcard Host matchers as an alternative.

### v3.6.25&para;

#### Kubernetes Gateway API Provider: generated router, middleware, and service names&para;

Starting with v3.6.25, the Kubernetes Gateway API provider derives the hash suffix of the router names it generates from all the route, Gateway, and listener identifying fields, instead of from the route rule alone.
This is required to prevent distinct routes whose namespace, name, Gateway, and listener happen to concatenate to the same string from colliding on a single generated router name.

Generated router names keep the same overall shape:

<route kind>-<route namespace>-<route name>-gw-<gateway namespace>-<gateway name>-ep-<entry point>-<rule index>-<hash>

but the <hash> suffix changes, since it is no longer computed from the route rule alone.

For example, an HTTPRoute named http-app-1 in the default namespace previously generated the router httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-af329269dd38031b03e3 and is now generated as
httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-799bcbf0c2317c5d1c93.

Middleware names are derived from the router name, so they change accordingly, for example <router name>-requestheadermodifier-0.

Generated service names were previously built from the backend reference only:

<backend namespace>-<backend name>-<port>

They are now prefixed with the route rule they are generated for:

<router name>-svc-<backend namespace>-<backend name>-<backend index>

For example, a whoami backend in the default namespace previously exposed as default-whoami-http-80@kubernetesgateway is now exposed as
httproute-default-http-app-1-gw-default-my-gateway-ep-web-0-799bcbf0c2317c5d1c93-svc-default-whoami-0@kubernetesgateway.

Observability

These names are user-visible: they appear in the dashboard and API, in the access logs RouterName and ServiceName fields, and in the router/service labels of the metrics.
Dashboards, alerting rules, and log queries that match on Gateway API router, middleware, or service names must be updated accordingly.

### v3.6.24&para;

#### Kubernetes CRD: Errors middleware errorRequestHeaders&para;

The errorRequestHeaders option, introduced in v3.6.15 for the Errors middleware,
was not exposed on the Kubernetes CRD provider.
Starting with v3.6.24, it can now be configured on the Middleware CRD.

To use this new option, the Kubernetes CRDs must be updated in the cluster before upgrading Traefik.
To do so, please apply the CRDs manifest for v3.6:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.6/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

Please check out the Error Pages middleware documentation for more details.

#### HTTP/1 CONNECT requests&para;

Starting with v3.6.24, HTTP/1 CONNECT requests are rejected with a 501 Not Implemented response.

HTTP/1 CONNECT requests were not functional before this change, so this rejection makes it explicit.

### v3.6.22&para;

#### UnderscoreHeadersStrategy&para;

Deprecated since v3.7.12

Please use the aliasHeadersStrategy option instead,
which handles every aliasing character instead of the underscore only.

From version v3.6.22 onwards, a new underscoreHeadersStrategy entry point option defines how request headers with
underscores in their names are handled before routing:

- keep (default): request headers with underscores are forwarded as is.

- delete: any request header whose name contains an underscore character is silently removed from the request.

- reject: any request carrying a header whose name contains an underscore character is rejected with a 400 Bad Request response.

The default value is keep, so the existing behavior is preserved.

This option exists because underscores are valid characters in HTTP header names, but Go canonicalizes header names only on dashes.
As a result, a middleware managing a header in its dash form (e.g. X-Auth-User set by the ForwardAuth authResponseHeaders option)
does not see, and therefore cannot overwrite or remove, an underscore variant of that header (e.g. X_Auth_User).

Many backends map both forms to the same variable (CGI, WSGI, PHP, NGINX, ...): for them, X-Auth-User and X_Auth_User
are the same header. Against such a backend, a client can smuggle the underscore variant past a middleware that only manages
the dash form, and have the backend read the spoofed value, bypassing the protection the middleware was meant to provide.

Security

When an entry point fronts a backend that interprets underscores and dashes in header names identically,
keeping the default keep strategy is not recommended, as it leaves the backend open to the header spoofing described above.
Set underscoreHeadersStrategy to delete or reject on such entry points.

### v3.6.19&para;

#### Kubernetes Gateway API Provider&para;

Starting with v3.6.19, the QPS and Burst values of the Kubernetes client used by the Kubernetes Gateway API provider have been increased to 50 and 100 respectively (10x the default values of the Kubernetes client).

The Kubernetes Gateway API provider writes status updates intensively to comply with the Kubernetes Gateway API specification.
This change helps avoid performance issues related to Kubernetes API rate limiting, which can increase the setup time when a new routing configuration is built.

These values are configurable through the kubernetesGateway.qps
and kubernetesGateway.burst provider options.

#### BasicAuth Middleware&para;

From version v3.6.19 onwards, the BasicAuth middleware requires a non-empty users configuration in order to be built successfully.
Previously, the middleware would be built successfully but always return a 401 status code for any request.
Now, an error occurs and any routers using it will be unmounted. For the same request, a 404 status code is served instead of a 401 status code.

#### StripPrefix and StripPrefixRegex Middleware&para;

From version v3.6.19 onwards, the StripPrefix middleware and the StripPrefixRegex middleware reject requests (400 Bad Request)
when stripping the configured prefix produces a path that differs from its normalised form
(i.e. a path containing . or .. segments that would be collapsed by normalisation).

This prevents the stripped path from being interpreted as a different resource by the upstream service.

Examples with a configured prefix of /api:

Request path
Path after strip
Normalised path
Result

/api/foo
/foo
/foo
200 (sent)

/api/
/
/
200 (sent)

/api./foo
/./foo
/foo
400

/api../foo
/../foo
/foo
400

### v3.6.17&para;

#### Kubernetes providers: crossProviderNamespaces&para;

In v3.6.17, a new crossProviderNamespaces option is available on the Kubernetes CRD, Ingress, and Gateway providers.

Traefik offers the possibility to reference resources from one provider to another (cross-provider references).

However, in the context of Kubernetes providers,
those references (e.g. myservice@kubernetescrd) allow a user to cross namespace boundaries,
as well as exposing @internal services, that only the operator should be able to expose.

This new crossProviderNamespaces option restricts in which namespaces Kubernetes resources are allowed to use cross-provider references.

The behavior is as follows:

Value
Behavior

not set
All Kubernetes resources can declare cross-provider references.

[]
Every Kubernetes resource declaring a cross-provider reference is rejected.

["ns-a"]
Only Kubernetes resources in the listed namespaces can declare cross-provider references.

Please check out the Kubernetes CRD, Kubernetes Ingress,
and Kubernetes Gateway provider documentation for more details.

### v3.6.16&para;

#### Docker provider: minimum Docker Engine version&para;

Starting with v3.6.16, the Docker provider requires Docker API version v1.40 or
above (Docker Engine v19.03).
Users running older (end of life) versions of Docker Engine should update their
Docker Engine or use the DOCKER_API_VERSION
environment variable to override the API version used by Traefik.

### v3.6.15&para;

In v3.6.15, a new errorRequestHeaders option has been added to the Errors middleware.

By default, the behavior is unchanged: all original request headers are forwarded to the error page service.
If the error page service is in a separate trust domain, consider using errorRequestHeaders to restrict which headers are forwarded.

Please check out the Error Pages middleware documentation for more details.

### v3.6.14&para;

#### Kubernetes CRD: Chain middleware and allowCrossNamespace&para;

In v3.6.14, the Chain middleware now honors the Kubernetes CRD provider's allowCrossNamespace option.
Previously, a Chain could reference middlewares in other namespaces regardless of the allowCrossNamespace configuration.

If allowCrossNamespace is set to false (the default) and a Chain middleware references a middleware in a different namespace from its own,
the whole Chain is now rejected and an error is logged.

#### ForwardAuth middleware: trustForwardHeader&para;

Starting with v3.6.14, the trustForwardHeader option has been deprecated and will be removed in the next major version.
Configure the trusted IPs at the EntryPoint level by using the forwardedHeaders.trustedIPs option,
and set trustForwardHeader to true on this middleware.

When trustForwardHeader is not explicitly set, Traefik logs a warning as its behavior is inconsistent:
some X-Forwarded-* headers (e.g. X-Forwarded-For, X-Forwarded-Proto) are removed while others (e.g. X-Forwarded-Prefix) are forwarded untouched.

To silence the warning and avoid security concerns, explicitly set trustForwardHeader to true or false in your ForwardAuth middleware configuration.

Please check out the ForwardAuth middleware documentation for more details.

### v3.6.9&para;

#### maxResponseBodySize configuration on ForwardAuth middleware&para;

In v3.6.9, a new maxResponseBodySize option has been added to the ForwardAuth middleware configuration.
The default value for this option is -1, which means there is no limit to the response body size.
However, it is strongly recommended to set this option to a suitable value to avoid performance and security issues,
such as DoS attacks and memory exhaustion.

Please check out the ForwardAuth middleware documentation for more details.

#### Kubernetes CRD Provider&para;

To use the new maxResponseBodySize option in the ForwardAuth middleware with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.6/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

### v3.6.8&para;

#### Health Check Request Path&para;

Since v3.6.8, the configured path for the health check request is now verified to be a relative URL, and the health check will fail if it is not.

### v3.6.7&para;

#### Encoded Characters Configuration Default Values&para;

Since v3.6.7, the options for encoded characters now have a true default value.
This means that Traefik will not reject requests with a path containing a specific set of encoded characters by default.
It is now up to the users to configure the security hardening of encoded characters.

Here is the list of the encoded characters that can be configured to false to disallow them:

Encoded Character
Character
Config options
Default value

%2f or %2F
/ (slash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedSlash
true

%5c or %5C
\ (backslash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedBackSlash
true

%00
NULL (null character)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedNullCharacter
true

%3b or %3B
; (semicolon)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedSemicolon
true

%25
% (percent)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedPercent
true

%3f or %3F
? (question mark)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedQuestionMark
true

%23
# (hash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedHash
true

Note: This check is not done against query parameters,
but only against the request path as defined
in RFC3986 section-3.

Please check out the entrypoint encodedCharacters option documentation
for more details.

### v3.6.4&para;

#### Encoded Characters in Request Path&para;

Starting with v3.6.4, for security reasons, Traefik now rejects requests with a path containing a specific set of encoded characters by default.

When such a request is received, Traefik responds with a 400 Bad Request status code.

Here is the list of the encoded characters that are rejected by default, along with the corresponding configuration option to allow them:

Encoded Character
Character
Config option to allow the encoded character

%2f or %2F
/ (slash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedSlash

%5c or %5C
\ (backslash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedBackSlash

%00
NULL (null character)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedNullCharacter

%3b or %3B
; (semicolon)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedSemicolon

%25
% (percent)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedPercent

%3f or %3F
? (question mark)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedQuestionMark

%23
# (hash)
entryPoints.<name>
.http.encodedCharacters
.allowEncodedHash

Please check out the entrypoint encodedCharacters option documentation for more details.

### v3.6.2&para;

#### Ingress NGINX Provider&para;

The KubernetesIngressNGINX Provider is no longer experimental in v3.6.2 and can be enabled without the experimental.kubernetesIngressNGINX option.

Deprecated Configuration:

Experimental kubernetesIngressNGINX option (deprecated)

File (YAML)experimental:
  kubernetesIngressNGINX: true

File (TOML)[experimental]
    kubernetesIngressNGINX=true

CLI--experimental.kubernetesIngressNGINX=true

Migration Steps:

- Remove the kubernetesIngressNGINX option from the experimental section

- Configure the provider using the kubernetesIngressNGINX Provider documentation

### v3.6.0&para;

#### Kubernetes Gateway API Provider&para;

Starting with v3.6.0, the Kubernetes Gateway API provider only supports version v1.4.0 of the specification,
which requires the Gateway API CRDs to be updated.

Apply Updated CRDs:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.4.0/standard-install.yaml

For the experimental channel:

kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.4.0/experimental-install.yaml

#### Kubernetes CRD Provider&para;

To use the new leasttime load-balancer algorithm with the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.6/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

### v3.5.4&para;

#### Certificate Metric Renamed with OpenTelemetry&para;

Starting with v3.5.4, and when using OpenTelemetry, the traefik_tls_certs_not_after_milliseconds metric is renamed to traefik_tls_certs_not_after_seconds.
This change aligns the metric name with its real unit precision, which is in seconds.

### v3.5.2&para;

#### Deprecation of ProxyProtocol option&para;

Starting with v3.5.2, the proxyProtocol option for TCP LoadBalancer is deprecated.
This option can now be configured at the TCPServersTransport level, please check out the documentation for more details.

##### Kubernetes CRD Provider&para;

To use the new proxyprotocol option in the Kubernetes CRD provider, you need to update your CRDs.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.5/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

### v3.5.0&para;

#### Observability&para;

##### TraceVerbosity on Routers and Entrypoints&para;

Starting with v3.5.0, a new traceVerbosity option is available for both entrypoints and routers.
This option allows you to control the level of detail for tracing spans.
Routers can override the value inherited from their entrypoint.

Impact:

- If you rely on tracing, review your configuration to explicitly set the desired verbosity level.

- Existing configurations will default to minimal unless overridden, which will result in fewer spans being generated than before.

Possible values are:

- minimal: produces a single server span and one client span for each request processed by a router.

- detailed: enables the creation of additional spans for each middleware executed for each request processed by a router.

See the updated documentation for entrypoints and dynamic routers.

##### K8s Resource Attributes&para;

Since v3.5.0, the semconv attributes k8s.pod.name and k8s.pod.uid are injected automatically in OTel resource attributes when OTel tracing/logs/metrics are enabled.

For that purpose, the following right has to be added to the Traefik Kubernetes RBACs:

  ...
  - apiGroups:
      - ""
    resources:
      - pods
    verbs:
      - get
  ...

### v3.4.5&para;

#### MultiPath TCP&para;

Since v3.4.5, the MultiPath TCP support introduced with v3.4.2 has been removed.
It appears that enabling MPTCP on some platforms can cause Traefik to stop with the following error logs message:

- set tcp X.X.X.X:X->X.X.X.X:X: setsockopt: operation not supported

However, it can be re-enabled by setting the multipathtcp variable in the GODEBUG environment variable, see the related go documentation.

### v3.4.1&para;

#### Request Path Normalization&para;

Starting with v3.4.1, request paths are now normalized according to RFC 3986 standards for better consistency and security.

Normalization Process:

- Unreserved Character Decoding: Characters like %2E (.) are decoded to their literal form

- Case Normalization: Percent-encoded characters are uppercased (%2e becomes %2E)

This follows RFC 3986 percent-encoding normalization and case normalization standards.

Processing Order:

- Path normalization (cannot be disabled)

- Path sanitization (if enabled)

#### Reserved Character Handling in Routing&para;

Starting with v3.4.1, reserved characters (per RFC 3986) remain encoded during router rule matching to prevent routing ambiguity.

Why This Matters:
Reserved characters change the meaning of request paths when decoded. Keeping them encoded during routing prevents security vulnerabilities and ensures predictable routing behavior.

#### Request Path Matching Examples&para;

The following table illustrates how path matching behavior has changed:

Request Path
Router Rule
Traefik v3.4.0
Traefik v3.4.1
Explanation

/foo%2Fbar
PathPrefix(`/foo/bar`)
Match
No match
%2F (/) stays encoded, preventing false matches

/foo/../bar
PathPrefix(`/foo`)
No match
No match
Path traversal is sanitized away

/foo/../bar
PathPrefix(`/bar`)
Match
Match
Resolves to /bar after sanitization

/foo/%2E%2E/bar
PathPrefix(`/foo`)
Match
No match
Encoded dots normalized then sanitized

/foo/%2E%2E/bar
PathPrefix(`/bar`)
No match
Match
Resolves to /bar after normalization + sanitization

### v3.3 to v3.4&para;

#### Kubernetes CRD Provider&para;

##### Load-Balancing Strategy Updates&para;

Starting with v3.4, HTTP service definitions now support additional load-balancing strategies for better traffic distribution.

Apply Updated CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.4/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

New Strategy Values:

- wrr (Weighted Round Robin)

- p2c (Power of Two Choices)

Deprecation

The RoundRobin strategy is deprecated but still supported (equivalent to wrr). It will be removed in the next major release.

Refer to the HTTP Services Load Balancing documentation for detailed information.

##### ServersTransport CA Certificate Configuration&para;

A new rootCAs option has been added to the ServersTransport and ServersTransportTCP CRDs. It supports both ConfigMaps and Secrets for CA certificates and replaces the rootCAsSecrets option.

Apply Updates:

# Update CRDs
kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.4/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

# Update RBACs
kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.4/docs/content/reference/dynamic-configuration/kubernetes-crd-rbac.yml

New Configuration Format:

---
apiVersion: traefik.io/v1alpha1
kind: ServersTransport
metadata:
  name: foo
  namespace: bar
spec:
  rootCAs:
    - configMap: ca-config-map
    - secret: ca-secret

---
apiVersion: traefik.io/v1alpha1
kind: ServersTransportTCP
metadata:
  name: foo
  namespace: bar
spec:
  rootCAs:
    - configMap: ca-config-map
    - secret: ca-secret

Deprecation

The rootCAsSecrets option (Secrets only) is still supported but deprecated. It will be removed in the next major release.

#### Rule Syntax Configuration&para;

In v3.4, rule syntax configuration options will be removed in the next major version.

Deprecated Options:

- core.defaultRuleSyntax (static configuration)

- ruleSyntax (router option)

These options were transitional helpers for migrating from v2 to v3 syntax. Please ensure all router rules use v3 syntax before the next major release.

### v3.3.6&para;

#### Request Path Sanitization&para;

Starting with v3.3.6, incoming request paths are now automatically cleaned before processing for security and consistency.

What's Changed:

The following path segments are now interpreted and collapsed:

- /../ (parent directory references)

- /./ (current directory references)

- Duplicate slash segments (//)

Disabling Sanitization:

# EntryPoint HTTP configuration
entryPoints:
  web:
    address: ":80"
    http:
      sanitizePath: false  # Not recommended

Security Warning

Setting sanitizePath: false is not safe. This option should only be used with legacy clients that don't properly URL-encode data. Always ensure requests are properly URL-encoded instead of disabling this security feature.

Example Risk:
Base64 data containing "/" characters can lead to unsafe routing when path sanitization is disabled and the data isn't URL-encoded.

### v3.3.5&para;

#### Compress Middleware Default Encodings&para;

In v3.3.5, the default compression algorithms have been reordered to favor gzip compression.

New Default: gzip, br, zstd

This change affects requests that either:

- Don't specify preferred algorithms in the Accept-Encoding header

- Have no order preference in their Accept-Encoding header

The reordering helps ensure better compatibility with older clients that may not support newer compression algorithms.

### v3.3.4&para;

#### OpenTelemetry Request Duration Metric&para;

In v3.3.4, the OpenTelemetry Request Duration metric unit has been standardized to match other providers and naming conventions.

Change Details:

- Metric: traefik_(entrypoint|router|service)_request_duration_seconds

- Old Unit: Milliseconds

- New Unit: Seconds

This change ensures consistency across all metrics providers and follows standard naming conventions.

### v3.2 to v3.3&para;

#### ACME DNS Certificate Resolver&para;

In v3.3, DNS challenge configuration options have been reorganized for better clarity.

Migration Required:

Deprecated Option
New Option

acme.dnsChallenge.delaybeforecheck
acme.dnsChallenge.propagation.delayBeforeChecks

acme.dnsChallenge.disablepropagationcheck
acme.dnsChallenge.propagation.disableChecks

#### Tracing Global Attributes&para;

In v3.3, the tracing configuration has been clarified to better reflect its purpose.

Migration Required:

- Old: tracing.globalAttributes

- New: tracing.resourceAttributes

The old option name was misleading as it specifically adds resource attributes for the collector, not global span attributes.

### v3.2.2&para;

#### Swarm Provider Label Updates&para;

In v3.2.2, Swarm-specific labels have been deprecated and will be removed in a future version.

Migration Required:

Deprecated Label
New Label

traefik.docker.network
traefik.swarm.network

traefik.docker.lbswarm
traefik.swarm.lbswarm

### v3.2.1&para;

#### X-Forwarded-Prefix Header Changes&para;

In v3.2.1, the X-Forwarded-Prefix header is now handled like other X-Forwarded-* headers - Traefik removes it when sent from untrusted sources.

This change improves security by preventing header spoofing from untrusted clients. Refer to the Forwarded headers documentation for configuration details.

### v3.1 to v3.2&para;

#### Kubernetes CRD Provider&para;

New optional fields have been added to several CRDs. These updates are backward compatible and only add new functionality.

Apply the latest CRDs:

kubectl apply -f https://raw.githubusercontent.com/traefik/traefik/v3.3/docs/content/reference/dynamic-configuration/kubernetes-crd-definition-v1.yml

Updated Resources:

- TraefikService (PR #11032)

- RateLimit & InFlightReq middlewares (PR #9747)

- Compress middleware (PR #10943)

#### Kubernetes Gateway Provider Standard Channel&para;

Starting with v3.2, the Kubernetes Gateway Provider now supports GRPCRoute resources.

Therefore, in the corresponding RBACs (see KubernetesGateway provider RBACs),
the grcroutes and grpcroutes/status rights have to be added.

Required RBAC Updates:

...
- apiGroups:
    - gateway.networking.k8s.io
  resources:
    - grpcroutes
  verbs:
    - get
    - list
    - watch
- apiGroups:
    - gateway.networking.k8s.io
  resources:
    - grpcroutes/status
  verbs:
    - update
...

#### Kubernetes Gateway Provider Experimental Channel&para;

Due to breaking changes in Kubernetes Gateway v1.2.0-rc1, Traefik v3.3 only supports Kubernetes Gateway v1.2.x when experimental features are enabled.

New Feature: BackendTLSPolicy Support

The provider now supports BackendTLSPolicy resources.

Therefore, in the corresponding RBACs (see KubernetesGateway provider RBACs),
the backendtlspolicies and backendtlspolicies/status rights have to be added.

Required RBAC Updates:

  ...
  - apiGroups:
      - ""
    resources:
      - configmaps
    verbs:
      - get
      - list
      - watch
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - backendtlspolicies
    verbs:
      - get
      - list
      - watch
  - apiGroups:
      - gateway.networking.k8s.io
    resources:
      - backendtlspolicies/status
    verbs:
      - update
  ...

### v3.1.0 to v3.1.1&para;

#### IngressClass Lookup&para;

The disableIngressClassLookup option has been deprecated and will be removed in the next major version.

Migration Required:

- Old: disableIngressClassLookup

- New: disableClusterScopeResources

The new option provides broader control over cluster scope resources discovery, including both IngressClass and Nodes resources.

### v3.0 to v3.1&para;

#### Kubernetes Provider RBACs&para;

Starting with v3.1, Traefik's Kubernetes Providers use the EndpointSlices API (requires Kubernetes >=v1.21) for service endpoint discovery. This change also introduces NodePort load-balancing capabilities.

The following RBAC updates are required for all Kubernetes providers:

- Remove endpoints permissions and add endpointslices:

# Remove this section from your RBAC
# - apiGroups: [""]
#   resources: ["endpoints"]
#   verbs: ["get", "list", "watch"]

# Add this section instead
- apiGroups:
    - discovery.k8s.io
  resources:
    - endpointslices
  verbs:
    - list
    - watch

- Add nodes permissions for NodePort support:

- apiGroups:
    - ""
  resources:
    - nodes
  verbs:
    - get
    - list
    - watch

Affected Providers

These changes apply to:

- KubernetesIngress provider

- KubernetesCRD provider

- KubernetesGateway provider

##### Gateway API: KubernetesGateway Provider&para;

The KubernetesGateway Provider is no longer experimental in v3.1 and can be enabled without the experimental.kubernetesgateway option.

Deprecated Configuration:

Experimental kubernetesgateway option (deprecated)

File (YAML)experimental:
  kubernetesgateway: true

File (TOML)[experimental]
    kubernetesgateway=true

CLI--experimental.kubernetesgateway=true

Migration Steps:

- Remove the kubernetesgateway option from the experimental section

- Configure the provider using the KubernetesGateway Provider documentation