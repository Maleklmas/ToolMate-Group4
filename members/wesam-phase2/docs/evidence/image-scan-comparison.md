# Image scan: base image vs hardened runtime image (Trivy 0.77.0, 2026-12-21)

| Image | Critical | High | Medium | Low |
|---|---|---|---|---|
| node:22-alpine (unchanged base) | 1 | 37 | 22 | 4 |
| toolmate-api:local (runtime stage) | 0 | 0 | 0 | 0 |

Highest finding in the base image: **CRITICAL CVE-2026-137199 in cross-spawn 7.0.6**, a dependency of
the npm CLI bundled in `node:22-alpine` (fixed in 7.1.0). The remaining HIGH findings are in npm's own
dependencies (tar, brace-expansion, pacote, sigstore, picomatch, ip-address) and in busybox
(CVE-2026-124747, fixed in 1.38.0-r12).

How it was handled in the Dockerfile runtime stage:
1. `apk upgrade --no-cache` installs the fixed busybox / ssl_client packages.
2. npm, npx, corepack and yarn are removed from the runtime image; the application never runs them,
   and production dependencies are copied from the separate `prod-deps` stage.
3. The image runs as the unprivileged `node` user.

Result: 0 vulnerabilities of any severity in `toolmate-api:local`; the Trivy gate
(CRITICAL, ignore-unfixed, exit code 1) passes. Raw reports: `trivy-base.json`, `trivy-runtime.json`.
