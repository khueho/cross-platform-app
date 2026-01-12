#!/usr/bin/env node

/**
 * Script to run lint with detailed error output
 * This script runs lint in each workspace and displays full error details
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const workspaces = [
  'packages/eslint-config',
  'packages/shared',
  'packages/ui',
  'apps/web',
  'apps/mobile',
];

console.log('🔍 Running lint with detailed output...\n');

let hasErrors = false;
const results = [];

for (const workspace of workspaces) {
  const workspacePath = path.join(__dirname, '..', workspace);
  const packageJsonPath = path.join(workspacePath, 'package.json');

  // Check if workspace exists and has lint script
  if (!fs.existsSync(packageJsonPath)) {
    continue;
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  if (!packageJson.scripts || !packageJson.scripts.lint) {
    continue;
  }

  const workspaceName = packageJson.name || workspace;
  console.log(`\n${'='.repeat(80)}`);
  console.log(`📦 ${workspaceName}`);
  console.log(`${'='.repeat(80)}\n`);

  try {
    const output = execSync('npm run lint', {
      cwd: workspacePath,
      encoding: 'utf8',
      stdio: 'pipe',
    });
    console.log(`✅ No errors found`);
    results.push({ workspace: workspaceName, success: true });
  } catch (error) {
    hasErrors = true;
    console.log(`❌ Lint errors found:\n`);
    console.log(error.stdout || '');
    console.log(error.stderr || '');
    results.push({ workspace: workspaceName, success: false });
  }
}

// Summary
console.log(`\n${'='.repeat(80)}`);
console.log(`📊 SUMMARY`);
console.log(`${'='.repeat(80)}\n`);

results.forEach(({ workspace, success }) => {
  const icon = success ? '✅' : '❌';
  console.log(`${icon} ${workspace}`);
});

if (hasErrors) {
  console.log(`\n❌ Lint failed with errors`);
  process.exit(1);
} else {
  console.log(`\n✅ All lint checks passed!`);
  process.exit(0);
}
