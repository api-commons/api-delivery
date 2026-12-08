#!/usr/bin/env node
// Test harness for the API lifecycle rulesets. For every fixture x ruleset it
// lints with OpenLint and asserts the EXACT set of rule codes that fire:
// each bad fixture fires its rule(s) and nothing else; good fixtures and the
// negative control are silent. Exits non-zero on any failure.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bin = resolve(root, 'node_modules', '.bin', 'openlint');
let failures = 0;

function lint(fixture, ruleset) {
  const out = resolve(tmpdir(), `lifecycle-${fixture.replace(/\W/g, '_')}-${process.pid}.json`);
  const res = spawnSync(bin, ['lint', resolve(root, 'fixtures', fixture), '-r', resolve(root, 'rulesets', ruleset), '-f', 'json', '-o', out], { cwd: root, encoding: 'utf8' });
  if (/threw|exception|Error running|Cannot read|is not a function/i.test(res.stderr || '')) {
    console.error(`  RULE ERROR on ${fixture}: ${res.stderr.trim()}`);
    failures++;
  }
  try { return JSON.parse(readFileSync(out, 'utf8').trim() || '[]'); }
  catch { console.error(`cannot parse output for ${fixture}\n${res.stdout}\n${res.stderr}`); process.exit(2); }
  finally { rmSync(out, { force: true }); }
}

const BASE = 'api-lifecycle.yaml';
const STRICT = 'api-lifecycle-strict.yaml';
const cases = [
  // fixture, ruleset, expected codes
  ['good-active.yaml', BASE, []],
  ['good-deprecated.yaml', BASE, []],
  ['good-sunset-only.yaml', BASE, []],
  ['control-outside-info.yaml', BASE, []],
  ['bad-date-format.yaml', BASE, ['lifecycle-deprecated-date-format', 'lifecycle-sunset-date-format']],
  ['bad-not-string.yaml', BASE, ['lifecycle-deprecated-date-format']],
  ['bad-missing-sunset.yaml', BASE, ['lifecycle-deprecated-declares-sunset']],
  // built-ins cannot compare dates, so the base ruleset is silent on these:
  ['bad-order.yaml', BASE, []],
  ['bad-past-sunset.yaml', BASE, []],
  ['good-active.yaml', STRICT, []],
  ['good-deprecated.yaml', STRICT, []],
  ['good-sunset-only.yaml', STRICT, []],
  ['control-outside-info.yaml', STRICT, []],
  ['bad-date-format.yaml', STRICT, ['lifecycle-deprecated-date-format', 'lifecycle-sunset-date-format']],
  ['bad-not-string.yaml', STRICT, ['lifecycle-deprecated-date-format']],
  ['bad-missing-sunset.yaml', STRICT, ['lifecycle-deprecated-declares-sunset']],
  ['bad-order.yaml', STRICT, ['lifecycle-sunset-not-before-deprecated']],
  ['bad-past-sunset.yaml', STRICT, ['lifecycle-sunset-in-past']],
];

for (const [fixture, ruleset, expected] of cases) {
  const fired = [...new Set(lint(fixture, ruleset).map((r) => r.code))].sort();
  const want = [...expected].sort();
  const ok = fired.length === want.length && fired.every((c, i) => c === want[i]);
  const shown = fired.length ? fired.join(', ') : '(silent)';
  if (ok) console.log(`  ok   ${fixture} x ${ruleset} -> ${shown}`);
  else { console.error(`  FAIL ${fixture} x ${ruleset}: fired ${shown}; expected ${want.join(', ') || '(silent)'}`); failures++; }
}

// Negative control on the harness itself: a deliberately wrong expectation must not pass.
{
  const fired = lint('good-active.yaml', BASE).map((r) => r.code);
  if (fired.includes('lifecycle-deprecated-date-format')) { console.error('  FAIL harness control'); failures++; }
  else console.log('  ok   harness control: expecting a rule on good-active.yaml would fail');
}

console.log(failures ? `\n${failures} failure(s)` : `\nall ${cases.length + 1} checks passed`);
process.exit(failures ? 1 : 0);
