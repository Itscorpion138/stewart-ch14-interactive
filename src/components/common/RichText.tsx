import { Fragment, useMemo } from 'react';
import katex from 'katex';

/** Render a TeX string with KaTeX. Errors are shown inline (red) rather than crashing the page. */
export function TeX({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', trust: false });
    } catch {
      return `<span class="tex-error">${tex.replace(/</g, '&lt;')}</span>`;
    }
  }, [tex, display]);
  return display ? <div className="math-display" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

type Token = { kind: 'text' | 'math' | 'dmath'; value: string };

/** Split rich text into text / inline math / display math, honouring \$ as a literal dollar. */
export function tokenizeRich(text: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  let buf = '';
  const flush = () => { if (buf) { out.push({ kind: 'text', value: buf }); buf = ''; } };
  while (i < text.length) {
    const c = text[i]!;
    if (c === '\\' && text[i + 1] === '$') { buf += '$'; i += 2; continue; }
    if (c === '$') {
      const display = text[i + 1] === '$';
      const open = display ? 2 : 1;
      let j = i + open;
      let found = -1;
      while (j < text.length) {
        if (text[j] === '\\') { j += 2; continue; }
        if (text[j] === '$' && (!display || text[j + 1] === '$')) { found = j; break; }
        j++;
      }
      if (found < 0) { buf += text.slice(i); break; }
      flush();
      out.push({ kind: display ? 'dmath' : 'math', value: text.slice(i + open, found) });
      i = found + open;
      continue;
    }
    buf += c;
    i++;
  }
  flush();
  return out;
}

function Emphasis({ text }: { text: string }) {
  // **bold** and *italic*; deliberately minimal.
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') && p.length > 4 ? <strong key={i}>{p.slice(2, -2)}</strong>
        : p.startsWith('*') && p.endsWith('*') && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em>
        : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

export function Rich({ text, as: Tag = 'span' }: { text: string; as?: 'span' | 'p' | 'div' }) {
  const tokens = useMemo(() => tokenizeRich(text), [text]);
  const hasDisplay = tokens.some((t) => t.kind === 'dmath');
  const Outer = hasDisplay && Tag === 'p' ? 'div' : Tag;
  return (
    <Outer className={Outer === 'div' && Tag === 'p' ? 'p' : undefined}>
      {tokens.map((t, i) =>
        t.kind === 'text' ? <Emphasis key={i} text={t.value} /> : <TeX key={i} tex={t.value} display={t.kind === 'dmath'} />,
      )}
    </Outer>
  );
}
