/**
 * Content model for the chapter.
 *
 * All prose strings are "rich text": plain text with inline math in $...$ (KaTeX inline) and
 * display math in $$...$$ (KaTeX display). Use **bold** and *italic* sparingly. Escape a literal
 * dollar sign as \$ . Backslashes in TS string literals must be doubled: '$\\frac{a}{b}$'.
 *
 * Content is pure data: no React, no functions. The UI renders it; visualizations are referenced
 * by id and receive their configuration through `VizSpec`.
 */

export type RichText = string;

export type VizId =
  | 'surface-explorer'      // 3D graph z=f(x,y) with function editor, traces, contours, point inspection
  | 'level-curves'          // 2D contour map with draggable point and value readout
  | 'level-surface'         // 3D level surfaces F(x,y,z)=k (marching through implicit sampling)
  | 'limit-paths'           // approach (a,b) along chosen paths; table of values along each path
  | 'partial-explorer'      // surface + cross-section plane y=b or x=a + tangent line, slope readout
  | 'tangent-plane'         // surface + tangent plane at (a,b), error readout at a nearby point
  | 'chain-rule'            // dependency graph z=f(x,y), x=x(t), y=y(t) with path contributions
  | 'gradient-explorer'     // contour map + gradient vector + direction slider + D_u f readout
  | 'optimization'          // surface + contours + critical points + Hessian classification
  | 'lagrange';             // objective level curves + constraint curve + gradients at a movable point

export interface VizSpec {
  readonly id: VizId;
  /** Caption shown under the visualization: what to try and what to notice. */
  readonly caption: RichText;
  /** Initial configuration. Keys are viz-specific (all optional; each viz has sensible defaults):
   *  f: string            — function of x,y (engine syntax, e.g. "x^2 - y^2", "exp(-(x^2+y^2))")
   *  F: string            — function of x,y,z for level surfaces
   *  g: string            — constraint function (lagrange), with constraint g = k
   *  k: number            — constraint level
   *  a, b: number         — initial point
   *  range: number        — half-width of the square domain [-range, range]^2
   *  x_t, y_t: string     — functions of t (chain-rule)
   *  t0: number           — initial t (chain-rule)
   *  presets: string[]    — function presets offered in the editor
   */
  readonly config?: Readonly<Record<string, string | number | boolean | readonly string[]>>;
}

export type Block =
  | { readonly kind: 'p'; readonly text: RichText }
  | { readonly kind: 'math'; readonly tex: string; readonly label?: string }
  | { readonly kind: 'list'; readonly ordered?: boolean; readonly items: readonly RichText[] }
  | { readonly kind: 'heading'; readonly text: RichText }
  /** Boxed environments. `why` boxes answer "why is it done this way?" */
  | {
      readonly kind: 'definition' | 'theorem' | 'lemma' | 'corollary' | 'note' | 'warning' | 'why' | 'connection';
      readonly title?: RichText;
      readonly id?: string;           // for cross-reference, e.g. "thm-clairaut"
      readonly body: readonly Block[];
    }
  | Example
  | Proof
  | { readonly kind: 'viz'; readonly viz: VizSpec }
  | { readonly kind: 'table'; readonly headers: readonly RichText[]; readonly rows: readonly (readonly RichText[])[]; readonly caption?: RichText };

export interface Example {
  readonly kind: 'example';
  readonly title: RichText;
  readonly problem: readonly Block[];
  /** Each step: what we do, and *why* it is legitimate. */
  readonly steps: readonly { readonly do: RichText; readonly why: RichText }[];
  readonly answer: RichText;
  readonly takeaway?: RichText;
}

export interface Proof {
  readonly kind: 'proof';
  readonly of: RichText;                     // name of the theorem being proved
  readonly theoremId?: string;
  readonly assumptions: readonly RichText[];
  readonly strategy: RichText;               // proof idea before the details
  readonly steps: readonly {
    readonly claim: RichText;                // the mathematical statement of the step
    readonly justification: RichText;        // why it holds (definition / earlier result used)
    readonly uses?: readonly string[];       // names of definitions/theorems used, e.g. "Mean Value Theorem"
  }[];
  readonly conclusion: RichText;
  readonly ifAssumptionFails?: RichText;     // what breaks without the hypotheses (counterexample)
}

export type Difficulty = 'introductory' | 'intermediate' | 'advanced' | 'challenging';
export type ExerciseType = 'conceptual' | 'computational' | 'proof' | 'geometric' | 'application' | 'multi-concept';

/** Machine-checkable answer. Expression answers are checked numerically at random points. */
export type AnswerCheck =
  | { readonly kind: 'expression'; readonly expected: string; readonly variables: readonly string[]; readonly domainHint?: { readonly min: number; readonly max: number } }
  | { readonly kind: 'number'; readonly expected: number; readonly tolerance: number }
  | { readonly kind: 'choice'; readonly options: readonly RichText[]; readonly correctIndex: number }
  | { readonly kind: 'self' };               // open/proof question: student compares with the solution

export interface Exercise {
  readonly id: string;                       // e.g. "14.3-E5"
  readonly difficulty: Difficulty;
  readonly type: ExerciseType;
  readonly statement: RichText;
  readonly hints: readonly RichText[];
  readonly solutionSteps: readonly { readonly do: RichText; readonly why: RichText }[];
  readonly commonMistakes: readonly RichText[];
  readonly finalAnswer: RichText;
  readonly check: AnswerCheck;
  readonly references: readonly string[];    // part ids within the chapter, e.g. ["14.3/clairaut"]
}

export interface SectionPart {
  readonly id: string;                       // slug unique within section
  readonly title: string;
  readonly blocks: readonly Block[];
}

export interface Section {
  readonly id: string;                       // "14.1" … "14.8", "14.R"
  readonly title: string;
  readonly summary: RichText;
  readonly prerequisites: readonly RichText[];
  readonly objectives: readonly RichText[];
  readonly parts: readonly SectionPart[];
  readonly exercises: readonly Exercise[];
}
