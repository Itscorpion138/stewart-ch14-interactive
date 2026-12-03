# Authoring guide — Chapter 14 content

Edition: **Stewart, Clegg, Watson — Calculus: Early Transcendentals, 9th edition (Cengage, 2021)**, Chapter 14 "Partial Derivatives":

| Section | Title | Topics within the section | Projects after it |
|---|---|---|---|
| 14.1 | Functions of Several Variables | Functions of Two Variables · Graphs · Level Curves and Contour Maps · Functions of Three or More Variables | — |
| 14.2 | Limits and Continuity | Limits of Functions of Two Variables · Continuity · Functions of Three or More Variables | — |
| 14.3 | Partial Derivatives | Partial Derivatives of Functions of Two Variables · Interpretations of Partial Derivatives · Functions of More Than Two Variables · Higher Derivatives (Clairaut's Theorem) · Partial Differential Equations (Laplace, wave equation, Cobb-Douglas) | Discovery Project: Deriving the Cobb-Douglas Production Function |
| 14.4 | Tangent Planes and Linear Approximations | Tangent Planes · Linear Approximations (differentiability, Theorem 8: continuous partials ⇒ differentiable) · Differentials · Functions of Three or More Variables | Applied Project: The Speedo LZR Racer |
| 14.5 | The Chain Rule | Case 1 · Case 2 · General version (tree diagrams) · Implicit Differentiation (Implicit Function Theorem statement) | — |
| 14.6 | Directional Derivatives and the Gradient Vector | Directional Derivatives · The Gradient Vector · Functions of Three Variables · Maximizing the Directional Derivative · Tangent Planes to Level Surfaces · Significance of the Gradient Vector | — |
| 14.7 | Maximum and Minimum Values | Local max/min, critical points, saddle points · Second Derivatives Test · Absolute Maximum and Minimum Values (Extreme Value Theorem for closed bounded sets) | Discovery Project: Quadratic Approximations and Critical Points |
| 14.8 | Lagrange Multipliers | One constraint · Two constraints | Applied Projects: Rocket Science; Hydro-Turbine Optimization |
| 14.R | Chapter Review | Concept check · True–False · review problems · Problems Plus · original project-style investigations | — |

## Copyright rule
Do **not** copy Stewart's prose, worked examples, or exercises. Write original explanations, original examples (different functions/numbers), and original exercises covering the same concepts. You may use Stewart's notation (f_x, ∂f/∂x, D_u f, ∇f, D = f_xx f_yy − (f_xy)², λ) and standard theorem names (Clairaut's Theorem, Second Derivatives Test, Implicit Function Theorem). Do not claim "Stewart says…" or cite page/theorem numbers.

## Teaching rule (most important)
Explain WHY, not only WHAT. For every concept answer where applicable: motivating problem · why we need it · why the definition is built this way · assumptions · meaning of the expression · why each operation is valid · what breaks if an assumption is removed · connection to single-variable calculus / earlier chapters (vectors ch.12, vector functions ch.13) · where it is useful.
Use `why` boxes liberally. Never write "obviously", "clearly", "it follows immediately". When a step uses an earlier theorem, name it and say how its hypotheses are met.

## Data format
Write `src/chapters/chapter14/sections/sXX.ts` (e.g. `s14_3.ts`) exporting `export const section: Section = {...}` using the types in `src/types/content.ts` (read that file first — it is the contract).

- Rich text: inline math `$...$`, display `$$...$$`. In TS single-quoted strings double the backslashes: `'$\\frac{\\partial f}{\\partial x}$'`. Prefer template-free plain single-quoted strings or backtick strings (inside backticks backslashes must also be doubled).
- `math` blocks hold raw TeX (no dollars).
- Each section must contain, across its parts: intuitive introduction, formal definitions, motivation & derivation, geometric interpretation, algebraic interpretation, ≥3 worked examples (`example` blocks with do/why steps), a common-mistakes part (`warning` blocks), connections (`connection` blocks), proofs (`proof` blocks — step-by-step, every step justified, with `ifAssumptionFails` where relevant), and `viz` blocks wired to the visualizations listed in content.ts (choose ids that fit; captions must say what to try and what to observe).
- Exercises: at least 12 per section, all four difficulty tiers present (introductory, intermediate, advanced, challenging) and a mix of types (conceptual, computational, proof, geometric, application, multi-concept). Every exercise: hints, step-by-step solution with why, common incorrect approaches, final answer, a `check`:
  - `expression` when the answer is a formula — `expected` must be in engine syntax (see below) and `variables` must list the variables it uses;
  - `number` for numeric answers (give a sensible tolerance);
  - `choice` for conceptual multiple choice (use sparingly, ≤ 3 per section);
  - `self` for proofs / explanations.
  `references` use `"<sectionId>/<partId>"`.
- Proofs only for results whose hypotheses are available at this level. For results whose proofs are beyond the chapter (e.g. Implicit Function Theorem, Extreme Value Theorem in R², Clairaut's full proof uses MVT — that one IS doable), state that the proof is deferred to advanced calculus and explain the idea instead; do not fabricate.

### Engine expression syntax (for `check.expected` and viz `config.f`, `F`, `g`, `x_t`, `y_t`, `presets`)
Operators `+ - * / ^`, implicit multiplication allowed (`2x y`, `x(y+1)`). Functions: sin cos tan sec csc cot asin acos atan sinh cosh tanh exp ln (log = ln) sqrt abs. Constants: `pi`, `e`. Variables: single letters x y z t u v s r w, plus theta phi rho lambda alpha beta gamma mu omega tau sigma. `e^(x y)` works. No scientific notation. Use parentheses generously: `exp(-(x^2+y^2))`, `x/(x^2+y^2)`.

## Verify before you finish
From the project root run:
```
npx tsc --noEmit
npx vitest run src/chapters
```
Both must pass with zero problems for your file. Then double-check every computation in your examples and exercise answers (you may use the engine: `parse`, `partial`, `evaluate` from `src/engine/calculus` in a scratch vitest file, deleted afterwards — or python/sympy if available).
