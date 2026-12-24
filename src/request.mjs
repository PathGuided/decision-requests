export const STOP_CLASSES = Object.freeze(['decision', 'authority', 'runtime_fault', 'stall', 'not_actually_stuck']);

// What an agent cannot give itself. A decision that needs none of these is usually the agent's own.
export const AUTHORITIES = Object.freeze([
  'deployment', 'publication', 'shared-service', 'credentials', 'paid-service',
  'retained-data', 'operator-instruction', 'budget', 'merge-protection', 'scope',
]);

export const LIMITS = Object.freeze({
  headline: 90, subject: 1200, situation: 2000, question: 1200, why_asked: 1200,
  recommendation: 2000, rationale: 3000, if_unanswered: 400,
  alternatives: 4, label: 120, consequence: 400,
});

const REQUIRED_TEXT = ['headline', 'subject', 'situation'];
const QUESTION_TEXT = ['question', 'why_asked', 'recommendation', 'rationale'];
const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const isText = value => typeof value === 'string' && value.trim().length > 0;

// Each pattern finds something the reader would have to look up elsewhere, or must not be shown at all.
const FORBIDDEN = [
  ['a credential', /-----BEGIN [^-]+PRIVATE KEY-----|\b(?:sk-|gh[pousr]_|github_pat_)[\w-]{12,}|\bbearer\s+[\w.~+/-]{12,}|\b[\w-]*(?:token|secret|password|api[_-]?key)\s*[:=]\s*\S+/i],
  ['a web address', /\b(?:https?:\/\/|www\.)\S+/i],
  ['a file path', /(?:^|[\s("'`[])(?:~\/|\.{1,2}\/|\/[\w.-]+\/|[A-Za-z]:\\)\S*|\b[\w.-]+\/[\w./-]+\.[a-z]{1,5}\b/i],
  ['a command', /```|(?:^|[\s`])(?:sudo|chmod|curl|bash|rm|kill|git|npm|node|python3?|kubectl|docker|ssh)\s+(?:--?[\w-]+|(?:push|pull|merge|rebase|reset|checkout|run|install|test|exec|apply)\b)/i],
  ['an unexplained identifier', /\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,64}\b|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i],
];

/** What the text contains that belongs in `references` or nowhere, as short descriptions. */
export const forbiddenContent = text => FORBIDDEN.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);

/**
 * Check one request. Errors make it unusable; warnings ask whether it should
 * have been sent. This reads structure and wording. It cannot tell whether the
 * facts are true or the recommendation is right.
 */
export function checkRequest(request) {
  const findings = [];
  const add = (severity, field, message) => findings.push({ severity, field, message });
  const error = (field, message) => add('error', field, message);
  if (!isObject(request)) return [{ severity: 'error', field: 'request', message: 'must be a JSON object' }];

  if (request.version !== 1) error('version', 'must be 1');
  if (!STOP_CLASSES.includes(request.stop_class)) error('stop_class', `must be one of ${STOP_CLASSES.join(', ')}`);
  const asks = request.stop_class === 'decision' || request.stop_class === 'authority';

  const text = (field, value, required, limit = LIMITS[field]) => {
    if (value === undefined || value === null || value === '') {
      if (required) error(field, 'is required');
      return;
    }
    if (!isText(value)) return error(field, 'must be text');
    if (value.length > limit) error(field, `is ${value.length} characters; the limit is ${limit}`);
    for (const found of forbiddenContent(value)) error(field, `contains ${found}; explain it here and link it in references`);
  };
  for (const field of REQUIRED_TEXT) text(field, request[field], true);
  for (const field of QUESTION_TEXT) text(field, request[field], asks);
  text('if_unanswered', request.if_unanswered, false);

  if (request.authority !== undefined && request.authority !== null && !AUTHORITIES.includes(request.authority)) error('authority', `must be one of ${AUTHORITIES.join(', ')}`);
  if (request.stop_class === 'authority' && !request.authority) error('authority', 'is required when the stop is about authority');
  if (request.stop_class === 'decision' && !request.authority) add('warning', 'authority', 'names no outside authority; the agent could probably investigate, choose and continue');
  if (request.stop_class === 'not_actually_stuck') add('warning', 'stop_class', 'nothing is waiting on a person; do not interrupt anyone');
  if (asks && !isText(request.if_unanswered)) add('warning', 'if_unanswered', 'say what happens if nobody replies');

  if (request.alternatives !== undefined && !Array.isArray(request.alternatives)) error('alternatives', 'must be an array');
  const alternatives = Array.isArray(request.alternatives) ? request.alternatives : [];
  if (alternatives.length > LIMITS.alternatives) error('alternatives', `has ${alternatives.length} items; the limit is ${LIMITS.alternatives}`);
  if (asks && alternatives.length < 2) error('alternatives', 'needs at least two, including the recommended one');
  for (const [position, item] of alternatives.entries()) {
    const at = `alternatives[${position}]`;
    if (!isObject(item)) { error(at, 'must be an object'); continue; }
    text(`${at}.label`, item.label, true, LIMITS.label);
    text(`${at}.consequence`, item.consequence, true, LIMITS.consequence);
    if (![true, false, null].includes(item.reversible)) error(`${at}.reversible`, 'must be true, false or null (not known)');
    if (item.recommended !== undefined && typeof item.recommended !== 'boolean') error(`${at}.recommended`, 'must be true or false');
  }
  const recommended = alternatives.filter(item => item?.recommended === true).length;
  if (alternatives.length && recommended !== 1) error('alternatives', `must mark exactly one as recommended; ${recommended} are marked`);

  if (request.unknowns !== undefined && !(Array.isArray(request.unknowns) && request.unknowns.every(isText))) error('unknowns', 'must be a list of text');
  if (request.references !== undefined && !(Array.isArray(request.references) && request.references.every(item => isText(item?.label) && isText(item?.target)))) error('references', 'must be a list of { label, target }');
  return findings;
}
