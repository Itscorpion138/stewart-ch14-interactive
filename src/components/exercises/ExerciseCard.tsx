import { useState } from 'react';
import type { Exercise } from '../../types/content';
import { Rich } from '../common/RichText';
import { grade, type Grade } from './grading';
import { useProgress } from '../../state/progress';

export function ExerciseCard({ ex }: { ex: Exercise }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<Grade | null>(null);
  const [hints, setHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const { solved, markSolved } = useProgress();

  const submit = (value = input) => {
    const g = grade(ex.check, value);
    setResult(g);
    if (g.status === 'correct') markSolved(ex.id);
  };

  return (
    <article className={`exercise ${solved.has(ex.id) ? 'solved' : ''}`} id={`ex-${ex.id}`}>
      <header>
        <span className="ex-id">{ex.id}</span>
        <span className={`pill d-${ex.difficulty}`}>{ex.difficulty}</span>
        <span className="pill">{ex.type}</span>
        {solved.has(ex.id) && <span className="pill ok">solved</span>}
      </header>
      <Rich as="div" text={ex.statement} />

      {ex.check.kind === 'choice' && (
        <div className="choices" role="radiogroup">
          {ex.check.options.map((o, i) => (
            <label key={i} className="choice">
              <input type="radio" name={ex.id} onChange={() => { setInput(String(i)); submit(String(i)); }} />
              <Rich text={o} />
            </label>
          ))}
        </div>
      )}
      {(ex.check.kind === 'expression' || ex.check.kind === 'number') && (
        <form className="answer-row" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} autoCapitalize="off"
            placeholder={ex.check.kind === 'number' ? 'e.g. 3/4, sqrt(2), 2pi' : `expression in ${ex.check.variables.join(', ')}`} aria-label="Your answer" />
          <button type="submit">Check</button>
        </form>
      )}
      {ex.check.kind === 'self' && !showSolution && <div className="muted">Write your answer or proof, then compare with the solution.</div>}
      {result && <div className={`grade ${result.status}`} role="status">{result.message}</div>}

      <div className="row">
        {hints < ex.hints.length && <button className="ghost" onClick={() => setHints((h) => h + 1)}>Hint {hints + 1}/{ex.hints.length}</button>}
        <button className="ghost" onClick={() => setShowSolution((s) => !s)}>{showSolution ? 'Hide solution' : 'Show solution'}</button>
        {ex.check.kind === 'self' && showSolution && !solved.has(ex.id) && <button className="ghost" onClick={() => markSolved(ex.id)}>I got it</button>}
      </div>
      {hints > 0 && <ol className="hints">{ex.hints.slice(0, hints).map((h, i) => <li key={i}><Rich text={h} /></li>)}</ol>}
      {showSolution && (
        <div className="solution">
          <ol className="steps">
            {ex.solutionSteps.map((s, i) => (
              <li key={i}><Rich text={s.do} /><div className="justification"><span className="label">Why:</span> <Rich text={s.why} /></div></li>
            ))}
          </ol>
          <div className="answer"><strong>Final answer.</strong> <Rich text={ex.finalAnswer} /></div>
          {ex.commonMistakes.length > 0 && (
            <div className="mistakes"><strong>Common incorrect approaches</strong>
              <ul>{ex.commonMistakes.map((m, i) => <li key={i}><Rich text={m} /></li>)}</ul>
            </div>
          )}
          {ex.references.length > 0 && <div className="refs">Review: {ex.references.map((r) => <a key={r} href={`#/${r}`}>{r}</a>)}</div>}
        </div>
      )}
    </article>
  );
}
