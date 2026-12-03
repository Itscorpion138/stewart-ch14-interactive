import type { Section } from '../../../types/content';

/**
 * Section 14.8 — Lagrange Multipliers.
 * Every Lagrange system, candidate list, multiplier value and numerical answer below was verified with sympy.
 */
export const section: Section = {
  id: '14.8',
  title: 'Lagrange Multipliers',
  summary: 'How do we find the largest or smallest value of $f$ when the inputs are not free but must satisfy a constraint $g = k$? At a constrained extremum the level curve (or level surface) of $f$ cannot cross the constraint; it must touch it tangentially, which forces $\\nabla f = \\lambda \\nabla g$. We prove this with the Chain Rule and single-variable Fermat, see exactly why the regularity condition $\\nabla g \\neq \\mathbf{0}$ is needed (a cusp where the method fails), learn why the method only produces candidates, interpret the multiplier $\\lambda$ as the rate at which the optimal value changes with the constraint level, and extend to two constraints, $\\nabla f = \\lambda \\nabla g + \\mu \\nabla h$.',
  prerequisites: [
    'The gradient, level curves and level surfaces, and $\\nabla f$ perpendicular to level sets (14.6)',
    'The Chain Rule $\\frac{d}{dt} f(\\mathbf{r}(t)) = \\nabla f(\\mathbf{r}(t)) \\cdot \\mathbf{r}\'(t)$ (14.5) and the statement of the Implicit Function Theorem',
    'Local and absolute extrema, critical points, the Extreme Value Theorem, and the closed-set method (14.7)',
    'Vector functions and tangent vectors (Chapter 13); dot and cross products (Chapter 12)',
    'Single-variable Fermat\'s Theorem',
  ],
  objectives: [
    'Explain geometrically why a constrained extremum occurs where a level curve of $f$ is tangent to the constraint curve.',
    'Prove the Lagrange condition $\\nabla f = \\lambda \\nabla g$ in two and three variables, naming each theorem used.',
    'Set up and solve Lagrange systems carefully, without dividing by quantities that may vanish.',
    'Recognize when the method can fail (points with $\\nabla g = \\mathbf{0}$) and when a candidate list is guaranteed to contain the answer (closed bounded constraint set).',
    'Interpret $\\lambda$ as $dM/dk$, the sensitivity of the optimal value to the constraint level, including the economic meaning (marginal utility of money).',
    'Use two multipliers for two constraints and explain why $\\nabla f$ must lie in the plane spanned by $\\nabla g$ and $\\nabla h$.',
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: 'intro',
      title: 'Optimizing when the inputs are tied together',
      blocks: [
        {
          kind: 'p',
          text: 'In 14.7 the inputs $(x,y)$ could roam over an open region, and an interior extremum forced $\\nabla f = \\mathbf{0}$. Real problems rarely look like that. A designer wants the largest box that a fixed budget of material can buy; a consumer wants the most satisfaction that a fixed income can buy; an engineer wants the point of a surface closest to a sensor. In each case the inputs are tied together by an equation, a **constraint** $g(x,y) = k$ or $g(x,y,z) = k$, and we optimize $f$ only over the points that satisfy it.',
        },
        {
          kind: 'p',
          text: 'You have already met this problem: the boundary step of the closed-set method in 14.7 asked for the extreme values of $f$ on a curve such as the circle $x^2 + y^2 = 4$. There we parametrized the boundary, or solved the constraint for one variable and substituted. That works when the constraint is friendly. It becomes painful or impossible when the constraint cannot be solved for any variable in closed form (try $x^5 + xy + y^5 = 3$), when solving introduces $\\pm$ square roots that split the problem into branches, or when substitution destroys a symmetry that made the problem easy.',
        },
        {
          kind: 'why',
          title: 'Why look for a new method instead of always substituting?',
          body: [
            {
              kind: 'p',
              text: 'Substitution treats one variable as special and the others as dependent, which is an arbitrary choice. Lagrange\'s idea treats every variable on an equal footing: it compares the **directions** in which $f$ and $g$ change, using gradients. The resulting equations are often symmetric, so a single algebraic trick (divide one equation by another, or subtract them) finds every candidate at once.',
            },
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'level-curves',
            caption: 'Contours of $f(x,y) = xy$. Imagine the circle $x^2 + y^2 = 2$ drawn on top. Drag the point around that circle and watch the readout of $f$: it rises and falls, and it is largest (value $1$) at $(1,1)$ and $(-1,-1)$. Notice that at those points the circle does not cross the contour $xy = 1$; it just touches it.',
            config: { f: 'x y', range: 2.5, a: 1, b: 1, presets: ['x y', 'x + 2y', 'x^2 + y^2'] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'geometric-idea',
      title: 'The geometric idea: tangency of level curves',
      blocks: [
        {
          kind: 'p',
          text: 'Draw the constraint curve $C: g(x,y) = k$ on top of the contour map of $f$. Walking along $C$, you cross contours of $f$, and the value of $f$ changes. Suppose at a point $P$ of $C$ the curve **crosses** the contour $f = c$ transversally. Then just before $P$ you are on one side of that contour and just after on the other, so $f$ is below $c$ on one side and above $c$ on the other: $f(P)$ is neither a maximum nor a minimum along $C$.',
        },
        {
          kind: 'p',
          text: 'So at a constrained extremum the constraint curve must not cross the level curve of $f$ through that point; the two curves must be **tangent**. Two curves through the same point are tangent exactly when their normal vectors are parallel, and by 14.6 the normal to a level curve is the gradient. Hence, as long as $\\nabla g(P) \\neq \\mathbf{0}$,',
        },
        { kind: 'math', tex: '\\nabla f(P) = \\lambda\\, \\nabla g(P) \\quad \\text{for some scalar } \\lambda.', label: 'Lagrange condition' },
        {
          kind: 'why',
          title: 'Why gradients, and why a scalar multiple?',
          body: [
            {
              kind: 'p',
              text: '$\\nabla g$ is perpendicular to the curve $g = k$ and $\\nabla f$ is perpendicular to the curve $f = c$ (14.6). If the curves share a tangent line at $P$, both gradients are perpendicular to that same line, and in the plane all vectors perpendicular to a given line are multiples of one another. The number $\\lambda$ (the **Lagrange multiplier**) records the ratio of their lengths, with sign. It is not decoration: we will see that it measures how the optimal value responds when $k$ changes.',
            },
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'lagrange',
            caption: 'Objective $f = xy$ with the constraint circle $x^2 + y^2 = 2$. Move the point along the circle. Watch the two arrows $\\nabla f$ and $\\nabla g$: at a generic point they point in different directions and $f$ is still changing; at $(1,1)$, $(-1,-1)$ (max) and $(1,-1)$, $(-1,1)$ (min) they line up, and the contour through the point is tangent to the circle.',
            config: { f: 'x y', g: 'x^2 + y^2', k: 2, range: 2.5, a: 1.2, b: 0.6 },
          },
        },
        {
          kind: 'example',
          title: 'Example 1: extremes of $xy$ on the circle $x^2 + y^2 = 2$',
          problem: [
            { kind: 'p', text: 'Find the maximum and minimum of $f(x,y) = xy$ subject to $x^2 + y^2 = 2$.' },
          ],
          steps: [
            {
              do: 'With $g = x^2 + y^2$: $\\nabla f = \\langle y, x\\rangle$, $\\nabla g = \\langle 2x, 2y\\rangle$. The system is $y = 2\\lambda x$, $x = 2\\lambda y$, $x^2 + y^2 = 2$.',
              why: 'Three unknowns $x, y, \\lambda$ and three equations: two components of the vector equation plus the constraint itself. On the circle $\\nabla g \\neq \\mathbf{0}$ (it vanishes only at the origin), so every extremum must satisfy the system.',
            },
            {
              do: 'Substitute the first equation into the second: $x = 2\\lambda(2\\lambda x) = 4\\lambda^2 x$, so $x(1 - 4\\lambda^2) = 0$.',
              why: 'We move everything to one side and factor instead of dividing by $x$, which might be $0$.',
            },
            {
              do: 'If $x = 0$ then $y = 2\\lambda x = 0$, but $(0,0)$ is not on the circle. So $4\\lambda^2 = 1$, $\\lambda = \\pm\\tfrac12$, giving $y = x$ or $y = -x$.',
              why: 'Each factor gives a case; the first case contradicts the constraint.',
            },
            {
              do: 'With $y = \\pm x$ the constraint gives $2x^2 = 2$, $x = \\pm1$. Candidates: $(1,1), (-1,-1)$ with $f = 1$; $(1,-1), (-1,1)$ with $f = -1$.',
              why: 'All four sign combinations satisfy the constraint.',
            },
            {
              do: 'The circle is closed and bounded and $f$ is continuous, so a max and a min exist (Extreme Value Theorem), and they are among the candidates.',
              why: 'Lagrange gives necessary conditions only; existence comes from the EVT, after which comparing the values decides.',
            },
          ],
          answer: 'Maximum $1$ at $(1,1)$ and $(-1,-1)$; minimum $-1$ at $(1,-1)$ and $(-1,1)$.',
          takeaway: 'Factor, never divide blindly; and use the EVT to know that the largest candidate value really is the maximum.',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'method',
      title: 'The method of Lagrange multipliers',
      blocks: [
        {
          kind: 'theorem',
          title: 'Lagrange\'s Theorem (one constraint)',
          id: 'thm-lagrange',
          body: [
            {
              kind: 'p',
              text: 'Let $f$ and $g$ have continuous first partial derivatives near a point $P$ with $g(P) = k$. Suppose that, among points satisfying $g = k$, $f$ has a local maximum or local minimum at $P$, and suppose $\\nabla g(P) \\neq \\mathbf{0}$. Then there is a number $\\lambda$ with $\\nabla f(P) = \\lambda \\nabla g(P)$. This holds for functions of two or three (indeed any number of) variables.',
            },
          ],
        },
        {
          kind: 'definition',
          title: 'Method of Lagrange multipliers',
          id: 'def-method',
          body: [
            {
              kind: 'p',
              text: 'To find the maximum and minimum values of $f(x,y,z)$ subject to $g(x,y,z) = k$, assuming the extreme values exist and $\\nabla g \\neq \\mathbf{0}$ on the surface $g = k$:',
            },
            {
              kind: 'list',
              ordered: true,
              items: [
                'Solve the system $\\nabla f(x,y,z) = \\lambda \\nabla g(x,y,z)$, $g(x,y,z) = k$ for all $x, y, z, \\lambda$. In components: $f_x = \\lambda g_x$, $f_y = \\lambda g_y$, $f_z = \\lambda g_z$, $g = k$.',
                'Also list any points of $g = k$ where $\\nabla g = \\mathbf{0}$ (the method cannot see them), and any boundary points if the constraint set has edges.',
                'Evaluate $f$ at every candidate. The largest value is the maximum and the smallest is the minimum.',
              ],
            },
            {
              kind: 'p',
              text: 'With two variables drop the $z$-equation: three equations in $x, y, \\lambda$.',
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why add an extra unknown $\\lambda$?',
          body: [
            {
              kind: 'p',
              text: 'The geometric condition "$\\nabla f$ is parallel to $\\nabla g$" can be written without $\\lambda$ (in 2D: $f_x g_y - f_y g_x = 0$), but introducing $\\lambda$ turns it into equations that are each simple and symmetric, one per variable. The count works out: $n$ unknown coordinates plus one $\\lambda$, matched by $n$ gradient equations plus the constraint. Generically this square system has finitely many solutions, which is what a candidate list should be.',
            },
          ],
        },
        {
          kind: 'note',
          title: 'Algebraic interpretation: the Lagrangian',
          body: [
            {
              kind: 'p',
              text: 'Define $L(x,y,\\lambda) = f(x,y) - \\lambda\\,(g(x,y) - k)$. Then $L_x = f_x - \\lambda g_x$, $L_y = f_y - \\lambda g_y$, and $L_\\lambda = -(g - k)$. So the Lagrange system is exactly $\\nabla L = \\mathbf{0}$: the constrained problem for $f$ becomes an *unconstrained* critical-point problem for $L$ in one more variable. Be careful, though: the critical points of $L$ are typically saddle points of $L$, so the Second Derivatives Test of 14.7 applied to $L$ does **not** classify them. We classify by comparing values instead.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Solving the system is the hard part, because it is usually nonlinear. Reliable tactics: (i) solve each gradient equation for $\\lambda$ only after checking when the coefficient can vanish; (ii) divide two equations to eliminate $\\lambda$, again only when the divisors are nonzero, and treat the zero cases separately; (iii) multiply the equations by $x$, $y$, $z$ and add, which often produces $g$ itself; (iv) exploit symmetry, but verify that you have not assumed it.',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'justification',
      title: 'Why the method works: proofs',
      blocks: [
        {
          kind: 'p',
          text: 'The geometric argument above was convincing but informal (what exactly does "crossing" mean?). Here is the precise version. It uses only the Chain Rule, single-variable Fermat, and one existence result we take on trust: the Implicit Function Theorem.',
        },
        {
          kind: 'theorem',
          title: 'Implicit Function Theorem (curve form, stated without proof)',
          id: 'thm-ift-curve',
          body: [
            {
              kind: 'p',
              text: 'If $g$ has continuous first partials near $P = (a,b)$, $g(P) = k$, and $\\nabla g(P) \\neq \\mathbf{0}$, then near $P$ the set $g = k$ is a smooth curve: there is a vector function $\\mathbf{r}(t)$, defined for $t$ near $t_0$, with continuous derivative, such that $\\mathbf{r}(t_0) = P$, $\\mathbf{r}\'(t_0) \\neq \\mathbf{0}$, $g(\\mathbf{r}(t)) = k$, and every point of $g = k$ sufficiently close to $P$ is $\\mathbf{r}(t)$ for some $t$. The proof belongs to advanced calculus. Idea: if, say, $g_y(P) \\neq 0$, then $g$ is strictly monotone in $y$ near $P$, so for each $x$ near $a$ there is exactly one $y$ near $b$ with $g(x,y) = k$; one then shows this $y = \\phi(x)$ is differentiable, and $\\mathbf{r}(t) = \\langle t, \\phi(t)\\rangle$.',
            },
          ],
        },
        {
          kind: 'proof',
          of: 'Lagrange\'s Theorem for two variables',
          theoremId: 'thm-lagrange',
          assumptions: [
            '$f$ and $g$ have continuous first partial derivatives near $P$, and $g(P) = k$.',
            'Among the points of the curve $g = k$ near $P$, $f$ is largest (or smallest) at $P$.',
            '$\\nabla g(P) \\neq \\mathbf{0}$ (regularity).',
          ],
          strategy: 'Travel along the constraint curve with a parametrization $\\mathbf{r}(t)$. The single-variable function $h(t) = f(\\mathbf{r}(t))$ has an extremum, so its derivative vanishes; by the Chain Rule this says $\\nabla f \\perp \\mathbf{r}\'$. The constraint says $\\nabla g \\perp \\mathbf{r}\'$ as well. In the plane, two vectors perpendicular to the same nonzero vector are parallel.',
          steps: [
            {
              claim: 'There is $\\mathbf{r}(t)$, $t$ near $t_0$, with $\\mathbf{r}(t_0) = P$, $g(\\mathbf{r}(t)) = k$, $\\mathbf{r}\'(t_0) \\neq \\mathbf{0}$, and $\\mathbf{r}$ continuous.',
              justification: 'Implicit Function Theorem; its hypotheses are exactly the first and third assumptions.',
              uses: ['Implicit Function Theorem'],
            },
            {
              claim: 'The function $h(t) = f(\\mathbf{r}(t))$ has a local extremum at $t_0$.',
              justification: 'Because $\\mathbf{r}$ is continuous with $\\mathbf{r}(t_0) = P$, for $t$ close to $t_0$ the point $\\mathbf{r}(t)$ is a point of the curve close to $P$. By the second assumption $f(\\mathbf{r}(t)) \\le f(P) = h(t_0)$ for those $t$ (or $\\ge$ in the minimum case).',
              uses: ['definition of local extremum', 'continuity of r'],
            },
            {
              claim: '$h\'(t_0) = \\nabla f(P) \\cdot \\mathbf{r}\'(t_0)$.',
              justification: 'Chain Rule (Case 1 of 14.5): $f$ is differentiable because its partials are continuous (14.4), and $\\mathbf{r}$ is differentiable.',
              uses: ['Chain Rule', 'continuous partials imply differentiable'],
            },
            {
              claim: '$\\nabla f(P) \\cdot \\mathbf{r}\'(t_0) = 0$.',
              justification: '$h$ is a differentiable function of one variable with a local extremum at the interior point $t_0$, so Fermat\'s Theorem gives $h\'(t_0) = 0$.',
              uses: ['Fermat\'s Theorem (one variable)'],
            },
            {
              claim: '$\\nabla g(P) \\cdot \\mathbf{r}\'(t_0) = 0$.',
              justification: 'Differentiate the identity $g(\\mathbf{r}(t)) = k$ with the Chain Rule: the left side has derivative $\\nabla g(\\mathbf{r}(t)) \\cdot \\mathbf{r}\'(t)$ and the right side is constant. Evaluate at $t_0$.',
              uses: ['Chain Rule'],
            },
            {
              claim: '$\\nabla f(P) = \\lambda \\nabla g(P)$ for some $\\lambda$.',
              justification: 'Write $\\mathbf{r}\'(t_0) = \\langle p, q\\rangle \\neq \\mathbf{0}$. The vectors in $\\mathbb{R}^2$ perpendicular to it are exactly the multiples of $\\langle -q, p\\rangle$. Both $\\nabla f(P)$ and $\\nabla g(P)$ are such vectors, and $\\nabla g(P)$ is a **nonzero** multiple, say $c\\langle -q,p\\rangle$ with $c \\neq 0$. If $\\nabla f(P) = d\\langle -q,p\\rangle$, then $\\nabla f(P) = (d/c)\\nabla g(P)$; take $\\lambda = d/c$.',
              uses: ['geometry of perpendicular vectors in the plane'],
            },
          ],
          conclusion: 'At a constrained local extremum where $\\nabla g \\neq \\mathbf{0}$, the gradients of $f$ and $g$ are parallel. Note that $\\nabla f(P)$ may be $\\mathbf{0}$ (then $\\lambda = 0$); the theorem still holds.',
          ifAssumptionFails: 'If $\\nabla g(P) = \\mathbf{0}$, two things break: the constraint set need not be a smooth curve near $P$ (no $\\mathbf{r}$ with $\\mathbf{r}\'(t_0) \\neq \\mathbf{0}$), and the last step cannot divide by $c$. A concrete failure: minimize $f = x$ subject to $y^2 - x^3 = 0$. The minimum is at the cusp $(0,0)$, where $\\nabla g = \\mathbf{0}$, and $\\nabla f = \\langle 1, 0\\rangle$ is not a multiple of $\\mathbf{0}$, so the Lagrange system has no solution at all (see the regularity part). If $f$ is not differentiable at $P$ the Chain Rule step fails: $f = |x - 1|$ on the line $y = 0$ has its minimum at $(1,0)$ but no gradient there.',
        },
        {
          kind: 'heading',
          text: 'Three variables: level surfaces',
        },
        {
          kind: 'p',
          text: 'With three variables the constraint $g(x,y,z) = k$ is a surface $S$ and the level sets of $f$ are surfaces too. One curve through $P$ is no longer enough to pin down $\\nabla f$, because a single tangent vector only kills one direction. The fix is to use **every** curve in $S$ through $P$.',
        },
        {
          kind: 'proof',
          of: 'Lagrange\'s Theorem for three variables',
          theoremId: 'thm-lagrange',
          assumptions: [
            '$f$, $g$ have continuous first partials near $P$, $g(P) = k$.',
            '$f$ restricted to the surface $S: g = k$ has a local extremum at $P$.',
            '$\\nabla g(P) \\neq \\mathbf{0}$.',
          ],
          strategy: 'Show $\\nabla f(P)$ is perpendicular to the whole tangent plane of $S$ at $P$; the only such directions are along the normal $\\nabla g(P)$.',
          steps: [
            {
              claim: 'For any curve $\\mathbf{r}(t)$ lying in $S$ with $\\mathbf{r}(t_0) = P$ and $\\mathbf{r}$ differentiable, $\\nabla f(P) \\cdot \\mathbf{r}\'(t_0) = 0$.',
              justification: 'Exactly steps 2 to 4 of the two-variable proof: $h(t) = f(\\mathbf{r}(t))$ has a local extremum at $t_0$, the Chain Rule computes $h\'(t_0)$, and Fermat makes it $0$.',
              uses: ['Chain Rule', 'Fermat\'s Theorem (one variable)'],
            },
            {
              claim: 'Every vector $\\mathbf{v}$ in the tangent plane of $S$ at $P$ (that is, every $\\mathbf{v}$ with $\\nabla g(P) \\cdot \\mathbf{v} = 0$) is $\\mathbf{r}\'(t_0)$ for some such curve.',
              justification: 'This is the surface form of the Implicit Function Theorem (stated, not proved): near a point with $\\nabla g \\neq \\mathbf{0}$, $S$ is the graph of a function with continuous partials over one of the coordinate planes, so we can build a curve in $S$ in any tangent direction. The tangent plane is the plane through $P$ perpendicular to $\\nabla g(P)$, as in 14.6.',
              uses: ['Implicit Function Theorem', 'tangent planes to level surfaces'],
            },
            {
              claim: '$\\nabla f(P)$ is perpendicular to every vector $\\mathbf{v}$ with $\\nabla g(P) \\cdot \\mathbf{v} = 0$.',
              justification: 'Combine the two previous steps.',
            },
            {
              claim: '$\\nabla f(P) = \\lambda \\nabla g(P)$.',
              justification: 'Decompose $\\nabla f(P) = \\lambda \\nabla g(P) + \\mathbf{w}$ with $\\lambda = \\frac{\\nabla f(P) \\cdot \\nabla g(P)}{|\\nabla g(P)|^2}$ (possible since $\\nabla g(P) \\neq \\mathbf{0}$) and $\\mathbf{w} \\perp \\nabla g(P)$. Then $\\mathbf{w}$ is a tangent vector, so by the previous step $\\nabla f(P) \\cdot \\mathbf{w} = 0$, i.e. $\\lambda\\, \\nabla g \\cdot \\mathbf{w} + |\\mathbf{w}|^2 = |\\mathbf{w}|^2 = 0$. Hence $\\mathbf{w} = \\mathbf{0}$.',
              uses: ['vector projection (Chapter 12)'],
            },
          ],
          conclusion: 'At a constrained extremum on a regular surface, $\\nabla f$ is normal to the surface, so the level surface of $f$ through $P$ is tangent to $S$.',
          ifAssumptionFails: 'If we only used one curve through $P$, we would learn only that $\\nabla f(P)$ is perpendicular to one tangent vector, which leaves a whole plane of possibilities. If $\\nabla g(P) = \\mathbf{0}$, the surface need not have a tangent plane at $P$. Take the cusped cylinder $g(x,y,z) = y^2 - x^3 = 0$ (the cusp curve of the regularity part, extended in the $z$-direction) and minimize $f = x$ on it. Since $x^3 = y^2 \\ge 0$, the minimum value $0$ is attained along the whole $z$-axis, where $\\nabla g = \\langle -3x^2, 2y, 0\\rangle = \\mathbf{0}$, and $\\nabla f = \\langle 1, 0, 0\\rangle$ is not a multiple of $\\mathbf{0}$: the system misses every minimizer. Singular points must be checked by hand.',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'regularity',
      title: 'The regularity condition $\\nabla g \\neq \\mathbf{0}$: a cusp counterexample',
      blocks: [
        {
          kind: 'example',
          title: 'Example 2: the method misses a minimum at a cusp',
          problem: [
            { kind: 'p', text: 'Minimize $f(x,y) = x$ subject to $g(x,y) = y^2 - x^3 = 0$.' },
          ],
          steps: [
            {
              do: 'Find the true answer directly: on the curve $x^3 = y^2 \\ge 0$, so $x \\ge 0$, with $x = 0$ only at $(0,0)$. The minimum value is $0$, at $(0,0)$.',
              why: 'A real cube root preserves sign, so $x^3 \\ge 0$ forces $x \\ge 0$.',
            },
            {
              do: 'Write the Lagrange system: $\\nabla f = \\langle 1, 0\\rangle$, $\\nabla g = \\langle -3x^2, 2y\\rangle$, so $1 = -3\\lambda x^2$, $0 = 2\\lambda y$, $y^2 = x^3$.',
              why: 'Standard setup.',
            },
            {
              do: 'The first equation forces $\\lambda \\neq 0$, so the second gives $y = 0$; then the constraint gives $x = 0$; then the first equation reads $1 = 0$. No solution.',
              why: 'Each deduction uses one equation; the chain ends in a contradiction.',
            },
            {
              do: 'Diagnose: $\\nabla g(0,0) = \\langle 0, 0\\rangle$. The curve has a cusp (a sharp point) there and no tangent line, so "tangency of level curves" has no meaning.',
              why: 'Lagrange\'s Theorem only promises $\\nabla f = \\lambda \\nabla g$ at regular points; the cusp is not regular.',
            },
          ],
          answer: 'The minimum $0$ occurs at $(0,0)$, a point where $\\nabla g = \\mathbf{0}$, and the Lagrange system has no solutions whatsoever.',
          takeaway: 'Always add the points of the constraint where $\\nabla g = \\mathbf{0}$ to the candidate list.',
        },
        {
          kind: 'viz',
          viz: {
            id: 'lagrange',
            caption: 'Objective $f = x$ (vertical contour lines) with the cusp curve $y^2 - x^3 = 0$. Slide the point toward the origin along either branch: $\\nabla f$ stays $\\langle 1,0\\rangle$ while $\\nabla g$ shrinks to the zero vector, so the two arrows never become parallel, yet the leftmost point of the curve, the minimum, is the cusp itself.',
            config: { f: 'x', g: 'y^2 - x^3', k: 0, range: 2, a: 1, b: 1 },
          },
        },
        {
          kind: 'why',
          title: 'Why can a vanishing $\\nabla g$ break things even for nice curves?',
          body: [
            {
              kind: 'p',
              text: 'Regularity is a property of the *equation*, not only of the set. The unit circle described by $(x^2 + y^2 - 1)^2 = 0$ is a perfectly smooth curve, but this $g$ has $\\nabla g = 2(x^2+y^2-1)\\langle 2x, 2y\\rangle = \\mathbf{0}$ at every point of it. With this description the system $\\nabla f = \\lambda \\nabla g$ demands $\\nabla f = \\mathbf{0}$, which typically fails at the extremes. Choose a constraint function whose gradient does not vanish on the constraint.',
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'necessary-not-sufficient',
      title: 'Necessary, not sufficient: why we compare values',
      blocks: [
        {
          kind: 'p',
          text: 'Lagrange\'s Theorem has the same logical shape as Fermat\'s: *if* there is a constrained extremum at a regular point, *then* the system holds. The converse is false. A solution of the system may be a constrained maximum, a constrained minimum, or neither (the constrained analogue of a saddle or inflection). And if the constraint set is unbounded, the extreme values may not exist at all.',
        },
        {
          kind: 'theorem',
          title: 'When the candidate list is guaranteed to work',
          id: 'thm-evt-constraint',
          body: [
            {
              kind: 'p',
              text: 'If $f$ is continuous and the constraint set $\\{g = k\\}$ is closed and bounded (a circle, an ellipse, a sphere, an ellipsoid), the Extreme Value Theorem guarantees an absolute maximum and minimum on it. Each is a constrained local extremum, so it lies among the solutions of the Lagrange system or the points where $\\nabla g = \\mathbf{0}$. Comparing $f$ at these finitely many candidates therefore gives the answer.',
            },
          ],
        },
        {
          kind: 'warning',
          title: 'An unbounded constraint: the "minimum" is bigger than the "maximum"',
          body: [
            {
              kind: 'p',
              text: 'Take $f = x + y$ on the hyperbola $xy = 1$. The system $1 = \\lambda y$, $1 = \\lambda x$ gives $x = y$, so the candidates are $(1,1)$ with $f = 2$ and $(-1,-1)$ with $f = -2$. Yet $f$ has no maximum or minimum on the hyperbola: on the branch $x > 0$, $f = x + 1/x \\to \\infty$ as $x \\to \\infty$, and on $x < 0$, $f \\to -\\infty$. In fact $2$ is a local **minimum** (on the right branch $x + 1/x \\ge 2$) and $-2$ is a local **maximum** (on the left branch). Blindly calling the larger candidate the maximum would be wrong twice.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'When the constraint set is unbounded, justify existence some other way, for example by showing $f \\to +\\infty$ in every direction along the constraint (then a minimum exists), or by reducing to a closed bounded piece outside of which $f$ is worse than at a known point.',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'examples',
      title: 'Worked examples',
      blocks: [
        {
          kind: 'example',
          title: 'Example 3: the largest open box a budget can buy',
          problem: [
            { kind: 'p', text: 'An open-top rectangular box is built from base material costing $3$ per square meter and side material costing $1$ per square meter. With a budget of $36$, what dimensions maximize the volume?' },
          ],
          steps: [
            {
              do: 'Variables: base $x \\times y$, height $z$, all positive. Maximize $V = xyz$ subject to $g = 3xy + 2xz + 2yz = 36$.',
              why: 'The base has area $xy$ at cost $3$; the four sides have total area $2xz + 2yz$ at cost $1$.',
            },
            {
              do: 'System: $yz = \\lambda(3y + 2z)$, $xz = \\lambda(3x + 2z)$, $xy = \\lambda(2x + 2y)$, plus the constraint.',
              why: '$\\nabla V = \\langle yz, xz, xy\\rangle$ and $\\nabla g = \\langle 3y + 2z, 3x + 2z, 2x + 2y\\rangle$; the latter is nonzero for positive dimensions.',
            },
            {
              do: 'Multiply the first equation by $x$ and the second by $y$: $xyz = \\lambda(3xy + 2xz)$ and $xyz = \\lambda(3xy + 2yz)$. Subtract: $2\\lambda z(x - y) = 0$.',
              why: 'Multiplying makes the left sides equal, so subtracting eliminates the product $xyz$.',
            },
            {
              do: '$\\lambda \\neq 0$ (otherwise $yz = 0$, impossible for positive sizes) and $z > 0$, so $x = y$. Next multiply the third equation by $z$: $xyz = \\lambda(2xz + 2yz)$. Compare with the first equation times $x$, $xyz = \\lambda(3xy + 2xz)$: subtracting gives $\\lambda(2yz - 3xy) = 0$, so $2yz = 3xy$ and $z = \\tfrac32 x$.',
              why: 'Same trick with a different pair of equations; we may cancel $\\lambda$ and $y$ because both are nonzero.',
            },
            {
              do: 'Constraint: $3x^2 + 2x\\cdot\\tfrac32 x + 2x\\cdot\\tfrac32 x = 9x^2 = 36$, so $x = y = 2$, $z = 3$, $V = 12$, and $\\lambda = \\tfrac12$.',
              why: 'Substitute the relations into the constraint. From $xy = \\lambda(2x + 2y)$: $4 = 8\\lambda$.',
            },
            {
              do: 'Why is this a maximum? Put $a = 3xy$, $b = 2xz$, $c = 2yz$ (the three costs). Then $abc = 12x^2y^2z^2$, so $V^2 = abc/12$, and $a + b + c = 36$. On the closed bounded triangle $a + b + c = 36$, $a, b, c \\ge 0$, the product $abc$ has a maximum (EVT), which is positive and not on an edge (where $abc = 0$). So a largest box exists, all its dimensions are positive, and it must satisfy the Lagrange system, whose only positive solution is ours.',
              why: 'The constraint surface in the positive octant is unbounded, so the EVT cannot be applied to it directly; the change of variables moves the question to a closed bounded set.',
            },
          ],
          answer: 'Base $2 \\times 2$ m, height $3$ m, maximum volume $12\\text{ m}^3$ (with $\\lambda = \\tfrac12$).',
          takeaway: 'The "multiply by the missing variable and subtract" trick handles symmetric product objectives. Keep $\\lambda = \\tfrac12$ in mind; we interpret it later.',
        },
        {
          kind: 'example',
          title: 'Example 4: a linear function on an ellipse',
          problem: [
            { kind: 'p', text: 'Find the extreme values of $f(x,y) = x + 2y$ on the ellipse $x^2 + 4y^2 = 4$.' },
          ],
          steps: [
            {
              do: 'System: $1 = 2\\lambda x$, $2 = 8\\lambda y$, $x^2 + 4y^2 = 4$.',
              why: '$\\nabla f = \\langle 1, 2\\rangle$, $\\nabla g = \\langle 2x, 8y\\rangle$, nonzero on the ellipse.',
            },
            {
              do: '$\\lambda \\neq 0$ (else $1 = 0$), so $x = \\dfrac{1}{2\\lambda}$, $y = \\dfrac{1}{4\\lambda}$.',
              why: 'Now dividing by $\\lambda$ is safe.',
            },
            {
              do: 'Constraint: $\\dfrac{1}{4\\lambda^2} + \\dfrac{4}{16\\lambda^2} = \\dfrac{1}{2\\lambda^2} = 4$, so $\\lambda = \\pm\\dfrac{1}{2\\sqrt2} = \\pm\\dfrac{\\sqrt2}{4}$.',
              why: 'Substitute and solve for $\\lambda$.',
            },
            {
              do: 'Candidates: $(\\sqrt2, \\tfrac{\\sqrt2}{2})$ with $f = 2\\sqrt2$ and $(-\\sqrt2, -\\tfrac{\\sqrt2}{2})$ with $f = -2\\sqrt2$.',
              why: '$x = 1/(2\\lambda)$ and $y = 1/(4\\lambda)$ with each sign.',
            },
            {
              do: 'The ellipse is closed and bounded, so these are the maximum and minimum.',
              why: 'Extreme Value Theorem plus the candidate theorem.',
            },
          ],
          answer: 'Maximum $2\\sqrt2 \\approx 2.828$ at $(\\sqrt2, \\sqrt2/2)$; minimum $-2\\sqrt2$ at $(-\\sqrt2, -\\sqrt2/2)$.',
          takeaway: 'Geometrically, the lines $x + 2y = c$ slide across the ellipse; the extremes are the two lines that just touch it.',
        },
        {
          kind: 'viz',
          viz: {
            id: 'lagrange',
            caption: 'Objective $f = x + 2y$ (parallel straight contours) and the ellipse $x^2 + 4y^2 = 4$. Move the point around the ellipse and watch the value of $f$. At $(\\sqrt2, \\sqrt2/2) \\approx (1.41, 0.71)$ the contour $x + 2y = 2\\sqrt2$ just grazes the ellipse and the arrows $\\nabla f$, $\\nabla g$ point the same way ($\\lambda > 0$); at the opposite point they point in opposite directions ($\\lambda < 0$, the minimum).',
            config: { f: 'x + 2y', g: 'x^2 + 4y^2', k: 4, range: 3, a: 0, b: 1 },
          },
        },
        {
          kind: 'example',
          title: 'Example 5: extremes on a closed disk (14.7 meets 14.8)',
          problem: [
            { kind: 'p', text: 'Find the absolute extreme values of $f(x,y) = x^2 + 2y^2 + 2x$ on the disk $x^2 + y^2 \\le 3$.' },
          ],
          steps: [
            {
              do: 'Interior: $f_x = 2x + 2 = 0$, $f_y = 4y = 0$ give $(-1,0)$, inside the disk, with $f(-1,0) = -1$.',
              why: 'An interior extremum is a critical point (14.7).',
            },
            {
              do: 'Boundary $x^2 + y^2 = 3$: $2x + 2 = 2\\lambda x$ and $4y = 2\\lambda y$. The second factors as $2y(2 - \\lambda) = 0$.',
              why: 'Lagrange on the boundary circle, where $\\nabla g = \\langle 2x, 2y\\rangle \\neq \\mathbf{0}$. Factor rather than cancel $y$.',
            },
            {
              do: 'Case $y = 0$: $x = \\pm\\sqrt3$, $f = 3 \\pm 2\\sqrt3$ (about $6.46$ and $-0.46$). Case $\\lambda = 2$: $2x + 2 = 4x$, $x = 1$, $y^2 = 2$, $f(1, \\pm\\sqrt2) = 1 + 4 + 2 = 7$.',
              why: 'Each case is finished with the constraint.',
            },
            {
              do: 'Compare $-1$, $3 + 2\\sqrt3$, $3 - 2\\sqrt3$, $7$.',
              why: 'The disk is closed and bounded, so the closed-set method plus EVT apply.',
            },
          ],
          answer: 'Absolute maximum $7$ at $(1, \\pm\\sqrt2)$; absolute minimum $-1$ at $(-1, 0)$.',
          takeaway: 'Lagrange multipliers replace the parametrization in the boundary step of the closed-set method.',
        },
        {
          kind: 'viz',
          viz: {
            id: 'lagrange',
            caption: 'Objective $f = x^2 + 2y^2 + 2x$ with the boundary circle $x^2 + y^2 = 3$. Find the four boundary points where $\\nabla f$ and $\\nabla g$ are parallel: $(\\pm\\sqrt3, 0)$ and $(1, \\pm\\sqrt2)$. Notice the interior minimum at $(-1, 0)$ is invisible to the constraint method; it comes from the 14.7 step.',
            config: { f: 'x^2 + 2y^2 + 2x', g: 'x^2 + y^2', k: 3, range: 2.5, a: 1, b: 1.4 },
          },
        },
        {
          kind: 'example',
          title: 'Example 6: closest point on a paraboloid',
          problem: [
            { kind: 'p', text: 'Find the points of the paraboloid $z = x^2 + y^2$ closest to $Q = (0, 0, 2)$, and the minimum distance.' },
          ],
          steps: [
            {
              do: 'Minimize the squared distance $f = x^2 + y^2 + (z - 2)^2$ subject to $g = z - x^2 - y^2 = 0$.',
              why: 'Distance is smallest exactly where its square is, and the square has no root to differentiate.',
            },
            {
              do: 'System: $2x = -2\\lambda x$, $2y = -2\\lambda y$, $2(z - 2) = \\lambda$, $z = x^2 + y^2$.',
              why: '$\\nabla g = \\langle -2x, -2y, 1\\rangle$ is never $\\mathbf{0}$, so every point of the surface is regular.',
            },
            {
              do: 'The first two equations read $x(1 + \\lambda) = 0$ and $y(1 + \\lambda) = 0$. Case $\\lambda = -1$: $z - 2 = -\\tfrac12$, $z = \\tfrac32$, and $x^2 + y^2 = \\tfrac32$. Then $f = \\tfrac32 + \\tfrac14 = \\tfrac74$.',
              why: 'Factoring splits into two cases.',
            },
            {
              do: 'Case $\\lambda \\neq -1$: $x = y = 0$, $z = 0$, $f = 4$.',
              why: 'The vertex of the paraboloid.',
            },
            {
              do: 'A minimum exists: $f \\to \\infty$ as $(x,y) \\to \\infty$ on the surface, so the minimum over the surface equals the minimum over a closed bounded cap, where the EVT applies. Compare $\\tfrac74 < 4$.',
              why: 'The surface is unbounded, so we need this extra existence argument.',
            },
          ],
          answer: 'Every point of the circle $x^2 + y^2 = \\tfrac32$, $z = \\tfrac32$ is closest, at distance $\\sqrt{7}/2 \\approx 1.32$. The vertex (distance $2$) is a constrained local maximum of distance, not a minimum.',
          takeaway: 'Lagrange can return a whole curve of solutions; symmetry of the problem predicted that. At the solutions, the segment from $Q$ to the surface is normal to the surface ($\\nabla f$ points along $Q - P$).',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'lambda-meaning',
      title: 'What $\\lambda$ means: sensitivity of the optimal value',
      blocks: [
        {
          kind: 'p',
          text: 'Let $M(k)$ be the optimal (say maximum) value of $f$ subject to $g = k$. If the budget $k$ is increased slightly, how much does the best achievable value increase? The multiplier answers this.',
        },
        {
          kind: 'theorem',
          title: 'Envelope interpretation of the multiplier',
          id: 'thm-lambda',
          body: [
            {
              kind: 'p',
              text: 'Suppose that for $k$ in an interval the optimum is attained at a regular point $(x(k), y(k))$ with multiplier $\\lambda(k)$, and that $x(k), y(k)$ are differentiable functions of $k$. Then $\\dfrac{dM}{dk} = \\lambda$.',
            },
          ],
        },
        {
          kind: 'proof',
          of: '$dM/dk = \\lambda$',
          theoremId: 'thm-lambda',
          assumptions: [
            '$f$, $g$ have continuous first partials.',
            'For each $k$ in an interval the optimal point $(x(k), y(k))$ satisfies $\\nabla f = \\lambda(k) \\nabla g$ there.',
            'ASSUMED, not proved: $x(k)$ and $y(k)$ are differentiable in $k$. (This holds under a second-order nondegeneracy condition, via the Implicit Function Theorem applied to the Lagrange system; we do not prove that here.)',
          ],
          strategy: 'Differentiate $M(k) = f(x(k), y(k))$ by the Chain Rule, swap $\\nabla f$ for $\\lambda \\nabla g$, and recognize the derivative of the constraint identity.',
          steps: [
            {
              claim: '$M\'(k) = f_x\\, x\'(k) + f_y\\, y\'(k)$, partials evaluated at $(x(k), y(k))$.',
              justification: 'Chain Rule, Case 1, with $f$ differentiable (continuous partials) and $x, y$ differentiable (assumption 3).',
              uses: ['Chain Rule'],
            },
            {
              claim: '$M\'(k) = \\lambda\\,(g_x\\, x\'(k) + g_y\\, y\'(k))$.',
              justification: 'At the optimal point, $f_x = \\lambda g_x$ and $f_y = \\lambda g_y$ (assumption 2).',
              uses: ['Lagrange condition'],
            },
            {
              claim: '$g_x\\, x\'(k) + g_y\\, y\'(k) = 1$.',
              justification: 'The optimal point satisfies the constraint for every $k$: $g(x(k), y(k)) = k$. Differentiate both sides in $k$ with the Chain Rule; the right side has derivative $1$.',
              uses: ['Chain Rule'],
            },
          ],
          conclusion: 'Hence $M\'(k) = \\lambda$: the multiplier is the rate of change of the optimal value with respect to the constraint level. For small $\\Delta k$, $M(k + \\Delta k) \\approx M(k) + \\lambda\\,\\Delta k$.',
          ifAssumptionFails: 'If the optimizer jumps as $k$ varies (for example, two competing local maxima swap which is larger), $M$ can have a corner and $M\'(k)$ need not exist at that $k$. If the optimum sits at a singular point of the constraint, there may be no $\\lambda$ at all, as in the cusp example.',
        },
        {
          kind: 'example',
          title: 'Example 7: checking $dM/dk = \\lambda$ for the box',
          problem: [
            { kind: 'p', text: 'In Example 3, replace the budget $36$ by a general budget $k > 0$. Find $M(k)$ and verify $M\'(36) = \\tfrac12 = \\lambda$.' },
          ],
          steps: [
            {
              do: 'The same algebra gives $x = y$, $z = \\tfrac32 x$, $9x^2 = k$, so $x = \\sqrt{k}/3$.',
              why: 'The relations between the variables came from the gradient equations, which do not involve $k$.',
            },
            {
              do: '$M(k) = x\\cdot x\\cdot \\tfrac32 x = \\tfrac32 x^3 = \\tfrac32 \\cdot \\dfrac{k^{3/2}}{27} = \\dfrac{k^{3/2}}{18}$.',
              why: 'Substitute.',
            },
            {
              do: '$M\'(k) = \\dfrac{\\sqrt{k}}{12}$, so $M\'(36) = \\tfrac{6}{12} = \\tfrac12$, matching $\\lambda = \\tfrac12$.',
              why: 'Power rule.',
            },
          ],
          answer: '$M(k) = k^{3/2}/18$ and $M\'(36) = \\tfrac12 = \\lambda$: one extra unit of budget buys about half a cubic meter of extra volume.',
        },
        {
          kind: 'heading',
          text: 'Economics: utility, budgets, and the marginal utility of money',
        },
        {
          kind: 'example',
          title: 'Example 8: a consumer with a budget',
          problem: [
            { kind: 'p', text: 'A consumer\'s satisfaction from $x$ units of good A and $y$ units of good B is modeled by the utility $U = xy^2$. Good A costs $2$, good B costs $3$, and the budget is $90$. Find the best bundle and interpret $\\lambda$.' },
          ],
          steps: [
            {
              do: 'Maximize $U$ subject to $2x + 3y = 90$, $x, y \\ge 0$. System: $y^2 = 2\\lambda$, $2xy = 3\\lambda$.',
              why: '$\\nabla U = \\langle y^2, 2xy\\rangle$, $\\nabla g = \\langle 2, 3\\rangle$ (never zero).',
            },
            {
              do: 'If $y = 0$ then $U = 0$, the worst possible. Otherwise eliminate $\\lambda$: $2xy = \\tfrac32 y^2$, so $x = \\tfrac34 y$.',
              why: 'Discard the boundary case with zero utility, then divide by $y \\neq 0$.',
            },
            {
              do: 'Budget: $\\tfrac32 y + 3y = 90$, $y = 20$, $x = 15$, $U = 15 \\cdot 400 = 6000$, $\\lambda = y^2/2 = 200$.',
              why: 'The budget line segment is closed and bounded, $U \\ge 0$ on it and $U = 0$ at its endpoints, so the unique interior candidate is the maximum.',
            },
            {
              do: 'Interpretation: the condition $\\nabla U = \\lambda \\nabla g$ reads $\\dfrac{U_x}{2} = \\dfrac{U_y}{3} = \\lambda$: at the optimum the extra utility per unit of money spent is the same for both goods.',
              why: 'If one good gave more utility per unit of money, shifting spending toward it would raise $U$ without changing the cost, so the bundle could not be optimal.',
            },
            {
              do: 'By $dM/dk = \\lambda$, one more unit of money raises the maximal utility by about $200$. Economists call $\\lambda$ the **marginal utility of money** (or of income).',
              why: 'Direct check: the same algebra for budget $B$ gives $M(B) = 2B^3/243$, and $M\'(90) = 2\\cdot 8100/81 = 200$.',
            },
          ],
          answer: 'Buy $15$ units of A and $20$ of B for utility $6000$; $\\lambda = 200$ is the marginal utility of money.',
          takeaway: 'Equal marginal utility per unit of money is the economic face of "gradients parallel".',
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'two-constraints',
      title: 'Two constraints',
      blocks: [
        {
          kind: 'p',
          text: 'In three variables, two constraints $g(x,y,z) = k$ and $h(x,y,z) = c$ describe two surfaces whose intersection is typically a curve $C$, for instance the ellipse where a plane slices a cylinder. We want the extremes of $f$ on $C$.',
        },
        {
          kind: 'theorem',
          title: 'Lagrange\'s Theorem with two constraints',
          id: 'thm-lagrange-two',
          body: [
            {
              kind: 'p',
              text: 'Let $f$, $g$, $h$ have continuous first partials near $P$, with $g(P) = k$, $h(P) = c$, and suppose $\\nabla g(P)$ and $\\nabla h(P)$ are **linearly independent** (neither is a multiple of the other; equivalently $\\nabla g(P) \\times \\nabla h(P) \\neq \\mathbf{0}$). If $f$ restricted to the intersection curve has a local extremum at $P$, then there are numbers $\\lambda, \\mu$ with',
            },
            { kind: 'math', tex: '\\nabla f(P) = \\lambda \\nabla g(P) + \\mu \\nabla h(P).' },
            {
              kind: 'p',
              text: 'Together with the two constraints this gives five equations in the five unknowns $x, y, z, \\lambda, \\mu$.',
            },
          ],
        },
        {
          kind: 'proof',
          of: 'Lagrange\'s Theorem with two constraints',
          theoremId: 'thm-lagrange-two',
          assumptions: [
            '$f, g, h$ have continuous first partials near $P$; $g(P) = k$, $h(P) = c$.',
            '$f$ restricted to $C = \\{g = k\\} \\cap \\{h = c\\}$ has a local extremum at $P$.',
            '$\\nabla g(P)$ and $\\nabla h(P)$ are linearly independent.',
          ],
          strategy: 'The tangent direction of $C$ is perpendicular to both normals, hence along $\\nabla g \\times \\nabla h$. $\\nabla f$ must be perpendicular to that direction, and the vectors perpendicular to a cross product are exactly the combinations of its two factors.',
          steps: [
            {
              claim: 'Near $P$, $C$ is a smooth curve $\\mathbf{r}(t)$ with $\\mathbf{r}(t_0) = P$ and $\\mathbf{r}\'(t_0) \\neq \\mathbf{0}$.',
              justification: 'Implicit Function Theorem for two equations in three unknowns (stated, not proved); its hypothesis is the linear independence of $\\nabla g(P)$, $\\nabla h(P)$.',
              uses: ['Implicit Function Theorem'],
            },
            {
              claim: '$\\nabla f(P) \\cdot \\mathbf{r}\'(t_0) = 0$.',
              justification: '$f(\\mathbf{r}(t))$ has a local extremum at $t_0$; apply the Chain Rule and Fermat exactly as in the one-constraint proof.',
              uses: ['Chain Rule', 'Fermat\'s Theorem (one variable)'],
            },
            {
              claim: '$\\nabla g(P) \\cdot \\mathbf{r}\'(t_0) = 0$ and $\\nabla h(P) \\cdot \\mathbf{r}\'(t_0) = 0$.',
              justification: 'Differentiate $g(\\mathbf{r}(t)) = k$ and $h(\\mathbf{r}(t)) = c$ with the Chain Rule.',
              uses: ['Chain Rule'],
            },
            {
              claim: '$\\mathbf{r}\'(t_0)$ is a nonzero multiple of $\\mathbf{n} = \\nabla g(P) \\times \\nabla h(P)$.',
              justification: 'The vectors perpendicular to both of two independent vectors form a line, and $\\mathbf{n} \\neq \\mathbf{0}$ is perpendicular to both factors (Chapter 12).',
              uses: ['cross product'],
            },
            {
              claim: '$\\nabla f(P) \\cdot \\mathbf{n} = 0$, so $\\nabla f(P)$ lies in the plane spanned by $\\nabla g(P)$ and $\\nabla h(P)$, i.e. $\\nabla f(P) = \\lambda \\nabla g(P) + \\mu \\nabla h(P)$.',
              justification: 'The vectors perpendicular to $\\mathbf{n}$ form a plane through the origin. $\\nabla g(P)$ and $\\nabla h(P)$ lie in it and are independent, so they span it.',
              uses: ['linear independence and span'],
            },
          ],
          conclusion: 'At a regular constrained extremum on the intersection curve, $\\nabla f$ is a combination of the two constraint normals.',
          ifAssumptionFails: 'If $\\nabla g(P)$ and $\\nabla h(P)$ are parallel, the two surfaces are tangent at $P$, the intersection can degenerate (an isolated point, or two curves crossing), and $\\mathbf{n} = \\mathbf{0}$ gives no information. Example: the sphere $x^2 + y^2 + z^2 = 1$ and the plane $z = 1$ meet only at $(0,0,1)$, where both normals are vertical; for $f = x$ the single point is trivially the max and min, yet $\\nabla f = \\langle 1, 0, 0\\rangle$ is not a combination of $\\langle 0,0,2\\rangle$ and $\\langle 0,0,1\\rangle$.',
        },
        {
          kind: 'example',
          title: 'Example 9: a plane slicing a cylinder',
          problem: [
            { kind: 'p', text: 'Find the extreme values of $f(x,y,z) = y + 2z$ on the curve where the plane $x - z = 1$ meets the cylinder $x^2 + y^2 = 5$.' },
          ],
          steps: [
            {
              do: 'With $g = x^2 + y^2$ and $h = x - z$: $\\nabla f = \\langle 0, 1, 2\\rangle = \\lambda\\langle 2x, 2y, 0\\rangle + \\mu\\langle 1, 0, -1\\rangle$.',
              why: 'Two constraints, two multipliers. The normals $\\langle 2x,2y,0\\rangle$ (horizontal, nonzero on the cylinder) and $\\langle 1,0,-1\\rangle$ (not horizontal) are never parallel, so every point of the curve is regular.',
            },
            {
              do: 'Components: $0 = 2\\lambda x + \\mu$, $1 = 2\\lambda y$, $2 = -\\mu$. So $\\mu = -2$ and $\\lambda x = 1$, $\\lambda y = \\tfrac12$.',
              why: 'Read off the $z$-component first because it contains only $\\mu$.',
            },
            {
              do: '$\\lambda \\neq 0$, and dividing gives $x = 2y$. The cylinder: $5y^2 = 5$, $y = \\pm 1$. Points $(2, 1, 1)$ and $(-2, -1, -3)$ using $z = x - 1$.',
              why: 'Dividing $\\lambda x = 1$ by $\\lambda y = \\tfrac12$ is safe since neither side is $0$.',
            },
            {
              do: '$f(2,1,1) = 3$ and $f(-2,-1,-3) = -7$. The curve is an ellipse (closed and bounded), so these are the max and min.',
              why: 'EVT on the closed bounded curve.',
            },
            {
              do: 'Check by substitution: $z = x - 1$ turns $f$ into $2x + y - 2$ on the circle $x^2 + y^2 = 5$, whose extremes are $\\pm\\sqrt{5}\\sqrt{5} - 2 = 3, -7$.',
              why: 'Cauchy–Schwarz: $2x + y = \\langle 2,1\\rangle\\cdot\\langle x,y\\rangle$ ranges over $[-|\\langle 2,1\\rangle|\\sqrt5, |\\langle 2,1\\rangle|\\sqrt5]$. An independent check is always worth a minute.',
            },
          ],
          answer: 'Maximum $3$ at $(2,1,1)$; minimum $-7$ at $(-2,-1,-3)$.',
        },
        {
          kind: 'connection',
          title: 'Applied investigations in the Chapter Review',
          body: [
            {
              kind: 'p',
              text: 'Two longer applications of this section appear as investigations in the Chapter Review (14.R): designing the lightest **multistage rocket** for a required speed gain (a product objective with a logarithmic constraint, where the multiplier condition says every stage should do the same relative work), and splitting a fixed **water flow among turbines** of different efficiency (a sum constraint, where the multiplier condition says each turbine should run at the same marginal power). Work through them after this section.',
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'common-mistakes',
      title: 'Common mistakes',
      blocks: [
        {
          kind: 'warning',
          title: 'Dividing by something that might be zero',
          body: [
            { kind: 'p', text: 'From $2x = 2\\lambda x$ it is tempting to cancel $x$ and write $\\lambda = 1$. That discards every candidate with $x = 0$. Write $x(1 - \\lambda) = 0$ and treat both cases.' },
          ],
        },
        {
          kind: 'warning',
          title: 'Forgetting the constraint equation',
          body: [
            { kind: 'p', text: 'The vector equation $\\nabla f = \\lambda \\nabla g$ alone has $n$ equations in $n + 1$ unknowns and usually infinitely many solutions. The constraint $g = k$ is the equation that picks out the finitely many candidates.' },
          ],
        },
        {
          kind: 'warning',
          title: 'Assuming every candidate is an extremum, or that the largest is a maximum',
          body: [
            { kind: 'p', text: 'Candidates are only candidates. On an unbounded constraint (the hyperbola $xy = 1$ with $f = x + y$) there may be no maximum or minimum at all. State why the extremes exist (closed and bounded constraint, or a growth argument) before comparing values.' },
          ],
        },
        {
          kind: 'warning',
          title: 'Ignoring singular points and edges',
          body: [
            { kind: 'p', text: 'Points of the constraint where $\\nabla g = \\mathbf{0}$ (cusps, vertices) and endpoints of a constraint curve (for example $x, y \\ge 0$ on a budget line) are not detected by the system and must be added to the candidate list.' },
          ],
        },
        {
          kind: 'warning',
          title: 'Using Lagrange for interior points of a region',
          body: [
            { kind: 'p', text: 'For a region such as $x^2 + y^2 \\le 3$, Lagrange multipliers handle only the boundary $x^2 + y^2 = 3$. Interior critical points come from $\\nabla f = \\mathbf{0}$ as in 14.7 (Example 5).' },
          ],
        },
        {
          kind: 'warning',
          title: 'Over-reading $\\lambda$',
          body: [
            { kind: 'p', text: 'The value of $\\lambda$ (its sign included) does not tell you whether a candidate is a max or a min. Its meaning is $dM/dk$; and it depends on how the constraint is written: rewriting $g = k$ as $2g = 2k$ halves $\\lambda$.' },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'connections',
      title: 'Connections',
      blocks: [
        {
          kind: 'connection',
          title: 'Single-variable calculus and 14.7',
          body: [
            { kind: 'p', text: 'The proof is single-variable Fermat applied along the constraint curve: restrict $f$ to the curve, and the restriction has a horizontal tangent at its extremum. Lagrange multipliers are a way to do the boundary step of the closed-set method without ever writing down the parametrization.' },
          ],
        },
        {
          kind: 'connection',
          title: 'Gradients and level sets (14.6)',
          body: [
            { kind: 'p', text: 'Everything rests on two facts from 14.6: $\\nabla g$ is normal to the level set $g = k$, and the directional derivative of $f$ in a tangent direction $\\mathbf{u}$ is $\\nabla f \\cdot \\mathbf{u}$. The Lagrange condition says the rate of change of $f$ in every direction tangent to the constraint is zero.' },
          ],
        },
        {
          kind: 'connection',
          title: 'Linear algebra: eigenvalues',
          body: [
            { kind: 'p', text: 'For a quadratic form $Q(\\mathbf{x}) = \\mathbf{x}^T A \\mathbf{x}$ on the unit sphere $|\\mathbf{x}|^2 = 1$, the Lagrange condition $2A\\mathbf{x} = 2\\lambda\\mathbf{x}$ is the eigenvalue equation, and $Q(\\mathbf{x}) = \\lambda$ there. So the maximum and minimum of $Q$ on the sphere are the largest and smallest eigenvalues of $A$ (Exercise 14.8-E14).' },
          ],
        },
        {
          kind: 'connection',
          title: 'Physics and beyond',
          body: [
            { kind: 'p', text: 'Fermat\'s principle of least time with the constraint that the light ray crosses an interface produces Snell\'s law (Exercise 14.8-E16). In mechanics, multipliers measure constraint forces; in statistics they appear in maximum-entropy and constrained least-squares problems; in optimization software they appear as shadow prices.' },
          ],
        },
      ],
    },
  ],
  // ======================================================================
  exercises: [
    {
      id: '14.8-E1',
      difficulty: 'introductory',
      type: 'computational',
      statement: 'Use Lagrange multipliers to find the maximum value of $f(x,y) = x + y$ subject to $x^2 + y^2 = 8$.',
      hints: ['$\\nabla f = \\langle 1, 1\\rangle$, $\\nabla g = \\langle 2x, 2y\\rangle$.', 'Show that $x = y$ at every candidate.'],
      solutionSteps: [
        { do: 'System: $1 = 2\\lambda x$, $1 = 2\\lambda y$, $x^2 + y^2 = 8$.', why: 'Lagrange condition plus constraint; $\\nabla g \\neq \\mathbf{0}$ on the circle.' },
        { do: '$\\lambda \\neq 0$, so $x = y = \\dfrac{1}{2\\lambda}$; then $2x^2 = 8$, $x = \\pm 2$.', why: 'Dividing by $\\lambda$ is safe because $\\lambda = 0$ would give $1 = 0$.' },
        { do: 'Candidates $(2,2)$ with $f = 4$, $(-2,-2)$ with $f = -4$. The circle is closed and bounded, so the max is $4$.', why: 'Extreme Value Theorem, then compare.' },
      ],
      commonMistakes: ['Forgetting the constraint and concluding only $x = y$.', 'Reporting the point $(2,2)$ when the value is asked for.'],
      finalAnswer: 'Maximum $4$ at $(2,2)$ (minimum $-4$ at $(-2,-2)$).',
      check: { kind: 'number', expected: 4, tolerance: 1e-6 },
      references: ['14.8/method', '14.8/geometric-idea'],
    },
    {
      id: '14.8-E2',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: 'At a point $P$ on the curve $g(x,y) = k$, you compute $\\nabla f(P) = \\langle 2, 4\\rangle$ and $\\nabla g(P) = \\langle 1, 3\\rangle$. Both $f$ and $g$ have continuous partials. Can $f$, restricted to the curve, have a local extremum at $P$?',
      hints: ['Is $\\langle 2,4\\rangle$ a multiple of $\\langle 1,3\\rangle$?'],
      solutionSteps: [
        { do: 'If $\\langle 2,4\\rangle = \\lambda\\langle 1,3\\rangle$ then $\\lambda = 2$ from the first component and $\\lambda = \\tfrac43$ from the second: impossible.', why: 'Compare components.' },
        { do: '$\\nabla g(P) \\neq \\mathbf{0}$, so Lagrange\'s Theorem applies: a constrained extremum would force the gradients to be parallel. Hence no extremum at $P$.', why: 'Contrapositive of Lagrange\'s Theorem; its regularity hypothesis is met.' },
      ],
      commonMistakes: ['Thinking $\\nabla f$ must be $\\mathbf{0}$ at a constrained extremum.', 'Forgetting to check regularity before applying the theorem.'],
      finalAnswer: 'No: the gradients are not parallel and $\\nabla g(P) \\neq \\mathbf{0}$.',
      check: { kind: 'choice', options: ['Yes, because $\\nabla f(P) \\neq \\mathbf{0}$', 'No, because $\\nabla f(P)$ is not a multiple of $\\nabla g(P)$', 'Yes, with $\\lambda = 2$', 'It depends on the value of $k$'], correctIndex: 1 },
      references: ['14.8/method', '14.8/justification'],
    },
    {
      id: '14.8-E3',
      difficulty: 'introductory',
      type: 'computational',
      statement: 'Find the minimum of $f(x,y) = x^2 + y^2$ subject to $x + 2y = 5$. Explain why a minimum exists even though the line is unbounded.',
      hints: ['$2x = \\lambda$ and $2y = 2\\lambda$.', '$f$ is the squared distance to the origin.'],
      solutionSteps: [
        { do: 'System: $2x = \\lambda$, $2y = 2\\lambda$, $x + 2y = 5$. So $y = \\lambda = 2x$.', why: 'Eliminate $\\lambda$.' },
        { do: '$x + 4x = 5$: $x = 1$, $y = 2$, $f = 5$.', why: 'Substitute into the constraint.' },
        { do: 'Existence: $f \\to \\infty$ along the line in both directions, so the minimum over the line equals the minimum over a closed bounded segment, which exists by the EVT; it must be the only candidate.', why: 'The line is not bounded, so we argue existence separately.' },
      ],
      commonMistakes: ['Claiming $5$ is also the maximum (there is none).', 'Giving $\\sqrt5$ (the distance) instead of $f = 5$.'],
      finalAnswer: 'Minimum $5$ at $(1,2)$; no maximum.',
      check: { kind: 'number', expected: 5, tolerance: 1e-6 },
      references: ['14.8/method', '14.8/necessary-not-sufficient'],
    },
    {
      id: '14.8-E4',
      difficulty: 'introductory',
      type: 'geometric',
      statement: 'Sketch the hyperbola $xy = 1$ together with several circles $x^2 + y^2 = c$. Find the smallest $c$ for which a circle touches the hyperbola, and verify with Lagrange multipliers that the touching points satisfy $\\nabla f = \\lambda\\nabla g$ for $f = x^2 + y^2$, $g = xy$.',
      hints: ['By symmetry, guess the touching points lie on $y = x$.', 'System: $2x = \\lambda y$, $2y = \\lambda x$.'],
      solutionSteps: [
        { do: 'Multiply: $2x\\cdot x = \\lambda xy$ and $2y\\cdot y = \\lambda xy$, so $x^2 = y^2$. With $xy = 1 > 0$, $x$ and $y$ have the same sign, so $y = x$ and $x^2 = 1$.', why: 'Multiplying the equations by $x$ and $y$ makes the right sides equal; $xy = 1$ rules out $y = -x$.' },
        { do: 'Points $(1,1)$, $(-1,-1)$ with $\\lambda = 2$ and $f = 2$.', why: 'From $2x = \\lambda y$ with $x = y = \\pm 1$.' },
        { do: 'Geometric reading: circles with $c < 2$ miss the hyperbola, $c = 2$ touches it tangentially at those points (gradients $\\langle 2,2\\rangle$ and $\\langle 1,1\\rangle$ are parallel), and $c > 2$ cross it at four points.', why: 'Tangency of level curves is exactly the Lagrange condition.' },
      ],
      commonMistakes: ['Including $(1,-1)$, which is not on $xy = 1$.', 'Calling $2$ a maximum: circles can be arbitrarily large and still meet the hyperbola.'],
      finalAnswer: '$c = 2$, touching at $(1,1)$ and $(-1,-1)$; this is the minimum of $x^2 + y^2$ on $xy = 1$.',
      check: { kind: 'number', expected: 2, tolerance: 1e-6 },
      references: ['14.8/geometric-idea'],
    },
    {
      id: '14.8-E5',
      difficulty: 'intermediate',
      type: 'computational',
      statement: 'Find the maximum and minimum of $f(x,y) = x^2 y$ on the ellipse $x^2 + 2y^2 = 6$. Enter the maximum value.',
      hints: ['$2xy = 2\\lambda x$ factors as $2x(y - \\lambda) = 0$.', 'Do not forget the case $x = 0$.'],
      solutionSteps: [
        { do: 'System: $2xy = 2\\lambda x$, $x^2 = 4\\lambda y$, $x^2 + 2y^2 = 6$.', why: '$\\nabla f = \\langle 2xy, x^2\\rangle$, $\\nabla g = \\langle 2x, 4y\\rangle$, nonzero on the ellipse.' },
        { do: 'Case $x = 0$: $y = \\pm\\sqrt3$, $f = 0$.', why: 'First factor of the first equation.' },
        { do: 'Case $\\lambda = y$: $x^2 = 4y^2$, then $6y^2 = 6$, $y = \\pm1$, $x = \\pm 2$. $f = 4y$: $4$ at $(\\pm2, 1)$ and $-4$ at $(\\pm2, -1)$.', why: 'Second factor; substitute into the constraint.' },
        { do: 'Compare $0, 4, -4$ on the closed bounded ellipse.', why: 'Extreme Value Theorem.' },
      ],
      commonMistakes: ['Cancelling $x$ in the first equation and losing $(0, \\pm\\sqrt3)$ (harmless here for the max, but a wrong habit).', 'Writing $\\nabla f = \\langle 2xy, 2x\\rangle$.'],
      finalAnswer: 'Maximum $4$ at $(\\pm2, 1)$; minimum $-4$ at $(\\pm 2, -1)$.',
      check: { kind: 'number', expected: 4, tolerance: 1e-6 },
      references: ['14.8/method', '14.8/common-mistakes'],
    },
    {
      id: '14.8-E6',
      difficulty: 'intermediate',
      type: 'application',
      statement: 'A rectangular paddock of area $600\\text{ m}^2$ is fenced and then divided into three equal pens by two internal fences parallel to one pair of sides. Minimize the total fence length.',
      hints: ['If the internal fences have length $y$ and the other sides have length $x$, the fence length is $2x + 4y$.', 'Constraint $xy = 600$.'],
      solutionSteps: [
        { do: 'Minimize $L = 2x + 4y$ subject to $xy = 600$, $x, y > 0$. System: $2 = \\lambda y$, $4 = \\lambda x$.', why: 'Two sides of length $x$; two outer and two inner fences of length $y$.' },
        { do: 'Divide: $x/y = 2$, so $x = 2y$, $2y^2 = 600$, $y = 10\\sqrt3$, $x = 20\\sqrt3$.', why: 'Both sides are nonzero.' },
        { do: '$L = 40\\sqrt3 + 40\\sqrt3 = 80\\sqrt3 \\approx 138.56$ m. It is a minimum because $L \\to \\infty$ as $x \\to 0^+$ or $x \\to \\infty$ along $xy = 600$.', why: 'Existence argument on an unbounded constraint.' },
      ],
      commonMistakes: ['Counting only one internal fence.', 'Assuming the optimal paddock is square.'],
      finalAnswer: '$x = 20\\sqrt3$ m, $y = 10\\sqrt3$ m, minimal length $80\\sqrt3 \\approx 138.56$ m.',
      check: { kind: 'number', expected: 138.564, tolerance: 0.01 },
      references: ['14.8/examples', '14.8/necessary-not-sufficient'],
    },
    {
      id: '14.8-E7',
      difficulty: 'intermediate',
      type: 'multi-concept',
      statement: 'Find the absolute maximum and minimum of $f(x,y) = 2x^2 + y^2 - y$ on the closed disk $x^2 + y^2 \\le 1$. Enter the absolute maximum.',
      hints: ['Interior: solve $\\nabla f = \\mathbf{0}$.', 'Boundary: $4x = 2\\lambda x$, $2y - 1 = 2\\lambda y$.'],
      solutionSteps: [
        { do: 'Interior: $4x = 0$, $2y - 1 = 0$: $(0, \\tfrac12)$, $f = -\\tfrac14$.', why: 'Interior extrema are critical points (14.7).' },
        { do: 'Boundary: $2x(2 - \\lambda) = 0$. Case $x = 0$: $(0, \\pm1)$, $f(0,1) = 0$, $f(0,-1) = 2$.', why: 'Factor the first equation.' },
        { do: 'Case $\\lambda = 2$: $2y - 1 = 4y$, $y = -\\tfrac12$, $x^2 = \\tfrac34$, $f = \\tfrac32 + \\tfrac14 + \\tfrac12 = \\tfrac94$.', why: 'Second factor, finished with the constraint.' },
        { do: 'Compare $-\\tfrac14, 0, 2, \\tfrac94$.', why: 'EVT on the closed bounded disk.' },
      ],
      commonMistakes: ['Skipping the interior and reporting $0$ as the minimum.', 'Using Lagrange multipliers on the inequality $x^2 + y^2 \\le 1$ directly.'],
      finalAnswer: 'Max $\\tfrac94$ at $(\\pm\\tfrac{\\sqrt3}{2}, -\\tfrac12)$; min $-\\tfrac14$ at $(0, \\tfrac12)$.',
      check: { kind: 'number', expected: 2.25, tolerance: 1e-6 },
      references: ['14.8/examples', '14.8/common-mistakes'],
    },
    {
      id: '14.8-E8',
      difficulty: 'intermediate',
      type: 'computational',
      statement: 'Find the maximum of $f(x,y,z) = x + 2y + 2z$ on the sphere $x^2 + y^2 + z^2 = 9$.',
      hints: ['$1 = 2\\lambda x$, $2 = 2\\lambda y$, $2 = 2\\lambda z$.'],
      solutionSteps: [
        { do: '$\\lambda \\neq 0$, so $x = \\dfrac{1}{2\\lambda}$, $y = z = \\dfrac{1}{\\lambda}$, i.e. $\\langle x,y,z\\rangle$ is a multiple of $\\langle 1,2,2\\rangle$.', why: 'Each equation solved for its variable.' },
        { do: 'Sphere: $\\dfrac{1}{4\\lambda^2}(1 + 4 + 4) = 9$, $\\lambda = \\pm\\tfrac12$. Points $\\pm(1,2,2)$, values $\\pm 9$.', why: 'Substitute.' },
        { do: 'Max $9$ (sphere is closed and bounded).', why: 'EVT; also Cauchy–Schwarz: $|\\langle 1,2,2\\rangle\\cdot\\mathbf{x}| \\le 3\\cdot 3$.' },
      ],
      commonMistakes: ['Answering $\\sqrt{9}$ or $3$ (the norm of the coefficient vector) instead of $3\\cdot 3$.'],
      finalAnswer: 'Maximum $9$ at $(1,2,2)$.',
      check: { kind: 'number', expected: 9, tolerance: 1e-6 },
      references: ['14.8/method', '14.8/justification'],
    },
    {
      id: '14.8-E9',
      difficulty: 'intermediate',
      type: 'conceptual',
      statement: 'For a certain problem, the maximum of $f$ subject to $g = 10$ is $50$, attained at a regular point with multiplier $\\lambda = 3$, and the optimizer depends differentiably on the level. Estimate the maximum of $f$ subject to $g = 10.2$.',
      hints: ['$dM/dk = \\lambda$.'],
      solutionSteps: [
        { do: '$M(10.2) \\approx M(10) + \\lambda\\cdot 0.2 = 50 + 0.6$.', why: 'Linear approximation of $M$ using $M\'(10) = \\lambda = 3$.' },
      ],
      commonMistakes: ['Computing $50\\cdot 3$ or $50 + 3$.', 'Using $\\Delta k = 10.2$ instead of $0.2$.'],
      finalAnswer: 'About $50.6$.',
      check: { kind: 'number', expected: 50.6, tolerance: 1e-6 },
      references: ['14.8/lambda-meaning'],
    },
    {
      id: '14.8-E10',
      difficulty: 'advanced',
      type: 'proof',
      statement: 'Use Lagrange multipliers to prove the AM–GM inequality for three numbers: if $x, y, z \\ge 0$ then $\\sqrt[3]{xyz} \\le \\dfrac{x + y + z}{3}$. (Maximize $xyz$ subject to $x + y + z = S$ with $S > 0$.)',
      hints: ['The set $x + y + z = S$, $x, y, z \\ge 0$ is a closed bounded triangle.', 'On its edges $xyz = 0$.', 'Interior system: $yz = xz = xy = \\lambda$.'],
      solutionSteps: [
        { do: 'The triangle $T = \\{x + y + z = S,\\ x,y,z \\ge 0\\}$ is closed and bounded, so $xyz$ has a maximum on $T$.', why: 'Extreme Value Theorem.' },
        { do: 'On the edges of $T$ one variable is $0$ and $xyz = 0$, while at $(S/3, S/3, S/3)$ it is positive; so the max is at a point with $x, y, z > 0$.', why: 'Edges must be checked separately because Lagrange applies only to the relative interior.' },
        { do: 'There $yz = \\lambda$, $xz = \\lambda$, $xy = \\lambda$. From $yz = xz$ and $z > 0$: $x = y$; similarly $y = z$. So $x = y = z = S/3$ and the maximum is $(S/3)^3$.', why: 'Gradient $\\langle 1,1,1\\rangle$ of the constraint is never zero.' },
        { do: 'Hence $xyz \\le \\left(\\frac{x + y + z}{3}\\right)^3$ for all nonnegative $x, y, z$; take cube roots.', why: 'Apply the result with $S = x + y + z$ (the case $S = 0$ is trivial).' },
      ],
      commonMistakes: ['Ignoring the edges where some variable is zero.', 'Assuming $x = y = z$ by symmetry without proof.'],
      finalAnswer: 'Max of $xyz$ on $x + y + z = S$ is $(S/3)^3$, which is AM–GM.',
      check: { kind: 'self' },
      references: ['14.8/method', '14.8/necessary-not-sufficient'],
    },
    {
      id: '14.8-E11',
      difficulty: 'advanced',
      type: 'geometric',
      statement: 'The equation $x^2 + xy + y^2 = 3$ describes a tilted ellipse. Find its points nearest to and farthest from the origin. Enter the largest distance.',
      hints: ['Optimize $f = x^2 + y^2$.', 'System: $2x = \\lambda(2x + y)$, $2y = \\lambda(x + 2y)$. Subtract them.'],
      solutionSteps: [
        { do: 'Subtracting: $2(x - y) = \\lambda(x - y)$, so $x = y$ or $\\lambda = 2$.', why: 'Factor, do not divide.' },
        { do: '$x = y$: $3x^2 = 3$, points $\\pm(1,1)$, $f = 2$.', why: 'Constraint.' },
        { do: '$\\lambda = 2$: $2x = 4x + 2y$ gives $y = -x$, then $x^2 = 3$, points $\\pm(\\sqrt3, -\\sqrt3)$, $f = 6$.', why: 'Constraint.' },
        { do: 'Nearest distance $\\sqrt2$, farthest $\\sqrt6$; these are the semi-axes, lying along $y = \\pm x$.', why: 'Closed bounded curve; the axes of a conic are where the circle centered at its center touches it.' },
      ],
      commonMistakes: ['Reporting $6$ (the squared distance).', 'Assuming the axes are the coordinate axes.'],
      finalAnswer: 'Nearest $\\pm(1,1)$ at distance $\\sqrt2$; farthest $\\pm(\\sqrt3, -\\sqrt3)$ at distance $\\sqrt6 \\approx 2.449$.',
      check: { kind: 'number', expected: 2.449489743, tolerance: 0.001 },
      references: ['14.8/geometric-idea', '14.8/examples'],
    },
    {
      id: '14.8-E12',
      difficulty: 'advanced',
      type: 'computational',
      statement: 'Find the highest point (largest $z$) on the curve where the plane $x + 2y + z = 6$ meets the cylinder $x^2 + y^2 = 5$. Enter that largest $z$.',
      hints: ['$\\nabla z = \\langle 0,0,1\\rangle = \\lambda\\langle 1,2,1\\rangle + \\mu\\langle 2x, 2y, 0\\rangle$.'],
      solutionSteps: [
        { do: 'Components: $0 = \\lambda + 2\\mu x$, $0 = 2\\lambda + 2\\mu y$, $1 = \\lambda$.', why: 'Two constraints, two multipliers; the normals are never parallel (one is horizontal, the other is not).' },
        { do: '$\\lambda = 1$, so $\\mu x = -\\tfrac12$, $\\mu y = -1$, giving $y = 2x$.', why: '$\\mu \\neq 0$, so we may divide.' },
        { do: '$5x^2 = 5$: $(1, 2, 1)$ and $(-1, -2, 11)$ using $z = 6 - x - 2y$.', why: 'Constraints.' },
        { do: 'The curve is a closed bounded ellipse; max $z = 11$, min $z = 1$.', why: 'EVT.' },
      ],
      commonMistakes: ['Using one multiplier for two constraints.', 'Sign error in $z = 6 - x - 2y$.'],
      finalAnswer: 'Highest point $(-1, -2, 11)$, so $z = 11$.',
      check: { kind: 'number', expected: 11, tolerance: 1e-6 },
      references: ['14.8/two-constraints'],
    },
    {
      id: '14.8-E13',
      difficulty: 'advanced',
      type: 'application',
      statement: 'A consumer has utility $U = xy^2$, prices $1$ for good A and $2$ for good B, and income $60$. Find the optimal bundle and the marginal utility of money $\\lambda$. Enter $\\lambda$.',
      hints: ['$y^2 = \\lambda$ and $2xy = 2\\lambda$.'],
      solutionSteps: [
        { do: 'Maximize $xy^2$ subject to $x + 2y = 60$, $x, y \\ge 0$. System: $y^2 = \\lambda$, $2xy = 2\\lambda$.', why: 'Lagrange condition.' },
        { do: 'Endpoints of the budget segment give $U = 0$. For $y > 0$: $xy = y^2$, so $x = y$, $3y = 60$, $x = y = 20$, $U = 8000$.', why: 'Compare with the endpoints of the closed bounded budget segment.' },
        { do: '$\\lambda = y^2 = 400$: one more unit of income raises maximal utility by about $400$.', why: '$dM/dk = \\lambda$. Check: for income $B$ the same algebra gives $x = y = B/3$, $M = B^3/27$, $M\'(60) = 3600/9 = 400$.' },
      ],
      commonMistakes: ['Dropping the factor 2 in $U_y = 2xy$.', 'Interpreting $\\lambda$ as a price.'],
      finalAnswer: '$x = y = 20$, $U = 8000$, $\\lambda = 400$.',
      check: { kind: 'number', expected: 400, tolerance: 1e-6 },
      references: ['14.8/lambda-meaning'],
    },
    {
      id: '14.8-E14',
      difficulty: 'challenging',
      type: 'proof',
      statement: 'Let $Q(x,y) = ax^2 + 2bxy + cy^2$ and $A = \\begin{pmatrix} a & b \\\\ b & c \\end{pmatrix}$. Prove that the maximum and minimum of $Q$ on the unit circle $x^2 + y^2 = 1$ are the largest and smallest eigenvalues of $A$, namely $\\dfrac{a + c}{2} \\pm \\sqrt{\\left(\\dfrac{a - c}{2}\\right)^2 + b^2}$.',
      hints: ['$\\nabla Q = 2A\\mathbf{x}$.', 'At a solution, compute $Q(\\mathbf{x}) = \\mathbf{x}\\cdot A\\mathbf{x}$.'],
      solutionSteps: [
        { do: 'The unit circle is closed and bounded and $\\nabla g = 2\\mathbf{x} \\neq \\mathbf{0}$ on it, so the extremes exist and satisfy $\\nabla Q = \\lambda\\nabla g$.', why: 'EVT and Lagrange\'s Theorem.' },
        { do: '$\\nabla Q = \\langle 2ax + 2by, 2bx + 2cy\\rangle = 2A\\mathbf{x}$, so the system is $A\\mathbf{x} = \\lambda\\mathbf{x}$, $|\\mathbf{x}| = 1$: $\\lambda$ is an eigenvalue and $\\mathbf{x}$ a unit eigenvector.', why: 'Compute the gradient.' },
        { do: 'At such a point $Q(\\mathbf{x}) = \\mathbf{x}\\cdot A\\mathbf{x} = \\lambda|\\mathbf{x}|^2 = \\lambda$.', why: 'So candidate values are exactly the eigenvalues.' },
        { do: 'Eigenvalues: $\\det(A - \\lambda I) = \\lambda^2 - (a + c)\\lambda + ac - b^2 = 0$, roots $\\frac{a + c}{2} \\pm \\sqrt{\\left(\\frac{a - c}{2}\\right)^2 + b^2}$ (real, since the discriminant is $(a-c)^2 + 4b^2 \\ge 0$).', why: 'Quadratic formula. The max of $Q$ is the larger, the min the smaller.' },
      ],
      commonMistakes: ['Forgetting that $\\lambda$ is also the value of $Q$, and re-evaluating at messy points.', 'Missing the factor 2 in $2bxy$ when forming $A$.'],
      finalAnswer: 'Max and min of $Q$ on the unit circle are $\\frac{a + c}{2} \\pm \\sqrt{\\left(\\frac{a - c}{2}\\right)^2 + b^2}$, the eigenvalues of $A$.',
      check: { kind: 'self' },
      references: ['14.8/connections', '14.8/method'],
    },
    {
      id: '14.8-E15',
      difficulty: 'challenging',
      type: 'multi-concept',
      statement: 'For $s > 0$ let $M(s)$ be the maximum of $f = x + y$ subject to $x^2 + y^2 = s$. Find the multiplier $\\lambda$ at the maximizer as a function of $s$, and verify that $M\'(s) = \\lambda$. Enter $\\lambda(s)$.',
      hints: ['The maximizer is $x = y = \\sqrt{s/2}$.', '$1 = 2\\lambda x$.'],
      solutionSteps: [
        { do: 'System $1 = 2\\lambda x$, $1 = 2\\lambda y$ gives $x = y$; constraint $2x^2 = s$; the maximizer is $x = y = \\sqrt{s/2}$.', why: 'The positive root gives the larger value.' },
        { do: '$\\lambda = \\dfrac{1}{2x} = \\dfrac{1}{2\\sqrt{s/2}} = \\dfrac{1}{\\sqrt{2s}}$.', why: 'From $1 = 2\\lambda x$.' },
        { do: '$M(s) = 2\\sqrt{s/2} = \\sqrt{2s}$, so $M\'(s) = \\dfrac{2}{2\\sqrt{2s}} = \\dfrac{1}{\\sqrt{2s}} = \\lambda$.', why: 'Chain rule for $\\sqrt{2s}$; confirms the sensitivity theorem, whose differentiability assumption holds here since $x(s) = \\sqrt{s/2}$ is differentiable for $s > 0$.' },
      ],
      commonMistakes: ['Differentiating with respect to the radius $\\sqrt{s}$ instead of the level $s$; then the result is off by the factor $2\\sqrt{s}$.'],
      finalAnswer: '$\\lambda(s) = 1/\\sqrt{2s} = M\'(s)$, with $M(s) = \\sqrt{2s}$.',
      check: { kind: 'expression', expected: '1/sqrt(2s)', variables: ['s'], domainHint: { min: 0.5, max: 5 } },
      references: ['14.8/lambda-meaning'],
    },
    {
      id: '14.8-E16',
      difficulty: 'challenging',
      type: 'proof',
      statement: 'Light travels from a point at height $a$ above a flat interface to a point at depth $b$ below it, with speeds $v_1$ above and $v_2$ below. The horizontal distance covered above the interface is $p$, below it $q$, with $p + q = d$ fixed. Minimizing the travel time $T(p,q) = \\dfrac{\\sqrt{a^2 + p^2}}{v_1} + \\dfrac{\\sqrt{b^2 + q^2}}{v_2}$ subject to $p + q = d$, derive Snell\'s law $\\dfrac{\\sin\\theta_1}{v_1} = \\dfrac{\\sin\\theta_2}{v_2}$, where $\\theta_1, \\theta_2$ are the angles from the vertical.',
      hints: ['$\\nabla(p + q) = \\langle 1, 1\\rangle$.', '$\\sin\\theta_1 = p/\\sqrt{a^2 + p^2}$.'],
      solutionSteps: [
        { do: 'Existence: the feasible set $p + q = d$ with $p, q \\ge 0$ (an optimal ray never goes past either endpoint horizontally) is a closed bounded segment, and $T$ is continuous, so a minimum exists. At an endpoint, say $p = 0$, we have $T_p = 0 < T_q$, so moving along the constraint in the direction $\\langle 1, -1\\rangle$ changes $T$ at the rate $T_p - T_q < 0$: $T$ decreases, and the endpoint is not the minimum (similarly at $q = 0$). So the minimum is interior when $d > 0$.', why: 'EVT gives existence; the directional derivative along the constraint excludes the endpoints, where Lagrange does not apply.' },
        { do: 'Lagrange: $T_p = \\dfrac{p}{v_1\\sqrt{a^2 + p^2}} = \\lambda$ and $T_q = \\dfrac{q}{v_2\\sqrt{b^2 + q^2}} = \\lambda$.', why: '$\\nabla g = \\langle 1,1\\rangle$ is never zero.' },
        { do: 'Identify $\\dfrac{p}{\\sqrt{a^2 + p^2}} = \\sin\\theta_1$ and $\\dfrac{q}{\\sqrt{b^2 + q^2}} = \\sin\\theta_2$; hence $\\dfrac{\\sin\\theta_1}{v_1} = \\lambda = \\dfrac{\\sin\\theta_2}{v_2}$.', why: 'Opposite over hypotenuse in each right triangle.' },
      ],
      commonMistakes: ['Measuring angles from the interface instead of the normal (gives cosines).', 'Writing the time as distance times speed.'],
      finalAnswer: 'At the time-minimizing path, $\\sin\\theta_1/v_1 = \\sin\\theta_2/v_2$ (Snell\'s law); $\\lambda$ is this common value.',
      check: { kind: 'self' },
      references: ['14.8/method', '14.8/connections'],
    },
    {
      id: '14.8-E17',
      difficulty: 'challenging',
      type: 'conceptual',
      statement: 'A student describes the unit circle by $g(x,y) = (x^2 + y^2 - 1)^2 = 0$ and tries to find the extreme values of $f = x + y$ with Lagrange multipliers. Show that the system has no solution, explain what went wrong, and fix it.',
      hints: ['Compute $\\nabla g$ on the circle.'],
      solutionSteps: [
        { do: '$\\nabla g = 2(x^2 + y^2 - 1)\\langle 2x, 2y\\rangle$, which is $\\mathbf{0}$ at every point of the circle.', why: 'Chain Rule; the factor $x^2 + y^2 - 1$ vanishes on the constraint.' },
        { do: 'The system becomes $\\langle 1, 1\\rangle = \\lambda\\langle 0,0\\rangle$: impossible. No candidates.', why: 'Every point of the constraint is singular for this $g$.' },
        { do: 'Lagrange\'s Theorem requires $\\nabla g \\neq \\mathbf{0}$; that hypothesis fails everywhere, so the theorem says nothing. Using $g = x^2 + y^2$, $k = 1$ instead (gradient nonzero on the circle) gives $x = y = \\pm\\tfrac{1}{\\sqrt2}$, max $\\sqrt2$, min $-\\sqrt2$.', why: 'Regularity depends on the defining function, not only on the set.' },
      ],
      commonMistakes: ['Concluding that $f$ has no extremes on the circle (the EVT guarantees them).', 'Believing regularity is a property of the curve alone.'],
      finalAnswer: 'With $g = (x^2 + y^2 - 1)^2$ every point is singular, so no solutions; with $g = x^2 + y^2$ the extremes are $\\pm\\sqrt2$.',
      check: { kind: 'self' },
      references: ['14.8/regularity', '14.8/justification'],
    },
  ],
};
