import { useState } from 'react';
import type { Block, Example, Proof } from '../../types/content';
import { Rich, TeX } from '../common/RichText';
import { VizHost } from '../viz/VizHost';

const BOX_LABEL: Record<string, string> = {
  definition: 'Definition',
  theorem: 'Theorem',
  lemma: 'Lemma',
  corollary: 'Corollary',
  note: 'Note',
  warning: 'Common mistake',
  why: 'Why?',
  connection: 'Connection',
};

export function Blocks({ blocks }: { blocks: readonly Block[] }) {
  return <>{blocks.map((b, i) => <BlockView key={i} block={b} />)}</>;
}

export function BlockView({ block: b }: { block: Block }) {
  switch (b.kind) {
    case 'p': return <Rich as="p" text={b.text} />;
    case 'heading': return <h4><Rich text={b.text} /></h4>;
    case 'math': return <div className="math-block"><TeX tex={b.tex} display />{b.label && <span className="eq-label">({b.label})</span>}</div>;
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul';
      return <L>{b.items.map((it, i) => <li key={i}><Rich text={it} /></li>)}</L>;
    }
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead><tr>{b.headers.map((h, i) => <th key={i}><Rich text={h} /></th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>)}</tbody>
          </table>
          {b.caption && <div className="caption"><Rich text={b.caption} /></div>}
        </div>
      );
    case 'example': return <ExampleView ex={b} />;
    case 'proof': return <ProofView proof={b} />;
    case 'viz': return <VizHost spec={b.viz} />;
    default:
      return (
        <aside className={`box box-${b.kind}`} id={b.id}>
          <div className="box-head">{BOX_LABEL[b.kind]}{b.title && <>: <Rich text={b.title} /></>}</div>
          <Blocks blocks={b.body} />
        </aside>
      );
  }
}

/** Worked example: steps revealed one at a time, each with its justification ("why") on demand. */
function ExampleView({ ex }: { ex: Example }) {
  const [shown, setShown] = useState(0);
  const done = shown >= ex.steps.length;
  return (
    <section className="example">
      <div className="box-head">Example: <Rich text={ex.title} /></div>
      <Blocks blocks={ex.problem} />
      <ol className="steps">
        {ex.steps.slice(0, shown).map((s, i) => (
          <li key={i}>
            <Rich text={s.do} />
            <details className="why"><summary>Why is this valid?</summary><Rich text={s.why} /></details>
          </li>
        ))}
      </ol>
      {!done ? (
        <div className="row">
          <button onClick={() => setShown((n) => n + 1)}>Next step ({shown + 1}/{ex.steps.length})</button>
          <button className="ghost" onClick={() => setShown(ex.steps.length)}>Show all</button>
        </div>
      ) : (
        <>
          <div className="answer"><strong>Answer.</strong> <Rich text={ex.answer} /></div>
          {ex.takeaway && <div className="takeaway"><strong>Takeaway.</strong> <Rich text={ex.takeaway} /></div>}
          <button className="ghost" onClick={() => setShown(0)}>Hide steps</button>
        </>
      )}
    </section>
  );
}

/**
 * Proof mode: assumptions and strategy first, then one step at a time with the justification and
 * the results it uses. The student can try to predict each step before revealing it.
 */
function ProofView({ proof }: { proof: Proof }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(0);
  const done = shown >= proof.steps.length;
  return (
    <section className="proof" id={proof.theoremId ? `proof-${proof.theoremId}` : undefined}>
      <div className="box-head">Proof: <Rich text={proof.of} /></div>
      {!open ? (
        <button onClick={() => setOpen(true)}>Open step-by-step proof</button>
      ) : (
        <>
          <div className="assumptions"><strong>Assumptions.</strong>
            <ul>{proof.assumptions.map((a, i) => <li key={i}><Rich text={a} /></li>)}</ul>
          </div>
          <div className="strategy"><strong>Strategy.</strong> <Rich text={proof.strategy} /></div>
          <ol className="steps">
            {proof.steps.slice(0, shown).map((s, i) => (
              <li key={i}>
                <div className="claim"><Rich text={s.claim} /></div>
                <div className="justification"><span className="label">Justification:</span> <Rich text={s.justification} />
                  {s.uses && s.uses.length > 0 && <div className="uses">Uses: {s.uses.join('; ')}</div>}
                </div>
              </li>
            ))}
          </ol>
          {!done ? (
            <div className="row">
              <button onClick={() => setShown((n) => n + 1)}>Reveal step {shown + 1} of {proof.steps.length}</button>
              <button className="ghost" onClick={() => setShown(proof.steps.length)}>Show all</button>
            </div>
          ) : (
            <>
              <div className="conclusion"><strong>Conclusion.</strong> <Rich text={proof.conclusion} /> <span className="qed">∎</span></div>
              {proof.ifAssumptionFails && <aside className="box box-warning"><div className="box-head">If an assumption is dropped</div><Rich as="p" text={proof.ifAssumptionFails} /></aside>}
            </>
          )}
        </>
      )}
    </section>
  );
}
