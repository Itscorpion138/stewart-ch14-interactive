import type { Section } from '../../../types/content';

export const section: Section = {
  id: '14.4',
  title: 'Tangent Planes and Linear Approximations',
  summary:
    "Near a point where a function of two variables is differentiable, its graph is almost indistinguishable from a plane: the tangent plane $z - z_0 = f_x(a,b)(x-a) + f_y(a,b)(y-b)$. This section derives that plane, uses it as the linearization $L(x,y)$ to approximate values, explains why having partial derivatives is not enough to guarantee a good approximation, defines differentiability precisely, proves that continuous partial derivatives imply differentiability (using the Mean Value Theorem twice) and that differentiability implies continuity, and turns the linearization into the language of differentials for estimating errors.",
  prerequisites: [
    'Partial derivatives $f_x$, $f_y$ and their meaning as slopes of traces (14.3)',
    'Limits and continuity of functions of two variables (14.2)',
    'Tangent lines and linear approximation $f(x) \\approx f(a) + f\'(a)(x-a)$ from single-variable calculus',
    'The Mean Value Theorem for functions of one variable',
    'Equations of planes and normal vectors (Chapter 12)',
  ],
  objectives: [
    'Derive and use the equation of the tangent plane to $z = f(x,y)$ at a point.',
    'Form the linearization $L(x,y)$ and use it to approximate function values, judging when the approximation is trustworthy.',
    'Explain why existence of $f_x$ and $f_y$ does not guarantee a tangent plane, using a concrete counterexample.',
    'State the definition of differentiability (with $\\varepsilon_1, \\varepsilon_2$) and its equivalent error-over-distance form.',
    'Prove that continuous partial derivatives imply differentiability, and that differentiability implies continuity.',
    'Use differentials $dz = f_x\\,dx + f_y\\,dy$ to estimate absolute and relative errors, including for functions of three variables.',
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: 'intro',
      title: 'Zooming in on a surface',
      blocks: [
        { kind: 'p', text: "In single-variable calculus, if you zoom in far enough on the graph of a differentiable function at a point, the curve straightens out and becomes indistinguishable from its tangent line. That observation is the whole reason linear approximation works: near $a$, $f(x) \\approx f(a) + f'(a)(x-a)$." },
        { kind: 'p', text: 'The same experiment works for many surfaces $z = f(x,y)$. Pick a point $P$ on a smooth surface and zoom in: the bumps and curvature flatten out, and what you see looks more and more like a *plane*. That plane is the **tangent plane**, and the function whose graph it is becomes our best linear stand-in for $f$ near the point.' },
        { kind: 'why', title: 'Why do we want a plane?', body: [
          { kind: 'p', text: 'Planes are the simplest non-constant surfaces: a linear function $L(x,y) = c + A x + B y$ is easy to evaluate, easy to invert, and easy to reason about. If a complicated function behaves like a plane near a point, we can (1) estimate its values without computing it exactly, (2) predict how small changes in the inputs propagate to the output (error analysis), and (3) later build the gradient, chain rule, and optimization tests on top of this local picture.' },
        ] },
        { kind: 'viz', viz: { id: 'surface-explorer', caption: 'Rotate the surface $z = \\sin x + \\cos y$ and use the zoom to magnify around any point. Observe that the more you zoom in, the flatter the patch looks. Then switch to the preset $|x| + |y|$ and zoom in at the origin: the crease never flattens out, a first hint that not every surface has a tangent plane everywhere.', config: { f: 'sin(x) + cos(y)', range: 3, presets: ['sin(x) + cos(y)', '2x^2 + y^2', 'abs(x) + abs(y)', 'exp(-(x^2+y^2))'] } } },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'tangent-planes',
      title: 'Tangent planes: derivation and meaning',
      blocks: [
        { kind: 'heading', text: 'Setting up' },
        { kind: 'p', text: 'Let $f$ have partial derivatives at $(a,b)$ and let $P = (a, b, z_0)$ with $z_0 = f(a,b)$ be the point on the surface $S: z = f(x,y)$. We look for a plane through $P$ that "matches" the surface to first order.' },
        { kind: 'p', text: 'Any plane through $P$ that is not vertical (we want it to be the graph of a function of $x$ and $y$) can be written as' },
        { kind: 'math', tex: 'z - z_0 = A(x-a) + B(y-b)', label: '(1)' },
        { kind: 'why', title: 'Why every non-vertical plane through $P$ has this form', body: [
          { kind: 'p', text: 'A plane through $P$ with normal vector $\\langle n_1, n_2, n_3 \\rangle$ has equation $n_1(x-a) + n_2(y-b) + n_3(z - z_0) = 0$ (Chapter 12). The plane is vertical exactly when $n_3 = 0$. If $n_3 \\neq 0$ we can divide by it and solve for $z - z_0$, giving (1) with $A = -n_1/n_3$ and $B = -n_2/n_3$. So the only unknowns are the two numbers $A$ and $B$.' },
        ] },
        { kind: 'heading', text: 'Pinning down $A$ and $B$ with traces' },
        { kind: 'list', ordered: true, items: [
          'Slice everything with the vertical plane $y = b$. The surface gives the trace curve $C_1$: $z = f(x, b)$, a curve through $P$. By the meaning of partial derivatives (14.3), the slope of the tangent line to $C_1$ at $P$ is $f_x(a,b)$.',
          'The same slice of the plane (1) is obtained by putting $y = b$: $z - z_0 = A(x - a)$. This is a line through $P$ in the plane $y = b$ with slope $A$.',
          'If the plane is to be tangent to the surface, its slice must be tangent to the slice of the surface. Two lines through $P$ in the same vertical plane coincide exactly when they have equal slopes, so $A = f_x(a,b)$.',
          'Repeating the argument with the slice $x = a$: the trace $C_2$: $z = f(a, y)$ has slope $f_y(a,b)$ at $P$, while the plane gives $z - z_0 = B(y-b)$ with slope $B$. Hence $B = f_y(a,b)$.',
        ] },
        { kind: 'definition', title: 'Tangent plane', id: 'def-tangent-plane', body: [
          { kind: 'p', text: 'Suppose $f$ has continuous partial derivatives near $(a,b)$ (this guarantees the plane below really is tangent — see the part on differentiability). The **tangent plane** to the surface $z = f(x,y)$ at $P(a, b, f(a,b))$ is' },
          { kind: 'math', tex: 'z - f(a,b) = f_x(a,b)\\,(x - a) + f_y(a,b)\\,(y - b).', label: '(2)' },
        ] },
        { kind: 'heading', text: 'Reading every term' },
        { kind: 'table', headers: ['Term', 'Meaning'], rows: [
          ['$z - f(a,b)$', 'how far the plane rises above the height of the base point $P$'],
          ['$x - a$, $y - b$', 'how far we have moved from $(a,b)$ in the $x$- and $y$-directions'],
          ['$f_x(a,b)(x-a)$', 'rise produced by the east–west move, at the rate the surface climbs in the $x$-direction'],
          ['$f_y(a,b)(y-b)$', 'rise produced by the north–south move, at the rate the surface climbs in the $y$-direction'],
        ], caption: 'The tangent plane adds the two one-directional rises. Adding them is exactly what makes the plane linear.' },
        { kind: 'note', title: 'Geometric interpretation: a normal vector', body: [
          { kind: 'p', text: 'Rewriting (2) as $f_x(a,b)(x-a) + f_y(a,b)(y-b) - (z - z_0) = 0$ shows that $\\mathbf{n} = \\langle f_x(a,b),\\, f_y(a,b),\\, -1 \\rangle$ is normal to the tangent plane. Equivalently, the two tangent vectors $\\langle 1, 0, f_x \\rangle$ (along $C_1$) and $\\langle 0, 1, f_y \\rangle$ (along $C_2$) span the plane, and their cross product is $\\langle -f_x, -f_y, 1 \\rangle$, a multiple of $\\mathbf{n}$.' },
        ] },
        { kind: 'note', title: 'Algebraic interpretation', body: [
          { kind: 'p', text: 'Algebraically, (2) says that the tangent plane is the graph of the unique first-degree polynomial in $x - a$ and $y - b$ whose value and two first partial derivatives at $(a,b)$ agree with those of $f$. Check: the right side of (2) plus $f(a,b)$ equals $f(a,b)$ at $(a,b)$, its $x$-derivative is $f_x(a,b)$, and its $y$-derivative is $f_y(a,b)$.' },
        ] },
        { kind: 'example', title: 'Example 1 — Tangent plane to an elliptic paraboloid', problem: [
          { kind: 'p', text: 'Find the tangent plane to $z = x^2 + 3y^2$ at the point $(1, -1, 4)$.' },
        ], steps: [
          { do: 'Confirm the point is on the surface: $f(1,-1) = 1 + 3 = 4$.', why: 'Formula (2) uses $z_0 = f(a,b)$; if the given $z$ did not equal $f(a,b)$ the point would not be on the surface and there would be no tangent plane there.' },
          { do: 'Compute $f_x = 2x$ and $f_y = 6y$, so $f_x(1,-1) = 2$, $f_y(1,-1) = -6$.', why: 'These are the slopes of the traces in the planes $y = -1$ and $x = 1$, which by the derivation must be the coefficients $A$ and $B$.' },
          { do: 'Substitute: $z - 4 = 2(x - 1) - 6(y + 1)$, i.e. $z = 2x - 6y - 4$.', why: 'This is (2) with $(a,b) = (1,-1)$; note that $y - b = y + 1$. The partials are polynomials, hence continuous everywhere, so the hypothesis of the definition is met.' },
        ], answer: '$z = 2x - 6y - 4$', takeaway: 'A normal vector is $\\langle 2, -6, -1\\rangle$. Because the paraboloid curves upward, the plane lies below the surface near $(1,-1)$; e.g. at $(1.1, -1)$ the plane gives $4.2$ and the surface gives $4.21$.' },
        { kind: 'viz', viz: { id: 'tangent-plane', caption: 'The tangent plane to $z = x^2 + 3y^2$ at $(1,-1)$. Drag the test point toward the base point and watch the error readout $f - L$: it shrinks roughly like the square of the distance (halve the distance, the error drops to about a quarter). Move the base point $(a,b)$ and notice the plane tilts more steeply where the bowl is steeper.', config: { f: 'x^2 + 3y^2', a: 1, b: -1, range: 2.5 } } },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'linear-approximation',
      title: 'Linearization and linear approximation',
      blocks: [
        { kind: 'definition', title: 'Linearization', id: 'def-linearization', body: [
          { kind: 'p', text: 'The linear function whose graph is the tangent plane,' },
          { kind: 'math', tex: 'L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b),', label: '(3)' },
          { kind: 'p', text: 'is the **linearization** of $f$ at $(a,b)$, and the approximation $f(x,y) \\approx L(x,y)$ for $(x,y)$ near $(a,b)$ is the **linear (tangent plane) approximation**.' },
        ] },
        { kind: 'connection', title: 'One variable to two', body: [
          { kind: 'p', text: "In one variable, $L(x) = f(a) + f'(a)(x - a)$. The two-variable version simply adds one correction term per input direction. Freeze $y = b$ and (3) collapses to the one-variable linearization of $x \\mapsto f(x,b)$; freeze $x = a$ and you get the one for $y \\mapsto f(a,y)$." },
        ] },
        { kind: 'example', title: 'Example 2 — Approximating a value by hand', problem: [
          { kind: 'p', text: 'Let $f(x,y) = x^2\\sqrt{y}$. Find the linearization at $(3, 4)$ and use it to approximate $(2.98)^2\\sqrt{4.03}$.' },
        ], steps: [
          { do: '$f(3,4) = 9 \\cdot 2 = 18$.', why: 'The base point is chosen where $f$ is easy to evaluate exactly and is close to the target $(2.98, 4.03)$.' },
          { do: '$f_x = 2x\\sqrt{y}$, $f_y = \\dfrac{x^2}{2\\sqrt{y}}$; so $f_x(3,4) = 12$ and $f_y(3,4) = \\dfrac{9}{4}$.', why: 'Treat the other variable as a constant (14.3). Both partials are continuous on the region $y > 0$, which contains a disk around $(3,4)$, so $f$ is differentiable there (proved below) and $L$ is a genuine tangent-plane approximation.' },
          { do: '$L(x,y) = 18 + 12(x-3) + \\tfrac94 (y-4)$.', why: 'Formula (3).' },
          { do: '$L(2.98, 4.03) = 18 + 12(-0.02) + \\tfrac94(0.03) = 18 - 0.24 + 0.0675 = 17.8275$.', why: 'The increments $\\Delta x = -0.02$ and $\\Delta y = 0.03$ are small, so the neglected error is expected to be much smaller than the increments themselves.' },
          { do: 'Compare: the true value is $17.82728\\ldots$, an error of about $0.0002$.', why: 'The error is of order (distance)$^2 \\approx 0.0013$ times the size of second derivatives, consistent with the tangent plane being a first-order match.' },
        ], answer: '$L(x,y) = 18 + 12(x-3) + \\tfrac94(y-4)$, giving $(2.98)^2\\sqrt{4.03} \\approx 17.8275$.', takeaway: 'Choose the base point for easy exact evaluation, then let the partial derivatives carry you the short distance to the target.' },
        { kind: 'viz', viz: { id: 'tangent-plane', caption: 'Here $f = e^{-(x^2+y^2)}$ with base point $(0.5, -0.5)$. Move the test point in different directions at the same distance: the error is larger in directions where the surface bends more. Now move the base point to $(0,0)$: the tangent plane becomes horizontal because both partials vanish at the top of the bump.', config: { f: 'exp(-(x^2+y^2))', a: 0.5, b: -0.5, range: 2 } } },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'differentiability',
      title: 'Differentiability: when the tangent plane really is tangent',
      blocks: [
        { kind: 'heading', text: 'Partial derivatives are not enough' },
        { kind: 'p', text: 'The derivation of (2) only used two slices of the surface, along the $x$- and $y$-directions. A surface could behave perfectly along those two lines and badly along every other direction. Then the plane built from $f_x$ and $f_y$ would not approximate $f$ at all.' },
        { kind: 'example', title: 'Example 3 — Partial derivatives exist, but no tangent plane', problem: [
          { kind: 'p', text: 'Let $f(x,y) = \\dfrac{xy}{x^2 + y^2}$ for $(x,y) \\neq (0,0)$ and $f(0,0) = 0$. Show that $f_x(0,0)$ and $f_y(0,0)$ exist but that the "tangent plane" they produce does not approximate $f$ near the origin.' },
        ], steps: [
          { do: 'On the $x$-axis, $f(h, 0) = 0$ for every $h$, so $f_x(0,0) = \\lim_{h\\to 0} \\dfrac{f(h,0) - f(0,0)}{h} = \\lim_{h \\to 0} 0 = 0$.', why: 'At the origin the formula for $f$ does not apply, so we must use the limit definition of the partial derivative (14.3).' },
          { do: 'Likewise $f(0, h) = 0$, so $f_y(0,0) = 0$.', why: 'Same reasoning along the $y$-axis.' },
          { do: 'The candidate plane is $L(x,y) = 0 + 0\\cdot x + 0 \\cdot y = 0$.', why: 'Formula (3) with $f(0,0) = 0$ and both partials zero.' },
          { do: 'Along the line $y = x$ (with $x \\ne 0$): $f(x,x) = \\dfrac{x^2}{2x^2} = \\dfrac12$. So arbitrarily close to the origin, $f - L = \\tfrac12$.', why: 'An approximation must get better as we approach the base point; here the error stays at $1/2$ no matter how close we get. In fact $f$ is not even continuous at the origin (14.2).' },
        ], answer: 'Both partials are $0$ at the origin, but $f(x,x) = 1/2$ for all $x \\ne 0$, so $L \\equiv 0$ is not a good approximation: $f$ has no tangent plane at $(0,0)$.', takeaway: 'Existence of $f_x$ and $f_y$ is information about two lines only. A tangent plane must control $f$ in every direction at once.' },
        { kind: 'viz', viz: { id: 'surface-explorer', caption: 'The surface $z = xy/(x^2+y^2)$ near the origin. Rotate it: along both axes the height is $0$, but along $y = x$ it sits at $1/2$ and along $y = -x$ at $-1/2$. Inspect points closer and closer to the origin along different rays and notice the height depends only on the direction, never settling down. No plane can hug this surface at the origin.', config: { f: 'x y/(x^2+y^2)', range: 1.5, presets: ['x y/(x^2+y^2)', 'x^2 y/(x^2+y^2)', '2x^2 + y^2'] } } },
        { kind: 'heading', text: 'The definition' },
        { kind: 'p', text: 'In one variable, $f$ is differentiable at $a$ when $\\Delta y = f\'(a)\\Delta x + \\varepsilon \\Delta x$ with $\\varepsilon \\to 0$ as $\\Delta x \\to 0$: the error is small even compared with $\\Delta x$. The two-variable definition copies this, with one error term per input.' },
        { kind: 'definition', title: 'Differentiability', id: 'def-differentiable', body: [
          { kind: 'p', text: 'Let $z = f(x,y)$ and $\\Delta z = f(a + \\Delta x, b + \\Delta y) - f(a,b)$. We say $f$ is **differentiable at $(a,b)$** if $f_x(a,b)$ and $f_y(a,b)$ exist and $\\Delta z$ can be written as' },
          { kind: 'math', tex: '\\Delta z = f_x(a,b)\\,\\Delta x + f_y(a,b)\\,\\Delta y + \\varepsilon_1 \\Delta x + \\varepsilon_2 \\Delta y,', label: '(4)' },
          { kind: 'p', text: 'where $\\varepsilon_1$ and $\\varepsilon_2$ are functions of $(\\Delta x, \\Delta y)$ that tend to $0$ as $(\\Delta x, \\Delta y) \\to (0,0)$.' },
        ] },
        { kind: 'why', title: 'Why the definition is built this way', body: [
          { kind: 'p', text: 'The first two terms of (4) are exactly $L(a+\\Delta x, b+\\Delta y) - f(a,b)$, the change predicted by the tangent plane. The last two terms are the error. Writing the error as $\\varepsilon_1\\Delta x + \\varepsilon_2 \\Delta y$ with $\\varepsilon_i \\to 0$ says the error is not just small, but small *relative to the size of the step*. Mere smallness is not enough: any continuous $f$ has $\\Delta z \\to 0$, yet that says nothing about planes.' },
          { kind: 'p', text: 'Crucially, $(\\Delta x, \\Delta y) \\to (0,0)$ is a two-variable limit (14.2): the errors must vanish along every path of approach, not just along the axes. That is precisely what failed in Example 3.' },
        ] },
        { kind: 'theorem', title: 'Equivalent form: error over distance', id: 'thm-error-distance', body: [
          { kind: 'p', text: 'With $L$ the linearization at $(a,b)$, $f$ is differentiable at $(a,b)$ if and only if' },
          { kind: 'math', tex: '\\lim_{(x,y)\\to(a,b)} \\frac{f(x,y) - L(x,y)}{\\sqrt{(x-a)^2 + (y-b)^2}} = 0.' },
          { kind: 'p', text: 'In words: the tangent-plane error is negligible compared with the distance to the base point.' },
        ] },
        { kind: 'proof', of: 'Equivalence of the $\\varepsilon$ form and the error-over-distance form', theoremId: 'thm-error-distance', assumptions: ['$f_x(a,b)$ and $f_y(a,b)$ exist, so $L$ is defined.', 'Write $\\Delta x = x - a$, $\\Delta y = y - b$, $d = \\sqrt{\\Delta x^2 + \\Delta y^2}$, and $E = f(x,y) - L(x,y)$.'], strategy: 'Both statements say the error $E$ is small compared with the step; we convert one form of "small compared with the step" into the other using $|\\Delta x| \\le d$, $|\\Delta y| \\le d$.', steps: [
          { claim: '($\\varepsilon$ form $\\Rightarrow$ limit) If (4) holds, then $E = \\varepsilon_1 \\Delta x + \\varepsilon_2 \\Delta y$, so $\\dfrac{|E|}{d} \\le |\\varepsilon_1|\\dfrac{|\\Delta x|}{d} + |\\varepsilon_2|\\dfrac{|\\Delta y|}{d} \\le |\\varepsilon_1| + |\\varepsilon_2|$.', justification: 'Triangle inequality, and each coordinate of a vector is at most its length, so $|\\Delta x|/d \\le 1$ and $|\\Delta y|/d \\le 1$.' },
          { claim: 'Since $\\varepsilon_1, \\varepsilon_2 \\to 0$, $|E|/d \\to 0$.', justification: 'Squeeze Theorem: $0 \\le |E|/d \\le |\\varepsilon_1| + |\\varepsilon_2| \\to 0$.', uses: ['Squeeze Theorem'] },
          { claim: '(limit $\\Rightarrow$ $\\varepsilon$ form) Suppose $E/d \\to 0$. For $(\\Delta x, \\Delta y) \\neq (0,0)$ define $\\varepsilon_1 = \\dfrac{E\\,\\Delta x}{d^2}$ and $\\varepsilon_2 = \\dfrac{E\\,\\Delta y}{d^2}$ (and $\\varepsilon_1 = \\varepsilon_2 = 0$ at the origin).', justification: 'We are free to choose any functions that make (4) true and tend to $0$; this choice splits the error in proportion to the step components.' },
          { claim: 'Then $\\varepsilon_1 \\Delta x + \\varepsilon_2 \\Delta y = E\\,\\dfrac{\\Delta x^2 + \\Delta y^2}{d^2} = E$, so (4) holds, and $|\\varepsilon_i| \\le \\dfrac{|E|}{d} \\to 0$.', justification: 'Direct algebra, then $|\\Delta x|/d \\le 1$ and the hypothesis $E/d \\to 0$.' },
        ], conclusion: 'The two descriptions of differentiability are equivalent; use whichever is more convenient.' },
        { kind: 'heading', text: 'A practical test' },
        { kind: 'p', text: 'Checking (4) directly is often awkward. The following theorem gives a condition that is easy to verify for almost every formula you meet.' },
        { kind: 'theorem', title: 'Continuous partials imply differentiability', id: 'thm-cont-partials', body: [
          { kind: 'p', text: 'If $f_x$ and $f_y$ exist on some open disk centred at $(a,b)$ and are continuous at $(a,b)$, then $f$ is differentiable at $(a,b)$.' },
        ] },
        { kind: 'proof', of: 'Continuous partial derivatives imply differentiability', theoremId: 'thm-cont-partials', assumptions: [
          '(H1) There is an open disk $D$ centred at $(a,b)$ on which $f_x$ and $f_y$ exist.',
          '(H2) $f_x$ and $f_y$ are continuous at $(a,b)$.',
          'Let $r$ be the radius of $D$ and take $(\\Delta x, \\Delta y)$ with $\\Delta x^2 + \\Delta y^2 < r^2$. Then every point of the rectangle with corners $(a,b)$ and $(a+\\Delta x, b+\\Delta y)$ lies in the disk of radius $r$ about $(a,b)$, that is, in $D$: such a point $(x,y)$ has $|x-a| \\le |\\Delta x|$ and $|y-b| \\le |\\Delta y|$, so its distance from $(a,b)$ is at most $\\sqrt{\\Delta x^2 + \\Delta y^2} < r$.',
        ], strategy: 'Move from $(a,b)$ to $(a+\\Delta x, b+\\Delta y)$ in two legs, first vertically then horizontally, so that on each leg only one variable changes. On each leg apply the one-variable Mean Value Theorem, which turns a difference of $f$-values into a partial derivative evaluated at some intermediate point. Continuity of the partials at $(a,b)$ then shows those intermediate values are close to $f_x(a,b)$ and $f_y(a,b)$.', steps: [
          { claim: '$\\Delta z = \\big[f(a+\\Delta x, b+\\Delta y) - f(a, b+\\Delta y)\\big] + \\big[f(a, b+\\Delta y) - f(a,b)\\big]$.', justification: 'Add and subtract $f(a, b+\\Delta y)$. The first bracket changes only $x$ (along the horizontal leg $y = b + \\Delta y$); the second changes only $y$ (along the vertical leg $x = a$). All points involved lie in $D$, by the choice of $(\\Delta x, \\Delta y)$.' },
          { claim: 'Let $g(x) = f(x, b + \\Delta y)$ for $x$ between $a$ and $a + \\Delta x$. Then $g$ is differentiable there with $g\'(x) = f_x(x, b+\\Delta y)$, and hence also continuous.', justification: 'By (H1), $f_x$ exists at every point of the horizontal leg, and the derivative of $x \\mapsto f(x, b+\\Delta y)$ is by definition the partial derivative $f_x$. A differentiable function of one variable is continuous.' },
          { claim: 'There is a number $u$ between $a$ and $a + \\Delta x$ with $f(a+\\Delta x, b+\\Delta y) - f(a, b+\\Delta y) = f_x(u, b+\\Delta y)\\,\\Delta x$.', justification: 'Mean Value Theorem applied to $g$ on the interval between $a$ and $a + \\Delta x$: its hypotheses (continuous on the closed interval, differentiable on the open one) were verified in the previous step. If $\\Delta x = 0$ both sides are $0$ and any $u$ works.', uses: ['Mean Value Theorem'] },
          { claim: 'Similarly, with $h(y) = f(a, y)$, there is $v$ between $b$ and $b + \\Delta y$ with $f(a, b+\\Delta y) - f(a,b) = f_y(a, v)\\,\\Delta y$.', justification: 'By (H1), $h\'(y) = f_y(a,y)$ exists along the vertical leg, so $h$ is continuous and differentiable there and the Mean Value Theorem applies a second time.', uses: ['Mean Value Theorem'] },
          { claim: '$\\Delta z = f_x(u, b+\\Delta y)\\Delta x + f_y(a, v)\\Delta y = f_x(a,b)\\Delta x + f_y(a,b)\\Delta y + \\varepsilon_1 \\Delta x + \\varepsilon_2 \\Delta y$, where $\\varepsilon_1 = f_x(u, b + \\Delta y) - f_x(a,b)$ and $\\varepsilon_2 = f_y(a, v) - f_y(a,b)$.', justification: 'Substitute the two MVT results into the first step, then add and subtract $f_x(a,b)\\Delta x$ and $f_y(a,b)\\Delta y$. This is already the shape of (4); it remains to show $\\varepsilon_1, \\varepsilon_2 \\to 0$.' },
          { claim: 'As $(\\Delta x, \\Delta y) \\to (0,0)$: $(u, b+\\Delta y) \\to (a,b)$ and $(a, v) \\to (a,b)$.', justification: '$|u - a| \\le |\\Delta x|$ and $|v - b| \\le |\\Delta y|$ because $u$ and $v$ lie between the endpoints of their intervals (Squeeze Theorem).', uses: ['Squeeze Theorem'] },
          { claim: '$\\varepsilon_1 \\to 0$ and $\\varepsilon_2 \\to 0$.', justification: 'By (H2), $f_x$ is continuous at $(a,b)$, so $f_x$ evaluated at points tending to $(a,b)$ tends to $f_x(a,b)$; the same for $f_y$. (Note: $u$ and $v$ depend on $\\Delta x, \\Delta y$, but continuity handles any points converging to $(a,b)$.)', uses: ['Definition of continuity (14.2)'] },
        ], conclusion: 'Equation (4) holds with $\\varepsilon_1, \\varepsilon_2 \\to 0$, so $f$ is differentiable at $(a,b)$. Consequently every function built from polynomials, exponentials, logarithms, trigonometric functions and roots by the usual operations is differentiable at interior points of the region where its partial derivatives are given by continuous formulas.', ifAssumptionFails: 'Drop (H2) and the conclusion can fail: for $f(x,y) = xy/(x^2+y^2)$, $f(0,0)=0$ (Example 3), $f_x$ and $f_y$ exist everywhere, but $f_x(x,y) = \\dfrac{y(y^2 - x^2)}{(x^2+y^2)^2}$ is unbounded near the origin (on the $y$-axis it equals $1/y$), so it is not continuous at $(0,0)$ — and $f$ is not differentiable there. On the other hand the hypothesis is only sufficient, not necessary: $f(x,y) = (x^2+y^2)\\sin\\big(1/\\sqrt{x^2+y^2}\\big)$, $f(0,0) = 0$, is differentiable at the origin although its partial derivatives oscillate and are discontinuous there (Exercise 14.4-E13).' },
        { kind: 'theorem', title: 'Differentiable implies continuous', id: 'thm-diff-cont', body: [
          { kind: 'p', text: 'If $f$ is differentiable at $(a,b)$, then $f$ is continuous at $(a,b)$.' },
        ] },
        { kind: 'proof', of: 'Differentiability implies continuity', theoremId: 'thm-diff-cont', assumptions: ['$f$ is differentiable at $(a,b)$, so (4) holds with $\\varepsilon_1, \\varepsilon_2 \\to 0$.'], strategy: 'Continuity means $\\Delta z \\to 0$ as $(\\Delta x, \\Delta y) \\to (0,0)$. Every term on the right of (4) is a product of a bounded or vanishing factor with $\\Delta x$ or $\\Delta y$.', steps: [
          { claim: 'As $(\\Delta x, \\Delta y) \\to (0,0)$: $f_x(a,b)\\Delta x \\to 0$ and $f_y(a,b)\\Delta y \\to 0$.', justification: '$f_x(a,b)$ and $f_y(a,b)$ are fixed numbers, multiplied by quantities tending to $0$.' },
          { claim: '$\\varepsilon_1\\Delta x \\to 0$ and $\\varepsilon_2 \\Delta y \\to 0$.', justification: 'Products of two quantities that each tend to $0$ (limit laws).', uses: ['Limit laws'] },
          { claim: '$\\lim_{(\\Delta x,\\Delta y)\\to(0,0)} f(a+\\Delta x, b+\\Delta y) = f(a,b)$.', justification: 'By (4) and the two previous steps, $\\Delta z = f(a+\\Delta x, b+\\Delta y) - f(a,b) \\to 0$. Setting $x = a + \\Delta x$, $y = b + \\Delta y$ this is $\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)$.', uses: ['Definition of continuity (14.2)'] },
        ], conclusion: '$f$ is continuous at $(a,b)$.', ifAssumptionFails: 'Having only partial derivatives does not give continuity: the function of Example 3 has both partials at the origin but is discontinuous there. The contrapositive is a quick test: a function discontinuous at a point cannot be differentiable there. The converse of the theorem is false too: $f(x,y) = |x| + |y|$ is continuous at the origin but has no $f_x(0,0)$.' },
        { kind: 'table', headers: ['Property at $(a,b)$', 'Implies'], rows: [
          ['$f_x, f_y$ continuous near $(a,b)$', 'differentiable'],
          ['differentiable', 'continuous, and $f_x, f_y$ exist'],
          ['$f_x, f_y$ exist', 'nothing more (not even continuity)'],
          ['continuous', 'nothing more (partials may fail to exist)'],
        ], caption: 'The chain of implications; none of the arrows reverses.' },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'differentials',
      title: 'Differentials and error estimation',
      blocks: [
        { kind: 'p', text: 'In one variable, the differential $dy = f\'(x)\\,dx$ is the change along the tangent line. In two variables we let $dx$ and $dy$ be independent variables (any increments we like) and define the change along the tangent plane.' },
        { kind: 'definition', title: 'Total differential', id: 'def-differential', body: [
          { kind: 'math', tex: 'dz = f_x(x,y)\\,dx + f_y(x,y)\\,dy = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy.' },
          { kind: 'p', text: 'With $dx = \\Delta x$ and $dy = \\Delta y$, $dz$ is the change in height of the tangent plane, whereas $\\Delta z$ is the actual change of $f$. For differentiable $f$, (4) says $\\Delta z - dz = \\varepsilon_1 dx + \\varepsilon_2 dy$, so $\\Delta z \\approx dz$ for small increments.' },
        ] },
        { kind: 'why', title: 'Why differentials are useful for errors', body: [
          { kind: 'p', text: 'Measured inputs carry uncertainty. If $x$ is off by at most $|dx|$ and $y$ by at most $|dy|$, then the computed output is off by approximately $|dz| \\le |f_x|\\,|dx| + |f_y|\\,|dy|$ (triangle inequality). We assume the worst case: both errors push the output the same way. Dividing by $z$ gives the **relative error** $dz/z$, often expressed in percent, which is what an engineer usually quotes.' },
        ] },
        { kind: 'example', title: 'Example 4 — Volume of a machined cylinder', problem: [
          { kind: 'p', text: 'A cylindrical steel pin is measured to have radius $r = 5$ cm and height $h = 12$ cm, with possible measurement errors of at most $0.05$ cm in $r$ and $0.1$ cm in $h$. Estimate the maximum error and the relative error in the computed volume $V = \\pi r^2 h$.' },
        ], steps: [
          { do: '$dV = V_r\\,dr + V_h\\,dh = 2\\pi r h\\,dr + \\pi r^2\\,dh$.', why: 'The total differential; $V_r = 2\\pi r h$ treats $h$ as constant and $V_h = \\pi r^2$ treats $r$ as constant. Both partials are polynomials, so $V$ is differentiable and $dV \\approx \\Delta V$.' },
          { do: 'Worst case $|dr| = 0.05$, $|dh| = 0.1$, both with the same sign: $|dV| \\le 2\\pi(5)(12)(0.05) + \\pi(25)(0.1) = 6\\pi + 2.5\\pi = 8.5\\pi \\approx 26.7$ cm$^3$.', why: 'Both coefficients are positive, so the error is largest when $dr$ and $dh$ are both at their maximum and of the same sign (triangle inequality).' },
          { do: '$V = \\pi (25)(12) = 300\\pi \\approx 942.5$ cm$^3$, so the relative error is $\\dfrac{8.5\\pi}{300\\pi} \\approx 0.0283$, about $2.8\\%$.', why: 'Relative error compares the error to the size of the quantity, which is what tells us whether the error matters.' },
          { do: 'Shortcut check: $\\dfrac{dV}{V} = 2\\dfrac{dr}{r} + \\dfrac{dh}{h} = 2(1\\%) + 0.83\\% \\approx 2.83\\%$.', why: 'Dividing $dV$ by $V = \\pi r^2 h$ term by term. For products of powers, relative errors combine as exponent-weighted sums of the inputs\' relative errors.' },
        ], answer: 'Maximum error about $8.5\\pi \\approx 26.7$ cm$^3$; relative error about $2.8\\%$.', takeaway: 'The radius enters squared, so its 1% uncertainty contributes twice as much as it would on its own: improving the radius measurement pays off most.' },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'three-variables',
      title: 'Functions of three or more variables',
      blocks: [
        { kind: 'p', text: 'Nothing in the ideas above depends on having exactly two inputs. For $w = f(x,y,z)$ the linearization at $(a,b,c)$ is' },
        { kind: 'math', tex: 'L(x,y,z) = f(a,b,c) + f_x(a,b,c)(x-a) + f_y(a,b,c)(y-b) + f_z(a,b,c)(z-c),' },
        { kind: 'p', text: 'differentiability means $\\Delta w = f_x\\Delta x + f_y\\Delta y + f_z \\Delta z + \\varepsilon_1\\Delta x + \\varepsilon_2\\Delta y + \\varepsilon_3\\Delta z$ with all $\\varepsilon_i \\to 0$, continuous partials again guarantee it (the same proof with three legs and three applications of the Mean Value Theorem), and the differential is $dw = f_x\\,dx + f_y\\,dy + f_z\\,dz$. The graph now lives in four dimensions, so we lose the tangent-plane picture (the graph of $L$ is a "tangent hyperplane"), but the approximation works identically.' },
        { kind: 'example', title: 'Example 5 — A three-variable approximation', problem: [
          { kind: 'p', text: 'Use a linear approximation of $f(x,y,z) = x\\sqrt{yz}$ at $(2, 4, 1)$ to estimate $2.03\\sqrt{(3.9)(1.02)}$.' },
        ], steps: [
          { do: '$f(2,4,1) = 2\\sqrt4 = 4$.', why: 'Base point with an exact square root, close to the target.' },
          { do: '$f_x = \\sqrt{yz} = 2$, $f_y = \\dfrac{xz}{2\\sqrt{yz}} = \\dfrac{2}{4} = \\dfrac12$, $f_z = \\dfrac{xy}{2\\sqrt{yz}} = \\dfrac{8}{4} = 2$ at $(2,4,1)$.', why: 'Chain rule in one variable for the square root, the other variables held constant. The partials are continuous where $yz > 0$, a region containing a ball around $(2,4,1)$, so $f$ is differentiable there.' },
          { do: '$L = 4 + 2(0.03) + \\tfrac12(-0.1) + 2(0.02) = 4 + 0.06 - 0.05 + 0.04 = 4.05$.', why: 'Increments $\\Delta x = 0.03$, $\\Delta y = -0.1$, $\\Delta z = 0.02$ plugged into the linearization.' },
          { do: 'True value: $4.0488\\ldots$', why: 'Checking against a calculator shows the error ($\\approx 0.0012$) is far smaller than the increments.' },
        ], answer: '$2.03\\sqrt{(3.9)(1.02)} \\approx 4.05$ (true value $\\approx 4.0488$).' },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'applied-investigation',
      title: 'Applied investigation: shaving drag off a swimmer',
      blocks: [
        { kind: 'p', text: 'Competitive swimwear manufacturers advertise suits that reduce drag. How much can a few percent of drag reduction be worth in a race? Linear approximation lets us answer quickly, and then check how good the quick answer is.' },
        { kind: 'heading', text: 'The model' },
        { kind: 'p', text: 'At racing speeds the water resistance on a swimmer is modelled by the quadratic drag law' },
        { kind: 'math', tex: 'F = \\tfrac12 \\rho\\, C\\, A\\, v^2,' },
        { kind: 'p', text: 'where $\\rho \\approx 1000$ kg/m$^3$ is the density of water, $C$ the (dimensionless) drag coefficient, which depends on shape and surface texture, $A$ the frontal area in m$^2$, and $v$ the speed in m/s. Take as a baseline $C = 0.6$, $A = 0.08$ m$^2$, $v = 2$ m/s, so $F = \\tfrac12(1000)(0.6)(0.08)(4) = 96$ N. (These are illustrative round numbers, not measured data.)' },
        { kind: 'heading', text: 'Step 1: relative change in drag' },
        { kind: 'p', text: 'Taking the differential and dividing by $F$ gives' },
        { kind: 'math', tex: '\\frac{dF}{F} = \\frac{dC}{C} + \\frac{dA}{A} + 2\\,\\frac{dv}{v}.' },
        { kind: 'p', text: 'Suppose a new suit lowers $C$ by $4\\%$ (smoother surface) and compresses the body so $A$ falls by $2\\%$, at the same speed. Then $dF/F \\approx -4\\% - 2\\% = -6\\%$, about $5.8$ N less. The exact factor is $0.96 \\times 0.98 = 0.9408$, a $5.92\\%$ reduction: the linear estimate is off by less than $0.1$ percentage point, because the neglected cross term $(-0.04)(-0.02)$ is tiny.' },
        { kind: 'heading', text: 'Step 2: what does that buy in speed?' },
        { kind: 'p', text: 'A swimmer can sustain roughly a fixed mechanical power $P = Fv = \\tfrac12\\rho C A v^3$. Holding $P$ fixed, $dP = 0$, so $0 = \\dfrac{dC}{C} + \\dfrac{dA}{A} + 3\\dfrac{dv}{v}$ and' },
        { kind: 'math', tex: '\\frac{dv}{v} = -\\frac13\\left(\\frac{dC}{C} + \\frac{dA}{A}\\right) = -\\frac13(-6\\%) = 2\\%.' },
        { kind: 'p', text: 'The exact answer is $(1/0.9408)^{1/3} - 1 \\approx 2.05\\%$. Over a 100 m race at about $2$ m/s (around $50$ s), a $2\\%$ speed gain saves roughly $1$ second — the margin between a podium and fourth place in many elite finals.' },
        { kind: 'heading', text: 'Questions to investigate' },
        { kind: 'list', ordered: true, items: [
          'Which matters more for speed: a $3\\%$ cut in $C$ or a $3\\%$ cut in $A$? Explain using the formula for $dv/v$.',
          'Why is the speed gain only one third of the drag reduction? Relate the $1/3$ to the exponent of $v$ in $P$.',
          'If a suit cuts $C$ by $10\\%$, compare the linear estimate of $dv/v$ with the exact value. When does the linear estimate start to mislead?',
          'Real drag also includes wave drag, which grows faster than $v^2$ near the surface. If $F \\propto v^{n}$ with $n > 2$, how does the speed gain change?',
        ] },
        { kind: 'connection', title: 'What the investigation illustrates', body: [
          { kind: 'p', text: 'For a product of powers $F = k\\,x^p y^q z^r$, differentials turn multiplication into addition: $dF/F = p\\,dx/x + q\\,dy/y + r\\,dz/z$. This is the same structure as taking logarithms, and it explains why engineers quote tolerances in percent.' },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'common-mistakes',
      title: 'Common mistakes',
      blocks: [
        { kind: 'warning', title: 'Evaluating the partials at the wrong point', body: [
          { kind: 'p', text: 'In $L(x,y) = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$ the coefficients are *numbers*, the partials evaluated at the base point. Leaving $f_x(x,y)$ in place makes $L$ nonlinear and wrong.' },
        ] },
        { kind: 'warning', title: 'Forgetting $(x - a)$ and writing $f_x(a,b)\\,x$', body: [
          { kind: 'p', text: 'The plane must pass through $P$. Writing $z = f(a,b) + f_x(a,b)x + f_y(a,b)y$ gives a plane with the right tilt that misses the point (unless $a = b = 0$).' },
        ] },
        { kind: 'warning', title: '"The partials exist, so $f$ is differentiable"', body: [
          { kind: 'p', text: 'False in two variables (Example 3). Unlike in one variable, existence of partial derivatives does not imply differentiability or even continuity. Check continuity of the partials, or use the definition directly.' },
        ] },
        { kind: 'warning', title: 'Letting errors cancel', body: [
          { kind: 'p', text: 'For a maximum error estimate use $|f_x||dx| + |f_y||dy|$. Plugging signed errors can make terms cancel and underestimate the worst case.' },
        ] },
        { kind: 'warning', title: 'Confusing $dz$ and $\\Delta z$', body: [
          { kind: 'p', text: '$\\Delta z$ is the actual change in $f$; $dz$ is the change along the tangent plane. They agree only approximately, and the approximation is good only for small increments.' },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'connections',
      title: 'Connections',
      blocks: [
        { kind: 'connection', title: 'Back to Chapter 12: planes and normals', body: [
          { kind: 'p', text: 'The tangent plane is a plane in the sense of Chapter 12 with normal $\\langle f_x, f_y, -1\\rangle$. In 14.6 we will see the same normal arise as the gradient of $F(x,y,z) = f(x,y) - z$, which extends tangent planes to level surfaces that are not graphs.' },
        ] },
        { kind: 'connection', title: 'Back to Chapter 13: tangent vectors', body: [
          { kind: 'p', text: 'Any smooth curve $\\mathbf r(t)$ lying on the surface through $P$ has tangent vector $\\mathbf r\'(t_0)$ in the tangent plane when $f$ is differentiable — the plane contains the tangent lines of all such curves, not just the two traces. This is a consequence of the chain rule (14.5).' },
        ] },
        { kind: 'connection', title: 'Forward: chain rule, gradient, optimization', body: [
          { kind: 'p', text: 'Differentiability is the hypothesis of the chain rule (14.5): its proof divides the $\\varepsilon$-form (4) by $\\Delta t$. Directional derivatives (14.6) are slopes of the tangent plane in arbitrary directions, which only make sense because the tangent plane approximates $f$ in all directions. At a local maximum or minimum of a differentiable function (14.7) the tangent plane must be horizontal.' },
        ] },
      ],
    },
  ],
  // ====================================================================
  exercises: [
    {
      id: '14.4-E1', difficulty: 'introductory', type: 'computational',
      statement: 'Find an equation of the tangent plane to $z = x^2 - 3xy + y^3$ at the point $(2, 1, -1)$. Give $z$ as a function of $x$ and $y$.',
      hints: ['Check that $f(2,1) = -1$.', 'Compute $f_x$ and $f_y$, then evaluate them at $(2,1)$.'],
      solutionSteps: [
        { do: '$f(2,1) = 4 - 6 + 1 = -1$, so the point is on the surface.', why: 'The tangent plane formula uses $z_0 = f(a,b)$.' },
        { do: '$f_x = 2x - 3y$, $f_y = -3x + 3y^2$; at $(2,1)$: $f_x = 1$, $f_y = -3$.', why: 'Partial derivatives treating the other variable as constant.' },
        { do: '$z + 1 = 1(x - 2) - 3(y - 1)$, so $z = x - 3y$.', why: 'Tangent plane formula; polynomial partials are continuous, so $f$ is differentiable and the plane is genuinely tangent.' },
      ],
      commonMistakes: ['Using $f_x(x,y)$ unevaluated, producing a non-linear "plane".', 'Dropping the shift and writing $z = -1 + x - 3y$.'],
      finalAnswer: '$z = x - 3y$',
      check: { kind: 'expression', expected: 'x - 3y', variables: ['x', 'y'] },
      references: ['14.4/tangent-planes'],
    },
    {
      id: '14.4-E2', difficulty: 'introductory', type: 'computational',
      statement: 'Find the linearization $L(x,y)$ of $f(x,y) = \\sqrt{x + 2y}$ at $(1, 4)$.',
      hints: ['$f(1,4) = \\sqrt 9 = 3$.', 'Use the chain rule for the square root: $f_x = \\dfrac{1}{2\\sqrt{x+2y}}$.'],
      solutionSteps: [
        { do: '$f(1,4) = 3$.', why: 'Base value.' },
        { do: '$f_x = \\dfrac{1}{2\\sqrt{x+2y}}$, $f_y = \\dfrac{2}{2\\sqrt{x+2y}}$, so $f_x(1,4) = \\tfrac16$, $f_y(1,4) = \\tfrac13$.', why: 'One-variable chain rule with the other variable held fixed.' },
        { do: '$L(x,y) = 3 + \\tfrac16(x - 1) + \\tfrac13 (y - 4)$.', why: 'Linearization formula; partials are continuous where $x + 2y > 0$, which includes a disk around $(1,4)$.' },
      ],
      commonMistakes: ['Forgetting the factor $2$ from the inner derivative in $f_y$.', 'Evaluating the partials at the target point instead of the base point.'],
      finalAnswer: '$L(x,y) = 3 + \\frac{x-1}{6} + \\frac{y-4}{3}$',
      check: { kind: 'expression', expected: '3 + (x-1)/6 + (y-4)/3', variables: ['x', 'y'] },
      references: ['14.4/linear-approximation'],
    },
    {
      id: '14.4-E3', difficulty: 'introductory', type: 'application',
      statement: 'Use the linearization from Exercise 14.4-E2 to approximate $\\sqrt{1.12 + 2(3.95)}$. Give your answer to four decimal places.',
      hints: ['$\\Delta x = 0.12$ and $\\Delta y = -0.05$.'],
      solutionSteps: [
        { do: '$L(1.12, 3.95) = 3 + \\tfrac16(0.12) + \\tfrac13(-0.05) = 3 + 0.02 - 0.016667$.', why: 'The point $(1.12, 3.95)$ is close to the base point $(1,4)$.' },
        { do: '$\\approx 3.0033$. (Exact: $\\sqrt{9.02} \\approx 3.003331$.)', why: 'Comparing shows an error of about $2\\times10^{-6}$.' },
      ],
      commonMistakes: ['Using $\\Delta y = +0.05$ (sign error).'],
      finalAnswer: '$\\approx 3.0033$',
      check: { kind: 'number', expected: 3.00333, tolerance: 0.0005 },
      references: ['14.4/linear-approximation'],
    },
    {
      id: '14.4-E4', difficulty: 'introductory', type: 'conceptual',
      statement: 'Which statement about a function $f(x,y)$ at the point $(a,b)$ is **always** true?',
      hints: ['Recall the chain of implications summarised at the end of the differentiability part.'],
      solutionSteps: [
        { do: 'Option A fails for $xy/(x^2+y^2)$ at the origin; option B fails for $|x| + |y|$; option D fails for $(x^2+y^2)\\sin(1/\\sqrt{x^2+y^2})$.', why: 'Each is a known counterexample in this section.' },
        { do: 'Option C is the theorem "differentiable implies continuous".', why: 'Proved from the $\\varepsilon$ form (4).' },
      ],
      commonMistakes: ['Carrying over "derivative exists ⇒ continuous" from one variable to partial derivatives.'],
      finalAnswer: 'C',
      check: { kind: 'choice', options: [
        'A. If $f_x(a,b)$ and $f_y(a,b)$ exist, then $f$ is differentiable at $(a,b)$.',
        'B. If $f$ is continuous at $(a,b)$, then $f_x(a,b)$ exists.',
        'C. If $f$ is differentiable at $(a,b)$, then $f$ is continuous at $(a,b)$.',
        'D. If $f$ is differentiable at $(a,b)$, then $f_x$ is continuous at $(a,b)$.',
      ], correctIndex: 2 },
      references: ['14.4/differentiability'],
    },
    {
      id: '14.4-E5', difficulty: 'intermediate', type: 'computational',
      statement: 'For $z = e^{2x}\\cos(3y)$ find the differential $dz$, then evaluate it at $(0,0)$ with $dx = 0.02$, $dy = 0.01$. Compare with $\\Delta z$.',
      hints: ['$z_x = 2e^{2x}\\cos 3y$, $z_y = -3e^{2x}\\sin 3y$.'],
      solutionSteps: [
        { do: '$dz = 2e^{2x}\\cos(3y)\\,dx - 3e^{2x}\\sin(3y)\\,dy$.', why: 'Definition of the total differential.' },
        { do: 'At $(0,0)$: $dz = 2(0.02) - 0 = 0.04$.', why: '$\\cos 0 = 1$ and $\\sin 0 = 0$, so the $y$-increment has no first-order effect there.' },
        { do: '$\\Delta z = e^{0.04}\\cos(0.03) - 1 \\approx 0.04034$.', why: 'Actual change; the small difference comes from second-order terms.' },
      ],
      commonMistakes: ['Forgetting the chain-rule factors $2$ and $3$.', 'Concluding $dy$ is irrelevant everywhere because it is at $(0,0)$.'],
      finalAnswer: '$dz = 2e^{2x}\\cos 3y\\,dx - 3e^{2x}\\sin 3y\\,dy$; at the given values $dz = 0.04$ (while $\\Delta z \\approx 0.0403$).',
      check: { kind: 'number', expected: 0.04, tolerance: 0.0005 },
      references: ['14.4/differentials'],
    },
    {
      id: '14.4-E6', difficulty: 'intermediate', type: 'application',
      statement: 'The gravitational acceleration is estimated from a pendulum by $g = 4\\pi^2 L / T^2$. The length $L$ is measured with relative error at most $0.5\\%$ and the period $T$ with relative error at most $0.2\\%$. Estimate the maximum relative error in $g$, in percent.',
      hints: ['Compute $dg/g$; it should involve only $dL/L$ and $dT/T$.'],
      solutionSteps: [
        { do: '$dg = \\dfrac{4\\pi^2}{T^2}dL - \\dfrac{8\\pi^2 L}{T^3}dT$, so $\\dfrac{dg}{g} = \\dfrac{dL}{L} - 2\\dfrac{dT}{T}$.', why: 'Divide the differential by $g = 4\\pi^2 L/T^2$ term by term.' },
        { do: '$\\left|\\dfrac{dg}{g}\\right| \\le 0.5\\% + 2(0.2\\%) = 0.9\\%$.', why: 'Worst case: the errors have signs that add (triangle inequality).' },
      ],
      commonMistakes: ['Subtracting: $0.5\\% - 0.4\\% = 0.1\\%$, which lets the errors cancel.', 'Forgetting the exponent $2$ on $T$.'],
      finalAnswer: 'About $0.9\\%$.',
      check: { kind: 'number', expected: 0.9, tolerance: 0.01 },
      references: ['14.4/differentials'],
    },
    {
      id: '14.4-E7', difficulty: 'intermediate', type: 'geometric',
      statement: 'Find the point on the paraboloid $z = x^2 + 2y^2$ at which the tangent plane is parallel to the plane $4x + 8y - z = 7$. Enter the $z$-coordinate of that point.',
      hints: ['A normal to the tangent plane is $\\langle f_x, f_y, -1\\rangle$.', 'Parallel planes have parallel normals.'],
      solutionSteps: [
        { do: 'Tangent plane normal: $\\langle 2x, 4y, -1\\rangle$. Given plane normal: $\\langle 4, 8, -1\\rangle$.', why: 'Rewrite the tangent plane as $f_x(x-a) + f_y(y-b) - (z - z_0) = 0$.' },
        { do: 'Both have third component $-1$, so parallel means equal: $2x = 4$, $4y = 8$, giving $x = 2$, $y = 2$.', why: 'If $\\langle 2x, 4y, -1 \\rangle = k\\langle 4, 8, -1\\rangle$ then $k = 1$ from the last component.' },
        { do: '$z = 4 + 8 = 12$. The point is $(2, 2, 12)$.', why: 'The point must lie on the surface.' },
      ],
      commonMistakes: ['Setting $f_x = 4$ but forgetting to compare the third components, allowing an arbitrary multiple $k$.'],
      finalAnswer: '$(2, 2, 12)$; $z = 12$.',
      check: { kind: 'number', expected: 12, tolerance: 0.001 },
      references: ['14.4/tangent-planes'],
    },
    {
      id: '14.4-E8', difficulty: 'intermediate', type: 'computational',
      statement: 'Find the linearization of $w = \\dfrac{x}{y + z}$ at $(4, 1, 1)$, as a function of $x$, $y$, $z$.',
      hints: ['$w(4,1,1) = 2$.', '$w_y = w_z = -\\dfrac{x}{(y+z)^2}$.'],
      solutionSteps: [
        { do: '$w_x = \\dfrac{1}{y+z} = \\tfrac12$, $w_y = w_z = -\\dfrac{x}{(y+z)^2} = -1$ at $(4,1,1)$.', why: 'Quotient rule (or power rule on $(y+z)^{-1}$) holding the other variables fixed.' },
        { do: '$L = 2 + \\tfrac12(x - 4) - (y - 1) - (z - 1)$.', why: 'Three-variable linearization; partials are continuous where $y + z \\ne 0$.' },
      ],
      commonMistakes: ['Writing $w_y = -1/(y+z)^2$, forgetting the factor $x$.'],
      finalAnswer: '$L(x,y,z) = 2 + \\tfrac12(x-4) - (y-1) - (z-1)$',
      check: { kind: 'expression', expected: '2 + (x-4)/2 - (y-1) - (z-1)', variables: ['x', 'y', 'z'] },
      references: ['14.4/three-variables'],
    },
    {
      id: '14.4-E9', difficulty: 'advanced', type: 'proof',
      statement: 'Using only the definition (4), prove that $f(x,y) = xy$ is differentiable at every point $(a,b)$. Identify $\\varepsilon_1$ and $\\varepsilon_2$ explicitly.',
      hints: ['Expand $(a + \\Delta x)(b + \\Delta y) - ab$.'],
      solutionSteps: [
        { do: '$\\Delta z = (a+\\Delta x)(b+\\Delta y) - ab = b\\,\\Delta x + a\\,\\Delta y + \\Delta x\\,\\Delta y$.', why: 'Algebraic expansion.' },
        { do: '$f_x(a,b) = b$, $f_y(a,b) = a$, so $\\Delta z = f_x\\Delta x + f_y \\Delta y + (\\Delta y)\\Delta x + 0\\cdot\\Delta y$.', why: 'Match to the form (4).' },
        { do: 'Take $\\varepsilon_1 = \\Delta y$, $\\varepsilon_2 = 0$; both $\\to 0$ as $(\\Delta x,\\Delta y)\\to(0,0)$.', why: 'This is exactly the requirement in the definition. (The choice is not unique: $\\varepsilon_1 = 0$, $\\varepsilon_2 = \\Delta x$ also works.)' },
      ],
      commonMistakes: ['Choosing $\\varepsilon_1 = \\Delta x\\Delta y$, which does not reproduce $\\Delta x \\Delta y$ when multiplied by $\\Delta x$.', 'Only checking the limit along the axes.'],
      finalAnswer: '$\\Delta z = b\\Delta x + a\\Delta y + \\varepsilon_1\\Delta x + \\varepsilon_2 \\Delta y$ with $\\varepsilon_1 = \\Delta y$, $\\varepsilon_2 = 0$.',
      check: { kind: 'self' },
      references: ['14.4/differentiability'],
    },
    {
      id: '14.4-E10', difficulty: 'advanced', type: 'multi-concept',
      statement: 'Let $f(x,y) = \\dfrac{x^2 y}{x^2 + y^2}$ for $(x,y) \\ne (0,0)$ and $f(0,0) = 0$. (a) Show $f$ is continuous at the origin. (b) Show $f_x(0,0) = f_y(0,0) = 0$. (c) Show $f$ is not differentiable at the origin by computing the limit of $(f - L)/\\sqrt{x^2+y^2}$ along $y = x$, $x > 0$. Enter that limit.',
      hints: ['For (a): $\\dfrac{x^2}{x^2+y^2} \\le 1$.', 'For (c): $L \\equiv 0$.'],
      solutionSteps: [
        { do: '(a) $|f(x,y)| \\le |y| \\to 0$, so $f \\to 0 = f(0,0)$.', why: 'Squeeze Theorem, since $0 \\le x^2/(x^2+y^2) \\le 1$.' },
        { do: '(b) $f(h,0) = 0$ and $f(0,h) = 0$, so both difference quotients are $0$.', why: 'Limit definition of partial derivatives at a point where the formula does not apply.' },
        { do: '(c) $L(x,y) = 0$. Along $y = x > 0$: $\\dfrac{f(x,x)}{\\sqrt{2}x} = \\dfrac{x/2}{\\sqrt2 x} = \\dfrac{\\sqrt2}{4}$.', why: 'Error-over-distance criterion: differentiability would require this limit to be $0$ along every path.' },
      ],
      commonMistakes: ['Concluding differentiability from (a) and (b) together.', 'Checking (c) only along the axes, where the ratio is $0$.'],
      finalAnswer: 'The limit along $y = x$ is $\\sqrt2/4 \\approx 0.3536 \\ne 0$, so $f$ is continuous with partials at the origin but not differentiable there.',
      check: { kind: 'number', expected: 0.35355, tolerance: 0.001 },
      references: ['14.4/differentiability'],
    },
    {
      id: '14.4-E11', difficulty: 'advanced', type: 'application',
      statement: 'Two resistors $R_1 = 30\\,\\Omega$ and $R_2 = 60\\,\\Omega$ are connected in parallel, so the combined resistance is $R = \\dfrac{R_1R_2}{R_1 + R_2}$. Their values are uncertain by at most $0.6\\,\\Omega$ and $0.9\\,\\Omega$ respectively. Use differentials to estimate the maximum error in $R$ (in ohms).',
      hints: ['$\\dfrac{\\partial R}{\\partial R_1} = \\dfrac{R_2^2}{(R_1+R_2)^2}$.'],
      solutionSteps: [
        { do: '$R_{R_1} = \\dfrac{R_2^2}{(R_1+R_2)^2} = \\dfrac{3600}{8100} = \\dfrac49$, $R_{R_2} = \\dfrac{R_1^2}{(R_1+R_2)^2} = \\dfrac{900}{8100} = \\dfrac19$.', why: 'Quotient rule: $\\dfrac{R_2(R_1+R_2) - R_1R_2}{(R_1+R_2)^2}$, and symmetrically.' },
        { do: '$|dR| \\le \\tfrac49(0.6) + \\tfrac19(0.9) = 0.2667 + 0.1 = 0.3667\\,\\Omega$.', why: 'Worst case with both errors adding; $R = 20\\,\\Omega$, so this is about $1.8\\%$.' },
      ],
      commonMistakes: ['Differentiating $R$ as if it were $R_1 + R_2$.', 'Adding the raw errors $0.6 + 0.9$.'],
      finalAnswer: '$|dR| \\le 11/30 \\approx 0.367\\,\\Omega$.',
      check: { kind: 'number', expected: 0.36667, tolerance: 0.002 },
      references: ['14.4/differentials'],
    },
    {
      id: '14.4-E12', difficulty: 'challenging', type: 'proof',
      statement: 'Suppose $f(a + \\Delta x, b + \\Delta y) - f(a,b) = A\\Delta x + B\\Delta y + \\varepsilon_1 \\Delta x + \\varepsilon_2 \\Delta y$ for some constants $A, B$, with $\\varepsilon_1, \\varepsilon_2 \\to 0$ as $(\\Delta x, \\Delta y) \\to (0,0)$. Prove that $f_x(a,b)$ and $f_y(a,b)$ exist and that $A = f_x(a,b)$, $B = f_y(a,b)$. (So a linear approximation, if it exists, is unique and must be the tangent plane.)',
      hints: ['Set $\\Delta y = 0$ and divide by $\\Delta x$.'],
      solutionSteps: [
        { do: 'Put $\\Delta y = 0$, $\\Delta x = h \\ne 0$: $\\dfrac{f(a+h, b) - f(a,b)}{h} = A + \\varepsilon_1(h, 0)$.', why: 'The hypothesis holds for all small increments, in particular along the $x$-axis.' },
        { do: 'As $h \\to 0$, $(h,0) \\to (0,0)$ so $\\varepsilon_1(h,0) \\to 0$; hence the limit exists and $f_x(a,b) = A$.', why: 'A two-variable limit that exists also exists (with the same value) along any path, in particular along the axis.' },
        { do: 'Symmetrically with $\\Delta x = 0$: $f_y(a,b) = B$.', why: 'Same argument along the $y$-axis.' },
      ],
      commonMistakes: ['Assuming $f_x(a,b)$ exists at the start (it is part of what must be proved).'],
      finalAnswer: 'Both partials exist with $f_x(a,b) = A$, $f_y(a,b) = B$.',
      check: { kind: 'self' },
      references: ['14.4/differentiability', '14.4/tangent-planes'],
    },
    {
      id: '14.4-E13', difficulty: 'challenging', type: 'proof',
      statement: 'Let $f(x,y) = (x^2 + y^2)\\sin\\left(\\dfrac{1}{\\sqrt{x^2+y^2}}\\right)$ for $(x,y)\\ne(0,0)$ and $f(0,0) = 0$. Show that $f$ is differentiable at $(0,0)$ but $f_x$ is not continuous there. What does this say about the theorem "continuous partials ⇒ differentiable"?',
      hints: ['Let $r = \\sqrt{x^2+y^2}$; then $|f| \\le r^2$.', 'Compute $f_x(x, 0)$ for $x > 0$ with the product rule.'],
      solutionSteps: [
        { do: '$f_x(0,0) = \\lim_{h\\to0} \\dfrac{h^2 \\sin(1/|h|)}{h} = \\lim h\\sin(1/|h|) = 0$; similarly $f_y(0,0) = 0$, so $L \\equiv 0$.', why: 'Limit definition; $|h \\sin(1/|h|)| \\le |h|$ (Squeeze Theorem).' },
        { do: '$\\dfrac{|f - L|}{r} = \\dfrac{r^2|\\sin(1/r)|}{r} \\le r \\to 0$, so $f$ is differentiable at the origin.', why: 'Error-over-distance criterion.' },
        { do: 'For $x > 0$: $f_x(x,0) = 2x\\sin(1/x) - \\cos(1/x)$. As $x \\to 0^+$ the first term $\\to 0$ but $\\cos(1/x)$ oscillates between $-1$ and $1$, so $f_x(x,0)$ has no limit.', why: 'Product and chain rules; $\\cos(1/x)$ takes the values $\\pm1$ at $x = 1/(k\\pi)$.' },
        { do: 'Hence $f_x$ is not continuous at the origin even though $f$ is differentiable there.', why: 'The theorem gives a sufficient condition, not a necessary one; its converse is false.' },
      ],
      commonMistakes: ['Concluding non-differentiability from discontinuous partials (that is the converse, which is false).'],
      finalAnswer: 'Differentiable at $(0,0)$ with $L \\equiv 0$, but $f_x$ is discontinuous there: the theorem\'s hypothesis is sufficient, not necessary.',
      check: { kind: 'self' },
      references: ['14.4/differentiability'],
    },
    {
      id: '14.4-E14', difficulty: 'challenging', type: 'geometric',
      statement: 'Show that every tangent plane to the cone $z = \\sqrt{x^2 + y^2}$ at a point other than the vertex passes through the origin. Explain geometrically why this makes sense, and why there is no tangent plane at the vertex.',
      hints: ['Write the tangent plane at $(a, b, \\sqrt{a^2+b^2})$ and substitute $x = y = 0$.'],
      solutionSteps: [
        { do: 'Let $c = \\sqrt{a^2 + b^2} > 0$. Then $f_x(a,b) = a/c$, $f_y(a,b) = b/c$.', why: 'Chain rule; these are continuous away from the origin, so $f$ is differentiable there.' },
        { do: 'Tangent plane: $z = c + \\dfrac{a}{c}(x - a) + \\dfrac{b}{c}(y - b) = \\dfrac{ax + by}{c} + c - \\dfrac{a^2+b^2}{c} = \\dfrac{ax + by}{c}$.', why: 'Since $(a^2 + b^2)/c = c$, the constant terms cancel.' },
        { do: 'At $(x,y) = (0,0)$ the plane gives $z = 0$: it contains the origin.', why: 'The plane equation has no constant term.' },
        { do: 'Geometrically, the cone is a union of lines through the vertex; the tangent plane at $P$ contains the whole ruling line through $P$ and hence the vertex. At the vertex, $f(h,0) = |h|$, so $f_x(0,0)$ does not exist and there is no tangent plane.', why: 'A surface that contains a line is "flat" along that line, so its tangent plane contains it.' },
      ],
      commonMistakes: ['Forgetting that $a^2 + b^2 = c^2$, so not noticing the constant term vanishes.'],
      finalAnswer: 'The tangent plane at $(a,b,c)$ is $z = (ax + by)/c$, which contains the origin; at the vertex no tangent plane exists because $f_x(0,0)$ does not exist.',
      check: { kind: 'self' },
      references: ['14.4/tangent-planes', '14.4/differentiability'],
    },
    {
      id: '14.4-E15', difficulty: 'advanced', type: 'application',
      statement: 'In the drag model of the applied investigation, a swimmer\'s sustainable power is $P = \\tfrac12\\rho C A v^3$. A new technique reduces the frontal area $A$ by $3\\%$ but, because of a less streamlined posture, increases $C$ by $1.5\\%$. At constant power, estimate the percentage change in speed.',
      hints: ['Set $dP = 0$ and solve for $dv/v$.'],
      solutionSteps: [
        { do: '$\\dfrac{dP}{P} = \\dfrac{dC}{C} + \\dfrac{dA}{A} + 3\\dfrac{dv}{v} = 0$.', why: 'Relative differential of a product of powers; power is held fixed.' },
        { do: '$\\dfrac{dv}{v} = -\\tfrac13(1.5\\% - 3\\%) = 0.5\\%$.', why: 'Solve for $dv/v$; here the signs are given, not worst-case, so they may partly cancel.' },
      ],
      commonMistakes: ['Using exponent $2$ (drag) instead of $3$ (power).', 'Taking absolute values, which is appropriate for worst-case error bounds but not for a known signed change.'],
      finalAnswer: 'Speed increases by about $0.5\\%$.',
      check: { kind: 'number', expected: 0.5, tolerance: 0.01 },
      references: ['14.4/applied-investigation', '14.4/differentials'],
    },
  ],
};
