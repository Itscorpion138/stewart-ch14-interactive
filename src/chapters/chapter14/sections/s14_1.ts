import type { Section } from "../../../types/content";

export const section: Section = {
  id: "14.1",
  title: "Functions of Several Variables",
  summary:
    "Many quantities depend on more than one input. This section introduces functions $f(x,y)$ and $f(x,y,z)$, how to find their natural domains and ranges, and the three pictures we use to understand them: the graph (a surface in $\\mathbb{R}^3$), its traces (slices), and level curves / level surfaces (the contour-map view).",
  prerequisites: [
    "Functions of one variable: domain, range, graph (single-variable calculus)",
    "Coordinates in $\\mathbb{R}^3$, planes, cylinders and quadric surfaces (Chapter 12)",
    "Solving inequalities involving $\\sqrt{\\;}$, $\\ln$ and fractions",
  ],
  objectives: [
    "Read and use the notation $z = f(x,y)$, $w = f(x,y,z)$, and evaluate such functions.",
    "Find the natural domain of a formula and justify every restriction; determine ranges.",
    "Sketch and interpret the graph of $f(x,y)$ as a surface, using vertical and horizontal traces.",
    "Draw and read contour maps, including what the spacing of contours says about steepness.",
    "Describe level surfaces of functions of three variables and recognize them as quadric surfaces.",
    "Prove simple structural facts: level curves of different values never cross; a graph passes the vertical line test.",
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: "functions-two-variables",
      title: "Functions of Two Variables",
      blocks: [
        { kind: "heading", text: "Why one input is not enough" },
        {
          kind: "p",
          text: "The volume of a cylindrical can depends on its radius $r$ *and* its height $h$: $V = \\pi r^2 h$. The wind-chill temperature depends on the air temperature and the wind speed. The monthly payment on a loan depends on the amount borrowed, the interest rate and the term. In each case, fixing one input and letting only the other vary throws away exactly the trade-offs we care about (a tall thin can versus a short wide one). We need functions that accept several numbers at once.",
        },
        {
          kind: "definition",
          title: "Function of two variables",
          id: "def-f2",
          body: [
            {
              kind: "p",
              text: "A **function of two variables** $f$ is a rule that assigns to each ordered pair $(x,y)$ in a set $D \\subseteq \\mathbb{R}^2$ exactly one real number, written $f(x,y)$. The set $D$ is the **domain** of $f$, and the set of values $\\{f(x,y) : (x,y) \\in D\\}$ is its **range**.",
            },
            {
              kind: "p",
              text: "We often write $z = f(x,y)$: $x$ and $y$ are the **independent variables**, $z$ the **dependent variable**.",
            },
          ],
        },
        {
          kind: "why",
          title: "Why ordered pairs and why \"exactly one\" value?",
          body: [
            {
              kind: "p",
              text: "The input is a single object, the point $(x,y)$ of the plane; order matters because $f(1,2)$ and $f(2,1)$ are generally different (for $f(x,y)=x^2y$ they are $2$ and $4$). The words \"exactly one\" are what make $f$ predictable: the same inputs must always produce the same output. This is the same requirement as in single-variable calculus, now with the plane $\\mathbb{R}^2$ replacing the number line as the input space.",
            },
          ],
        },
        { kind: "heading", text: "Natural domains" },
        {
          kind: "p",
          text: "When a function is given only by a formula, its **natural domain** is the set of all points where the formula produces a real number. Every restriction comes from an operation that is not defined everywhere:",
        },
        {
          kind: "table",
          headers: ["Operation in the formula", "Requirement", "Reason"],
          rows: [
            ["$\\dfrac{A}{B}$", "$B \\neq 0$", "division by zero is undefined"],
            ["$\\sqrt{A}$ (any even root)", "$A \\ge 0$", "no real square root of a negative number"],
            ["$\\ln A$", "$A > 0$", "$\\ln$ is defined only on $(0,\\infty)$"],
            ["$\\arcsin A$, $\\arccos A$", "$-1 \\le A \\le 1$", "these are inverses of sine/cosine restricted to outputs in $[-1,1]$"],
            ["$\\dfrac{1}{\\sqrt{A}}$", "$A > 0$", "both rules at once: $A\\ge 0$ and $\\sqrt{A}\\ne 0$"],
          ],
          caption: "Each restriction is an inequality in $x$ and $y$, so a domain is a *region* of the plane, usually bounded by curves.",
        },
        {
          kind: "why",
          title: "Why domains are regions, not intervals",
          body: [
            {
              kind: "p",
              text: "In one variable a condition like $9 - x^2 \\ge 0$ cuts out an interval. In two variables the condition $9 - x^2 - y^2 \\ge 0$ is satisfied by a whole disk. The boundary curve $x^2+y^2=9$ comes from replacing the inequality by an equation, and we then decide which side of the curve is allowed by testing one point. Whether the boundary is included depends on whether the inequality is strict ($\\ln$, denominators) or not ($\\sqrt{\\;}$).",
            },
          ],
        },
        {
          kind: "example",
          title: "Finding a natural domain with several restrictions",
          problem: [
            {
              kind: "p",
              text: "Find and describe the natural domain of $$f(x,y) = \\frac{\\ln(y - x^2)}{\\sqrt{4 - x^2 - y^2}}.$$",
            },
          ],
          steps: [
            {
              do: "Logarithm: require $y - x^2 > 0$, i.e. $y > x^2$.",
              why: "$\\ln$ is only defined for positive arguments. The boundary $y = x^2$ is a parabola; testing $(0,1)$ gives $1 > 0$, so the allowed side is the region strictly *above* the parabola.",
            },
            {
              do: "Square root in the denominator: require $4 - x^2 - y^2 > 0$, i.e. $x^2 + y^2 < 4$.",
              why: "The square root needs $4 - x^2 - y^2 \\ge 0$, and the denominator must be nonzero, which removes equality. The result is the open disk of radius $2$ centred at the origin.",
            },
            {
              do: "Intersect: $D = \\{(x,y) : y > x^2 \\text{ and } x^2 + y^2 < 4\\}$.",
              why: "The formula produces a real number only when *every* operation in it is defined, so all conditions must hold simultaneously; the domain is the intersection of the individual regions.",
            },
            {
              do: "Describe: the part of the open disk of radius $2$ lying strictly above the parabola $y = x^2$; neither boundary curve is included.",
              why: "Both inequalities are strict, so points on the parabola (where $\\ln 0$ would appear) and on the circle (where we would divide by $0$) are excluded.",
            },
          ],
          answer: "$D = \\{(x,y) : y > x^2,\\ x^2 + y^2 < 4\\}$, an open region bounded below by the parabola and above by the circle of radius 2.",
          takeaway: "List one inequality per problematic operation, sketch each boundary curve, test a point to choose the side, then intersect.",
        },
        {
          kind: "example",
          title: "Domain, range, and what the graph will be",
          problem: [
            { kind: "p", text: "Let $g(x,y) = \\sqrt{16 - 4x^2 - y^2}$. Find the domain and range of $g$." },
          ],
          steps: [
            {
              do: "Domain: $16 - 4x^2 - y^2 \\ge 0 \\iff \\dfrac{x^2}{4} + \\dfrac{y^2}{16} \\le 1$.",
              why: "The square root requires a nonnegative argument; dividing by $16 > 0$ preserves the inequality and puts it in the standard form of a closed elliptical region with semi-axes $2$ (along $x$) and $4$ (along $y$).",
            },
            {
              do: "Upper bound: on $D$, $0 \\le 16 - 4x^2 - y^2 \\le 16$, so $0 \\le g(x,y) \\le 4$.",
              why: "$4x^2 + y^2 \\ge 0$ for all real $x,y$, so the radicand is at most $16$; $\\sqrt{\\;}$ is increasing on $[0,\\infty)$, so applying it preserves the inequalities.",
            },
            {
              do: "Every $c \\in [0,4]$ is attained: take $(x,y) = \\left(0, \\sqrt{16 - c^2}\\right)$.",
              why: "This point lies in $D$ because $y^2 = 16 - c^2 \\le 16$, and $g(0,\\sqrt{16-c^2}) = \\sqrt{16 - (16 - c^2)} = \\sqrt{c^2} = c$ since $c \\ge 0$. Showing a bound is not enough to find a range; we must also show that every value in between is actually hit.",
            },
          ],
          answer: "Domain: the closed elliptical region $4x^2 + y^2 \\le 16$. Range: $[0,4]$.",
          takeaway: "Squaring $z = g(x,y)$ gives $4x^2 + y^2 + z^2 = 16$ with $z \\ge 0$: the graph is the upper half of an ellipsoid (Chapter 12). Ranges need two arguments: a bound, and a witness point for each value.",
        },
        {
          kind: "proof",
          of: "The domain of $f(x,y) = \\ln(1 - x^2 - y^2)$ is the open unit disk, and its range is $(-\\infty, 0]$.",
          theoremId: "prop-domain-ln",
          assumptions: [
            "$\\ln$ is defined exactly on $(0,\\infty)$, is increasing, and takes every real value (single-variable calculus).",
          ],
          strategy:
            "Translate \"the formula is defined\" into an inequality to get the domain. For the range, first bound the values from above, then exhibit a point of the domain producing any prescribed value $c \\le 0$.",
          steps: [
            {
              claim: "$f(x,y)$ is defined $\\iff 1 - x^2 - y^2 > 0 \\iff x^2 + y^2 < 1$.",
              justification: "The only operation with a restriction is $\\ln$, which requires a strictly positive argument; the rest is algebra.",
              uses: ["domain of ln"],
            },
            {
              claim: "For $(x,y)$ in the domain, $0 < 1 - x^2 - y^2 \\le 1$, hence $f(x,y) \\le \\ln 1 = 0$.",
              justification: "$x^2 + y^2 \\ge 0$ gives the upper bound $1$; positivity is the domain condition. Since $\\ln$ is increasing, $\\ln(1 - x^2 - y^2) \\le \\ln 1 = 0$.",
              uses: ["monotonicity of ln"],
            },
            {
              claim: "For any $c \\le 0$, the point $(x,y) = (\\sqrt{1 - e^c}, 0)$ is in the domain and $f(x,y) = c$.",
              justification: "Because $c \\le 0$, $0 < e^c \\le 1$, so $1 - e^c \\in [0,1)$ has a real square root and $x^2 + y^2 = 1 - e^c < 1$. Then $f = \\ln(1 - (1 - e^c)) = \\ln e^c = c$.",
              uses: ["exp and ln are inverse functions"],
            },
          ],
          conclusion: "The domain is $\\{(x,y) : x^2 + y^2 < 1\\}$, and the range is exactly $(-\\infty, 0]$: step 2 shows no larger value occurs and step 3 shows every value $\\le 0$ occurs.",
          ifAssumptionFails:
            "If we forgot the witness step we could only claim range $\\subseteq (-\\infty,0]$. Bounds alone can mislead: $h(x,y) = \\ln(1 + x^2 + y^2)$ is $\\ge 0$, yet its range is $[0,\\infty)$, while $e^{-(x^2+y^2)}$ is $\\ge 0$ but never reaches $0$; its range is $(0,1]$.",
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "graphs",
      title: "Graphs and Traces",
      blocks: [
        {
          kind: "definition",
          title: "Graph of a function of two variables",
          id: "def-graph",
          body: [
            {
              kind: "p",
              text: "The **graph** of $f$ with domain $D$ is the set $$\\{(x, y, z) \\in \\mathbb{R}^3 : (x,y) \\in D,\\ z = f(x,y)\\}.$$",
            },
          ],
        },
        {
          kind: "why",
          title: "Why the graph lives in three dimensions",
          body: [
            {
              kind: "p",
              text: "For $y = f(x)$ we need one axis for the input and one for the output, so the graph is a curve in the plane. For $z = f(x,y)$ the input already uses two coordinates, and the output needs a third. Above each point $(x,y)$ of the domain (drawn in the $xy$-plane) we place a point at height $f(x,y)$. As $(x,y)$ sweeps out a 2-dimensional region, these points sweep out a 2-dimensional sheet: a **surface** in $\\mathbb{R}^3$.",
            },
          ],
        },
        {
          kind: "p",
          text: "Because $f$ assigns *exactly one* value to each $(x,y)$, every vertical line meets the graph at most once. This is the 3D vertical line test, and it is why a whole sphere is not the graph of a function, though each of its upper and lower hemispheres is.",
        },
        {
          kind: "proof",
          of: "Vertical line test: a surface $S \\subseteq \\mathbb{R}^3$ is the graph of some function $f(x,y)$ if and only if every vertical line meets $S$ in at most one point.",
          theoremId: "thm-vlt",
          assumptions: ["A vertical line is a set $\\{(a,b,z) : z \\in \\mathbb{R}\\}$ for fixed $(a,b)$."],
          strategy: "Unpack both directions using only the definition of a function and of its graph.",
          steps: [
            {
              claim: "($\\Rightarrow$) If $S$ is the graph of $f$ and $(a,b,z_1), (a,b,z_2) \\in S$, then $z_1 = f(a,b) = z_2$.",
              justification: "Membership in the graph means $z = f(x,y)$; since $f(a,b)$ is a single number, both heights equal it. So the vertical line through $(a,b)$ contains at most one point of $S$.",
              uses: ["definition of graph", "definition of function"],
            },
            {
              claim: "($\\Leftarrow$) Let $D = \\{(a,b) : \\text{the vertical line through } (a,b) \\text{ meets } S\\}$ and, for $(a,b) \\in D$, let $f(a,b)$ be the unique $z$ with $(a,b,z) \\in S$.",
              justification: "The hypothesis says there is at most one such $z$, and $(a,b) \\in D$ says there is at least one, so $f$ assigns exactly one number to each point of $D$: it is a function.",
              uses: ["definition of function"],
            },
            {
              claim: "The graph of this $f$ equals $S$.",
              justification: "A point $(a,b,z)$ is in $S$ iff $(a,b) \\in D$ and $z$ is the unique height there, i.e. iff $z = f(a,b)$.",
              uses: ["definition of graph"],
            },
          ],
          conclusion: "Graphs of functions of two variables are exactly the surfaces that no vertical line hits twice.",
          ifAssumptionFails:
            "The sphere $x^2+y^2+z^2 = 1$ meets the vertical line through $(0,0)$ at $z = \\pm 1$, so it is not a graph. Splitting it into $z = \\sqrt{1-x^2-y^2}$ and $z = -\\sqrt{1-x^2-y^2}$ gives two genuine functions.",
        },
        { kind: "heading", text: "Traces: understanding a surface one slice at a time" },
        {
          kind: "p",
          text: "A surface is hard to draw directly, but its intersections with planes are curves, which we already know how to handle. The intersection of the graph with a plane is called a **trace** (or cross-section):",
        },
        {
          kind: "list",
          items: [
            "**Vertical trace in $x = a$:** the curve $z = f(a, y)$ in the plane $x = a$. It shows how $f$ changes when only $y$ moves.",
            "**Vertical trace in $y = b$:** the curve $z = f(x, b)$ in the plane $y = b$. It shows how $f$ changes when only $x$ moves.",
            "**Horizontal trace in $z = k$:** the curve $f(x,y) = k$ lifted to height $k$. It shows all inputs that produce the same output.",
          ],
        },
        {
          kind: "why",
          title: "Why traces work",
          body: [
            {
              kind: "p",
              text: "Fixing one variable turns $f(x,y)$ back into a function of one variable, so every tool from single-variable calculus applies to the slice. A family of slices, as $a$ (or $b$, or $k$) varies, is like a stack of CT-scan images: each one is simple, and together they determine the shape. This idea of freezing all but one variable is exactly what partial derivatives will do in Section 14.3.",
            },
          ],
        },
        {
          kind: "example",
          title: "Using traces to identify a surface",
          problem: [{ kind: "p", text: "Use traces to identify and sketch the graph of $f(x,y) = x^2 + 4y^2$." }],
          steps: [
            {
              do: "Trace in $x = a$: $z = a^2 + 4y^2$, an upward parabola in $y$ with vertex height $a^2$.",
              why: "Substituting the constant $x = a$ leaves a quadratic in $y$ with positive leading coefficient $4$.",
            },
            {
              do: "Trace in $y = b$: $z = x^2 + 4b^2$, an upward parabola in $x$ with vertex height $4b^2$.",
              why: "Same reasoning with $y$ frozen. The parabolas in this direction are wider (coefficient $1$ versus $4$), so the surface rises more slowly in the $x$-direction.",
            },
            {
              do: "Trace in $z = k$: $x^2 + 4y^2 = k$. For $k > 0$ this is the ellipse $\\dfrac{x^2}{k} + \\dfrac{y^2}{k/4} = 1$; for $k = 0$ it is the single point $(0,0)$; for $k < 0$ it is empty.",
              why: "The left side is a sum of squares, hence $\\ge 0$, and it is $0$ only at the origin. For $k > 0$, dividing by $k$ gives standard ellipse form with semi-axes $\\sqrt{k}$ and $\\sqrt{k}/2$.",
            },
            {
              do: "Assemble: parabolic vertical traces and elliptical horizontal traces that grow as $k$ grows: an elliptic paraboloid opening upward with vertex at the origin.",
              why: "This matches the Chapter 12 classification: $z = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}$ is an elliptic paraboloid.",
            },
          ],
          answer: "An elliptic paraboloid with vertex $(0,0,0)$ opening upward, stretched along the $x$-axis (horizontal ellipses have $x$-semi-axis twice the $y$-semi-axis).",
          takeaway: "Vertical traces tell you the profile in each direction; horizontal traces tell you the plan view. Both are needed.",
        },
        {
          kind: "viz",
          viz: {
            id: "surface-explorer",
            caption:
              "Start with $x^2 + y^2$ (a bowl) and turn on the traces: vertical slices are parabolas, horizontal slices are circles. Switch to $x^2 - y^2$ and notice that the $y = 0$ trace opens up while the $x = 0$ trace opens down: a saddle. Try $\\sin(x)\\cos(y)$ (an egg-crate of hills and valleys) and $e^{-(x^2+y^2)}$ (a single smooth bump whose horizontal traces are circles that never reach height $1$ except at the top). Inspect points and confirm the height equals $f(x,y)$.",
            config: {
              f: "x^2 + y^2",
              range: 3,
              presets: ["x^2 + y^2", "x^2 - y^2", "sin(x) cos(y)", "exp(-(x^2+y^2))", "x^2 + 4 y^2", "sqrt(x^2 + y^2)"],
            },
          },
        },
        {
          kind: "connection",
          title: "Connection to quadric surfaces (Chapter 12)",
          body: [
            {
              kind: "p",
              text: "Several quadric surfaces from Chapter 12 are graphs of functions of two variables: $z = x^2 + y^2$ (circular paraboloid), $z = y^2 - x^2$ (hyperbolic paraboloid, a saddle), $z = \\sqrt{x^2+y^2}$ (upper half-cone), $z = \\sqrt{1 - x^2 - y^2}$ (upper hemisphere). Others, such as a full ellipsoid or a hyperboloid, fail the vertical line test and are better described as level surfaces $F(x,y,z) = k$, as we do at the end of this section. The trace technique used here is the same one used there to classify quadrics.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "level-curves",
      title: "Level Curves and Contour Maps",
      blocks: [
        {
          kind: "p",
          text: "A hiking map is flat, yet it shows mountains. It does so by drawing curves joining points of equal elevation. This is a way to show a function of two variables using only two dimensions.",
        },
        {
          kind: "definition",
          title: "Level curve and contour map",
          id: "def-level-curve",
          body: [
            {
              kind: "p",
              text: "For a number $k$, the **level curve** (or level set) of $f$ at level $k$ is $$\\{(x,y) \\in D : f(x,y) = k\\},$$ a subset of the $xy$-plane. A **contour map** is a picture of several level curves, each labelled by its value $k$, usually for equally spaced values of $k$.",
            },
          ],
        },
        {
          kind: "why",
          title: "Why level curves are horizontal traces projected down",
          body: [
            {
              kind: "p",
              text: "The horizontal trace of the graph at height $k$ consists of the points $(x,y,k)$ with $f(x,y) = k$. Dropping the third coordinate (projecting straight down onto the $xy$-plane) gives exactly the points $(x,y)$ with $f(x,y) = k$: the level curve. So the contour map is what you would see looking straight down at the surface after slicing it with evenly spaced horizontal planes and painting the cut lines. The heights are lost in the projection, which is why each curve must carry its label $k$.",
            },
          ],
        },
        {
          kind: "list",
          items: [
            "**Topographic maps:** $f$ = elevation; level curves are contour lines of equal altitude.",
            "**Weather maps:** $f$ = temperature, level curves are *isotherms*; $f$ = air pressure, level curves are *isobars*.",
            "**Economics:** $f$ = output of a production process from labour $L$ and capital $K$; level curves are *isoquants*, input combinations giving the same output.",
          ],
        },
        { kind: "heading", text: "What the spacing of contours tells you" },
        {
          kind: "p",
          text: "Suppose the contour values are equally spaced, $k, k + \\Delta, k + 2\\Delta, \\dots$. Between two neighbouring curves the height changes by $\\Delta$. If the curves are close together, that change happens over a short horizontal distance: the surface is **steep** there. If they are far apart, the surface is **gentle**. Roughly, $$\\text{steepness} \\approx \\frac{\\Delta}{\\text{horizontal gap between neighbouring contours}}.$$ This rough ratio is made precise by the gradient in Section 14.6.",
        },
        {
          kind: "example",
          title: "Same circles, different spacing: paraboloid versus cone",
          problem: [
            {
              kind: "p",
              text: "Compare the contour maps of $f(x,y) = x^2 + y^2$ and $g(x,y) = \\sqrt{x^2 + y^2}$ for the levels $k = 1, 2, 3, 4$. Explain the difference in terms of the graphs.",
            },
          ],
          steps: [
            {
              do: "Level curves of $f$: $x^2 + y^2 = k$, circles of radius $\\sqrt{k}$: radii $1, 1.414, 1.732, 2$.",
              why: "For $k > 0$ the equation $x^2 + y^2 = k$ is a circle about the origin of radius $\\sqrt{k}$.",
            },
            {
              do: "Level curves of $g$: $\\sqrt{x^2 + y^2} = k \\iff x^2 + y^2 = k^2$, circles of radius $k$: radii $1, 2, 3, 4$.",
              why: "Both sides are nonnegative for $k > 0$, so squaring is reversible.",
            },
            {
              do: "Spacing: for $f$ the gaps are $\\sqrt{k+1} - \\sqrt{k} = \\dfrac{1}{\\sqrt{k+1} + \\sqrt{k}}$, which shrink as $k$ grows; for $g$ every gap is $1$.",
              why: "Rationalizing the difference of square roots shows the gap is a decreasing function of $k$.",
            },
            {
              do: "Interpret: the paraboloid gets steeper as you move outward (crowding circles); the cone has constant steepness (evenly spaced circles).",
              why: "Along a ray from the origin at distance $r$, $f = r^2$ (slope $2r$, increasing) while $g = r$ (slope $1$, constant). The contour spacing is reading off exactly these slopes.",
            },
          ],
          answer: "Both maps consist of concentric circles, but $f$'s circles crowd together outward (radii $\\sqrt{k}$) while $g$'s are evenly spaced (radii $k$): the paraboloid steepens, the cone does not.",
          takeaway: "Level curves alone tell you shape *in the plane*; the labels and spacing tell you how steep the surface is.",
        },
        {
          kind: "example",
          title: "Level curves of a saddle",
          problem: [{ kind: "p", text: "Describe the level curves of $h(x,y) = x^2 - y^2$ for $k = -1, 0, 1$." }],
          steps: [
            {
              do: "$k = 1$: $x^2 - y^2 = 1$ is a hyperbola opening left/right through $(\\pm 1, 0)$.",
              why: "Standard form $\\frac{x^2}{1} - \\frac{y^2}{1} = 1$; the positive term is $x^2$, so the vertices are on the $x$-axis.",
            },
            {
              do: "$k = -1$: $y^2 - x^2 = 1$ is a hyperbola opening up/down through $(0, \\pm 1)$.",
              why: "Multiplying by $-1$ makes $y^2$ the positive term.",
            },
            {
              do: "$k = 0$: $x^2 - y^2 = (x - y)(x + y) = 0$ is the pair of lines $y = \\pm x$.",
              why: "A product is zero exactly when one factor is zero. This degenerate level set is the common asymptote pair of all the hyperbolas.",
            },
          ],
          answer: "Hyperbolas opening along the $x$-axis for $k > 0$, along the $y$-axis for $k < 0$, and the crossing lines $y = \\pm x$ for $k = 0$.",
          takeaway: "Two lines crossing in a single level set is the contour-map signature of a saddle point; you will meet it again in Section 14.7.",
        },
        {
          kind: "viz",
          viz: {
            id: "level-curves",
            caption:
              "Drag the point and watch the readout: moving *along* a curve leaves $f$ unchanged, moving *across* curves changes it. For $x^2 + y^2$ the circles crowd together away from the origin (the bowl steepens). Switch to $\\sqrt{x^2+y^2}$ and see equal spacing (a cone). Try $x^2 - y^2$ and find the level $0$ crossing lines at the saddle, and $\\sin(x)\\cos(y)$ to see a checkerboard of peaks and pits.",
            config: {
              f: "x^2 + y^2",
              a: 1,
              b: 0.5,
              range: 3,
              presets: ["x^2 + y^2", "sqrt(x^2 + y^2)", "x^2 - y^2", "sin(x) cos(y)", "exp(-(x^2+y^2))", "y - x^2"],
            },
          },
        },
        {
          kind: "theorem",
          title: "Level curves of different values never meet",
          id: "thm-no-cross",
          body: [
            {
              kind: "p",
              text: "If $k_1 \\neq k_2$, the level curves $f(x,y) = k_1$ and $f(x,y) = k_2$ have no point in common. Moreover every point of the domain lies on exactly one level curve.",
            },
          ],
        },
        {
          kind: "proof",
          of: "Level curves of different values are disjoint, and they cover the domain.",
          theoremId: "thm-no-cross",
          assumptions: ["$f$ is a function with domain $D$ (one output per input)."],
          strategy: "Argue by contradiction: a shared point would force one input to have two outputs.",
          steps: [
            {
              claim: "Suppose $(a,b)$ lies on both level curves. Then $f(a,b) = k_1$ and $f(a,b) = k_2$.",
              justification: "Definition of level curve: membership means the function value equals the level.",
              uses: ["definition of level curve"],
            },
            {
              claim: "Therefore $k_1 = k_2$, contradicting $k_1 \\neq k_2$.",
              justification: "$f(a,b)$ is a single real number, so two numbers both equal to it are equal (transitivity of equality).",
              uses: ["definition of function"],
            },
            {
              claim: "For any $(a,b) \\in D$, $(a,b)$ lies on the level curve with $k = f(a,b)$, and on no other.",
              justification: "Existence: $f(a,b) = k$ holds with that choice of $k$. Uniqueness: by the previous two steps, it cannot lie on a second one.",
              uses: ["definition of level curve"],
            },
          ],
          conclusion: "The level curves of $f$ partition the domain: they never cross one another, and together they fill $D$.",
          ifAssumptionFails:
            "On a hand-drawn map, contour lines that seem to cross signal an error (or an overhang, where elevation is not a function of position). For a relation that is not a function, like the circle $x^2+z^2=1$ viewed as \"$z$ in terms of $x$\", the point $x = 0$ would carry both $z = 1$ and $z = -1$. Note that a *single* level set can cross itself, as $x^2 - y^2 = 0$ shows; the theorem only forbids curves of *different* values from meeting.",
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "three-or-more-variables",
      title: "Functions of Three or More Variables",
      blocks: [
        {
          kind: "p",
          text: "The temperature in a room depends on position $(x,y,z)$; adding time gives $T(x,y,z,t)$. A function of $n$ variables assigns a real number $f(x_1, \\dots, x_n)$ to each point of a domain $D \\subseteq \\mathbb{R}^n$. Domains are found exactly as before, but they are now solid regions in space (or in $\\mathbb{R}^n$).",
        },
        {
          kind: "example",
          title: "Domain of a function of three variables",
          problem: [{ kind: "p", text: "Find the domain of $w = f(x,y,z) = \\sqrt{z - x^2 - y^2} + \\ln(9 - z)$." }],
          steps: [
            {
              do: "Square root: $z - x^2 - y^2 \\ge 0$, i.e. $z \\ge x^2 + y^2$.",
              why: "Nonnegative radicand. These are the points on or above the paraboloid $z = x^2 + y^2$.",
            },
            {
              do: "Logarithm: $9 - z > 0$, i.e. $z < 9$.",
              why: "Positive argument of $\\ln$: the points strictly below the plane $z = 9$.",
            },
            {
              do: "Intersect: $D = \\{(x,y,z) : x^2 + y^2 \\le z < 9\\}$.",
              why: "Both terms must be defined. Geometrically: the solid inside the paraboloid bowl, cut off (without its lid) by the plane $z = 9$.",
            },
          ],
          answer: "The solid region $x^2 + y^2 \\le z < 9$: inside the upward paraboloid, below the plane $z = 9$ (the paraboloid surface included, the top disk excluded).",
        },
        {
          kind: "why",
          title: "Why we cannot draw the graph, and what we do instead",
          body: [
            {
              kind: "p",
              text: "The graph of $f(x,y,z)$ would consist of points $(x, y, z, f(x,y,z))$, which need four coordinates: three for the input and one for the output. We cannot draw in $\\mathbb{R}^4$. But the contour-map idea still works one dimension up: instead of curves where $f$ is constant, we look at **surfaces** in $\\mathbb{R}^3$ where $f$ is constant.",
            },
          ],
        },
        {
          kind: "definition",
          title: "Level surface",
          id: "def-level-surface",
          body: [
            {
              kind: "p",
              text: "The **level surface** of $F(x,y,z)$ at level $k$ is $\\{(x,y,z) : F(x,y,z) = k\\}$. For a temperature function these are *isothermal surfaces*; for an electric potential they are *equipotential surfaces*.",
            },
          ],
        },
        {
          kind: "p",
          text: "The theorem that level curves of different values do not meet holds word for word for level surfaces (the proof never used the number of variables), so the level surfaces of $F$ fill space in nested, non-intersecting layers, like the skins of an onion.",
        },
        {
          kind: "example",
          title: "Level surfaces change type as $k$ crosses zero",
          problem: [{ kind: "p", text: "Describe the level surfaces of $F(x,y,z) = x^2 + y^2 - z^2$." }],
          steps: [
            {
              do: "$k > 0$: $x^2 + y^2 - z^2 = k$ is a hyperboloid of one sheet around the $z$-axis.",
              why: "Horizontal traces $x^2 + y^2 = k + z^2$ are circles of radius $\\sqrt{k + z^2} \\ge \\sqrt{k} > 0$, so every horizontal plane meets the surface: one connected sheet with a waist of radius $\\sqrt{k}$ at $z = 0$.",
            },
            {
              do: "$k = 0$: $x^2 + y^2 = z^2$ is a double cone with vertex at the origin.",
              why: "Horizontal traces are circles of radius $|z|$, shrinking to the single point at $z = 0$.",
            },
            {
              do: "$k < 0$: $z^2 - x^2 - y^2 = -k = |k|$ is a hyperboloid of two sheets.",
              why: "Horizontal traces $x^2 + y^2 = z^2 - |k|$ are empty when $|z| < \\sqrt{|k|}$, so the surface has a gap between $z = -\\sqrt{|k|}$ and $z = \\sqrt{|k|}$, splitting it into two pieces.",
            },
          ],
          answer: "Hyperboloids of one sheet ($k > 0$), a double cone ($k = 0$), hyperboloids of two sheets ($k < 0$), all with axis the $z$-axis.",
          takeaway: "One function of three variables organizes three Chapter 12 quadric families into a single nested picture, with the cone as the boundary between them.",
        },
        {
          kind: "viz",
          viz: {
            id: "level-surface",
            caption:
              "Begin with $F = x^2 + y^2 + z^2$ and move $k$ through positive values: nested spheres of radius $\\sqrt{k}$. Then load $x^2 + y^2 - z^2$ and slide $k$ from positive to negative: watch the hyperboloid of one sheet pinch into a cone at $k = 0$ and split into two sheets for $k < 0$.",
            config: { F: "x^2 + y^2 + z^2", k: 4, range: 3 },
          },
        },
        {
          kind: "viz",
          viz: {
            id: "level-surface",
            caption: "Here $F = x^2 + y^2 - z^2$. Try $k = 1$, $k = 0$, $k = -1$ and compare with the worked example: the topology (one piece, a cone, two pieces) changes exactly as $k$ passes through $0$.",
            config: { F: "x^2 + y^2 - z^2", k: 1, range: 3 },
          },
        },
        {
          kind: "connection",
          title: "Graphs are level surfaces too",
          body: [
            {
              kind: "p",
              text: "The graph of $z = f(x,y)$ is the level surface $F(x,y,z) = 0$ of $F(x,y,z) = f(x,y) - z$. So level surfaces are the more general idea: every graph is one, but surfaces like spheres are level surfaces without being graphs. This viewpoint returns in Section 14.6, where gradients of $F$ give normal vectors to level surfaces.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "interpretations",
      title: "Geometric and Algebraic Viewpoints",
      blocks: [
        {
          kind: "p",
          text: "It helps to keep four representations of the same function side by side, and to translate between them fluently.",
        },
        {
          kind: "table",
          headers: ["Representation", "What it shows well", "What it hides"],
          rows: [
            ["Formula $f(x,y)$ (algebraic)", "exact values, domain restrictions, symmetry ($f(-x,y) = f(x,y)$ means mirror symmetry in the $yz$-plane)", "the overall shape"],
            ["Table of values (numerical)", "measured data, e.g. wind chill", "behaviour between table entries"],
            ["Graph / surface (geometric)", "peaks, valleys, saddles, overall shape", "exact heights; parts can be hidden behind others"],
            ["Contour map (geometric, 2D)", "where $f$ is constant, steepness from spacing, exact level values", "the 3D impression must be inferred"],
          ],
        },
        {
          kind: "why",
          title: "Algebra that reflects geometry",
          body: [
            {
              kind: "p",
              text: "Algebraic features of the formula show up as geometric features. If $f$ depends only on $x^2 + y^2$, every level curve is a union of circles about the origin, and the graph is a surface of revolution about the $z$-axis. If $f(x,y) = ax + by + c$, the graph is a plane and the level curves are parallel lines $ax + by = k - c$, evenly spaced for evenly spaced $k$. If $f$ depends only on $y - x^2$, the level curves are translated copies of the parabola $y = x^2$.",
            },
          ],
        },
        {
          kind: "note",
          title: "A preview of the rest of the chapter",
          body: [
            {
              kind: "p",
              text: "Limits (14.2) ask what happens as $(x,y)$ approaches a point along *any* path in the plane; partial derivatives (14.3) are slopes of vertical traces; tangent planes (14.4) flatten the surface near a point; the gradient (14.6) is perpendicular to level curves; and extreme values (14.7, 14.8) are found by reading peaks, pits, saddles and tangencies on exactly the pictures built here.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "common-mistakes",
      title: "Common Mistakes",
      blocks: [
        {
          kind: "warning",
          title: "Confusing the graph with a level curve",
          body: [
            {
              kind: "p",
              text: "The level curve $x^2 + y^2 = 4$ of $f(x,y) = x^2 + y^2$ is a circle in the $xy$-plane; the graph of $f$ is a paraboloid in $\\mathbb{R}^3$. A level curve lives in the *domain* (2D) and is one slice of information; the graph lives in 3D and contains all of it. Similarly, the equation $x^2 + y^2 + z^2 = 1$ is a level surface of a function of *three* variables, not the graph of a function of two.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Domain errors",
          body: [
            {
              kind: "list",
              items: [
                "Using $\\ge$ where $\\ln$ or a denominator demands $>$ (or vice versa for $\\sqrt{\\;}$).",
                "Handling each restriction separately but forgetting to *intersect* them.",
                "Simplifying first and then reading off the domain: $\\dfrac{x^2 - y^2}{x - y}$ equals $x + y$ only where $x \\neq y$; the line $y = x$ is not in its domain.",
                "Splitting $\\ln(xy)$ into $\\ln x + \\ln y$: the first is defined in quadrants I *and* III, the second only in quadrant I.",
                "Describing a domain only by an inequality without saying which side of the boundary curve is meant; always test a point.",
              ],
            },
          ],
        },
        {
          kind: "warning",
          title: "Evenly spaced values do not mean evenly spaced curves",
          body: [
            {
              kind: "p",
              text: "Contours labelled $1, 2, 3, 4$ are equally spaced in *value*, but the curves themselves are spaced according to how fast $f$ changes. For $f = x^2 + y^2$ they get closer and closer outward. Reading a crowded region as \"more contours, so higher\" is wrong: crowding means *steeper*, not higher; height is read from the labels.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Forgetting the labels",
          body: [
            {
              kind: "p",
              text: "The contour maps of $x^2 + y^2$ and of $-(x^2 + y^2)$ show the same circles. One is a bowl, the other a dome. Without the values $k$ you cannot tell a peak from a pit.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Thinking a range is found by plugging in a few points",
          body: [
            {
              kind: "p",
              text: "To establish a range you must show (1) every output lies in the claimed set and (2) every number in the set is actually an output. Sampling points can suggest the answer, but proves neither part.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "connections",
      title: "Connections and Applications",
      blocks: [
        {
          kind: "connection",
          title: "Back to single-variable calculus",
          body: [
            {
              kind: "p",
              text: "Every vertical trace is the graph of a function of one variable, and the domain rules ($\\sqrt{\\;}$, $\\ln$, denominators) are the same as before. What is new is that the input space is a plane, so domains are regions and \"approaching a point\" can happen from infinitely many directions; that is the source of every new phenomenon in this chapter.",
            },
          ],
        },
        {
          kind: "connection",
          title: "Ties to vector functions (Chapter 13)",
          body: [
            {
              kind: "p",
              text: "If a hiker walks along a path $\\mathbf{r}(t) = \\langle x(t), y(t) \\rangle$ on a map with elevation $f(x,y)$, the elevation along the walk is the single-variable function $t \\mapsto f(x(t), y(t))$. Walking along a level curve keeps this function constant. Differentiating such compositions is the Chain Rule of Section 14.5.",
            },
          ],
        },
        {
          kind: "connection",
          title: "Where these ideas are used",
          body: [
            {
              kind: "list",
              items: [
                "Geography and hiking: topographic maps (contour spacing tells you how steep a climb is).",
                "Meteorology: isobars and isotherms; wind blows roughly along isobars at high altitude, and strong winds go with closely spaced isobars.",
                "Economics: production and utility functions with isoquants and indifference curves.",
                "Physics: equipotential surfaces of electric potential $V(x,y,z) = \\dfrac{c}{\\sqrt{x^2+y^2+z^2}}$ are spheres.",
                "Machine learning: a loss function of many parameters; contour plots of two-parameter slices show the valleys that optimizers descend.",
              ],
            },
          ],
        },
      ],
    },
  ],
  // ====================================================================
  exercises: [
    {
      id: "14.1-E1",
      difficulty: "introductory",
      type: "computational",
      statement: "Let $f(x,y) = x^2 y - 3xy + 2$. Compute $f(2,-1)$.",
      hints: ["Substitute $x = 2$ and $y = -1$ everywhere, keeping track of signs."],
      solutionSteps: [
        { do: "$x^2 y = 4 \\cdot (-1) = -4$.", why: "Square first ($x^2 = 4$), then multiply by $y$ (order of operations)." },
        { do: "$-3xy = -3 \\cdot 2 \\cdot (-1) = 6$.", why: "Product of two negatives is positive." },
        { do: "$f(2,-1) = -4 + 6 + 2 = 4$.", why: "Add the three terms." },
      ],
      commonMistakes: [
        "Swapping the roles of the inputs and computing $f(-1, 2) = -2 + 6 + 2 = 6$.",
        "Dropping the sign of $-3xy$, giving $-4 - 6 + 2 = -8$.",
      ],
      finalAnswer: "$f(2,-1) = 4$",
      check: { kind: "number", expected: 4, tolerance: 1e-9 },
      references: ["14.1/functions-two-variables"],
    },
    {
      id: "14.1-E2",
      difficulty: "introductory",
      type: "conceptual",
      statement: "Which of the following surfaces is **not** the graph of a function $z = f(x,y)$?",
      hints: ["Apply the vertical line test: can some vertical line meet the surface twice?"],
      solutionSteps: [
        { do: "Check each surface for a vertical line meeting it twice.", why: "By the vertical line test, a surface is a graph iff no vertical line meets it more than once." },
        { do: "The sphere $x^2+y^2+z^2 = 9$ meets the line through $(0,0)$ at $z = 3$ and $z = -3$.", why: "Setting $x = y = 0$ gives $z^2 = 9$, which has two solutions." },
        { do: "The other three each solve for a single $z$: $z = 1 - x - y$, $z = x^2 + y^2$, $z = \\sqrt{9 - x^2 - y^2}$.", why: "Each is an explicit single-valued formula, so each vertical line meets it at most once." },
      ],
      commonMistakes: [
        "Rejecting the hemisphere because it is \"part of a sphere\": the restriction $z \\ge 0$ makes it single-valued.",
        "Thinking the plane is not a graph because it is \"flat\"; flatness is irrelevant.",
      ],
      finalAnswer: "The full sphere $x^2 + y^2 + z^2 = 9$.",
      check: {
        kind: "choice",
        options: [
          "The plane $x + y + z = 1$",
          "The paraboloid $z = x^2 + y^2$",
          "The sphere $x^2 + y^2 + z^2 = 9$",
          "The hemisphere $z = \\sqrt{9 - x^2 - y^2}$",
        ],
        correctIndex: 2,
      },
      references: ["14.1/graphs"],
    },
    {
      id: "14.1-E3",
      difficulty: "introductory",
      type: "computational",
      statement:
        "Find the natural domain $D$ of $f(x,y) = \\sqrt{4 - x^2 - y^2} + \\sqrt{x^2 + y^2 - 1}$, describe it, and give its area.",
      hints: [
        "Each square root needs a nonnegative argument.",
        "Both conditions describe regions bounded by circles about the origin.",
      ],
      solutionSteps: [
        { do: "First root: $x^2 + y^2 \\le 4$ (closed disk of radius 2).", why: "Radicand $4 - x^2 - y^2 \\ge 0$." },
        { do: "Second root: $x^2 + y^2 \\ge 1$ (on or outside the unit circle).", why: "Radicand $x^2 + y^2 - 1 \\ge 0$." },
        { do: "$D = \\{1 \\le x^2 + y^2 \\le 4\\}$, a closed annulus.", why: "Both roots must be defined, so intersect the regions; both boundaries are included because the inequalities are non-strict." },
        { do: "Area $= \\pi(2^2) - \\pi(1^2) = 3\\pi$.", why: "Area of the big disk minus the hole." },
      ],
      commonMistakes: [
        "Taking the union instead of the intersection (getting the whole plane).",
        "Using strict inequalities, which wrongly excludes the circles where a root equals $0$.",
      ],
      finalAnswer: "$D$ is the closed annulus $1 \\le x^2 + y^2 \\le 4$; its area is $3\\pi \\approx 9.425$.",
      check: { kind: "number", expected: 9.42477796, tolerance: 0.001 },
      references: ["14.1/functions-two-variables"],
    },
    {
      id: "14.1-E4",
      difficulty: "introductory",
      type: "geometric",
      statement:
        "Let $f(x,y) = x^2 + y^2 - 2x$. Find the vertical trace of its graph in the plane $y = 1$, giving $z$ as a function of $x$, and describe it.",
      hints: ["Substitute $y = 1$ and simplify.", "Look for a perfect square."],
      solutionSteps: [
        { do: "$z = f(x,1) = x^2 + 1 - 2x$.", why: "A vertical trace in $y = b$ is obtained by freezing $y = b$." },
        { do: "$z = (x - 1)^2$.", why: "$x^2 - 2x + 1$ is a perfect square." },
        { do: "This is an upward parabola in the plane $y = 1$ with vertex $(1,1,0)$.", why: "A squared term with positive coefficient; vertex where $x - 1 = 0$." },
      ],
      commonMistakes: [
        "Substituting into $x$ instead of $y$ (that gives the trace in $x = 1$).",
        "Forgetting the constant $y^2 = 1$ and writing $z = x^2 - 2x$.",
      ],
      finalAnswer: "$z = (x - 1)^2$, a parabola with vertex at $(1,1,0)$.",
      check: { kind: "expression", expected: "(x-1)^2", variables: ["x"] },
      references: ["14.1/graphs"],
    },
    {
      id: "14.1-E5",
      difficulty: "intermediate",
      type: "computational",
      statement:
        "Find the level curve of $f(x,y) = y e^{-x}$ that passes through $(0,3)$. Write it as $y$ in terms of $x$.",
      hints: ["First find the level $k$ by evaluating $f$ at the given point.", "Then solve $f(x,y) = k$ for $y$."],
      solutionSteps: [
        { do: "$k = f(0,3) = 3e^0 = 3$.", why: "A point lies on the level curve at level $f(\\text{point})$, and by the no-crossing theorem on no other." },
        { do: "$y e^{-x} = 3 \\iff y = 3e^{x}$.", why: "Multiply both sides by $e^{x}$, which is never zero, so the equation is equivalent." },
      ],
      commonMistakes: [
        "Using $k = 0$ or $k = 1$ instead of computing the level from the point.",
        "Solving incorrectly to $y = 3e^{-x}$ (dividing by $e^{-x}$ means multiplying by $e^{x}$).",
      ],
      finalAnswer: "$y = 3e^{x}$ (the level curve $f = 3$).",
      check: { kind: "expression", expected: "3 e^x", variables: ["x"] },
      references: ["14.1/level-curves"],
    },
    {
      id: "14.1-E6",
      difficulty: "intermediate",
      type: "geometric",
      statement:
        "The level curve of $f(x,y) = x^2 + 9y^2$ through the point $(3,1)$ is an ellipse. Find the area it encloses.",
      hints: ["Compute the level $k = f(3,1)$.", "Write $x^2 + 9y^2 = k$ in standard form; an ellipse with semi-axes $a, b$ encloses area $\\pi a b$."],
      solutionSteps: [
        { do: "$k = 9 + 9 = 18$.", why: "Evaluate $f$ at the point to find which level curve contains it." },
        { do: "$\\dfrac{x^2}{18} + \\dfrac{y^2}{2} = 1$, so $a = \\sqrt{18} = 3\\sqrt{2}$, $b = \\sqrt{2}$.", why: "Divide by $18$ to obtain standard form $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$." },
        { do: "Area $= \\pi \\cdot 3\\sqrt{2} \\cdot \\sqrt{2} = 6\\pi$.", why: "Ellipse area formula $\\pi ab$." },
      ],
      commonMistakes: [
        "Taking $b = 1/3$ by reading the coefficient $9$ directly as a semi-axis without dividing by $k$.",
        "Using $a = 18$, $b = 2$ (forgetting square roots).",
      ],
      finalAnswer: "$6\\pi \\approx 18.85$",
      check: { kind: "number", expected: 18.84955592, tolerance: 0.001 },
      references: ["14.1/level-curves"],
    },
    {
      id: "14.1-E7",
      difficulty: "intermediate",
      type: "application",
      statement:
        "A metal plate has temperature $T(x,y) = \\dfrac{100}{1 + x^2 + 2y^2}$ (degrees Celsius, $x, y$ in cm). Describe the isotherm $T = 20$, and find the area of the region where $T \\ge 20$.",
      hints: ["Solve $T \\ge 20$ for $x^2 + 2y^2$; the denominator is always positive.", "The region is bounded by an ellipse."],
      solutionSteps: [
        { do: "$\\dfrac{100}{1 + x^2 + 2y^2} \\ge 20 \\iff 1 + x^2 + 2y^2 \\le 5 \\iff x^2 + 2y^2 \\le 4$.", why: "The denominator is $\\ge 1 > 0$, so multiplying both sides by it and dividing by $20$ preserves the inequality." },
        { do: "The isotherm $T = 20$ is the ellipse $\\dfrac{x^2}{4} + \\dfrac{y^2}{2} = 1$ with semi-axes $2$ and $\\sqrt{2}$.", why: "Equality case, divided by $4$." },
        { do: "Area $= \\pi \\cdot 2 \\cdot \\sqrt{2} = 2\\sqrt{2}\\,\\pi$.", why: "Area $\\pi a b$ of the elliptical region." },
      ],
      commonMistakes: [
        "Flipping the inequality: $T \\ge 20$ corresponds to the *inside* of the ellipse (closer to the hot centre), not the outside.",
        "Writing the semi-axes as $4$ and $2$ instead of $2$ and $\\sqrt{2}$.",
      ],
      finalAnswer: "The isotherm is the ellipse $x^2 + 2y^2 = 4$; the region $T \\ge 20$ has area $2\\sqrt{2}\\,\\pi \\approx 8.886$ cm$^2$.",
      check: { kind: "number", expected: 8.88576588, tolerance: 0.001 },
      references: ["14.1/level-curves", "14.1/connections"],
    },
    {
      id: "14.1-E8",
      difficulty: "advanced",
      type: "proof",
      statement:
        "For $f(x,y) = x^2 + y^2$, let $d_k$ be the distance between the level circles $f = k$ and $f = k + 1$ ($k = 1, 2, 3, \\dots$). Prove that $d_k$ is strictly decreasing and $d_k \\to 0$. Interpret the result for the graph.",
      hints: [
        "The level circle $f = k$ has radius $\\sqrt{k}$, and concentric circles are a distance (difference of radii) apart.",
        "Rationalize $\\sqrt{k+1} - \\sqrt{k}$.",
      ],
      solutionSteps: [
        { do: "$d_k = \\sqrt{k+1} - \\sqrt{k}$.", why: "Both circles are centred at the origin, so the gap between them along any ray is the difference of radii." },
        { do: "$d_k = \\dfrac{(\\sqrt{k+1} - \\sqrt{k})(\\sqrt{k+1} + \\sqrt{k})}{\\sqrt{k+1} + \\sqrt{k}} = \\dfrac{1}{\\sqrt{k+1} + \\sqrt{k}}$.", why: "Multiply by $1$ in the form of the conjugate over itself (nonzero since both roots are positive); the numerator is $(k+1) - k = 1$." },
        { do: "The denominator $\\sqrt{k+1} + \\sqrt{k}$ is strictly increasing in $k$ and tends to $\\infty$.", why: "$\\sqrt{t}$ is strictly increasing and unbounded on $[0,\\infty)$, so the sum of two such terms is too." },
        { do: "Hence $d_k$ is strictly decreasing and $d_k \\to 0$.", why: "The reciprocal of a positive, strictly increasing, unbounded quantity is strictly decreasing with limit $0$." },
        { do: "Interpretation: the paraboloid becomes steeper and steeper far from the origin.", why: "Equal height changes ($\\Delta = 1$) occur over shorter and shorter horizontal distances." },
      ],
      commonMistakes: [
        "Assuming the gaps are equal because the levels $1, 2, 3, \\dots$ are equally spaced.",
        "Arguing from a few numerical values only; a proof needs the algebraic identity.",
      ],
      finalAnswer: "$d_k = \\dfrac{1}{\\sqrt{k+1} + \\sqrt{k}}$, strictly decreasing to $0$: the graph steepens without bound away from the origin.",
      check: { kind: "self" },
      references: ["14.1/level-curves", "14.1/common-mistakes"],
    },
    {
      id: "14.1-E9",
      difficulty: "advanced",
      type: "multi-concept",
      statement:
        "Find the domain of $f(x,y,z) = \\ln(4 - x^2 - y^2 - z^2) + \\sqrt{x^2 + y^2 + z^2 - 1}$, describe it geometrically, and compute its volume.",
      hints: [
        "Write each condition in terms of $\\rho^2 = x^2 + y^2 + z^2$.",
        "Volume of a ball of radius $R$ is $\\frac{4}{3}\\pi R^3$; whether the boundary is included does not change the volume.",
      ],
      solutionSteps: [
        { do: "$\\ln$: $x^2 + y^2 + z^2 < 4$.", why: "Argument of $\\ln$ must be strictly positive." },
        { do: "$\\sqrt{\\;}$: $x^2 + y^2 + z^2 \\ge 1$.", why: "Radicand must be nonnegative." },
        { do: "$D = \\{1 \\le x^2 + y^2 + z^2 < 4\\}$: a spherical shell, inner sphere (radius 1) included, outer sphere (radius 2) excluded.", why: "Intersect both conditions; keep track of strict versus non-strict." },
        { do: "Volume $= \\frac{4}{3}\\pi(2^3 - 1^3) = \\frac{28\\pi}{3}$.", why: "Big ball minus small ball; a sphere (a surface) has zero volume, so boundary inclusion is irrelevant." },
      ],
      commonMistakes: [
        "Using areas ($\\pi R^2$) instead of volumes in three variables.",
        "Including the outer sphere, where $\\ln 0$ would be required.",
      ],
      finalAnswer: "$D$ is the shell $1 \\le x^2 + y^2 + z^2 < 4$, of volume $\\dfrac{28\\pi}{3} \\approx 29.32$.",
      check: { kind: "number", expected: 29.32153143, tolerance: 0.002 },
      references: ["14.1/three-or-more-variables", "14.1/functions-two-variables"],
    },
    {
      id: "14.1-E10",
      difficulty: "advanced",
      type: "geometric",
      statement: "The level surface $F(x,y,z) = -4$ of $F(x,y,z) = x^2 + y^2 - z^2$ is which surface?",
      hints: ["Rewrite as $z^2 - x^2 - y^2 = 4$ and look at horizontal traces.", "Is there a range of $z$ for which the trace is empty?"],
      solutionSteps: [
        { do: "$x^2 + y^2 - z^2 = -4 \\iff x^2 + y^2 = z^2 - 4$.", why: "Rearrange to read off horizontal traces." },
        { do: "For $|z| < 2$ the trace is empty; for $|z| = 2$ it is a point; for $|z| > 2$ it is a circle of radius $\\sqrt{z^2 - 4}$.", why: "A sum of squares cannot equal a negative number." },
        { do: "The surface has two separate pieces, one with $z \\ge 2$ and one with $z \\le -2$: a hyperboloid of two sheets.", why: "The empty band $|z| < 2$ separates the surface; this matches the Chapter 12 form $z^2/4 - x^2/4 - y^2/4 = 1$." },
      ],
      commonMistakes: [
        "Answering \"hyperboloid of one sheet\" because the same function at $k = +4$ gives one.",
        "Answering \"cone\": that is only the level $k = 0$.",
      ],
      finalAnswer: "A hyperboloid of two sheets with axis the $z$-axis.",
      check: {
        kind: "choice",
        options: [
          "A hyperboloid of one sheet",
          "A double cone",
          "A hyperboloid of two sheets",
          "A sphere of radius 2",
        ],
        correctIndex: 2,
      },
      references: ["14.1/three-or-more-variables"],
    },
    {
      id: "14.1-E11",
      difficulty: "challenging",
      type: "proof",
      statement:
        "Let $f(x,y) = g(x^2 + y^2)$ for some function $g$ of one variable defined on $[0,\\infty)$. (a) Prove that every level set of $f$ is a union of circles centred at the origin (possibly including the origin itself). (b) Conversely, prove that if a function $f$ defined on all of $\\mathbb{R}^2$ has the property that $f$ is constant on every circle centred at the origin, then $f(x,y) = g(x^2 + y^2)$ for some $g$.",
      hints: [
        "For (a): if $(a,b)$ is on a level set, so is every point at the same distance from the origin.",
        "For (b): define $g(t) = f(\\sqrt{t}, 0)$ and use that $(x,y)$ and $(\\sqrt{x^2+y^2}, 0)$ lie on the same circle.",
      ],
      solutionSteps: [
        { do: "(a) Let $(a,b)$ satisfy $f(a,b) = k$, and set $r^2 = a^2 + b^2$. Every $(x,y)$ with $x^2 + y^2 = r^2$ has $f(x,y) = g(r^2) = g(a^2 + b^2) = k$.", why: "$f$ depends on $(x,y)$ only through $x^2 + y^2$, which is the same at all points of that circle." },
        { do: "So the level set $\\{f = k\\}$ contains, with each of its points, the whole circle through that point; it is the union of those circles (a circle of radius $0$ being the origin).", why: "Every point of the level set lies on its own circle, and that circle lies in the level set." },
        { do: "(b) Define $g(t) = f(\\sqrt{t}, 0)$ for $t \\ge 0$.", why: "$\\sqrt{t}$ is defined for $t \\ge 0$, and $f$ is defined everywhere, so $g$ is a well-defined function on $[0,\\infty)$." },
        { do: "For any $(x,y)$, put $r = \\sqrt{x^2 + y^2}$. The points $(x,y)$ and $(r,0)$ lie on the same circle about the origin, so $f(x,y) = f(r,0) = g(r^2) = g(x^2 + y^2)$.", why: "Both points are at distance $r$ from the origin, and $f$ is constant on that circle by hypothesis." },
      ],
      commonMistakes: [
        "Claiming each level set is a *single* circle: for $g(t) = \\sin t$, the level set $f = 0$ contains all circles $x^2 + y^2 = n\\pi$.",
        "In (b), defining $g$ by a formula involving $x$ and $y$; $g$ must be a function of one variable alone.",
      ],
      finalAnswer: "(a) Each level set is a union of origin-centred circles. (b) $g(t) = f(\\sqrt{t}, 0)$ works, giving $f(x,y) = g(x^2+y^2)$. So radial symmetry of level curves and dependence on $x^2+y^2$ alone are equivalent.",
      check: { kind: "self" },
      references: ["14.1/interpretations", "14.1/level-curves"],
    },
    {
      id: "14.1-E12",
      difficulty: "challenging",
      type: "multi-concept",
      statement:
        "A function $f(x,y) \\ge 0$ on $\\mathbb{R}^2$ satisfies $f(0,0) = 0$, and for every $k > 0$ its level curve $f = k$ is exactly the ellipse $x^2 + 4y^2 = k^2$. Find a formula for $f(x,y)$ and explain why it is the only possibility.",
      hints: [
        "Through any point $(x,y) \\neq (0,0)$, exactly one of these ellipses passes. Which $k$?",
        "Use the fact that a point lies on exactly one level curve.",
      ],
      solutionSteps: [
        { do: "Fix $(x,y) \\neq (0,0)$ and set $k_0 = \\sqrt{x^2 + 4y^2} > 0$. Then $(x,y)$ lies on the ellipse $x^2 + 4y^2 = k_0^2$.", why: "$x^2 + 4y^2 > 0$ away from the origin, so its positive square root exists and is the unique $k > 0$ with $k^2 = x^2 + 4y^2$." },
        { do: "That ellipse is the level curve $f = k_0$, so $f(x,y) = k_0 = \\sqrt{x^2 + 4y^2}$.", why: "By hypothesis the level set $\\{f = k_0\\}$ equals this ellipse, and $(x,y)$ belongs to it." },
        { do: "At the origin, $f(0,0) = 0 = \\sqrt{0}$, so the formula holds there too.", why: "Given." },
        { do: "Check: $\\sqrt{x^2 + 4y^2} = k$ with $k > 0$ is equivalent to $x^2 + 4y^2 = k^2$, so these are indeed the level curves.", why: "Both sides are nonnegative, so squaring is reversible." },
      ],
      commonMistakes: [
        "Answering $f = x^2 + 4y^2$: its level curve $f = k$ is $x^2 + 4y^2 = k$, not $k^2$.",
        "Forgetting that uniqueness follows because level curves of different values cannot share a point.",
      ],
      finalAnswer: "$f(x,y) = \\sqrt{x^2 + 4y^2}$ (an elliptic cone).",
      check: { kind: "expression", expected: "sqrt(x^2 + 4 y^2)", variables: ["x", "y"] },
      references: ["14.1/level-curves", "14.1/graphs"],
    },
    {
      id: "14.1-E13",
      difficulty: "challenging",
      type: "application",
      statement:
        "A hill has elevation $h(x,y) = 300\\,e^{-(x^2+y^2)/4}$ metres ($x, y$ in km). On a map, how far apart (horizontal distance, in km, measured along a straight line from the summit) are the contour lines $h = 200$ and $h = 100$? Is the hill steeper between them or between $h = 300$ (the summit) and $h = 200$, on average?",
      hints: [
        "Solve $h = c$ for $r = \\sqrt{x^2 + y^2}$: $r = 2\\sqrt{\\ln(300/c)}$.",
        "Average steepness is height change divided by horizontal distance.",
      ],
      solutionSteps: [
        { do: "$300e^{-r^2/4} = c \\iff r^2 = 4\\ln(300/c) \\iff r = 2\\sqrt{\\ln(300/c)}$.", why: "Divide by $300$, take $\\ln$ (both sides positive), multiply by $-4$, take the nonnegative root since $r \\ge 0$." },
        { do: "$r_{200} = 2\\sqrt{\\ln 1.5} \\approx 1.2735$ km and $r_{100} = 2\\sqrt{\\ln 3} \\approx 2.0963$ km.", why: "Substitute $c = 200$ and $c = 100$." },
        { do: "Gap $= r_{100} - r_{200} \\approx 0.8228$ km.", why: "Contours are concentric circles, so the distance along a ray is the difference of radii." },
        { do: "Average slopes: summit to 200: $100/1.2735 \\approx 78.5$ m/km; 200 to 100: $100/0.8228 \\approx 121.5$ m/km.", why: "The same $100$ m drop happens over a shorter distance between 200 and 100, so that band is steeper." },
      ],
      commonMistakes: [
        "Assuming equal spacing because the contour values are equally spaced.",
        "Forgetting the square root and using $r^2$ as the distance.",
      ],
      finalAnswer: "About $0.823$ km apart; the band between $200$ and $100$ m is steeper on average than the summit region.",
      check: { kind: "number", expected: 0.8228, tolerance: 0.002 },
      references: ["14.1/level-curves", "14.1/common-mistakes"],
    },
    {
      id: "14.1-E14",
      difficulty: "intermediate",
      type: "conceptual",
      statement:
        "Find a function $f(x,y)$ such that, for every real $k$, the level curve $f = k$ is exactly the parabola $y = x^2 + k$.",
      hints: ["Through each point $(x,y)$, which value of $k$ makes $y = x^2 + k$ true?"],
      solutionSteps: [
        { do: "For a point $(x,y)$, the only $k$ with $y = x^2 + k$ is $k = y - x^2$.", why: "Solve the equation for $k$; it is linear in $k$ with a unique solution." },
        { do: "So $f(x,y)$ must equal $y - x^2$.", why: "Each point lies on exactly one level curve, the one at level $f(x,y)$; it must be this parabola." },
        { do: "Check: $y - x^2 = k \\iff y = x^2 + k$.", why: "Add $x^2$ to both sides." },
      ],
      commonMistakes: [
        "Answering $f = x^2 - y$: its level curve $f = k$ is $y = x^2 - k$, which has the right shape but the wrong label.",
        "Answering $f = y$ or $f = x^2$, whose level curves are lines.",
      ],
      finalAnswer: "$f(x,y) = y - x^2$",
      check: { kind: "expression", expected: "y - x^2", variables: ["x", "y"] },
      references: ["14.1/level-curves", "14.1/interpretations"],
    },
  ],
};
