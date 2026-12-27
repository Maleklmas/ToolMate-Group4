#!/usr/bin/env node
'use strict';

// Conventional Commits 1.0.0 check (SQA plan section 8).
// Usage: check-commits.js --file <msg-file>   (commit-msg hook)
//        check-commits.js <base>..<head>       (CI / merge script)
const { readFileSync } = require('node:fs');
const { execFileSync } = require('node:child_process');

const TYPES = 'feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert';
const PATTERN = new RegExp(`^(${TYPES})(\\([a-z0-9-]+\\))?!?: .{1,100}$`);
const ALLOWED = [/^Merge /, /^Revert "/];

function isValid(subject) {
  return PATTERN.test(subject) || ALLOWED.some((re) => re.test(subject));
}

function subjects(args) {
  if (args[0] === '--file') {
    return [readFileSync(args[1], 'utf8').split('\n')[0].trim()];
  }
  const range = args[0] || 'HEAD~1..HEAD';
  const out = execFileSync('git', ['log', '--format=%s', '--no-merges', range], { encoding: 'utf8' });
  return out.split('\n').filter(Boolean);
}

const bad = subjects(process.argv.slice(2)).filter((s) => !isValid(s));
if (bad.length > 0) {
  console.error('Commit subjects that do not follow Conventional Commits:');
  bad.forEach((s) => console.error(`  - ${s}`));
  console.error('Expected: <type>(<scope>): <description>, e.g. feat(f2): validate listings (#1)');
  process.exit(1);
}
console.log('commit-convention: all commit subjects follow Conventional Commits');
