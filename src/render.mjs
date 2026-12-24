const REVERSIBLE = new Map([[true, 'can be undone'], [false, 'cannot be undone'], [null, 'not known whether it can be undone']]);

/** A request in reading order: what is asked, what to do about it, then the background. */
export function renderRequest(request) {
  const lines = [request.headline];
  const part = (label, value) => { if (value) lines.push('', label, `  ${value}`); };
  part('Question', request.question);
  part('Recommendation', request.recommendation);
  if (request.alternatives?.length) {
    lines.push('', 'Choices');
    for (const item of request.alternatives) {
      lines.push(`  ${item.recommended ? '*' : '-'} ${item.label}${item.recommended ? ' (recommended)' : ''}`, `      ${item.consequence} This ${REVERSIBLE.get(item.reversible)}.`);
    }
  }
  part('If nobody replies', request.if_unanswered);
  part('What this work is', request.subject);
  part('What happened', request.situation);
  part('Why it needs a person', request.why_asked);
  part('Why this recommendation', request.rationale);
  if (request.unknowns?.length) lines.push('', 'Not known', ...request.unknowns.map(item => `  - ${item}`));
  if (request.references?.length) lines.push('', 'References', ...request.references.map(item => `  - ${item.label}: ${item.target}`));
  return lines.join('\n');
}
