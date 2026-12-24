# Temporary npm audit exception: domutils / css-what advisories

## Why this exception exists

`npm audit` reports upstream transitive vulnerabilities reachable through the
locked dependency tree `Astro 7.5.2 → svgo 4.1.0 → css-select 6.0.0 →
css-what 7.0.0 / domutils 3.2.2`. No patched releases are reachable without
breaking the Astro 7.5.2 lock, and the owner has explicitly declined
dependency changes, `npm audit fix`, and Astro upgrades in this task. To keep
CI meaningful instead of permanently red, the exact advisories below are
temporarily accepted. **They are not fixed; the risk is accepted temporarily.**

## Authorized GHSA allowlist (exactly these nine, nothing more)

domutils:

- GHSA-42h4-gpjh-8xhf
- GHSA-67qx-9g9r-35qr
- GHSA-qx47-vpjg-465w
- GHSA-f3vc-4w2g-4762
- GHSA-5pwf-qwq7-cwxj
- GHSA-pvqx-4ghw-x6gp

css-what:

- GHSA-4x64-245j-54h4
- GHSA-2xp8-p559-r942
- GHSA-9j36-46c5-8qff

Matching is by exact GHSA identifier only, never by package name or version
range. The list must not be extended without a new explicit owner decision.

## What CI still blocks

The gate ([`scripts/check-audit-allowlist.mjs`](../../scripts/check-audit-allowlist.mjs),
tested in [`scripts/check-audit-allowlist.test.mjs`](../../scripts/check-audit-allowlist.test.mjs))
runs `npm audit --json` and fails on:

- Any HIGH or CRITICAL advisory whose GHSA is not in the list above.
- Any HIGH/CRITICAL advisory that cannot be identified by GHSA (fail closed).
- Network errors, npm execution errors, invalid JSON, or unexpected report shapes.
- LOW/MODERATE-only reports pass, preserving the previous
  `npm audit --audit-level=high` threshold behavior.

Advisories are deduplicated by GHSA id, so an advisory reported under several
packages is evaluated exactly once and never silently dropped. There is no
global `continue-on-error`, and `npm audit` itself is not disabled.

## Condition for removing this exception

Retire the allowlist (script, tests, CI step, and this note) as soon as an
upstream release chain provides patched domutils/css-what versions compatible
with the project's Astro version, verified by a clean
`npm audit --audit-level=high` run. If a new unauthorized HIGH/CRITICAL
advisory appears, it must be fixed or explicitly authorized -- never silently
added to the list.
