// Offline walkthrough: no API key and no network.
import { readFileSync } from 'node:fs';
import { checkRequest, forbiddenContent, openQuestions, renderRequest } from '../src/index.mjs';

const read = name => readFileSync(new URL(`../examples/${name}`, import.meta.url), 'utf8');
const heading = text => console.log(`\n${text}\n${'-'.repeat(text.length)}`);

heading('1. A question written for the agent that wrote it');
const before = read('orphaned-orders/before.md');
console.log(before.trim());
console.log(`\nThe text contains ${forbiddenContent(before).join(', ')}. It recommends nothing.`);

heading('2. The same question for someone who has not seen the work');
const request = JSON.parse(read('orphaned-orders/request.json'));
console.log(renderRequest(request));
console.log(`\nChecker findings: ${checkRequest(request).length}`);

heading('3. A question nobody needed to be asked');
for (const { line, title } of openQuestions(read('needless-question/before.md'))) console.log(`before.md:${line}: "${title}" leaves something for someone else to settle`);
console.log(`after.md: ${openQuestions(read('needless-question/after.md')).length} open questions. The agent looked, chose, and recorded why.`);
