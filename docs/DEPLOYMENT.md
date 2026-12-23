# DEPLOYMENT.md

## Production Architecture

`GitHub main → Cloudflare Pages build → Cloudflare DNS/edge → saltylabworks.com`

 - **Source:** Public repository `https://github.com/jmsaladomacias-eng/saltylabworks-website`, production branch `main`.
 - **Build/hosting:** Cloudflare Pages project `saltylabworks-website`; framework Astro; build command `npm run build`; output directory `dist`; root directory repository root; no environment variables required.
 - **Domains:** `saltylabworks.com`, `www.saltylabworks.com`, and the Pages URL `saltylabworks-website.pages.dev`; SSL is enabled.
 - **DNS:** Cloudflare manages DNS. Apex and `www` use proxied CNAME records to the Pages hostname. Existing MX and TXT records are preserved.
 - **Runtime scope:** Purely static assets (`HTML`, `CSS`, `JS`, media); no backend, database, CMS, authentication, Worker, or Kubernetes infrastructure.

## Target Git and Deployment Lifecycle

The current operational process is:

- `main` is the production branch.
- Feature branches contain isolated changes.
- Pull Requests are the integration, review, and approval mechanism.
- Cloudflare Pages builds the production source from `main` using `npm run build` and publishes `dist/`.
- A verify-only GitHub Actions workflow (`.github/workflows/ci.yml`, PRs to `main`: `npm ci`, Playwright Chromium install, `npm test`, `npm audit --audit-level=high`) is present on `main` (merged via PR #1, `3beec6b`). It contains no deployment steps and its remote execution has not been independently verified in this milestone. Cloudflare Pages remains the sole deployment mechanism.
- No direct, unreviewed changes are made to production.
- No permanent staging infrastructure is required initially; Pull Request previews are the intended pre-production inspection environment.

The latest successful production deployment is `6e951f08-514f-4905-b48e-55925a84f741`, from commit `96fa712` (`docs: prepare public GitHub publication`) on 19 December 2026. Final owner verification/launch confirmation was recorded on 20 December 2026. The build generated `/index.html`, `/es/index.html`, and `/fr/index.html`.

## Verification

Check all three production URLs and routes, inspect response status/TLS, and confirm the deployment commit in Cloudflare Pages. For an accessibility incident, compare the custom domain with the Pages URL, test DNS resolution from more than one network, test IPv4/IPv6 and HTTPS separately, and use an independent fetcher such as Cloudflare URL Scanner. A failed build/deployment is indicated by failed Pages logs or missing assets; DNS/TLS issues by resolution or certificate failures; network-path filtering by healthy Pages status and independent successful retrieval while one ISP/path times out or shows a block notice. Do not infer the exact ISP, blocklist entry, or permanence without independent evidence.

## Accessibility observation

After deployment, several Spanish network connections experienced timeouts, QUIC errors, and a judicial blocking notice; access worked through a VPN outside Spain and later resumed in Spain without changes. This remains a suspected collateral IP-blocking/network-path incident involving shared Cloudflare infrastructure, not a confirmed outage or security incident. Monitor for recurrence.

## Verification and Rollback

After a production deployment, verify the live EN/ES/FR routes, key navigation, contact destination, and any changed behavior. If a regression is found, stop further promotion, identify the previous known-good commit/deployment, restore it through the reviewed Git/Cloudflare workflow, verify the live site again, and record the incident and recovery.

## Current Status

Production deployment is **active**. No secrets, tokens, credentials, or account-sensitive configuration are recorded here.
