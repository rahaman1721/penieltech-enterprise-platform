import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('UAE Tax Spec, SEO Routing & Platform Governance', () => {
  it('verifies UAE 5% VAT and Law No. 47 Corporate Tax 375k AED threshold constants', () => {
    const spec = JSON.parse(fs.readFileSync(path.join(root, 'specs', 'uae-tax-rules.json'), 'utf8'));
    assert.equal(spec.vat.standardRatePercent, 5);
    assert.equal(spec.corporateTax.zeroBracketLimitAed, 375000);
    assert.equal(spec.corporateTax.standardRateAboveLimitPercent, 9);

    const targets = Object.values(spec.legacySeoRedirects);
    assert.equal(new Set(targets).size, targets.length, 'Duplicate redirect targets detected');
  });

  it('verifies screenshot artifact, audit & security policy presence', () => {
    assert.ok(fs.existsSync(path.join(root, 'ACCESSIBILITY_AUDIT.md')));
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
    assert.ok(fs.statSync(path.join(root, 'docs', 'screenshots', '01-penieltech-portal.png')).size > 1024);
  });
});
