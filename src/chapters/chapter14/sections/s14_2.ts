import type { Section } from '../../../types/content';

/**
 * Section 14.2 — Limits and Continuity.
 * Original explanations, examples and exercises (no textbook prose reproduced).
 * Math verified with sympy (see author report).
 */
export const section: Section = {
  id: "14.2",
  title: "Limits and Continuity",
  summary:
    "A limit of $f(x,y)$ at $(a,b)$ asks whether $f$ settles down to one number $L$ no matter how $(x,y)$ approaches $(a,b)$. In the plane there are infinitely many ways to approach a point (every line, every parabola, every spiral), so a two-variable limit is a much stronger statement than a one-variable limit. We make it precise with an $\\varepsilon$–$\\delta$ definition built on disks, learn the two-path test for showing a limit does *not* exist, the squeeze theorem and polar coordinates for showing a limit *does* exist, and then define continuity and see why polynomials, rational functions and compositions of continuous functions are continuous wherever they are defined.",
  prerequisites: [
    "Limits and the $\\varepsilon$–$\\delta$ definition for functions of one variable; one-sided limits.",
    "The Squeeze Theorem and continuity for functions of one variable.",
    "Distance between points in $\\mathbb{R}^2$ and $\\mathbb{R}^3$ (Chapter 12).",
    "Domains, graphs and level curves of functions of two variables (Section 14.1).",
    "Polar coordinates $x=r\\cos\\theta$, $y=r\\sin\\theta$.",
  ],
  objectives: [
    "Explain why a limit in two variables must be path-independent, and why this makes it harder than a one-variable limit.",
    "State the $\\varepsilon$–$\\delta$ definition of $\\lim_{(x,y)\\to(a,b)} f(x,y)=L$ and explain the role of the distance $\\sqrt{(x-a)^2+(y-b)^2}$.",
    "Prove a limit does not exist by finding two paths with different limiting values, including non-straight paths.",
    "Prove a limit exists with the squeeze theorem, inequalities such as $|x|\\le\\sqrt{x^2+y^2}$, or polar coordinates with a bound that does not depend on $\\theta$.",
    "Use the limit laws and continuity of polynomials, rational functions and compositions to evaluate limits by substitution, with justification.",
    "Extend all of these ideas to functions of three variables.",
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: "why-harder",
      title: "Why limits in two variables are harder",
      blocks: [
        {
          kind: "p",
          text: "In one variable, $x$ can approach $a$ in essentially two ways: from the left and from the right. That is why $\\lim_{x\\to a} g(x)$ exists exactly when both one-sided limits exist and agree. On the number line there is no third direction to worry about.",
        },
        {
          kind: "p",
          text: "In the plane the point $(x,y)$ can approach $(a,b)$ along the $x$-axis direction, the $y$-axis direction, any line of any slope, along a parabola, along a spiral that circles $(a,b)$ infinitely often, or by jumping around erratically. Saying $f(x,y)\\to L$ means *every one* of these approaches must produce values close to $L$. One function may behave perfectly along thousands of paths and still misbehave along one cleverly chosen curve.",
        },
        {
          kind: "p",
          text: "A first example makes this concrete. Take $f(x,y)=\\dfrac{xy}{x^2+y^2}$, defined everywhere except $(0,0)$. On the line $y=mx$ (with $x\\neq 0$),",
        },
        { kind: "math", tex: "f(x,mx)=\\frac{x\\cdot mx}{x^2+m^2x^2}=\\frac{m}{1+m^2}." },
        {
          kind: "p",
          text: "The value is *constant* along each line, but the constant depends on the slope: $0$ along the $x$-axis ($m=0$), $\\tfrac12$ along $y=x$, $-\\tfrac12$ along $y=-x$. Arbitrarily close to the origin the function takes all of these values, so it cannot be settling down to a single number.",
        },
        {
          kind: "why",
          title: "Why insist on all paths?",
          body: [
            {
              kind: "p",
              text: "The whole point of a limit is to predict the value of $f$ near $(a,b)$ *from closeness alone*. If knowing that $(x,y)$ is very close to $(a,b)$ still left $f(x,y)$ anywhere between $-\\tfrac12$ and $\\tfrac12$, closeness would tell us nothing useful. Later results (continuity, tangent planes in 14.4, the chain rule in 14.5) all depend on this kind of prediction, so the definition must guarantee it regardless of direction.",
            },
          ],
        },
        {
          kind: "viz",
          viz: {
            id: "limit-paths",
            caption:
              "Approach the origin along several lines $y=mx$ and watch the table. For $f=xy/(x^2+y^2)$ each line gives its own constant value $m/(1+m^2)$: try $m=0$, $m=1$, $m=-1$ and $m=3$. Notice that moving closer to the origin never makes the lines agree. That disagreement is exactly what \"the limit does not exist\" means.",
            config: { f: "x*y/(x^2+y^2)", a: 0, b: 0, range: 1, presets: ["x*y/(x^2+y^2)", "x*y^2/(x^2+y^4)", "2*x*y^2/(x^2+y^2)"] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "definition",
      title: "The precise definition of a limit",
      blocks: [
        {
          kind: "definition",
          title: "Limit of a function of two variables",
          id: "def-limit-2d",
          body: [
            {
              kind: "p",
              text: "Let $f$ be defined on a set $D\\subseteq\\mathbb{R}^2$ and let $(a,b)$ be a point such that every disk around $(a,b)$ contains points of $D$ other than $(a,b)$. We write",
            },
            { kind: "math", tex: "\\lim_{(x,y)\\to(a,b)} f(x,y) = L" },
            {
              kind: "p",
              text: "if for every $\\varepsilon>0$ there is a $\\delta>0$ such that for all $(x,y)\\in D$,",
            },
            {
              kind: "math",
              tex: "0<\\sqrt{(x-a)^2+(y-b)^2}<\\delta \\quad\\Longrightarrow\\quad |f(x,y)-L|<\\varepsilon.",
            },
          ],
        },
        {
          kind: "p",
          text: "**Reading the definition.** $\\varepsilon$ is a tolerance on the *output*: how close to $L$ we demand $f$ to be. $\\delta$ is a tolerance on the *input*: how close to $(a,b)$ the point must be. The definition says: whatever output tolerance you name, I can find an input radius that guarantees it. The condition $0<\\text{distance}$ excludes the point $(a,b)$ itself, because the limit is about values *near* $(a,b)$, not the value *at* it (which may not even exist).",
        },
        {
          kind: "why",
          title: "Why the distance $\\sqrt{(x-a)^2+(y-b)^2}$, and why disks?",
          body: [
            {
              kind: "p",
              text: "In one variable, \"$x$ is within $\\delta$ of $a$\" is $|x-a|<\\delta$, an interval centred at $a$. The natural analogue in the plane is the Euclidean distance from Chapter 12, and the set $0<\\sqrt{(x-a)^2+(y-b)^2}<\\delta$ is a *punctured disk* of radius $\\delta$. A disk has no preferred direction: it contains points approaching from every angle at once. So a single $\\delta$ that works for the disk automatically works for *every* path that enters the disk. This is how the definition encodes \"along all paths\" without ever mentioning paths.",
            },
            {
              kind: "p",
              text: "Could we use separate conditions $|x-a|<\\delta$ and $|y-b|<\\delta$ (a square) instead? Yes, and we would get the same notion of limit: every disk of radius $\\delta$ sits inside the square of half-width $\\delta$, and every square of half-width $\\delta$ sits inside the disk of radius $\\delta\\sqrt2$. What would *not* work is checking $x$ and $y$ one at a time (first let $x\\to a$, then $y\\to b$); that only tests two special approaches.",
            },
          ],
        },
        {
          kind: "p",
          text: "**Geometric interpretation.** On the graph $z=f(x,y)$, the $\\varepsilon$-condition is a horizontal slab $L-\\varepsilon<z<L+\\varepsilon$. The definition asks for a punctured disk around $(a,b)$ in the $xy$-plane so small that the part of the surface sitting over it lies entirely inside the slab. For $xy/(x^2+y^2)$ this is impossible for any $\\varepsilon<\\tfrac12$: over every disk the surface rises to $\\tfrac12$ and dips to $-\\tfrac12$, like a twisted ribbon pinched at the origin.",
        },
        {
          kind: "p",
          text: "**Algebraic interpretation.** In practice, proving a limit means bounding $|f(x,y)-L|$ by an expression that depends only on the distance $d=\\sqrt{(x-a)^2+(y-b)^2}$ and goes to $0$ as $d\\to0$. The workhorse inequalities are",
        },
        {
          kind: "math",
          tex: "|x-a|\\le d,\\qquad |y-b|\\le d,\\qquad |x-a|\\,|y-b|\\le \\tfrac12\\big((x-a)^2+(y-b)^2\\big)=\\tfrac12 d^2.",
        },
        {
          kind: "p",
          text: "The first two hold because $(x-a)^2\\le (x-a)^2+(y-b)^2$; the third is $(|u|-|v|)^2\\ge0$ rearranged.",
        },
        {
          kind: "proof",
          of: "$\\displaystyle\\lim_{(x,y)\\to(1,2)} xy = 2$ (directly from the definition)",
          theoremId: "prf-eps-delta-xy",
          assumptions: [
            "Only the $\\varepsilon$–$\\delta$ definition and the triangle inequality are used; we do not assume products of limits behave well (that is what this example illustrates).",
          ],
          strategy:
            "Rewrite $xy-2$ so that the small quantities $x-1$ and $y-2$ appear explicitly, bound each by the distance $d$, and handle the one factor that is not small ($y$) by first restricting to a disk of radius $1$ where $y$ is bounded.",
          steps: [
            {
              claim: "Let $\\varepsilon>0$ be given and write $d=\\sqrt{(x-1)^2+(y-2)^2}$. Then $xy-2 = y(x-1) + (y-2)$.",
              justification: "Expand: $y(x-1)+(y-2) = xy - y + y - 2 = xy-2$. This splits the error into pieces each containing a factor that vanishes at $(1,2)$.",
            },
            {
              claim: "$|xy-2| \\le |y|\\,|x-1| + |y-2|$.",
              justification: "Triangle inequality $|u+v|\\le|u|+|v|$ and $|uv|=|u||v|$.",
              uses: ["Triangle inequality"],
            },
            {
              claim: "If $d<1$ then $|y|<3$.",
              justification: "$|y-2|\\le d<1$ (a coordinate difference never exceeds the distance), so $1<y<3$. Restricting to $d<1$ is allowed because we are free to choose $\\delta$ as small as we like.",
            },
            {
              claim: "If $d<1$ then $|xy-2| < 3d + d = 4d$.",
              justification: "Substitute $|y|<3$, $|x-1|\\le d$, $|y-2|\\le d$ into Step 2.",
            },
            {
              claim: "Choose $\\delta=\\min\\{1,\\varepsilon/4\\}$. If $0<d<\\delta$ then $|xy-2|<4d<4\\cdot\\varepsilon/4=\\varepsilon$.",
              justification: "$d<\\delta\\le1$ makes Step 4 applicable, and $d<\\delta\\le\\varepsilon/4$ gives the final bound. Taking the minimum enforces both requirements at once.",
            },
          ],
          conclusion: "For every $\\varepsilon>0$ we produced a $\\delta>0$ satisfying the definition, so $\\lim_{(x,y)\\to(1,2)}xy=2$.",
          ifAssumptionFails:
            "Without the preliminary restriction $d<1$, the factor $|y|$ is unbounded on the plane, and no inequality of the form $|xy-2|\\le Cd$ holds everywhere. The trick \"first confine the point to a fixed small disk, then shrink further\" is the standard way to tame factors that are not themselves small.",
        },
        {
          kind: "connection",
          title: "Same idea as in one variable",
          body: [
            {
              kind: "p",
              text: "This proof is the two-variable version of proving $\\lim_{x\\to3}x^2=9$ by writing $x^2-9=(x+3)(x-3)$ and bounding $|x+3|$ on $|x-3|<1$. The only change is that $|x-a|$ is replaced by the distance $d$, which controls both coordinate differences simultaneously.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "nonexistence",
      title: "Showing a limit does not exist: the two-path test",
      blocks: [
        {
          kind: "p",
          text: "Because a limit must ignore the route of approach, disagreement between two routes is fatal. To make \"route\" precise, a *path* to $(a,b)$ is any subset $S$ of the domain that has points arbitrarily close to $(a,b)$ (other than $(a,b)$), such as a line, a curve, or a sequence of points.",
        },
        {
          kind: "theorem",
          title: "Two-path test",
          id: "thm-two-path",
          body: [
            {
              kind: "p",
              text: "If $f(x,y)\\to L_1$ as $(x,y)\\to(a,b)$ along a path $S_1$, and $f(x,y)\\to L_2$ along a path $S_2$, with $L_1\\neq L_2$, then $\\lim_{(x,y)\\to(a,b)}f(x,y)$ does not exist. The same conclusion holds if the limit along some path fails to exist.",
            },
          ],
        },
        {
          kind: "proof",
          of: "The two-path test",
          theoremId: "thm-two-path",
          assumptions: [
            "$S_1$ and $S_2$ are subsets of the domain $D$ of $f$, each containing points other than $(a,b)$ in every disk around $(a,b)$.",
            "\"$f\\to L_i$ along $S_i$\" means: for every $\\varepsilon>0$ there is $\\delta>0$ with $|f(x,y)-L_i|<\\varepsilon$ whenever $(x,y)\\in S_i$ and $0<d<\\delta$, where $d$ is the distance to $(a,b)$.",
            "$L_1\\neq L_2$.",
          ],
          strategy:
            "Argue by contradiction. If the full limit $L$ existed, it would also be the limit along each path (a path is just a smaller set of allowed points). Then $L_1=L=L_2$, contradicting $L_1\\ne L_2$.",
          steps: [
            {
              claim: "Suppose, for contradiction, that $\\lim_{(x,y)\\to(a,b)}f(x,y)=L$ exists.",
              justification: "Standard proof by contradiction.",
            },
            {
              claim: "Then $f\\to L$ along $S_1$: given $\\varepsilon>0$, the $\\delta$ from the definition of the full limit satisfies $|f(x,y)-L|<\\varepsilon$ for all $(x,y)\\in S_1$ with $0<d<\\delta$.",
              justification: "The full definition guarantees the inequality for all points of $D$ in the punctured disk; points of $S_1\\subseteq D$ are among them. Restricting to fewer points cannot break a statement about all points.",
              uses: ["Definition of limit"],
            },
            {
              claim: "Limits along $S_1$ are unique, so $L_1=L$.",
              justification: "If $f\\to L$ and $f\\to L_1$ along $S_1$, take $\\varepsilon=|L-L_1|/2$ (if positive). Because $S_1$ has points arbitrarily close to $(a,b)$, some point $P\\in S_1$ lies within both $\\delta$'s, and then $|L-L_1|\\le|L-f(P)|+|f(P)-L_1|<2\\varepsilon=|L-L_1|$, which is impossible. Hence $L=L_1$. This is where the assumption that the path actually reaches $(a,b)$ is used.",
              uses: ["Triangle inequality"],
            },
            {
              claim: "By the same argument with $S_2$, $L_2=L$.",
              justification: "Steps 2 and 3 used nothing special about $S_1$.",
            },
            {
              claim: "Therefore $L_1=L=L_2$, contradicting $L_1\\neq L_2$.",
              justification: "Combine Steps 3 and 4.",
            },
          ],
          conclusion: "The assumption that the limit exists is false, so the limit does not exist. (If the limit along some path does not exist, Step 2 already gives a contradiction, since along that path $f$ would have to approach $L$.)",
          ifAssumptionFails:
            "If a \"path\" did not come arbitrarily close to $(a,b)$, Step 3 would fail: there would be no point $P$ in the small disk, and a limit along it would be meaningless. Also note the test only goes one way: agreement along two (or many) paths proves nothing, as the next example shows.",
        },
        {
          kind: "example",
          title: "Lines with different slopes disagree",
          problem: [
            { kind: "p", text: "Decide whether $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{2xy}{x^2+3y^2}$ exists." },
          ],
          steps: [
            {
              do: "Try direct substitution: the expression becomes $0/0$.",
              why: "$0/0$ is not a value; it only tells us substitution gives no information and we must study nearby points.",
            },
            {
              do: "Approach along $y=mx$, $x\\ne0$: $\\dfrac{2x(mx)}{x^2+3m^2x^2}=\\dfrac{2m}{1+3m^2}$.",
              why: "Lines through the origin are the simplest family of paths, and the common factor $x^2$ cancels because $x\\neq0$ on the path.",
            },
            {
              do: "Along $m=0$ (the $x$-axis) the value is $0$; along $m=1$ it is $\\tfrac{2}{4}=\\tfrac12$.",
              why: "Each line gives a constant, hence that constant is the limit along it.",
            },
            {
              do: "Since $0\\neq\\tfrac12$, the two-path test applies.",
              why: "Both lines lie in the domain (everything but the origin) and reach the origin, so the hypotheses of the theorem hold.",
            },
          ],
          answer: "The limit does not exist.",
          takeaway: "When the numerator and denominator have the same total degree (here both degree 2), lines usually give slope-dependent constants. Try $y=mx$ first.",
        },
        {
          kind: "example",
          title: "Every line agrees, but a parabola does not",
          problem: [
            { kind: "p", text: "Decide whether $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{3x^2y}{x^4+2y^2}$ exists." },
          ],
          steps: [
            {
              do: "Along the $y$-axis ($x=0$, $y\\ne0$): $f=0$. Along $y=mx$ with $m\\neq0$: $f=\\dfrac{3mx^3}{x^4+2m^2x^2}=\\dfrac{3mx}{x^2+2m^2}\\to\\dfrac{0}{2m^2}=0$.",
              why: "After cancelling $x^2$ (allowed, $x\\neq0$), the remaining expression is a continuous one-variable function at $x=0$ because its denominator is $2m^2\\neq0$. The $x$-axis ($m=0$) also gives $0$.",
            },
            {
              do: "Every straight line gives $0$. This does **not** prove the limit is $0$.",
              why: "Lines are only some of the paths. The definition demands a whole disk, and a disk contains curved approaches too.",
            },
            {
              do: "Look for a path that balances the two terms of the denominator: $x^4$ and $2y^2$ have the same size when $y\\sim x^2$. Along $y=x^2$: $f=\\dfrac{3x^4}{x^4+2x^4}=1$.",
              why: "Choosing the path so that numerator and denominator have the same order of smallness prevents the quotient from collapsing to $0$.",
            },
            {
              do: "Limits along the $x$-axis ($0$) and along $y=x^2$ ($1$) differ.",
              why: "Two-path test.",
            },
          ],
          answer: "The limit does not exist, even though it is $0$ along every line.",
          takeaway: "Agreement along all lines is not existence. When lines all give the same value, look at weighted terms in the denominator to guess a curved path ($y=x^k$).",
        },
        {
          kind: "viz",
          viz: {
            id: "limit-paths",
            caption:
              "Here $f=xy^2/(x^2+y^4)$. First approach along several lines $y=mx$: the table drifts to $0$ every time. Then add the parabola $x=y^2$: the values sit at exactly $\\tfrac12$ all the way in. Try also $x=-y^2$ (values $-\\tfrac12$). Observe that infinitely many agreeing lines were not enough.",
            config: { f: "x*y^2/(x^2+y^4)", a: 0, b: 0, range: 1, presets: ["x*y^2/(x^2+y^4)", "3*x^2*y/(x^4+2*y^2)", "x*y/(x^2+y^2)"] },
          },
        },
        {
          kind: "note",
          title: "What the two-path test cannot do",
          body: [
            {
              kind: "p",
              text: "The test can only *disprove* existence. No finite (or even infinite) list of agreeing paths proves existence, because some other path might disagree. To prove existence we need an argument that controls the whole disk at once: the definition itself, the squeeze theorem, or continuity. That is the topic of the next part.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "existence",
      title: "Proving a limit exists: limit laws, squeeze, polar coordinates",
      blocks: [
        { kind: "heading", text: "Limit laws" },
        {
          kind: "p",
          text: "If $\\lim f=L$ and $\\lim g=M$ as $(x,y)\\to(a,b)$, then the limits of $f+g$, $f-g$, $cf$, $fg$ are $L+M$, $L-M$, $cL$, $LM$, and the limit of $f/g$ is $L/M$ provided $M\\neq0$. Also $\\lim x = a$, $\\lim y=b$ and $\\lim c=c$.",
        },
        {
          kind: "why",
          title: "Why the one-variable proofs carry over",
          body: [
            {
              kind: "p",
              text: "Every one-variable proof of a limit law uses only the triangle inequality and the structure \"for every $\\varepsilon$ there is $\\delta$\". It never uses that the input lives on a line. Replace $|x-a|<\\delta$ by $d<\\delta$ and the proofs go through word for word. The basic limits $\\lim x=a$ and $\\lim y=b$ hold because $|x-a|\\le d$ and $|y-b|\\le d$: take $\\delta=\\varepsilon$.",
            },
          ],
        },
        { kind: "heading", text: "The squeeze theorem" },
        {
          kind: "theorem",
          title: "Squeeze Theorem (two variables)",
          id: "thm-squeeze",
          body: [
            {
              kind: "p",
              text: "If $|f(x,y)-L|\\le g(x,y)$ for all $(x,y)\\neq(a,b)$ in some punctured disk around $(a,b)$ (and in the domain), and $\\lim_{(x,y)\\to(a,b)}g(x,y)=0$, then $\\lim_{(x,y)\\to(a,b)}f(x,y)=L$.",
            },
          ],
        },
        {
          kind: "proof",
          of: "The Squeeze Theorem (two variables)",
          theoremId: "thm-squeeze",
          assumptions: [
            "$|f(x,y)-L|\\le g(x,y)$ whenever $0<d<r$ for some fixed $r>0$.",
            "$g(x,y)\\to0$ as $(x,y)\\to(a,b)$.",
          ],
          strategy: "Whatever $\\delta$ makes $g$ small also makes $|f-L|$ small, because $|f-L|$ is trapped below $g$.",
          steps: [
            {
              claim: "Let $\\varepsilon>0$. There is $\\delta_1>0$ with $|g(x,y)|<\\varepsilon$ whenever $0<d<\\delta_1$.",
              justification: "Definition of $\\lim g=0$.",
              uses: ["Definition of limit"],
            },
            {
              claim: "Let $\\delta=\\min\\{r,\\delta_1\\}$. If $0<d<\\delta$ then $|f(x,y)-L|\\le g(x,y)\\le |g(x,y)|<\\varepsilon$.",
              justification: "$d<r$ activates the inequality hypothesis; $d<\\delta_1$ activates Step 1.",
            },
          ],
          conclusion: "This is exactly the definition of $\\lim f = L$.",
          ifAssumptionFails:
            "If the bound $g$ does not go to $0$ in the full two-variable sense (for example if it is only small along lines), the squeeze gives nothing. This is the source of the polar-coordinate pitfall below.",
        },
        {
          kind: "example",
          title: "A squeeze using $y^2\\le x^2+y^2$",
          problem: [
            { kind: "p", text: "Find $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{2xy^2}{x^2+y^2}$, with proof." },
          ],
          steps: [
            {
              do: "Guess the value from paths: along $y=mx$, $f=\\dfrac{2m^2x^3}{(1+m^2)x^2}=\\dfrac{2m^2x}{1+m^2}\\to0$. So the only candidate is $L=0$.",
              why: "If the limit exists it must equal the limit along every path (two-path proof, Step 3), so paths tell us what to try to prove.",
            },
            {
              do: "Bound the fraction: $0\\le \\dfrac{y^2}{x^2+y^2}\\le 1$ for $(x,y)\\ne(0,0)$.",
              why: "The denominator is the numerator plus the nonnegative quantity $x^2$.",
            },
            {
              do: "Hence $\\left|\\dfrac{2xy^2}{x^2+y^2}-0\\right| = 2|x|\\cdot\\dfrac{y^2}{x^2+y^2}\\le 2|x|$.",
              why: "Multiply the bound in Step 2 by $2|x|\\ge0$.",
            },
            {
              do: "$2|x|\\to0$ as $(x,y)\\to(0,0)$.",
              why: "$2|x|\\le 2d$, so given $\\varepsilon$, $\\delta=\\varepsilon/2$ works; equivalently $|x|$ is a continuous function equal to $0$ at the origin.",
            },
            {
              do: "By the Squeeze Theorem with $g=2|x|$, the limit is $0$.",
              why: "Both hypotheses of the theorem were verified in Steps 3 and 4, on the whole punctured plane.",
            },
          ],
          answer: "$\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{2xy^2}{x^2+y^2}=0$.",
          takeaway: "Compare with $xy/(x^2+y^2)$: the numerator here has degree $3$ against a degree-$2$ denominator, so one leftover factor ($|x|$) forces the quotient to $0$. Total-degree comparison is a good first guess; a squeeze makes it a proof.",
        },
        { kind: "heading", text: "Polar coordinates, and their pitfall" },
        {
          kind: "p",
          text: "At the origin, polar coordinates $x=r\\cos\\theta$, $y=r\\sin\\theta$ separate \"how close\" ($r=d$) from \"which direction\" ($\\theta$). The limit is $L$ exactly when $|f(r\\cos\\theta,r\\sin\\theta)-L|$ can be made small by making $r$ small, *for all $\\theta$ simultaneously*. The safe way to use polar coordinates is:",
        },
        {
          kind: "math",
          tex: "\\big|f(r\\cos\\theta,r\\sin\\theta)-L\\big|\\le G(r)\\ \\text{for all }\\theta,\\qquad G(r)\\to0\\ \\text{as } r\\to0^+.",
        },
        {
          kind: "p",
          text: "Then the Squeeze Theorem applies with $g(x,y)=G\\big(\\sqrt{x^2+y^2}\\big)$. The bound $G$ must not depend on $\\theta$.",
        },
        {
          kind: "warning",
          title: "Pitfall: \"$\\to 0$ for each fixed $\\theta$\" is not enough",
          body: [
            {
              kind: "p",
              text: "For $f=\\dfrac{3x^2y}{x^4+2y^2}$ (the parabola example above), polar coordinates give $f=\\dfrac{3r\\cos^2\\theta\\sin\\theta}{r^2\\cos^4\\theta+2\\sin^2\\theta}$. For each *fixed* $\\theta$ this tends to $0$ as $r\\to0$ (if $\\sin\\theta\\ne0$ the denominator tends to $2\\sin^2\\theta>0$; if $\\sin\\theta=0$, $f=0$). Concluding \"the limit is $0$\" would be wrong: fixing $\\theta$ means approaching along a ray, i.e. along a line, and we already know lines are not enough. When $\\theta$ is tied to $r$ (near $\\theta=0$ with $\\sin\\theta\\approx r$), the denominator is no longer bounded away from $0$ and $f$ stays near $1$.",
            },
          ],
        },
        {
          kind: "example",
          title: "A uniform polar bound",
          problem: [
            { kind: "p", text: "Find $\\displaystyle\\lim_{(x,y)\\to(0,0)}(x^2+y^2)\\ln(x^2+y^2)$." },
          ],
          steps: [
            {
              do: "In polar form $x^2+y^2=r^2$, so the expression is $r^2\\ln(r^2)$, which does not involve $\\theta$ at all.",
              why: "The function depends only on the distance to the origin, so every direction behaves identically; the uniformity requirement is automatic.",
            },
            {
              do: "Set $t=r^2$. As $(x,y)\\to(0,0)$, $t\\to0^+$, and $\\lim_{t\\to0^+}t\\ln t=0$.",
              why: "One-variable limit, by l'Hospital's Rule on $\\dfrac{\\ln t}{1/t}$ (type $-\\infty/\\infty$): $\\dfrac{1/t}{-1/t^2}=-t\\to0$.",
            },
            {
              do: "Conclude: given $\\varepsilon$, choose $\\eta>0$ with $|t\\ln t|<\\varepsilon$ for $0<t<\\eta$; then $\\delta=\\sqrt\\eta$ works.",
              why: "$0<d<\\sqrt\\eta$ means $0<t=d^2<\\eta$. This is the composition idea made explicit.",
            },
          ],
          answer: "The limit is $0$.",
          takeaway: "When $f$ depends on $(x,y)$ only through $x^2+y^2$, the two-variable limit reduces to a one-sided one-variable limit in $r$.",
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "continuity",
      title: "Continuity",
      blocks: [
        {
          kind: "definition",
          title: "Continuity",
          id: "def-continuity",
          body: [
            {
              kind: "p",
              text: "A function $f$ of two variables is **continuous at** $(a,b)$ if $f(a,b)$ is defined and",
            },
            { kind: "math", tex: "\\lim_{(x,y)\\to(a,b)}f(x,y)=f(a,b)." },
            { kind: "p", text: "$f$ is **continuous on** a set $D$ if it is continuous at every point of $D$." },
          ],
        },
        {
          kind: "why",
          title: "Why define continuity through limits?",
          body: [
            {
              kind: "p",
              text: "Continuity is the promise \"small change in input, small change in output\". The limit says what values near $(a,b)$ approach; continuity demands that the actual value at $(a,b)$ agrees. Physically, a continuous temperature map has no cliffs: two nearby points on a metal plate have nearby temperatures. Geometrically, the surface $z=f(x,y)$ has no tears or holes, and in particular *every* curve on the surface through $(a,b,f(a,b))$ is unbroken there.",
            },
          ],
        },
        {
          kind: "p",
          text: "**Which functions are continuous?** The coordinate functions $x$ and $y$ and constants are continuous everywhere (basic limits above). The limit laws then show that sums, differences and products of continuous functions are continuous. Every polynomial, such as $5x^3y^2-xy+7$, is built from $x$, $y$, constants by these operations, so **every polynomial is continuous on $\\mathbb{R}^2$**. A rational function $p/q$ is continuous wherever $q\\neq0$, by the quotient law. That is why substitution is legitimate for these functions: the limit *is* the value.",
        },
        {
          kind: "theorem",
          title: "Continuity of compositions",
          id: "thm-composition",
          body: [
            {
              kind: "p",
              text: "Let $f$ be a function of two variables continuous at $(a,b)$, and let $g$ be a function of one variable continuous at the number $c=f(a,b)$. Then $h(x,y)=g\\big(f(x,y)\\big)$ is continuous at $(a,b)$, on the set of points where $h$ is defined.",
            },
          ],
        },
        {
          kind: "proof",
          of: "Continuity of compositions",
          theoremId: "thm-composition",
          assumptions: [
            "$f$ is continuous at $(a,b)$: for every $\\eta>0$ there is $\\delta>0$ such that $d<\\delta$ (and $(x,y)$ in the domain of $f$) implies $|f(x,y)-f(a,b)|<\\eta$.",
            "$g$ is continuous at $c=f(a,b)$: for every $\\varepsilon>0$ there is $\\eta>0$ such that $|u-c|<\\eta$ (and $u$ in the domain of $g$) implies $|g(u)-g(c)|<\\varepsilon$.",
            "We consider only points $(x,y)$ at which $h$ is defined, i.e. $f(x,y)$ lies in the domain of $g$.",
          ],
          strategy:
            "Work backwards from the output: the tolerance $\\varepsilon$ for $g$ dictates a tolerance $\\eta$ on its input $u=f(x,y)$; that $\\eta$ is in turn an output tolerance for $f$, which dictates the $\\delta$ we need.",
          steps: [
            {
              claim: "Let $\\varepsilon>0$. Choose $\\eta>0$ such that $|u-c|<\\eta \\Rightarrow |g(u)-g(c)|<\\varepsilon$.",
              justification: "Continuity of $g$ at $c$, applied with tolerance $\\varepsilon$.",
              uses: ["Continuity of g"],
            },
            {
              claim: "Choose $\\delta>0$ such that $d<\\delta \\Rightarrow |f(x,y)-c|<\\eta$.",
              justification: "Continuity of $f$ at $(a,b)$ applied with tolerance $\\eta$ (a positive number, so it is an allowed choice of \"$\\varepsilon$\" in the definition for $f$), and $c=f(a,b)$.",
              uses: ["Continuity of f"],
            },
            {
              claim: "If $d<\\delta$ and $h(x,y)$ is defined, put $u=f(x,y)$. Then $|u-c|<\\eta$, so $|h(x,y)-h(a,b)|=|g(u)-g(c)|<\\varepsilon$.",
              justification: "Step 2 gives $|u-c|<\\eta$; Step 1 then applies to this $u$; and $h(a,b)=g(f(a,b))=g(c)$.",
            },
          ],
          conclusion: "For every $\\varepsilon$ there is a $\\delta$ that works, so $h=g\\circ f$ is continuous at $(a,b)$.",
          ifAssumptionFails:
            "If $g$ is not continuous at $c$, the conclusion can fail: with $f(x,y)=x^2+y^2$ (continuous) and $g(u)=1$ for $u>0$, $g(0)=0$, the composition is $1$ off the origin and $0$ at it, which is discontinuous. Only *limit* information about $f$ is needed if we also know $g$ is continuous at $\\lim f$; this is what justifies limits such as $\\lim \\sin(x^2+y^2)/(x^2+y^2)=1$ via the substitution $t=x^2+y^2$.",
        },
        {
          kind: "example",
          title: "Where is a function continuous, and can a gap be filled?",
          problem: [
            {
              kind: "p",
              text: "Let $h(x,y)=\\dfrac{x^2-y^2}{x-y}+\\arctan\\!\\left(\\dfrac{y}{x}\\right)$. (a) Where is $h$ continuous? (b) Does $\\lim_{(x,y)\\to(1,1)}\\dfrac{x^2-y^2}{x-y}$ exist?",
            },
          ],
          steps: [
            {
              do: "$\\dfrac{x^2-y^2}{x-y}$ is a rational function, continuous wherever $x\\ne y$.",
              why: "Quotient of polynomials; the quotient law needs only the denominator to be nonzero.",
            },
            {
              do: "$\\arctan(y/x)$ is the composition of the rational function $y/x$ (continuous where $x\\neq0$) with $\\arctan$ (continuous on all of $\\mathbb{R}$), so it is continuous wherever $x\\neq0$.",
              why: "Composition theorem: inner function continuous at $(a,b)$, outer function continuous at the inner value.",
            },
            {
              do: "So $h$ is continuous on $\\{(x,y): x\\neq y \\text{ and } x\\ne0\\}$ (the plane minus the line $y=x$ and the $y$-axis).",
              why: "Sum of two functions continuous on this set; outside it $h$ is not even defined.",
            },
            {
              do: "For (b): when $x\\neq y$, $\\dfrac{x^2-y^2}{x-y}=x+y$. So for all domain points near $(1,1)$ the function equals $x+y$, and $\\lim_{(x,y)\\to(1,1)}(x+y)=2$.",
              why: "A limit only uses values at points of the domain other than $(a,b)$; on those points the two expressions are identical, and $x+y$ is a continuous polynomial.",
            },
          ],
          answer: "(a) Continuous on the plane with the line $y=x$ and the $y$-axis removed. (b) Yes, the limit is $2$; defining the first term to be $x+y$ on the line $y=x$ removes that discontinuity.",
          takeaway: "Not being defined is different from having no limit. A missing line can be a removable gap, while the $y$-axis gap of $\\arctan(y/x)$ is a genuine jump between $\\pm\\pi/2$ for $y\\neq0$.",
        },
        {
          kind: "viz",
          viz: {
            id: "surface-explorer",
            caption:
              "The surface $z=\\dfrac{2xy}{x^2+3y^2}$ (undefined at the origin). Rotate the view and look straight down the $z$-axis: along each line through the origin the surface is a flat ray at height $2m/(1+3m^2)$, so near the origin it fans out between $-1/\\sqrt3$ and $1/\\sqrt3$. Try to pick a value $f(0,0)$ that would close the hole: no single height works, so no definition at the origin makes $f$ continuous. Then switch to the preset $2xy^2/(x^2+y^2)$ and see the surface pinch to height $0$, a removable gap.",
            config: { f: "2*x*y/(x^2+3*y^2)", range: 1.5, presets: ["2*x*y/(x^2+3*y^2)", "2*x*y^2/(x^2+y^2)", "3*x^2*y/(x^4+2*y^2)"] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "three-variables",
      title: "Functions of three or more variables",
      blocks: [
        {
          kind: "p",
          text: "Everything carries over with distance in $\\mathbb{R}^3$: $\\lim_{(x,y,z)\\to(a,b,c)}f(x,y,z)=L$ means for every $\\varepsilon>0$ there is $\\delta>0$ such that $0<\\sqrt{(x-a)^2+(y-b)^2+(z-c)^2}<\\delta$ implies $|f(x,y,z)-L|<\\varepsilon$. The neighbourhoods are now punctured balls, and paths can approach from even more directions. Continuity, the limit laws, the squeeze theorem and the composition theorem are unchanged. Spherical coordinates $\\rho=\\sqrt{x^2+y^2+z^2}$ play the role of $r$, with the same warning: bounds must be uniform in the angles.",
        },
        {
          kind: "example",
          title: "One limit that exists, one that does not",
          problem: [
            {
              kind: "p",
              text: "(a) $\\displaystyle\\lim_{(x,y,z)\\to(0,0,0)}\\frac{x^2z+y^3}{x^2+y^2+z^2}$. (b) $\\displaystyle\\lim_{(x,y,z)\\to(0,0,0)}\\frac{xy+yz+zx}{x^2+y^2+z^2}$.",
            },
          ],
          steps: [
            {
              do: "(a) Let $\\rho=\\sqrt{x^2+y^2+z^2}$. Each coordinate satisfies $|x|,|y|,|z|\\le\\rho$, so $|x^2z|\\le\\rho^3$ and $|y^3|\\le\\rho^3$.",
              why: "A coordinate's square is at most the sum of all three squares.",
            },
            {
              do: "Hence $\\left|\\dfrac{x^2z+y^3}{\\rho^2}\\right|\\le\\dfrac{2\\rho^3}{\\rho^2}=2\\rho\\to0$.",
              why: "Triangle inequality on the numerator; the bound $2\\rho$ depends only on distance, so the Squeeze Theorem gives limit $0$.",
            },
            {
              do: "(b) Along the $x$-axis ($y=z=0$): value $0$. Along the line $x=y=z=t$: $\\dfrac{3t^2}{3t^2}=1$.",
              why: "Degrees of numerator and denominator match (both 2), suggesting direction-dependent values along lines.",
            },
            {
              do: "$0\\ne1$, so by the two-path test (valid in $\\mathbb{R}^3$ with the same proof) the limit in (b) does not exist.",
              why: "The proof of the two-path test used only distances and the triangle inequality.",
            },
          ],
          answer: "(a) $0$. (b) Does not exist.",
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "common-mistakes",
      title: "Common mistakes",
      blocks: [
        {
          kind: "warning",
          title: "Plugging in when the function is not continuous there",
          body: [
            {
              kind: "p",
              text: "Substitution is justified only by continuity. Getting $0/0$ means nothing yet; getting a number from a formula that is undefined at the point (e.g. after an illegal cancellation) also proves nothing unless you check the simplified expression agrees with $f$ on the domain near the point. Conversely, a function defined piecewise, such as $f=xy/(x^2+y^2)$ with $f(0,0)=0$, has a value at the origin but no limit there: having a value is not being continuous.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Trying only straight lines",
          body: [
            {
              kind: "p",
              text: "Lines can prove a limit does *not* exist, never that it does. Functions like $3x^2y/(x^4+2y^2)$ and $xy^2/(x^2+y^4)$ give $0$ along every line and still have no limit. If all lines agree, either prove existence with a squeeze or hunt for a curved path such as $y=x^2$ or $x=y^2$.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Polar arguments with a $\\theta$-dependent bound",
          body: [
            {
              kind: "p",
              text: "Writing $f=r\\,\\Phi(r,\\theta)$ and saying \"$r\\to0$ so $f\\to0$\" is valid only if $|\\Phi(r,\\theta)|\\le M$ for one constant $M$ and all $\\theta$ (for small $r$). If $\\Phi$ can blow up for some $\\theta$ near a bad direction, as in $\\dfrac{3r\\cos^2\\theta\\sin\\theta}{r^2\\cos^4\\theta+2\\sin^2\\theta}$, the argument has only checked rays.",
            },
          ],
        },
        {
          kind: "warning",
          title: "Iterated limits are not the limit",
          body: [
            {
              kind: "p",
              text: "Computing $\\lim_{x\\to0}\\big(\\lim_{y\\to0}f(x,y)\\big)$ approaches along the $x$-axis after first collapsing $y$: it is just one special route. For $xy/(x^2+y^2)$ both iterated limits are $0$, yet the limit does not exist.",
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: "connections",
      title: "Connections and where this is used",
      blocks: [
        {
          kind: "connection",
          title: "Back to single-variable calculus",
          body: [
            {
              kind: "p",
              text: "The left/right-limit test of one variable is the two-path test with only two possible paths. The $\\varepsilon$–$\\delta$ definition, limit laws, squeeze theorem and continuity of compositions have identical proofs once $|x-a|$ is replaced by a distance.",
            },
          ],
        },
        {
          kind: "connection",
          title: "Vector functions (Chapter 13)",
          body: [
            {
              kind: "p",
              text: "A path to $(a,b)$ can be described by a vector function $\\mathbf r(t)=\\langle x(t),y(t)\\rangle$ with $\\mathbf r(t)\\to\\langle a,b\\rangle$. If $f$ is continuous at $(a,b)$ then $f(\\mathbf r(t))\\to f(a,b)$ for every such curve: continuity is precisely what makes the composition $f\\circ\\mathbf r$ well behaved, which the chain rule (14.5) builds on.",
            },
          ],
        },
        {
          kind: "connection",
          title: "Looking ahead",
          body: [
            {
              kind: "p",
              text: "Partial derivatives (14.3) are limits along two particular lines, so they can exist even where $f$ is discontinuous (try $xy/(x^2+y^2)$ with $f(0,0)=0$). That is why differentiability (14.4) is defined with a genuine two-variable limit, and why the Extreme Value Theorem (14.7) requires continuity on a closed bounded set.",
            },
          ],
        },
      ],
    },
  ],
  // ====================================================================
  exercises: [
    {
      id: "14.2-E1",
      difficulty: "introductory",
      type: "computational",
      statement: "Evaluate $\\displaystyle\\lim_{(x,y)\\to(1,2)}\\frac{x^2y+3xy}{x+y}$ and justify your method.",
      hints: [
        "Is the function rational? Where is its denominator zero?",
        "If the function is continuous at the point, the limit equals the value.",
      ],
      solutionSteps: [
        { do: "The function is a quotient of polynomials, continuous wherever $x+y\\neq0$.", why: "Polynomials are continuous everywhere; the quotient law needs a nonzero denominator." },
        { do: "At $(1,2)$, $x+y=3\\neq0$, so substitution is valid.", why: "Continuity at $(1,2)$ means the limit equals $f(1,2)$." },
        { do: "$f(1,2)=\\dfrac{1\\cdot2+3\\cdot1\\cdot2}{3}=\\dfrac{8}{3}$.", why: "Direct arithmetic." },
      ],
      commonMistakes: [
        "Testing a few paths and declaring the limit: paths can suggest a value but do not prove one; continuity does.",
        "Substituting without checking the denominator is nonzero.",
      ],
      finalAnswer: "$\\dfrac{8}{3}$",
      check: { kind: "number", expected: 8 / 3, tolerance: 0.001 },
      references: ["14.2/continuity"],
    },
    {
      id: "14.2-E2",
      difficulty: "introductory",
      type: "conceptual",
      statement:
        "A function $f$ satisfies $f(x,mx)\\to 0$ as $x\\to0$ for every slope $m$, and $f(0,y)\\to0$ as $y\\to0$. What can you conclude about $\\lim_{(x,y)\\to(0,0)}f(x,y)$?",
      hints: [
        "Lines are only some of the ways to approach the origin.",
        "Recall the function $3x^2y/(x^4+2y^2)$.",
      ],
      solutionSteps: [
        { do: "The hypotheses describe the limit along every line through the origin.", why: "$y=mx$ covers all non-vertical lines; $x=0$ is the vertical one." },
        { do: "If the limit exists it must be $0$, since it must match every path.", why: "Restriction to a path preserves the limit (two-path test proof)." },
        { do: "But existence is not guaranteed: $3x^2y/(x^4+2y^2)$ satisfies all hypotheses yet tends to $1$ along $y=x^2$.", why: "A single counterexample shows the hypotheses do not force existence." },
      ],
      commonMistakes: ["Concluding the limit is $0$ because infinitely many paths agree."],
      finalAnswer: "Only that the limit, if it exists, equals $0$; it may fail to exist.",
      check: {
        kind: "choice",
        options: [
          "The limit exists and equals $0$.",
          "The limit does not exist.",
          "If the limit exists it equals $0$, but it may not exist.",
          "Nothing at all, not even the possible value.",
        ],
        correctIndex: 2,
      },
      references: ["14.2/nonexistence", "14.2/common-mistakes"],
    },
    {
      id: "14.2-E3",
      difficulty: "introductory",
      type: "computational",
      statement: "Show that $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^2-4y^2}{x^2+2y^2}$ does not exist.",
      hints: ["Try the two coordinate axes."],
      solutionSteps: [
        { do: "Along the $x$-axis ($y=0$, $x\\ne0$): $f=x^2/x^2=1$.", why: "Restriction to a path through the domain." },
        { do: "Along the $y$-axis ($x=0$, $y\\ne0$): $f=-4y^2/(2y^2)=-2$.", why: "Same reasoning." },
        { do: "$1\\neq-2$, so the limit does not exist.", why: "Two-path test." },
      ],
      commonMistakes: ["Plugging in $(0,0)$ and reporting $0/0$ as \"undefined, so no limit\": $0/0$ alone proves nothing (compare $2xy^2/(x^2+y^2)\\to0$)."],
      finalAnswer: "Does not exist (values $1$ and $-2$ along the axes).",
      check: { kind: "self" },
      references: ["14.2/nonexistence"],
    },
    {
      id: "14.2-E4",
      difficulty: "intermediate",
      type: "computational",
      statement: "Find $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^2y^2}{x^2+y^2}$ and prove your answer.",
      hints: [
        "Compare the total degrees of numerator and denominator.",
        "Show $\\dfrac{x^2}{x^2+y^2}\\le1$.",
      ],
      solutionSteps: [
        { do: "Write $\\left|\\dfrac{x^2y^2}{x^2+y^2}\\right| = y^2\\cdot\\dfrac{x^2}{x^2+y^2}\\le y^2$.", why: "$0\\le x^2\\le x^2+y^2$ makes the fraction at most $1$." },
        { do: "$y^2\\to0$ as $(x,y)\\to(0,0)$.", why: "$y^2$ is a continuous polynomial with value $0$ at the origin." },
        { do: "By the Squeeze Theorem, the limit is $0$.", why: "Bound by a function tending to $0$ on the whole punctured disk." },
      ],
      commonMistakes: ["Checking only lines and stating $0$ without a squeeze argument."],
      finalAnswer: "$0$",
      check: { kind: "number", expected: 0, tolerance: 0.0001 },
      references: ["14.2/existence"],
    },
    {
      id: "14.2-E5",
      difficulty: "intermediate",
      type: "computational",
      statement:
        "Evaluate $\\displaystyle\\lim_{(x,y)\\to(2,1)}\\frac{x^2-4y^2}{x-2y}$. (Note that $(2,1)$ lies on the line $x=2y$ where the formula is undefined.)",
      hints: ["Factor the numerator as a difference of squares."],
      solutionSteps: [
        { do: "$x^2-4y^2=(x-2y)(x+2y)$, so for $x\\neq2y$ the function equals $x+2y$.", why: "Cancellation is legal at points where $x-2y\\neq0$, which are exactly the domain points." },
        { do: "The limit uses only domain points near $(2,1)$, where $f=x+2y$; hence the limit equals $\\lim(x+2y)=2+2=4$.", why: "$x+2y$ is a continuous polynomial, so its limit is its value." },
      ],
      commonMistakes: [
        "Declaring the limit nonexistent because the point is not in the domain.",
        "Cancelling without noting it is valid only off the line $x=2y$.",
      ],
      finalAnswer: "$4$",
      check: { kind: "number", expected: 4, tolerance: 0.0001 },
      references: ["14.2/continuity"],
    },
    {
      id: "14.2-E6",
      difficulty: "intermediate",
      type: "computational",
      statement: "Determine whether $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{xy^3}{x^2+y^6}$ exists.",
      hints: [
        "First check lines $y=mx$.",
        "Which power of $y$ balances $x^2$ against $y^6$?",
      ],
      solutionSteps: [
        { do: "Along $y=mx$: $f=\\dfrac{m^3x^4}{x^2+m^6x^6}=\\dfrac{m^3x^2}{1+m^6x^4}\\to0$; along $x=0$: $f=0$.", why: "After cancelling $x^2$, the expression is continuous at $x=0$." },
        { do: "Balance $x^2$ and $y^6$ with $x=y^3$: $f=\\dfrac{y^6}{y^6+y^6}=\\tfrac12$.", why: "On this curve numerator and denominator are of the same order, so the quotient cannot vanish." },
        { do: "Limits $0$ (lines) and $\\tfrac12$ (along $x=y^3$) differ, so the limit does not exist.", why: "Two-path test; $x=y^3$ lies in the domain for $y\\neq0$ and reaches the origin." },
      ],
      commonMistakes: [
        "Stopping after lines and concluding $0$.",
        "Using $y=x^3$ instead of $x=y^3$ (that path also gives $0$).",
      ],
      finalAnswer: "Does not exist ($0$ along lines, $\\tfrac12$ along $x=y^3$).",
      check: { kind: "self" },
      references: ["14.2/nonexistence"],
    },
    {
      id: "14.2-E7",
      difficulty: "intermediate",
      type: "geometric",
      statement:
        "Describe and sketch the largest set on which $f(x,y)=\\dfrac{\\ln(9-x^2-y^2)}{x-y}$ is continuous.",
      hints: [
        "$\\ln$ is continuous on $(0,\\infty)$; use the composition theorem.",
        "Remove the points where the denominator vanishes.",
      ],
      solutionSteps: [
        { do: "$\\ln(9-x^2-y^2)$ is continuous where $9-x^2-y^2>0$, i.e. inside the open disk $x^2+y^2<9$.", why: "Composition of the polynomial $9-x^2-y^2$ with $\\ln$, which is continuous on its domain $(0,\\infty)$." },
        { do: "The denominator $x-y$ is a continuous polynomial, nonzero off the line $y=x$.", why: "Quotient law requires a nonzero denominator." },
        { do: "So $f$ is continuous on $\\{(x,y): x^2+y^2<9,\\ y\\neq x\\}$: the open disk of radius $3$ with the diagonal segment from $(-\\tfrac{3}{\\sqrt2},-\\tfrac{3}{\\sqrt2})$ to $(\\tfrac{3}{\\sqrt2},\\tfrac{3}{\\sqrt2})$ removed.", why: "Intersection of the two sets from Steps 1 and 2; $f$ is undefined everywhere else." },
      ],
      commonMistakes: [
        "Including the boundary circle $x^2+y^2=9$ (where $\\ln 0$ is undefined).",
        "Forgetting to remove the line $y=x$.",
      ],
      finalAnswer: "$\\{(x,y): x^2+y^2<9,\\ y\\neq x\\}$, an open disk cut along the line $y=x$.",
      check: { kind: "self" },
      references: ["14.2/continuity"],
    },
    {
      id: "14.2-E8",
      difficulty: "intermediate",
      type: "computational",
      statement: "Evaluate $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{\\sin(x^2+y^2)}{x^2+y^2}$.",
      hints: ["Substitute $t=x^2+y^2$ and recall a famous one-variable limit."],
      solutionSteps: [
        { do: "Let $t=x^2+y^2$. As $(x,y)\\to(0,0)$, $t\\to0^+$ with $t\\neq0$.", why: "$t$ is a continuous polynomial with value $0$ at the origin and positive elsewhere." },
        { do: "Let $g(t)=\\sin t/t$ for $t\\neq0$ and $g(0)=1$; $g$ is continuous at $0$ since $\\lim_{t\\to0}\\sin t/t=1$.", why: "Standard one-variable limit." },
        { do: "The function equals $g(x^2+y^2)$ off the origin, so the limit is $g(0)=1$.", why: "Composition theorem: inner function continuous, outer function continuous at the inner value $0$." },
      ],
      commonMistakes: ["Trying l'Hospital's Rule directly in two variables, which has no such rule."],
      finalAnswer: "$1$",
      check: { kind: "number", expected: 1, tolerance: 0.0001 },
      references: ["14.2/continuity", "14.2/existence"],
    },
    {
      id: "14.2-E9",
      difficulty: "intermediate",
      type: "application",
      statement:
        "A robot homes in on a beacon at the origin. Its sensor reports $R(x,y)=\\dfrac{2xy}{x^2+y^2}$, which is undefined at the beacon itself. (a) If the robot approaches along the ray $y=\\sqrt3\\,x$, $x>0$, what value does the reading approach? (b) Can the sensor be assigned a single value at the beacon making $R$ continuous?",
      hints: ["Use polar coordinates: $R=\\sin2\\theta$.", "The ray $y=\\sqrt3x$, $x>0$ has angle $\\theta=\\pi/3$."],
      solutionSteps: [
        { do: "In polar form $R=\\dfrac{2r^2\\cos\\theta\\sin\\theta}{r^2}=\\sin2\\theta$.", why: "$x=r\\cos\\theta$, $y=r\\sin\\theta$ and $2\\sin\\theta\\cos\\theta=\\sin2\\theta$." },
        { do: "Along the ray $\\theta=\\pi/3$: $R=\\sin(2\\pi/3)=\\tfrac{\\sqrt3}{2}\\approx0.866$ at every point.", why: "The reading is constant along each ray." },
        { do: "Along $\\theta=0$ the reading is $0$, so the limit at the origin does not exist and no value makes $R$ continuous.", why: "Two-path test; continuity requires the limit to exist." },
      ],
      commonMistakes: ["Assuming the sensor reading near the beacon is independent of heading."],
      finalAnswer: "(a) $\\tfrac{\\sqrt3}{2}\\approx0.866$. (b) No; the reading depends on the approach direction.",
      check: { kind: "number", expected: Math.sqrt(3) / 2, tolerance: 0.001 },
      references: ["14.2/why-harder", "14.2/existence"],
    },
    {
      id: "14.2-E10",
      difficulty: "advanced",
      type: "proof",
      statement:
        "Using the $\\varepsilon$–$\\delta$ definition, prove that $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^3+y^3}{x^2+y^2}=0$. Give an explicit $\\delta$ in terms of $\\varepsilon$.",
      hints: ["Let $d=\\sqrt{x^2+y^2}$. Show $|x^3|\\le d\\cdot x^2$.", "Bound the numerator by $d(x^2+y^2)$."],
      solutionSteps: [
        { do: "Let $d=\\sqrt{x^2+y^2}$. Then $|x^3|=|x|x^2\\le d\\,x^2$ and $|y^3|\\le d\\,y^2$.", why: "$|x|\\le d$ and $|y|\\le d$." },
        { do: "$|x^3+y^3|\\le d(x^2+y^2)=d^3$, so $\\left|\\dfrac{x^3+y^3}{x^2+y^2}\\right|\\le d$.", why: "Triangle inequality, then divide by $x^2+y^2=d^2>0$." },
        { do: "Given $\\varepsilon>0$ take $\\delta=\\varepsilon$: if $0<d<\\delta$ the quantity is $\\le d<\\varepsilon$.", why: "Matches the definition exactly." },
      ],
      commonMistakes: [
        "Using the cruder bound $|x^3|+|y^3|\\le 2d^3$ is fine (giving $\\delta=\\varepsilon/2$); the mistake is choosing $\\delta$ that depends on $x$ or $y$.",
        "Proving the bound only along lines.",
      ],
      finalAnswer: "$\\left|\\frac{x^3+y^3}{x^2+y^2}\\right|\\le\\sqrt{x^2+y^2}$, so $\\delta=\\varepsilon$ works; the limit is $0$.",
      check: { kind: "self" },
      references: ["14.2/definition", "14.2/existence"],
    },
    {
      id: "14.2-E11",
      difficulty: "advanced",
      type: "computational",
      statement:
        "Let $f(x,y)=\\dfrac{x^3y}{x^6+y^2}$. (a) Show that in polar coordinates, $f\\to0$ as $r\\to0$ for each fixed $\\theta$. (b) Compute the limit of $f$ along the curve $y=x^3$. (c) What does this say about $\\lim_{(x,y)\\to(0,0)}f$? Enter your answer to (b).",
      hints: [
        "In polar form, divide numerator and denominator by $r^2$.",
        "For (b), substitute $y=x^3$ directly.",
      ],
      solutionSteps: [
        { do: "$f=\\dfrac{r^4\\cos^3\\theta\\sin\\theta}{r^6\\cos^6\\theta+r^2\\sin^2\\theta}=\\dfrac{r^2\\cos^3\\theta\\sin\\theta}{r^4\\cos^6\\theta+\\sin^2\\theta}$.", why: "Cancel $r^2>0$." },
        { do: "If $\\sin\\theta\\ne0$, the denominator tends to $\\sin^2\\theta>0$ and the numerator to $0$, so $f\\to0$. If $\\sin\\theta=0$, $f=0$.", why: "Quotient of one-variable limits in $r$ with nonzero denominator limit." },
        { do: "Along $y=x^3$: $f=\\dfrac{x^6}{x^6+x^6}=\\tfrac12$.", why: "Direct substitution for $x\\neq0$." },
        { do: "Since rays give $0$ and $y=x^3$ gives $\\tfrac12$, the limit does not exist.", why: "Two-path test. The polar bound in (a) is not uniform: as $\\theta\\to0$ the denominator $\\sin^2\\theta$ can be as small as $r^4$." },
      ],
      commonMistakes: ["Concluding from (a) that the limit is $0$: fixed $\\theta$ means approaching along a straight ray only."],
      finalAnswer: "(b) $\\tfrac12$; (c) the limit does not exist.",
      check: { kind: "number", expected: 0.5, tolerance: 0.0001 },
      references: ["14.2/existence", "14.2/common-mistakes"],
    },
    {
      id: "14.2-E12",
      difficulty: "advanced",
      type: "computational",
      statement: "Find $\\displaystyle\\lim_{(x,y,z)\\to(0,0,0)}\\frac{xyz}{x^2+y^2+z^2}$ and justify.",
      hints: ["Let $\\rho=\\sqrt{x^2+y^2+z^2}$ and bound each coordinate by $\\rho$."],
      solutionSteps: [
        { do: "$|xyz|\\le\\rho^3$ since each of $|x|,|y|,|z|\\le\\rho$.", why: "Each coordinate squared is at most the sum of the three squares." },
        { do: "So $\\left|\\dfrac{xyz}{\\rho^2}\\right|\\le\\rho\\to0$.", why: "The bound depends only on the distance $\\rho$." },
        { do: "Squeeze Theorem in three variables gives limit $0$.", why: "Same statement and proof as in two variables." },
      ],
      commonMistakes: ["Assuming that, as in $xy/(x^2+y^2)$, the limit fails: here the numerator has degree $3$, one more than the denominator."],
      finalAnswer: "$0$",
      check: { kind: "number", expected: 0, tolerance: 0.0001 },
      references: ["14.2/three-variables"],
    },
    {
      id: "14.2-E13",
      difficulty: "advanced",
      type: "multi-concept",
      statement:
        "Find the value $c$ that makes $f(x,y)=\\dfrac{1-\\cos(x^2+y^2)}{(x^2+y^2)^2}$ for $(x,y)\\ne(0,0)$, $f(0,0)=c$, continuous at the origin.",
      hints: ["Reduce to a one-variable limit with $t=x^2+y^2$.", "Use $1-\\cos t\\approx t^2/2$ or l'Hospital's Rule twice."],
      solutionSteps: [
        { do: "With $t=x^2+y^2$, $f=\\dfrac{1-\\cos t}{t^2}$ for $t>0$.", why: "$f$ depends only on $x^2+y^2$." },
        { do: "$\\lim_{t\\to0}\\dfrac{1-\\cos t}{t^2}=\\lim\\dfrac{\\sin t}{2t}=\\tfrac12$.", why: "l'Hospital's Rule (type $0/0$), then $\\sin t/t\\to1$." },
        { do: "By the composition theorem (with the outer function extended continuously by $\\tfrac12$ at $0$), $\\lim_{(x,y)\\to(0,0)}f=\\tfrac12$; continuity requires $c=\\tfrac12$.", why: "Continuity means the value equals the limit." },
      ],
      commonMistakes: ["Answering $0$ or $1$ by confusing this with $\\sin t/t$ or $(1-\\cos t)/t$."],
      finalAnswer: "$c=\\tfrac12$",
      check: { kind: "number", expected: 0.5, tolerance: 0.0001 },
      references: ["14.2/continuity"],
    },
    {
      id: "14.2-E14",
      difficulty: "challenging",
      type: "multi-concept",
      statement:
        "For a constant $p>0$, let $f_p(x,y)=\\dfrac{|xy|^p}{x^2+y^2}$. The limit $\\lim_{(x,y)\\to(0,0)}f_p(x,y)$ exists exactly when $p>p_0$. Find $p_0$, proving both directions.",
      hints: [
        "In polar coordinates $|xy|^p=r^{2p}|\\cos\\theta\\sin\\theta|^p$.",
        "For the failing cases, try the line $y=x$ and compare with the $x$-axis.",
      ],
      solutionSteps: [
        { do: "Polar form: $f_p=r^{2p-2}|\\cos\\theta\\sin\\theta|^p\\le r^{2p-2}$.", why: "$|\\cos\\theta\\sin\\theta|\\le\\tfrac12\\le1$, a bound uniform in $\\theta$." },
        { do: "If $p>1$, then $2p-2>0$ and $r^{2p-2}\\to0$, so $f_p\\to0$ by the Squeeze Theorem.", why: "The uniform polar bound tends to $0$." },
        { do: "If $p=1$: along the $x$-axis $f_1=0$; along $y=x$, $f_1=\\dfrac{x^2}{2x^2}=\\tfrac12$. No limit.", why: "Two-path test." },
        { do: "If $0<p<1$: along $y=x$, $f_p=\\dfrac{|x|^{2p}}{2x^2}=\\tfrac12|x|^{2p-2}\\to\\infty$. No limit.", why: "A path with no finite limit already rules out existence." },
      ],
      commonMistakes: [
        "Treating $p=1$ as the good case because $r^0=1$ is bounded: bounded is not tending to $0$.",
        "Forgetting the absolute values, which keep $|xy|^p$ defined for non-integer $p$.",
      ],
      finalAnswer: "$p_0=1$: the limit exists (and equals $0$) iff $p>1$.",
      check: { kind: "number", expected: 1, tolerance: 0.0001 },
      references: ["14.2/existence", "14.2/nonexistence"],
    },
    {
      id: "14.2-E15",
      difficulty: "challenging",
      type: "proof",
      statement:
        "Let $f(x,y)=\\dfrac{\\sin(xy^2)}{x^2+y^4}$ for $(x,y)\\neq(0,0)$ and $f(0,0)=0$. Prove: (a) for every line $\\ell$ through the origin, the restriction of $f$ to $\\ell$ is continuous at the origin; (b) $f$ is not continuous at the origin. Explain why (a) and (b) do not contradict each other.",
      hints: [
        "For (a), parametrize $\\ell$ as $(t\\cos\\alpha, t\\sin\\alpha)$ and treat the vertical line separately if you prefer slopes.",
        "For (b), use $x=y^2$ and the one-variable limit $\\frac{\\sin u}{u}\\to1$.",
      ],
      solutionSteps: [
        { do: "Line $y=mx$ with $m\\neq0$: $|f(x,mx)|=\\dfrac{|\\sin(m^2x^3)|}{x^2+m^4x^4}\\le\\dfrac{m^2|x|^3}{x^2}=m^2|x|\\to0=f(0,0)$. The line $y=0$ and the vertical line $x=0$: $f=0$ identically.", why: "We used $|\\sin u|\\le|u|$ and dropped the positive term $m^4x^4$ from the denominator, which can only make the fraction larger; the Squeeze Theorem then gives the one-variable limit $0$. On the axes the numerator is $\\sin0=0$." },
        { do: "Along $x=y^2$, $y\\neq0$: $f=\\dfrac{\\sin(y^4)}{2y^4}\\to\\tfrac12\\neq0=f(0,0)$.", why: "If $f$ were continuous at the origin, its limit along every path would be $f(0,0)=0$." },
        { do: "So $f$ is not continuous at $(0,0)$.", why: "Two-path test: lines give $0$, the parabola gives $\\tfrac12$, so the limit does not even exist." },
        { do: "No contradiction: continuity in two variables requires control on whole disks, which contain the parabola; continuity along lines only controls one-dimensional slices.", why: "This is precisely the difference between the disk-based definition and checking finitely or infinitely many lines." },
      ],
      commonMistakes: ["Believing continuity along all lines through a point implies continuity at the point."],
      finalAnswer: "(a) Each line gives limit $0=f(0,0)$; (b) along $x=y^2$ the values tend to $\\tfrac12$, so $f$ is discontinuous. Lines do not exhaust disks.",
      check: { kind: "self" },
      references: ["14.2/nonexistence", "14.2/continuity"],
    },
    {
      id: "14.2-E16",
      difficulty: "challenging",
      type: "conceptual",
      statement:
        "Suppose $g$ is continuous on $\\mathbb{R}^2$ and $g(x,y)>0$ at the point $(a,b)$. Which statement is necessarily true?",
      hints: ["Use the $\\varepsilon$–$\\delta$ definition with $\\varepsilon=g(a,b)/2$."],
      solutionSteps: [
        { do: "Let $\\varepsilon=g(a,b)/2>0$. Continuity gives $\\delta>0$ with $|g(x,y)-g(a,b)|<\\varepsilon$ whenever $d<\\delta$.", why: "Definition of continuity, with a legitimate positive tolerance." },
        { do: "Then $g(x,y)>g(a,b)-\\varepsilon=g(a,b)/2>0$ on the whole disk of radius $\\delta$.", why: "Unpack the absolute value inequality." },
        { do: "So $g$ is positive on an entire disk around $(a,b)$; it need not be positive everywhere or along every line through the point far away.", why: "Continuity is a local statement." },
      ],
      commonMistakes: [
        "Thinking positivity is only guaranteed along lines through $(a,b)$: continuity controls the full disk.",
        "Thinking continuity forces positivity everywhere.",
      ],
      finalAnswer: "There is a disk around $(a,b)$ on which $g>0$.",
      check: {
        kind: "choice",
        options: [
          "$g>0$ on all of $\\mathbb{R}^2$.",
          "$g>0$ on some disk centred at $(a,b)$.",
          "$g>0$ only along lines through $(a,b)$, near $(a,b)$.",
          "Nothing can be said about nearby points.",
        ],
        correctIndex: 1,
      },
      references: ["14.2/continuity", "14.2/definition"],
    },
  ],
};
