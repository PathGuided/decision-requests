// Find questions a document leaves for someone else to settle. Agents often
// end a plan with "Open questions" instead of raising or resolving them.
const ASKS = /\b(?:open (?:questions?|decisions?)|unresolved (?:questions?|decisions?)|outstanding (?:questions?|decisions?)|decisions? (?:required|needed)|questions? for (?:the )?(?:operator|user|reviewer)|needs? (?:operator|user) (?:input|decision))\b/i;
const SETTLED = /\b(?:answers?|answered|resolved|resolutions?|settled|closed)\b/i;
const NOTHING = /^(?:[-*+]\s*)?[[(_*`]*\s*(?:none|n\/a|nothing|no (?:open|unresolved|outstanding|further)\b[^.]*)[\])_*`.]*\s*$/i;

/** Headings in Markdown that announce unsettled questions and have content under them. */
export function openQuestions(markdown) {
  const sections = [];
  let fence = null;
  for (const [index, line] of String(markdown).split(/\r?\n/).entries()) {
    const marker = /^\s*(```|~~~)/.exec(line)?.[1];
    if (marker && (!fence || fence === marker)) { fence = fence ? null : marker; continue; }
    const heading = fence ? null : /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) sections.push({ title: heading[2], level: heading[1].length, line: index + 1, body: [] });
    else sections.at(-1)?.body.push(line);
  }
  return sections.flatMap((section, at) => {
    if (!ASKS.test(section.title) || SETTLED.test(section.title)) return [];
    const items = [...section.body];
    for (const next of sections.slice(at + 1)) {
      if (next.level <= section.level) break;
      items.push(next.title, ...next.body);
    }
    const open = items.filter(item => item.trim() && !NOTHING.test(item.trim()));
    return open.length ? [{ line: section.line, title: section.title }] : [];
  });
}
