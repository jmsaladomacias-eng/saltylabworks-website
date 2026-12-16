# DEPLOYMENT.md

## Intended Architecture

`GitHub → Cloudflare → saltylabworks.com`

## Planned Approach (Not Yet Configured)

- **Source of truth:** Version-controlled static website repository hosted on GitHub.
- **Hosting / Edge delivery:** Cloudflare static hosting (e.g., Cloudflare Pages or Cloudflare Workers Static Assets, to be finalized prior to Phase 5) connected to GitHub for automated builds/deployments.
- **Domain:** `saltylabworks.com` routed and served over HTTPS via Cloudflare.
- **Runtime scope:** Purely static assets (`HTML`, `CSS`, `JS`, media). No backend servers, databases, CMS, authentication, or Kubernetes infrastructure.

## Current Status

Deployment is **not configured or active**. No GitHub remote, Cloudflare project, build pipeline, or DNS cutover has been created yet. Do not configure or deploy without explicit user authorization.
