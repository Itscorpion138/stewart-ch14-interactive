import type { Section } from '../../../types/content';

// Strings use String.raw so TeX backslashes are written once.
const r = String.raw;

export const section: Section = {
  id: '14.5',
  title: 'The Chain Rule',
  summary: r`When a quantity $z$ depends on several intermediate variables, each of which depends on further variables, a change at the bottom of the dependency chain reaches $z$ along every path at once. The multivariable chain rule says the rate of change of $z$ is the **sum over all paths** of the **product of the derivatives along each path**. It is proved from differentiability (the tangent-plane approximation of 14.4), it explains implicit differentiation, and it is the engine behind related-rates problems and changes of coordinates.`,
  prerequisites: [
    r`Single-variable chain rule: $\frac{d}{dt}f(g(t)) = f'(g(t))\,g'(t)$.`,
    r`Partial derivatives $f_x, f_y$ and how to compute them (14.3).`,
    r`Differentiability of $f(x,y)$ and the increment form $\Delta z = f_x\Delta x + f_y\Delta y + \varepsilon_1\Delta x + \varepsilon_2\Delta y$ with $\varepsilon_1,\varepsilon_2\to 0$ (14.4).`,
    r`Vector functions $\mathbf r(t)$ and their derivatives $\mathbf r'(t)$ (Chapter 13); the dot product (Chapter 12).`,
  ],
  objectives: [
    r`Explain why the one-variable chain rule cannot handle $z=f(x(t),y(t))$ and why the contributions of the paths add.`,
    r`State and prove Case 1 of the chain rule from the definition of differentiability, and explain what fails if $f$ only has partial derivatives.`,
    r`Use tree diagrams to write the chain rule for any number of intermediate and independent variables.`,
    r`Read $\frac{dz}{dt}$ as the dot product $\nabla f\cdot\mathbf r'(t)$.`,
    r`Derive $\frac{dy}{dx}=-F_x/F_y$ and $\frac{\partial z}{\partial x}=-F_x/F_z$, and state the Implicit Function Theorem that justifies them.`,
    r`Compute second derivatives through a chain without dropping terms, and apply the chain rule to polar coordinates and related rates.`,
  ],
  parts: [
    // ------------------------------------------------------------------
    {
      id: 'why-chain-rule',
      title: 'Why We Need a New Chain Rule',
      blocks: [
        { kind: 'p', text: r`Picture a drone flying over a hilly field. Its altitude above sea level is $z=f(x,y)$, where $(x,y)$ is its map position, and the position itself changes with time: $x=g(t)$, $y=h(t)$. How fast is the altitude changing, $\frac{dz}{dt}$? Time reaches the altitude through **two** channels at once: moving east–west changes $z$, and moving north–south changes $z$, simultaneously.` },
        { kind: 'p', text: r`The single-variable chain rule handles a single chain $t\to x\to z$. Here the dependency is a little network:` },
        { kind: 'math', tex: r`t \;\longrightarrow\; \begin{cases} x=g(t) \\ y=h(t)\end{cases} \;\longrightarrow\; z=f(x,y)` },
        { kind: 'p', text: r`We could of course substitute and get a one-variable function $z(t)=f(g(t),h(t))$. That works when we have formulas, but it hides the structure: it does not tell us how much of the change came from $x$ and how much from $y$, it is useless when $f$ is only known through measurements of $f_x$ and $f_y$, and it gives no general rule. The chain rule we develop answers the question structurally.` },
        { kind: 'why', title: 'Why "dependency propagation" is the right mental model', body: [
          { kind: 'p', text: r`Think of a small nudge $\Delta t$ entering at the bottom. It propagates upward: along the edge $t\to x$ it becomes $\Delta x\approx \frac{dx}{dt}\Delta t$, then along $x\to z$ it becomes $\frac{\partial z}{\partial x}\Delta x$. The same nudge simultaneously travels $t\to y\to z$. Near a point a differentiable function behaves like its linearization, and a linear function responds to two simultaneous small inputs with the **sum** of its two separate responses. So the paths contribute additively, and each contribution is a **product** of rates along its edges.` },
        ] },
        { kind: 'connection', title: 'Connection to single-variable calculus', body: [
          { kind: 'p', text: r`If $y$ does not actually depend on $t$ (so $\frac{dy}{dt}=0$), the second path contributes nothing and the formula collapses to $\frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}$, which is the familiar chain rule with $y$ held fixed. The new rule is a genuine extension, not a replacement.` },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'case-1',
      title: 'Case 1: One Independent Variable',
      blocks: [
        { kind: 'theorem', title: 'The Chain Rule (Case 1)', id: 'thm-chain-case1', body: [
          { kind: 'p', text: r`Suppose $z=f(x,y)$ is a **differentiable** function of $x$ and $y$, where $x=g(t)$ and $y=h(t)$ are both differentiable functions of $t$. Then $z$ is a differentiable function of $t$ and` },
          { kind: 'math', tex: r`\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt},`, label: '1' },
          { kind: 'p', text: r`where the partial derivatives are evaluated at $(g(t),h(t))$ and the ordinary derivatives at $t$.` },
        ] },
        { kind: 'p', text: r`Read the formula as "(how sensitive $z$ is to $x$) $\times$ (how fast $x$ moves) $+$ (how sensitive $z$ is to $y$) $\times$ (how fast $y$ moves)". Each term has units of $z$ per unit $t$, as a rate must.` },
        { kind: 'proof', of: 'The Chain Rule (Case 1)', theoremId: 'thm-chain-case1', assumptions: [
          r`$f$ is differentiable at $(a,b)=(g(t),h(t))$.`,
          r`$g$ and $h$ are differentiable at $t$.`,
        ], strategy: r`Differentiability of $f$ gives an exact formula for the change $\Delta z$ in terms of $\Delta x$ and $\Delta y$, with error terms that vanish. Divide that formula by $\Delta t$ to turn it into a difference quotient for $z(t)$, then let $\Delta t\to 0$ and check that every piece has a limit.`, steps: [
          { claim: r`Give $t$ an increment $\Delta t\neq 0$. Set $\Delta x=g(t+\Delta t)-g(t)$, $\Delta y=h(t+\Delta t)-h(t)$, and $\Delta z=f(a+\Delta x,b+\Delta y)-f(a,b)$.`, justification: r`These are the actual changes of the intermediate variables and of $z$ produced by the change in $t$. Note $\Delta z=z(t+\Delta t)-z(t)$ exactly, so $\Delta z/\Delta t$ is the difference quotient of $z$ as a function of $t$.` },
          { claim: r`$\Delta z=f_x(a,b)\,\Delta x+f_y(a,b)\,\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y$, where $\varepsilon_1,\varepsilon_2\to 0$ as $(\Delta x,\Delta y)\to(0,0)$.`, justification: r`This is precisely the definition of "$f$ is differentiable at $(a,b)$" from 14.4. (We may set $\varepsilon_1=\varepsilon_2=0$ when $(\Delta x,\Delta y)=(0,0)$, which keeps the identity true and makes $\varepsilon_i$ continuous functions of $(\Delta x,\Delta y)$ at the origin.)`, uses: ['Definition of differentiability'] },
          { claim: r`$\dfrac{\Delta z}{\Delta t}=f_x(a,b)\dfrac{\Delta x}{\Delta t}+f_y(a,b)\dfrac{\Delta y}{\Delta t}+\varepsilon_1\dfrac{\Delta x}{\Delta t}+\varepsilon_2\dfrac{\Delta y}{\Delta t}$.`, justification: r`Divide both sides of the identity by the nonzero number $\Delta t$; this is ordinary algebra.` },
          { claim: r`As $\Delta t\to 0$: $\dfrac{\Delta x}{\Delta t}\to \dfrac{dx}{dt}=g'(t)$ and $\dfrac{\Delta y}{\Delta t}\to \dfrac{dy}{dt}=h'(t)$.`, justification: r`These are the definitions of the derivatives of $g$ and $h$, which exist by hypothesis.`, uses: ['Definition of derivative'] },
          { claim: r`As $\Delta t\to 0$: $\Delta x\to 0$ and $\Delta y\to 0$.`, justification: r`A function differentiable at $t$ is continuous at $t$ (single-variable calculus: $g(t+\Delta t)-g(t)=\frac{g(t+\Delta t)-g(t)}{\Delta t}\cdot\Delta t\to g'(t)\cdot 0=0$). The same holds for $h$.`, uses: ['Differentiable implies continuous'] },
          { claim: r`As $\Delta t\to 0$: $\varepsilon_1\to 0$ and $\varepsilon_2\to 0$.`, justification: r`By the previous step $(\Delta x,\Delta y)\to(0,0)$, and $\varepsilon_1,\varepsilon_2$ tend to $0$ as $(\Delta x,\Delta y)\to(0,0)$ (and equal $0$ when $(\Delta x,\Delta y)=(0,0)$). This is a composition of limits: the inner quantity tends to the origin and the outer one is continuous there with value $0$. This is the step that **needs** differentiability of $f$, not just existence of $f_x,f_y$.`, uses: ['Limit of a composition'] },
          { claim: r`$\dfrac{dz}{dt}=\lim_{\Delta t\to 0}\dfrac{\Delta z}{\Delta t}=f_x(a,b)\,g'(t)+f_y(a,b)\,h'(t)+0\cdot g'(t)+0\cdot h'(t)$.`, justification: r`Apply the sum and product laws for limits to the expression of step 3, using the limits found in steps 4–6. Every limit on the right exists, so the limit on the left exists and equals the sum.`, uses: ['Limit laws'] },
        ], conclusion: r`$z(t)=f(g(t),h(t))$ is differentiable and $\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}$.`,
        ifAssumptionFails: r`If $f$ merely has partial derivatives, the increment formula of step 2 is unavailable, and the conclusion can be false. Take $f(x,y)=\dfrac{x^2y}{x^2+y^2}$ for $(x,y)\neq(0,0)$, $f(0,0)=0$. It is continuous, and $f(x,0)=0$, $f(0,y)=0$ give $f_x(0,0)=f_y(0,0)=0$. Along $x=t$, $y=t$ we get $z(t)=\frac{t^3}{2t^2}=\frac t2$ (also at $t=0$), so $\frac{dz}{dt}(0)=\frac12$. But formula (1) would predict $0\cdot1+0\cdot1=0$. The partial derivatives only see the two axis directions; along the diagonal the surface has a crease that no plane approximates, so $f$ is not differentiable at the origin and the chain rule does not apply.` },
        { kind: 'why', title: 'Why the hypothesis is "differentiable" and not "partials exist"', body: [
          { kind: 'p', text: r`The path $(g(t),h(t))$ usually approaches $(a,b)$ along a slanted direction, not along an axis. Partial derivatives only describe $f$ along the two axis directions. Differentiability says that a single plane approximates $f$ well in **every** direction simultaneously — exactly what is needed to control $\Delta z$ when $\Delta x$ and $\Delta y$ change together. In practice we check differentiability with the theorem from 14.4: if $f_x$ and $f_y$ exist near $(a,b)$ and are continuous at $(a,b)$, then $f$ is differentiable there.` },
        ] },
        { kind: 'why', title: 'Why the two contributions add', body: [
          { kind: 'p', text: r`Near $(a,b)$, $f(a+\Delta x,b+\Delta y)\approx f(a,b)+f_x\Delta x+f_y\Delta y$. The right side is **linear** in $(\Delta x,\Delta y)$: the response to moving in $x$ and $y$ together is the response to the $x$-move plus the response to the $y$-move. Any interaction between the two moves (terms like $\Delta x\,\Delta y$) is of second order and disappears after dividing by $\Delta t$ and letting $\Delta t\to 0$ — that is the content of the $\varepsilon$ terms going to $0$.` },
        ] },
        { kind: 'example', title: 'Altitude along a circular flight path', problem: [
          { kind: 'p', text: r`Let $z=x^2y+y^3$ with $x=\cos t$, $y=\sin t$. Find $\frac{dz}{dt}$ at $t=\frac{\pi}{4}$ using the chain rule, then confirm by direct substitution.` },
        ], steps: [
          { do: r`Check hypotheses: $f(x,y)=x^2y+y^3$ is a polynomial, so $f_x=2xy$ and $f_y=x^2+3y^2$ are continuous everywhere and $f$ is differentiable. $\cos t,\sin t$ are differentiable.`, why: r`Case 1 requires $f$ differentiable; continuous partials guarantee it (14.4).` },
          { do: r`Write formula (1): $\frac{dz}{dt}=2xy\cdot(-\sin t)+(x^2+3y^2)\cos t$.`, why: r`Multiply each partial by the speed of its own intermediate variable: $\frac{dx}{dt}=-\sin t$, $\frac{dy}{dt}=\cos t$.` },
          { do: r`At $t=\frac\pi4$: $x=y=\frac{\sqrt2}{2}$, so $f_x=1$, $f_y=\frac12+\frac32=2$, $\frac{dx}{dt}=-\frac{\sqrt2}{2}$, $\frac{dy}{dt}=\frac{\sqrt2}{2}$.`, why: r`Partials are evaluated at the point $(x(t),y(t))$ that the path occupies at that time, not at $t$ itself.` },
          { do: r`$\frac{dz}{dt}=1\cdot(-\frac{\sqrt2}{2})+2\cdot\frac{\sqrt2}{2}=\frac{\sqrt2}{2}$.`, why: r`The $x$-path contributes $-\frac{\sqrt2}{2}$ (moving west lowers $z$ here), the $y$-path contributes $+\sqrt2$; their sum is the net rate.` },
          { do: r`Direct check: $z(t)=\cos^2t\sin t+\sin^3t=\sin t(\cos^2t+\sin^2t)=\sin t$, so $z'(\frac\pi4)=\cos\frac\pi4=\frac{\sqrt2}{2}$.`, why: r`Substitution is a valid independent check here because we have explicit formulas.` },
        ], answer: r`$\left.\frac{dz}{dt}\right|_{t=\pi/4}=\frac{\sqrt2}{2}$.`, takeaway: r`The chain rule also tells us the split: $-\frac{\sqrt2}{2}$ from the $x$-path and $+\sqrt2$ from the $y$-path, information that substitution throws away.` },
        { kind: 'viz', viz: { id: 'chain-rule', caption: r`The dependency graph for $z=x^2y+y^3$, $x=\cos t$, $y=\sin t$. Drag $t$ and watch the two path contributions $f_x\,x'(t)$ and $f_y\,y'(t)$. Notice that they often have opposite signs, yet their sum always equals $\cos t$, because on this circle $z=\sin t$. Try $t=0$: the $x$-path contributes nothing since $f_x=2xy=0$ there.`, config: { f: 'x^2 y + y^3', x_t: 'cos(t)', y_t: 'sin(t)', t0: 0.785 } } },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'case-2',
      title: 'Case 2: Two Independent Variables',
      blocks: [
        { kind: 'p', text: r`Now let the intermediate variables depend on two independent variables: $x=g(s,t)$, $y=h(s,t)$. Then $z=f(g(s,t),h(s,t))$ is a function of $s$ and $t$, and we want $\frac{\partial z}{\partial s}$ and $\frac{\partial z}{\partial t}$.` },
        { kind: 'theorem', title: 'The Chain Rule (Case 2)', id: 'thm-chain-case2', body: [
          { kind: 'p', text: r`Suppose $z=f(x,y)$ is differentiable, and $x=g(s,t)$, $y=h(s,t)$ have first-order partial derivatives. Then` },
          { kind: 'math', tex: r`\frac{\partial z}{\partial s}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial s},\qquad \frac{\partial z}{\partial t}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial t}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial t}.`, label: '2' },
        ] },
        { kind: 'why', title: 'Why Case 2 needs no new proof', body: [
          { kind: 'p', text: r`A partial derivative $\frac{\partial z}{\partial s}$ is an ordinary derivative in $s$ with $t$ frozen. Freezing $t=t_0$ turns $x=g(s,t_0)$ and $y=h(s,t_0)$ into functions of the single variable $s$, differentiable in $s$ because $\partial g/\partial s$, $\partial h/\partial s$ exist. Case 1, with $s$ in the role of $t$, gives the first formula; freezing $s$ gives the second.` },
        ] },
        { kind: 'example', title: 'A Case 2 computation', problem: [
          { kind: 'p', text: r`Let $z=e^x\cos y$ with $x=st$ and $y=s^2+t^2$. Find $\frac{\partial z}{\partial s}$ and $\frac{\partial z}{\partial t}$, and evaluate them at $(s,t)=(1,0)$.` },
        ], steps: [
          { do: r`Outer partials: $\frac{\partial z}{\partial x}=e^x\cos y$, $\frac{\partial z}{\partial y}=-e^x\sin y$. They are continuous, so $f$ is differentiable.`, why: r`Continuous partials $\Rightarrow$ differentiable (14.4), the hypothesis of Case 2.` },
          { do: r`Inner partials: $\frac{\partial x}{\partial s}=t$, $\frac{\partial x}{\partial t}=s$, $\frac{\partial y}{\partial s}=2s$, $\frac{\partial y}{\partial t}=2t$.`, why: r`Each is an ordinary partial derivative of a polynomial.` },
          { do: r`$\frac{\partial z}{\partial s}=e^x\cos y\cdot t-e^x\sin y\cdot 2s=e^{st}\left(t\cos(s^2+t^2)-2s\sin(s^2+t^2)\right)$.`, why: r`Formula (2): one term per intermediate variable; then substitute $x,y$ in terms of $s,t$ so the answer is a function of the independent variables only.` },
          { do: r`$\frac{\partial z}{\partial t}=e^{st}\left(s\cos(s^2+t^2)-2t\sin(s^2+t^2)\right)$.`, why: r`Same structure with $t$-derivatives on the inner edges.` },
          { do: r`At $(1,0)$: $x=0$, $y=1$, so $\frac{\partial z}{\partial s}=0\cdot\cos1-2\sin1=-2\sin1$ and $\frac{\partial z}{\partial t}=1\cdot\cos 1-0=\cos 1$.`, why: r`Evaluate outer partials at $(x,y)=(0,1)$ and inner partials at $(s,t)=(1,0)$.` },
        ], answer: r`$\frac{\partial z}{\partial s}(1,0)=-2\sin 1\approx-1.683$, $\frac{\partial z}{\partial t}(1,0)=\cos1\approx0.540$.`, takeaway: r`At $(1,0)$ an $s$-change moves only $y$ (since $\partial x/\partial s=t=0$), and a $t$-change moves only $x$ — the tree tells us which paths are "switched off" at a given point.` },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'general-version',
      title: 'The General Version and Tree Diagrams',
      blocks: [
        { kind: 'p', text: r`Real dependency structures can have many layers and branches. A **tree diagram** keeps the bookkeeping honest: put the dependent variable at the top, the intermediate variables in the middle, the independent variables at the bottom, and label every edge with the derivative of the upper variable with respect to the lower one.` },
        { kind: 'math', tex: r`\begin{array}{ccccc} & & w & & \\ & \swarrow & \downarrow & \searrow & \\ x & & y & & z \\ \downarrow\ \searrow & & \downarrow\ \searrow & & \downarrow\ \searrow \\ u\quad v & & u\quad v & & u\quad v \end{array}` },
        { kind: 'theorem', title: 'The Chain Rule (General Version)', id: 'thm-chain-general', body: [
          { kind: 'p', text: r`Suppose $u$ is a differentiable function of $x_1,\dots,x_n$, and each $x_j$ is a function of $t_1,\dots,t_m$ with all first partial derivatives. Then for each $i=1,\dots,m$,` },
          { kind: 'math', tex: r`\frac{\partial u}{\partial t_i}=\sum_{j=1}^{n}\frac{\partial u}{\partial x_j}\frac{\partial x_j}{\partial t_i}=\frac{\partial u}{\partial x_1}\frac{\partial x_1}{\partial t_i}+\cdots+\frac{\partial u}{\partial x_n}\frac{\partial x_n}{\partial t_i}.`, label: '3' },
        ] },
        { kind: 'note', title: 'The tree-diagram recipe', body: [
          { kind: 'list', ordered: true, items: [
            r`Find every path from the top variable down to the independent variable you are differentiating with respect to.`,
            r`Along each path, multiply the edge derivatives.`,
            r`Add the products over all paths.`,
          ] },
          { kind: 'p', text: r`The proof is the same as Case 1 with $n$ error terms $\varepsilon_1\Delta x_1+\cdots+\varepsilon_n\Delta x_n$ in place of two; freezing all but one $t_i$ reduces it to that case. With more than two layers, apply the rule repeatedly, which is the same as multiplying along longer paths.` },
        ] },
        { kind: 'example', title: 'Three intermediate variables', problem: [
          { kind: 'p', text: r`Let $w=xy+yz^2$ where $x=uv$, $y=u-v$, $z=u^2v$. Find $\frac{\partial w}{\partial u}$ and $\frac{\partial w}{\partial v}$ at $(u,v)=(1,2)$.` },
        ], steps: [
          { do: r`Locate the point: $x=2$, $y=-1$, $z=2$.`, why: r`The outer partials must be evaluated at the $(x,y,z)$ the inputs produce.` },
          { do: r`Top edges: $w_x=y=-1$, $w_y=x+z^2=6$, $w_z=2yz=-4$.`, why: r`Partial derivatives of the polynomial $w$, evaluated at $(2,-1,2)$; continuous partials make $w$ differentiable.` },
          { do: r`Bottom edges in $u$: $x_u=v=2$, $y_u=1$, $z_u=2uv=4$. In $v$: $x_v=u=1$, $y_v=-1$, $z_v=u^2=1$.`, why: r`Partial derivatives of the inner functions at $(1,2)$.` },
          { do: r`Three paths to $u$: $\frac{\partial w}{\partial u}=(-1)(2)+(6)(1)+(-4)(4)=-12$.`, why: r`General chain rule (3): product along each path $w\to x\to u$, $w\to y\to u$, $w\to z\to u$, then sum.` },
          { do: r`Three paths to $v$: $\frac{\partial w}{\partial v}=(-1)(1)+(6)(-1)+(-4)(1)=-11$.`, why: r`Same paths, ending at $v$ instead of $u$.` },
        ], answer: r`$\frac{\partial w}{\partial u}(1,2)=-12$, $\frac{\partial w}{\partial v}(1,2)=-11$.`, takeaway: r`Number of terms = number of paths. Missing a path (for example forgetting that $y$ depends on $v$) is the most common error.` },
        { kind: 'viz', viz: { id: 'chain-rule', caption: r`Here $z=e^x\cos y$ with $x=t$, $y=t^2$. Slide $t$ from $0$ to about $1.5$ and compare the bars for the two paths. Near $t\approx1.25$ the curve crosses $y=\pi/2$, where $\cos y=0$: the $x$-path contribution vanishes and the whole rate comes from the $y$-path. Try editing $y(t)$ to a constant and observe that its path disappears.`, config: { f: 'exp(x) cos(y)', x_t: 't', y_t: 't^2', t0: 0.5 } } },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'gradient-form',
      title: 'Geometric Meaning: a Dot Product',
      blocks: [
        { kind: 'p', text: r`Formula (1) is a sum of products of matching components, i.e. a dot product. Write $\mathbf r(t)=\langle x(t),y(t)\rangle$ for the path and collect the partials into the vector $\langle f_x,f_y\rangle$, which in 14.6 will be named the **gradient** $\nabla f$:` },
        { kind: 'math', tex: r`\frac{dz}{dt}=\langle f_x,f_y\rangle\cdot\langle x'(t),y'(t)\rangle=\nabla f(\mathbf r(t))\cdot\mathbf r'(t).` },
        { kind: 'p', text: r`Geometrically: $\mathbf r'(t)$ is the velocity of the moving point in the $xy$-plane (Chapter 13), and $\nabla f$ records how steeply $f$ rises in each coordinate direction. The rate of change of $f$ felt by the traveller is the component of the "steepness vector" along the velocity, scaled by the speed. In particular, $\frac{dz}{dt}=0$ whenever the velocity is perpendicular to $\nabla f$ — which is what happens when the path runs along a level curve of $f$.` },
        { kind: 'connection', title: 'Forward to 14.6', body: [
          { kind: 'p', text: r`If the point moves along a straight line at unit speed in direction $\mathbf u$, then $\mathbf r'(t)=\mathbf u$ and the chain rule gives $\frac{dz}{dt}=\nabla f\cdot\mathbf u$. This is exactly the directional derivative $D_{\mathbf u}f$ of the next section; the chain rule is the reason that formula holds.` },
        ] },
        { kind: 'connection', title: 'Matrix form (for later courses)', body: [
          { kind: 'p', text: r`In Case 2 the four inner partials form a $2\times2$ matrix, and formula (2) says the row vector $[z_s\;\; z_t]$ equals $[z_x\;\; z_y]$ times that matrix. "Derivative of a composition = product of derivative matrices" is the form the chain rule takes in advanced calculus.` },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'implicit-differentiation',
      title: 'Implicit Differentiation',
      blocks: [
        { kind: 'p', text: r`In single-variable calculus we differentiated equations like $x^3+y^3=4xy$ "implicitly", treating $y$ as a function of $x$. The chain rule turns that technique into a formula and, more importantly, tells us **when** it is legitimate.` },
        { kind: 'heading', text: 'Curves: $F(x,y)=0$' },
        { kind: 'p', text: r`Suppose the equation $F(x,y)=0$ defines $y$ as a differentiable function $y=y(x)$ near some point, so $F(x,y(x))=0$ for all $x$ in an interval. Apply Case 1 with $x$ playing the role of $t$ (both intermediate variables are $x$ itself and $y(x)$):` },
        { kind: 'math', tex: r`0=\frac{d}{dx}F(x,y(x))=\frac{\partial F}{\partial x}\frac{dx}{dx}+\frac{\partial F}{\partial y}\frac{dy}{dx}=F_x+F_y\frac{dy}{dx}.` },
        { kind: 'math', tex: r`\frac{dy}{dx}=-\frac{F_x}{F_y}\qquad (F_y\neq 0).`, label: '4' },
        { kind: 'why', title: 'Why each step is valid, and why $F_y\neq0$ is needed', body: [
          { kind: 'list', items: [
            r`The left side is $0$ for every $x$ in the interval, so its derivative is $0$.`,
            r`The chain rule applies because $F$ is assumed differentiable and $x\mapsto x$, $x\mapsto y(x)$ are differentiable.`,
            r`Dividing by $F_y$ requires $F_y\neq0$. Geometrically, $F_y=0$ (with $F_x\neq0$) means the tangent line to the curve is vertical: think of the circle $x^2+y^2=1$ at $(1,0)$, where $F_y=2y=0$. Near that point the circle is **not** the graph of any function $y(x)$ — each $x<1$ has two $y$-values and each $x>1$ has none. So the assumption "$y$ is a function of $x$" itself breaks down.`,
          ] },
        ] },
        { kind: 'theorem', title: 'Implicit Function Theorem (two variables)', id: 'thm-ift', body: [
          { kind: 'p', text: r`Let $F$ be defined on a disk containing $(a,b)$, with $F(a,b)=0$, $F_y(a,b)\neq0$, and $F_x,F_y$ continuous on the disk. Then near $(a,b)$ the equation $F(x,y)=0$ defines $y$ as a function of $x$: there is a unique differentiable $y=y(x)$ on an interval around $a$ with $y(a)=b$ and $F(x,y(x))=0$, and its derivative is given by (4).` },
        ] },
        { kind: 'note', title: 'About the proof', body: [
          { kind: 'p', text: r`The full proof belongs to advanced calculus and is not given here. The idea: if, say, $F_y(a,b)>0$, continuity keeps $F_y>0$ on a small box, so for each fixed $x$ the function $y\mapsto F(x,y)$ is strictly increasing there. Since $F(a,b)=0$, it is negative slightly below $b$ and positive slightly above; by continuity this persists for $x$ near $a$, and the Intermediate Value Theorem plus monotonicity give exactly one $y$ with $F(x,y)=0$. Showing that this $y(x)$ is differentiable takes more work. Note what the theorem does **not** say: it gives no formula for $y(x)$, only its existence and its slope.` },
        ] },
        { kind: 'example', title: 'Slope of an implicit curve', problem: [
          { kind: 'p', text: r`The curve $e^y+xy=e$ passes through $(0,1)$. Find $\frac{dy}{dx}$ there, and say why the curve is the graph of a function near that point.` },
        ], steps: [
          { do: r`Set $F(x,y)=e^y+xy-e$. Check $F(0,1)=e+0-e=0$.`, why: r`Formula (4) applies to equations written as $F=0$, and the point must lie on the curve.` },
          { do: r`$F_x=y$, $F_y=e^y+x$. At $(0,1)$: $F_x=1$, $F_y=e\neq0$.`, why: r`Both partials are continuous and $F_y\neq0$, so the Implicit Function Theorem guarantees a differentiable $y(x)$ near $x=0$ with $y(0)=1$.` },
          { do: r`$\frac{dy}{dx}=-\frac{F_x}{F_y}=-\frac{y}{e^y+x}$, so at $(0,1)$ the slope is $-\frac1e$.`, why: r`Formula (4), derived from the chain rule.` },
        ], answer: r`$\left.\frac{dy}{dx}\right|_{(0,1)}=-\frac1e\approx-0.368$.`, takeaway: r`We never solved for $y$ — and here we cannot in elementary terms. The chain rule extracts the slope anyway.` },
        { kind: 'viz', viz: { id: 'level-curves', caption: r`Contours of $F(x,y)=e^y+xy$; the curve of the example is the level $F=e\approx2.718$. Drag the point to $(0,1)$ and observe the tangent direction of the level curve: slope $-1/e$, slightly downhill. Then look for points on that level where the curve turns vertical — those are exactly where $F_y=e^y+x=0$, and there $y$ stops being a function of $x$.`, config: { f: 'exp(y) + x y', a: 0, b: 1, range: 3 } } },
        { kind: 'heading', text: 'Surfaces: $F(x,y,z)=0$' },
        { kind: 'p', text: r`If $F(x,y,z)=0$ defines $z$ implicitly as a differentiable function $z=z(x,y)$, then $F(x,y,z(x,y))=0$ for all $(x,y)$ near the point. Differentiate with respect to $x$ (holding $y$ fixed) using the general chain rule with intermediate variables $x,y,z$: the edge derivatives are $\frac{\partial x}{\partial x}=1$, $\frac{\partial y}{\partial x}=0$, $\frac{\partial z}{\partial x}$, so` },
        { kind: 'math', tex: r`F_x\cdot1+F_y\cdot0+F_z\frac{\partial z}{\partial x}=0\;\Longrightarrow\;\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad\text{and likewise}\qquad\frac{\partial z}{\partial y}=-\frac{F_y}{F_z}.`, label: '5' },
        { kind: 'p', text: r`The three-variable Implicit Function Theorem says this is legitimate when $F(a,b,c)=0$, $F_z(a,b,c)\neq0$ and $F_x,F_y,F_z$ are continuous near $(a,b,c)$: then the surface is, locally, the graph of a differentiable $z(x,y)$. When $F_z=0$ the surface has a "vertical" tangent plane and need not be a graph over the $xy$-plane.` },
        { kind: 'example', title: 'Partial derivatives on an implicit surface', problem: [
          { kind: 'p', text: r`The surface $x^2z+yz^3+xy=3$ contains $(1,1,1)$. Find $\frac{\partial z}{\partial x}$ and $\frac{\partial z}{\partial y}$ there.` },
        ], steps: [
          { do: r`$F=x^2z+yz^3+xy-3$, $F(1,1,1)=0$. $F_x=2xz+y=3$, $F_y=z^3+x=2$, $F_z=x^2+3yz^2=4$ at $(1,1,1)$.`, why: r`Polynomial partials are continuous; $F_z=4\neq0$ so $z(x,y)$ exists and is differentiable near $(1,1)$.` },
          { do: r`$\frac{\partial z}{\partial x}=-\frac34$, $\frac{\partial z}{\partial y}=-\frac24=-\frac12$.`, why: r`Formula (5).` },
        ], answer: r`$z_x(1,1)=-\frac34$, $z_y(1,1)=-\frac12$.`, takeaway: r`Keep the minus sign: it comes from moving $F_x$ to the other side of $F_x+F_z z_x=0$.` },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'second-derivatives',
      title: 'Second Derivatives Through a Chain',
      blocks: [
        { kind: 'p', text: r`Finding $\frac{\partial^2 z}{\partial t^2}$ means differentiating the formula for $\frac{\partial z}{\partial t}$ again. The trap: the partial derivatives $f_x$ and $f_y$ are themselves functions of $x$ and $y$, which depend on $s$ and $t$. So $f_x$ is a composite function too and must be differentiated **with the chain rule**, not treated as a constant.` },
        { kind: 'example', title: 'A second derivative done carefully', problem: [
          { kind: 'p', text: r`Let $z=f(x,y)$ have continuous second partials, with $x=s^2+t$ and $y=st$. Express $\frac{\partial^2 z}{\partial t^2}$ in terms of the partials of $f$.` },
        ], steps: [
          { do: r`First derivative: $\frac{\partial z}{\partial t}=f_x\cdot\frac{\partial x}{\partial t}+f_y\cdot\frac{\partial y}{\partial t}=f_x+s\,f_y$.`, why: r`Case 2 with $\frac{\partial x}{\partial t}=1$, $\frac{\partial y}{\partial t}=s$.` },
          { do: r`Differentiate again in $t$: $\frac{\partial^2 z}{\partial t^2}=\frac{\partial}{\partial t}(f_x)+s\,\frac{\partial}{\partial t}(f_y)$.`, why: r`Sum rule; $s$ is constant when differentiating in $t$, so it factors out (product rule with a constant factor).` },
          { do: r`$\frac{\partial}{\partial t}(f_x)=f_{xx}\cdot1+f_{xy}\cdot s$ and $\frac{\partial}{\partial t}(f_y)=f_{yx}\cdot1+f_{yy}\cdot s$.`, why: r`$f_x$ is a function of $(x,y)$, which depend on $t$: apply the chain rule to $f_x$ with the same tree as for $f$. Continuity of second partials makes $f_x,f_y$ differentiable.` },
          { do: r`Combine: $\frac{\partial^2 z}{\partial t^2}=f_{xx}+s f_{xy}+s f_{yx}+s^2f_{yy}=f_{xx}+2s\,f_{xy}+s^2 f_{yy}$.`, why: r`Clairaut's Theorem (14.3) gives $f_{xy}=f_{yx}$ because the second partials are continuous.` },
        ], answer: r`$\dfrac{\partial^2 z}{\partial t^2}=f_{xx}+2s\,f_{xy}+s^2f_{yy}$, with the partials of $f$ evaluated at $(s^2+t,\,st)$.`, takeaway: r`The tempting wrong answer $f_{xx}+s^2f_{yy}$ (or just $f_{xx}+s f_{yy}$) comes from differentiating $f_x$ only "in $x$". Every partial of $f$ inherits the full dependency tree.` },
        { kind: 'warning', title: 'When the inner functions are nonlinear', body: [
          { kind: 'p', text: r`If an inner partial depends on the variable you differentiate (for example $\frac{\partial x}{\partial s}=2s$), the product rule creates an extra term: $\frac{\partial}{\partial s}\left(f_x\cdot 2s\right)=2f_x+2s\,\frac{\partial}{\partial s}(f_x)$. Forgetting the $2f_x$ term is the second classic error.` },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'polar-coordinates',
      title: 'Changing to Polar Coordinates',
      blocks: [
        { kind: 'p', text: r`A function given in Cartesian form, $u=f(x,y)$, can be studied in polar coordinates through $x=r\cos\theta$, $y=r\sin\theta$. Case 2 with $(s,t)=(r,\theta)$ gives` },
        { kind: 'math', tex: r`\frac{\partial u}{\partial r}=f_x\cos\theta+f_y\sin\theta,\qquad \frac{\partial u}{\partial \theta}=-f_x\,r\sin\theta+f_y\,r\cos\theta.` },
        { kind: 'p', text: r`Interpretation: $\frac{\partial u}{\partial r}$ is the rate of change moving radially outward at unit speed (direction $\langle\cos\theta,\sin\theta\rangle$), and $\frac{\partial u}{\partial\theta}$ is the rate as we sweep around the circle of radius $r$, whose velocity $\langle -r\sin\theta,r\cos\theta\rangle$ has speed $r$. That explains the factor $r$ and why $\frac1r\frac{\partial u}{\partial\theta}$ is the "per unit length" angular rate.` },
        { kind: 'example', title: 'Polar rates for $u=x^2y$', problem: [
          { kind: 'p', text: r`For $u=x^2y$, find $\frac{\partial u}{\partial r}$ and $\frac{\partial u}{\partial\theta}$ at $r=2$, $\theta=\frac\pi6$, and verify that $\left(\frac{\partial u}{\partial r}\right)^2+\frac1{r^2}\left(\frac{\partial u}{\partial\theta}\right)^2=f_x^2+f_y^2$ there.` },
        ], steps: [
          { do: r`The point is $x=2\cos\frac\pi6=\sqrt3$, $y=2\sin\frac\pi6=1$. There $f_x=2xy=2\sqrt3$, $f_y=x^2=3$.`, why: r`Evaluate the Cartesian partials at the Cartesian location of the polar point.` },
          { do: r`$\frac{\partial u}{\partial r}=2\sqrt3\cdot\frac{\sqrt3}{2}+3\cdot\frac12=3+\frac32=\frac92$.`, why: r`Polar formula for $u_r$ with $\cos\frac\pi6=\frac{\sqrt3}2$, $\sin\frac\pi6=\frac12$.` },
          { do: r`$\frac{\partial u}{\partial\theta}=-2\sqrt3\cdot2\cdot\frac12+3\cdot2\cdot\frac{\sqrt3}2=-2\sqrt3+3\sqrt3=\sqrt3$.`, why: r`Polar formula for $u_\theta$ with $r=2$.` },
          { do: r`$\left(\frac92\right)^2+\frac14(\sqrt3)^2=\frac{81}4+\frac34=21$ and $f_x^2+f_y^2=12+9=21$.`, why: r`Both sides measure the squared length of the same vector: $u_r$ and $\frac1r u_\theta$ are its components in the orthonormal polar directions, while $f_x,f_y$ are its components in the $x,y$ directions. Length does not depend on the orthonormal frame.` },
        ], answer: r`$u_r=\frac92$, $u_\theta=\sqrt3$, and both sides of the identity equal $21$.` },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'applications',
      title: 'Applications: Related Rates',
      blocks: [
        { kind: 'p', text: r`Whenever a quantity depends on several others that are all changing in time, Case 1 is the related-rates formula. It replaces "differentiate both sides" with a systematic sum over the variables that change.` },
        { kind: 'example', title: 'Pressure of a gas being heated and expanded', problem: [
          { kind: 'p', text: r`One mole of an ideal gas obeys $P=\frac{8.31\,T}{V}$, with $P$ in kilopascals, $T$ in kelvins and $V$ in liters. At a certain instant $T=300$ K and rises at $0.2$ K/s, while $V=50$ L and increases at $0.15$ L/s. Is the pressure rising or falling, and how fast?` },
        ], steps: [
          { do: r`$P=f(T,V)$ with $f_T=\frac{8.31}{V}$, $f_V=-\frac{8.31\,T}{V^2}$.`, why: r`$f$ has continuous partials for $V>0$, so it is differentiable and Case 1 applies with time as the independent variable.` },
          { do: r`$\frac{dP}{dt}=\frac{8.31}{V}\frac{dT}{dt}-\frac{8.31T}{V^2}\frac{dV}{dt}$.`, why: r`Formula (1): heating raises pressure, expansion lowers it; each effect is a separate path.` },
          { do: r`Substitute: $\frac{dP}{dt}=8.31\left(\frac{0.2}{50}-\frac{300(0.15)}{2500}\right)=8.31(0.004-0.018)=-0.11634$.`, why: r`All values are for the same instant.` },
        ], answer: r`$\frac{dP}{dt}\approx-0.116$ kPa/s: the pressure is falling, because the expansion effect ($\approx-0.150$ kPa/s) outweighs the heating effect ($\approx+0.033$ kPa/s).`, takeaway: r`The individual path contributions explain *why* the net rate has the sign it has — something a single final number cannot.` },
        { kind: 'viz', viz: { id: 'chain-rule', caption: r`A dimensionless version of a competing-effects problem: $z=x/y$ (like $P\propto T/V$) with $x=1+0.2t$ and $y=1+0.6t$. Move $t$ and watch the positive $x$-path and the negative $y$-path. The $y$-path dominates for all $t\ge0$, so $z$ decreases; try changing $x(t)$ to $1+t$ to make heating win.`, config: { f: 'x/y', x_t: '1 + 0.2 t', y_t: '1 + 0.6 t', t0: 0 } } },
        { kind: 'note', title: 'Other places the chain rule does the work', body: [
          { kind: 'list', items: [
            r`Changes of coordinates in physics (polar, cylindrical, spherical) and rewriting PDEs such as Laplace's equation in new variables.`,
            r`Thermodynamic identities, where implicit differentiation of an equation of state links measurable rates.`,
            r`Backpropagation in machine learning: a loss depends on parameters through many layers, and the gradient is computed by multiplying along edges and summing over paths — exactly the tree-diagram rule.`,
          ] },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'common-mistakes',
      title: 'Common Mistakes',
      blocks: [
        { kind: 'warning', title: 'Missing a path', body: [
          { kind: 'p', text: r`Draw the tree. Each intermediate variable that depends on the independent variable contributes one term. If $y$ depends on both $s$ and $t$, it appears in both $\frac{\partial z}{\partial s}$ and $\frac{\partial z}{\partial t}$.` },
        ] },
        { kind: 'warning', title: 'Evaluating at the wrong point', body: [
          { kind: 'p', text: r`Outer partials ($f_x$, $f_y$) are evaluated at the point $(x,y)$ the inner functions produce, not at the values of $s,t$. Plugging $(s,t)$ into $f_x$ is a type error.` },
        ] },
        { kind: 'warning', title: 'Cancelling the ∂’s', body: [
          { kind: 'p', text: r`$\frac{\partial z}{\partial x}\frac{\partial x}{\partial t}$ is not "$\frac{\partial z}{\partial t}$ with $\partial x$ cancelled". If it were, Case 1 would read $\frac{dz}{dt}=\frac{dz}{dt}+\frac{dz}{dt}$. Each partial holds a different set of variables fixed, so the symbols do not cancel.` },
        ] },
        { kind: 'warning', title: 'Using the formula without differentiability', body: [
          { kind: 'p', text: r`Existence of $f_x,f_y$ is not enough (see the counterexample after the Case 1 proof). Check continuity of the partials, or differentiability directly, at the point in question.` },
        ] },
        { kind: 'warning', title: 'Sign and denominator in implicit differentiation', body: [
          { kind: 'p', text: r`It is $-F_x/F_y$, with a minus sign, and it is meaningless where $F_y=0$. For surfaces, the denominator is always the partial with respect to the variable being solved for ($F_z$ when finding $z_x$).` },
        ] },
        { kind: 'warning', title: 'Treating $f_x$ as constant in second derivatives', body: [
          { kind: 'p', text: r`$f_x$ depends on $(x,y)$, hence on $(s,t)$; differentiating it requires another application of the chain rule.` },
        ] },
      ],
    },
    // ------------------------------------------------------------------
    {
      id: 'connections',
      title: 'Connections',
      blocks: [
        { kind: 'connection', title: 'Backward: 14.4 differentiability', body: [
          { kind: 'p', text: r`The chain rule is the first payoff of the careful definition of differentiability: the $\varepsilon_1\Delta x+\varepsilon_2\Delta y$ form is exactly what the proof divides by $\Delta t$.` },
        ] },
        { kind: 'connection', title: 'Backward: Chapter 13 curves', body: [
          { kind: 'p', text: r`Case 1 studies a function restricted to a parametric curve $\mathbf r(t)$; the velocity $\mathbf r'(t)$ appears in the dot-product form.` },
        ] },
        { kind: 'connection', title: 'Forward: 14.6 and 14.8', body: [
          { kind: 'p', text: r`Directional derivatives $D_{\mathbf u}f=\nabla f\cdot\mathbf u$ and the fact that $\nabla f$ is perpendicular to level curves (because $\frac{d}{dt}f(\mathbf r(t))=0$ along a level curve) are immediate consequences. Lagrange multipliers in 14.8 rest on the same perpendicularity, and the tangent plane to a level surface $F(x,y,z)=k$ uses formula (5).` },
        ] },
      ],
    },
  ],
  // ====================================================================
  exercises: [
    {
      id: '14.5-E1', difficulty: 'introductory', type: 'computational',
      statement: r`Let $z=x^2+3xy$ with $x=t^2$ and $y=e^t$. Use the chain rule to find $\frac{dz}{dt}$ as a function of $t$.`,
      hints: [r`Compute $z_x$, $z_y$, $\frac{dx}{dt}$, $\frac{dy}{dt}$ separately.`, r`After applying formula (1), replace $x$ and $y$ by their expressions in $t$.`],
      solutionSteps: [
        { do: r`$z_x=2x+3y$, $z_y=3x$; $\frac{dx}{dt}=2t$, $\frac{dy}{dt}=e^t$.`, why: r`Partial and ordinary derivatives of each piece of the tree.` },
        { do: r`$\frac{dz}{dt}=(2x+3y)(2t)+3x\,e^t$.`, why: r`Case 1: sum over the two paths; $z$ is a polynomial so it is differentiable.` },
        { do: r`$=(2t^2+3e^t)(2t)+3t^2e^t=4t^3+6te^t+3t^2e^t$.`, why: r`Express in the independent variable $t$.` },
      ],
      commonMistakes: [r`Leaving the answer in terms of $x,y,t$ mixed together.`, r`Forgetting the $3x\,e^t$ term from the $y$-path.`],
      finalAnswer: r`$\frac{dz}{dt}=4t^3+6te^t+3t^2e^t$.`,
      check: { kind: 'expression', expected: '4t^3 + 6t e^t + 3t^2 e^t', variables: ['t'] },
      references: ['14.5/case-1'],
    },
    {
      id: '14.5-E2', difficulty: 'introductory', type: 'computational',
      statement: r`Let $w=xyz$ with $x=\cos t$, $y=\sin t$, $z=t$. Find $\frac{dw}{dt}$ at $t=\frac{\pi}{2}$.`,
      hints: [r`There are three paths from $w$ to $t$.`, r`At $t=\pi/2$: $x=0$, $y=1$, $z=\pi/2$.`],
      solutionSteps: [
        { do: r`$\frac{dw}{dt}=yz\cdot(-\sin t)+xz\cdot\cos t+xy\cdot1$.`, why: r`General chain rule with three intermediate variables.` },
        { do: r`At $t=\frac\pi2$: $yz=\frac\pi2$, $\sin t=1$, $x=0$, so $\frac{dw}{dt}=-\frac\pi2+0+0$.`, why: r`Evaluate outer partials at $(x,y,z)=(0,1,\frac\pi2)$ and inner derivatives at $t=\frac\pi2$.` },
      ],
      commonMistakes: [r`Writing only two terms because the problem "looks two-dimensional".`, r`Evaluating $\cos t$ at the $x$-value instead of at $t$.`],
      finalAnswer: r`$-\frac{\pi}{2}\approx-1.5708$.`,
      check: { kind: 'number', expected: -1.5707963, tolerance: 0.001 },
      references: ['14.5/general-version'],
    },
    {
      id: '14.5-E3', difficulty: 'introductory', type: 'conceptual',
      statement: r`Which hypothesis on $f$ makes the formula $\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}$ valid for every differentiable path $(x(t),y(t))$?`,
      hints: [r`Recall the counterexample $f=\frac{x^2y}{x^2+y^2}$ along $x=y=t$.`],
      solutionSteps: [
        { do: r`The proof uses $\Delta z=f_x\Delta x+f_y\Delta y+\varepsilon_1\Delta x+\varepsilon_2\Delta y$ with $\varepsilon_i\to0$.`, why: r`That identity is the definition of differentiability.` },
        { do: r`The counterexample is continuous with $f_x(0,0)=f_y(0,0)=0$, yet along $x=y=t$ the true rate is $\frac12$.`, why: r`So mere existence of partials or continuity does not suffice; differentiability does.` },
      ],
      commonMistakes: [r`Choosing "partial derivatives exist": they only see axis directions.`, r`Choosing "$f$ is continuous": the counterexample is continuous.`],
      finalAnswer: r`$f$ is differentiable at the point $(x(t),y(t))$.`,
      check: { kind: 'choice', options: [r`$f_x$ and $f_y$ exist at the point`, r`$f$ is continuous at the point`, r`$f$ is differentiable at the point`, r`$f_{xy}=f_{yx}$ at the point`], correctIndex: 2 },
      references: ['14.5/case-1'],
    },
    {
      id: '14.5-E4', difficulty: 'introductory', type: 'computational',
      statement: r`The equation $x^2y+y^3=2x$ defines $y$ implicitly near $(1,1)$. Find a formula for $\frac{dy}{dx}$ in terms of $x$ and $y$.`,
      hints: [r`Move everything to one side: $F(x,y)=x^2y+y^3-2x$.`, r`Use $\frac{dy}{dx}=-F_x/F_y$.`],
      solutionSteps: [
        { do: r`$F_x=2xy-2$, $F_y=x^2+3y^2$.`, why: r`Partial derivatives of $F$; $F_y(1,1)=4\neq0$, so the Implicit Function Theorem applies near $(1,1)$.` },
        { do: r`$\frac{dy}{dx}=-\frac{2xy-2}{x^2+3y^2}=\frac{2-2xy}{x^2+3y^2}$.`, why: r`Formula (4), derived from the chain rule applied to $F(x,y(x))=0$.` },
      ],
      commonMistakes: [r`Dropping the minus sign.`, r`Forgetting the $-2$ from the right-hand side when forming $F$.`],
      finalAnswer: r`$\frac{dy}{dx}=\dfrac{2-2xy}{x^2+3y^2}$ (which is $0$ at $(1,1)$).`,
      check: { kind: 'expression', expected: '(2 - 2x y)/(x^2 + 3y^2)', variables: ['x', 'y'] },
      references: ['14.5/implicit-differentiation'],
    },
    {
      id: '14.5-E5', difficulty: 'intermediate', type: 'computational',
      statement: r`Let $z=x^2y$ with $x=s\cos t$, $y=s\sin t$. Use the chain rule to find $\frac{\partial z}{\partial t}$ as a function of $s$ and $t$.`,
      hints: [r`$\frac{\partial x}{\partial t}=-s\sin t$, $\frac{\partial y}{\partial t}=s\cos t$.`],
      solutionSteps: [
        { do: r`$\frac{\partial z}{\partial t}=2xy\cdot(-s\sin t)+x^2\cdot s\cos t$.`, why: r`Case 2; $z$ is a polynomial, hence differentiable.` },
        { do: r`Substitute: $2(s\cos t)(s\sin t)(-s\sin t)+s^2\cos^2t\cdot s\cos t=s^3(\cos^3t-2\cos t\sin^2t)$.`, why: r`Express in terms of the independent variables.` },
      ],
      commonMistakes: [r`Using $\frac{\partial x}{\partial s}$ instead of $\frac{\partial x}{\partial t}$.`, r`Losing a factor of $s$ when substituting.`],
      finalAnswer: r`$\frac{\partial z}{\partial t}=s^3(\cos^3t-2\cos t\sin^2t)$.`,
      check: { kind: 'expression', expected: 's^3 (cos(t)^3 - 2cos(t) sin(t)^2)', variables: ['s', 't'] },
      references: ['14.5/case-2'],
    },
    {
      id: '14.5-E6', difficulty: 'intermediate', type: 'geometric',
      statement: r`Let $u=f(x,y,z)$ with $x,y,z$ functions of $(r,s)$. At a certain point the tree diagram has these edge values: $f_x=2$, $f_y=-1$, $f_z=4$, $\frac{\partial x}{\partial r}=3$, $\frac{\partial y}{\partial r}=5$, $\frac{\partial z}{\partial r}=-2$. Assuming $f$ is differentiable, find $\frac{\partial u}{\partial r}$ at that point.`,
      hints: [r`List the three paths from $u$ down to $r$.`],
      solutionSteps: [
        { do: r`Paths: $u\to x\to r$: $2\cdot3=6$; $u\to y\to r$: $(-1)\cdot5=-5$; $u\to z\to r$: $4\cdot(-2)=-8$.`, why: r`Product of edge derivatives along each path.` },
        { do: r`Sum: $6-5-8=-7$.`, why: r`General chain rule: contributions of different paths add.` },
      ],
      commonMistakes: [r`Multiplying all six numbers together.`, r`Adding all six numbers.`],
      finalAnswer: r`$\frac{\partial u}{\partial r}=-7$.`,
      check: { kind: 'number', expected: -7, tolerance: 0.001 },
      references: ['14.5/general-version'],
    },
    {
      id: '14.5-E7', difficulty: 'intermediate', type: 'application',
      statement: r`A metal cylinder is being reshaped. At one instant its radius is $4$ cm and growing at $0.3$ cm/s, while its height is $10$ cm and shrinking at $0.5$ cm/s. How fast is its volume $V=\pi r^2h$ changing at that instant (in cm³/s)?`,
      hints: [r`$V_r=2\pi rh$, $V_h=\pi r^2$.`, r`A shrinking height means $\frac{dh}{dt}=-0.5$.`],
      solutionSteps: [
        { do: r`$\frac{dV}{dt}=2\pi rh\frac{dr}{dt}+\pi r^2\frac{dh}{dt}$.`, why: r`Case 1 with time as the independent variable; $V$ is a polynomial in $r,h$.` },
        { do: r`$=\pi(2\cdot4\cdot10\cdot0.3+16\cdot(-0.5))=\pi(24-8)=16\pi$.`, why: r`Substitute the instantaneous values with the correct signs.` },
      ],
      commonMistakes: [r`Using $+0.5$ for a decreasing height.`, r`Differentiating only with respect to $r$.`],
      finalAnswer: r`$\frac{dV}{dt}=16\pi\approx50.27$ cm³/s (increasing).`,
      check: { kind: 'number', expected: 50.2655, tolerance: 0.01 },
      references: ['14.5/applications', '14.5/case-1'],
    },
    {
      id: '14.5-E8', difficulty: 'intermediate', type: 'computational',
      statement: r`The equation $x^2+yz+z^3=3$ defines $z$ implicitly as a function of $x$ and $y$ near $(1,1,1)$. Find $\frac{\partial z}{\partial x}$ in terms of $x,y,z$, and evaluate it at $(1,1,1)$.`,
      hints: [r`$F=x^2+yz+z^3-3$; use $z_x=-F_x/F_z$.`],
      solutionSteps: [
        { do: r`$F_x=2x$, $F_z=y+3z^2$.`, why: r`Partial derivatives of $F$; $F_z(1,1,1)=4\neq0$, so the Implicit Function Theorem applies.` },
        { do: r`$\frac{\partial z}{\partial x}=-\frac{2x}{y+3z^2}$, which is $-\frac12$ at $(1,1,1)$.`, why: r`Formula (5).` },
      ],
      commonMistakes: [r`Using $F_y$ in the denominator.`, r`Writing $F_z=3z^2$ and forgetting the $yz$ term.`],
      finalAnswer: r`$\frac{\partial z}{\partial x}=-\dfrac{2x}{y+3z^2}$; equal to $-\frac12$ at $(1,1,1)$.`,
      check: { kind: 'expression', expected: '-2x/(y + 3z^2)', variables: ['x', 'y', 'z'], domainHint: { min: 0.5, max: 2 } },
      references: ['14.5/implicit-differentiation'],
    },
    {
      id: '14.5-E9', difficulty: 'advanced', type: 'proof',
      statement: r`Let $u=f(x,y)$ be differentiable and $x=r\cos\theta$, $y=r\sin\theta$ ($r>0$). Prove that $\left(\frac{\partial u}{\partial r}\right)^2+\frac{1}{r^2}\left(\frac{\partial u}{\partial \theta}\right)^2=f_x^2+f_y^2$.`,
      hints: [r`Write $u_r$ and $u_\theta$ with Case 2.`, r`Expand the squares; the cross terms cancel and $\cos^2+\sin^2=1$.`],
      solutionSteps: [
        { do: r`$u_r=f_x\cos\theta+f_y\sin\theta$ and $\frac1r u_\theta=-f_x\sin\theta+f_y\cos\theta$.`, why: r`Case 2 with $x_r=\cos\theta$, $y_r=\sin\theta$, $x_\theta=-r\sin\theta$, $y_\theta=r\cos\theta$; divide the second by $r>0$.` },
        { do: r`$u_r^2=f_x^2\cos^2\theta+2f_xf_y\sin\theta\cos\theta+f_y^2\sin^2\theta$; $\frac1{r^2}u_\theta^2=f_x^2\sin^2\theta-2f_xf_y\sin\theta\cos\theta+f_y^2\cos^2\theta$.`, why: r`Expand $(a+b)^2$ and $(-a+b)^2$.` },
        { do: r`Add: $f_x^2(\cos^2\theta+\sin^2\theta)+f_y^2(\sin^2\theta+\cos^2\theta)=f_x^2+f_y^2$.`, why: r`Cross terms cancel; Pythagorean identity.` },
      ],
      commonMistakes: [r`Forgetting the factor $r$ in $u_\theta$, which makes the identity fail.`, r`Evaluating $f_x$ at $(r,\theta)$ instead of at $(r\cos\theta,r\sin\theta)$.`],
      finalAnswer: r`Both sides equal the squared length of the vector $\langle f_x,f_y\rangle$, expressed in the rotated orthonormal frame $\{\hat{\mathbf r},\hat{\boldsymbol\theta}\}$ on the left.`,
      check: { kind: 'self' },
      references: ['14.5/polar-coordinates', '14.5/case-2'],
    },
    {
      id: '14.5-E10', difficulty: 'advanced', type: 'computational',
      statement: r`Let $z=f(x,y)$ have continuous second partial derivatives, and let $x=s^2-t^2$, $y=2st$. Express $\frac{\partial^2 z}{\partial s^2}$ in terms of $s$, $t$ and the partial derivatives of $f$.`,
      hints: [r`First show $z_s=2s\,f_x+2t\,f_y$.`, r`Differentiating $2s\,f_x$ in $s$ needs the product rule **and** the chain rule for $f_x$.`],
      solutionSteps: [
        { do: r`$z_s=f_x\cdot2s+f_y\cdot2t$.`, why: r`Case 2 with $x_s=2s$, $y_s=2t$.` },
        { do: r`$\frac{\partial}{\partial s}(2s f_x)=2f_x+2s(f_{xx}\cdot2s+f_{xy}\cdot2t)$.`, why: r`Product rule, then the chain rule applied to $f_x(x,y)$.` },
        { do: r`$\frac{\partial}{\partial s}(2t f_y)=2t(f_{yx}\cdot2s+f_{yy}\cdot2t)$.`, why: r`$t$ is constant in $s$; chain rule on $f_y$.` },
        { do: r`Sum and use $f_{xy}=f_{yx}$: $z_{ss}=2f_x+4s^2f_{xx}+8st\,f_{xy}+4t^2f_{yy}$.`, why: r`Clairaut's Theorem, valid since second partials are continuous.` },
      ],
      commonMistakes: [r`Omitting $2f_x$ from the product rule.`, r`Treating $f_x$ as constant in $s$.`, r`Writing $4st\,f_{xy}$ (forgetting the matching $f_{yx}$ term).`],
      finalAnswer: r`$\dfrac{\partial^2z}{\partial s^2}=2f_x+4s^2f_{xx}+8st\,f_{xy}+4t^2f_{yy}$, evaluated at $(s^2-t^2,\,2st)$.`,
      check: { kind: 'self' },
      references: ['14.5/second-derivatives'],
    },
    {
      id: '14.5-E11', difficulty: 'advanced', type: 'proof',
      statement: r`A function is **homogeneous of degree $n$** if $f(tx,ty)=t^nf(x,y)$ for all $t>0$. Prove that a differentiable homogeneous function of degree $n$ satisfies $x\,f_x(x,y)+y\,f_y(x,y)=n\,f(x,y)$ (Euler's relation).`,
      hints: [r`Fix $(x,y)$ and differentiate both sides of $f(tx,ty)=t^nf(x,y)$ with respect to $t$.`, r`On the left the intermediate variables are $X=tx$, $Y=ty$.`],
      solutionSteps: [
        { do: r`Fix $(x,y)$; let $X=tx$, $Y=ty$. Left side: $\frac{d}{dt}f(X,Y)=f_X(X,Y)\,x+f_Y(X,Y)\,y$.`, why: r`Case 1 with $\frac{dX}{dt}=x$, $\frac{dY}{dt}=y$; $f$ differentiable.` },
        { do: r`Right side: $\frac{d}{dt}\left(t^nf(x,y)\right)=nt^{n-1}f(x,y)$.`, why: r`$f(x,y)$ is a constant with respect to $t$.` },
        { do: r`Set $t=1$: $x f_x(x,y)+y f_y(x,y)=n f(x,y)$.`, why: r`The identity holds for all $t>0$, so derivatives agree; at $t=1$, $(X,Y)=(x,y)$.` },
      ],
      commonMistakes: [r`Differentiating with respect to $x$ instead of $t$.`, r`Forgetting that the partials on the left are evaluated at $(tx,ty)$ before setting $t=1$.`],
      finalAnswer: r`$xf_x+yf_y=nf$ (e.g. $f=x^2y+y^3$, $n=3$: $x(2xy)+y(x^2+3y^2)=3x^2y+3y^3$).`,
      check: { kind: 'self' },
      references: ['14.5/case-1'],
    },
    {
      id: '14.5-E12', difficulty: 'advanced', type: 'multi-concept',
      statement: r`Let $f(x,y)=\frac{x^2y}{x^2+y^2}$ for $(x,y)\neq(0,0)$ and $f(0,0)=0$. Along the path $x=t$, $y=2t$, compute the true value of $\frac{d}{dt}f(t,2t)$ at $t=0$. (Compare with what the chain-rule formula would predict.)`,
      hints: [r`Simplify $f(t,2t)$ for $t\neq0$ first.`, r`$f_x(0,0)$ and $f_y(0,0)$ come from the definition, using $f(x,0)=0$ and $f(0,y)=0$.`],
      solutionSteps: [
        { do: r`For $t\neq0$: $f(t,2t)=\frac{2t^3}{5t^2}=\frac{2t}{5}$; also $f(0,0)=0=\frac{2\cdot0}5$.`, why: r`So $z(t)=\frac{2t}5$ for all $t$.` },
        { do: r`True derivative: $z'(0)=\frac25=0.4$.`, why: r`Derivative of a linear function.` },
        { do: r`Formula prediction: $f_x(0,0)\cdot1+f_y(0,0)\cdot2=0$, since $f$ vanishes on both axes.`, why: r`The prediction is wrong because $f$ is not differentiable at the origin, so the chain rule's hypothesis fails.` },
      ],
      commonMistakes: [r`Trusting the formula and answering $0$.`, r`Concluding the chain rule is false; it is the hypothesis that fails.`],
      finalAnswer: r`$\frac{dz}{dt}(0)=\frac25=0.4$, while the (inapplicable) formula gives $0$.`,
      check: { kind: 'number', expected: 0.4, tolerance: 0.001 },
      references: ['14.5/case-1', '14.5/common-mistakes'],
    },
    {
      id: '14.5-E13', difficulty: 'challenging', type: 'proof',
      statement: r`Let $u=f(x,y)$ have continuous second partials and $x=r\cos\theta$, $y=r\sin\theta$. Prove Laplace's equation in polar form: $f_{xx}+f_{yy}=u_{rr}+\frac1r u_r+\frac1{r^2}u_{\theta\theta}$.`,
      hints: [r`Start from $u_r=f_x\cos\theta+f_y\sin\theta$ and $u_\theta=-rf_x\sin\theta+rf_y\cos\theta$.`, r`For $u_{\theta\theta}$ the product rule produces first-order terms that combine to $-r u_r$.`],
      solutionSteps: [
        { do: r`$u_{rr}=\cos\theta(f_{xx}\cos\theta+f_{xy}\sin\theta)+\sin\theta(f_{yx}\cos\theta+f_{yy}\sin\theta)=f_{xx}\cos^2\theta+2f_{xy}\sin\theta\cos\theta+f_{yy}\sin^2\theta$.`, why: r`Differentiate $u_r$ in $r$: $\cos\theta,\sin\theta$ are constants in $r$; chain rule on $f_x,f_y$; Clairaut.` },
        { do: r`$u_{\theta\theta}=-r\cos\theta f_x-r\sin\theta f_y+r^2(f_{xx}\sin^2\theta-2f_{xy}\sin\theta\cos\theta+f_{yy}\cos^2\theta)$.`, why: r`Product rule on $-r\sin\theta\,f_x$ and $r\cos\theta\,f_y$, with the chain rule giving $\partial_\theta f_x=-r\sin\theta f_{xx}+r\cos\theta f_{xy}$, etc.` },
        { do: r`$\frac1{r^2}u_{\theta\theta}=-\frac1r(f_x\cos\theta+f_y\sin\theta)+f_{xx}\sin^2\theta-2f_{xy}\sin\theta\cos\theta+f_{yy}\cos^2\theta=-\frac1r u_r+\cdots$.`, why: r`Divide by $r^2$ and recognize $u_r$.` },
        { do: r`Add $u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}$: the $\frac1r u_r$ terms cancel and the second-order terms give $f_{xx}+f_{yy}$.`, why: r`$\cos^2+\sin^2=1$ and the $f_{xy}$ terms cancel.` },
      ],
      commonMistakes: [r`Dropping the first-order terms from the product rule in $u_{\theta\theta}$ (then the $\frac1ru_r$ term seems to come from nowhere).`, r`Not using Clairaut to combine $f_{xy}$ and $f_{yx}$.`],
      finalAnswer: r`$f_{xx}+f_{yy}=u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}$ for $r>0$.`,
      check: { kind: 'self' },
      references: ['14.5/polar-coordinates', '14.5/second-derivatives'],
    },
    {
      id: '14.5-E14', difficulty: 'challenging', type: 'application',
      statement: r`Three quantities $P,V,T$ are linked by an equation $F(P,V,T)=0$ in which each variable can be solved for the others (all partials of $F$ nonzero). Using implicit differentiation, compute the product $\frac{\partial P}{\partial V}\cdot\frac{\partial V}{\partial T}\cdot\frac{\partial T}{\partial P}$ (each partial taken with the third variable held fixed). Then check your answer for the ideal gas law $PV=nRT$.`,
      hints: [r`$\frac{\partial P}{\partial V}=-F_V/F_P$; write the other two similarly.`],
      solutionSteps: [
        { do: r`$\frac{\partial P}{\partial V}=-\frac{F_V}{F_P}$, $\frac{\partial V}{\partial T}=-\frac{F_T}{F_V}$, $\frac{\partial T}{\partial P}=-\frac{F_P}{F_T}$.`, why: r`Formula (5) with the roles of the variables permuted; nonzero partials make the Implicit Function Theorem applicable.` },
        { do: r`Product $=(-1)^3\frac{F_V F_T F_P}{F_P F_V F_T}=-1$.`, why: r`All factors cancel; three minus signs remain.` },
        { do: r`Ideal gas: $P=\frac{nRT}V$, $V=\frac{nRT}P$, $T=\frac{PV}{nR}$, so the product is $\left(-\frac{nRT}{V^2}\right)\frac{nR}{P}\frac{V}{nR}=-\frac{nRT}{PV}=-1$.`, why: r`Direct check using $PV=nRT$.` },
      ],
      commonMistakes: [r`Cancelling the ∂’s and getting $+1$.`, r`Dropping the minus signs from $-F_x/F_z$.`],
      finalAnswer: r`The product equals $-1$.`,
      check: { kind: 'number', expected: -1, tolerance: 0.001 },
      references: ['14.5/implicit-differentiation', '14.5/common-mistakes'],
    },
    {
      id: '14.5-E15', difficulty: 'challenging', type: 'computational',
      statement: r`For the curve $e^y+xy=e$ near $(0,1)$ (where $y'(0)=-\frac1e$), find $\frac{d^2y}{dx^2}$ at $x=0$.`,
      hints: [r`Differentiate $y'=-\frac{y}{e^y+x}$ with the quotient rule, remembering that $y$ depends on $x$.`, r`At $(0,1)$ the derivative of the denominator is $e^y y'+1=0$.`],
      solutionSteps: [
        { do: r`$y''=-\frac{y'(e^y+x)-y(e^yy'+1)}{(e^y+x)^2}$.`, why: r`Quotient rule; the derivative of $e^y$ with respect to $x$ is $e^yy'$ by the chain rule.` },
        { do: r`At $(0,1)$: $y'(e^y+x)=-\frac1e\cdot e=-1$ and $e^yy'+1=-1+1=0$.`, why: r`Substitute $y'=-\frac1e$.` },
        { do: r`$y''=-\frac{-1-0}{e^2}=\frac1{e^2}$.`, why: r`Arithmetic.` },
      ],
      commonMistakes: [r`Treating $y$ as constant when differentiating $y'$.`, r`Differentiating $e^y$ as $e^y$ without the factor $y'$.`],
      finalAnswer: r`$\frac{d^2y}{dx^2}(0)=e^{-2}\approx0.1353$ (concave up).`,
      check: { kind: 'number', expected: 0.135335, tolerance: 0.0005 },
      references: ['14.5/implicit-differentiation', '14.5/second-derivatives'],
    },
  ],
};
