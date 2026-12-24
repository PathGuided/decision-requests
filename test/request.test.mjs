import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { AUTHORITIES, checkRequest, forbiddenContent, LIMITS, openQuestions, STOP_CLASSES } from '../src/index.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const request = changes => ({ ...JSON.parse(read('examples/orphaned-orders/request.json')), ...changes });
const found = (changes, severity = 'error') => checkRequest(request(changes)).filter(item => item.severity === severity).map(item => item.field);

test('accepts the example request', () => assert.deepEqual(checkRequest(request()), []));

test('a question needs a recommendation, a reason and a real choice', () => {
  assert.deepEqual(found({ recommendation: '', rationale: undefined, alternatives: [] }), ['recommendation', 'rationale', 'alternatives']);
});

test('exactly one alternative is recommended', () => {
  const { alternatives } = request();
  assert.deepEqual(found({ alternatives: alternatives.map(item => ({ ...item, recommended: true })) }), ['alternatives']);
  assert.deepEqual(found({ alternatives: alternatives.map(item => ({ ...item, recommended: false })) }), ['alternatives']);
});

test('unknown reversibility must be stated, not left out', () => {
  const [first, ...rest] = request().alternatives;
  assert.deepEqual(found({ alternatives: [{ ...first, reversible: null }, ...rest] }), []);
  assert.deepEqual(found({ alternatives: [{ ...first, reversible: undefined }, ...rest] }), ['alternatives[0].reversible']);
});

test('warns when a decision names no outside authority', () => {
  assert.deepEqual(found({ stop_class: 'decision', authority: null }, 'warning'), ['authority']);
  assert.deepEqual(found({ authority: null }), ['authority']);
});

test('a fault can be reported without a question', () => {
  const { version, headline, subject, situation } = request();
  assert.deepEqual(checkRequest({ version, headline, subject, situation, stop_class: 'runtime_fault' }), []);
});

test('finds text that sends the reader somewhere else', () => {
  for (const text of ['See /srv/app/config.yml', 'Look at lib/app/orders.ex', 'Head is 4be19c07', 'Run git push again', 'Read https://example.com/x', 'token=abcdef']) {
    assert.notDeepEqual(forbiddenContent(text), [], text);
  }
  for (const text of ['Keep 1,204 orders and/or refunds.', 'The 2023 import totals 38150 dollars.', 'Merge it when the node is healthy.', 'It costs 20230412 units.', 'We defaced nothing.', 'Use read/write access.']) {
    assert.deepEqual(forbiddenContent(text), [], text);
  }
});

test('malformed input returns findings instead of throwing', () => {
  for (const value of [null, [], {}, { version: 1, stop_class: 'authority', alternatives: [null, 'x'], references: [null], headline: 7 }]) assert.ok(checkRequest(value).length);
});

test('finds open questions but not settled, empty or quoted ones', () => {
  assert.deepEqual(openQuestions('# Plan\n## Open questions\n### Name\nWhich?\n'), [{ line: 2, title: 'Open questions' }]);
  assert.deepEqual(openQuestions('## Open questions\n- None.\n## Resolved open questions\n- Yes.\n```\n## Open questions\n- x\n```\n'), []);
});

test('the schema lists the same values and limits as the code', () => {
  const { properties } = JSON.parse(read('schema/decision-request.schema.json'));
  assert.deepEqual(properties.stop_class.enum, STOP_CLASSES);
  assert.deepEqual(properties.authority.enum, [...AUTHORITIES, null]);
  for (const field of ['headline', 'subject', 'situation', 'question', 'why_asked', 'recommendation', 'rationale', 'if_unanswered']) assert.equal(properties[field].maxLength, LIMITS[field], field);
});
