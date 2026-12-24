#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { checkRequest, openQuestions, renderRequest } from './index.mjs';

const USAGE = `usage:
  decision-request check <request.json>...
  decision-request show <request.json>
  decision-request scan <document.md>...`;

function run([action, ...files]) {
  if (!files.length || !['check', 'show', 'scan'].includes(action) || (action === 'show' && files.length !== 1)) {
    console.error(USAGE);
    return 2;
  }
  let failed = false;
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    if (action === 'scan') {
      for (const { line, title } of openQuestions(text)) {
        failed = true;
        console.log(`${file}:${line}: "${title}" leaves something for someone else to settle`);
      }
      continue;
    }
    const request = JSON.parse(text);
    const findings = checkRequest(request);
    const errors = findings.some(finding => finding.severity === 'error');
    failed ||= errors;
    if (action === 'show' && !errors) console.log(renderRequest(request));
    else {
      console.log(`${file}: ${errors ? 'not ready to send' : 'ready to send'}`);
      for (const { severity, field, message } of findings) console.log(`  ${severity}  ${field}: ${message}`);
    }
  }
  return failed ? 1 : 0;
}

try {
  process.exitCode = run(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
