import type { Section } from '../../../types/content';

/**
 * 14.3 Partial Derivatives — flagship section.
 * All computations verified with sympy (scratch script, not part of the app).
 */
export const section: Section = {
  id: '14.3',
  title: 'Partial Derivatives',
  summary: `A function of several variables can change in infinitely many directions at once. Partial derivatives isolate the simplest ones: freeze every variable but one, and the function collapses into an ordinary one-variable function whose derivative we already know how to take. This section builds that idea from the ground up — definition, geometry, computation, interpretation as rates, higher derivatives and Clairaut's Theorem (with full proof), partial differential equations, and the Cobb–Douglas production model.`,
  prerequisites: [
    `The derivative of a function of one variable as a limit of difference quotients, $f'(a)=\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$, and the differentiation rules.`,
    `The Mean Value Theorem: if $g$ is continuous on $[p,q]$ and differentiable on $(p,q)$, then $g(q)-g(p)=g'(c)(q-p)$ for some $c$ strictly between $p$ and $q$.`,
    `Functions of two variables, graphs, traces and level curves (14.1).`,
    `Limits and continuity in two variables, including path tests for nonexistence of limits (14.2).`,
  ],
  objectives: [
    `Explain why holding all but one variable constant turns a multivariable rate-of-change problem into a single-variable one.`,
    `State the limit definition of $f_x(a,b)$ and $f_y(a,b)$ and compute partial derivatives with the ordinary rules.`,
    `Interpret $f_x(a,b)$ as the slope of a trace curve and as a rate of change with units.`,
    `Estimate partial derivatives from tables and contour maps.`,
    `Differentiate implicitly to find $\\partial z/\\partial x$ and $\\partial z/\\partial y$.`,
    `Compute higher-order partial derivatives, use the subscript-order convention correctly, and prove Clairaut's Theorem.`,
    `Recognize what partial derivatives do not tell you: existence of $f_x,f_y$ does not imply continuity, and mixed partials can differ when hypotheses fail.`,
    `Verify solutions of Laplace's, the wave and the heat equations, and derive the Cobb–Douglas production function from its defining assumptions.`,
  ],
  parts: [
    // ------------------------------------------------------------------ 1
    {
      id: 'motivation',
      title: 'Why we need rates of change for functions of several variables',
      blocks: [
        {
          kind: 'p',
          text: `Most quantities worth studying depend on more than one input. The temperature on a metal plate depends on both coordinates $x$ and $y$; the pressure of a gas depends on temperature and volume; a factory's output depends on labor and capital. In single-variable calculus, the derivative answered the question *"if I nudge the input, how fast does the output respond?"* We want the same question answered here — but now there is more than one input to nudge.`,
        },
        {
          kind: 'p',
          text: `Suppose $z=f(x,y)$ and we move from $(a,b)$ to $(a+\\Delta x,\\,b+\\Delta y)$ with both changes nonzero. The total change in $z$ is a blend of two effects: the effect of changing $x$ and the effect of changing $y$. From the single number $\\Delta z$ alone we cannot tell how much of it came from each input. For example, with $f(x,y)=x^2+3y$, moving from $(1,1)$ to $(1.1,\\,1.1)$ gives $\\Delta z = 0.21+0.3=0.51$; the $x$-part ($0.21$) and the $y$-part ($0.3$) are already mixed together in the answer.`,
        },
        {
          kind: 'why',
          title: 'Why not just divide by "the" change in input?',
          body: [
            {
              kind: 'p',
              text: `In one variable there is only one way to approach $a$ (from the left or right along a line), so $\\Delta f/\\Delta x$ has a single meaning. In the plane we can approach $(a,b)$ from infinitely many directions, and the rate of change genuinely depends on the direction. There is no single number "the derivative" that captures all of them at once. The cleanest way to start is to pick the two simplest directions — parallel to the $x$-axis and parallel to the $y$-axis — and measure the rate in each. These two rates are the **partial derivatives**. (In 14.6 we will see that, for well-behaved functions, these two numbers in fact determine the rate in *every* direction.)`,
            },
          ],
        },
        {
          kind: 'p',
          text: `The strategy, then, is to *un-mix* the contributions: change one input at a time while the others stay fixed. That is exactly what a careful experimenter does — vary one factor, control the rest.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'definition',
      title: 'Holding the other variables constant: the definition',
      blocks: [
        {
          kind: 'p',
          text: `Fix a point $(a,b)$ in the domain of $f$. If we hold $y$ at the value $b$ and let only $x$ vary, the expression $f(x,b)$ depends on the single variable $x$. Give it a name:`,
        },
        { kind: 'math', tex: 'g(x) = f(x,b).' },
        {
          kind: 'why',
          title: 'Why freezing $y$ produces a genuine one-variable function',
          body: [
            {
              kind: 'p',
              text: `Once $y=b$ is fixed, every input of $g$ is a single real number $x$ and every output is the single number $f(x,b)$. That is the definition of a function of one variable. So the entire toolbox of Chapter 2–3 calculus — difference quotients, limits, the power, product, quotient and chain rules — applies to $g$ without modification. Nothing new has to be invented; we have reduced the new problem to an old one.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `If $g$ has a derivative at $a$, we call it the partial derivative of $f$ with respect to $x$ at $(a,b)$: $f_x(a,b)=g'(a)$. Writing out $g'(a)$ as a limit gives the formal definition.`,
        },
        {
          kind: 'definition',
          title: 'Partial derivatives of a function of two variables',
          id: 'def-partial',
          body: [
            {
              kind: 'math',
              tex: 'f_x(a,b) = \\lim_{h\\to 0} \\frac{f(a+h,\\,b) - f(a,b)}{h}, \\qquad f_y(a,b) = \\lim_{h\\to 0} \\frac{f(a,\\,b+h) - f(a,b)}{h},',
            },
            {
              kind: 'p',
              text: `provided the limits exist. Letting $(a,b)$ vary gives the partial derivative *functions* $f_x(x,y)$ and $f_y(x,y)$.`,
            },
          ],
        },
        {
          kind: 'why',
          title: 'Why the definition is built this way',
          body: [
            {
              kind: 'list',
              items: [
                `Only the first slot moves ($a\\to a+h$) in the formula for $f_x$; the second slot stays $b$. This is "hold $y$ constant" written in symbols.`,
                `The denominator is $h$, the change in $x$ alone — so the quotient is (change in output)/(change in the one input we varied), a genuine rate.`,
                `The limit $h\\to 0$ is one-dimensional: $h$ approaches $0$ along the real line, so none of the path-dependence headaches of 14.2 arise in the definition itself.`,
              ],
            },
          ],
        },
        { kind: 'heading', text: 'Notation' },
        {
          kind: 'p',
          text: `If $z=f(x,y)$, all of the following denote the same partial derivative with respect to $x$:`,
        },
        {
          kind: 'math',
          tex: 'f_x(x,y) = f_x = \\frac{\\partial f}{\\partial x} = \\frac{\\partial}{\\partial x} f(x,y) = \\frac{\\partial z}{\\partial x} = f_1 = D_1 f = D_x f.',
        },
        {
          kind: 'p',
          text: `The curly $\\partial$ ("partial") signals that other variables are present and are being held fixed. The subscripts $1$ and $2$ refer to the *slot* being differentiated, which is useful when the variables are not called $x$ and $y$.`,
        },
        {
          kind: 'note',
          title: 'Rule for computing partial derivatives',
          body: [
            {
              kind: 'list',
              ordered: true,
              items: [
                `To find $f_x$, treat $y$ as a constant and differentiate $f(x,y)$ with respect to $x$ using the one-variable rules.`,
                `To find $f_y$, treat $x$ as a constant and differentiate with respect to $y$.`,
              ],
            },
            {
              kind: 'p',
              text: `This rule is not a new theorem: it is the statement $f_x(a,b)=g'(a)$ with $g(x)=f(x,b)$, read for every $b$ at once.`,
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'geometry',
      title: 'Geometric meaning: slopes of trace curves',
      blocks: [
        {
          kind: 'p',
          text: `The graph of $f$ is the surface $S:\\ z=f(x,y)$. The vertical plane $y=b$ slices $S$ in a curve $C_1$: the points $(x,\\,b,\\,f(x,b))$. Inside that plane, $C_1$ is the graph of $g(x)=f(x,b)$. So $f_x(a,b)=g'(a)$ is the **slope of the tangent line $T_1$ to $C_1$** at $P=(a,b,f(a,b))$, measured in the plane $y=b$ (rise in $z$ per unit run in $x$).`,
        },
        {
          kind: 'p',
          text: `Likewise the plane $x=a$ cuts $S$ in a curve $C_2$, the graph of $G(y)=f(a,y)$, and $f_y(a,b)$ is the slope of its tangent line $T_2$ at $P$. A vector form of $T_1$ (Chapter 12 lines) is $\\langle a,b,f(a,b)\\rangle + t\\langle 1,\\,0,\\,f_x(a,b)\\rangle$: one unit forward in $x$, no motion in $y$, and $f_x(a,b)$ units up.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'partial-explorer',
            caption: `The paraboloid $z=4-x^2-2y^2$ cut by the plane $y=b$. Drag $a$ and watch the slope readout: it equals $f_x(a,b)=-2a$ and does not depend on $b$. Then switch the slicing plane to $x=a$ and check that the slope becomes $f_y(a,b)=-4b$. Notice that the $y$-slices are steeper — the factor $2$ on $y^2$ doubles the rate.`,
            config: { f: '4 - x^2 - 2y^2', a: 0.5, b: 1, range: 2, presets: ['4 - x^2 - 2y^2', 'x^2 - y^2', 'sin(x)cos(y)'] },
          },
        },
        {
          kind: 'example',
          title: 'Example 2 — Slopes of the two traces of a paraboloid',
          problem: [
            {
              kind: 'p',
              text: `For $f(x,y)=4-x^2-2y^2$, find $f_x(0.5,1)$ and $f_y(0.5,1)$, describe the traces through $(0.5,1,1.75)$, and give the tangent line to the $x$-trace.`,
            },
          ],
          steps: [
            { do: `$f_x=-2x$, so $f_x(0.5,1)=-1$.`, why: `Treat $y$ as a constant: $-2y^2$ is then a constant with derivative $0$, and $\\frac{d}{dx}(4-x^2)=-2x$.` },
            { do: `$f_y=-4y$, so $f_y(0.5,1)=-4$.`, why: `Now $x$ is constant, $4-x^2$ differentiates to $0$, and $\\frac{d}{dy}(-2y^2)=-4y$.` },
            { do: `The plane $y=1$ cuts the surface in the parabola $z=2-x^2$; at $x=0.5$ its slope is $-2(0.5)=-1$, matching $f_x(0.5,1)$.`, why: `Substituting $y=1$ is exactly forming $g(x)=f(x,1)$; its ordinary derivative $g'(0.5)=-1$ is by definition $f_x(0.5,1)$.` },
            { do: `The plane $x=0.5$ gives $z=3.75-2y^2$, whose slope at $y=1$ is $-4$.`, why: `Same reasoning with $G(y)=f(0.5,y)$.` },
            { do: `Tangent line to the $x$-trace: $\\mathbf r(t)=\\langle 0.5,1,1.75\\rangle+t\\langle 1,0,-1\\rangle$.`, why: `A direction with run $1$ in $x$, no change in $y$ (we stay in the plane $y=1$), and rise equal to the slope $-1$.` },
          ],
          answer: `$f_x(0.5,1)=-1$, $f_y(0.5,1)=-4$; the surface descends from $(0.5,1,1.75)$ in both positive axis directions, four times as steeply in the $y$-direction.`,
          takeaway: `A partial derivative is the slope of a one-variable curve you can actually draw: the cut of the surface by a vertical plane parallel to a coordinate axis.`,
        },
        {
          kind: 'why',
          title: 'Why the answer depends on the point',
          body: [
            {
              kind: 'p',
              text: `A curved surface tilts differently at different places, just as $y=x^2$ has slope $2a$ that changes with $a$. Here $f_x=-2x$ is negative on the side $x>0$ (going downhill as $x$ grows) and positive for $x<0$ (still climbing toward the peak). At $x=0$ the $x$-trace has a horizontal tangent. That is why $f_x$ is naturally a *function* of $(x,y)$, not a single number.`,
            },
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'partial-explorer',
            caption: `Now $z=\\sin x\\cos y$. Hold $a$ fixed and slide $b$: the slope $f_x(a,b)=\\cos a\\cos b$ changes with $b$ even though you are not moving in the $x$-direction. Try $b=\\pi/2\\approx1.57$: the whole $x$-trace is flat ($z\\equiv 0$), so $f_x=0$ for every $a$.`,
            config: { f: 'sin(x)cos(y)', a: 0.5, b: 0.5, range: 3.2 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'computing',
      title: 'Computing partial derivatives',
      blocks: [
        {
          kind: 'p',
          text: `Because $f_x$ is an ordinary derivative of $g(x)=f(x,b)$, the sum, constant-multiple, product, quotient and chain rules all hold for partial derivatives, with one adjustment of mindset: any expression built only from the frozen variables is a constant. In particular $\\frac{\\partial}{\\partial x}\\big(c(y)\\,u(x)\\big)=c(y)\\,u'(x)$ and $\\frac{\\partial}{\\partial x}c(y)=0$.`,
        },
        {
          kind: 'example',
          title: 'Example 1 — A polynomial, and evaluating at a point',
          problem: [{ kind: 'p', text: `Let $f(x,y)=x^3y^2-4xy+y^3$. Find $f_x(1,2)$ and $f_y(1,2)$.` }],
          steps: [
            { do: `$f_x(x,y)=3x^2y^2-4y$.`, why: `With $y$ frozen, $x^3y^2$ is the constant $y^2$ times $x^3$ (derivative $3x^2y^2$); $-4xy$ is the constant $-4y$ times $x$; $y^3$ is a constant, derivative $0$.` },
            { do: `$f_x(1,2)=3(1)(4)-4(2)=4$.`, why: `Differentiate first, then substitute. Substituting first would also work for $f_x$ only if we substituted $y=2$ (the frozen variable), never $x=1$.` },
            { do: `$f_y(x,y)=2x^3y-4x+3y^2$.`, why: `With $x$ frozen: $x^3$ is a constant coefficient of $y^2$, $-4x$ is the constant coefficient of $y$, and $\\frac{d}{dy}y^3=3y^2$.` },
            { do: `$f_y(1,2)=2(1)(2)-4+3(4)=12$.`, why: `Direct substitution into the formula just found.` },
          ],
          answer: `$f_x(1,2)=4$, $f_y(1,2)=12$.`,
          takeaway: `Near $(1,2)$, $f$ is three times as sensitive to changes in $y$ as to changes in $x$.`,
        },
        {
          kind: 'example',
          title: 'Example 1b — Chain rule inside a partial derivative',
          problem: [{ kind: 'p', text: `Find $\\dfrac{\\partial f}{\\partial x}$ and $\\dfrac{\\partial f}{\\partial y}$ for $f(x,y)=\\cos\\!\\left(\\dfrac{x}{1+y^2}\\right)$.` }],
          steps: [
            { do: `$\\dfrac{\\partial f}{\\partial x}=-\\sin\\!\\left(\\dfrac{x}{1+y^2}\\right)\\cdot\\dfrac{1}{1+y^2}$.`, why: `One-variable chain rule: outer function $\\cos u$, inner $u=x/(1+y^2)$, whose $x$-derivative is the constant $1/(1+y^2)$.` },
            { do: `$\\dfrac{\\partial f}{\\partial y}=-\\sin\\!\\left(\\dfrac{x}{1+y^2}\\right)\\cdot\\dfrac{-2xy}{(1+y^2)^2}=\\dfrac{2xy}{(1+y^2)^2}\\sin\\!\\left(\\dfrac{x}{1+y^2}\\right)$.`, why: `Inner function $u=x(1+y^2)^{-1}$ with $x$ constant; its $y$-derivative is $-x(1+y^2)^{-2}\\cdot 2y$ by the power and chain rules.` },
          ],
          answer: `$f_x=-\\dfrac{1}{1+y^2}\\sin\\!\\left(\\dfrac{x}{1+y^2}\\right)$, $\\;f_y=\\dfrac{2xy}{(1+y^2)^2}\\sin\\!\\left(\\dfrac{x}{1+y^2}\\right)$.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `Explore $z=x^3y^2-4xy+y^3$ near $(1,2)$. Turn on the traces $y=2$ and $x=1$ and inspect the point: the $x$-trace rises gently (slope $4$) while the $y$-trace rises steeply (slope $12$). Move the point to $(0,0)$ to see both traces flat there.`,
            config: { f: 'x^3 y^2 - 4x y + y^3', a: 1, b: 2, range: 2.5 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 5
    {
      id: 'limitations',
      title: 'What partial derivatives do — and do not — tell us',
      blocks: [
        {
          kind: 'p',
          text: `Partial derivatives see the function only along two lines through $(a,b)$: the horizontal line $y=b$ and the vertical line $x=a$. Everything $f$ does off those two lines is invisible to them. That is their strength (they are easy to compute) and their weakness.`,
        },
        {
          kind: 'warning',
          title: 'Existence of $f_x$ and $f_y$ does not imply continuity',
          body: [
            {
              kind: 'p',
              text: `In one variable, differentiable implies continuous. In two variables, *having both partial derivatives* at a point is much weaker. Consider`,
            },
            {
              kind: 'math',
              tex: 'f(x,y)=\\begin{cases} \\dfrac{xy}{x^2+y^2}, & (x,y)\\ne(0,0),\\\\[4pt] 0, & (x,y)=(0,0).\\end{cases}',
            },
            {
              kind: 'list',
              items: [
                `On the $x$-axis, $f(h,0)=0$ for all $h$, so $f_x(0,0)=\\lim_{h\\to0}\\frac{0-0}{h}=0$. Similarly $f(0,h)=0$ gives $f_y(0,0)=0$. Both partials exist.`,
                `On the line $y=x$, $f(x,x)=\\frac{x^2}{2x^2}=\\frac12$ for $x\\ne 0$. So $f\\to\\frac12$ along that line but $f\\to 0$ along the axes; $\\lim_{(x,y)\\to(0,0)}f$ does not exist and $f$ is **not continuous** at the origin.`,
              ],
            },
            {
              kind: 'p',
              text: `The partials were computed only along the axes, where $f$ happens to be identically zero. The jump lives along diagonal directions, which partial derivatives never look at.`,
            },
          ],
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `The surface $z=xy/(x^2+y^2)$. Turn on the traces through the origin: along both axes the surface is the flat line $z=0$ (both partial derivatives are $0$). Now rotate the view: along $y=x$ the height is constantly $\\frac12$, along $y=-x$ it is $-\\frac12$. A "fold" of heights meets at the origin, so no single value can make $f$ continuous there.`,
            config: { f: 'x y/(x^2 + y^2)', a: 0.5, b: 0.5, range: 1.5 },
          },
        },
        {
          kind: 'p',
          text: `What partial derivatives *do* tell us: the instantaneous rate of change in the two axis directions, the slopes of the two coordinate traces, and — once we add the hypothesis that $f_x,f_y$ are *continuous* near the point (14.4) — enough information to build a tangent plane and a linear approximation. The lesson: existence of partials is a weak, one-direction-at-a-time property; the stronger notion of differentiability comes in 14.4.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 6
    {
      id: 'implicit',
      title: 'Implicit partial differentiation',
      blocks: [
        {
          kind: 'p',
          text: `Sometimes $z$ is defined only implicitly as a function of $x$ and $y$ by an equation $F(x,y,z)=0$. We can still find $\\partial z/\\partial x$: differentiate both sides with respect to $x$, treating $y$ as constant and $z$ as an (unknown) function of $x$ and $y$, so that every $z$-term picks up a factor $\\partial z/\\partial x$ from the one-variable chain rule.`,
        },
        {
          kind: 'why',
          title: 'Why this is legitimate',
          body: [
            {
              kind: 'p',
              text: `With $y=b$ frozen, $z=z(x,b)$ is a function of $x$ alone and the equation $F(x,b,z(x,b))=0$ is an identity in $x$. Differentiating an identity in one variable — implicit differentiation from single-variable calculus — is valid whenever $z$ is a differentiable function of $x$. Whether such a function $z$ exists near a point is guaranteed by the Implicit Function Theorem (stated in 14.5; its proof belongs to advanced calculus); here we assume it.`,
            },
          ],
        },
        {
          kind: 'example',
          title: 'Example 3 — Implicit partials on a quadric-like surface',
          problem: [
            { kind: 'p', text: `The equation $x^2+2y^2+3z^2+xyz=7$ defines $z$ near $(1,1,1)$. Find $\\partial z/\\partial x$ and $\\partial z/\\partial y$ there.` },
          ],
          steps: [
            { do: `Check the point: $1+2+3+1=7$. ✓`, why: `Implicit differentiation only describes the surface through points that are actually on it.` },
            { do: `Differentiate in $x$: $2x+6z\\,\\dfrac{\\partial z}{\\partial x}+yz+xy\\,\\dfrac{\\partial z}{\\partial x}=0$.`, why: `$2y^2$ is constant ($0$); $\\frac{\\partial}{\\partial x}3z^2=6z\\,z_x$ by the chain rule; $xyz$ is $y$ times the product $x\\cdot z$, whose derivative is $z+x z_x$.` },
            { do: `Solve: $\\dfrac{\\partial z}{\\partial x}=-\\dfrac{2x+yz}{6z+xy}$, so at $(1,1,1)$ it is $-\\dfrac{3}{7}$.`, why: `The equation is linear in $z_x$; we may divide by $6z+xy=7\\ne0$.` },
            { do: `Differentiate in $y$: $4y+6z\\,z_y+xz+xy\\,z_y=0$, so $z_y=-\\dfrac{4y+xz}{6z+xy}=-\\dfrac57$ at $(1,1,1)$.`, why: `Same procedure with $x$ frozen; $xyz=x\\,(y z)$ differentiates to $x(z+y z_y)$.` },
          ],
          answer: `$\\dfrac{\\partial z}{\\partial x}(1,1)=-\\dfrac37$, $\\;\\dfrac{\\partial z}{\\partial y}(1,1)=-\\dfrac57$.`,
          takeaway: `If the denominator $\\partial F/\\partial z$ had been $0$, the surface would have a vertical tangent there and $z$ would not be a differentiable function of $(x,y)$ at that point.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 7
    {
      id: 'more-variables',
      title: 'Functions of more than two variables',
      blocks: [
        {
          kind: 'p',
          text: `Nothing in the definition used the number two. For $w=f(x_1,\\dots,x_n)$, the partial derivative with respect to $x_i$ freezes the other $n-1$ variables:`,
        },
        {
          kind: 'math',
          tex: '\\frac{\\partial w}{\\partial x_i} = \\lim_{h\\to0}\\frac{f(x_1,\\dots,x_i+h,\\dots,x_n)-f(x_1,\\dots,x_i,\\dots,x_n)}{h}.',
        },
        {
          kind: 'p',
          text: `For three variables, $f_x(x,y,z)$ is the rate at which $f$ changes as $x$ increases with $y$ and $z$ fixed. There is no longer a graph to draw (it would live in $\\mathbb R^4$), but the rate interpretation survives intact. Example: if $T(x,y,z)=e^{-z}\\sin(x+2y)$, then $T_y=2e^{-z}\\cos(x+2y)$ and $T_z=-e^{-z}\\sin(x+2y)$.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 8
    {
      id: 'interpretation',
      title: 'Interpreting partial derivatives as rates; estimation from data',
      blocks: [
        {
          kind: 'p',
          text: `$\\partial z/\\partial x$ is a rate: (units of $z$) per (unit of $x$), with every other input held at its current value. Some illustrations:`,
        },
        {
          kind: 'list',
          items: [
            `**Physics.** For an ideal gas $P=nRT/V$. Then $\\partial P/\\partial T=nR/V$ (kPa per kelvin) says how fast pressure rises when you heat a *sealed rigid* container; $\\partial P/\\partial V=-nRT/V^2$ (kPa per liter) says how fast pressure drops when you expand it *at constant temperature*. Different experiments, different partials.`,
            `**Economics.** If $Q(p,a)$ is weekly demand for a product with price $p$ (dollars) and advertising budget $a$ (hundreds of dollars), then $Q_p$ (units per dollar) is usually negative and $Q_a$ (units per hundred dollars) usually positive. A manager deciding whether to cut the price or advertise more compares exactly these numbers.`,
            `**Geometry.** For a cylinder, $V=\\pi r^2h$: $V_r=2\\pi rh$ (cm³ per cm of radius) and $V_h=\\pi r^2$. Widening is more effective than lengthening exactly when $2h>r$.`,
          ],
        },
        {
          kind: 'p',
          text: `As in one variable, $f_x(a,b)\\approx\\frac{f(a+h,b)-f(a,b)}{h}$ for small $h$, so $\\Delta z\\approx f_x(a,b)\\,\\Delta x$ when only $x$ changes. That gives a practical way to *estimate* partials when we only have data.`,
        },
        {
          kind: 'table',
          caption: `Weekly sales $S(p,a)$ (units): rows are price $p$ (dollars), columns advertising $a$ (hundreds of dollars). Hypothetical data.`,
          headers: ['$p \\backslash a$', '$a=2$', '$a=4$', '$a=6$'],
          rows: [
            ['$p=8$', '$1304$', '$1380$', '$1408$'],
            ['$p=10$', '$1216$', '$1284$', '$1304$'],
            ['$p=12$', '$1128$', '$1188$', '$1200$'],
          ],
        },
        {
          kind: 'example',
          title: 'Example 4 — Estimating partial derivatives from a table',
          problem: [{ kind: 'p', text: `Using the table, estimate $S_p(10,4)$ and $S_a(10,4)$ and interpret them.` }],
          steps: [
            { do: `For $S_p$ read down the column $a=4$. Forward quotient: $\\frac{1188-1284}{2}=-48$; backward quotient: $\\frac{1380-1284}{8-10}=-48$.`, why: `Holding $a=4$ means staying in one column. Each quotient is (change in $S$)/(change in $p$) with $|\\Delta p|=2$.` },
            { do: `Average: $S_p(10,4)\\approx-48$ units per dollar.`, why: `Averaging the forward and backward quotients is the symmetric (central) difference $\\frac{S(12,4)-S(8,4)}{4}$, which is typically more accurate than either one-sided quotient.` },
            { do: `For $S_a$ read across the row $p=10$: forward $\\frac{1304-1284}{2}=10$, backward $\\frac{1284-1216}{2}=34$; average $22$.`, why: `Here the two one-sided quotients differ a lot — sales flatten out as advertising grows (diminishing returns) — so the average is the more trustworthy estimate at $a=4$.` },
          ],
          answer: `$S_p(10,4)\\approx-48$ units per dollar; $S_a(10,4)\\approx 22$ units per \\$100 of advertising.`,
          takeaway: `At this operating point, a \\$1 price cut gains about $48$ sales, while an extra \\$100 of advertising gains about $22$ — partial derivatives turn a data table into a decision.`,
        },
        {
          kind: 'p',
          text: `**From a contour map.** To estimate $f_x(a,b)$ from level curves, move from $(a,b)$ horizontally (in the $x$-direction only) to the nearest neighboring level curve; divide the change in level by the horizontal distance travelled. Do the same in both directions and average. Closely spaced contours along the horizontal mean a large $|f_x|$.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `Switch on contours for $z=4-x^2-2y^2$. The inspection point starts at $(0.5,1)$, where the readout gives $f_x(0.5,1)=-1$ and $f_y(0.5,1)=-4$. Step away from it horizontally and then vertically, counting contour crossings: the vertical steps cross contours about four times as often, because $|f_y|=4$ is four times $|f_x|=1$. Then move the point to $(1,0.5)$, where $f_x=f_y=-2$, and check that the contours are now crossed equally fast in the two directions.`,
            config: { f: '4 - x^2 - 2y^2', a: 0.5, b: 1, range: 2 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 9
    {
      id: 'higher-derivatives',
      title: 'Higher derivatives',
      blocks: [
        {
          kind: 'p',
          text: `$f_x$ and $f_y$ are themselves functions of $(x,y)$, so they have partial derivatives of their own. This yields four **second partial derivatives**:`,
        },
        {
          kind: 'math',
          tex: '(f_x)_x = f_{xx} = \\frac{\\partial^2 f}{\\partial x^2},\\quad (f_x)_y = f_{xy} = \\frac{\\partial^2 f}{\\partial y\\,\\partial x},\\quad (f_y)_x = f_{yx} = \\frac{\\partial^2 f}{\\partial x\\,\\partial y},\\quad (f_y)_y = f_{yy}=\\frac{\\partial^2 f}{\\partial y^2}.',
        },
        {
          kind: 'warning',
          title: 'The order conventions run in opposite directions',
          body: [
            {
              kind: 'p',
              text: `In subscript notation, read **left to right**: $f_{xy}$ means differentiate first with respect to $x$, then $y$. In Leibniz notation, read **right to left** (innermost first): $\\frac{\\partial^2 f}{\\partial y\\,\\partial x}=\\frac{\\partial}{\\partial y}\\!\\left(\\frac{\\partial f}{\\partial x}\\right)$, also $x$ first then $y$. So $f_{xy}=\\frac{\\partial^2 f}{\\partial y\\,\\partial x}$ — the letters appear in opposite orders. Both conventions record the same operation: the derivative applied last sits nearest the outside.`,
            },
          ],
        },
        {
          kind: 'p',
          text: `Meaning: $f_{xx}$ measures how the $x$-slope changes as $x$ changes — the concavity of the $x$-trace. $f_{xy}$ measures how the $x$-slope changes as you move in the $y$-direction — a "twist" of the surface.`,
        },
        {
          kind: 'example',
          title: 'Example 5 — All four second partials',
          problem: [{ kind: 'p', text: `Find all second partial derivatives of $f(x,y)=x^2e^{3y}+\\sin(xy)$.` }],
          steps: [
            { do: `$f_x=2xe^{3y}+y\\cos(xy)$, $\\;f_y=3x^2e^{3y}+x\\cos(xy)$.`, why: `Chain rule on $\\sin(xy)$: the inner function $xy$ has $x$-derivative $y$ and $y$-derivative $x$.` },
            { do: `$f_{xx}=2e^{3y}-y^2\\sin(xy)$.`, why: `Differentiate $f_x$ in $x$; $y\\cos(xy)$ becomes $y\\cdot(-\\sin(xy))\\cdot y$.` },
            { do: `$f_{xy}=6xe^{3y}+\\cos(xy)-xy\\sin(xy)$.`, why: `Differentiate $f_x$ in $y$; the term $y\\cos(xy)$ is a product of two functions of $y$, so the product rule gives $\\cos(xy)+y\\cdot(-x\\sin(xy))$.` },
            { do: `$f_{yx}=6xe^{3y}+\\cos(xy)-xy\\sin(xy)$.`, why: `Differentiate $f_y$ in $x$; $x\\cos(xy)$ is a product in $x$: $\\cos(xy)-xy\\sin(xy)$.` },
            { do: `$f_{yy}=9x^2e^{3y}-x^2\\sin(xy)$.`, why: `Differentiate $f_y$ in $y$.` },
          ],
          answer: `$f_{xx}=2e^{3y}-y^2\\sin(xy)$, $f_{xy}=f_{yx}=6xe^{3y}+\\cos(xy)-xy\\sin(xy)$, $f_{yy}=9x^2e^{3y}-x^2\\sin(xy)$.`,
          takeaway: `The two mixed partials came out equal even though they were computed by different routes. Coincidence? Clairaut's Theorem says no.`,
        },
        {
          kind: 'p',
          text: `Third and higher partials are defined the same way: $f_{xyy}=((f_x)_y)_y=\\frac{\\partial^3 f}{\\partial y^2\\,\\partial x}$, and so on.`,
        },
      ],
    },
    // ------------------------------------------------------------------ 10
    {
      id: 'clairaut',
      title: "Clairaut's Theorem: when mixed partials agree",
      blocks: [
        {
          kind: 'theorem',
          title: "Clairaut's Theorem",
          id: 'thm-clairaut',
          body: [
            {
              kind: 'p',
              text: `Suppose $f$ is defined on an open disk $D$ containing $(a,b)$, and that $f_x$, $f_y$, $f_{xy}$ and $f_{yx}$ exist on $D$ with $f_{xy}$ and $f_{yx}$ **continuous** on $D$. Then`,
            },
            { kind: 'math', tex: 'f_{xy}(a,b)=f_{yx}(a,b).' },
          ],
        },
        {
          kind: 'why',
          title: 'Why we should expect this — the double difference',
          body: [
            {
              kind: 'p',
              text: `Look at the four corners of a small square with side $h$ at $(a,b)$ and form`,
            },
            { kind: 'math', tex: '\\Delta(h)=f(a+h,b+h)-f(a+h,b)-f(a,b+h)+f(a,b).' },
            {
              kind: 'p',
              text: `Grouped as $[f(a+h,b+h)-f(a,b+h)]-[f(a+h,b)-f(a,b)]$ it is "the change in the $x$-difference as $y$ moves" — roughly $h^2 f_{xy}$. Grouped as $[f(a+h,b+h)-f(a+h,b)]-[f(a,b+h)-f(a,b)]$ it is "the change in the $y$-difference as $x$ moves" — roughly $h^2 f_{yx}$. It is one number, so the two approximations must agree in the limit. The proof makes "roughly" precise with the Mean Value Theorem.`,
            },
          ],
        },
        {
          kind: 'proof',
          of: "Clairaut's Theorem",
          theoremId: 'thm-clairaut',
          assumptions: [
            `$f$ is defined on an open disk $D$ centered at $(a,b)$.`,
            `$f_x$ and $f_y$ exist at every point of $D$.`,
            `$f_{xy}=(f_x)_y$ and $f_{yx}=(f_y)_x$ exist on $D$ and are continuous at every point of $D$ (continuity at $(a,b)$ is what is really used).`,
          ],
          strategy: `Express the single number $\\Delta(h)$ in two ways — once as $h^2 f_{xy}$ at some point near $(a,b)$, once as $h^2 f_{yx}$ at another point near $(a,b)$ — by applying the one-variable Mean Value Theorem twice in each case. Then divide by $h^2$ and let $h\\to0$, using continuity of the mixed partials.`,
          steps: [
            {
              claim: `Choose $h\\ne0$ so small that the closed square with corners $(a,b)$ and $(a+h,b+h)$ lies in $D$. Define $g(x)=f(x,b+h)-f(x,b)$. Then $\\Delta(h)=g(a+h)-g(a)$.`,
              justification: `$D$ is open, so a small enough square around $(a,b)$ fits inside it. Expanding $g(a+h)-g(a)$ gives exactly the four terms of $\\Delta(h)$.`,
            },
            {
              claim: `$g$ is differentiable on the interval between $a$ and $a+h$, with $g'(x)=f_x(x,b+h)-f_x(x,b)$.`,
              justification: `Each term of $g$ is $f$ with its second slot frozen, and $f_x$ exists on $D$ by hypothesis; the derivative of a difference is the difference of derivatives. Differentiability also gives continuity of $g$ on the closed interval.`,
              uses: ['definition of partial derivative'],
            },
            {
              claim: `There is $c$ strictly between $a$ and $a+h$ with $\\Delta(h)=g'(c)\\,h=h\\,[f_x(c,b+h)-f_x(c,b)]$.`,
              justification: `The Mean Value Theorem applied to $g$ on $[a,a+h]$ (or $[a+h,a]$ if $h<0$); its hypotheses were verified in the previous step.`,
              uses: ['Mean Value Theorem'],
            },
            {
              claim: `There is $d$ strictly between $b$ and $b+h$ with $f_x(c,b+h)-f_x(c,b)=f_{xy}(c,d)\\,h$. Hence $\\Delta(h)=h^2 f_{xy}(c,d)$.`,
              justification: `Apply the Mean Value Theorem to the one-variable function $y\\mapsto f_x(c,y)$ on the interval from $b$ to $b+h$. It is differentiable there with derivative $(f_x)_y(c,y)=f_{xy}(c,y)$, because $f_{xy}$ exists on $D$ and $(c,y)$ stays in the square.`,
              uses: ['Mean Value Theorem'],
            },
            {
              claim: `Symmetrically, with $k(y)=f(a+h,y)-f(a,y)$ we have $\\Delta(h)=k(b+h)-k(b)$, and two applications of the Mean Value Theorem give points $\\gamma$ between $a$ and $a+h$ and $\\delta$ between $b$ and $b+h$ with $\\Delta(h)=h^2 f_{yx}(\\gamma,\\delta)$.`,
              justification: `Regroup the four terms of $\\Delta(h)$ the other way. First MVT on $k$ (differentiable because $f_y$ exists on $D$) gives $h[f_y(a+h,\\delta)-f_y(a,\\delta)]$; then MVT on $x\\mapsto f_y(x,\\delta)$ (differentiable because $f_{yx}$ exists) gives $h^2 f_{yx}(\\gamma,\\delta)$.`,
              uses: ['Mean Value Theorem'],
            },
            {
              claim: `Therefore $f_{xy}(c,d)=f_{yx}(\\gamma,\\delta)$ for every small $h\\ne0$.`,
              justification: `Both expressions equal $\\Delta(h)/h^2$, and dividing by $h^2\\ne0$ is legitimate. (The points $(c,d)$ and $(\\gamma,\\delta)$ depend on $h$ and are generally different.)`,
            },
            {
              claim: `As $h\\to0$, $(c,d)\\to(a,b)$ and $(\\gamma,\\delta)\\to(a,b)$, so $f_{xy}(c,d)\\to f_{xy}(a,b)$ and $f_{yx}(\\gamma,\\delta)\\to f_{yx}(a,b)$. Hence $f_{xy}(a,b)=f_{yx}(a,b)$.`,
              justification: `Each of $c,\\gamma$ is within $|h|$ of $a$ and each of $d,\\delta$ is within $|h|$ of $b$ (squeeze). Continuity of $f_{xy}$ and $f_{yx}$ at $(a,b)$ lets us pass the limit inside. Two sequences of equal numbers have equal limits.`,
              uses: ['continuity of f_xy and f_yx', 'Squeeze Theorem'],
            },
          ],
          conclusion: `Under the stated hypotheses the order of differentiation does not matter: $f_{xy}(a,b)=f_{yx}(a,b)$. Applying the theorem repeatedly, if all partials of order $\\le n$ are continuous, every mixed partial of order $n$ depends only on how many times each variable is differentiated, e.g. $f_{xyy}=f_{yxy}=f_{yyx}$.`,
          ifAssumptionFails: `Only the last step uses continuity, and it cannot be dropped. For $f(x,y)=\\dfrac{xy(x^2-y^2)}{x^2+y^2}$ with $f(0,0)=0$, all of $f_x,f_y,f_{xy},f_{yx}$ exist everywhere, yet $f_{xy}(0,0)=-1$ and $f_{yx}(0,0)=1$. Steps 1–6 still hold, so $f_{xy}(c,d)=f_{yx}(\\gamma,\\delta)$ for each $h$ — but the mixed partials oscillate wildly near the origin, so the two sides do not converge to the values *at* the origin. See the counterexample below.`,
        },
        {
          kind: 'example',
          title: 'Example 6 — Mixed partials that disagree',
          problem: [
            {
              kind: 'p',
              text: `Let $f(x,y)=\\dfrac{xy(x^2-y^2)}{x^2+y^2}$ for $(x,y)\\ne(0,0)$ and $f(0,0)=0$. Compute $f_{xy}(0,0)$ and $f_{yx}(0,0)$, and identify the hypothesis of Clairaut's Theorem that fails.`,
            },
          ],
          steps: [
            { do: `$f_x(0,0)=\\lim_{h\\to0}\\frac{f(h,0)-0}{h}=0$ and $f_y(0,0)=0$.`, why: `$f$ vanishes on both axes (the factor $xy$), so both difference quotients are $0$.` },
            { do: `For $y\\ne0$: $f_x(0,y)=\\lim_{h\\to0}\\frac{f(h,y)-f(0,y)}{h}=\\lim_{h\\to0}\\frac{y(h^2-y^2)}{h^2+y^2}=-y$.`, why: `$f(0,y)=0$, and $\\frac{f(h,y)}{h}=\\frac{y(h^2-y^2)}{h^2+y^2}$ is continuous in $h$ at $h=0$ when $y\\ne0$, so the limit is found by substituting $h=0$. Combined with the previous step, $f_x(0,y)=-y$ for every $y$.` },
            { do: `$f_{xy}(0,0)=\\frac{d}{dy}(-y)\\big|_{y=0}=-1$.`, why: `By definition $f_{xy}(0,0)=\\lim_{k\\to0}\\frac{f_x(0,k)-f_x(0,0)}{k}=\\lim\\frac{-k}{k}=-1$.` },
            { do: `For $x\\ne0$: $f_y(x,0)=\\lim_{k\\to0}\\frac{f(x,k)}{k}=\\lim_{k\\to0}\\frac{x(x^2-k^2)}{x^2+k^2}=x$; also $f_y(0,0)=0$. So $f_y(x,0)=x$ for all $x$.`, why: `Same computation with roles exchanged; note the sign flips because $x^2-y^2$ is antisymmetric.` },
            { do: `$f_{yx}(0,0)=\\frac{d}{dx}(x)\\big|_{x=0}=1$.`, why: `Definition of $(f_y)_x$ at the origin.` },
            { do: `Hypothesis that fails: continuity of $f_{xy}$ (and $f_{yx}$) at $(0,0)$.`, why: `If both were continuous there, Clairaut would force them to be equal. A direct computation shows that away from the origin $f_{xy}=f_{yx}=\\frac{x^6+9x^4y^2-9x^2y^4-y^6}{(x^2+y^2)^3}$, which equals $1$ on the $x$-axis and $-1$ on the $y$-axis, so it has no limit at the origin.` },
          ],
          answer: `$f_{xy}(0,0)=-1\\ne1=f_{yx}(0,0)$; the mixed partials exist but are discontinuous at the origin.`,
          takeaway: `Clairaut's continuity hypothesis is not decoration: it is exactly what rules out this behavior. For the functions you meet in practice (built from polynomials, exponentials, trig, etc. on open sets where they are defined), the hypothesis holds automatically.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'partial-explorer',
            caption: `The counterexample surface $z=xy(x^2-y^2)/(x^2+y^2)$. Set $a=0$ and slide $b$: the slope of the $x$-trace is $f_x(0,b)=-b$, decreasing as $b$ increases. Now slice with $x=a$ instead and set $b=0$, sliding $a$: the $y$-slope is $f_y(a,0)=a$, increasing. The two "rates of change of slope" have opposite signs — that is $f_{xy}(0,0)=-1$ versus $f_{yx}(0,0)=1$.`,
            config: { f: 'x y (x^2 - y^2)/(x^2 + y^2)', a: 0, b: 0.5, range: 1.5 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 11
    {
      id: 'pdes',
      title: 'Partial differential equations',
      blocks: [
        {
          kind: 'p',
          text: `A **partial differential equation** (PDE) is an equation relating an unknown function of several variables to its partial derivatives. The laws of physics are mostly PDEs, because physical quantities vary in both space and time. In this section we only *verify* that given functions are solutions; solving PDEs is a subject of its own.`,
        },
        {
          kind: 'list',
          items: [
            `**Laplace's equation** $\\;u_{xx}+u_{yy}=0$. Its solutions, **harmonic functions**, describe steady-state temperature in a plate, electrostatic potential, and ideal fluid flow. Why this equation: $u_{xx}+u_{yy}$ compares $u$ at a point with the average of nearby values; zero means each point is the average of its surroundings — equilibrium.`,
            `**The wave equation** $\\;u_{tt}=c^2u_{xx}$. $u(x,t)$ is the displacement of a vibrating string at position $x$ and time $t$; $c$ is the wave speed. Acceleration ($u_{tt}$) is proportional to curvature ($u_{xx}$): the more bent the string, the harder it is pulled back.`,
            `**The heat equation** $\\;u_t=\\alpha^2u_{xx}$. $u(x,t)$ is temperature along a rod. A point that sits in a "valley" of temperature ($u_{xx}>0$) warms up ($u_t>0$).`,
          ],
        },
        {
          kind: 'example',
          title: 'Example 7 — Verifying solutions of three classical PDEs',
          problem: [
            { kind: 'p', text: `Verify: (a) $u=x^3-3xy^2$ is harmonic; (b) $u=(x+2t)^4$ solves $u_{tt}=4u_{xx}$; (c) $u=e^{-4t}\\sin 2x$ solves $u_t=u_{xx}$.` },
          ],
          steps: [
            { do: `(a) $u_x=3x^2-3y^2$, $u_{xx}=6x$; $u_y=-6xy$, $u_{yy}=-6x$; sum $=0$.`, why: `Compute each second partial with the other variable frozen, then substitute into the equation.` },
            { do: `(b) $u_x=4(x+2t)^3$, $u_{xx}=12(x+2t)^2$; $u_t=8(x+2t)^3$, $u_{tt}=48(x+2t)^2=4\\,u_{xx}$.`, why: `Chain rule: the inner function $x+2t$ has $t$-derivative $2$, so each $t$-derivative brings a factor $2$; two of them give $4=c^2$ with $c=2$. Any $F(x+ct)$ works the same way: it is a shape travelling left at speed $c$.` },
            { do: `(c) $u_t=-4e^{-4t}\\sin2x$; $u_x=2e^{-4t}\\cos2x$, $u_{xx}=-4e^{-4t}\\sin2x$. Equal.`, why: `The decay rate $4$ in time matches the factor $2^2$ produced by two $x$-derivatives of $\\sin2x$.` },
          ],
          answer: `All three functions satisfy their equations identically.`,
          takeaway: `Verifying a PDE solution is just computing partial derivatives carefully and substituting.`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'surface-explorer',
            caption: `The harmonic function $z=x^3-3xy^2$ (a "monkey saddle"). Inspect any point: wherever the $x$-trace curves up, the $y$-trace curves down by exactly the same amount ($u_{xx}=-u_{yy}$). A harmonic function can therefore have no local maximum or minimum inside its domain.`,
            config: { f: 'x^3 - 3x y^2', a: 0.5, b: 0.5, range: 1.5, presets: ['x^3 - 3x y^2', 'x^2 - y^2', 'exp(x)cos(y)'] },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 12
    {
      id: 'cobb-douglas',
      title: 'Investigation: the Cobb–Douglas production function',
      blocks: [
        {
          kind: 'p',
          text: `Economists model a firm's or an economy's total production $P$ as a function of labor $L$ (e.g., worker-hours) and capital $K$ (value of machinery and buildings). The partial derivatives have names: $\\partial P/\\partial L$ is the **marginal productivity of labor**, $\\partial P/\\partial K$ the **marginal productivity of capital**. A widely used model is the **Cobb–Douglas** function`,
        },
        { kind: 'math', tex: 'P(L,K)=b\\,L^{\\alpha}K^{1-\\alpha},\\qquad b>0,\\ 0<\\alpha<1.' },
        { kind: 'heading', text: 'Step 1: Where does this form come from?' },
        {
          kind: 'p',
          text: `Start from two economic assumptions, one per input, each stating that the *percentage* change in output is proportional to the percentage change in that input:`,
        },
        { kind: 'math', tex: '\\frac{\\partial P}{\\partial L}=\\alpha\\,\\frac{P}{L},\\qquad \\frac{\\partial P}{\\partial K}=\\beta\\,\\frac{P}{K}.' },
        {
          kind: 'list',
          ordered: true,
          items: [
            `Fix $K=K_0$. Then $P$ is a function of $L$ alone satisfying $\\frac{dP}{dL}=\\alpha\\frac{P}{L}$, a separable ODE: $\\frac{dP}{P}=\\alpha\\frac{dL}{L}$, so $\\ln P=\\alpha\\ln L+C$. Hence $P(L,K_0)=C_1(K_0)\\,L^{\\alpha}$. The "constant" of integration may depend on the frozen variable $K_0$ — the multivariable twist.`,
            `Substitute $P=C_1(K)L^{\\alpha}$ into the second equation: $C_1'(K)L^{\\alpha}=\\beta\\,\\frac{C_1(K)L^{\\alpha}}{K}$, so $\\frac{C_1'(K)}{C_1(K)}=\\frac{\\beta}{K}$ and $C_1(K)=b\\,K^{\\beta}$.`,
            `Therefore $P=b\\,L^{\\alpha}K^{\\beta}$. If we add the assumption of **constant returns to scale** — doubling both inputs doubles output, $P(\\lambda L,\\lambda K)=\\lambda P(L,K)$ — then $\\lambda^{\\alpha+\\beta}=\\lambda$ for all $\\lambda>0$, forcing $\\beta=1-\\alpha$.`,
          ],
        },
        {
          kind: 'why',
          title: 'Why these assumptions are natural',
          body: [
            {
              kind: 'p',
              text: `$\\frac{L}{P}\\frac{\\partial P}{\\partial L}=\\alpha$ says that a 1% increase in labor (capital fixed) raises output by about $\\alpha$%, no matter how big the firm is. Scale-free percentage responses are what economists observe in many datasets, and they also make $\\alpha$ interpretable: under competitive pricing, $\\alpha$ turns out to be labor's share of total income.`,
            },
          ],
        },
        { kind: 'heading', text: 'Step 2: Marginal productivities' },
        {
          kind: 'p',
          text: `Differentiating $P=bL^{\\alpha}K^{1-\\alpha}$ directly gives $P_L=\\alpha bL^{\\alpha-1}K^{1-\\alpha}=\\alpha P/L$ and $P_K=(1-\\alpha)bL^{\\alpha}K^{-\\alpha}=(1-\\alpha)P/K$ — the assumptions are recovered, as they must be. Both are positive (more input, more output) and both decrease as their own input grows, since $P_{LL}=\\alpha(\\alpha-1)P/L^2<0$: **diminishing marginal returns**.`,
        },
        {
          kind: 'example',
          title: 'Example 8 — A Cobb–Douglas mini-investigation',
          problem: [
            { kind: 'p', text: `A plant has $P=2L^{0.7}K^{0.3}$ with $L=100$ and $K=50$. Compute $P$, $P_L$ and $P_K$, and decide which extra unit of input is more valuable.` },
          ],
          steps: [
            { do: `$P=2(100)^{0.7}(50)^{0.3}\\approx162.45$.`, why: `Direct evaluation.` },
            { do: `$P_L=0.7\\,P/L\\approx0.7(162.45)/100\\approx1.137$.`, why: `Using the shortcut $P_L=\\alpha P/L$ derived above; it avoids re-evaluating powers.` },
            { do: `$P_K=0.3\\,P/K\\approx0.3(162.45)/50\\approx0.975$.`, why: `Same shortcut with exponent $1-\\alpha=0.3$.` },
            { do: `An extra unit of labor adds about $1.14$ units of output; an extra unit of capital about $0.97$.`, why: `$\\Delta P\\approx P_L\\,\\Delta L$ for small changes in $L$ alone (rate interpretation).` },
          ],
          answer: `$P\\approx162.45$, $P_L\\approx1.137$, $P_K\\approx0.975$; at these levels labor is the marginally more productive input (if the two cost the same per unit).`,
          takeaway: `Check that $L\\,P_L+K\\,P_K=0.7P+0.3P=P$: under constant returns, output is exactly accounted for by paying each input its marginal product (Euler's identity for homogeneous functions).`,
        },
        {
          kind: 'viz',
          viz: {
            id: 'partial-explorer',
            caption: `Cobb–Douglas surface $z=2x^{0.7}y^{0.3}$ with $x=L$ (labor) and $y=K$ (capital). Only the quadrant $x>0$, $y>0$ is meaningful: fractional powers of negative numbers are undefined, so the other three quadrants appear as holes in the plot. Slide $a$ upward with $b$ fixed: the slope of the $L$-trace shrinks, which is diminishing returns to labor ($P_{LL}<0$). Now raise $b$ (more capital) and return to the same $a$: the $L$-slope is larger, because $P_{LK}=0.42\\,L^{-0.3}K^{-0.7}>0$, so extra capital makes each worker more productive.`,
            config: { f: '2 x^0.7 y^0.3', a: 1.5, b: 1.5, range: 3 },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ 13
    {
      id: 'common-mistakes',
      title: 'Common mistakes',
      blocks: [
        {
          kind: 'warning',
          title: 'Differentiating the frozen variable',
          body: [{ kind: 'p', text: `Writing $\\frac{\\partial}{\\partial x}(x^2y^3)=2xy^3+3x^2y^2$ treats $y$ as varying. When computing $f_x$, $y$ is a constant: the answer is $2xy^3$.` }],
        },
        {
          kind: 'warning',
          title: 'Substituting the wrong variable before differentiating',
          body: [{ kind: 'p', text: `To find $f_x(a,b)$ you may set $y=b$ first (that is forming $g$), but never set $x=a$ first — that destroys the variable you differentiate with respect to, and gives $0$.` }],
        },
        {
          kind: 'warning',
          title: 'Reversing the order in $f_{xy}$ versus $\\partial^2 f/\\partial x\\partial y$',
          body: [{ kind: 'p', text: `$f_{xy}$ is $x$ first; $\\frac{\\partial^2 f}{\\partial x\\,\\partial y}$ is $y$ first. They agree when Clairaut applies, but not in general.` }],
        },
        {
          kind: 'warning',
          title: '"Partials exist, so $f$ is continuous (or differentiable)"',
          body: [{ kind: 'p', text: `False: $xy/(x^2+y^2)$ has both partials at the origin but is discontinuous there. Continuity of the partials *near* the point is what buys differentiability (14.4).` }],
        },
        {
          kind: 'warning',
          title: 'Forgetting the chain-rule factor in implicit differentiation',
          body: [{ kind: 'p', text: `$\\frac{\\partial}{\\partial x}(z^3)=3z^2\\,\\frac{\\partial z}{\\partial x}$, not $3z^2$; and $\\frac{\\partial}{\\partial x}(xz)=z+x\\,\\frac{\\partial z}{\\partial x}$ (product rule), not $z$.` }],
        },
        {
          kind: 'warning',
          title: 'Dropping units',
          body: [{ kind: 'p', text: `$\\partial P/\\partial T$ for a gas is in kPa per kelvin, not kPa. A rate without its "per" unit is not interpretable.` }],
        },
      ],
    },
    // ------------------------------------------------------------------ 14
    {
      id: 'connections',
      title: 'Connections',
      blocks: [
        {
          kind: 'connection',
          title: 'Back to single-variable calculus',
          body: [{ kind: 'p', text: `Every partial derivative is an ordinary derivative of a slice $g(x)=f(x,b)$. All rules, the Mean Value Theorem, and concavity carry over slice by slice. Clairaut's proof is two applications of the one-variable MVT.` }],
        },
        {
          kind: 'connection',
          title: 'Chapters 12–13: lines and curves in space',
          body: [{ kind: 'p', text: `The trace $C_1$ is the space curve $\\mathbf r(x)=\\langle x,\\,b,\\,f(x,b)\\rangle$ (Chapter 13), with tangent vector $\\mathbf r'(a)=\\langle1,0,f_x(a,b)\\rangle$. In 14.4 the two tangent vectors $\\langle1,0,f_x\\rangle$ and $\\langle0,1,f_y\\rangle$ span the tangent plane, whose normal is their cross product (Chapter 12).` }],
        },
        {
          kind: 'connection',
          title: 'Forward in Chapter 14',
          body: [
            {
              kind: 'list',
              items: [
                `14.4: continuous partials ⇒ differentiability ⇒ tangent planes and linear approximation.`,
                `14.5: the chain rule combines partials along every dependency path.`,
                `14.6: the gradient $\\langle f_x,f_y\\rangle$ packages both partials and gives the rate in any direction.`,
                `14.7: $f_x=f_y=0$ locates critical points; second partials (and Clairaut's $f_{xy}=f_{yx}$) classify them.`,
              ],
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    {
      id: '14.3-E1',
      difficulty: 'introductory',
      type: 'computational',
      statement: `Let $f(x,y)=x^2y^3-5x+y$. Find $f_x(x,y)$.`,
      hints: [`Treat $y$ (and $y^3$) as a constant.`, `The term $y$ alone does not depend on $x$.`],
      solutionSteps: [
        { do: `$\\frac{\\partial}{\\partial x}(x^2y^3)=2xy^3$.`, why: `Constant multiple rule with constant $y^3$.` },
        { do: `$\\frac{\\partial}{\\partial x}(-5x)=-5$, $\\frac{\\partial}{\\partial x}(y)=0$.`, why: `Power rule; a function of $y$ only is constant when $y$ is frozen.` },
      ],
      commonMistakes: [`Including $3x^2y^2$ (differentiating $y^3$ too).`, `Writing $1$ for the derivative of $y$.`],
      finalAnswer: `$f_x=2xy^3-5$`,
      check: { kind: 'expression', expected: '2x y^3 - 5', variables: ['x', 'y'] },
      references: ['14.3/definition', '14.3/computing'],
    },
    {
      id: '14.3-E2',
      difficulty: 'introductory',
      type: 'conceptual',
      statement: `$T(x,y)$ is the temperature (°C) at the point $(x,y)$ of a plate, with distances in cm, and $T_y(2,3)=-4$. Which statement is correct?`,
      hints: [`Which variable moves, and which stays fixed?`, `What are the units of a rate of change of temperature with respect to position?`],
      solutionSteps: [
        { do: `$T_y(2,3)$ is the rate of change of $T$ as $y$ increases from $3$ with $x$ held at $2$.`, why: `Definition of the partial derivative with respect to $y$.` },
        { do: `The value $-4$ means temperature decreases about $4$°C per cm moving in the positive $y$-direction from $(2,3)$.`, why: `Units: °C per cm; the negative sign means decreasing.` },
      ],
      commonMistakes: [`Thinking the temperature itself is $-4$°C.`, `Thinking the rate applies when moving in $x$.`],
      finalAnswer: `Moving from $(2,3)$ in the positive $y$-direction, temperature falls at about $4$°C per cm.`,
      check: {
        kind: 'choice',
        options: [
          `The temperature at $(2,3)$ is $-4$°C.`,
          `Moving from $(2,3)$ in the positive $x$-direction, temperature falls at about $4$°C per cm.`,
          `Moving from $(2,3)$ in the positive $y$-direction, temperature falls at about $4$°C per cm.`,
          `Temperature falls at $4$°C per cm in every direction from $(2,3)$.`,
        ],
        correctIndex: 2,
      },
      references: ['14.3/interpretation'],
    },
    {
      id: '14.3-E3',
      difficulty: 'introductory',
      type: 'computational',
      statement: `Find $\\dfrac{\\partial}{\\partial y}\\left[e^{xy}+\\ln(x^2+y^2)\\right]$.`,
      hints: [`Chain rule: the inner function of $e^{xy}$ is $xy$, with $y$-derivative $x$.`, `$\\frac{d}{du}\\ln u=1/u$.`],
      solutionSteps: [
        { do: `$\\frac{\\partial}{\\partial y}e^{xy}=xe^{xy}$.`, why: `Chain rule with $x$ constant.` },
        { do: `$\\frac{\\partial}{\\partial y}\\ln(x^2+y^2)=\\frac{2y}{x^2+y^2}$.`, why: `Chain rule; the inner derivative is $2y$ since $x^2$ is constant.` },
      ],
      commonMistakes: [`Writing $ye^{xy}$ (that is the $x$-partial).`, `Writing $\\frac{1}{x^2+y^2}$ without the inner factor $2y$.`],
      finalAnswer: `$xe^{xy}+\\dfrac{2y}{x^2+y^2}$`,
      check: { kind: 'expression', expected: 'x e^(x y) + 2y/(x^2 + y^2)', variables: ['x', 'y'], domainHint: { min: 0.2, max: 2 } },
      references: ['14.3/computing'],
    },
    {
      id: '14.3-E4',
      difficulty: 'introductory',
      type: 'geometric',
      statement: `The plane $x=1$ intersects the paraboloid $z=9-x^2-y^2$ in a curve. Find the slope of the tangent line to this curve at the point $(1,2,4)$.`,
      hints: [`In the plane $x=1$ the variable that moves is $y$.`, `The slope is $f_y(1,2)$.`],
      solutionSteps: [
        { do: `The curve is $z=8-y^2$ in the plane $x=1$.`, why: `Substitute the frozen value $x=1$.` },
        { do: `Slope $=\\frac{dz}{dy}\\big|_{y=2}=-2(2)=-4$, which is $f_y(1,2)$.`, why: `Slope of a trace in the plane $x=a$ is the partial derivative in $y$.` },
      ],
      commonMistakes: [`Computing $f_x(1,2)=-2$ instead.`, `Using the point's $z$-value $4$ as the slope.`],
      finalAnswer: `$-4$`,
      check: { kind: 'number', expected: -4, tolerance: 1e-6 },
      references: ['14.3/geometry'],
    },
    {
      id: '14.3-E5',
      difficulty: 'introductory',
      type: 'application',
      statement: `The volume of a cylinder is $V=\\pi r^2h$ (cm³). Find $\\partial V/\\partial r$ when $r=3$ cm and $h=10$ cm, to two decimal places, and state its units.`,
      hints: [`Hold $h$ constant.`],
      solutionSteps: [
        { do: `$V_r=2\\pi rh$.`, why: `Power rule in $r$ with $\\pi h$ constant.` },
        { do: `$V_r(3,10)=60\\pi\\approx188.50$ cm³ per cm.`, why: `Substitute; units are output units per input unit.` },
      ],
      commonMistakes: [`Giving $V_h=\\pi r^2$.`, `Reporting units cm³.`],
      finalAnswer: `$60\\pi\\approx188.50$ cm³/cm`,
      check: { kind: 'number', expected: 188.4956, tolerance: 0.01 },
      references: ['14.3/interpretation'],
    },
    {
      id: '14.3-E6',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `The equation $z^3+xz-y^2=5$ defines $z$ implicitly as a function of $x$ and $y$. Find $\\dfrac{\\partial z}{\\partial y}$ in terms of $x$, $y$, $z$.`,
      hints: [`Differentiate both sides with respect to $y$, holding $x$ constant.`, `Every $z$-term gets a factor $\\partial z/\\partial y$.`],
      solutionSteps: [
        { do: `$3z^2z_y+xz_y-2y=0$.`, why: `Chain rule on $z^3$; $xz$ with $x$ constant differentiates to $xz_y$; the constant $5$ gives $0$.` },
        { do: `$z_y=\\dfrac{2y}{3z^2+x}$.`, why: `Solve the linear equation for $z_y$, assuming $3z^2+x\\ne0$.` },
      ],
      commonMistakes: [`Writing $3z^2$ without the factor $z_y$.`, `Sign error when moving $-2y$ across.`],
      finalAnswer: `$\\dfrac{\\partial z}{\\partial y}=\\dfrac{2y}{3z^2+x}$`,
      check: { kind: 'expression', expected: '2y/(3z^2 + x)', variables: ['x', 'y', 'z'], domainHint: { min: 0.2, max: 2 } },
      references: ['14.3/implicit'],
    },
    {
      id: '14.3-E7',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Let $w=xy^2z^3+e^{xz}$. Find $\\dfrac{\\partial w}{\\partial z}$.`,
      hints: [`Freeze both $x$ and $y$.`],
      solutionSteps: [
        { do: `$\\frac{\\partial}{\\partial z}(xy^2z^3)=3xy^2z^2$.`, why: `$xy^2$ is a constant coefficient.` },
        { do: `$\\frac{\\partial}{\\partial z}e^{xz}=xe^{xz}$.`, why: `Chain rule, inner derivative $x$.` },
      ],
      commonMistakes: [`Forgetting the factor $x$ from the chain rule.`],
      finalAnswer: `$3xy^2z^2+xe^{xz}$`,
      check: { kind: 'expression', expected: '3x y^2 z^2 + x e^(x z)', variables: ['x', 'y', 'z'], domainHint: { min: -1.5, max: 1.5 } },
      references: ['14.3/more-variables'],
    },
    {
      id: '14.3-E8',
      difficulty: 'intermediate',
      type: 'multi-concept',
      statement: `Let $f(x,y)=x^3e^{2y}+y\\sin x$. Compute $f_{xy}$ (first $x$, then $y$), and confirm that $f_{yx}$ is the same.`,
      hints: [`$f_x=3x^2e^{2y}+y\\cos x$.`, `Now differentiate that with respect to $y$.`],
      solutionSteps: [
        { do: `$f_x=3x^2e^{2y}+y\\cos x$, so $f_{xy}=6x^2e^{2y}+\\cos x$.`, why: `In $f_x$, the factor $3x^2$ is constant in $y$ and $\\frac{d}{dy}e^{2y}=2e^{2y}$; $y\\cos x$ has $y$-derivative $\\cos x$.` },
        { do: `$f_y=2x^3e^{2y}+\\sin x$, so $f_{yx}=6x^2e^{2y}+\\cos x$.`, why: `Same result by the other route.` },
        { do: `Agreement is guaranteed by Clairaut's Theorem.`, why: `$f_{xy}$ and $f_{yx}$ are continuous on all of $\\mathbb R^2$, being built from polynomials, exponentials and cosines.` },
      ],
      commonMistakes: [`Differentiating $e^{2y}$ as $e^{2y}$ (missing the $2$).`, `Confusing $f_{xy}$ with $f_{xx}$.`],
      finalAnswer: `$f_{xy}=f_{yx}=6x^2e^{2y}+\\cos x$`,
      check: { kind: 'expression', expected: '6x^2 e^(2y) + cos(x)', variables: ['x', 'y'], domainHint: { min: -1.5, max: 1.5 } },
      references: ['14.3/higher-derivatives', '14.3/clairaut'],
    },
    {
      id: '14.3-E9',
      difficulty: 'intermediate',
      type: 'computational',
      statement: `Measurements of a smooth function give $g(1.8,3)=48.2$, $g(2.0,3)=50.2$, $g(2.2,3)=51.8$. Estimate $g_x(2,3)$ by averaging the forward and backward difference quotients.`,
      hints: [`Keep $y=3$ throughout.`, `Forward: $\\frac{g(2.2,3)-g(2,3)}{0.2}$; backward: $\\frac{g(2,3)-g(1.8,3)}{0.2}$.`],
      solutionSteps: [
        { do: `Forward quotient $=\\frac{1.6}{0.2}=8$; backward quotient $=\\frac{2.0}{0.2}=10$.`, why: `Each is a one-sided approximation to $g_x(2,3)$ by the limit definition.` },
        { do: `Average $=9$.`, why: `The average equals the central difference $\\frac{g(2.2,3)-g(1.8,3)}{0.4}$, usually more accurate.` },
      ],
      commonMistakes: [`Dividing by $0.4$ in the one-sided quotients.`, `Averaging function values instead of quotients.`],
      finalAnswer: `$g_x(2,3)\\approx9$`,
      check: { kind: 'number', expected: 9, tolerance: 0.05 },
      references: ['14.3/interpretation'],
    },
    {
      id: '14.3-E10',
      difficulty: 'intermediate',
      type: 'application',
      statement: `For $u(x,y)=\\ln(x^2+y^2)$, compute $u_{xx}$, and then verify that $u$ satisfies Laplace's equation $u_{xx}+u_{yy}=0$ on $\\mathbb R^2\\setminus\\{(0,0)\\}$. Enter $u_{xx}$.`,
      hints: [`$u_x=\\frac{2x}{x^2+y^2}$; use the quotient rule.`, `By the symmetry $x\\leftrightarrow y$, $u_{yy}$ is $u_{xx}$ with $x$ and $y$ swapped.`],
      solutionSteps: [
        { do: `$u_x=\\frac{2x}{x^2+y^2}$, $u_{xx}=\\frac{2(x^2+y^2)-2x\\cdot2x}{(x^2+y^2)^2}=\\frac{2(y^2-x^2)}{(x^2+y^2)^2}$.`, why: `Quotient rule with $y$ constant.` },
        { do: `$u_{yy}=\\frac{2(x^2-y^2)}{(x^2+y^2)^2}$.`, why: `Swap $x$ and $y$ (the function is symmetric).` },
        { do: `$u_{xx}+u_{yy}=0$.`, why: `The numerators are negatives of each other.` },
      ],
      commonMistakes: [`Dropping the inner factor $2x$ in $u_x$.`, `Sign error in the quotient rule numerator.`],
      finalAnswer: `$u_{xx}=\\dfrac{2(y^2-x^2)}{(x^2+y^2)^2}$, and $u$ is harmonic away from the origin.`,
      check: { kind: 'expression', expected: '2(y^2 - x^2)/(x^2 + y^2)^2', variables: ['x', 'y'], domainHint: { min: 0.3, max: 2 } },
      references: ['14.3/pdes'],
    },
    {
      id: '14.3-E11',
      difficulty: 'advanced',
      type: 'proof',
      statement: `Let $D$ be an open disk and suppose $f_x(x,y)=0$ at every point of $D$. Prove that on $D$, $f$ depends only on $y$: if $(x_1,y)$ and $(x_2,y)$ are in $D$, then $f(x_1,y)=f(x_2,y)$.`,
      hints: [`Freeze $y$ and consider $g(x)=f(x,y)$.`, `Why does the whole horizontal segment between the two points lie in $D$?`, `Apply the Mean Value Theorem to $g$.`],
      solutionSteps: [
        { do: `The segment from $(x_1,y)$ to $(x_2,y)$ lies in $D$.`, why: `A disk is convex: it contains the segment joining any two of its points.` },
        { do: `$g(x)=f(x,y)$ is differentiable on $[x_1,x_2]$ with $g'(x)=f_x(x,y)=0$.`, why: `Definition of the partial derivative; $f_x$ exists (and equals $0$) at every point of the segment.` },
        { do: `By the MVT, $g(x_2)-g(x_1)=g'(c)(x_2-x_1)=0$.`, why: `$g$ is differentiable, hence continuous, on the closed interval, so the MVT applies.` },
        { do: `Hence $f(x_1,y)=f(x_2,y)$.`, why: `That is $g(x_1)=g(x_2)$.` },
      ],
      commonMistakes: [
        `Integrating "$f_x=0$" to get $f=C$, a constant: the constant may depend on $y$.`,
        `Ignoring the domain: on a region that is not horizontally convex (e.g., a C-shape) the conclusion can fail.`,
      ],
      finalAnswer: `$f(x,y)=\\varphi(y)$ on $D$ for some function $\\varphi$.`,
      check: { kind: 'self' },
      references: ['14.3/definition', '14.3/clairaut'],
    },
    {
      id: '14.3-E12',
      difficulty: 'advanced',
      type: 'multi-concept',
      statement: `Find the constant $c$ for which there could exist a function $f$ with continuous second partials satisfying $f_x=2xy+cy^3$ and $f_y=x^2+3xy^2$. Then find one such $f$.`,
      hints: [`Clairaut: $(f_x)_y$ must equal $(f_y)_x$.`, `Once $c$ is known, integrate $f_x$ in $x$ and add a function of $y$.`],
      solutionSteps: [
        { do: `$(f_x)_y=2x+3cy^2$ and $(f_y)_x=2x+3y^2$.`, why: `Differentiate each given partial.` },
        { do: `Clairaut requires $2x+3cy^2=2x+3y^2$ for all $(x,y)$, so $c=1$.`, why: `With continuous second partials, $f_{xy}=f_{yx}$ everywhere.` },
        { do: `$f=\\int(2xy+y^3)\\,dx=x^2y+xy^3+\\varphi(y)$; then $f_y=x^2+3xy^2+\\varphi'(y)$ forces $\\varphi'=0$.`, why: `Integrating in $x$ leaves an arbitrary function of $y$ (Exercise 14.3-E11); match $f_y$.` },
      ],
      commonMistakes: [`Comparing $f_x$ with $f_y$ directly instead of their cross-derivatives.`, `Forgetting the arbitrary function of $y$ when integrating.`],
      finalAnswer: `$c=1$; e.g. $f=x^2y+xy^3$ (plus any constant).`,
      check: { kind: 'number', expected: 1, tolerance: 1e-6 },
      references: ['14.3/clairaut'],
    },
    {
      id: '14.3-E13',
      difficulty: 'advanced',
      type: 'application',
      statement: `Find the positive constant $c$ for which $u(x,t)=\\sin(3x)\\cos(6t)$ satisfies the wave equation $u_{tt}=c^2u_{xx}$.`,
      hints: [`Compute $u_{tt}$ and $u_{xx}$ as multiples of $u$.`],
      solutionSteps: [
        { do: `$u_{tt}=-36\\sin(3x)\\cos(6t)=-36u$.`, why: `Two $t$-derivatives of $\\cos6t$ give $-36\\cos6t$.` },
        { do: `$u_{xx}=-9u$.`, why: `Two $x$-derivatives of $\\sin3x$ give $-9\\sin3x$.` },
        { do: `$-36u=c^2(-9u)$ gives $c^2=4$, so $c=2$.`, why: `Must hold identically, and $u\\not\\equiv0$.` },
      ],
      commonMistakes: [`Answering $c=4$ (that is $c^2$).`, `Using first derivatives.`],
      finalAnswer: `$c=2$`,
      check: { kind: 'number', expected: 2, tolerance: 1e-6 },
      references: ['14.3/pdes'],
    },
    {
      id: '14.3-E14',
      difficulty: 'challenging',
      type: 'multi-concept',
      statement: `Let $f(x,y)=\\dfrac{x^3y}{x^2+y^2}$ for $(x,y)\\ne(0,0)$ and $f(0,0)=0$. Using the limit definition, compute $f_{yx}(0,0)-f_{xy}(0,0)$ (recall $f_{xy}=(f_x)_y$). Which hypothesis of Clairaut's Theorem must fail?`,
      hints: [
        `Find $f_x(0,y)$ for every $y$: compute $\\lim_{h\\to0}f(h,y)/h$.`,
        `Find $f_y(x,0)$ for every $x$: compute $\\lim_{k\\to0}f(x,k)/k$.`,
      ],
      solutionSteps: [
        { do: `For $y\\ne0$: $f_x(0,y)=\\lim_{h\\to0}\\frac{h^3y}{h(h^2+y^2)}=\\lim\\frac{h^2y}{h^2+y^2}=0$; also $f_x(0,0)=0$ since $f(h,0)=0$.`, why: `Definition of $f_x$ with $f(0,y)=0$.` },
        { do: `So $f_x(0,y)\\equiv0$ and $f_{xy}(0,0)=0$.`, why: `Derivative of the zero function.` },
        { do: `For $x\\ne0$: $f_y(x,0)=\\lim_{k\\to0}\\frac{x^3k}{k(x^2+k^2)}=x$; also $f_y(0,0)=0$. So $f_y(x,0)=x$ for all $x$.`, why: `Definition of $f_y$ with $f(x,0)=0$; the limit is found by substituting $k=0$ since the quotient is continuous there for $x\\ne0$.` },
        { do: `$f_{yx}(0,0)=1$, so $f_{yx}(0,0)-f_{xy}(0,0)=1$.`, why: `Derivative of $x$ is $1$.` },
        { do: `The mixed partials cannot both be continuous at $(0,0)$.`, why: `Otherwise Clairaut's Theorem would force them to be equal.` },
      ],
      commonMistakes: [
        `Computing $f_x$ by the quotient rule and then substituting $(0,0)$ — the formula is invalid at the origin.`,
        `Mixing up the order: $f_{xy}$ means $x$ first.`,
      ],
      finalAnswer: `$f_{xy}(0,0)=0$, $f_{yx}(0,0)=1$, difference $1$; continuity of the mixed partials at the origin fails.`,
      check: { kind: 'number', expected: 1, tolerance: 1e-6 },
      references: ['14.3/clairaut', '14.3/definition'],
    },
    {
      id: '14.3-E15',
      difficulty: 'challenging',
      type: 'proof',
      statement: `Suppose $P(L,K)>0$ for $L,K>0$ satisfies $\\dfrac{\\partial P}{\\partial L}=\\alpha\\dfrac{P}{L}$ and $\\dfrac{\\partial P}{\\partial K}=\\beta\\dfrac{P}{K}$. Prove that $P=b\\,L^{\\alpha}K^{\\beta}$ for some constant $b>0$, and show that $P(\\lambda L,\\lambda K)=\\lambda P(L,K)$ for all $\\lambda>0$ if and only if $\\alpha+\\beta=1$.`,
      hints: [
        `Consider $Q=P\\,L^{-\\alpha}K^{-\\beta}$ and compute $Q_L$ and $Q_K$.`,
        `A function with both partials zero on a convex open set is constant (use Exercise 14.3-E11 twice).`,
      ],
      solutionSteps: [
        { do: `$Q_L=P_LL^{-\\alpha}K^{-\\beta}-\\alpha PL^{-\\alpha-1}K^{-\\beta}=L^{-\\alpha}K^{-\\beta}\\left(P_L-\\alpha\\frac PL\\right)=0$.`, why: `Product rule in $L$ with $K$ frozen, then the first hypothesis.` },
        { do: `Similarly $Q_K=0$.`, why: `Same computation with the second hypothesis.` },
        { do: `$Q$ is constant on the open quadrant; call it $b$. Then $P=bL^{\\alpha}K^{\\beta}$ and $b>0$ since $P>0$.`, why: `The quadrant is convex; $Q_L=0$ makes $Q$ independent of $L$ (Exercise 14.3-E11), and then $Q_K=0$ makes it independent of $K$.` },
        { do: `$P(\\lambda L,\\lambda K)=\\lambda^{\\alpha+\\beta}P(L,K)$, which equals $\\lambda P$ for all $\\lambda>0$ iff $\\lambda^{\\alpha+\\beta-1}=1$ for all $\\lambda$, i.e. $\\alpha+\\beta=1$.`, why: `Substitute; take e.g. $\\lambda=2$ for the "only if" direction since $2^s=1$ forces $s=0$.` },
      ],
      commonMistakes: [
        `Solving the first ODE and treating its constant as a true constant rather than a function of $K$.`,
        `Concluding $\\alpha+\\beta=1$ from a single convenient $\\lambda=1$.`,
      ],
      finalAnswer: `$P=bL^{\\alpha}K^{\\beta}$; constant returns to scale $\\iff\\alpha+\\beta=1$.`,
      check: { kind: 'self' },
      references: ['14.3/cobb-douglas'],
    },
    {
      id: '14.3-E16',
      difficulty: 'challenging',
      type: 'application',
      statement: `A rod's temperature obeys $u_t=9\\,u_{xx}$. Find the constant $k$ for which $u(x,t)=e^{-kt}\\sin\\!\\left(\\dfrac{\\pi x}{2}\\right)$ is a solution, and give it to three decimal places. What does $k$ say about how fast the temperature profile decays?`,
      hints: [`$u_{xx}=-\\frac{\\pi^2}{4}u$.`, `$u_t=-ku$.`],
      solutionSteps: [
        { do: `$u_t=-ku$, $u_{xx}=-\\frac{\\pi^2}{4}u$.`, why: `One $t$-derivative of $e^{-kt}$; two $x$-derivatives of $\\sin(\\pi x/2)$, each bringing a factor $\\pi/2$.` },
        { do: `$-ku=9\\left(-\\frac{\\pi^2}{4}u\\right)$ gives $k=\\frac{9\\pi^2}{4}\\approx22.207$.`, why: `Must hold for all $(x,t)$ with $u\\not\\equiv0$.` },
        { do: `Larger $k$ means faster decay; it grows with the diffusivity $9$ and with the square of the spatial frequency $\\pi/2$.`, why: `Sharper (more wiggly) temperature profiles smooth out faster.` },
      ],
      commonMistakes: [`Using $\\pi/2$ instead of $(\\pi/2)^2$.`, `Forgetting the factor $9$.`],
      finalAnswer: `$k=\\dfrac{9\\pi^2}{4}\\approx22.207$`,
      check: { kind: 'number', expected: 22.2066, tolerance: 0.001 },
      references: ['14.3/pdes'],
    },
    {
      id: '14.3-E17',
      difficulty: 'intermediate',
      type: 'application',
      statement: `For the production function $P=10\\sqrt{L}\\sqrt{K}$, find the marginal productivity of labor when $L=16$ and $K=25$.`,
      hints: [`Use $P_L=\\alpha P/L$ with $\\alpha=\\tfrac12$, or differentiate directly.`],
      solutionSteps: [
        { do: `$P_L=5\\sqrt{K/L}$.`, why: `Differentiate $10L^{1/2}K^{1/2}$ in $L$ with $K$ constant.` },
        { do: `$P_L(16,25)=5\\cdot\\frac54=6.25$.`, why: `Substitute.` },
      ],
      commonMistakes: [`Computing $P_K$ instead ($=4$).`, `Forgetting the $\\tfrac12$ from the power rule.`],
      finalAnswer: `$6.25$ units of output per unit of labor`,
      check: { kind: 'number', expected: 6.25, tolerance: 1e-6 },
      references: ['14.3/cobb-douglas'],
    },
  ],
};
