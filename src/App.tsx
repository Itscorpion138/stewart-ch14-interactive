import { useEffect, useMemo, useState } from 'react';
import type { Difficulty, Section, VizId } from './types/content';
import { chapter14, CHAPTER } from './chapters/chapter14';
import { Blocks } from './components/blocks/BlockView';
import { ExerciseCard } from './components/exercises/ExerciseCard';
import { Rich } from './components/common/RichText';
import { VizHost } from './components/viz/VizHost';
import { useProgress } from './state/progress';

/** Routes: #/ (home) · #/lab (all visualizations) · #/14.3 · #/14.3/<partId> · #/14.3/exercises */
function useRoute(): string[] {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [r, setR] = useState(read);
  useEffect(() => {
    const on = () => setR(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

export function App() {
  const route = useRoute();
  const [navOpen, setNavOpen] = useState(false);
  const section = chapter14.find((s) => s.id === route[0]);
  const anchor = route[1];

  useEffect(() => {
    setNavOpen(false);
    if (anchor) document.getElementById(anchor === 'exercises' ? 'exercises' : `part-${anchor}`)?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0 });
  }, [route.join('/')]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app">
      <header className="topbar">
        <button className="nav-toggle" aria-label="Toggle contents" onClick={() => setNavOpen((o) => !o)}>☰</button>
        <a href="#/" className="brand">Ch. {CHAPTER.number} · {CHAPTER.title}</a>
        <a href="#/lab" className="lab-link">Visualization lab</a>
      </header>
      <div className="layout">
        <nav className={`sidebar ${navOpen ? 'open' : ''}`} aria-label="Chapter contents">
          <Toc current={section?.id} />
        </nav>
        <main className="content">
          {route[0] === 'lab' ? <Lab /> : section ? <SectionView s={section} /> : <Home />}
        </main>
      </div>
    </div>
  );
}

function Toc({ current }: { current?: string }) {
  const { solved } = useProgress();
  return (
    <ul className="toc">
      <li><a href="#/">Overview</a></li>
      {chapter14.map((s) => {
        const done = s.exercises.filter((e) => solved.has(e.id)).length;
        return (
          <li key={s.id} className={s.id === current ? 'current' : ''}>
            <a href={`#/${s.id}`}><span className="sec-num">{s.id}</span> {s.title}</a>
            <span className="progress" title="Exercises solved">{done}/{s.exercises.length}</span>
            {s.id === current && (
              <ul>
                {s.parts.map((p) => <li key={p.id}><a href={`#/${s.id}/${p.id}`}>{p.title}</a></li>)}
                <li><a href={`#/${s.id}/exercises`}>Exercises</a></li>
              </ul>
            )}
          </li>
        );
      })}
      <li><a href="#/lab">Visualization lab</a></li>
    </ul>
  );
}

function Home() {
  return (
    <article className="home">
      <h1>Partial Derivatives, interactively</h1>
      <p>
        A companion to Chapter {CHAPTER.number} of <em>{CHAPTER.source}</em>. Every explanation, example and exercise here is
        original; section numbers follow the textbook so you can read the two side by side.
      </p>
      <p>
        Each section explains not only <strong>what</strong> the definitions and theorems say but <strong>why</strong> they are built that way,
        what breaks when a hypothesis is removed, and how the idea grows out of single-variable calculus. Proofs open step by step, with the
        justification for every step. Visualizations draw from the same symbolic engine that checks your answers, and every numerical value is
        labeled as an approximation.
      </p>
      <div className="cards">
        {chapter14.map((s) => (
          <a key={s.id} href={`#/${s.id}`} className="card">
            <div className="sec-num">{s.id}</div>
            <div className="card-title">{s.title}</div>
            <div className="card-sum"><Rich text={s.summary} /></div>
          </a>
        ))}
      </div>
      <h2>How to enter math</h2>
      <p>
        Type expressions like <code>x^2 y + sin(x y)</code>, <code>exp(-(x^2+y^2))</code>, <code>sqrt(x^2+y^2)</code>, <code>ln(x)</code>,{' '}
        <code>atan(y/x)</code>. Implicit multiplication works (<code>2x y</code>), <code>pi</code> and <code>e</code> are constants, and{' '}
        <code>e^(x y)</code> means the exponential.
      </p>
    </article>
  );
}

const TIERS: Difficulty[] = ['introductory', 'intermediate', 'advanced', 'challenging'];

function SectionView({ s }: { s: Section }) {
  const [tier, setTier] = useState<Difficulty | 'all'>('all');
  const exercises = useMemo(() => s.exercises.filter((e) => tier === 'all' || e.difficulty === tier), [s, tier]);
  const idx = chapter14.findIndex((x) => x.id === s.id);
  const prev = chapter14[idx - 1], next = chapter14[idx + 1];
  return (
    <article className="section">
      <div className="sec-header">
        <div className="sec-num big">{s.id}</div>
        <h1>{s.title}</h1>
        <Rich as="p" text={s.summary} />
        <div className="two-col">
          <div><h3>You should know</h3><ul>{s.prerequisites.map((p, i) => <li key={i}><Rich text={p} /></li>)}</ul></div>
          <div><h3>You will be able to</h3><ul>{s.objectives.map((p, i) => <li key={i}><Rich text={p} /></li>)}</ul></div>
        </div>
      </div>
      {s.parts.map((p) => (
        <section key={p.id} id={`part-${p.id}`} className="part">
          <h2>{p.title}</h2>
          <Blocks blocks={p.blocks} />
        </section>
      ))}
      <section id="exercises" className="part">
        <h2>Exercises</h2>
        <div className="seg">
          <button className={tier === 'all' ? 'on' : ''} onClick={() => setTier('all')}>All ({s.exercises.length})</button>
          {TIERS.map((t) => (
            <button key={t} className={tier === t ? 'on' : ''} onClick={() => setTier(t)}>
              {t} ({s.exercises.filter((e) => e.difficulty === t).length})
            </button>
          ))}
        </div>
        {exercises.map((e) => <ExerciseCard key={e.id} ex={e} />)}
      </section>
      <nav className="pager">
        {prev ? <a href={`#/${prev.id}`}>← {prev.id} {prev.title}</a> : <span />}
        {next ? <a href={`#/${next.id}`}>{next.id} {next.title} →</a> : <span />}
      </nav>
    </article>
  );
}

const LAB: { id: VizId; title: string; caption: string; config?: Record<string, string | number> }[] = [
  { id: 'surface-explorer', title: 'A. 3D function explorer', caption: 'Type any $f(x,y)$ or choose a preset. Toggle traces and contours; click the surface to read a point.' },
  { id: 'partial-explorer', title: 'B. Partial derivatives', caption: 'Freeze one variable, see the trace, its tangent line, and a secant whose slope tends to $f_x$ or $f_y$ as $h \\to 0$.' },
  { id: 'tangent-plane', title: 'C. Tangent plane', caption: 'Compare $f$ with $L(x,y)=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$ near $(a,b)$.' },
  { id: 'gradient-explorer', title: 'D. Gradient and directional derivatives', caption: 'Drag the point, rotate $\\mathbf u$, and watch $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$.' },
  { id: 'chain-rule', title: 'E. Chain rule', caption: 'Each path in the tree contributes a product; the contributions add.' },
  { id: 'optimization', title: 'F. Critical points', caption: 'Critical points located numerically and classified with $D=f_{xx}f_{yy}-f_{xy}^2$.' },
  { id: 'lagrange', title: 'G. Lagrange multipliers', caption: 'Slide along $g=k$ and find where $\\nabla f \\parallel \\nabla g$.' },
  { id: 'level-curves', title: 'Level curves', caption: 'Drag to highlight the level curve through a point.' },
  { id: 'level-surface', title: 'Level surfaces', caption: 'Surfaces $F(x,y,z)=k$ with the normal vector $\\nabla F$.' },
  { id: 'limit-paths', title: 'Limits along paths', caption: 'Approach $(0,0)$ along different paths.' },
];

function Lab() {
  return (
    <article className="lab">
      <h1>Visualization lab</h1>
      <p>Every tool from the chapter in one place. Drag to rotate 3D views, scroll or pinch to zoom.</p>
      {LAB.map((v) => (
        <section key={v.id} className="part">
          <h2>{v.title}</h2>
          <VizHost spec={{ id: v.id, caption: v.caption, config: v.config }} />
        </section>
      ))}
    </article>
  );
}
