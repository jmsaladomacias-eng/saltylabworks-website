import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALLOWED_GHSA,
  AuditInputError,
  evaluateAudit,
  extractGhsaId,
  parseAuditJson,
} from './check-audit-allowlist.mjs';

const advisory = (ghsa, { severity = 'high', pkg = 'domutils', title = `Title for ${ghsa}` } = {}) => ({
  source: 1,
  name: pkg,
  dependency: pkg,
  title,
  url: `https://github.com/advisories/${ghsa}`,
  severity,
  cwe: [],
  cvss: {},
  range: '>=0.0.0',
});

const report = (entries) => ({ auditReportVersion: 2, vulnerabilities: entries, metadata: {} });

// Scenario A: only allowlisted HIGH advisories -> PASS (empty blocking list).
describe('A: only allowlisted advisories pass', () => {
  it('passes with the two currently-reported allowlisted HIGH advisories', () => {
    const data = report({
      domutils: {
        name: 'domutils',
        severity: 'high',
        via: [
          advisory('GHSA-42h4-gpjh-8xhf', { severity: 'high' }),
          advisory('GHSA-67qx-9g9r-35qr', { severity: 'high' }),
          advisory('GHSA-qx47-vpjg-465w', { severity: 'moderate' }),
        ],
        nodes: ['node_modules/domutils'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 0);
    assert.equal(result.allowed.length, 2);
  });
});

// Scenario B: one new HIGH advisory -> FAIL.
describe('B: new HIGH advisory fails', () => {
  it('blocks an unauthorized HIGH advisory', () => {
    const data = report({
      'some-pkg': {
        name: 'some-pkg',
        severity: 'high',
        via: [advisory('GHSA-aaaa-bbbb-cccc', { severity: 'high', pkg: 'some-pkg' })],
        nodes: ['node_modules/some-pkg'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 1);
    assert.equal(result.blocking[0].ghsa, 'GHSA-aaaa-bbbb-cccc');
  });
});

// Scenario C: one new CRITICAL advisory -> FAIL.
describe('C: new CRITICAL advisory fails', () => {
  it('blocks an unauthorized CRITICAL advisory', () => {
    const data = report({
      'other-pkg': {
        name: 'other-pkg',
        severity: 'critical',
        via: [advisory('GHSA-dddd-eeee-ffff', { severity: 'critical', pkg: 'other-pkg' })],
        nodes: ['node_modules/other-pkg'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 1);
  });
});

// Scenario D: allowlisted HIGH plus one new HIGH -> FAIL (only the new one blocks).
describe('D: allowlisted HIGH plus new HIGH fails', () => {
  it('blocks only the unauthorized advisory', () => {
    const data = report({
      domutils: {
        name: 'domutils',
        severity: 'high',
        via: [advisory('GHSA-42h4-gpjh-8xhf', { severity: 'high' })],
        nodes: ['node_modules/domutils'],
      },
      'new-pkg': {
        name: 'new-pkg',
        severity: 'high',
        via: [advisory('GHSA-1111-2222-3333', { severity: 'high', pkg: 'new-pkg' })],
        nodes: ['node_modules/new-pkg'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.allowed.length, 1);
    assert.equal(result.blocking.length, 1);
    assert.equal(result.blocking[0].ghsa, 'GHSA-1111-2222-3333');
  });
});

// Scenario E: network/execution failure -> FAIL.
describe('E: npm execution or network failure fails', () => {
  it('rejects empty output (npm produced no report)', () => {
    assert.throws(() => parseAuditJson(''), AuditInputError);
    assert.throws(() => parseAuditJson('   \n'), AuditInputError);
  });

  it('rejects the npm network-error payload (no vulnerabilities object)', () => {
    const payload = JSON.stringify({ error: { code: 'ENETUNREACH', summary: 'network unreachable' } });
    assert.throws(() => evaluateAudit(parseAuditJson(payload)), AuditInputError);
  });
});

// Scenario F: invalid JSON -> FAIL.
describe('F: invalid JSON fails', () => {
  it('rejects malformed JSON', () => {
    assert.throws(() => parseAuditJson('{not json'), AuditInputError);
    assert.throws(() => parseAuditJson('<html>proxy error</html>'), AuditInputError);
  });
});

// Scenario G: JSON without the expected structure -> FAIL.
describe('G: unexpected JSON shape fails', () => {
  it('rejects reports without a vulnerabilities object', () => {
    assert.throws(() => evaluateAudit({}), AuditInputError);
    assert.throws(() => evaluateAudit({ vulnerabilities: null }), AuditInputError);
    assert.throws(() => evaluateAudit({ vulnerabilities: [] }), AuditInputError);
    assert.throws(() => evaluateAudit([]), AuditInputError);
    assert.throws(() => evaluateAudit(null), AuditInputError);
  });
});

// Scenario H: only LOW/MODERATE -> PASS (equivalent to --audit-level=high).
describe('H: only LOW/MODERATE vulnerabilities pass', () => {
  it('ignores below-threshold severities, even for non-allowlisted packages', () => {
    const data = report({
      'some-pkg': {
        name: 'some-pkg',
        severity: 'moderate',
        via: [
          advisory('GHSA-aaaa-bbbb-cccc', { severity: 'moderate', pkg: 'some-pkg' }),
          advisory('GHSA-dddd-eeee-ffff', { severity: 'low', pkg: 'some-pkg' }),
        ],
        nodes: ['node_modules/some-pkg'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 0);
    assert.equal(result.gatedTotal, 0);
  });
});

// Scenario I: advisories repeated across several dependencies are not lost.
describe('I: advisories repeated across dependencies are deduplicated, not lost', () => {
  it('counts a repeated allowlisted advisory once and still passes', () => {
    const same = advisory('GHSA-42h4-gpjh-8xhf', { severity: 'high' });
    const data = report({
      domutils: { name: 'domutils', severity: 'high', via: [same], nodes: ['node_modules/domutils'] },
      'css-select': { name: 'css-select', severity: 'high', via: [{ ...same }], nodes: ['node_modules/css-select'] },
      svgo: { name: 'svgo', severity: 'high', via: [{ ...same }], nodes: ['node_modules/svgo'] },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 0);
    assert.equal(result.allowed.length, 1);
    assert.equal(result.gatedTotal, 1);
  });

  it('still blocks a repeated unauthorized advisory', () => {
    const bad = advisory('GHSA-9999-8888-7777', { severity: 'high', pkg: 'evil' });
    const data = report({
      a: { name: 'a', severity: 'high', via: [{ ...bad }], nodes: ['node_modules/a'] },
      b: { name: 'b', severity: 'high', via: [{ ...bad }], nodes: ['node_modules/b'] },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 1);
  });
});

describe('fail-closed behavior', () => {
  it('blocks HIGH advisories without an identifiable GHSA', () => {
    const data = report({
      'odd-pkg': {
        name: 'odd-pkg',
        severity: 'high',
        via: [{ title: 'Mystery bug', severity: 'high', dependency: 'odd-pkg' }],
        nodes: ['node_modules/odd-pkg'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 1);
    assert.equal(result.blocking[0].ghsa, null);
  });

  it('skips string cross-references (not advisories)', () => {
    const data = report({
      'css-select': {
        name: 'css-select',
        severity: 'high',
        via: ['css-what', 'domutils'],
        nodes: ['node_modules/css-select'],
      },
      'css-what': { name: 'css-what', severity: 'moderate', via: [], nodes: ['node_modules/css-what'] },
      domutils: { name: 'domutils', severity: 'high', via: [], nodes: ['node_modules/domutils'] },
    });
    const result = evaluateAudit(data);
    assert.equal(result.gatedTotal, 0);
    assert.equal(result.blocking.length, 0);
  });

  it('rejects entries missing "via", even with critical severity', () => {
    const data = report({
      'odd-pkg': { name: 'odd-pkg', severity: 'critical', nodes: ['node_modules/odd-pkg'] },
    });
    assert.throws(() => evaluateAudit(data), AuditInputError);
  });

  it('accepts string references that resolve to a reported package', () => {
    const data = report({
      svgo: {
        name: 'svgo',
        severity: 'moderate',
        via: ['css-select'],
        nodes: ['node_modules/svgo'],
      },
      'css-select': {
        name: 'css-select',
        severity: 'moderate',
        via: [],
        nodes: ['node_modules/css-select'],
      },
    });
    const result = evaluateAudit(data);
    assert.equal(result.blocking.length, 0);
  });

  it('rejects dangling string references to unreported packages', () => {
    const data = report({
      svgo: {
        name: 'svgo',
        severity: 'moderate',
        via: ['ghost-pkg'],
        nodes: ['node_modules/svgo'],
      },
    });
    assert.throws(() => evaluateAudit(data), AuditInputError);
  });

  it('allowlist contains exactly the nine authorized GHSA ids', () => {
    assert.equal(ALLOWED_GHSA.size, 9);
  });

  it('extracts GHSA ids from advisory URLs', () => {
    assert.equal(extractGhsaId('https://github.com/advisories/GHSA-42h4-gpjh-8xhf'), 'GHSA-42h4-gpjh-8xhf');
    assert.equal(extractGhsaId(undefined), null);
    assert.equal(extractGhsaId('not-a-url'), null);
  });
});
