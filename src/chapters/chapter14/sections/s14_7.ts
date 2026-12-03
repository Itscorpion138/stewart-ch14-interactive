import type { Section } from '../../../types/content';

/**
 * Section 14.7 — Maximum and Minimum Values.
 * All critical points, classifications, and numerical answers below were verified with sympy.
 */
export const section: Section = {
  id: '14.7',
  title: 'Maximum and Minimum Values',
  summary: `Where does a function of two variables reach a peak, a pit, or a mountain pass? We define local and absolute extrema, prove that a smooth local extremum forces $\\nabla f = \\mathbf{0}$, and see why the converse fails (saddle points). The Second Derivatives Test is derived from the second-order Taylor approximation by completing the square in a quadratic form, with an honest account of what continuity of the second partials buys us. We then find absolute extrema on closed bounded sets and apply everything to distances, boxes, and the least-squares line.`,
  prerequisites: [
    `Partial derivatives and higher partials, Clairaut's Theorem (14.3)`,
    `Tangent planes and differentiability (14.4)`,
    `The Chain Rule for $g(t) = f(a+th,\\,b+tk)$ (14.5)`,
    `The gradient and directional derivatives (14.6)`,
    `Single-variable Fermat's Theorem, the Second Derivative Test, Taylor's formula with remainder`,
  ],
  objectives: [
    `State and prove the two-variable analogue of Fermat's Theorem.`,
    `Find critical points, including those where a partial derivative does not exist.`,
    `Recognize saddle points and explain why a critical point need not be an extremum.`,
    `Prove the classification of the quadratic form $Ah^2 + 2Bhk + Ck^2$ and use it to justify the Second Derivatives Test.`,
    `Apply the closed-set method to find absolute extrema on a closed bounded region.`,
    `Model and solve optimization problems: distances, boxes, least-squares fitting.`,
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: 'intro',
      title: 'Peaks, pits, and passes',
      blocks: [
        {
          kind: 'p',
          text: `Imagine walking over a landscape whose height above the point $(x,y)$ is $f(x,y)$. Three kinds of special places stand out: a **summit**, where every step goes downhill; a **basin**, where every step goes uphill; and a **mountain pass**, where the ground is level but some directions climb while others descend. At all three the tangent plane is horizontal, yet only the first two are extreme values. Learning to tell them apart, and learning where else to look for extremes, is the subject of this section.`,
        },
        {
          kind: 'p',
          text: `Why care? Almost every quantitative decision is an optimization: minimize cost, maximize volume, find the closest point, choose the line that best fits data. With one input variable you set $f'(x) = 0$ and checked $f''$. With two inputs there are infinitely many directions to move in, so both the search for candidates and the test that classifies them must account for every direction at once.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'optimization',
            caption: `The surface $z = x^3 - 3x + y^2$ with its contour map. Find the two points where the tangent plane is horizontal. At $(1,0)$ the contours form closed ovals (a basin); at $(-1,0)$ they cross in an X (a pass). Drag the point around each and watch the sign of $f - f(a,b)$.`,
            config: { f: 'x^3 - 3x + y^2', range: 2.5, a: 1, b: 0, presets: ['x^3 - 3x + y^2', 'x^2 - y^2', 'x y', 'x^3 - 3x y^2'] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'local-extrema',
      title: 'Local and absolute extrema; the gradient vanishes at a smooth extremum',
      blocks: [
        {
          kind: 'definition',
          title: 'Local maximum and local minimum',
          id: 'def-local-extrema',
          body: [
            {
              kind: 'p',
              text: `A function $f$ of two variables has a **local maximum** at $(a,b)$ if there is a disk $B$ centered at $(a,b)$ such that $f(x,y) \\le f(a,b)$ for every $(x,y)$ in $B$ (and in the domain of $f$). The number $f(a,b)$ is a **local maximum value**. Reversing the inequality, $f(x,y) \\ge f(a,b)$ near $(a,b)$, defines a **local minimum**.`,
            },
            {
              kind: 'p',
              text: `If the inequality holds for **all** $(x,y)$ in the domain $D$, the extremum is **absolute** (global) on $D$.`,
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why "a disk around the point"?',
          body: [
            {
              kind: 'p',
              text: `A local extremum is a comparison with *nearby* points only. In one variable "nearby" meant an open interval; in the plane the natural analogue is an open disk, because it contains points in every direction. If we only compared along the $x$-axis and $y$-axis, the function $x^2 + y^2 - 3xy$ would look like a minimum at the origin (it equals $x^2$ and $y^2$ there) even though it is negative along the line $y = x$, where it equals $-x^2$.`,
            },
          ],
        },
        {
          kind: 'theorem',
          title: 'Theorem (Fermat analogue)',
          id: 'thm-fermat-2d',
          body: [
            {
              kind: 'p',
              text: `If $f$ has a local maximum or local minimum at an interior point $(a,b)$ of its domain and the first-order partial derivatives exist there, then $f_x(a,b) = 0$ and $f_y(a,b) = 0$. Equivalently, $\\nabla f(a,b) = \\mathbf{0}$.`,
            },
          ],
        },
        {
          kind: 'proof',
          of: 'Fermat analogue for functions of two variables',
          theoremId: 'thm-fermat-2d',
          assumptions: [
            `$f$ has a local maximum or minimum at $(a,b)$, an interior point of the domain.`,
            `$f_x(a,b)$ and $f_y(a,b)$ exist.`,
          ],
          strategy: `Freeze one variable to get a single-variable function that inherits the extremum, then apply single-variable Fermat. Partial derivatives are exactly the derivatives of these frozen functions.`,
          steps: [
            {
              claim: `Define $g(x) = f(x, b)$. Then $g'(a)$ exists and $g'(a) = f_x(a,b)$.`,
              justification: `By the definition of the partial derivative, $f_x(a,b) = \\lim_{h\\to 0} \\frac{f(a+h,b)-f(a,b)}{h} = \\lim_{h\\to0}\\frac{g(a+h)-g(a)}{h} = g'(a)$; this limit exists by hypothesis.`,
              uses: ['definition of partial derivative'],
            },
            {
              claim: `$g$ has a local extremum (of the same kind) at $x = a$.`,
              justification: `Suppose $f(x,y) \\le f(a,b)$ on a disk of radius $r$ about $(a,b)$. For $|x - a| < r$ the point $(x,b)$ lies in that disk, so $g(x) = f(x,b) \\le f(a,b) = g(a)$. The minimum case is identical with the inequality reversed.`,
              uses: ['definition of local extremum'],
            },
            {
              claim: `$f_x(a,b) = g'(a) = 0$.`,
              justification: `$g$ is a function of one variable with a local extremum at the interior point $a$ and $g'(a)$ exists, so single-variable Fermat's Theorem gives $g'(a)=0$.`,
              uses: ["Fermat's Theorem (one variable)"],
            },
            {
              claim: `$f_y(a,b) = 0$.`,
              justification: `Repeat the argument with $G(y) = f(a,y)$, which has a local extremum at $y = b$ and satisfies $G'(b) = f_y(a,b)$.`,
            },
          ],
          conclusion: `Both first partials vanish, so $\\nabla f(a,b) = \\mathbf{0}$; geometrically, if the tangent plane exists it is $z = f(a,b)$, horizontal.`,
          ifAssumptionFails: `If the partials need not exist, the conclusion can fail: $f(x,y) = \\sqrt{x^2+y^2}$ has an absolute minimum at the origin, but $f(x,0) = |x|$ is not differentiable at $0$, so $f_x(0,0)$ does not exist. If $(a,b)$ is not interior (a boundary point of the domain), a frozen function can be extreme at an endpoint where its derivative is not zero: $f(x,y) = x$ on the square $[0,1]^2$ has its minimum along the edge $x=0$, where $f_x = 1$.`,
        },
        {
          kind: 'note',
          title: 'The converse is false',
          body: [
            {
              kind: 'p',
              text: `The theorem says "extremum $\\Rightarrow$ gradient zero". It does **not** say "gradient zero $\\Rightarrow$ extremum". A horizontal tangent plane is necessary for a smooth interior extremum, never sufficient. Saddle points below are the counterexamples.`,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'critical-points',
      title: 'Critical points',
      blocks: [
        {
          kind: 'definition',
          title: 'Critical point',
          id: 'def-critical-point',
          body: [
            {
              kind: 'p',
              text: `An interior point $(a,b)$ of the domain of $f$ is a **critical point** (or stationary point when the gradient exists) if either $f_x(a,b) = 0$ and $f_y(a,b) = 0$, or at least one of $f_x(a,b)$, $f_y(a,b)$ does not exist.`,
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why include points where a partial fails to exist?',
          body: [
            {
              kind: 'p',
              text: `The Fermat analogue only speaks about points where the partials exist. A corner or cone tip, such as the bottom of $\\sqrt{x^2+y^2}$, can be an extremum without a gradient. By putting both kinds of points on the list, we get a complete statement: **every interior local extremum is a critical point**. Hunting for extrema thus reduces to hunting for critical points and then classifying them.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `Algebraically, finding the smooth critical points means solving the system $f_x = 0$, $f_y = 0$: two equations in two unknowns, usually nonlinear. A reliable strategy is to factor one equation, split into cases, and substitute each case into the other equation. Never divide by an expression that might be zero, since that silently discards solutions.`,
        },
        {
          kind: 'example',
          title: 'Example 1: critical points of $x^4 + y^4 + 4xy + 1$',
          problem: [
            { kind: 'p', text: `Find all critical points of $f(x,y) = x^4 + y^4 + 4xy + 1$.` },
          ],
          steps: [
            {
              do: `Compute $f_x = 4x^3 + 4y$ and $f_y = 4y^3 + 4x$.`,
              why: `$f$ is a polynomial, so both partials exist everywhere; the only critical points are where both vanish.`,
            },
            {
              do: `From $f_x = 0$: $y = -x^3$. Substitute into $f_y = 0$: $-4x^9 + 4x = 0$, that is, $x^9 - x = 0$.`,
              why: `Solving one equation for one variable and substituting reduces the system to a single equation in one unknown, with no loss of solutions because $y = -x^3$ is equivalent to $f_x = 0$.`,
            },
            {
              do: `Factor: $x(x^8 - 1) = x(x^4-1)(x^4+1) = 0$, so the real solutions are $x = 0, 1, -1$.`,
              why: `$x^4 + 1 > 0$ for real $x$, and $x^4 = 1$ has real roots $\\pm 1$ only.`,
            },
            {
              do: `Recover $y = -x^3$: the critical points are $(0,0)$, $(1,-1)$, $(-1,1)$.`,
              why: `Each $x$ gives exactly one $y$ via the relation found in step 2.`,
            },
          ],
          answer: `Critical points: $(0,0)$, $(1,-1)$, $(-1,1)$ with values $f = 1, -1, -1$.`,
          takeaway: `Substitution plus careful factoring finds every critical point; classification comes next (Example 3).`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'optimization',
            caption: `$f = x^4 + y^4 + 4xy + 1$. Locate the three critical points. Notice that the contours around $(1,-1)$ and $(-1,1)$ are closed loops, while at the origin a figure-eight level curve crosses itself. Read off the Hessian classification at each.`,
            config: { f: 'x^4 + y^4 + 4x y + 1', range: 2, a: 0, b: 0 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'saddle-points',
      title: 'Saddle points: level ground that is not an extremum',
      blocks: [
        {
          kind: 'definition',
          title: 'Saddle point',
          id: 'def-saddle',
          body: [
            {
              kind: 'p',
              text: `A critical point $(a,b)$ is a **saddle point** of $f$ if every disk centered at $(a,b)$ contains points where $f > f(a,b)$ and points where $f < f(a,b)$. Equivalently, a critical point that is neither a local maximum nor a local minimum.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `Three model saddles to keep in mind:`,
        },
        {
          kind: 'list',
          items: [
            `$f = x^2 - y^2$: $\\nabla f(0,0) = \\mathbf{0}$, but along the $x$-axis $f = x^2 > 0$ and along the $y$-axis $f = -y^2 < 0$. The graph is a hyperbolic paraboloid; contours are hyperbolas, and the level curve $f = 0$ is the pair of lines $y = \\pm x$.`,
            `$f = xy$: the same surface rotated by $45^\\circ$. Positive in the first and third quadrants, negative in the second and fourth. Note $f_{xx} = f_{yy} = 0$ here, so you cannot detect the saddle by looking only at the axis directions.`,
            `$f = x^3 - 3xy^2$ (the **monkey saddle**): along the ray at angle $\\theta$ it equals $r^3 \\cos 3\\theta$, so the sign alternates in six sectors: three "valleys" (two for the legs, one for a tail). All second partials vanish at the origin.`,
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'optimization',
            caption: `Start with $x^2 - y^2$, then switch to $x y$ and to the monkey saddle $x^3 - 3x y^2$. In each, circle the origin with the probe point and count how many times $f$ changes sign: twice up and twice down for the ordinary saddles, three times each for the monkey saddle. The classifier reports "inconclusive" ($D = 0$) for the monkey saddle; the sign pattern settles it.`,
            config: { f: 'x^2 - y^2', range: 1.5, a: 0, b: 0, presets: ['x^2 - y^2', 'x y', 'x^3 - 3x y^2'] },
          },
        },
        {
          kind: 'example',
          title: 'Example 2: the monkey saddle is not an extremum',
          problem: [
            { kind: 'p', text: `Show that $(0,0)$ is a critical point of $f(x,y) = x^3 - 3xy^2$ but not a local extremum.` },
          ],
          steps: [
            {
              do: `$f_x = 3x^2 - 3y^2$, $f_y = -6xy$; both are $0$ at $(0,0)$.`,
              why: `Polynomial partials exist everywhere, so the origin is a critical point by definition.`,
            },
            {
              do: `Restrict to the $x$-axis: $f(x,0) = x^3$, which is positive for $x>0$ and negative for $x<0$.`,
              why: `Every disk around the origin contains points $(x,0)$ with small positive and small negative $x$. One direction suffices to destroy both a max and a min.`,
            },
            {
              do: `Conclude: $f$ takes values above and below $f(0,0) = 0$ arbitrarily close to the origin.`,
              why: `That is precisely the definition of a saddle point.`,
            },
          ],
          answer: `$(0,0)$ is a critical point and a saddle point of the monkey saddle.`,
          takeaway: `To disprove an extremum, exhibit two paths into the point with opposite signs of $f - f(a,b)$; to prove one, you must control every direction at once.`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'quadratic-forms',
      title: 'Motivation: the quadratic approximation and its classification',
      blocks: [
        {
          kind: 'p',
          text: `Near a critical point the linear approximation is useless for classification: it is the constant $f(a,b)$. So, as in one variable, we go one order further. Write $A = f_{xx}(a,b)$, $B = f_{xy}(a,b)$, $C = f_{yy}(a,b)$. The second-order Taylor approximation at a critical point is`,
        },
        {
          kind: 'math',
          tex: 'f(a+h,\\,b+k) \\approx f(a,b) + \\tfrac12\\bigl(Ah^2 + 2Bhk + Ck^2\\bigr).',
          label: '(1)',
        },
        {
          kind: 'why',
          title: 'Where does (1) come from?',
          body: [
            {
              kind: 'p',
              text: `Fix a direction $(h,k)$ and put $g(t) = f(a+th, b+tk)$. By the Chain Rule, $g'(t) = f_x h + f_y k$ and, differentiating again (using Clairaut's Theorem to merge $f_{xy}$ and $f_{yx}$), $g''(t) = f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2$, all evaluated at $(a+th, b+tk)$. At $t=0$, $g'(0) = \\nabla f(a,b)\\cdot\\langle h,k\\rangle = 0$, and the one-variable Taylor polynomial $g(1) \\approx g(0) + g'(0) + \\tfrac12 g''(0)$ becomes (1). So the quadratic form is literally the second directional derivative in direction $(h,k)$, unscaled.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `Thus the question "does $f$ go up in every direction?" becomes, to second order, "is $Q(h,k) = Ah^2 + 2Bhk + Ck^2$ positive for every $(h,k) \\ne (0,0)$?" That is a pure algebra question, answered by completing the square.`,
        },
        {
          kind: 'definition',
          title: 'Definite and indefinite quadratic forms',
          id: 'def-quadratic-form',
          body: [
            {
              kind: 'p',
              text: `$Q(h,k) = Ah^2 + 2Bhk + Ck^2$ is **positive definite** if $Q(h,k) > 0$ for all $(h,k) \\ne (0,0)$, **negative definite** if $Q(h,k) < 0$ for all $(h,k)\\ne(0,0)$, and **indefinite** if it takes both positive and negative values.`,
            },
          ],
        },
        {
          kind: 'theorem',
          title: 'Lemma (classification of a quadratic form in two variables)',
          id: 'lem-quadratic-form',
          body: [
            {
              kind: 'p',
              text: `Let $D = AC - B^2$. (a) If $D > 0$ and $A > 0$, $Q$ is positive definite. (b) If $D > 0$ and $A < 0$, $Q$ is negative definite. (c) If $D < 0$, $Q$ is indefinite.`,
            },
          ],
        },
        {
          kind: 'proof',
          of: 'Classification of $Q(h,k) = Ah^2 + 2Bhk + Ck^2$',
          theoremId: 'lem-quadratic-form',
          assumptions: [`$A, B, C$ are real numbers and $D = AC - B^2$.`],
          strategy: `Multiply by $A$ and complete the square in $h$, so that $AQ$ becomes a sum of a perfect square and a multiple of $k^2$. The signs of $A$ and $D$ then decide everything. Treat $A = 0$ separately.`,
          steps: [
            {
              claim: `For every $(h,k)$: $\\; A\\,Q(h,k) = (Ah + Bk)^2 + (AC - B^2)k^2 = (Ah+Bk)^2 + D k^2.$`,
              justification: `Expand the right side: $A^2h^2 + 2ABhk + B^2k^2 + ACk^2 - B^2k^2 = A(Ah^2 + 2Bhk + Ck^2)$. This is an algebraic identity, valid for any real $A$.`,
              uses: ['completing the square'],
            },
            {
              claim: `If $D > 0$ then $A \\ne 0$, and $AQ(h,k) > 0$ for all $(h,k) \\ne (0,0)$.`,
              justification: `$D > 0$ means $AC > B^2 \\ge 0$, so $A \\ne 0$. Both terms in the identity are $\\ge 0$. If $k \\ne 0$, the term $Dk^2 > 0$. If $k = 0$, then $h \\ne 0$ and $(Ah)^2 > 0$ because $A \\ne 0$. Either way the sum is strictly positive.`,
            },
            {
              claim: `Cases (a) and (b): if $D > 0$, $Q$ has the sign of $A$ at every $(h,k) \\ne (0,0)$.`,
              justification: `Divide $AQ > 0$ by $A$: when $A > 0$, $Q > 0$ (positive definite); when $A < 0$, $Q < 0$ (negative definite).`,
            },
            {
              claim: `Case (c), $D<0$ and $A \\ne 0$: $Q$ takes both signs.`,
              justification: `Choose $(h,k) = (1,0)$: $Q = A$. Choose $(h,k) = (-B, A)$, which makes $Ah + Bk = 0$: then $AQ = DA^2$, so $Q = DA$, which has the sign opposite to $A$ because $D<0$. Two values of opposite sign.`,
            },
            {
              claim: `Case (c), $D<0$ and $A = 0$: $Q$ takes both signs.`,
              justification: `Now $D = -B^2 < 0$ forces $B \\ne 0$, and $Q(h,k) = k(2Bh + Ck)$. Put $k = 1$: $Q(h,1) = 2Bh + C$ is a non-constant linear function of $h$, so it is positive for some $h$ and negative for others.`,
            },
          ],
          conclusion: `$D>0$ makes $Q$ definite with the sign of $A$; $D<0$ makes $Q$ indefinite. (When $D>0$, $A$ and $C$ automatically share a sign, so "sign of $A$" could equally read "sign of $C$".)`,
          ifAssumptionFails: `When $D = 0$ the form is only semidefinite or zero: $Q = h^2$ is $\\ge 0$ but vanishes along the whole line $h = 0$. Then the quadratic approximation is silent in that direction and higher-order terms decide; see the $D=0$ examples in the next part.`,
        },
        {
          kind: 'p',
          text: `Geometrically: if $Q$ is positive definite, the graph of $z = Q(h,k)$ is an upward elliptic paraboloid and its level curves are ellipses; if indefinite, a hyperbolic paraboloid with hyperbolic level curves. The quadratic approximation (1) says $f$ looks like one of these near a critical point, as long as the form is not degenerate.`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'second-derivatives-test',
      title: 'The Second Derivatives Test',
      blocks: [
        {
          kind: 'theorem',
          title: 'Second Derivatives Test',
          id: 'thm-sdt',
          body: [
            {
              kind: 'p',
              text: `Suppose the second partial derivatives of $f$ are **continuous on a disk** centered at $(a,b)$ and $f_x(a,b) = f_y(a,b) = 0$. Let`,
            },
            { kind: 'math', tex: 'D = D(a,b) = f_{xx}(a,b)\\,f_{yy}(a,b) - \\bigl[f_{xy}(a,b)\\bigr]^2.' },
            {
              kind: 'list',
              items: [
                `If $D > 0$ and $f_{xx}(a,b) > 0$, then $f(a,b)$ is a local minimum.`,
                `If $D > 0$ and $f_{xx}(a,b) < 0$, then $f(a,b)$ is a local maximum.`,
                `If $D < 0$, then $(a,b)$ is a saddle point.`,
                `If $D = 0$, the test gives no information.`,
              ],
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why do we need continuity of the second partials?',
          body: [
            {
              kind: 'p',
              text: `The lemma classifies the quadratic form built from second partials at the single point $(a,b)$. But $f$ is not its quadratic approximation; the error must be controlled. Taylor's formula with remainder writes $f(a+h,b+k) - f(a,b)$ exactly as $\\tfrac12$ times the quadratic form evaluated at a nearby point $(\\xi,\\eta)$ on the segment, not at $(a,b)$. Continuity is what lets us say the form at $(\\xi,\\eta)$ has the same definiteness as the form at $(a,b)$.`,
            },
          ],
        },
        {
          kind: 'proof',
          of: 'Second Derivatives Test (proof sketch)',
          theoremId: 'thm-sdt',
          assumptions: [
            `$f_{xx}, f_{xy}, f_{yx}, f_{yy}$ are continuous on a disk $B$ about $(a,b)$.`,
            `$\\nabla f(a,b) = \\mathbf{0}$.`,
          ],
          strategy: `This is a sketch: the ingredients are fully standard, but we compress the bookkeeping. Reduce to one variable along each segment from $(a,b)$, use Taylor's formula with Lagrange remainder, and use continuity to transfer the sign information from $(a,b)$ to nearby points.`,
          steps: [
            {
              claim: `For $(a+h,b+k) \\in B$ there is $c \\in (0,1)$ with $f(a+h,b+k) - f(a,b) = \\tfrac12\\bigl(f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2\\bigr)\\big|_{(a+ch,\\,b+ck)}.$`,
              justification: `Let $g(t) = f(a+th,b+tk)$. Continuity of the second partials makes $g$ twice continuously differentiable (Chain Rule twice, with Clairaut to combine mixed partials). Single-variable Taylor with Lagrange remainder gives $g(1) = g(0) + g'(0) + \\tfrac12 g''(c)$, and $g'(0) = \\nabla f(a,b) \\cdot \\langle h,k\\rangle = 0$.`,
              uses: ['Chain Rule', "Clairaut's Theorem", "Taylor's formula with remainder"],
            },
            {
              claim: `If $D(a,b) > 0$ and $f_{xx}(a,b) > 0$, then on some smaller disk $B'$ both $D(x,y) > 0$ and $f_{xx}(x,y) > 0$.`,
              justification: `$D(x,y) = f_{xx}f_{yy} - f_{xy}^2$ is continuous (products and differences of continuous functions), and a continuous function that is positive at a point stays positive on a neighborhood of it.`,
              uses: ['sign preservation for continuous functions'],
            },
            {
              claim: `Hence for $(a+h,b+k) \\in B'$, $(h,k) \\ne (0,0)$: $f(a+h,b+k) > f(a,b)$, a strict local minimum.`,
              justification: `The point $(a+ch,b+ck)$ lies on the segment, hence in the disk $B'$. There the quadratic form has $D>0$ and leading coefficient $>0$, so by the Lemma it is positive definite, and step 1 makes the difference positive. The maximum case is symmetric (apply this to $-f$).`,
              uses: ['Lemma (classification of a quadratic form)'],
            },
            {
              claim: `If $D(a,b) < 0$, then $(a,b)$ is a saddle point.`,
              justification: `By the Lemma choose directions $u_1, u_2$ with $Q(u_1) > 0 > Q(u_2)$. Along $u_1$, $g_1(t) = f((a,b) + t u_1)$ has $g_1'(0) = 0$ and $g_1''(0) = Q(u_1) > 0$, so by the single-variable Second Derivative Test $g_1$ has a strict local minimum at $0$: $f$ rises along $u_1$. Likewise $f$ falls along $u_2$. Both happen in every disk around $(a,b)$.`,
              uses: ['Second Derivative Test (one variable)'],
            },
          ],
          conclusion: `With continuous second partials, the sign of $D$ (and of $f_{xx}$ when $D > 0$) determines the local behavior exactly as the quadratic approximation predicts. A fully rigorous version only adds care about the disk sizes.`,
          ifAssumptionFails: `When $D = 0$ the Lemma gives no definiteness, and step 3 cannot be run: the second-order term can vanish in some direction, leaving higher-order terms in charge. Without continuity of the second partials, step 2 fails, since the sign of $D$ at $(a,b)$ need not persist at the nearby point $(a+ch, b+ck)$ where the remainder is evaluated.`,
        },
        {
          kind: 'example',
          title: 'Example 3: classifying the critical points of $x^4 + y^4 + 4xy + 1$',
          problem: [{ kind: 'p', text: `Classify the critical points $(0,0)$, $(1,-1)$, $(-1,1)$ found in Example 1.` }],
          steps: [
            {
              do: `$f_{xx} = 12x^2$, $f_{yy} = 12y^2$, $f_{xy} = 4$, so $D(x,y) = 144x^2y^2 - 16$.`,
              why: `All second partials are polynomials, hence continuous everywhere: the hypotheses of the test hold at every point.`,
            },
            {
              do: `At $(0,0)$: $D = -16 < 0$, so the origin is a saddle point.`,
              why: `Case $D<0$ of the test. Check directly: $f(t,-t) = 2t^4 - 4t^2 + 1 < 1$ and $f(t,t) = 2t^4 + 4t^2 + 1 > 1$ for small $t \\ne 0$.`,
            },
            {
              do: `At $(1,-1)$ and $(-1,1)$: $D = 144 - 16 = 128 > 0$ and $f_{xx} = 12 > 0$, so both are local minima, with value $f = 1 + 1 - 4 + 1 = -1$.`,
              why: `Case $D>0$, $f_{xx}>0$ of the test.`,
            },
          ],
          answer: `Saddle at $(0,0)$; local minima $f(1,-1) = f(-1,1) = -1$.`,
          takeaway: `Because $f \\to \\infty$ as $|(x,y)| \\to \\infty$ (the quartic terms dominate), these local minima are in fact the absolute minimum.`,
        },
        {
          kind: 'example',
          title: 'Example 4: $x^3 - 3x + y^2$',
          problem: [{ kind: 'p', text: `Find and classify the critical points of $f(x,y) = x^3 - 3x + y^2$.` }],
          steps: [
            {
              do: `$f_x = 3x^2 - 3 = 0$ gives $x = \\pm 1$; $f_y = 2y = 0$ gives $y = 0$. Critical points $(1,0)$, $(-1,0)$.`,
              why: `The equations are uncoupled here, so each can be solved separately.`,
            },
            {
              do: `$f_{xx} = 6x$, $f_{yy} = 2$, $f_{xy} = 0$, so $D = 12x$.`,
              why: `Continuous second partials, as required by the test.`,
            },
            {
              do: `At $(1,0)$: $D = 12 > 0$, $f_{xx} = 6 > 0$: local minimum, $f(1,0) = -2$. At $(-1,0)$: $D = -12 < 0$: saddle.`,
              why: `Apply the cases of the Second Derivatives Test.`,
            },
            {
              do: `Note that $-2$ is not an absolute minimum: $f(x,0) = x^3 - 3x \\to -\\infty$ as $x \\to -\\infty$.`,
              why: `The test is local; it never certifies a global extremum on an unbounded domain.`,
            },
          ],
          answer: `Local minimum $-2$ at $(1,0)$; saddle point at $(-1,0)$; no absolute extrema.`,
        },
        {
          kind: 'heading',
          text: `When $D = 0$: the test is honestly silent`,
        },
        {
          kind: 'p',
          text: `Consider three functions, each with a critical point at the origin and all second partials zero there, so $D = 0$:`,
        },
        {
          kind: 'table',
          headers: ['Function', '$D(0,0)$', 'Actual behavior at $(0,0)$', 'Reason'],
          rows: [
            ['$x^4 + y^4$', '$0$', 'strict minimum', '$x^4+y^4 > 0$ for $(x,y)\\ne(0,0)$'],
            ['$-(x^4 + y^4)$', '$0$', 'strict maximum', 'negative of the previous'],
            ['$x^4 - y^4$', '$0$', 'saddle', '$t^4>0$ on the $x$-axis, $-t^4<0$ on the $y$-axis'],
          ],
          caption: 'Identical second-order data, three different answers: $D = 0$ cannot decide.',
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `Compare $x^4 + y^4$, $-(x^4+y^4)$ and $x^4 - y^4$ near the origin. All three are extremely flat there (the quadratic approximation is the zero form). Turn on the traces $x=0$ and $y=0$: the pictures differ only through the fourth-order terms.`,
            config: { f: 'x^4 - y^4', range: 1.2, presets: ['x^4 + y^4', '-(x^4 + y^4)', 'x^4 - y^4', 'x^2 + y^4', 'x^2 - y^4'] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'hessian',
      title: 'The Hessian matrix',
      blocks: [
        {
          kind: 'connection',
          title: 'Connection to linear algebra: eigenvalues of the Hessian',
          body: [
            {
              kind: 'p',
              text: `Collect the second partials into the symmetric **Hessian matrix** $H = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{xy} & f_{yy} \\end{pmatrix}$. Then $Q(h,k) = \\begin{pmatrix} h & k \\end{pmatrix} H \\begin{pmatrix} h \\\\ k \\end{pmatrix}$ and $D = \\det H$.`,
            },
            {
              kind: 'p',
              text: `A real symmetric matrix has real eigenvalues $\\lambda_1, \\lambda_2$ with orthogonal eigenvectors (spectral theorem). In eigenvector coordinates $Q = \\lambda_1 u^2 + \\lambda_2 v^2$. Since $\\det H = \\lambda_1\\lambda_2$ and $\\operatorname{tr} H = \\lambda_1 + \\lambda_2 = f_{xx} + f_{yy}$:`,
            },
            {
              kind: 'list',
              items: [
                `$D > 0$: eigenvalues share a sign; that common sign is the sign of $f_{xx}$ (because $f_{xx}$ and $f_{yy}$ share it, so the trace does). Both positive: minimum; both negative: maximum.`,
                `$D < 0$: eigenvalues of opposite sign: the eigenvectors are the directions of steepest upward and downward curvature at the saddle.`,
                `$D = 0$: some eigenvalue is $0$, a flat direction the quadratic cannot see.`,
              ],
            },
            {
              kind: 'p',
              text: `This is the version that generalizes to $n$ variables: a critical point with continuous second partials is a local min if all Hessian eigenvalues are positive, a local max if all are negative, and a saddle if there are eigenvalues of both signs. The determinant alone no longer suffices once $n \\ge 3$.`,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'numerical-methods',
      title: 'Locating critical points numerically',
      blocks: [
        {
          kind: 'p',
          text: `The system $\\nabla f = \\mathbf{0}$ is rarely solvable by hand. Two standard numerical ideas both extend single-variable tools:`,
        },
        {
          kind: 'list',
          items: [
            `**Gradient descent.** Since $-\\nabla f$ points in the direction of fastest decrease (14.6), iterate $\\mathbf{x}_{n+1} = \\mathbf{x}_n - s\\,\\nabla f(\\mathbf{x}_n)$ with a small step size $s>0$. It reliably moves downhill, but only toward a local minimum (never a max or a saddle, except by bad luck), it can be slow in long narrow valleys, and too large a step makes it overshoot and diverge.`,
            `**Newton's method.** Apply single-variable Newton to the vector equation $\\nabla f = \\mathbf{0}$, replacing the derivative by the Hessian: $\\mathbf{x}_{n+1} = \\mathbf{x}_n - H(\\mathbf{x}_n)^{-1}\\nabla f(\\mathbf{x}_n)$. Near a critical point with $\\det H \\ne 0$ convergence is extremely fast (the number of correct digits roughly doubles each step), but it converges to any kind of critical point, saddles included, and from a poor start it can wander off or fail when $H$ is singular.`,
          ],
        },
        {
          kind: 'p',
          text: `For $f = x^4 + y^4 + 4xy + 1$, Newton's method from $(1.2, -0.9)$ produces approximately $(1.0377, -1.0271)$, $(1.0017, -1.0013)$, $(1.000004, -1.000003)$: rapid convergence to the minimum $(1,-1)$. From $(1, 0)$ it produces $(0,2)$, $(16, 0)$, $(0, 8192)$, ...: divergence. The starting point matters, and whatever a numerical method returns must still be classified with the Second Derivatives Test.`,
        },
        {
          kind: 'why',
          title: "Why Newton's step uses the Hessian",
          body: [
            {
              kind: 'p',
              text: `The linear approximation of the vector field $\\nabla f$ near $\\mathbf{x}_n$ is $\\nabla f(\\mathbf{x}_n) + H(\\mathbf{x}_n)(\\mathbf{x} - \\mathbf{x}_n)$, because the rows of $H$ are the gradients of $f_x$ and $f_y$. Setting this approximation to zero and solving gives the formula. Equivalently, Newton jumps to the critical point of the quadratic approximation (1) built at $\\mathbf{x}_n$.`,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'absolute-extrema',
      title: 'Absolute extrema on closed bounded sets',
      blocks: [
        {
          kind: 'p',
          text: `In one variable, a continuous function on a closed interval $[a,b]$ always has an absolute maximum and minimum, found by comparing values at critical points and endpoints. The plane analogue replaces "closed interval" by "closed bounded set" and "endpoints" by "boundary".`,
        },
        {
          kind: 'definition',
          title: 'Boundary, closed, bounded',
          id: 'def-closed-bounded',
          body: [
            {
              kind: 'list',
              items: [
                `A **boundary point** of a set $D \\subseteq \\mathbb{R}^2$ is a point $(a,b)$ such that every disk centered at $(a,b)$ contains points of $D$ and points not in $D$.`,
                `$D$ is **closed** if it contains all of its boundary points. (The disk $x^2 + y^2 \\le 1$ is closed; $x^2 + y^2 < 1$ is not.)`,
                `$D$ is **bounded** if it is contained in some disk. (A triangle is bounded; a half-plane is not.)`,
              ],
            },
          ],
        },
        {
          kind: 'theorem',
          title: 'Extreme Value Theorem for functions of two variables',
          id: 'thm-evt-2d',
          body: [
            {
              kind: 'p',
              text: `If $f$ is continuous on a closed, bounded set $D$ in $\\mathbb{R}^2$, then $f$ attains an absolute maximum value $f(x_1,y_1)$ and an absolute minimum value $f(x_2,y_2)$ at some points $(x_1,y_1)$, $(x_2,y_2)$ of $D$.`,
            },
          ],
        },
        {
          kind: 'note',
          title: 'About the proof',
          body: [
            {
              kind: 'p',
              text: `The proof relies on the completeness of the real numbers (via the Bolzano–Weierstrass theorem: every bounded sequence of points has a convergent subsequence, and closedness keeps the limit inside $D$). That machinery belongs to advanced calculus, so we state the theorem without proof. Each hypothesis is necessary: $f = x$ on the open disk $x^2+y^2<1$ (not closed) has no max; $f = x$ on the half-plane $y \\ge 0$ (not bounded) has no max; and a discontinuous $f$ on the closed unit disk, such as $f = 1/(x^2+y^2)$ with $f(0,0)=0$, has no max.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `If the absolute extremum occurs at an interior point, it is in particular a local extremum, so it sits at a critical point. Otherwise it is on the boundary. Hence:`,
        },
        {
          kind: 'theorem',
          title: 'Closed-set method',
          id: 'proc-closed-set',
          body: [
            {
              kind: 'list',
              ordered: true,
              items: [
                `Find the values of $f$ at the critical points of $f$ in the interior of $D$.`,
                `Find the extreme values of $f$ on the boundary of $D$, usually by parametrizing each boundary piece and doing a one-variable closed-interval problem (critical points of the restriction plus the corners).`,
                `The largest value from steps 1–2 is the absolute maximum; the smallest is the absolute minimum.`,
              ],
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why no Second Derivatives Test is needed here',
          body: [
            {
              kind: 'p',
              text: `The EVT guarantees the extremes exist, and the reasoning above shows they lie in a finite list of candidates. Comparing values on that list is therefore decisive, regardless of whether a candidate is a local max, min, or saddle.`,
            },
          ],
        },
        {
          kind: 'example',
          title: 'Example 5: absolute extrema on a triangle',
          problem: [
            {
              kind: 'p',
              text: `Find the absolute maximum and minimum of $f(x,y) = x^2 - xy + y^2 - 3x$ on the closed triangle $T$ with vertices $(0,0)$, $(4,0)$, $(0,4)$.`,
            },
          ],
          steps: [
            {
              do: `$T$ is closed and bounded and $f$ is a polynomial, hence continuous; by the EVT both absolute extrema exist.`,
              why: `Checking the hypotheses first is what makes the finite candidate list sufficient.`,
            },
            {
              do: `Interior: $f_x = 2x - y - 3 = 0$, $f_y = -x + 2y = 0$. From the second, $x = 2y$; then $3y = 3$, so $(2,1)$, with $2 + 1 = 3 < 4$ so it is inside $T$. Value $f(2,1) = 4 - 2 + 1 - 6 = -3$.`,
              why: `Interior extrema are critical points; we must also confirm the critical point actually lies in $D$.`,
            },
            {
              do: `Edge $y = 0$, $0 \\le x \\le 4$: $f = x^2 - 3x$, critical at $x = \\tfrac32$ with value $-\\tfrac94$; endpoint values $f(0,0) = 0$, $f(4,0) = 4$.`,
              why: `Restricting to an edge gives a one-variable closed-interval problem.`,
            },
            {
              do: `Edge $x = 0$, $0 \\le y \\le 4$: $f = y^2$, critical at $y = 0$ (a vertex); endpoint value $f(0,4) = 16$.`,
              why: `Same method on the second edge.`,
            },
            {
              do: `Edge $x + y = 4$: put $y = 4 - x$, $0 \\le x \\le 4$: $f = 3x^2 - 15x + 16$, critical at $x = \\tfrac52$, point $(\\tfrac52, \\tfrac32)$, value $-\\tfrac{11}{4}$.`,
              why: `Parametrizing the slanted edge by $x$ turns it into another interval problem; its endpoints are vertices already evaluated.`,
            },
            {
              do: `Compare $\\{-3, -\\tfrac94, 0, 4, 16, -\\tfrac{11}4\\}$.`,
              why: `By the closed-set method the extremes are among these values.`,
            },
          ],
          answer: `Absolute maximum $16$ at $(0,4)$; absolute minimum $-3$ at $(2,1)$.`,
          takeaway: `A boundary critical point such as $(\\tfrac32,0)$ need not be a critical point of $f$ itself: $f_y(\\tfrac32,0) = -\\tfrac32 \\ne 0$. It only extremizes $f$ along the edge.`,
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'applications',
      title: 'Applications',
      blocks: [
        {
          kind: 'p',
          text: `In applied problems the work is in modeling: choose variables, express the objective in two of them (using any constraint to eliminate the rest), find critical points, and then argue that the critical point found is the extremum the problem asks for.`,
        },
        {
          kind: 'example',
          title: 'Example 6: distance from a point to a plane',
          problem: [
            { kind: 'p', text: `Find the distance from $P(1,-2,3)$ to the plane $x + 2y + 2z = 10$, and the closest point on the plane.` },
          ],
          steps: [
            {
              do: `Minimize the squared distance $d^2 = (x-1)^2 + (y+2)^2 + (z-3)^2$ with $z = \\frac{10 - x - 2y}{2}$, giving $F(x,y) = (x-1)^2 + (y+2)^2 + \\left(2 - \\tfrac{x}{2} - y\\right)^2$.`,
              why: `$d$ and $d^2$ are minimized at the same point (squaring is increasing on $[0,\\infty)$), and $d^2$ avoids square roots. Solving the plane equation for $z$ makes every $(x,y)$ correspond to a point of the plane.`,
            },
            {
              do: `$F_x = 2(x-1) - \\left(2 - \\tfrac x2 - y\\right) = 0$ and $F_y = 2(y+2) - 2\\left(2 - \\tfrac x2 - y\\right) = 0$. Simplify: $\\tfrac52 x + y = 4$ and $x + 4y = 0$. Solve: $x = \\tfrac{16}9$, $y = -\\tfrac49$, and then $z = \\tfrac{41}9$.`,
              why: `A minimum of the smooth function $F$ on all of $\\mathbb{R}^2$ must be a critical point (Fermat analogue).`,
            },
            {
              do: `Justify it is the minimum: $F$ is a quadratic with $F_{xx} = \\tfrac52$, $F_{yy} = 4$, $F_{xy} = 1$, so $D = 9 > 0$ everywhere; also $F \\to \\infty$ in every direction. The unique critical point is the absolute minimum.`,
              why: `Geometry suggests that some point of the plane is nearest to $P$, but a picture is not a proof. The analytic check shows the critical point cannot be a saddle and that no other candidate exists, so the minimum really is attained there.`,
            },
            {
              do: `$d = \\sqrt{(\\tfrac{7}{9})^2 + (\\tfrac{14}{9})^2 + (\\tfrac{14}{9})^2} = \\tfrac{7}{9}\\sqrt{9} = \\tfrac73$.`,
              why: `Substitute the closest point. Cross-check with the vector formula from Chapter 12: $\\frac{|1 - 4 + 6 - 10|}{\\sqrt{1+4+4}} = \\tfrac73$.`,
            },
          ],
          answer: `Distance $\\tfrac73$, closest point $\\left(\\tfrac{16}9, -\\tfrac49, \\tfrac{41}9\\right)$.`,
          takeaway: `$P$ minus the closest point is $\\tfrac{7}{9}\\langle -1,-2,-2\\rangle$, parallel to the normal $\\langle 1,2,2\\rangle$: calculus rediscovers that the shortest path to a plane is perpendicular to it.`,
        },
        {
          kind: 'example',
          title: 'Example 7: the biggest box for a fixed budget',
          problem: [
            {
              kind: 'p',
              text: `An open-top rectangular box is built with a bottom costing 3 per square meter and sides costing 1 per square meter. The budget is 36. What dimensions maximize the volume?`,
            },
          ],
          steps: [
            {
              do: `Let the base be $x \\times y$ and the height $z$. Cost: $3xy + 2xz + 2yz = 36$, so $z = \\dfrac{36 - 3xy}{2(x+y)}$ and $V(x,y) = \\dfrac{xy(36 - 3xy)}{2(x+y)}$, for $x, y > 0$, $xy < 12$.`,
              why: `The constraint eliminates one variable, leaving a function of two variables on an open region.`,
            },
            {
              do: `Computing (quotient rule) $V_x = \\dfrac{y^2(36 - 6xy - 3x^2)}{2(x+y)^2}$ and, by symmetry, $V_y = \\dfrac{x^2(36 - 6xy - 3y^2)}{2(x+y)^2}$.`,
              why: `$V$ is symmetric in $x$ and $y$, so $V_y$ is $V_x$ with the letters swapped.`,
            },
            {
              do: `Since $x, y > 0$, set $36 - 6xy - 3x^2 = 0$ and $36 - 6xy - 3y^2 = 0$. Subtracting gives $x^2 = y^2$, so $x = y$; then $9x^2 = 36$, $x = y = 2$, $z = \\frac{36-12}{8} = 3$.`,
              why: `Dividing out $y^2$ and $x^2$ is legitimate because they are positive on the domain; $x = -y$ is excluded by positivity.`,
            },
            {
              do: `At $(2,2)$, $V_{xx} = V_{yy} = -3$, $V_{xy} = -\\tfrac32$, so $D = 9 - \\tfrac94 = \\tfrac{27}{4} > 0$ with $V_{xx} < 0$: a local maximum, $V = 2\\cdot 2\\cdot 3 = 12$.`,
              why: `Second Derivatives Test. Physically, $V \\to 0$ as $x$ or $y \\to 0$ or as $xy \\to 12$, so the single interior critical point is the absolute maximum.`,
            },
          ],
          answer: `Base $2\\text{ m} \\times 2\\text{ m}$, height $3\\text{ m}$, volume $12\\text{ m}^3$.`,
          takeaway: `Because the bottom is costlier, the optimal box is taller than wide; changing the cost ratio reshapes the answer.`,
        },
        {
          kind: 'example',
          title: 'Example 8: deriving the least-squares line',
          problem: [
            {
              kind: 'p',
              text: `Given data $(x_1,y_1), \\dots, (x_n,y_n)$ with not all $x_i$ equal, find the line $y = mx + b$ minimizing $S(m,b) = \\sum_{i=1}^n (y_i - m x_i - b)^2$. Then apply it to $(0,1), (1,3), (2,4), (3,4)$.`,
            },
          ],
          steps: [
            {
              do: `$S_m = -2\\sum x_i(y_i - mx_i - b)$ and $S_b = -2\\sum (y_i - mx_i - b)$. Setting both to $0$ gives the **normal equations** $m\\sum x_i^2 + b\\sum x_i = \\sum x_iy_i$ and $m\\sum x_i + nb = \\sum y_i$.`,
              why: `The unknowns are $m$ and $b$, not $x$ and $y$; the data are constants. $S$ is a smooth function of $(m,b)$, so its minimum is a critical point.`,
            },
            {
              do: `Second partials: $S_{mm} = 2\\sum x_i^2$, $S_{bb} = 2n$, $S_{mb} = 2\\sum x_i$, so $D = 4\\left[n\\sum x_i^2 - \\left(\\sum x_i\\right)^2\\right]$.`,
              why: `They are constants, so $S$ is a quadratic polynomial in $(m,b)$ and equals its own second-order Taylor expansion exactly.`,
            },
            {
              do: `Show $D>0$: $n\\sum x_i^2 - (\\sum x_i)^2 = \\tfrac12\\sum_{i}\\sum_{j}(x_i - x_j)^2 > 0$.`,
              why: `Expanding $\\sum_i\\sum_j (x_i^2 - 2x_ix_j + x_j^2) = 2n\\sum x_i^2 - 2(\\sum x_i)^2$. The double sum is positive since some $x_i \\ne x_j$. With $S_{mm} > 0$, the form is positive definite.`,
            },
            {
              do: `Conclude the critical point is the global minimum.`,
              why: `Because $S$ is exactly $S(m_0,b_0) + \\tfrac12 Q(m-m_0, b-b_0)$ with $Q$ positive definite (no remainder term), $S > S(m_0,b_0)$ at every other point: global, not just local.`,
            },
            {
              do: `Data: $n = 4$, $\\sum x_i = 6$, $\\sum x_i^2 = 14$, $\\sum y_i = 12$, $\\sum x_iy_i = 23$. Normal equations $14m + 6b = 23$, $6m + 4b = 12$ give $m = 1$, $b = \\tfrac32$.`,
              why: `Solve the $2\\times2$ linear system (for instance by elimination: multiply the second by $\\tfrac32$ and subtract).`,
            },
          ],
          answer: `General: the unique solution of the normal equations; here $y = x + \\tfrac32$.`,
          takeaway: `Least squares is an optimization problem whose Hessian is constant and positive definite, which is why it always has exactly one answer (when the $x_i$ are not all equal).`,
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
          title: 'Gradient zero does not mean extremum',
          body: [{ kind: 'p', text: `A critical point can be a saddle. Always classify, by the Second Derivatives Test, by a sign argument, or (on a closed bounded set) by comparing values.` }],
        },
        {
          kind: 'warning',
          title: 'Checking only $f_{xx}$ and $f_{yy}$',
          body: [{ kind: 'p', text: `$f = x^2 + y^2 + 3xy$ has $f_{xx} = f_{yy} = 2 > 0$ at the origin, but $D = 4 - 9 < 0$: it is a saddle, since $f(t,-t) = -t^2$. The mixed partial measures twisting that the axis directions miss.` }],
        },
        {
          kind: 'warning',
          title: 'Reading $D=0$ as "saddle"',
          body: [{ kind: 'p', text: `$D = 0$ means *no information*. $x^4 + y^4$ has $D = 0$ at a minimum. Investigate directly (sign of $f - f(a,b)$, restrictions to curves).` }],
        },
        {
          kind: 'warning',
          title: 'Losing solutions while solving $\\nabla f = \\mathbf{0}$',
          body: [{ kind: 'p', text: `From $2x(2 - y) = 0$, do not divide by $x$: split into $x = 0$ or $y = 2$ and pursue each case.` }],
        },
        {
          kind: 'warning',
          title: 'Forgetting boundaries or corners',
          body: [{ kind: 'p', text: `On a closed region the absolute extremes are often on the boundary. Each boundary piece needs its own interval analysis, including its endpoints (the corners).` }],
        },
        {
          kind: 'warning',
          title: 'Promoting a local extremum to a global one',
          body: [{ kind: 'p', text: `In one variable, a continuous function with a single critical point that is a local min has its global min there. In two variables this is false (see the challenging exercise with $x^2(1+y)^3 + y^2$).` }],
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
          title: 'Single-variable calculus',
          body: [
            {
              kind: 'p',
              text: `Every tool in this section is a single-variable tool applied along lines: Fermat along coordinate lines, the Second Derivative Test along every line through the point (that is what the quadratic form encodes), and the closed-interval method on each boundary piece.`,
            },
          ],
        },
        {
          kind: 'connection',
          title: 'Gradients and level curves (14.6)',
          body: [
            {
              kind: 'p',
              text: `Away from critical points, $\\nabla f \\ne \\mathbf{0}$ and level curves are smooth curves perpendicular to it. At a local extremum, level curves shrink to the point (closed loops around it); at a nondegenerate saddle, the level curve through the point crosses itself in an X. That is the contour-map signature of each type.`,
            },
          ],
        },
        {
          kind: 'connection',
          title: 'Looking ahead: Lagrange multipliers (14.8)',
          body: [
            {
              kind: 'p',
              text: `Parametrizing a boundary works for segments and circles, but not for a constraint like $x^4 + xy + y^4 = 1$. Lagrange multipliers find extrema on a constraint curve without parametrizing it, by requiring $\\nabla f$ and $\\nabla g$ to be parallel.`,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'discovery-project',
      title: 'Discovery Project: Quadratic approximations and critical points',
      blocks: [
        {
          kind: 'p',
          text: `This investigation asks you to discover, by experiment and calculation, how well the quadratic approximation predicts the nature of a critical point. Use the visualizations and keep notes.`,
        },
        {
          kind: 'heading',
          text: 'Part A: a one-parameter family',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `For $f_c(x,y) = x^2 + cxy + y^2$, compute $D$ at the origin as a function of $c$.`,
            `In the visualization below, try $c = 0, 1, 1.9, 2, 2.1, 3$ by editing the function. Watch the level curves: for which $c$ are they ellipses, for which hyperbolas? What happens exactly at $c = 2$? (Hint: $x^2 + 2xy + y^2 = (x+y)^2$.)`,
            `Conjecture the range of $c$ giving a minimum, and prove it with the Lemma.`,
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'optimization',
            caption: `Edit $c$ in $x^2 + c\\,x y + y^2$. As $c$ crosses $2$, watch the closed elliptical contours stretch into a pair of parallel lines and then open into hyperbolas: the Hessian's smaller eigenvalue passes through zero.`,
            config: { f: 'x^2 + 1.9 x y + y^2', range: 2, a: 0, b: 0, presets: ['x^2 + 1.9 x y + y^2', 'x^2 + 2 x y + y^2', 'x^2 + 2.1 x y + y^2', 'x^2 + 3 x y + y^2'] },
          },
        },
        {
          kind: 'heading',
          text: 'Part B: approximations at several critical points',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `Let $f(x,y) = \\cos x + \\cos y$. Find all critical points in $[0, 2\\pi)^2$. (Answer to check: $(0,0)$, $(\\pi,0)$, $(0,\\pi)$, $(\\pi,\\pi)$.)`,
            `At each, write the quadratic approximation $f(a,b) + \\tfrac12(Ah^2 + 2Bhk + Ck^2)$. For example at $(0,0)$ it is $2 - \\tfrac12(h^2 + k^2)$.`,
            `Graph $f$ and each approximation together in the surface explorer. Over what radius does each approximation look faithful? Classify each point and compare with the Second Derivatives Test.`,
          ],
        },
        {
          kind: 'heading',
          text: 'Part C: when the quadratic approximation is blind',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            `Show that $x^2 + y^4$ and $x^2 - y^4$ have the same quadratic approximation at the origin, namely $h^2$. Classify each critical point by hand.`,
            `Explain, in terms of the direction $(0,1)$ where $Q(0,1) = 0$, why the quadratic approximation cannot decide.`,
            `Now consider $g(x,y) = (x - y^2)(x - 2y^2)$. Show its restriction to every line through the origin has a local minimum at the origin, yet the origin is a saddle (test points on $x = \\tfrac32 y^2$). What does this say about "checking all lines"?`,
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `Compare $\\cos x + \\cos y$ with its quadratic approximations, then examine $x^2 + y^4$, $x^2 - y^4$, and $(x - y^2)(x - 2y^2)$ near the origin. For the last one, show the contour $z=0$: two parabolas, with negative values trapped between them.`,
            config: { f: 'cos(x) + cos(y)', range: 4, presets: ['cos(x) + cos(y)', '2 - (x^2 + y^2)/2', 'x^2 + y^4', 'x^2 - y^4', '(x - y^2)(x - 2y^2)'] },
          },
        },
        {
          kind: 'note',
          title: 'What you should discover',
          body: [
            {
              kind: 'p',
              text: `When $D \\ne 0$, the quadratic approximation captures the nature of the critical point (the Second Derivatives Test). When $D = 0$ there is a direction of zero curvature, and behavior is decided by higher-order terms, possibly along curves rather than lines.`,
            },
          ],
        },
      ],
    },
  ],
  // ======================================================================
  exercises: [
    {
      id: '14.7-E1',
      difficulty: 'introductory',
      type: 'computational',
      statement: `Find the critical point of $f(x,y) = x^2 + 4y^2 - 2x + 8y + 3$, classify it, and give the extreme value.`,
      hints: [`Set $f_x = 0$ and $f_y = 0$; the equations are independent.`, `Alternatively, complete the square in $x$ and in $y$.`],
      solutionSteps: [
        { do: `$f_x = 2x - 2 = 0 \\Rightarrow x = 1$; $f_y = 8y + 8 = 0 \\Rightarrow y = -1$.`, why: `Critical points of a polynomial are where both partials vanish.` },
        { do: `$f_{xx} = 2$, $f_{yy} = 8$, $f_{xy} = 0$; $D = 16 > 0$, $f_{xx} > 0$: local minimum.`, why: `Second Derivatives Test (continuous second partials).` },
        { do: `$f(1,-1) = 1 + 4 - 2 - 8 + 3 = -2$. Completing squares, $f = (x-1)^2 + 4(y+1)^2 - 2$, so this is in fact the absolute minimum.`, why: `The completed-square form shows $f \\ge -2$ everywhere.` },
      ],
      commonMistakes: [`Sign error giving $y = 1$.`, `Reporting the point $(1,-1)$ when the value is asked for.`],
      finalAnswer: `Minimum value $-2$ at $(1,-1)$.`,
      check: { kind: 'number', expected: -2, tolerance: 1e-6 },
      references: ['14.7/critical-points', '14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E2',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: `At a critical point, $f_{xx} = -3$, $f_{yy} = -5$, $f_{xy} = 4$ (second partials continuous). What is the critical point?`,
      hints: [`Compute $D = f_{xx}f_{yy} - f_{xy}^2$ before looking at the sign of $f_{xx}$.`],
      solutionSteps: [
        { do: `$D = (-3)(-5) - 4^2 = 15 - 16 = -1$.`, why: `Definition of $D$.` },
        { do: `$D < 0$, so it is a saddle point.`, why: `When $D < 0$ the sign of $f_{xx}$ is irrelevant; the quadratic form is indefinite.` },
      ],
      commonMistakes: [`Seeing $f_{xx}, f_{yy} < 0$ and declaring a maximum without computing $D$.`, `Forgetting to square $f_{xy}$, or computing $D$ with a plus sign.`],
      finalAnswer: `A saddle point ($D = -1$).`,
      check: { kind: 'choice', options: ['Local maximum', 'Local minimum', 'Saddle point', 'The test is inconclusive'], correctIndex: 2 },
      references: ['14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E3',
      difficulty: 'introductory',
      type: 'computational',
      statement: `Find and classify all critical points of $f(x,y) = x^3 - 12x + y^3 - 3y$. Enter the local maximum value.`,
      hints: [`$f_x$ involves only $x$ and $f_y$ only $y$.`, `There are four critical points; $D = 36xy$.`],
      solutionSteps: [
        { do: `$f_x = 3x^2 - 12 = 0 \\Rightarrow x = \\pm2$; $f_y = 3y^2 - 3 = 0 \\Rightarrow y = \\pm1$. Four points $(\\pm2, \\pm1)$.`, why: `Each choice of $x$ pairs with each choice of $y$ because the equations are uncoupled.` },
        { do: `$f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = 0$, $D = 36xy$.`, why: `Needed for the Second Derivatives Test.` },
        { do: `$(2,1)$: $D = 72 > 0$, $f_{xx} = 12 > 0$, min, $f = -18$. $(-2,-1)$: $D = 72$, $f_{xx} = -12 < 0$, max, $f = 18$. $(2,-1)$, $(-2,1)$: $D = -72$, saddles.`, why: `Apply the three cases of the test.` },
      ],
      commonMistakes: [`Pairing only $(2,1)$ and $(-2,-1)$ and missing the mixed-sign points.`, `Calling $18$ the absolute maximum: $f \\to \\infty$ as $x \\to \\infty$.`],
      finalAnswer: `Local max $18$ at $(-2,-1)$; local min $-18$ at $(2,1)$; saddles at $(2,-1)$, $(-2,1)$.`,
      check: { kind: 'number', expected: 18, tolerance: 1e-6 },
      references: ['14.7/critical-points', '14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E4',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: `You know $f_x(2,3) = 1$ and $f_y(2,3) = 0$, and $(2,3)$ is an interior point of the domain. Can $f$ have a local maximum at $(2,3)$?`,
      hints: [`Which theorem relates local extrema to partial derivatives?`],
      solutionSteps: [
        { do: `If $f$ had a local extremum at $(2,3)$, the Fermat analogue would force $f_x(2,3) = 0$ (both partials exist here).`, why: `The theorem's hypotheses (interior point, partials exist) are satisfied.` },
        { do: `But $f_x(2,3) = 1 \\ne 0$, so there is no local extremum. Concretely $f(2+h,3) > f(2,3)$ for small $h > 0$.`, why: `$g(x) = f(x,3)$ has $g'(2) = 1 > 0$, so $g$ increases through $x = 2$.` },
      ],
      commonMistakes: [`Thinking $f_y = 0$ is enough.`, `Confusing "$\\nabla f = 0$ is necessary" with "sufficient".`],
      finalAnswer: `No: a local extremum at an interior point where the partials exist requires $\\nabla f = \\mathbf{0}$.`,
      check: { kind: 'choice', options: ['Yes, since $f_y(2,3) = 0$', 'No, because $f_x(2,3) \\neq 0$', 'Only if $D > 0$', 'Cannot be decided'], correctIndex: 1 },
      references: ['14.7/local-extrema'],
    },
    {
      id: '14.7-E5',
      difficulty: 'introductory',
      type: 'geometric',
      statement: `Let $f(x,y) = \\sqrt{x^2 + y^2}$. Show $(0,0)$ is a critical point by the definition, and that it is an absolute minimum, even though $\\nabla f(0,0)$ is not $\\mathbf{0}$. Describe the graph.`,
      hints: [`Compute $f(x,0)$. Is it differentiable at $x = 0$?`],
      solutionSteps: [
        { do: `$f(x,0) = |x|$, which has no derivative at $0$; so $f_x(0,0)$ does not exist (similarly $f_y$).`, why: `The partial derivative is the derivative of the frozen function.` },
        { do: `Hence $(0,0)$ is a critical point (a partial fails to exist).`, why: `Definition of critical point.` },
        { do: `$f(x,y) \\ge 0 = f(0,0)$ for all $(x,y)$: absolute minimum.`, why: `A square root is nonnegative.` },
        { do: `The graph is the upper half of the cone $z^2 = x^2 + y^2$, with its tip at the origin.`, why: `$z = \\sqrt{x^2+y^2}$ is distance to the $z$-axis.` },
      ],
      commonMistakes: [`Saying the gradient is zero at the tip.`, `Concluding there is no critical point because $\\nabla f = 0$ has no solution.`],
      finalAnswer: `$(0,0)$ is a critical point because the partials do not exist there; it gives the absolute minimum $0$ (tip of a cone).`,
      check: { kind: 'self' },
      references: ['14.7/critical-points', '14.7/local-extrema'],
    },
    {
      id: '14.7-E6',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Find and classify all critical points of $f(x,y) = xy(3 - x - y)$. How many saddle points are there?`,
      hints: [`$f_x = y(3 - 2x - y)$ and $f_y = x(3 - x - 2y)$.`, `Four cases: $y=0$ or $3-2x-y=0$, combined with $x=0$ or $3-x-2y=0$.`],
      solutionSteps: [
        { do: `$y = 0, x = 0$: $(0,0)$. $y = 0$, $3 - x = 0$: $(3,0)$. $x = 0$, $3 - y = 0$: $(0,3)$. $2x + y = 3$, $x + 2y = 3$: $(1,1)$.`, why: `Each factor of $f_x$ paired with each factor of $f_y$; no division by possibly-zero quantities.` },
        { do: `$f_{xx} = -2y$, $f_{yy} = -2x$, $f_{xy} = 3 - 2x - 2y$.`, why: `Differentiate the partials.` },
        { do: `$(0,0)$: $D = 0 - 9 < 0$. $(3,0)$: $D = 0\\cdot(-6) - 9 < 0$. $(0,3)$: $D = (-6)\\cdot 0 - 9 < 0$. All saddles. $(1,1)$: $D = 4 - 1 = 3 > 0$, $f_{xx} = -2 < 0$: local max, $f = 1$.`, why: `Second Derivatives Test.` },
      ],
      commonMistakes: [`Dividing $f_x = 0$ by $y$ and losing the points with $y=0$.`, `Classifying $(0,0)$ as a min because $f(0,0) = 0$ looks small.`],
      finalAnswer: `Three saddles at $(0,0)$, $(3,0)$, $(0,3)$; local max $1$ at $(1,1)$.`,
      check: { kind: 'number', expected: 3, tolerance: 0 },
      references: ['14.7/critical-points', '14.7/saddle-points', '14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E7',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Find and classify all critical points of $f(x,y) = 2x^2 + y^2 - x^2y$. Enter the local minimum value.`,
      hints: [`$f_x = 2x(2 - y)$: split into $x = 0$ or $y = 2$.`],
      solutionSteps: [
        { do: `$x = 0$: then $f_y = 2y - x^2 = 2y = 0$, so $(0,0)$. $y = 2$: $f_y = 4 - x^2 = 0$, so $(\\pm2, 2)$.`, why: `Case split from the factored $f_x$.` },
        { do: `$f_{xx} = 4 - 2y$, $f_{yy} = 2$, $f_{xy} = -2x$.`, why: `Second partials.` },
        { do: `$(0,0)$: $D = 8 > 0$, $f_{xx} = 4 > 0$: local min, $f = 0$. $(\\pm2, 2)$: $f_{xx} = 0$, $D = 0 - 16 < 0$: saddles.`, why: `Second Derivatives Test; note $f_{xx} = 0$ does not matter when $D<0$.` },
      ],
      commonMistakes: [`Writing $f_x = 4x - 2xy$, then dividing by $x$ and missing $(0,0)$.`, `Declaring $(\\pm2,2)$ inconclusive because $f_{xx} = 0$.`],
      finalAnswer: `Local min $0$ at $(0,0)$; saddles at $(2,2)$ and $(-2,2)$.`,
      check: { kind: 'number', expected: 0, tolerance: 1e-6 },
      references: ['14.7/critical-points', '14.7/second-derivatives-test', '14.7/common-mistakes'],
    },
    {
      id: '14.7-E8',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Find the absolute maximum and minimum of $f(x,y) = x^2 + 2y^2 - 2x$ on the closed disk $x^2 + y^2 \\le 4$. Enter the absolute maximum.`,
      hints: [`Interior: one critical point.`, `Boundary: $x = 2\\cos t$, $y = 2\\sin t$; write the result in terms of $c = \\cos t \\in [-1,1]$.`],
      solutionSteps: [
        { do: `Interior: $f_x = 2x - 2$, $f_y = 4y$, so $(1,0)$, inside the disk, $f = -1$.`, why: `Interior extrema are critical points.` },
        { do: `Boundary: $f = 4\\cos^2 t + 8\\sin^2 t - 4\\cos t = 8 - 4c^2 - 4c$ with $c = \\cos t \\in [-1,1]$.`, why: `Using $\\sin^2 t = 1 - \\cos^2 t$ reduces to one variable on a closed interval.` },
        { do: `$\\frac{d}{dc}(8 - 4c^2 - 4c) = -8c - 4 = 0 \\Rightarrow c = -\\tfrac12$, value $9$ at $(-1, \\pm\\sqrt3)$. Endpoints: $c = 1$ gives $0$ at $(2,0)$; $c = -1$ gives $8$ at $(-2,0)$.`, why: `Closed-interval method for the boundary.` },
        { do: `Compare $\\{-1, 9, 0, 8\\}$.`, why: `EVT applies (closed, bounded disk; polynomial).` },
      ],
      commonMistakes: [`Ignoring the boundary and answering $-1$ only.`, `Forgetting the endpoints $c = \\pm1$ of the boundary parameter.`],
      finalAnswer: `Absolute max $9$ at $(-1, \\pm\\sqrt3)$; absolute min $-1$ at $(1,0)$.`,
      check: { kind: 'number', expected: 9, tolerance: 1e-6 },
      references: ['14.7/absolute-extrema'],
    },
    {
      id: '14.7-E9',
      difficulty: 'intermediate',
      type: 'application',
      statement: `Find the shortest distance from the origin to the plane $2x - y + z = 6$ by minimizing a function of two variables.`,
      hints: [`Use $z = 6 - 2x + y$ and minimize $F = x^2 + y^2 + (6 - 2x + y)^2$.`],
      solutionSteps: [
        { do: `$F_x = 2x - 4(6 - 2x + y) = 0$ and $F_y = 2y + 2(6 - 2x + y) = 0$, i.e. $10x - 4y = 24$ and $-4x + 4y = -12$.`, why: `Minimizing $d^2$ instead of $d$ is equivalent and avoids roots.` },
        { do: `Adding: $6x = 12$, $x = 2$, $y = -1$, $z = 6 - 4 - 1 = 1$.`, why: `Solve the linear system.` },
        { do: `$F_{xx} = 10$, $F_{yy} = 4$, $F_{xy} = -4$, $D = 24 > 0$: minimum. Distance $\\sqrt{4 + 1 + 1} = \\sqrt6$.`, why: `$F$ is quadratic with a positive definite form, so the critical point is the global minimum.` },
      ],
      commonMistakes: [`Minimizing $x^2 + y^2$ only (forgetting $z$).`, `Reporting $d^2 = 6$ as the distance.`],
      finalAnswer: `$\\sqrt6 \\approx 2.449$, attained at $(2,-1,1)$.`,
      check: { kind: 'number', expected: 2.449489743, tolerance: 0.001 },
      references: ['14.7/applications'],
    },
    {
      id: '14.7-E10',
      difficulty: 'intermediate',
      type: 'application',
      statement: `A closed rectangular box has top and bottom costing 2 per square meter and sides costing 1 per square meter. The budget is 48. Find the maximum volume.`,
      hints: [`Cost: $4xy + 2xz + 2yz = 48$.`, `Write $V(x,y)$ and solve $V_x = V_y = 0$ for $x,y > 0$.`],
      solutionSteps: [
        { do: `$z = \\dfrac{48 - 4xy}{2(x+y)}$, $V = \\dfrac{xy(48 - 4xy)}{2(x+y)}$.`, why: `The cost constraint eliminates $z$.` },
        { do: `$V_x = \\dfrac{y^2(48 - 8xy - 4x^2)}{2(x+y)^2}$ and symmetrically $V_y$. Setting both to zero with $x,y>0$: $x^2 = y^2$, so $x = y$, then $12x^2 = 48$, $x = y = 2$, $z = 4$.`, why: `Positive factors can be divided out; subtracting the two equations isolates $x^2 - y^2$.` },
        { do: `At $(2,2)$: $V_{xx} = V_{yy} = -4$, $V_{xy} = -2$, $D = 12 > 0$, max. $V = 16$.`, why: `Second Derivatives Test; $V \\to 0$ at the edges of the domain, so this is the absolute max.` },
      ],
      commonMistakes: [`Writing the cost as $2xy + \\dots$ (forgetting the top costs as much as the bottom and there are two of them).`, `Assuming $x = y$ from the start without justification.`],
      finalAnswer: `Dimensions $2 \\times 2 \\times 4$ (m), maximum volume $16\\text{ m}^3$.`,
      check: { kind: 'number', expected: 16, tolerance: 1e-6 },
      references: ['14.7/applications'],
    },
    {
      id: '14.7-E11',
      difficulty: 'advanced',
      type: 'multi-concept',
      statement: `For which real $k$ does $f(x,y) = x^2 + kxy + 4y^2$ have a strict local minimum at the origin? Enter the largest value $K$ such that this holds for all $|k| < K$.`,
      hints: [`$A = 2$, $B = k$, $C = 8$ in the notation $f_{xx}, f_{xy}, f_{yy}$.`, `What happens exactly at $|k| = 4$? Factor.`],
      solutionSteps: [
        { do: `$D = 2\\cdot 8 - k^2 = 16 - k^2$, $f_{xx} = 2 > 0$.`, why: `Second partials are constants.` },
        { do: `$|k| < 4$: $D > 0$, strict min. $|k| > 4$: $D < 0$, saddle.`, why: `Second Derivatives Test.` },
        { do: `$k = \\pm4$: $f = (x \\pm 2y)^2 \\ge 0$, zero on a whole line: a minimum but not strict.`, why: `The $D = 0$ case requires direct analysis; completing the square resolves it.` },
      ],
      commonMistakes: [`Using $D = AC - (k/2)^2$ by confusing the coefficient of $xy$ with $B$ in $Ah^2 + 2Bhk + Ck^2$ form.`, `Claiming $k = \\pm4$ gives a saddle.`],
      finalAnswer: `Strict local min exactly when $|k| < 4$; $K = 4$.`,
      check: { kind: 'number', expected: 4, tolerance: 1e-6 },
      references: ['14.7/quadratic-forms', '14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E12',
      difficulty: 'advanced',
      type: 'proof',
      statement: `(Second-order necessary condition.) Suppose $f$ has continuous second partials near $(a,b)$ and a local minimum at $(a,b)$. Prove that $f_{xx}(a,b) \\ge 0$, $f_{yy}(a,b) \\ge 0$, and $D(a,b) \\ge 0$.`,
      hints: [`Restrict to lines: $g(t) = f(a+th, b+tk)$ has a local min at $t=0$.`, `What does a local min of a $C^2$ function of one variable say about $g''(0)$?`, `If $D < 0$, what does the Second Derivatives Test say?`],
      solutionSteps: [
        { do: `For any $(h,k)$, $g(t) = f(a + th, b + tk)$ has a local min at $0$, $g'(0) = 0$, and $g''(0) = Q(h,k)$.`, why: `Chain Rule; the restriction of a local min to a line is a local min.` },
        { do: `$g''(0) \\ge 0$: otherwise $g''(0) < 0$ and the one-variable Second Derivative Test would give a strict local max of $g$ at $0$, contradicting the min.`, why: `Single-variable Second Derivative Test, applicable since $g'(0) = 0$ and $g''$ is continuous.` },
        { do: `Taking $(h,k) = (1,0)$ and $(0,1)$ gives $f_{xx}(a,b) \\ge 0$ and $f_{yy}(a,b) \\ge 0$.`, why: `$Q(1,0) = A$, $Q(0,1) = C$.` },
        { do: `If $D < 0$, the Second Derivatives Test says $(a,b)$ is a saddle, not a min. Hence $D \\ge 0$.`, why: `Contrapositive; equivalently, by the Lemma $Q$ would take negative values.` },
      ],
      commonMistakes: [`Claiming strict inequalities: $x^4 + y^4$ has a min with all second partials $0$.`, `Proving only the axis directions and forgetting $D$.`],
      finalAnswer: `At a local min (with continuous second partials) $Q(h,k) \\ge 0$ for all $(h,k)$, hence $f_{xx}, f_{yy}, D \\ge 0$.`,
      check: { kind: 'self' },
      references: ['14.7/quadratic-forms', '14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E13',
      difficulty: 'advanced',
      type: 'application',
      statement: `Find the least-squares line $y = mx + b$ for the data $(1,2), (2,3), (3,5), (4,6)$. Enter the line as an expression in $x$.`,
      hints: [`Compute $n$, $\\sum x_i$, $\\sum x_i^2$, $\\sum y_i$, $\\sum x_iy_i$.`, `Normal equations: $m\\sum x_i^2 + b\\sum x_i = \\sum x_iy_i$ and $m\\sum x_i + nb = \\sum y_i$.`],
      solutionSteps: [
        { do: `$n = 4$, $\\sum x_i = 10$, $\\sum x_i^2 = 30$, $\\sum y_i = 16$, $\\sum x_iy_i = 2 + 6 + 15 + 24 = 47$.`, why: `Data for the normal equations.` },
        { do: `$30m + 10b = 47$ and $10m + 4b = 16$. Multiply the second by $3$: $30m + 12b = 48$; subtract: $2b = 1$, $b = \\tfrac12$, then $m = \\tfrac{16 - 2}{10} = \\tfrac75$.`, why: `Elimination on the $2\\times 2$ linear system.` },
        { do: `$D = 4[4\\cdot30 - 100] = 80 > 0$, $S_{mm} > 0$: global minimum.`, why: `As in Example 8, $S$ is quadratic with positive definite Hessian.` },
      ],
      commonMistakes: [`Minimizing horizontal rather than vertical distances.`, `Swapping the roles of $\\sum x_i$ and $n$ in the second normal equation.`],
      finalAnswer: `$y = \\tfrac75 x + \\tfrac12$.`,
      check: { kind: 'expression', expected: '7x/5 + 1/2', variables: ['x'] },
      references: ['14.7/applications'],
    },
    {
      id: '14.7-E14',
      difficulty: 'advanced',
      type: 'proof',
      statement: `Let $g(x,y) = (x - y^2)^2$. Show that the Second Derivatives Test is inconclusive at the origin, then determine the true nature of the critical point there.`,
      hints: [`Compute the second partials at the origin.`, `What is the sign of $g$? Where is it zero?`],
      solutionSteps: [
        { do: `$g = x^2 - 2xy^2 + y^4$; $g_{xx} = 2$, $g_{xy} = -4y$, $g_{yy} = -4x + 12y^2$. At $(0,0)$: $A = 2$, $B = 0$, $C = 0$, $D = 0$.`, why: `Direct differentiation; $D = 0$ means the test is silent.` },
        { do: `$g \\ge 0 = g(0,0)$ everywhere, so the origin is a local (indeed absolute) minimum.`, why: `$g$ is a square.` },
        { do: `It is not strict: $g = 0$ along the whole parabola $x = y^2$.`, why: `Every disk around the origin contains points of the parabola other than the origin.` },
      ],
      commonMistakes: [`Calling it a saddle because $D = 0$.`, `Claiming a strict minimum.`],
      finalAnswer: `$D = 0$ (inconclusive), but $(0,0)$ is a non-strict absolute minimum, with $g = 0$ along $x = y^2$.`,
      check: { kind: 'self' },
      references: ['14.7/second-derivatives-test'],
    },
    {
      id: '14.7-E15',
      difficulty: 'challenging',
      type: 'proof',
      statement: `Let $p(x,y) = (x - y^2)(x - 2y^2)$. (a) Show that for every line through the origin, the restriction of $p$ to that line has a local minimum at the origin. (b) Show that the origin is nevertheless a saddle point of $p$.`,
      hints: [`Parametrize the line as $(ht, kt)$ and expand $p$ as a polynomial in $t$.`, `For (b), evaluate $p$ on the parabola $x = \\tfrac32 y^2$.`],
      solutionSteps: [
        { do: `$p(ht, kt) = h^2t^2 - 3hk^2t^3 + 2k^4t^4$.`, why: `Expand $(ht - k^2t^2)(ht - 2k^2t^2)$.` },
        { do: `If $h \\ne 0$, the $t^2$ coefficient $h^2 > 0$ dominates for small $t$, so $p > 0$ for small $t \\ne 0$. If $h = 0$, $p = 2k^4t^4 > 0$ for $t \\ne 0$ (with $k \\ne 0$). Either way the restriction has a strict local min at $t = 0$.`, why: `For small $|t|$, the lowest-order nonzero term determines the sign of a polynomial.` },
        { do: `On $x = \\tfrac32y^2$: $p = (\\tfrac12y^2)(-\\tfrac12y^2) = -\\tfrac14y^4 < 0$ for $y \\ne 0$; on the $x$-axis $p = x^2 > 0$.`, why: `The region between the parabolas $x = y^2$ and $x = 2y^2$ has $p < 0$; it pinches into the origin but contains no line segment through it.` },
        { do: `So every disk about the origin has points with $p > 0$ and $p < 0$: a saddle.`, why: `Definition of saddle point.` },
      ],
      commonMistakes: [`Concluding a minimum because every line shows one: lines are not the only paths to a point.`, `Expecting the Second Derivatives Test to decide: here $D = 0$.`],
      finalAnswer: `Every line gives a local min, but $p < 0$ between the parabolas $x = y^2$ and $x = 2y^2$, so the origin is a saddle.`,
      check: { kind: 'self' },
      references: ['14.7/saddle-points', '14.7/discovery-project'],
    },
    {
      id: '14.7-E16',
      difficulty: 'challenging',
      type: 'conceptual',
      statement: `Let $f(x,y) = x^2(1+y)^3 + y^2$. Show that $f$ has exactly one critical point, that it is a local minimum, and that it is not an absolute minimum. Why is this impossible for a differentiable function of one variable on $\\mathbb{R}$?`,
      hints: [`$f_x = 2x(1+y)^3$. Consider the cases $x = 0$ and $y = -1$.`, `Evaluate $f(x,-2)$ for large $x$.`],
      solutionSteps: [
        { do: `$f_x = 2x(1+y)^3 = 0$ gives $x = 0$ or $y = -1$. $f_y = 3x^2(1+y)^2 + 2y$. If $x = 0$: $2y = 0$, so $(0,0)$. If $y = -1$: $f_y = -2 \\ne 0$, no point.`, why: `Case analysis without division.` },
        { do: `At $(0,0)$: $f_{xx} = 2(1+y)^3 = 2$, $f_{yy} = 6x^2(1+y) + 2 = 2$, $f_{xy} = 6x(1+y)^2 = 0$; $D = 4 > 0$, local min with $f = 0$.`, why: `Second Derivatives Test.` },
        { do: `$f(x,-2) = -x^2 + 4 \\to -\\infty$, so $0$ is not the absolute minimum.`, why: `One explicit path suffices.` },
        { do: `In one variable, if $c$ were the only critical point and a strict local min but $f(d) < f(c)$ for some $d > c$, then on $[c,d]$ the EVT gives a max at an interior point (since $f$ rises just right of $c$), which would be a second critical point. Contradiction. In the plane, a function can "go around" the basin without creating another critical point.`, why: `EVT plus Fermat in one variable; the topology of the line forces a second critical point that the plane does not.` },
      ],
      commonMistakes: [`Forgetting to check $y = -1$ for critical points.`, `Assuming one-variable intuition ("only one critical point, so it is global") carries over.`],
      finalAnswer: `Unique critical point $(0,0)$, a local min with value $0$; not global since $f(x,-2) = 4 - x^2$.`,
      check: { kind: 'self' },
      references: ['14.7/second-derivatives-test', '14.7/common-mistakes'],
    },
    {
      id: '14.7-E17',
      difficulty: 'challenging',
      type: 'multi-concept',
      statement: `Apply one step of Newton's method for $\\nabla f = \\mathbf{0}$ to $f(x,y) = x^4 + y^4 + 4xy + 1$, starting at $(1,0)$. Enter the $y$-coordinate of the new point, and comment on what this says about the method.`,
      hints: [`$\\nabla f(1,0) = \\langle 4, 4\\rangle$.`, `$H(1,0) = \\begin{pmatrix} 12 & 4 \\\\ 4 & 0 \\end{pmatrix}$; solve $H\\mathbf{s} = -\\nabla f$.`],
      solutionSteps: [
        { do: `$\\nabla f = \\langle 4x^3 + 4y, 4y^3 + 4x\\rangle = \\langle 4, 4\\rangle$ at $(1,0)$.`, why: `Evaluate the gradient.` },
        { do: `$H = \\begin{pmatrix} 12x^2 & 4 \\\\ 4 & 12y^2 \\end{pmatrix} = \\begin{pmatrix} 12 & 4 \\\\ 4 & 0 \\end{pmatrix}$, $\\det H = -16 \\ne 0$.`, why: `Newton needs an invertible Hessian.` },
        { do: `Solve $12s_1 + 4s_2 = -4$, $4s_1 = -4$: $s_1 = -1$, $s_2 = 2$. New point $(0,2)$.`, why: `$\\mathbf{x}_1 = \\mathbf{x}_0 + \\mathbf{s}$ with $H\\mathbf{s} = -\\nabla f$.` },
        { do: `Continuing gives $(16, 0)$, then $(0, 8192)$: the iterates diverge, even though $(1,-1)$ is only distance $1$ from the start.`, why: `$\\det H < 0$ at the start (the local quadratic model is a saddle), so Newton aims at the saddle-like critical point of the model, which is far away. Convergence is only guaranteed near a nondegenerate critical point.` },
      ],
      commonMistakes: [`Using $\\mathbf{x}_0 + H^{-1}\\nabla f$ (wrong sign).`, `Assuming Newton always converges to the nearest critical point.`],
      finalAnswer: `New point $(0,2)$, so $y = 2$; the method diverges from this start.`,
      check: { kind: 'number', expected: 2, tolerance: 1e-6 },
      references: ['14.7/numerical-methods', '14.7/hessian'],
    },
  ],
};
