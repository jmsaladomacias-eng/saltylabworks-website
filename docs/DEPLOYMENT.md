# DEPLOYMENT.md

## Intended Architecture

`GitHub → Cloudflare → saltylabworks.com`

## Planned Approach (Not Yet Configured)

- **Source of truth:** Version-controlled static website repository hosted on GitHub.
- **Hosting / Edge delivery:** Cloudflare static hosting (e.g., Cloudflare Pages or Cloudflare Workers Static Assets, to be finalized prior to Phase 5) connected to GitHub for automated builds/deployments.
- **Domain:** `saltylabworks.com` routed and served over HTTPS via Cloudflare.
- **Runtime scope:** Purely static assets (`HTML`, `CSS`, `JS`, media). No backend servers, databases, CMS, authentication, or Kubernetes infrastructure.

## Target Git and Deployment Lifecycle

The following is the intended target configuration, not verified implementation:

- `main` is the production branch.
- Feature branches contain isolated changes.
- Pull Requests are the integration, review, and approval mechanism.
- GitHub Actions, or an equivalent GitHub CI mechanism, runs the build and tests.
- Cloudflare Pages, or the selected Cloudflare static-hosting option, provides preview deployments for Pull Requests.
- Production deployment occurs only after explicit approval and merge to `main`.
- No direct, unreviewed changes are made to production.
- No permanent staging infrastructure is required initially; Pull Request previews are the intended pre-production inspection environment.

The repository currently has no verified GitHub remote, CI workflow, Cloudflare project, preview deployment, production connection, or DNS cutover. These capabilities remain pending and require explicit authorization before configuration.

## Verification and Rollback

After a production deployment, verify the live EN/ES/FR routes, key navigation, contact destination, and any changed behavior. If a regression is found, stop further promotion, identify the previous known-good commit/deployment, restore it through the reviewed Git/Cloudflare workflow, verify the live site again, and record the incident and recovery.

## Current Status

Deployment is **not configured or active**. No GitHub remote, Cloudflare project, build pipeline, or DNS cutover has been created yet. Do not configure or deploy without explicit user authorization.
