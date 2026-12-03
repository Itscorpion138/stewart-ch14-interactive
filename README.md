# Partial Derivatives — an interactive Chapter 14

An interactive, proof-aware companion to **Chapter 14 (Partial Derivatives)** of
*Calculus: Early Transcendentals*, 9th edition, by Stewart, Clegg & Watson (Cengage, 2021).

Section numbers and topics follow the textbook so the two can be read side by side. **All prose, worked
examples, proofs and exercises in this repository are original.** No text, examples or exercises are
copied from the book.

## What's inside

| Section | Topic |
|---|---|
| 14.1 | Functions of Several Variables: domains, graphs, traces, level curves, level surfaces |
| 14.2 | Limits and Continuity: ε–δ, path tests, squeeze, polar pitfalls |
| 14.3 | Partial Derivatives: geometry, implicit partials, higher derivatives, Clairaut's Theorem (full proof + counterexample), PDEs, Cobb–Douglas |
| 14.4 | Tangent Planes and Linear Approximations: differentiability, continuous partials ⇒ differentiable (proof), differentials |
| 14.5 | The Chain Rule: Case 1/2, tree diagrams, implicit differentiation, Implicit Function Theorem (stated) |
| 14.6 | Directional Derivatives and the Gradient: D_u f = ∇f·u (proof), maximal rate, ∇f ⟂ level sets, tangent planes to level surfaces |
| 14.7 | Maximum and Minimum Values: critical points, Second Derivatives Test via quadratic forms, absolute extrema, least squares |
| 14.8 | Lagrange Multipliers: geometric derivation, regularity (cusp counterexample), meaning of λ, two constraints |
| 14.R | Review: concept map, concept check, true/false, formula sheet with hypotheses, five project-style investigations, cumulative problems |

Every section has motivation, definitions, "why" boxes, worked examples revealed step by step with their
justifications, common-mistake boxes, connections to single-variable calculus, step-by-step proofs that list
their assumptions and say what fails without them, interactive visualizations, and 14 to 19 graded exercises
across four difficulty tiers and six types (conceptual, computational, proof, geometric, application,
multi-concept). Each exercise has progressive hints, a justified solution, common wrong approaches, and an
automatic answer check.

### Visualizations (Three.js / WebGL)
A. **3D function explorer** (function editor, presets, traces, contours, click to inspect) ·
B. **Partial derivative explorer** (cutting plane, trace, tangent line, secant with h → 0) ·
C. **Tangent plane & linear approximation** (error and error/distance readout) ·
D. **Gradient & directional derivative** (drag the point, rotate u, steepest-ascent path, gradient field) ·
E. **Chain-rule dependency tree** (live edge derivatives, path contributions, ∇f·r′(t)) ·
F. **Critical points & Second Derivatives Test** (numerical search plus symbolic D) ·
G. **Lagrange multipliers** (constraint curve, ∇f and ∇g, numerical candidates, λ) ·
plus level curves, level surfaces (marching tetrahedra) and limits along paths. All of them are in the
**Visualization lab** (`#/lab`).

## Run it

Requires Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 66 unit/content/render tests (vitest)
npm run build      # strict type-check + production build into dist/
npm run preview    # serve the production build
```

The build uses relative paths (`base: './'`), so `dist/` can be served from any static host, including GitHub Pages.

## Architecture

```
src/
  engine/                     framework-independent (no React)
    calculus/                 SYMBOLIC: parser → AST → derivatives, simplify, evaluate/compile, TeX, equivalence
    numerical/                NUMERICAL: finite differences, contours (marching squares), Newton critical points, Lagrange candidates
    surfaces/                 sampling z=f(x,y) and level surfaces F=k into typed arrays
    vectors/                  small vector helpers
    rendering/                Three.js scene manager + reusable objects (only this folder imports three)
  types/content.ts            the content data contract
  chapters/chapter14/         section content (pure data), validator, content tests
  components/                 React UI: rich text/KaTeX, blocks, proof mode, exercises, visualizations
docs/AUTHORING.md             how to write or extend content
```

Design rules:
- **Symbolic and numerical results stay separate.** Every slope, plane, gradient and Hessian drawn on
  screen comes from the symbolic derivative. Numerical methods (finite differences, Newton's method, contour
  tracing, Lagrange candidate search) are labeled as approximations wherever they appear.
- **Invalid input never breaks a view.** A parse error is shown with its position and the last valid
  function stays on screen. Points outside a function's domain evaluate to NaN and are drawn as holes.
- **Answer checking is numerical equivalence.** A typed expression is compared with the stored answer at
  40 seeded random points, so any equivalent form is accepted. This is a high-confidence test, not a
  symbolic proof.
- **Content is data.** Sections are typed objects. `content.test.ts` renders every formula with KaTeX,
  parses every stored answer and visualization function, and checks ids and references.

## Expression syntax
`+ - * / ^`, implicit multiplication (`2x y`, `x(y+1)`), `sin cos tan sec csc cot asin acos atan sinh
cosh tanh exp ln (log) sqrt abs`, constants `pi`, `e`. Example: `exp(-(x^2+y^2))`, `x y/(x^2+y^2)`.

## Known limitations
- **Simplifier.** The symbolic simplifier is light, not a CAS. Derivative formulas are correct but are not
  always shown in their tidiest form.
- **Derivative of |x|.** d|x|/dx is written as x/|x|, which is undefined at 0.
- **Critical-point search.** Newton's method is run from a grid of seeds. Degenerate critical points
  (D = 0) can be missed or found only roughly, and points outside the window are not searched.
- **Contours and level surfaces.** These are grid approximations. Very thin features need a higher
  resolution.
- **Lagrange candidates.** Candidates are found where ∇f × ∇g changes sign along the traced constraint, so
  a tangential zero (no sign change) can be missed. Points where ∇g = 0 are flagged but not searched.
- **Vertical exaggeration.** Tall surfaces are rescaled in z to fit the view. The UI says so when this
  happens: tangency is preserved, apparent steepness is not.
- **Bundle size.** Three.js and KaTeX dominate it, about 450 kB gzipped in total. Visualizations are
  lazy-loaded and mount only when scrolled into view.
- **Proofs deferred.** Proofs of the Implicit Function Theorem and the Extreme Value Theorem in ℝ² are
  stated and explained, not proved; they belong to advanced calculus. The full Second Derivatives Test
  is proved for the quadratic form, and its passage to f is given as a clearly labeled sketch.
