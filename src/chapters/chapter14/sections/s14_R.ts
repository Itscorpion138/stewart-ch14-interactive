import type { Section } from '../../../types/content';

/**
 * 14.R — Chapter Review and Investigations.
 * All prose, examples, investigations and exercises are original.
 */
export const section: Section = {
  id: '14.R',
  title: 'Chapter Review and Investigations',
  summary: `A synthesis of the whole chapter: how limits, partial derivatives, differentiability, the Chain Rule, the gradient, optimization and Lagrange multipliers depend on one another; a concept check and a true–false drill with counterexamples; a formula sheet in which every formula carries its hypotheses; five original investigations (Cobb–Douglas, drag sensitivity, quadratic approximation, multistage rockets, turbine flow allocation); and cumulative exercises that mix several sections at once.`,
  prerequisites: [
    `Sections 14.1–14.8: functions of several variables, limits and continuity, partial derivatives, tangent planes and differentiability, the Chain Rule, directional derivatives and the gradient, extreme values, Lagrange multipliers.`,
    `Vectors, dot products and planes (Chapter 12); vector functions and curves (Chapter 13).`,
    `Single-variable calculus: the Mean Value Theorem, the second derivative test, $\\ln$ and $\\exp$, separable differential equations.`,
  ],
  objectives: [
    `Explain why each major idea of the chapter requires the one before it, and what fails when a prerequisite hypothesis is dropped.`,
    `Answer short conceptual questions about every section 14.1–14.8 in your own words.`,
    `Decide whether a statement about multivariable functions is true, and support a "false" verdict with an explicit counterexample.`,
    `Recall every key formula of the chapter together with the hypotheses under which it holds.`,
    `Carry out multi-step modelling investigations that combine partial differential equations, linear and quadratic approximation, and constrained optimization.`,
    `Solve cumulative problems that need several sections at once, including Problems-Plus-style challenges.`,
  ],
  parts: [
    // ------------------------------------------------------------------ concept map
    {
      id: 'concept-map',
      title: 'Concept map: how the chapter fits together',
      blocks: [
        {
          kind: 'p',
          text: `Chapter 14 is one long argument. Each idea is built to repair a weakness of the one before it, and the chain ends in the practical goal of the chapter: finding the best value of a quantity that depends on several inputs, possibly under constraints. The table lists the links; the prose below explains *why* each link is needed.`,
        },
        {
          kind: 'table',
          headers: ['Idea', 'Depends on', 'What it supplies to the next idea'],
          rows: [
            [`Functions of several variables (14.1)`, `Vectors and surfaces (Ch. 12)`, `Graphs, level curves, level surfaces: the pictures every later idea is drawn on.`],
            [`Limits and continuity (14.2)`, `Distance $\\sqrt{(x-a)^2+(y-b)^2}$ in the plane`, `A precise meaning for "$f$ gets close to $L$", needed to define every derivative.`],
            [`Partial derivatives (14.3)`, `Limits of difference quotients along one coordinate`, `Rates of change in the coordinate directions; Clairaut's Theorem for mixed partials.`],
            [`Differentiability and tangent planes (14.4)`, `Partials **and** a limit in all directions at once`, `A linear approximation $L(x,y)$ that is good in every direction; continuous partials guarantee it.`],
            [`Chain Rule (14.5)`, `Differentiability of the outer function`, `Rates of change of compositions; implicit differentiation; the formula $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$.`],
            [`Gradient and directional derivatives (14.6)`, `Chain Rule along the line $\\mathbf x_0+t\\mathbf u$`, `Direction of steepest ascent; normals to level curves and level surfaces.`],
            [`Extreme values (14.7)`, `Gradient (necessary condition) and second partials (test)`, `Critical points $\\nabla f=\\mathbf 0$, the Second Derivatives Test, the closed-bounded-set method.`],
            [`Lagrange multipliers (14.8)`, `Gradients as normals to level sets + Chain Rule`, `Constrained extrema: $\\nabla f=\\lambda\\nabla g$ on $g=k$.`],
          ],
          caption: `Read down the middle column: every entry names something established in the row above.`,
        },
        { kind: 'heading', text: `Why each dependency is needed` },
        {
          kind: 'p',
          text: `**Limits → partial derivatives.** A partial derivative $f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$ is a limit. Without a definition of limit there is no derivative at all. In two variables limits are subtler than on a line, because a point can be approached along infinitely many paths; 14.2 teaches us to check that the answer does not depend on the path.`,
        },
        {
          kind: 'p',
          text: `**Partial derivatives → differentiability.** Partials only look along two lines through the point. A function can have both partials and still be discontinuous (for example $f=\\frac{xy}{x^2+y^2}$, $f(0,0)=0$). Differentiability demands that the error of the linear approximation be small compared with the distance $\\sqrt{\\Delta x^2+\\Delta y^2}$ **from every direction at once**. That is exactly what we need later, because a curve or a constraint can approach the point from any direction.`,
        },
        {
          kind: 'p',
          text: `**Differentiability → Chain Rule.** The proof of the Chain Rule replaces $\\Delta z$ by $f_x\\Delta x+f_y\\Delta y$ plus an error that goes to zero faster than the step. Only differentiability guarantees that this error is small along an arbitrary curve $(x(t),y(t))$. With mere existence of partials the Chain Rule can fail.`,
        },
        {
          kind: 'p',
          text: `**Chain Rule → gradient.** The directional derivative is the derivative of $t\\mapsto f(\\mathbf x_0+t\\mathbf u)$; the Chain Rule turns it into $\\nabla f\\cdot\\mathbf u$. Then the Cauchy–Schwarz inequality (from the dot product, Chapter 12) shows that $\\nabla f$ points in the direction of fastest increase. The Chain Rule applied to a curve inside a level set gives $\\nabla f\\cdot\\mathbf r'(t)=0$, so the gradient is normal to level sets.`,
        },
        {
          kind: 'p',
          text: `**Gradient → optimization.** At an interior local extremum every single-variable slice $t\\mapsto f(\\mathbf x_0+t\\mathbf u)$ has a horizontal tangent (Fermat's theorem), so $\\nabla f=\\mathbf 0$. To decide *which kind* of critical point we have, we look at the second-order (quadratic) approximation; its shape is decided by $D=f_{xx}f_{yy}-f_{xy}^2$ (Clairaut's Theorem from 14.3 is what lets us write the quadratic term with a single mixed coefficient).`,
        },
        {
          kind: 'p',
          text: `**Optimization → Lagrange.** When the inputs are tied together by $g(x,y)=k$, the gradient of $f$ need not vanish at the best point. Instead, along the constraint curve $f$ cannot increase to first order, so $\\nabla f$ has no component along the curve, i.e. it is normal to the curve. Since $\\nabla g$ is also normal (14.6), the two are parallel: $\\nabla f=\\lambda\\nabla g$.`,
        },
        {
          kind: 'why',
          title: `Why the order matters for proofs, not just for teaching`,
          body: [
            {
              kind: 'p',
              text: `Each theorem in the chain has a hypothesis that refers to the previous idea: the Chain Rule needs differentiability, the tangent-plane-to-a-level-surface result needs $\\nabla F\\neq\\mathbf 0$ and differentiability, the Second Derivatives Test needs continuous second partials, and Lagrange's method needs $\\nabla g\\neq\\mathbf 0$ on the constraint. When a problem goes wrong, the first question to ask is: *which hypothesis in the chain did I skip?*`,
            },
          ],
        },
        {
          kind: 'connection',
          title: `Connection with single-variable calculus`,
          body: [
            {
              kind: 'p',
              text: `In one variable, "has a derivative" and "has a good linear approximation" are the same statement, which is why the distinction was invisible. In two or more variables they split apart, and the chapter's extra machinery (differentiability, the gradient, the Hessian determinant $D$) is exactly the cost of handling infinitely many directions.`,
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ concept check
    {
      id: 'concept-check',
      title: 'Concept check',
      blocks: [
        {
          kind: 'p',
          text: `Try to answer each question aloud before reading the answer. The answers are short but each explains *why*, not only *what*.`,
        },
        {
          kind: 'note',
          title: `1 (14.1) What is the difference between a level curve and a trace?`,
          body: [{ kind: 'p', text: `A level curve of $f$ is the set $f(x,y)=k$ drawn in the $xy$-plane: it records the inputs that give one output. A trace is the intersection of the graph $z=f(x,y)$ with a plane such as $x=a$; it lives in space and shows how $z$ varies when one input is frozen. Level curves are horizontal slices of the graph projected down; traces are vertical slices.` }],
        },
        {
          kind: 'note',
          title: `2 (14.1) What does closely spaced contour lines on a contour map tell you?`,
          body: [{ kind: 'p', text: `If contours at equally spaced levels are close together, a small horizontal step changes $f$ by a full level spacing, so the surface is steep there. Later (14.6) this becomes quantitative: $|\\nabla f|$ is large where the contours crowd together.` }],
        },
        {
          kind: 'note',
          title: `3 (14.2) How do you show that a limit of $f(x,y)$ does not exist?`,
          body: [{ kind: 'p', text: `Find two paths into $(a,b)$ along which $f$ approaches different values (or along one of which it has no limit). Since the definition requires $f$ to be close to $L$ for **all** points near $(a,b)$, two different path limits cannot both equal $L$. Agreement along many paths, by contrast, proves nothing; to prove existence use a squeeze bound such as $|f(x,y)-L|\\le C\\sqrt{x^2+y^2}$.` }],
        },
        {
          kind: 'note',
          title: `4 (14.2) Why is $\\frac{x^2y+\\sin y}{1+x^2}$ continuous everywhere?`,
          body: [{ kind: 'p', text: `It is built from polynomials and $\\sin$ by sums, products and a quotient whose denominator $1+x^2\\ge1$ never vanishes. Continuity is preserved by these operations, exactly as in one variable.` }],
        },
        {
          kind: 'note',
          title: `5 (14.3) What does $f_x(a,b)$ mean geometrically?`,
          body: [{ kind: 'p', text: `It is the slope of the tangent line to the trace curve cut from the surface by the plane $y=b$, at $x=a$: the rate at which $f$ changes when only $x$ moves.` }],
        },
        {
          kind: 'note',
          title: `6 (14.3) When are $f_{xy}$ and $f_{yx}$ equal?`,
          body: [{ kind: 'p', text: `Clairaut's Theorem: if $f_{xy}$ and $f_{yx}$ are both continuous on a disk around $(a,b)$, then $f_{xy}(a,b)=f_{yx}(a,b)$. Without continuity they can differ (see Exercise 14.R-E16).` }],
        },
        {
          kind: 'note',
          title: `7 (14.4) What does it mean for $f$ to be differentiable at $(a,b)$?`,
          body: [{ kind: 'p', text: `That $\\Delta z=f_x(a,b)\\Delta x+f_y(a,b)\\Delta y+\\varepsilon_1\\Delta x+\\varepsilon_2\\Delta y$ with $\\varepsilon_1,\\varepsilon_2\\to0$ as $(\\Delta x,\\Delta y)\\to(0,0)$. Equivalently, the tangent plane approximates the surface with an error that is small even relative to the distance moved, whatever the direction.` }],
        },
        {
          kind: 'note',
          title: `8 (14.4) What is the easiest way to prove a function is differentiable?`,
          body: [{ kind: 'p', text: `Show that $f_x$ and $f_y$ exist near $(a,b)$ and are continuous at $(a,b)$; this sufficient condition guarantees differentiability. It is not necessary, but it covers nearly every formula-defined function away from points where the formula breaks down.` }],
        },
        {
          kind: 'note',
          title: `9 (14.4) What is the differential $dz$ and when is it useful?`,
          body: [{ kind: 'p', text: `$dz=f_x\\,dx+f_y\\,dy$ is the change of the linearization. It estimates the true change $\\Delta z$ for small $dx,dy$; it is used for error propagation (measurement uncertainties) and sensitivity analysis.` }],
        },
        {
          kind: 'note',
          title: `10 (14.5) State the Chain Rule for $z=f(x,y)$, $x=x(s,t)$, $y=y(s,t)$.`,
          body: [{ kind: 'p', text: `$\\frac{\\partial z}{\\partial t}=\\frac{\\partial z}{\\partial x}\\frac{\\partial x}{\\partial t}+\\frac{\\partial z}{\\partial y}\\frac{\\partial y}{\\partial t}$ (and similarly for $s$), valid when $f$ is differentiable and $x,y$ have partials. One term for each path from $z$ down to $t$ in the tree diagram, because each intermediate variable transmits part of the change.` }],
        },
        {
          kind: 'note',
          title: `11 (14.5) How does implicit differentiation give $\\partial z/\\partial x$ from $F(x,y,z)=0$?`,
          body: [{ kind: 'p', text: `Differentiate $F(x,y,z(x,y))=0$ with respect to $x$ by the Chain Rule: $F_x+F_z\\,z_x=0$, so $z_x=-F_x/F_z$ provided $F_z\\neq0$. The Implicit Function Theorem (proof deferred to advanced calculus) guarantees that such a differentiable $z(x,y)$ exists near the point when $F_z\\neq0$ and the partials are continuous.` }],
        },
        {
          kind: 'note',
          title: `12 (14.6) Why is $\\nabla f$ the direction of steepest ascent?`,
          body: [{ kind: 'p', text: `$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u=|\\nabla f|\\cos\\theta$ for a unit vector $\\mathbf u$. This is largest when $\\theta=0$, i.e. $\\mathbf u$ points along $\\nabla f$, and the maximum rate is $|\\nabla f|$.` }],
        },
        {
          kind: 'note',
          title: `13 (14.6) Why is $\\nabla F$ normal to the level surface $F=k$?`,
          body: [{ kind: 'p', text: `For any curve $\\mathbf r(t)$ on the surface, $F(\\mathbf r(t))=k$; by the Chain Rule $\\nabla F\\cdot\\mathbf r'(t)=0$. So $\\nabla F$ is perpendicular to every tangent vector, which makes it a normal to the tangent plane (when $\\nabla F\\neq\\mathbf 0$).` }],
        },
        {
          kind: 'note',
          title: `14 (14.7) What does the Second Derivatives Test say, and when is it silent?`,
          body: [{ kind: 'p', text: `At a critical point with continuous second partials, let $D=f_{xx}f_{yy}-f_{xy}^2$. $D>0,f_{xx}>0$: local min; $D>0,f_{xx}<0$: local max; $D<0$: saddle. If $D=0$ the test gives no information because the quadratic approximation is degenerate and higher-order terms decide.` }],
        },
        {
          kind: 'note',
          title: `15 (14.7) How do you find the absolute extrema of a continuous $f$ on a closed bounded set $R$?`,
          body: [{ kind: 'p', text: `The Extreme Value Theorem guarantees both exist. Evaluate $f$ at the critical points inside $R$ and find the extreme values of $f$ on the boundary (often a one-variable problem or a Lagrange problem); the largest of these numbers is the maximum and the smallest is the minimum.` }],
        },
        {
          kind: 'note',
          title: `16 (14.8) What is the geometric meaning of $\\nabla f=\\lambda\\nabla g$?`,
          body: [{ kind: 'p', text: `At a constrained extremum the level curve of $f$ through the point is tangent to the constraint curve $g=k$: their normals are parallel. The multiplier $\\lambda$ measures how fast the optimal value changes when the constraint level $k$ is raised: $\\lambda=dM/dk$.` }],
        },
      ],
    },

    // ------------------------------------------------------------------ true/false
    {
      id: 'true-false',
      title: 'True or false (with justification)',
      blocks: [
        {
          kind: 'p',
          text: `A "true" verdict needs a reason (a theorem whose hypotheses are met); a "false" verdict needs a specific counterexample. Producing counterexamples is one of the best ways to understand why hypotheses are in theorems.`,
        },
        {
          kind: 'table',
          headers: ['#', 'Statement', 'Verdict', 'Justification or counterexample'],
          rows: [
            [`1`, `If $f_x(a,b)$ and $f_y(a,b)$ exist, then $f$ is differentiable at $(a,b)$.`, `False`, `$f(x,y)=\\frac{xy}{x^2+y^2}$, $f(0,0)=0$: both partials at the origin are $0$ (since $f=0$ on both axes), but along $y=x$ the value is $\\tfrac12$, so $f$ is not even continuous at the origin, hence not differentiable.`],
            [`2`, `If $f$ is differentiable at $(a,b)$, then $f$ is continuous there.`, `True`, `$\\Delta z=f_x\\Delta x+f_y\\Delta y+\\varepsilon_1\\Delta x+\\varepsilon_2\\Delta y\\to0$ as $(\\Delta x,\\Delta y)\\to(0,0)$.`],
            [`3`, `If $\\lim f(x,y)=L$ along every straight line through $(a,b)$, then $\\lim_{(x,y)\\to(a,b)}f(x,y)=L$.`, `False`, `$f=\\frac{x^2y}{x^4+y^2}$: along $y=mx$ the limit at the origin is $0$, but along $y=x^2$ the value is $\\tfrac12$.`],
            [`4`, `If $f$ has continuous second partials, then $f_{xy}=f_{yx}$.`, `True`, `Clairaut's Theorem.`],
            [`5`, `$D_{\\mathbf k}f(x,y,z)=f_z(x,y,z)$.`, `True`, `$D_{\\mathbf k}f=\\nabla f\\cdot\\langle0,0,1\\rangle=f_z$ (for differentiable $f$; even without that, both are the same limit by definition).`],
            [`6`, `If $f$ has a local minimum at $(a,b)$ and is differentiable there, then $\\nabla f(a,b)=\\mathbf 0$.`, `True`, `Each slice $t\\mapsto f(a+t,b)$ and $t\\mapsto f(a,b+t)$ has a local minimum at $t=0$; Fermat's theorem gives $f_x=f_y=0$.`],
            [`7`, `If $\\nabla f(a,b)=\\mathbf 0$, then $f$ has a local extremum at $(a,b)$.`, `False`, `$f=x^2-y^2$ at the origin: a saddle point.`],
            [`8`, `If $D(a,b)=0$ at a critical point, then $(a,b)$ is not a local extremum.`, `False`, `$f=x^4+y^4$ has $D(0,0)=0$ yet a strict minimum at the origin. ($D=0$ means "no information".)`],
            [`9`, `A continuous function on the open disk $x^2+y^2<1$ attains an absolute maximum.`, `False`, `$f=x$ approaches $1$ but never reaches it on the open disk. The Extreme Value Theorem needs a closed **and** bounded set.`],
            [`10`, `$|\\nabla f(a,b)|$ is the largest value of $D_{\\mathbf u}f(a,b)$ over unit vectors $\\mathbf u$.`, `True`, `$D_{\\mathbf u}f=|\\nabla f|\\cos\\theta\\le|\\nabla f|$ with equality at $\\theta=0$ (for differentiable $f$).`],
            [`11`, `If $\\nabla f(\\mathbf x_0)=\\lambda\\nabla g(\\mathbf x_0)$ and $g(\\mathbf x_0)=k$, then $\\mathbf x_0$ is a constrained extremum.`, `False`, `The condition is necessary, not sufficient. Minimize $f=y$ subject to $g=y-x^3=0$: at the origin $\\nabla f=\\langle0,1\\rangle=1\\cdot\\nabla g$, but along the curve $f=x^3$ takes both signs, so the origin is neither a max nor a min.`],
            [`12`, `If $z=f(x,y)$ is differentiable and $x=e^t$, $y=t^2$, then $dz/dt=f_xe^t+2tf_y$.`, `True`, `Chain Rule, Case 1; its hypotheses (differentiable $f$, differentiable $x(t),y(t)$) are satisfied.`],
            [`13`, `If $f(x,y)=\\ln y$, then $\\nabla f=1/y$.`, `False`, `The gradient is a vector: $\\nabla f=\\langle0,1/y\\rangle$.`],
            [`14`, `If $f_x(a,b)$ and $f_y(a,b)$ exist, then every directional derivative $D_{\\mathbf u}f(a,b)$ exists.`, `False`, `$f=\\sqrt{|xy|}$ has $f_x(0,0)=f_y(0,0)=0$, but in the direction $\\mathbf u=\\langle1,1\\rangle/\\sqrt2$, $f(t\\mathbf u)=\\sqrt{t^2/2}=|t|/\\sqrt2$, whose difference quotient $|t|/(\\sqrt2\\,t)$ is $\\pm\\tfrac{1}{\\sqrt2}$ depending on the sign of $t$, so it has no limit.`],
          ],
          caption: `Statements 1, 3, 8, 11 and 14 show the hypotheses of the chapter's theorems doing real work.`,
        },
        {
          kind: 'warning',
          title: `A common trap in true–false questions`,
          body: [{ kind: 'p', text: `Converses. "Differentiable ⇒ partials exist" is true; "partials exist ⇒ differentiable" is false. "Local extremum (differentiable) ⇒ critical point" is true; "critical point ⇒ local extremum" is false. Before marking a statement true, check that it is not the converse of a theorem.` }],
        },
      ],
    },

    // ------------------------------------------------------------------ formula sheet
    {
      id: 'formula-sheet',
      title: 'Formula sheet (with hypotheses)',
      blocks: [
        {
          kind: 'p',
          text: `A formula without its hypotheses is a trap. Each entry states when the formula may be used.`,
        },
        {
          kind: 'table',
          headers: ['Topic', 'Formula', 'Holds when'],
          rows: [
            [`Partial derivative`, `$f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$`, `Definition; the limit must exist.`],
            [`Clairaut`, `$f_{xy}(a,b)=f_{yx}(a,b)$`, `$f_{xy},f_{yx}$ continuous on a disk containing $(a,b)$.`],
            [`Tangent plane to $z=f(x,y)$`, `$z-z_0=f_x(a,b)(x-a)+f_y(a,b)(y-b)$`, `$f$ differentiable at $(a,b)$ (continuous partials suffice).`],
            [`Linearization`, `$f(x,y)\\approx f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$`, `$f$ differentiable at $(a,b)$, $(x,y)$ near $(a,b)$.`],
            [`Differential`, `$dz=f_x\\,dx+f_y\\,dy$`, `$f$ differentiable; $dz\\approx\\Delta z$ for small $dx,dy$.`],
            [`Differentiability test`, `partials continuous near $(a,b)$ $\\Rightarrow$ differentiable at $(a,b)$`, `$f_x,f_y$ exist near $(a,b)$ and are continuous at $(a,b)$.`],
            [`Chain Rule (Case 1)`, `$\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}$`, `$f$ differentiable; $x(t),y(t)$ differentiable.`],
            [`Chain Rule (Case 2)`, `$\\frac{\\partial z}{\\partial s}=f_x\\frac{\\partial x}{\\partial s}+f_y\\frac{\\partial y}{\\partial s}$`, `$f$ differentiable; $x,y$ have partials in $s,t$.`],
            [`Implicit differentiation`, `$\\frac{dy}{dx}=-\\frac{F_x}{F_y}$, $\\ \\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}$, $\\ \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$`, `$F$ differentiable (continuous partials for the existence guarantee) and $F_y\\neq0$ resp. $F_z\\neq0$.`],
            [`Gradient`, `$\\nabla f=\\langle f_x,f_y,f_z\\rangle$`, `Partials exist (meaningful as "steepest ascent" when $f$ is differentiable).`],
            [`Directional derivative`, `$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$`, `$f$ differentiable, $\\mathbf u$ a **unit** vector.`],
            [`Max rate of change`, `$\\max_{|\\mathbf u|=1}D_{\\mathbf u}f=|\\nabla f|$, attained at $\\mathbf u=\\nabla f/|\\nabla f|$`, `$f$ differentiable, $\\nabla f\\neq\\mathbf 0$.`],
            [`Tangent plane to $F(x,y,z)=k$`, `$\\nabla F(x_0,y_0,z_0)\\cdot\\langle x-x_0,y-y_0,z-z_0\\rangle=0$`, `$F$ differentiable at the point, $\\nabla F\\neq\\mathbf 0$.`],
            [`Normal line`, `$\\mathbf r(t)=\\langle x_0,y_0,z_0\\rangle+t\\nabla F(x_0,y_0,z_0)$`, `Same as the tangent plane.`],
            [`Critical point`, `$\\nabla f(a,b)=\\mathbf 0$ (or a partial does not exist)`, `Necessary for an interior local extremum.`],
            [`Second Derivatives Test`, `$D=f_{xx}f_{yy}-f_{xy}^2$: $D>0,f_{xx}>0$ min; $D>0,f_{xx}<0$ max; $D<0$ saddle`, `Second partials continuous near a critical point; no conclusion when $D=0$.`],
            [`Absolute extrema`, `compare $f$ at interior critical points and on the boundary`, `$f$ continuous on a closed, bounded set (Extreme Value Theorem).`],
            [`Lagrange, one constraint`, `$\\nabla f=\\lambda\\nabla g$, $\\ g=k$`, `$f,g$ with continuous partials; $\\nabla g\\neq\\mathbf 0$ on $g=k$; extremum assumed to exist.`],
            [`Lagrange, two constraints`, `$\\nabla f=\\lambda\\nabla g+\\mu\\nabla h$, $\\ g=k$, $h=c$`, `Continuous partials; $\\nabla g,\\nabla h$ not parallel (linearly independent) at the point.`],
            [`Laplace equation`, `$u_{xx}+u_{yy}=0$`, `Defines harmonic functions (needs second partials).`],
            [`Wave equation`, `$u_{tt}=a^2u_{xx}$`, `Needs second partials in $t$ and $x$.`],
          ],
          caption: `If a hypothesis is not met, the formula may give a wrong answer silently. Check before using.`,
        },
      ],
    },

    // ------------------------------------------------------------------ investigation: Cobb-Douglas
    {
      id: 'inv-cobb-douglas',
      title: 'Investigation 1: Deriving a production function from two assumptions',
      blocks: [
        {
          kind: 'p',
          text: `**Goal.** An economist models total production $P$ as a function of labour $L>0$ and capital $K>0$. Instead of guessing a formula, we impose two behavioural assumptions and let calculus *derive* the formula. This is a small example of a partial differential equation (14.3) determining a function.`,
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `**Assumption A (proportional marginal product of labour).** $\\dfrac{\\partial P}{\\partial L}=\\alpha\\dfrac{P}{L}$ for a constant $\\alpha>0$. *Why plausible:* the extra output from one more worker is a fixed fraction of output per worker; doubling the scale of the firm doubles both.`,
            `**Assumption B (same for capital).** $\\dfrac{\\partial P}{\\partial K}=\\beta\\dfrac{P}{K}$ for a constant $\\beta>0$.`,
          ],
        },
        { kind: 'heading', text: `Guided steps` },
        {
          kind: 'example',
          title: `Solving the two partial differential equations`,
          problem: [{ kind: 'p', text: `Find all positive functions $P(L,K)$ satisfying Assumptions A and B.` }],
          steps: [
            { do: `Freeze $K=K_0$. Then $P(L,K_0)$ is a function of $L$ alone satisfying $\\frac{dP}{dL}=\\alpha\\frac{P}{L}$.`, why: `A partial derivative is an ordinary derivative when the other variable is held fixed, so Assumption A becomes a separable ODE in $L$.` },
            { do: `Separate: $\\frac{dP}{P}=\\alpha\\frac{dL}{L}$, integrate: $\\ln P=\\alpha\\ln L+C(K_0)$, so $P(L,K_0)=C_1(K_0)L^{\\alpha}$.`, why: `The "constant" of integration may depend on the frozen variable $K_0$, because it is constant only with respect to $L$. Forgetting this is the classic error.` },
            { do: `Substitute $P=C_1(K)L^{\\alpha}$ into Assumption B: $C_1'(K)L^{\\alpha}=\\beta\\frac{C_1(K)L^{\\alpha}}{K}$, i.e. $C_1'(K)=\\beta C_1(K)/K$.`, why: `$L^{\\alpha}>0$ cancels, leaving an ODE for the unknown function $C_1$.` },
            { do: `Solve as before: $C_1(K)=bK^{\\beta}$ with a constant $b>0$.`, why: `Same separable equation; now the constant is a true constant since no variables remain.` },
            { do: `Conclude $P(L,K)=bL^{\\alpha}K^{\\beta}$, and check: $P_L=\\alpha bL^{\\alpha-1}K^{\\beta}=\\alpha P/L$ ✓, $P_K=\\beta P/K$ ✓.`, why: `Verifying in the original equations guards against algebra slips in the separation steps.` },
          ],
          answer: `$P(L,K)=bL^{\\alpha}K^{\\beta}$, the Cobb–Douglas form.`,
          takeaway: `Two simple proportionality assumptions on partial derivatives force a power-law production function.`,
        },
        {
          kind: 'example',
          title: `Returns to scale`,
          problem: [{ kind: 'p', text: `Show that scaling both inputs by $m>0$ multiplies production by $m^{\\alpha+\\beta}$. For $b=1.2,\\ \\alpha=0.7,\\ \\beta=0.3$, what happens to $P$ when labour and capital both double?` }],
          steps: [
            { do: `$P(mL,mK)=b(mL)^{\\alpha}(mK)^{\\beta}=m^{\\alpha+\\beta}bL^{\\alpha}K^{\\beta}=m^{\\alpha+\\beta}P(L,K)$.`, why: `Laws of exponents; $P$ is homogeneous of degree $\\alpha+\\beta$.` },
            { do: `With $\\alpha+\\beta=1$: $P(2L,2K)=2P(L,K)$.`, why: `Degree $1$ means constant returns to scale: doubling every input exactly doubles output.` },
          ],
          answer: `Production doubles (constant returns to scale), because $\\alpha+\\beta=1$. If $\\alpha+\\beta>1$ it would more than double (increasing returns).`,
        },
        {
          kind: 'connection',
          title: `Where this reappears`,
          body: [{ kind: 'p', text: `The homogeneity in the last step leads to Euler's identity $LP_L+KP_K=(\\alpha+\\beta)P$ (Exercise 14.R-E14 proves the general version with the Chain Rule). In 14.8 Cobb–Douglas functions are the standard example of maximizing output subject to a budget constraint.` }],
        },
      ],
    },

    // ------------------------------------------------------------------ investigation: drag
    {
      id: 'inv-drag',
      title: 'Investigation 2: Drag and linear-approximation sensitivity',
      blocks: [
        {
          kind: 'p',
          text: `**Goal.** A competitive swimmer considers a new suit. Hydrodynamic drag is modelled by $F=\\tfrac12\\rho C A v^2$, where $\\rho$ is water density, $C$ the drag coefficient, $A$ the frontal area and $v$ the speed. We use differentials (14.4) to predict, without solving anything exactly, how much faster the swimmer goes, and we check the prediction.`,
        },
        { kind: 'heading', text: `Step 1: relative differentials` },
        {
          kind: 'p',
          text: `Take $\\ln$ of both sides: $\\ln F=\\ln\\tfrac12+\\ln\\rho+\\ln C+\\ln A+2\\ln v$. Differentiating, $$\\frac{dF}{F}=\\frac{d\\rho}{\\rho}+\\frac{dC}{C}+\\frac{dA}{A}+2\\frac{dv}{v}.$$`,
        },
        {
          kind: 'why',
          title: `Why take logarithms first?`,
          body: [{ kind: 'p', text: `For a product of powers, $\\ln$ turns the product into a sum, so the differential of each factor separates. The result is in *relative* (percentage) changes, which is how engineers state tolerances. The exponent of each variable becomes its sensitivity weight: speed counts twice.` }],
        },
        { kind: 'heading', text: `Step 2: the swimmer's power budget` },
        {
          kind: 'p',
          text: `At a steady speed the swimmer's propulsive power equals drag times speed: $\\mathcal P=Fv=\\tfrac12\\rho CAv^3$. Assume the swimmer's power output $\\mathcal P$ and $\\rho$ do not change. Then $0=\\frac{dC}{C}+\\frac{dA}{A}+3\\frac{dv}{v}$, so $$\\frac{dv}{v}=-\\frac13\\left(\\frac{dC}{C}+\\frac{dA}{A}\\right).$$`,
        },
        {
          kind: 'example',
          title: `Predicting the time saving`,
          problem: [{ kind: 'p', text: `The suit lowers $C$ by $4\\%$ and compresses the body so $A$ drops by $2\\%$. The swimmer's 100 m time was $50.00$ s. Estimate the new time, then compare with the exact model.` }],
          steps: [
            { do: `$\\frac{dv}{v}\\approx-\\frac13(-0.04-0.02)=+0.02$: speed rises by about $2\\%$.`, why: `Linear approximation from Step 2 with $dC/C=-0.04$, $dA/A=-0.02$.` },
            { do: `Time $T=100/v$, so $\\frac{dT}{T}=-\\frac{dv}{v}\\approx-0.02$, giving $T\\approx50(1-0.02)=49.00$ s.`, why: `Same logarithmic-differential trick applied to $T=100v^{-1}$.` },
            { do: `Exact: $v\\propto(CA)^{-1/3}$, so $T_{new}=50\\,(0.96\\cdot0.98)^{1/3}\\approx48.99$ s.`, why: `Solve $\\mathcal P=\\tfrac12\\rho CAv^3$ for $v$ exactly; changes of a few percent are small enough that the linear prediction is accurate to about $0.01$ s.` },
          ],
          answer: `About $49.0$ s, a saving of roughly one second, which is decisive in elite racing.`,
          takeaway: `Differentials turn a model into a ranked list of sensitivities: here a $1\\%$ change in $C$ or $A$ is worth about $\\tfrac13\\%$ in speed.`,
        },
        {
          kind: 'note',
          title: `Extension questions`,
          body: [
            {
              kind: 'list',
              items: [
                `If the swimmer instead holds the speed fixed, by what percentage does the required power fall? (Answer: $dP/P=dC/C+dA/A=-6\\%$.)`,
                `Which is more valuable: a $3\\%$ drop in $C$ or a $1\\%$ gain in power? (Each gives $1\\%$ speed: $dv/v=\\tfrac13\\,d\\mathcal P/\\mathcal P$ versus $\\tfrac13\\cdot3\\%$.)`,
                `When would the linear estimate be unreliable? (For large changes, e.g. $30\\%$, where the neglected quadratic terms are no longer small.)`,
              ],
            },
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ investigation: quadratic approximation
    {
      id: 'inv-quadratic',
      title: 'Investigation 3: Quadratic approximations and the Second Derivatives Test',
      blocks: [
        {
          kind: 'p',
          text: `**Goal.** Understand *why* the Second Derivatives Test works by approximating $f$ near a point by a quadratic polynomial, just as the second-degree Taylor polynomial explains the single-variable second derivative test.`,
        },
        {
          kind: 'definition',
          title: `Quadratic approximation`,
          body: [
            { kind: 'p', text: `For $f$ with continuous second partials near $(a,b)$, with $h=x-a$, $k=y-b$:` },
            { kind: 'math', tex: 'Q(x,y)=f(a,b)+f_xh+f_yk+\\tfrac12\\left(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\\right)' },
            { kind: 'p', text: `with all derivatives evaluated at $(a,b)$. It is the unique quadratic polynomial that matches $f$ and all its first and second partials at $(a,b)$.` },
          ],
        },
        {
          kind: 'why',
          title: `Why the coefficient $2f_{xy}$?`,
          body: [{ kind: 'p', text: `Differentiating $Q$ gives $Q_{xy}=f_{xy}$ and $Q_{yx}=f_{xy}$. Because Clairaut's Theorem makes $f_{xy}=f_{yx}$, a single mixed coefficient matches both, and the two "mixed" orders contribute $f_{xy}hk+f_{yx}kh=2f_{xy}hk$.` }],
        },
        {
          kind: 'example',
          title: `A non-critical point first`,
          problem: [{ kind: 'p', text: `Find the quadratic approximation of $f(x,y)=e^x\\cos y$ at $(0,0)$ and use it to estimate $f(0.1,0.2)$.` }],
          steps: [
            { do: `$f=1$, $f_x=e^x\\cos y=1$, $f_y=-e^x\\sin y=0$ at the origin.`, why: `Direct evaluation at $(0,0)$.` },
            { do: `$f_{xx}=1$, $f_{xy}=-e^x\\sin y=0$, $f_{yy}=-e^x\\cos y=-1$.`, why: `Second partials evaluated at the origin.` },
            { do: `$Q=1+x+\\tfrac12(x^2-y^2)$, so $Q(0.1,0.2)=1+0.1+\\tfrac12(0.01-0.04)=1.085$.`, why: `Substitute into the definition. The true value is $e^{0.1}\\cos0.2\\approx1.0832$, whereas the linear approximation gives $1.1$.` },
          ],
          answer: `$Q=1+x+\\tfrac12(x^2-y^2)$; estimate $1.085$ (true $\\approx1.0832$).`,
        },
        { kind: 'heading', text: `At a critical point: completing the square` },
        {
          kind: 'p',
          text: `At a critical point the linear terms vanish, so with $A=f_{xx},B=f_{xy},C=f_{yy}$ and $A\\neq0$, $$Q-f(a,b)=\\tfrac12\\left(Ah^2+2Bhk+Ck^2\\right)=\\tfrac{A}{2}\\left(h+\\tfrac BAk\\right)^2+\\tfrac{AC-B^2}{2A}k^2.$$ If $D=AC-B^2>0$, both terms have the sign of $A$: a bowl (min, $A>0$) or a dome (max, $A<0$). If $D<0$ the two terms have opposite signs: a saddle. This *is* the Second Derivatives Test; the full proof adds that the higher-order error cannot overturn the sign near $(a,b)$.`,
        },
        {
          kind: 'example',
          title: `Classifying via the quadratic approximation`,
          problem: [{ kind: 'p', text: `Find and classify the critical points of $f(x,y)=x^3+y^3-6xy$ by writing the quadratic approximation at each.` }],
          steps: [
            { do: `$f_x=3x^2-6y=0$, $f_y=3y^2-6x=0$, so $y=x^2/2$ and $x^4/4=2x$, giving $x=0$ or $x^3=8$. Critical points $(0,0)$ and $(2,2)$.`, why: `Interior extrema of a differentiable function occur only where $\\nabla f=\\mathbf 0$.` },
            { do: `At $(0,0)$: $A=6x=0$, $B=-6$, $C=6y=0$; $Q=0-6hk$.`, why: `$-6hk$ is positive in two opposite quadrants and negative in the others: a saddle ($D=-36<0$).` },
            { do: `At $(2,2)$: $A=12,B=-6,C=12$, $f(2,2)=-8$; $Q=-8+6h^2-6hk+6k^2=-8+6\\left(h-\\tfrac k2\\right)^2+\\tfrac92k^2$.`, why: `Completing the square shows $Q>-8$ for $(h,k)\\neq(0,0)$, so a local minimum ($D=144-36=108>0$, $A>0$).` },
          ],
          answer: `Saddle at $(0,0)$; local minimum $-8$ at $(2,2)$.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'optimization',
            caption: `The surface $z=x^3+y^3-6xy$ with its critical points. Move the inspection point near $(2,2)$ and compare the contour ellipses with the completed-square form; then near $(0,0)$ observe the crossing contours of a saddle. Try the preset $x^4+y^4$, where $D=0$ but the origin is still a minimum.`,
            config: { f: 'x^3 + y^3 - 6x y', range: 3.5, presets: ['x^3 + y^3 - 6x y', 'x^4 + y^4', 'x^2 - y^2', 'x^3 - 3x y^2'] },
          },
        },
        {
          kind: 'warning',
          title: `When the quadratic approximation is degenerate`,
          body: [{ kind: 'p', text: `If $D=0$ the quadratic part is flat in some direction, and the cubic or quartic terms decide. For $x^4+y^4$, $-(x^4+y^4)$ and $x^3-3xy^2$ at the origin, $Q$ is identically $0$, yet the three functions have a min, a max and a "monkey saddle". That is why the test is silent when $D=0$.` }],
        },
      ],
    },

    // ------------------------------------------------------------------ investigation: rocket
    {
      id: 'inv-rocket',
      title: 'Investigation 4: Lightest multistage rocket (Lagrange multipliers)',
      blocks: [
        {
          kind: 'p',
          text: `**Goal.** A rocket must give a payload of mass $P$ a speed increase $v$. It burns in $n$ stages that are dropped when empty. How should the work be shared between stages to make the launch mass as small as possible? We use a simplified but honest model.`,
        },
        { kind: 'heading', text: `Model` },
        {
          kind: 'list',
          items: [
            `**Rocket equation.** If stage $i$ burns so that the total mass falls by the factor $N_i>1$ (mass before burn ÷ mass after burn), it adds speed $c\\ln N_i$, where $c$ is the exhaust speed. So the requirement is $\\sum_i c\\ln N_i=v$.`,
            `**Structure.** Each stage's empty structure is a fixed fraction $S$ ($0<S<1$) of that stage's fuelled mass. A short bookkeeping argument then shows that stage $i$ multiplies the mass it carries by $\\dfrac{(1-S)N_i}{1-SN_i}$ (this needs $SN_i<1$). Hence the launch mass is $$M=P\\prod_{i=1}^n\\frac{(1-S)N_i}{1-SN_i}.$$`,
          ],
        },
        {
          kind: 'why',
          title: `Why we can minimize $\\ln(M/P)$ instead of $M$`,
          body: [{ kind: 'p', text: `$\\ln$ is strictly increasing, so $M$ and $\\ln(M/P)$ are minimized at the same point. The logarithm turns the product into a sum, which makes the Lagrange equations decouple into one equation per stage.` }],
        },
        {
          kind: 'example',
          title: `Lagrange conditions`,
          problem: [{ kind: 'p', text: `Minimize $F(N_1,\\dots,N_n)=\\sum_i\\left[\\ln N_i-\\ln(1-SN_i)\\right]$ (the constant $n\\ln(1-S)$ is dropped) subject to $G=\\sum_i\\ln N_i=v/c$.` }],
          steps: [
            { do: `$\\frac{\\partial F}{\\partial N_i}=\\frac1{N_i}+\\frac{S}{1-SN_i}=\\frac{1}{N_i(1-SN_i)}$ and $\\frac{\\partial G}{\\partial N_i}=\\frac1{N_i}$.`, why: `Each term depends on $N_i$ alone, so each partial involves one stage only.` },
            { do: `$\\nabla F=\\lambda\\nabla G$ gives $\\frac{1}{N_i(1-SN_i)}=\\frac{\\lambda}{N_i}$, i.e. $1-SN_i=\\frac1\\lambda$ for every $i$.`, why: `Lagrange's condition; $\\nabla G\\neq\\mathbf 0$ since $N_i>0$, so the method applies.` },
            { do: `Hence all $N_i$ are equal, and the constraint gives $N_i=e^{v/(nc)}$.`, why: `The right side $1/\\lambda$ is the same for every stage; then $n\\ln N=v/c$.` },
            { do: `It is a minimum: with $u_i=\\ln N_i$ each term is $\\varphi(u)=u-\\ln(1-Se^{u})$, and $\\varphi''(u)=\\frac{Se^u}{(1-Se^u)^2}>0$.`, why: `A sum of convex functions on the plane $\\sum u_i=v/c$ is minimized at its unique critical point; Lagrange alone gives only a candidate.` },
          ],
          answer: `The optimal design gives every stage the same mass ratio $N=e^{v/(nc)}$, and then $M/P=\\left(\\frac{(1-S)N}{1-SN}\\right)^n$.`,
        },
        {
          kind: 'example',
          title: `How many stages?`,
          problem: [{ kind: 'p', text: `Take $S=0.2$ and $v/c=3\\ln2\\approx2.08$. Compare one, two and three equal stages.` }],
          steps: [
            { do: `One stage: $N=e^{3\\ln2}=8$, but $SN=1.6>1$.`, why: `The structure alone would outweigh the allowed burnt-out mass: a single stage cannot reach this speed at all.` },
            { do: `Two stages: $N=2^{3/2}\\approx2.828$, factor $\\frac{0.8\\cdot2.828}{1-0.566}\\approx5.21$, so $M/P\\approx27.1$.`, why: `Formula from the previous example with $n=2$.` },
            { do: `Three stages: $N=2$, factor $\\frac{0.8\\cdot2}{0.6}=\\frac83$, so $M/P=\\left(\\frac83\\right)^3=\\frac{512}{27}\\approx18.96$.`, why: `With $n=3$, $e^{v/(3c)}=e^{\\ln2}=2$.` },
          ],
          answer: `Staging is essential: one stage is impossible, two stages need about $27$ kg per kg of payload, three need about $19$.`,
          takeaway: `Dropping dead structure is what makes high speeds reachable; the optimal stages share the speed increment equally.`,
        },
      ],
    },

    // ------------------------------------------------------------------ investigation: turbines
    {
      id: 'inv-turbines',
      title: 'Investigation 5: Sharing water between turbines',
      blocks: [
        {
          kind: 'p',
          text: `**Goal.** A power station receives a fixed total water flow $Q_T$ and must split it among turbines with different efficiencies. Model the power of turbine $i$ as a concave function of its flow, $P_i(Q_i)=a_iQ_i-b_iQ_i^2$ (efficiency falls off at high flow). Maximize $P_1+\\dots+P_n$ subject to $Q_1+\\dots+Q_n=Q_T$.`,
        },
        {
          kind: 'why',
          title: `Why the multiplier condition says "equal marginal power"`,
          body: [{ kind: 'p', text: `With $g=\\sum Q_i$, $\\nabla g=\\langle1,\\dots,1\\rangle$, so $\\nabla P=\\lambda\\nabla g$ reads $P_i'(Q_i)=\\lambda$ for every $i$. If one turbine produced more extra power per unit of water than another, moving a little water to it would increase the total; at the optimum no such transfer helps, so all marginal powers agree. $\\lambda$ is the extra power gained from one more unit of total flow.` }],
        },
        {
          kind: 'example',
          title: `Three turbines`,
          problem: [{ kind: 'p', text: `$P_1=20Q_1-0.02Q_1^2$, $P_2=18Q_2-0.01Q_2^2$, $P_3=22Q_3-0.04Q_3^2$ (kW, flows in L/s), $Q_T=1000$. Find the optimal split.` }],
          steps: [
            { do: `$20-0.04Q_1=\\lambda$, $18-0.02Q_2=\\lambda$, $22-0.08Q_3=\\lambda$, so $Q_1=25(20-\\lambda)$, $Q_2=50(18-\\lambda)$, $Q_3=12.5(22-\\lambda)$.`, why: `Lagrange condition $P_i'(Q_i)=\\lambda$ solved for each flow.` },
            { do: `Sum: $500+900+275-87.5\\lambda=1000$, so $\\lambda=\\frac{675}{87.5}=\\frac{54}{7}\\approx7.714$.`, why: `Impose the constraint $Q_1+Q_2+Q_3=1000$.` },
            { do: `$Q_1=\\frac{2150}{7}\\approx307.1$, $Q_2=\\frac{3600}{7}\\approx514.3$, $Q_3=\\frac{1250}{7}\\approx178.6$; all positive.`, why: `Back-substitute; positivity confirms the candidate is physically admissible (no turbine is switched off).` },
            { do: `Total power $\\approx13\\,521$ kW, versus $\\approx12\\,222$ kW for an equal split of $333\\tfrac13$ each.`, why: `The objective is a sum of concave functions, so the Lagrange point on the line (plane) of the constraint is the global maximum; the comparison quantifies the gain (about $10.6\\%$).` },
          ],
          answer: `$Q\\approx(307.1,\\ 514.3,\\ 178.6)$ L/s, total power $\\approx13\\,521$ kW; the marginal power of every turbine is $54/7\\approx7.71$ kW per L/s.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'lagrange',
            caption: `A two-turbine version: maximize $f=4x-x^2+3y-\\tfrac12y^2$ subject to $x+y=3$. Drag the point along the constraint line and watch the angle between $\\nabla f$ and $\\nabla g$; they become parallel at $(4/3,5/3)$, where both marginal powers equal $4/3$.`,
            config: { f: '4x - x^2 + 3y - 0.5y^2', g: 'x + y', k: 3, a: 1, b: 2, range: 4 },
          },
        },
        {
          kind: 'note',
          title: `When a turbine should be switched off`,
          body: [{ kind: 'p', text: `If the formula gives a negative $Q_i$, the constraint $Q_i\\ge0$ is active: that turbine should get no water, and the problem is re-solved for the others. Lagrange's method with equality constraints alone cannot see inequality constraints; one must check the boundary separately, just as in the closed-bounded-set method of 14.7.` }],
        },
      ],
    },

    // ------------------------------------------------------------------ gradient viz / synthesis
    {
      id: 'synthesis',
      title: 'Synthesis: one function, every tool',
      blocks: [
        {
          kind: 'p',
          text: `Take $f(x,y)=x^2-xy+2y^2$ and run the whole chapter on it. It is a polynomial, so it is continuous (14.2), its partials $f_x=2x-y$, $f_y=-x+4y$ are continuous (14.3), so it is differentiable (14.4), and the Chain Rule and gradient formulas apply (14.5–14.6).`,
        },
        {
          kind: 'example',
          title: `All the tools at $(1,1)$`,
          problem: [{ kind: 'p', text: `For $f=x^2-xy+2y^2$, find at $(1,1)$ the tangent plane, the direction of fastest increase, the rate in the direction of $\\langle3,4\\rangle$, and then classify the critical point.` }],
          steps: [
            { do: `$f(1,1)=2$, $\\nabla f(1,1)=\\langle1,3\\rangle$; tangent plane $z=2+(x-1)+3(y-1)$.`, why: `Differentiability (continuous partials) makes the tangent plane formula valid.` },
            { do: `Fastest increase along $\\langle1,3\\rangle/\\sqrt{10}$ at rate $\\sqrt{10}$.`, why: `$D_{\\mathbf u}f=|\\nabla f|\\cos\\theta$ is maximal at $\\theta=0$.` },
            { do: `$\\mathbf u=\\langle3,4\\rangle/5$: $D_{\\mathbf u}f=(3+12)/5=3$.`, why: `$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ with a unit vector.` },
            { do: `$\\nabla f=\\mathbf 0$ only at $(0,0)$; $D=2\\cdot4-1=7>0$, $f_{xx}=2>0$: local (indeed global) minimum.`, why: `Second Derivatives Test; for a quadratic, $Q=f$ exactly, so the local answer is global.` },
          ],
          answer: `Tangent plane $z=x+3y-2$; max rate $\\sqrt{10}$ along $\\langle1,3\\rangle$; $D_{\\mathbf u}f=3$; minimum $0$ at the origin.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'gradient-explorer',
            caption: `Contours of $x^2-xy+2y^2$ with the gradient at a draggable point. Put the point at $(1,1)$ and rotate the direction slider: the readout $D_{\\mathbf u}f$ peaks at $\\sqrt{10}\\approx3.16$ when $\\mathbf u$ aligns with $\\nabla f$, and is $0$ when $\\mathbf u$ is tangent to the contour.`,
            config: { f: 'x^2 - x y + 2y^2', a: 1, b: 1, range: 3 },
          },
        },
      ],
    },
  ],

  // ==================================================================== exercises
  exercises: [
    {
      id: '14.R-E1',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: `Which chain of implications is correct for a function $f(x,y)$ at a point $(a,b)$?`,
      hints: [`Recall which of these was a *sufficient* condition proved in 14.4.`, `Test each converse against $\\frac{xy}{x^2+y^2}$ and $\\sqrt{x^2+y^2}$.`],
      solutionSteps: [
        { do: `Continuous partials near $(a,b)$ ⇒ differentiable at $(a,b)$.`, why: `The sufficient condition for differentiability (proved with the Mean Value Theorem).` },
        { do: `Differentiable ⇒ continuous.`, why: `$\\Delta z\\to0$ from the definition of differentiability.` },
        { do: `The reverse implications fail: $\\sqrt{x^2+y^2}$ is continuous but not differentiable at the origin; $\\frac{xy}{x^2+y^2}$ has partials but is not continuous.`, why: `Counterexamples rule out the other options.` },
      ],
      commonMistakes: [`Believing "partials exist ⇒ differentiable", carried over from one variable.`, `Thinking "continuous ⇒ differentiable".`],
      finalAnswer: `Continuous partials ⇒ differentiable ⇒ continuous.`,
      check: {
        kind: 'choice',
        options: [
          `Partials exist ⇒ differentiable ⇒ continuous`,
          `Continuous partials ⇒ differentiable ⇒ continuous`,
          `Continuous ⇒ differentiable ⇒ partials continuous`,
          `Differentiable ⇒ continuous partials ⇒ continuous`,
        ],
        correctIndex: 1,
      },
      references: ['14.R/concept-map', '14.R/true-false', '14.4/linear-approximation'],
    },
    {
      id: '14.R-E2',
      difficulty: 'introductory',
      type: 'computational',
      statement: `Let $f(x,y)=x^2y^3+e^{xy}$. Compute $f_{xy}$ and confirm that $f_{yx}$ gives the same result.`,
      hints: [`$\\frac{\\partial}{\\partial x}e^{xy}=ye^{xy}$.`, `Use the Product Rule on $ye^{xy}$ when differentiating with respect to $y$.`],
      solutionSteps: [
        { do: `$f_x=2xy^3+ye^{xy}$.`, why: `Treat $y$ as a constant; Chain Rule for $e^{xy}$.` },
        { do: `$f_{xy}=6xy^2+e^{xy}+xye^{xy}$.`, why: `Differentiate $f_x$ in $y$; Product Rule on $ye^{xy}$.` },
        { do: `$f_y=3x^2y^2+xe^{xy}$, $f_{yx}=6xy^2+e^{xy}+xye^{xy}$.`, why: `Same result, as Clairaut's Theorem predicts since all second partials are continuous.` },
      ],
      commonMistakes: [`Forgetting the Product Rule and writing $f_{xy}=6xy^2+xye^{xy}$.`, `Differentiating $e^{xy}$ as $e^{xy}$ without the inner factor.`],
      finalAnswer: `$f_{xy}=f_{yx}=6xy^2+(1+xy)e^{xy}$.`,
      check: { kind: 'expression', expected: '6x y^2 + (1 + x y) e^(x y)', variables: ['x', 'y'], domainHint: { min: -2, max: 2 } },
      references: ['14.3/clairaut', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E3',
      difficulty: 'introductory',
      type: 'application',
      statement: `A cylindrical tank has radius $r=5$ m and height $h=10$ m, each measured with possible errors $|dr|\\le0.1$ m and $|dh|\\le0.2$ m. Use differentials to estimate the maximum error in the computed volume $V=\\pi r^2h$ (in m³).`,
      hints: [`$dV=V_r\\,dr+V_h\\,dh$.`, `The worst case takes both errors with the same sign.`],
      solutionSteps: [
        { do: `$V_r=2\\pi rh=100\\pi$, $V_h=\\pi r^2=25\\pi$.`, why: `Partial derivatives at $(5,10)$.` },
        { do: `$|dV|\\le100\\pi(0.1)+25\\pi(0.2)=15\\pi\\approx47.1$.`, why: `Triangle inequality on $dV$; $V$ is differentiable so $dV\\approx\\Delta V$.` },
      ],
      commonMistakes: [`Letting errors cancel by choosing opposite signs.`, `Using $\\pi r^2$ for both partials.`],
      finalAnswer: `$15\\pi\\approx47.1$ m³ (about $1.9\\%$ of $V=250\\pi$).`,
      check: { kind: 'number', expected: 47.124, tolerance: 0.05 },
      references: ['14.4/differentials', '14.R/inv-drag'],
    },
    {
      id: '14.R-E4',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: `Let $f(x,y)=\\ln(9-x^2-y^2)$. Describe the domain and the level curves, and find the largest value of $f$.`,
      hints: [`$\\ln u$ requires $u>0$.`, `$\\ln$ is increasing, so $f$ is largest where $9-x^2-y^2$ is largest.`],
      solutionSteps: [
        { do: `Domain: $x^2+y^2<9$, the open disk of radius 3.`, why: `Argument of $\\ln$ must be positive.` },
        { do: `Level curve $f=k$: $x^2+y^2=9-e^k$, circles centred at the origin (radius $\\sqrt{9-e^k}$, needs $k<\\ln9$; $k=\\ln 9$ is the single point $(0,0)$).`, why: `Solve $\\ln(9-r^2)=k$ for $r^2$.` },
        { do: `Maximum $\\ln9\\approx2.197$ at the origin; no minimum ($f\\to-\\infty$ at the edge).`, why: `$9-x^2-y^2\\le9$ with equality only at $(0,0)$, and $\\ln$ is increasing. The domain is not closed, so the Extreme Value Theorem does not promise a minimum.` },
      ],
      commonMistakes: [`Including the boundary circle in the domain.`, `Claiming a minimum value of $0$.`],
      finalAnswer: `Domain $x^2+y^2<9$; level curves are concentric circles; maximum $\\ln9\\approx2.197$.`,
      check: { kind: 'number', expected: 2.1972, tolerance: 0.001 },
      references: ['14.1/level-curves', '14.R/concept-check'],
    },
    {
      id: '14.R-E5',
      difficulty: 'intermediate',
      type: 'multi-concept',
      statement: `Let $f(x,y)=xe^{x-y}$. (a) Explain why $f$ is differentiable everywhere. (b) Find the tangent plane at $(1,1)$, written as $z=\\dots$. (c) Use it to estimate $f(1.1,1.05)$ and compare with the true value.`,
      hints: [`Use the continuous-partials test.`, `$f_x$ needs the Product Rule; $f_y=-xe^{x-y}$.`],
      solutionSteps: [
        { do: `$f_x=(1+x)e^{x-y}$ and $f_y=-xe^{x-y}$ are continuous everywhere, so $f$ is differentiable everywhere.`, why: `Both partials are products of polynomials and exponentials, hence continuous on all of $\\mathbb R^2$; continuous partials are a sufficient condition for differentiability.` },
        { do: `At $(1,1)$: $f=1$, $f_x=2$, $f_y=-1$; plane $z=1+2(x-1)-(y-1)=2x-y$.`, why: `Tangent plane formula, valid because $f$ is differentiable at $(1,1)$ by (a).` },
        { do: `$L(1.1,1.05)=2.2-1.05=1.15$; true value $1.1e^{0.05}\\approx1.1564$.`, why: `The error $\\approx0.0064$ is small compared with the step length $\\sqrt{0.1^2+0.05^2}\\approx0.112$, as differentiability predicts (the error shrinks faster than the step).` },
      ],
      commonMistakes: [`Writing $f_x=e^{x-y}$ (missing the Product Rule term $xe^{x-y}$).`, `Forgetting the minus sign in $f_y$ that comes from the inner derivative of $x-y$ with respect to $y$.`, `Using $z=1+2x-y$, forgetting to shift by $(x-1)$ and $(y-1)$.`],
      finalAnswer: `$z=2x-y$; estimate $1.15$ versus true $\\approx1.156$.`,
      check: { kind: 'expression', expected: '2x - y', variables: ['x', 'y'] },
      references: ['14.4/tangent-planes', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E6',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Let $z=x^2y$ with $x=s\\cos t$, $y=s\\sin t$. Use the Chain Rule to compute $\\partial z/\\partial t$ at $s=2$, $t=\\pi/4$.`,
      hints: [`$\\frac{\\partial z}{\\partial t}=2xy\\frac{\\partial x}{\\partial t}+x^2\\frac{\\partial y}{\\partial t}$.`, `At this point $x=y=\\sqrt2$.`],
      solutionSteps: [
        { do: `$x=y=\\sqrt2$, $x_t=-s\\sin t=-\\sqrt2$, $y_t=s\\cos t=\\sqrt2$.`, why: `Evaluate the inner functions and their $t$-partials.` },
        { do: `$z_t=2(\\sqrt2)(\\sqrt2)(-\\sqrt2)+(\\sqrt2)^2(\\sqrt2)=-4\\sqrt2+2\\sqrt2=-2\\sqrt2$.`, why: `Chain Rule, Case 2; $z=x^2y$ is a polynomial, hence differentiable.` },
      ],
      commonMistakes: [`Forgetting one of the two paths in the tree diagram.`, `Evaluating partials at $(s,t)$ instead of the corresponding $(x,y)$.`],
      finalAnswer: `$-2\\sqrt2\\approx-2.828$.`,
      check: { kind: 'number', expected: -2.8284, tolerance: 0.001 },
      references: ['14.5/case-2', '14.R/concept-map'],
    },
    {
      id: '14.R-E7',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Let $f(x,y,z)=xy^2z$. At $P(1,2,-1)$ find the directional derivative in the direction of $\\mathbf v=\\langle2,-1,2\\rangle$, and the maximum rate of change of $f$ at $P$.`,
      hints: [`Normalize $\\mathbf v$ first.`, `$\\nabla f=\\langle y^2z,2xyz,xy^2\\rangle$.`],
      solutionSteps: [
        { do: `$\\nabla f(1,2,-1)=\\langle-4,-4,4\\rangle$.`, why: `Partial derivatives evaluated at $P$.` },
        { do: `$\\mathbf u=\\langle2,-1,2\\rangle/3$; $D_{\\mathbf u}f=(-8+4+8)/3=4/3$.`, why: `$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ requires a unit vector.` },
        { do: `Max rate $=|\\nabla f|=\\sqrt{48}=4\\sqrt3$.`, why: `Steepest ascent along $\\nabla f$.` },
      ],
      commonMistakes: [`Dotting with $\\mathbf v$ instead of the unit vector, getting $4$.`, `Giving the maximum rate as a vector.`],
      finalAnswer: `$D_{\\mathbf u}f=4/3$; maximum rate $4\\sqrt3\\approx6.93$. (Enter $D_{\\mathbf u}f$.)`,
      check: { kind: 'number', expected: 1.3333, tolerance: 0.001 },
      references: ['14.6/directional-derivative', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E8',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `The equation $x^2+yz+z^3=11$ defines $z$ implicitly as a function of $x$ and $y$ near $(1,1,2)$. Find $\\partial z/\\partial x$ as an expression in $x,y,z$, and justify that it is valid at that point.`,
      hints: [`$z_x=-F_x/F_z$ with $F=x^2+yz+z^3-11$.`],
      solutionSteps: [
        { do: `$F_x=2x$, $F_z=y+3z^2$.`, why: `Partials of $F$.` },
        { do: `$z_x=-\\dfrac{2x}{y+3z^2}$.`, why: `Differentiate $F(x,y,z(x,y))=0$ in $x$ by the Chain Rule: $F_x+F_zz_x=0$.` },
        { do: `Check the point: $1^2+1\\cdot2+2^3=11$, so $(1,1,2)$ lies on the surface, and there $F_z=1+3\\cdot4=13\\neq0$. Hence $z_x(1,1)=-\\tfrac{2}{13}$.`, why: `The Implicit Function Theorem needs a point on the surface with $F_z\\neq0$; both hold, so near $(1,1)$ a differentiable $z(x,y)$ exists and the division by $F_z$ is legitimate.` },
      ],
      commonMistakes: [`Forgetting the minus sign.`, `Writing $-F_z/F_x$.`, `Not checking that $F_z\\neq0$ (and that the point lies on the surface).`],
      finalAnswer: `$\\dfrac{\\partial z}{\\partial x}=-\\dfrac{2x}{y+3z^2}$, valid wherever $y+3z^2\\neq0$.`,
      check: { kind: 'expression', expected: '-2x/(y + 3z^2)', variables: ['x', 'y', 'z'], domainHint: { min: 0.5, max: 2 } },
      references: ['14.5/implicit-differentiation', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E9',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Find and classify all critical points of $f(x,y)=x^3+y^2-6xy$. Enter the local minimum value.`,
      hints: [`$f_y=0$ gives $y=3x$.`, `Hessian entries: $f_{xx}=6x$, $f_{xy}=-6$, $f_{yy}=2$.`],
      solutionSteps: [
        { do: `$f_x=3x^2-6y=0$, $f_y=2y-6x=0$ ⇒ $y=3x$, $3x^2-18x=0$ ⇒ $(0,0)$, $(6,18)$.`, why: `Critical points of a differentiable function.` },
        { do: `$(0,0)$: $D=0\\cdot2-36<0$, saddle.`, why: `Second Derivatives Test (second partials are continuous).` },
        { do: `$(6,18)$: $D=36\\cdot2-36=36>0$, $f_{xx}=36>0$: local min, $f=216+324-648=-108$.`, why: `Second Derivatives Test.` },
      ],
      commonMistakes: [`Dividing $3x^2=18x$ by $x$ and losing $x=0$.`, `Using $D=f_{xx}f_{yy}+f_{xy}^2$.`],
      finalAnswer: `Saddle at $(0,0)$; local minimum $-108$ at $(6,18)$.`,
      check: { kind: 'number', expected: -108, tolerance: 0.01 },
      references: ['14.7/second-derivatives-test', '14.R/inv-quadratic'],
    },
    {
      id: '14.R-E10',
      difficulty: 'advanced',
      type: 'multi-concept',
      statement: `Find the absolute maximum and minimum of $f(x,y)=x^2+2y^2-2x$ on the closed disk $x^2+y^2\\le4$. Enter the absolute maximum.`,
      hints: [`Interior critical points first.`, `On the boundary substitute $y^2=4-x^2$ and keep $-2\\le x\\le2$.`],
      solutionSteps: [
        { do: `Interior: $f_x=2x-2=0$, $f_y=4y=0$ ⇒ $(1,0)$, $f=-1$.`, why: `Extrema inside occur at critical points.` },
        { do: `Boundary: $f=x^2+2(4-x^2)-2x=8-x^2-2x$ for $x\\in[-2,2]$. Derivative $-2x-2=0$ at $x=-1$: $f=9$ at $(-1,\\pm\\sqrt3)$. Endpoints: $x=2$: $0$; $x=-2$: $8$.`, why: `A one-variable closed-interval problem; endpoints must be included.` },
        { do: `Compare $\\{-1,9,0,8\\}$: max $9$, min $-1$.`, why: `Extreme Value Theorem: continuous $f$ on a closed bounded set; the extremes are among the candidates.` },
      ],
      commonMistakes: [`Forgetting the endpoints $x=\\pm2$ of the boundary parametrization.`, `Stopping after the interior critical point.`],
      finalAnswer: `Absolute max $9$ at $(-1,\\pm\\sqrt3)$; absolute min $-1$ at $(1,0)$.`,
      check: { kind: 'number', expected: 9, tolerance: 0.001 },
      references: ['14.7/absolute-extrema', '14.R/concept-check'],
    },
    {
      id: '14.R-E11',
      difficulty: 'advanced',
      type: 'application',
      statement: `Maximize $V=xyz$ subject to $x+2y+3z=6$ with $x,y,z>0$ (e.g. the volume of a box with a cost constraint). Enter the maximum value.`,
      hints: [`$\\nabla V=\\lambda\\nabla g$ gives $yz=\\lambda$, $xz=2\\lambda$, $xy=3\\lambda$.`, `Multiply the equations by $x,y,z$ respectively.`],
      solutionSteps: [
        { do: `$xyz=\\lambda x=2\\lambda y=3\\lambda z$; since $V>0$ at the max, $\\lambda\\neq0$, so $x=2y=3z$.`, why: `Multiplying each Lagrange equation by the missing variable makes the left sides equal.` },
        { do: `Constraint: $x+x+x=6$ ⇒ $x=2$, $y=1$, $z=2/3$; $V=4/3$.`, why: `Substitute $2y=x$, $3z=x$.` },
        { do: `It is a maximum: $V\\to0$ on the edges of the feasible triangle and $V>0$ inside, so a max exists and must be this unique candidate.`, why: `Extreme Value Theorem on the closed triangle $x,y,z\\ge0$; $\\nabla g=\\langle1,2,3\\rangle\\neq\\mathbf 0$.` },
      ],
      commonMistakes: [`Dividing by a variable that might be zero without comment.`, `Concluding a maximum without arguing that one exists.`],
      finalAnswer: `$V_{max}=4/3$ at $(2,1,2/3)$.`,
      check: { kind: 'number', expected: 1.33333, tolerance: 0.001 },
      references: ['14.8/intro', '14.R/inv-turbines'],
    },
    {
      id: '14.R-E12',
      difficulty: 'advanced',
      type: 'geometric',
      statement: `Find the point on the line of intersection of the planes $x+y+z=3$ and $x-y=1$ that is closest to the origin, using Lagrange multipliers with two constraints. Enter the minimum squared distance.`,
      hints: [`Minimize $f=x^2+y^2+z^2$.`, `$\\langle2x,2y,2z\\rangle=\\lambda\\langle1,1,1\\rangle+\\mu\\langle1,-1,0\\rangle$.`],
      solutionSteps: [
        { do: `$2x=\\lambda+\\mu$, $2y=\\lambda-\\mu$, $2z=\\lambda$.`, why: `Two-constraint Lagrange condition; the normals $\\langle1,1,1\\rangle$ and $\\langle1,-1,0\\rangle$ are not parallel, so the method applies.` },
        { do: `Then $x+y=\\lambda=2z$. With $x+y+z=3$: $3z=3$, $z=1$, $x+y=2$, $x-y=1$ ⇒ $x=3/2$, $y=1/2$.`, why: `Eliminate the multipliers using the constraints.` },
        { do: `$f=9/4+1/4+1=7/2$. It is a minimum because $f\\to\\infty$ along the line in both directions.`, why: `A continuous function growing without bound has a minimum on the line, and there is only one candidate.` },
      ],
      commonMistakes: [`Using a single multiplier for two constraints.`, `Reporting the distance $\\sqrt{7/2}$ when asked for its square (or vice versa).`],
      finalAnswer: `Closest point $(3/2,1/2,1)$; squared distance $7/2$ (distance $\\sqrt{14}/2$).`,
      check: { kind: 'number', expected: 3.5, tolerance: 0.001 },
      references: ['14.8/intro', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E13',
      difficulty: 'advanced',
      type: 'proof',
      statement: `Let $f(x,y)=\\sqrt{|xy|}$. Show that $f_x(0,0)$ and $f_y(0,0)$ exist, but $f$ is not differentiable at $(0,0)$.`,
      hints: [`$f$ vanishes on both axes.`, `If $f$ were differentiable, its linearization at the origin would be $L=0$.`],
      solutionSteps: [
        { do: `$f(h,0)=0$ for all $h$, so $f_x(0,0)=\\lim\\frac{0-0}{h}=0$; likewise $f_y(0,0)=0$.`, why: `Definition of partial derivatives as limits along the axes.` },
        { do: `If $f$ were differentiable, then $\\frac{f(h,k)-0}{\\sqrt{h^2+k^2}}\\to0$.`, why: `Differentiability with $L=f(0,0)+0\\cdot h+0\\cdot k=0$ means the error divided by the distance tends to $0$.` },
        { do: `Along $h=k=t>0$: $\\frac{|t|}{\\sqrt2|t|}=\\frac1{\\sqrt2}\\not\\to0$. Contradiction.`, why: `A limit must hold along every path; one path suffices to refute it.` },
      ],
      commonMistakes: [`Concluding differentiability from the existence of the partials.`, `Arguing from discontinuity: $f$ *is* continuous here, so a different argument is needed.`],
      finalAnswer: `Partials are both $0$, but the linearization error is $\\frac1{\\sqrt2}$ times the distance along $y=x$, so $f$ is not differentiable at the origin.`,
      check: { kind: 'self' },
      references: ['14.4/differentiability', '14.R/true-false'],
    },
    {
      id: '14.R-E14',
      difficulty: 'challenging',
      type: 'proof',
      statement: `(Euler's identity for homogeneous functions.) Suppose $f$ is differentiable and $f(tx,ty)=t^nf(x,y)$ for all $t>0$. (a) Prove $xf_x+yf_y=nf$. (b) If $f$ has continuous second partials, prove $x^2f_{xx}+2xyf_{xy}+y^2f_{yy}=n(n-1)f$.`,
      hints: [`Fix $(x,y)$ and differentiate both sides with respect to $t$.`, `Set $t=1$ at the end.`, `For (b), differentiate twice; Clairaut merges the mixed terms.`],
      solutionSteps: [
        { do: `Let $u=tx$, $v=ty$. By the Chain Rule, $\\frac{d}{dt}f(u,v)=f_u(u,v)x+f_v(u,v)y$, while $\\frac{d}{dt}t^nf(x,y)=nt^{n-1}f(x,y)$.`, why: `Chain Rule Case 1 applies because $f$ is differentiable and $u,v$ are differentiable in $t$.` },
        { do: `Set $t=1$: $xf_x(x,y)+yf_y(x,y)=nf(x,y)$.`, why: `Both sides are equal for all $t>0$, so their derivatives are equal; at $t=1$, $(u,v)=(x,y)$.` },
        { do: `Differentiate $xf_u(tx,ty)+yf_v(tx,ty)=nt^{n-1}f(x,y)$ again in $t$: $x^2f_{uu}+xyf_{uv}+yxf_{vu}+y^2f_{vv}=n(n-1)t^{n-2}f$.`, why: `Chain Rule applied to $f_u$ and $f_v$, which are differentiable because the second partials are continuous.` },
        { do: `Use $f_{uv}=f_{vu}$ and set $t=1$: $x^2f_{xx}+2xyf_{xy}+y^2f_{yy}=n(n-1)f$.`, why: `Clairaut's Theorem (continuous second partials).` },
        { do: `Check with $f=bL^{\\alpha}K^{\\beta}$ (degree $n=\\alpha+\\beta$): $LP_L+KP_K=(\\alpha+\\beta)P$.`, why: `Consistency with Investigation 1.` },
      ],
      commonMistakes: [`Differentiating with respect to $x$ instead of $t$.`, `Writing $\\frac{d}{dt}f(tx,ty)=f_x(x,y)$, forgetting the inner derivatives $x$ and $y$.`, `Evaluating partials at $(x,y)$ before setting $t=1$.`],
      finalAnswer: `(a) $xf_x+yf_y=nf$; (b) $x^2f_{xx}+2xyf_{xy}+y^2f_{yy}=n(n-1)f$.`,
      check: { kind: 'self' },
      references: ['14.5/case-1', '14.3/clairaut', '14.R/inv-cobb-douglas'],
    },
    {
      id: '14.R-E15',
      difficulty: 'challenging',
      type: 'geometric',
      statement: `Let $c>0$. Show that every tangent plane to the surface $xyz=c$ at a point in the first octant cuts off, together with the coordinate planes, a tetrahedron whose volume does not depend on the point. Find that volume when $c=2$.`,
      hints: [`Treat the surface as the level surface $F=xyz=c$.`, `Divide the plane equation by $3c$ to read off intercepts.`, `Volume of the tetrahedron with intercepts $p,q,r$ is $pqr/6$.`],
      solutionSteps: [
        { do: `At $(a,b,d)$ with $abd=c$: $\\nabla F=\\langle bd,ad,ab\\rangle\\neq\\mathbf 0$.`, why: `Gradient of $F=xyz$; nonzero since $a,b,d>0$, so the tangent-plane formula for level surfaces applies.` },
        { do: `Plane: $bd(x-a)+ad(y-b)+ab(z-d)=0$, i.e. $bdx+ady+abz=3abd=3c$.`, why: `$\\nabla F$ is normal to the level surface.` },
        { do: `Divide by $c=abd$: $\\frac xa+\\frac yb+\\frac zd=3$, so the intercepts are $3a,3b,3d$.`, why: `Intercept form of a plane.` },
        { do: `$V=\\frac16(3a)(3b)(3d)=\\frac{27}{6}abd=\\frac92c$.`, why: `The tetrahedron is a right corner with these legs; volume $=\\tfrac13\\cdot$base$\\cdot$height$=\\frac16pqr$.` },
        { do: `For $c=2$: $V=9$.`, why: `Substitute.` },
      ],
      commonMistakes: [`Solving for $z=c/(xy)$ and making algebra errors in the partials; the level-surface form is cleaner.`, `Using $pqr/2$ or $pqr/3$ for the volume.`],
      finalAnswer: `$V=\\tfrac92c$ for every point; $V=9$ when $c=2$.`,
      check: { kind: 'number', expected: 9, tolerance: 0.001 },
      references: ['14.6/level-surfaces', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E16',
      difficulty: 'challenging',
      type: 'multi-concept',
      statement: `Let $f(x,y)=\\dfrac{x^3y}{x^2+y^2}$ for $(x,y)\\neq(0,0)$ and $f(0,0)=0$. Compute $f_{xy}(0,0)=(f_x)_y(0,0)$ and $f_{yx}(0,0)=(f_y)_x(0,0)$ from the definitions. Enter $f_{yx}(0,0)$. Explain why Clairaut's Theorem is not contradicted.`,
      hints: [`First find $f_x(0,y)$ for all $y$, then differentiate in $y$ at $0$.`, `Then find $f_y(x,0)$ for all $x$.`],
      solutionSteps: [
        { do: `For $y\\neq0$: $f_x(0,y)=\\lim_{h\\to0}\\frac{f(h,y)-0}{h}=\\lim\\frac{h^2y}{h^2+y^2}=0$; also $f_x(0,0)=0$.`, why: `Definition of $f_x$; $f(0,y)=0$.` },
        { do: `So $f_x(0,y)\\equiv0$ and $f_{xy}(0,0)=0$.`, why: `Derivative of the zero function.` },
        { do: `For $x\\neq0$: $f_y(x,0)=\\lim_{k\\to0}\\frac{f(x,k)-0}{k}=\\lim\\frac{x^3}{x^2+k^2}=x$; also $f_y(0,0)=0$. So $f_y(x,0)=x$ for all $x$.`, why: `Definition of $f_y$; $f(x,0)=0$.` },
        { do: `$f_{yx}(0,0)=\\frac{d}{dx}x\\big|_0=1\\neq0=f_{xy}(0,0)$.`, why: `Derivative of $x$.` },
        { do: `No contradiction: the mixed partials are not continuous at the origin (e.g. away from it $f_{xy}$ takes values near both $0$ and $1$ arbitrarily close to the origin).`, why: `Clairaut requires continuity of $f_{xy}$ and $f_{yx}$ near the point.` },
      ],
      commonMistakes: [`Differentiating the formula and substituting $(0,0)$, which is undefined there.`, `Mixing up the order: $f_{yx}$ means differentiate in $y$ first, then $x$.`],
      finalAnswer: `$f_{xy}(0,0)=0$, $f_{yx}(0,0)=1$; Clairaut's continuity hypothesis fails.`,
      check: { kind: 'number', expected: 1, tolerance: 0.001 },
      references: ['14.3/clairaut', '14.R/concept-check'],
    },
    {
      id: '14.R-E17',
      difficulty: 'challenging',
      type: 'application',
      statement: `Among all triangles with perimeter $6$, find the one of largest area, using Heron's formula $A=\\sqrt{s(s-a)(s-b)(s-c)}$ with $s=3$ and Lagrange multipliers. Enter the maximum area.`,
      hints: [`Maximize $G=(s-a)(s-b)(s-c)$ subject to $a+b+c=6$; this has the same maximizer as $A$.`, `Let $p=s-a$, etc.; then $p+q+r=3$.`],
      solutionSteps: [
        { do: `Maximize $G=pqr$ with $p=3-a$, $q=3-b$, $r=3-c$, constraint $p+q+r=9-6=3$, $p,q,r>0$.`, why: `$\\sqrt{s\\,\\cdot}$ is increasing, so maximizing $A$ is maximizing $G$; positivity is the triangle inequality.` },
        { do: `$\\nabla G=\\lambda\\nabla(p+q+r)$: $qr=pr=pq=\\lambda$ ⇒ $p=q=r=1$.`, why: `All variables positive, so we may divide; Lagrange condition.` },
        { do: `$a=b=c=2$ (equilateral); $A=\\sqrt{3\\cdot1\\cdot1\\cdot1}=\\sqrt3$.`, why: `$G\\to0$ on the boundary of the feasible region and is positive inside, so the unique interior candidate is the maximum.` },
      ],
      commonMistakes: [`Maximizing $A$ directly and getting lost in the square root.`, `Forgetting that degenerate triangles ($p=0$) form the boundary of the feasible set.`],
      finalAnswer: `Equilateral, side $2$; area $\\sqrt3\\approx1.732$.`,
      check: { kind: 'number', expected: 1.73205, tolerance: 0.001 },
      references: ['14.8/intro', '14.R/inv-rocket'],
    },
    {
      id: '14.R-E18',
      difficulty: 'intermediate',
      type: 'geometric',
      statement: `Find the tangent plane to the ellipsoid $x^2+2y^2+3z^2=6$ at $(1,1,1)$ and write it as $z=\\dots$.`,
      hints: [`$\\nabla F=\\langle2x,4y,6z\\rangle$ is a normal.`],
      solutionSteps: [
        { do: `$\\nabla F(1,1,1)=\\langle2,4,6\\rangle$.`, why: `Gradient of $F=x^2+2y^2+3z^2$; nonzero.` },
        { do: `$2(x-1)+4(y-1)+6(z-1)=0$ ⇒ $x+2y+3z=6$ ⇒ $z=(6-x-2y)/3$.`, why: `The gradient is normal to the level surface (Chain Rule argument).` },
      ],
      commonMistakes: [`Writing the plane through the origin $2x+4y+6z=0$.`],
      finalAnswer: `$x+2y+3z=6$, i.e. $z=\\dfrac{6-x-2y}{3}$.`,
      check: { kind: 'expression', expected: '(6 - x - 2y)/3', variables: ['x', 'y'] },
      references: ['14.6/level-surfaces', '14.R/formula-sheet'],
    },
    {
      id: '14.R-E19',
      difficulty: 'advanced',
      type: 'application',
      statement: `Two turbines share a total flow of $3$ units. Their powers are $P_1=4x-x^2$ and $P_2=3y-\\tfrac12y^2$. Find the optimal flow $x$ to turbine 1.`,
      hints: [`Set the marginal powers equal: $4-2x=3-y$.`],
      solutionSteps: [
        { do: `$4-2x=\\lambda$, $3-y=\\lambda$, $x+y=3$.`, why: `Lagrange condition with $g=x+y$.` },
        { do: `$y=3-x$ ⇒ $4-2x=x$ ⇒ $x=4/3$, $y=5/3$, $\\lambda=4/3$.`, why: `Solve the linear system.` },
        { do: `Maximum because $P_1+P_2$ is concave (each part has negative second derivative).`, why: `A concave function restricted to a line has at most one critical point, which is its maximum.` },
      ],
      commonMistakes: [`Setting the powers equal instead of the marginal powers.`, `Maximizing each turbine separately ($x=2$, $y=3$), which violates the constraint.`],
      finalAnswer: `$x=4/3$, $y=5/3$; total power $P_1+P_2=\\tfrac{32}{9}+\\tfrac{65}{18}=\\tfrac{43}{6}\\approx 7.17$.`,
      check: { kind: 'number', expected: 1.33333, tolerance: 0.001 },
      references: ['14.R/inv-turbines', '14.8/intro'],
    },
  ],
};
