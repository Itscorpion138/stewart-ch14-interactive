import katex from 'katex';
import type { Block, Section } from '../../types/content';
import { tryParse } from '../../engine/calculus';

/**
 * Static checks on section content:
 *  - every $…$ / $$…$$ fragment renders with KaTeX (throwOnError),
 *  - every expression-type answer and every viz function string parses in the engine,
 *  - ids are unique, references point to existing parts, choice indices are in range.
 * Returns a list of human-readable problems (empty = valid).
 */

export function extractMath(text: string): { tex: string; display: boolean }[] {
  const out: { tex: string; display: boolean }[] = [];
  const re = /\$\$([\s\S]+?)\$\$|(?<!\\)\$((?:\\\$|[^$])+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[1] !== undefined) out.push({ tex: m[1], display: true });
    else if (m[2] !== undefined) out.push({ tex: m[2], display: false });
  }
  return out;
}

function checkText(text: string, where: string, problems: string[]): void {
  const dollars = (text.replace(/\\\$/g, '').match(/\$/g) ?? []).length;
  if (dollars % 2 !== 0) problems.push(`${where}: unbalanced $ delimiters in "${text.slice(0, 80)}…"`);
  for (const { tex, display } of extractMath(text)) {
    checkTex(tex, display, where, problems);
  }
}

function checkTex(tex: string, display: boolean, where: string, problems: string[]): void {
  try {
    katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: 'ignore' });
  } catch (err) {
    problems.push(`${where}: KaTeX error in "${tex.slice(0, 80)}": ${(err as Error).message.slice(0, 160)}`);
  }
}

const FN_KEYS = ['f', 'F', 'g', 'x_t', 'y_t'] as const;

function checkBlocks(blocks: readonly Block[], where: string, problems: string[]): void {
  blocks.forEach((b, i) => {
    const w = `${where}[${i}:${b.kind}]`;
    switch (b.kind) {
      case 'p':
      case 'heading':
        checkText(b.text, w, problems);
        break;
      case 'math':
        checkTex(b.tex, true, w, problems);
        break;
      case 'list':
        b.items.forEach((it, j) => checkText(it, `${w}.${j}`, problems));
        break;
      case 'table':
        b.headers.forEach((h) => checkText(h, w, problems));
        b.rows.forEach((r) => r.forEach((c) => checkText(c, w, problems)));
        if (b.caption) checkText(b.caption, w, problems);
        break;
      case 'example':
        checkText(b.title, w, problems);
        checkBlocks(b.problem, `${w}.problem`, problems);
        b.steps.forEach((s, j) => { checkText(s.do, `${w}.step${j}`, problems); checkText(s.why, `${w}.step${j}.why`, problems); });
        checkText(b.answer, `${w}.answer`, problems);
        if (b.takeaway) checkText(b.takeaway, `${w}.takeaway`, problems);
        break;
      case 'proof':
        checkText(b.of, w, problems);
        b.assumptions.forEach((a) => checkText(a, `${w}.assumption`, problems));
        checkText(b.strategy, `${w}.strategy`, problems);
        b.steps.forEach((s, j) => { checkText(s.claim, `${w}.step${j}`, problems); checkText(s.justification, `${w}.step${j}.why`, problems); });
        checkText(b.conclusion, `${w}.conclusion`, problems);
        if (b.ifAssumptionFails) checkText(b.ifAssumptionFails, `${w}.fails`, problems);
        if (b.steps.length < 2) problems.push(`${w}: a proof should have at least 2 steps`);
        break;
      case 'viz': {
        checkText(b.viz.caption, w, problems);
        const cfg = b.viz.config ?? {};
        for (const key of FN_KEYS) {
          const v = cfg[key];
          if (typeof v === 'string') {
            const vars = key === 'F' ? ['x', 'y', 'z'] : key === 'x_t' || key === 'y_t' ? ['t'] : ['x', 'y'];
            const r = tryParse(v, { variables: vars });
            if (!r.ok) problems.push(`${w}: config.${key}="${v}" does not parse: ${r.error}`);
          }
        }
        const presets = cfg['presets'];
        if (Array.isArray(presets)) {
          for (const p of presets as string[]) {
            const r = tryParse(p, { variables: ['x', 'y'] });
            if (!r.ok) problems.push(`${w}: preset "${p}" does not parse: ${r.error}`);
          }
        }
        break;
      }
      default:
        if (b.title) checkText(b.title, w, problems);
        checkBlocks(b.body, `${w}.body`, problems);
    }
  });
}

export function validateSection(s: Section, allPartIds?: ReadonlySet<string>): string[] {
  const problems: string[] = [];
  checkText(s.summary, `${s.id}.summary`, problems);
  s.prerequisites.forEach((t) => checkText(t, `${s.id}.prereq`, problems));
  s.objectives.forEach((t) => checkText(t, `${s.id}.objective`, problems));
  const partIds = new Set<string>();
  for (const part of s.parts) {
    if (partIds.has(part.id)) problems.push(`${s.id}: duplicate part id ${part.id}`);
    partIds.add(part.id);
    checkBlocks(part.blocks, `${s.id}/${part.id}`, problems);
  }
  const known = allPartIds ?? new Set([...partIds].map((p) => `${s.id}/${p}`));
  const exIds = new Set<string>();
  for (const ex of s.exercises) {
    const w = `${s.id}:${ex.id}`;
    if (exIds.has(ex.id)) problems.push(`${w}: duplicate exercise id`);
    exIds.add(ex.id);
    checkText(ex.statement, w, problems);
    ex.hints.forEach((h) => checkText(h, `${w}.hint`, problems));
    ex.solutionSteps.forEach((st, j) => { checkText(st.do, `${w}.sol${j}`, problems); checkText(st.why, `${w}.sol${j}.why`, problems); });
    ex.commonMistakes.forEach((m) => checkText(m, `${w}.mistake`, problems));
    checkText(ex.finalAnswer, `${w}.final`, problems);
    if (ex.solutionSteps.length === 0) problems.push(`${w}: no solution steps`);
    for (const ref of ex.references) {
      if (!known.has(ref) && ref.startsWith(s.id + '/')) problems.push(`${w}: reference "${ref}" not found`);
    }
    if (ex.check.kind === 'expression') {
      const r = tryParse(ex.check.expected, { variables: ex.check.variables });
      if (!r.ok) problems.push(`${w}: expected answer "${ex.check.expected}" does not parse: ${r.error}`);
    }
    if (ex.check.kind === 'choice') {
      ex.check.options.forEach((o) => checkText(o, `${w}.option`, problems));
      if (ex.check.correctIndex < 0 || ex.check.correctIndex >= ex.check.options.length) problems.push(`${w}: correctIndex out of range`);
    }
  }
  return problems;
}
