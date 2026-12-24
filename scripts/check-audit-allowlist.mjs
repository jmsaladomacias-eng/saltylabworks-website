#!/usr/bin/env node
/**
 * Temporary, narrowly-scoped npm audit gate.
 *
 * Runs `npm audit --json`, collects every HIGH and CRITICAL advisory from the
 * structured report, and passes only when each of them matches an exact GHSA
 * identifier in the explicit allowlist below. Anything else fails:
 * unauthorized HIGH/CRITICAL advisories, advisories that cannot be identified
 * by GHSA, network/execution errors, invalid JSON, or unexpected shapes.
 *
 * Matching is by exact GHSA id only -- never by package name or version range.
 *
 * Usage:
 *   node scripts/check-audit-allowlist.mjs [audit.json]
 * Without an argument the script executes `npm audit --json` itself so CI
 * needs a single step and npm execution failures are handled here.
 * With a file argument it evaluates that file (useful for local debugging).
 *
 * Exit codes: 0 = PASS, 1 = FAIL.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

/**
 * Temporary exception authorized by the repository owner.
 * Transitive advisories via domutils 3.2.2 / css-what 7.0.0 (through
 * css-select 6.0.0 / svgo 4.1.0 / Astro 7.5.2). NOT fixed upstream in the
 * locked tree; risk accepted temporarily. Remove once upstream publishes
 * patched releases reachable without breaking the Astro 7.5.2 lock.
 */
export const ALLOWED_GHSA = new Set([
  // domutils
  'GHSA-42h4-gpjh-8xhf',
  'GHSA-67qx-9g9r-35qr',
  'GHSA-qx47-vpjg-465w',
  'GHSA-f3vc-4w2g-4762',
  'GHSA-5pwf-qwq7-cwxj',
  'GHSA-pvqx-4ghw-x6gp',
  // css-what
  'GHSA-4x64-245j-54h4',
  'GHSA-2xp8-p559-r942',
  'GHSA-9j36-46c5-8qff',
]);

export class AuditInputError extends Error {}

const GATED_SEVERITIES = new Set(['high', 'critical']);

/** Extract the GHSA id from an advisory URL, or null when unidentifiable. */
export function extractGhsaId(url) {
  if (typeof url !== 'string' || url.length === 0) return null;
  const id = url.split('/').pop().split(/[?#]/)[0];
  return /^GHSA-[a-z0-9-]{4,}$/i.test(id) ? id : null;
}

/** Parse raw `npm audit --json` stdout; throws AuditInputError on failure. */
export function parseAuditJson(raw) {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    throw new AuditInputError(
      'Empty audit output: `npm audit --json` produced no JSON (network or execution failure?).',
    );
  }
  try {
    return JSON.parse(raw);
  } catch {
    throw new AuditInputError('Invalid JSON in `npm audit --json` output.');
  }
}

/**
 * Evaluate a parsed audit report. Returns { allowed, blocking, gatedTotal }.
 * Throws AuditInputError when the shape is not the expected npm v2 report.
 * Advisories are deduplicated by GHSA id so the same advisory reported under
 * several packages is never lost and never double-counted.
 */
export function evaluateAudit(data) {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new AuditInputError('Unexpected audit shape: top-level value must be an object.');
  }
  const { vulnerabilities } = data;
  if (vulnerabilities === null || typeof vulnerabilities !== 'object' || Array.isArray(vulnerabilities)) {
    throw new AuditInputError(
      'Unexpected audit shape: missing `vulnerabilities` object (possible npm error payload).',
    );
  }

  const seen = new Map(); // GHSA id (or fallback key) -> advisory record
  for (const [pkgName, entry] of Object.entries(vulnerabilities)) {
    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new AuditInputError(`Unexpected audit shape: entry for "${pkgName}" must be an object.`);
    }
    if (!('via' in entry)) {
      throw new AuditInputError(`Unexpected audit shape: entry for "${pkgName}" is missing "via".`);
    }
    if (!Array.isArray(entry.via)) {
      throw new AuditInputError(`Unexpected audit shape: "via" for "${pkgName}" must be an array.`);
    }
    for (const item of entry.via) {
      if (typeof item === 'string') {
        // Package cross-reference, not an advisory: valid only when it
        // resolves to another entry of this same report.
        if (!Object.hasOwn(vulnerabilities, item)) {
          throw new AuditInputError(
            `Unexpected audit shape: "${pkgName}" references unknown package "${item}".`,
          );
        }
        continue;
      }
      if (item === null || typeof item !== 'object' || Array.isArray(item)) {
        throw new AuditInputError(`Unexpected audit shape: advisory under "${pkgName}" must be an object.`);
      }
      const severity = String(item.severity ?? '').toLowerCase();
      if (!GATED_SEVERITIES.has(severity)) continue; // LOW/MODERATE/INFO stay below the gate
      const ghsa = extractGhsaId(item.url);
      if (ghsa === null) {
        // Fail closed: a HIGH/CRITICAL advisory we cannot identify can never be allowlisted.
        seen.set(`unidentified:${pkgName}:${item.title ?? 'unknown'}`, {
          ghsa: null,
          package: item.dependency ?? pkgName,
          title: item.title ?? '(untitled advisory)',
          severity,
        });
        continue;
      }
      if (!seen.has(ghsa)) {
        seen.set(ghsa, {
          ghsa,
          package: item.dependency ?? pkgName,
          title: item.title ?? '(untitled advisory)',
          severity,
        });
      }
    }
  }

  const allowed = [];
  const blocking = [];
  for (const record of seen.values()) {
    if (record.ghsa !== null && ALLOWED_GHSA.has(record.ghsa)) allowed.push(record);
    else blocking.push(record);
  }
  allowed.sort((a, b) => a.ghsa.localeCompare(b.ghsa));
  blocking.sort((a, b) => String(a.ghsa).localeCompare(String(b.ghsa)));
  return { allowed, blocking, gatedTotal: seen.size };
}

function formatRecord(record) {
  const id = record.ghsa ?? '(no GHSA id)';
  return `  - [${record.severity.toUpperCase()}] ${id} (${record.package}): ${record.title}`;
}

function runAudit() {
  try {
    return execFileSync('npm', ['audit', '--json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    // npm exits nonzero when vulnerabilities are found; stdout still holds the report.
    if (error && typeof error.stdout === 'string' && error.stdout.trim().length > 0) return error.stdout;
    throw new AuditInputError(
      '`npm audit --json` failed without producing a report (network or execution failure).',
    );
  }
}

function main() {
  let raw;
  try {
    raw = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : runAudit();
    const { allowed, blocking, gatedTotal } = evaluateAudit(parseAuditJson(raw));
    if (allowed.length > 0) {
      console.log(`Accepted advisories under temporary allowlist (${allowed.length}):`);
      for (const record of allowed) console.log(formatRecord(record));
    } else {
      console.log('No allowlisted advisories present.');
    }
    if (blocking.length > 0) {
      console.error(`\nBlocking HIGH/CRITICAL advisories NOT in the allowlist (${blocking.length}):`);
      for (const record of blocking) console.error(formatRecord(record));
      console.error('\nFAIL: unauthorized HIGH/CRITICAL advisories found.');
      process.exitCode = 1;
      return;
    }
    console.log(`\nPASS: no unauthorized HIGH/CRITICAL advisories (gated advisories seen: ${gatedTotal}).`);
  } catch (error) {
    if (error instanceof AuditInputError) {
      console.error(`FAIL: ${error.message}`);
    } else if (error && error.code === 'ENOENT') {
      console.error(`FAIL: cannot read audit input file: ${process.argv[2]}`);
    } else {
      console.error(`FAIL: unexpected error: ${error?.message ?? error}`);
    }
    process.exitCode = 1;
  }
}

main();
