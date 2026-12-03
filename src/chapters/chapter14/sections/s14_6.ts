import type { Section } from '../../../types/content';

export const section: Section = {
 "id": "14.6",
 "title": "Directional Derivatives and the Gradient Vector",
 "summary": "Partial derivatives measure change only along the coordinate axes. This section builds the directional derivative $D_{\\mathbf u}f$, the rate of change in any direction, and shows that for a differentiable function it is a dot product $\\nabla f\\cdot\\mathbf u$ with a single vector, the gradient. From that formula we read off the direction and size of steepest ascent, prove that the gradient is perpendicular to level curves and level surfaces, use it to write tangent planes to implicitly defined surfaces, and see what goes wrong when differentiability fails.",
 "prerequisites": [
  "Partial derivatives (14.3)",
  "Tangent planes, linear approximation and differentiability (14.4)",
  "The Chain Rule for $f(x(t),y(t))$ and implicit differentiation (14.5)",
  "Dot product, cross product, and equations of lines and planes (Chapter 12)",
  "Vector functions and tangent vectors $\\mathbf r'(t)$ (Chapter 13)"
 ],
 "objectives": [
  "Define the directional derivative $D_{\\mathbf u}f$ by a limit and explain why $\\mathbf u$ must be a unit vector.",
  "Prove and use $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ for differentiable functions of two and three variables.",
  "Find the maximum and minimum rates of change and the directions in which they occur.",
  "Prove that the gradient is perpendicular to level curves and level surfaces, and use it to find tangent planes and normal lines.",
  "Recognize when the gradient formula fails because the function is not differentiable."
 ],
 "parts": [
  {
   "id": "intro",
   "title": "Motivation: rates of change in every direction",
   "blocks": [
    {
     "kind": "p",
     "text": "Picture a weather map of a region on which the temperature at the point $(x,y)$ is $T(x,y)$. The partial derivatives from Section 14.3 answer two very specific questions: how fast does the temperature change if you walk due east ($T_x$), and how fast if you walk due north ($T_y$)? But a hiker, a drone or a heat-seeking sensor can move in *any* compass direction — north-east, 20° south of west, straight toward a city. We want a single tool that gives the instantaneous rate of change of $T$ in an arbitrary direction."
    },
    {
     "kind": "p",
     "text": "Two questions drive this section:"
    },
    {
     "kind": "list",
     "items": [
      "**Rate in a given direction.** Standing at $(x_0,y_0)$ and heading in direction $\\mathbf u$, how fast does $f$ change per unit of distance travelled?",
      "**Best direction.** Among all directions, which one makes $f$ increase fastest, and how fast is that?"
     ],
     "ordered": true
    },
    {
     "kind": "p",
     "text": "The answer to both is packaged in one vector, the **gradient** $\\nabla f$. Its dot product with $\\mathbf u$ gives the rate in direction $\\mathbf u$; its own direction is the direction of steepest ascent; its length is the steepest rate; and it is perpendicular to the level curves (contour lines) of $f$. This one object links the partial derivatives of 14.3, the linear approximation of 14.4, the chain rule of 14.5 and the dot product of Chapter 12."
    },
    {
     "kind": "why",
     "title": "Why is this a new question at all?",
     "body": [
      {
       "kind": "p",
       "text": "In single-variable calculus you can only move left or right along the $x$-axis, so $f'(x)$ tells the whole story (moving left just flips the sign). In the plane there are infinitely many directions, and the partial derivatives only sample two of them. A priori the rate in some diagonal direction could be anything; the surprise of this section is that, for differentiable functions, the two partials already determine every directional rate."
      }
     ]
    },
    {
     "kind": "viz",
     "viz": {
      "id": "gradient-explorer",
      "caption": "A temperature-like bowl $f(x,y)=x^2+3y^2$. Drag the point and rotate the direction slider. Watch the $D_{\\mathbf u}f$ readout: it is largest when the direction arrow lines up with the gradient arrow, zero when the direction is tangent to the contour through the point, and most negative when it points opposite to the gradient.",
      "config": {
       "f": "x^2 + 3y^2",
       "a": 1,
       "b": 1,
       "range": 3,
       "presets": [
        "x^2 + 3y^2",
        "x y",
        "sin(x) + cos(y)",
        "100 - 2x^2 - y^2"
       ]
      }
     }
    }
   ]
  },
  {
   "id": "directional-derivative",
   "title": "Definition of the directional derivative",
   "blocks": [
    {
     "kind": "p",
     "text": "Fix a point $(x_0,y_0)$ and a direction, described by a vector $\\mathbf u=\\langle a,b\\rangle$. Moving a signed distance $h$ in that direction lands us at $(x_0+ha,\\,y_0+hb)$. Just as in one variable, we compare the change in $f$ with the distance moved and let the distance shrink."
    },
    {
     "kind": "definition",
     "title": "Directional derivative",
     "body": [
      {
       "kind": "p",
       "text": "Let $\\mathbf u=\\langle a,b\\rangle$ be a **unit** vector ($a^2+b^2=1$). The directional derivative of $f$ at $(x_0,y_0)$ in the direction of $\\mathbf u$ is"
      },
      {
       "kind": "math",
       "tex": "D_{\\mathbf u}f(x_0,y_0)=\\lim_{h\\to 0}\\frac{f(x_0+ha,\\;y_0+hb)-f(x_0,y_0)}{h}",
       "label": "def"
      },
      {
       "kind": "p",
       "text": "provided this limit exists. It is the instantaneous rate of change of $f$ per unit distance as we pass through $(x_0,y_0)$ moving in direction $\\mathbf u$."
      }
     ],
     "id": "def-directional"
    },
    {
     "kind": "why",
     "title": "Why must $\\mathbf u$ be a unit vector?",
     "body": [
      {
       "kind": "p",
       "text": "The quotient divides by $h$, but the distance actually travelled from $(x_0,y_0)$ to $(x_0+ha,y_0+hb)$ is $|h|\\,|\\mathbf u|$. Only when $|\\mathbf u|=1$ is the denominator the true distance. If we plugged in a non-unit vector $\\mathbf v=c\\,\\mathbf u$ ($c>0$), substituting $k=ch$ gives"
      },
      {
       "kind": "math",
       "tex": "\\lim_{h\\to0}\\frac{f(x_0+hc\\,a,\\,y_0+hc\\,b)-f(x_0,y_0)}{h}=c\\lim_{k\\to0}\\frac{f(x_0+ka,\\,y_0+kb)-f(x_0,y_0)}{k}=|\\mathbf v|\\,D_{\\mathbf u}f(x_0,y_0)."
      },
      {
       "kind": "p",
       "text": "So the answer would scale with the length of the arrow you happened to draw, even though the *direction* is the same. A rate of change in a direction should depend only on the direction; normalizing $\\mathbf u$ guarantees that. Whenever a direction is given by a non-unit vector $\\mathbf v$, first replace it by $\\mathbf v/|\\mathbf v|$."
      }
     ]
    },
    {
     "kind": "note",
     "title": "Partial derivatives are special directional derivatives",
     "body": [
      {
       "kind": "p",
       "text": "With $\\mathbf u=\\mathbf i=\\langle1,0\\rangle$ the definition becomes $\\lim_{h\\to0}[f(x_0+h,y_0)-f(x_0,y_0)]/h=f_x(x_0,y_0)$, and with $\\mathbf u=\\mathbf j=\\langle0,1\\rangle$ it gives $f_y(x_0,y_0)$. Moving in direction $-\\mathbf i$ gives $-f_x$. So the directional derivative genuinely generalizes the partial derivatives."
      }
     ]
    },
    {
     "kind": "heading",
     "text": "Geometric interpretation"
    },
    {
     "kind": "p",
     "text": "Let $S$ be the graph $z=f(x,y)$ and $P=(x_0,y_0,f(x_0,y_0))$. The vertical plane through $P$ containing the direction $\\mathbf u$ slices $S$ in a curve $C$. If the horizontal axis in that plane measures signed distance $h$ along $\\mathbf u$, then $C$ is the graph of $h\\mapsto f(x_0+ha,y_0+hb)$, and $D_{\\mathbf u}f(x_0,y_0)$ is the slope of the tangent line to $C$ at $P$. This is exactly the picture of 14.3 with the slicing plane rotated away from the coordinate directions."
    },
    {
     "kind": "p",
     "text": "On a contour map, $D_{\\mathbf u}f$ is approximately (change in $f$ between neighboring contours) ÷ (distance between them measured along $\\mathbf u$). Crossing tightly packed contours head-on gives a large rate; walking along a contour gives rate zero."
    },
    {
     "kind": "connection",
     "title": "Connection to single-variable calculus",
     "body": [
      {
       "kind": "p",
       "text": "Define $g(h)=f(x_0+ha,y_0+hb)$. Then the definition says precisely $D_{\\mathbf u}f(x_0,y_0)=g'(0)$: the directional derivative is an ordinary derivative of $f$ restricted to a line. All one-variable intuition (slope, rate, linear approximation $g(h)\\approx g(0)+g'(0)h$) carries over along that line."
      }
     ]
    }
   ]
  },
  {
   "id": "computing",
   "title": "Computing directional derivatives: $D_{\\mathbf u}f=f_xa+f_yb$",
   "blocks": [
    {
     "kind": "p",
     "text": "Computing a fresh limit for every direction would be painful. For differentiable functions there is a shortcut: the rate in direction $\\mathbf u$ is a weighted combination of the east rate and the north rate, with weights equal to the components of $\\mathbf u$."
    },
    {
     "kind": "theorem",
     "title": "Directional derivative formula",
     "body": [
      {
       "kind": "p",
       "text": "If $f$ is a differentiable function of $x$ and $y$ at $(x_0,y_0)$, then $f$ has a directional derivative there in the direction of every unit vector $\\mathbf u=\\langle a,b\\rangle$, and"
      },
      {
       "kind": "math",
       "tex": "D_{\\mathbf u}f(x_0,y_0)=f_x(x_0,y_0)\\,a+f_y(x_0,y_0)\\,b."
      },
      {
       "kind": "p",
       "text": "In particular, if $\\mathbf u$ makes angle $\\theta$ with the positive $x$-axis, $\\mathbf u=\\langle\\cos\\theta,\\sin\\theta\\rangle$ and $D_{\\mathbf u}f=f_x\\cos\\theta+f_y\\sin\\theta$."
      }
     ],
     "id": "thm-du-formula"
    },
    {
     "kind": "proof",
     "of": "Directional derivative formula",
     "assumptions": [
      "$f$ is differentiable at $(x_0,y_0)$ (in the sense of 14.4; e.g. guaranteed if $f_x,f_y$ exist near the point and are continuous there).",
      "$\\mathbf u=\\langle a,b\\rangle$ is a unit vector."
     ],
     "strategy": "Restrict $f$ to the line through $(x_0,y_0)$ in direction $\\mathbf u$, obtaining a function $g$ of one variable whose derivative at $0$ is, by definition, $D_{\\mathbf u}f$. Then compute that same derivative a second way with the Chain Rule.",
     "steps": [
      {
       "claim": "Let $g(h)=f(x(h),y(h))$ where $x(h)=x_0+ha$, $y(h)=y_0+hb$.",
       "justification": "This is $f$ evaluated along the line through $(x_0,y_0)$ in direction $\\mathbf u$; $g(0)=f(x_0,y_0)$."
      },
      {
       "claim": "$g'(0)=\\displaystyle\\lim_{h\\to0}\\frac{g(h)-g(0)}{h}=\\lim_{h\\to0}\\frac{f(x_0+ha,y_0+hb)-f(x_0,y_0)}{h}=D_{\\mathbf u}f(x_0,y_0)$, whenever either side exists.",
       "justification": "The difference quotient of $g$ at $0$ is literally the difference quotient in the definition of $D_{\\mathbf u}f$.",
       "uses": [
        "Definition of derivative",
        "Definition of directional derivative"
       ]
      },
      {
       "claim": "$x(h)$ and $y(h)$ are differentiable with $x'(h)=a$ and $y'(h)=b$.",
       "justification": "They are linear functions of $h$."
      },
      {
       "claim": "$g'(0)=f_x(x_0,y_0)\\,x'(0)+f_y(x_0,y_0)\\,y'(0)=f_x(x_0,y_0)\\,a+f_y(x_0,y_0)\\,b$.",
       "justification": "Chain Rule, Case 1 (14.5): $z=f(x,y)$ with $x,y$ differentiable functions of one variable $h$. Its hypotheses are met: $f$ is differentiable at the point $(x(0),y(0))=(x_0,y_0)$ and $x,y$ are differentiable at $h=0$. In particular the derivative $g'(0)$ exists.",
       "uses": [
        "Chain Rule (Case 1)"
       ]
      },
      {
       "claim": "Combining the second and fourth steps, $D_{\\mathbf u}f(x_0,y_0)$ exists and equals $f_x(x_0,y_0)a+f_y(x_0,y_0)b$.",
       "justification": "Both expressions equal $g'(0)$."
      }
     ],
     "conclusion": "For differentiable $f$, every directional derivative exists and is the linear combination $f_x a+f_y b$ of the partial derivatives.",
     "theoremId": "thm-du-formula",
     "ifAssumptionFails": "Differentiability is essential: the chain rule step is exactly where it is used. Take $f(x,y)=\\dfrac{x^2y}{x^2+y^2}$ for $(x,y)\\ne(0,0)$ and $f(0,0)=0$. Then $f_x(0,0)=f_y(0,0)=0$ (since $f$ is $0$ on both axes), so the formula would predict $D_{\\mathbf u}f(0,0)=0$ for every $\\mathbf u$. But directly, $f(ha,hb)/h=a^2b/(a^2+b^2)=a^2b$, so $D_{\\mathbf u}f(0,0)=a^2b$, which is $\\tfrac{\\sqrt2}{4}\\neq0$ for $\\mathbf u=\\langle\\tfrac1{\\sqrt2},\\tfrac1{\\sqrt2}\\rangle$. All directional derivatives exist, yet the formula fails — and this proves $f$ is not differentiable at the origin (otherwise the theorem would apply). See the worked example below."
    },
    {
     "kind": "why",
     "title": "Why is a linear combination the natural answer?",
     "body": [
      {
       "kind": "p",
       "text": "Differentiability means that near $(x_0,y_0)$ the surface is approximated by its tangent plane $L(x,y)=f(x_0,y_0)+f_x\\,(x-x_0)+f_y\\,(y-y_0)$ (14.4). A plane has a constant slope in each direction, and moving $h$ along $\\mathbf u$ changes $L$ by $f_x(ha)+f_y(hb)$. Dividing by $h$ gives $f_xa+f_yb$. The theorem says the surface inherits the plane's directional slopes — which is what differentiability promises and what a mere pair of partial derivatives does not."
      }
     ]
    }
   ]
  },
  {
   "id": "examples-directional",
   "title": "Worked examples: directional derivatives",
   "blocks": [
    {
     "kind": "example",
     "title": "Rate of change toward a given vector",
     "problem": [
      {
       "kind": "p",
       "text": "Let $f(x,y)=x^2y+3y$. Find the rate of change of $f$ at $(1,2)$ in the direction of $\\mathbf v=\\langle3,4\\rangle$."
      }
     ],
     "steps": [
      {
       "do": "Check $|\\mathbf v|=\\sqrt{9+16}=5$, so use $\\mathbf u=\\mathbf v/5=\\langle\\tfrac35,\\tfrac45\\rangle$.",
       "why": "The definition requires a unit vector; using $\\mathbf v$ itself would give an answer 5 times too large."
      },
      {
       "do": "$f_x=2xy$, $f_y=x^2+3$. At $(1,2)$: $f_x=4$, $f_y=4$.",
       "why": "Partial derivatives (14.3): differentiate in one variable holding the other fixed."
      },
      {
       "do": "$f$ is a polynomial, so its partials are continuous everywhere and $f$ is differentiable.",
       "why": "Theorem from 14.4 (continuous partials imply differentiability); this licenses the formula $D_{\\mathbf u}f=f_xa+f_yb$."
      },
      {
       "do": "$D_{\\mathbf u}f(1,2)=4\\cdot\\tfrac35+4\\cdot\\tfrac45=\\tfrac{28}{5}$.",
       "why": "Directional derivative formula."
      }
     ],
     "answer": "$D_{\\mathbf u}f(1,2)=\\dfrac{28}{5}=5.6$.",
     "takeaway": "Normalize first, then combine the partials with the components of the unit vector."
    },
    {
     "kind": "example",
     "title": "Temperature on a map",
     "problem": [
      {
       "kind": "p",
       "text": "The temperature (°C) on a flat plate is $T(x,y)=100-2x^2-y^2$, with distances in cm. A probe sits at $(3,4)$. (a) How fast does the temperature change if the probe moves due east? (b) If it moves straight toward the origin?"
      }
     ],
     "steps": [
      {
       "do": "$T_x=-4x$, $T_y=-2y$; at $(3,4)$: $T_x=-12$, $T_y=-8$.",
       "why": "Partial derivatives; $T$ is a polynomial, hence differentiable."
      },
      {
       "do": "(a) East is $\\mathbf u=\\mathbf i$, so $D_{\\mathbf i}T=T_x=-12$ °C/cm.",
       "why": "The partial derivative in $x$ is the directional derivative in direction $\\mathbf i$."
      },
      {
       "do": "(b) Toward the origin is $\\mathbf v=\\langle0-3,0-4\\rangle=\\langle-3,-4\\rangle$, $|\\mathbf v|=5$, $\\mathbf u=\\langle-\\tfrac35,-\\tfrac45\\rangle$.",
       "why": "A direction *toward* a point $Q$ from $P$ is $\\overrightarrow{PQ}$, then normalize."
      },
      {
       "do": "$D_{\\mathbf u}T=(-12)(-\\tfrac35)+(-8)(-\\tfrac45)=\\tfrac{36+32}{5}=\\tfrac{68}{5}$.",
       "why": "Directional derivative formula."
      }
     ],
     "answer": "(a) $-12$ °C/cm (cooling); (b) $+13.6$ °C/cm (warming, since the plate is hottest at the origin).",
     "takeaway": "The sign tells you whether $f$ increases or decreases in that direction; the units are (units of $f$) per (unit of distance)."
    },
    {
     "kind": "example",
     "title": "All directional derivatives exist, but the formula fails",
     "problem": [
      {
       "kind": "p",
       "text": "Let $f(x,y)=\\dfrac{x^2y}{x^2+y^2}$ for $(x,y)\\ne(0,0)$ and $f(0,0)=0$. Compute $D_{\\mathbf u}f(0,0)$ for every unit vector $\\mathbf u=\\langle a,b\\rangle$ and decide whether $f$ is differentiable at the origin."
      }
     ],
     "steps": [
      {
       "do": "For $h\\ne0$: $f(ha,hb)=\\dfrac{h^3a^2b}{h^2(a^2+b^2)}=h\\,a^2b$.",
       "why": "Substitute and use $a^2+b^2=1$; note $(ha,hb)\\ne(0,0)$ since $\\mathbf u\\neq\\mathbf 0$."
      },
      {
       "do": "$D_{\\mathbf u}f(0,0)=\\lim_{h\\to0}\\dfrac{h a^2b-0}{h}=a^2b$.",
       "why": "Definition of the directional derivative; the quotient is constant in $h$."
      },
      {
       "do": "In particular $f_x(0,0)=D_{\\mathbf i}f=0$ ($a=1,b=0$) and $f_y(0,0)=D_{\\mathbf j}f=0$ ($a=0,b=1$).",
       "why": "Partials are the directional derivatives along $\\mathbf i$ and $\\mathbf j$."
      },
      {
       "do": "For $\\mathbf u=\\langle\\tfrac1{\\sqrt2},\\tfrac1{\\sqrt2}\\rangle$: $D_{\\mathbf u}f(0,0)=\\tfrac12\\cdot\\tfrac1{\\sqrt2}=\\tfrac{\\sqrt2}{4}$, whereas $f_xa+f_yb=0$.",
       "why": "Direct comparison."
      },
      {
       "do": "If $f$ were differentiable at $(0,0)$, the directional derivative formula would force $D_{\\mathbf u}f(0,0)=0$ for all $\\mathbf u$. It does not, so $f$ is **not** differentiable at the origin.",
       "why": "Contrapositive of the directional derivative theorem."
      },
      {
       "do": "Yet $f$ is continuous at the origin: $|f(x,y)|=|y|\\cdot\\dfrac{x^2}{x^2+y^2}\\le|y|\\to0$.",
       "why": "Squeeze Theorem (14.2); so continuity plus existence of all directional derivatives still does not give differentiability."
      }
     ],
     "answer": "$D_{\\mathbf u}f(0,0)=a^2b$ for every unit $\\mathbf u$; since this is not $f_xa+f_yb=0$, $f$ is not differentiable at $(0,0)$.",
     "takeaway": "Existence of every directional derivative is weaker than differentiability. The map $\\mathbf u\\mapsto D_{\\mathbf u}f$ is a linear function of $\\mathbf u$ (a dot product) precisely when the tangent-plane approximation works."
    }
   ]
  },
  {
   "id": "gradient",
   "title": "The gradient vector",
   "blocks": [
    {
     "kind": "p",
     "text": "The formula $D_{\\mathbf u}f=f_xa+f_yb$ has the shape of a dot product: one vector made from $f$, the other from the direction. Naming the first vector separates *what $f$ is doing at the point* from *which way we look*."
    },
    {
     "kind": "definition",
     "title": "Gradient",
     "body": [
      {
       "kind": "p",
       "text": "If $f$ is a function of $x$ and $y$, its gradient is the vector function"
      },
      {
       "kind": "math",
       "tex": "\\nabla f(x,y)=\\langle f_x(x,y),\\,f_y(x,y)\\rangle=\\frac{\\partial f}{\\partial x}\\,\\mathbf i+\\frac{\\partial f}{\\partial y}\\,\\mathbf j."
      },
      {
       "kind": "p",
       "text": "Read $\\nabla f$ as “del $f$” or “grad $f$”. At each point it is a vector in the $xy$-plane (not in 3-space)."
      }
     ],
     "id": "def-gradient"
    },
    {
     "kind": "theorem",
     "title": "Directional derivative as a dot product",
     "body": [
      {
       "kind": "p",
       "text": "If $f$ is differentiable at $(x,y)$ and $\\mathbf u$ is a unit vector, then"
      },
      {
       "kind": "math",
       "tex": "D_{\\mathbf u}f(x,y)=\\nabla f(x,y)\\cdot\\mathbf u."
      }
     ],
     "id": "thm-du-dot"
    },
    {
     "kind": "p",
     "text": "This is just the directional derivative formula rewritten, but the rewriting pays off: the geometry of the dot product (Chapter 12), $\\mathbf a\\cdot\\mathbf b=|\\mathbf a||\\mathbf b|\\cos\\theta$, will immediately tell us which direction is steepest."
    },
    {
     "kind": "why",
     "title": "Why does one vector suffice?",
     "body": [
      {
       "kind": "p",
       "text": "Infinitely many directions, yet just two numbers $f_x,f_y$ determine every directional rate. That is the content of differentiability: locally $f$ is a linear function plus a small error, and a linear function $\\ell(\\mathbf h)=\\nabla f\\cdot\\mathbf h$ on $\\mathbb R^2$ is determined by its values on the two basis vectors. In the language of the linear approximation, $f(\\mathbf x_0+\\mathbf h)\\approx f(\\mathbf x_0)+\\nabla f(\\mathbf x_0)\\cdot\\mathbf h$."
      }
     ]
    },
    {
     "kind": "connection",
     "title": "Algebraic interpretation and rules",
     "body": [
      {
       "kind": "p",
       "text": "Since $\\nabla$ just collects partial derivatives, the familiar rules carry over componentwise: $\\nabla(f+g)=\\nabla f+\\nabla g$, $\\nabla(cf)=c\\nabla f$, $\\nabla(fg)=f\\nabla g+g\\nabla f$, and for a differentiable one-variable $\\phi$, $\\nabla(\\phi\\circ f)=\\phi'(f)\\nabla f$ (chain rule). The linear approximation of 14.4 reads $L(\\mathbf x)=f(\\mathbf x_0)+\\nabla f(\\mathbf x_0)\\cdot(\\mathbf x-\\mathbf x_0)$, and the chain rule of 14.5 along a curve $\\mathbf r(t)$ reads $\\frac{d}{dt}f(\\mathbf r(t))=\\nabla f(\\mathbf r(t))\\cdot\\mathbf r'(t)$."
      }
     ]
    },
    {
     "kind": "viz",
     "viz": {
      "id": "gradient-explorer",
      "caption": "The saddle $f(x,y)=xy$. Put the point at $(1,2)$: the gradient arrow is $\\langle2,1\\rangle$. Rotate the direction slider and confirm $D_{\\mathbf u}f=2\\cos\\theta+\\sin\\theta$. Now move the point onto the origin: the gradient shrinks to zero and every directional derivative is $0$.",
      "config": {
       "f": "x y",
       "a": 1,
       "b": 2,
       "range": 3
      }
     }
    }
   ]
  },
  {
   "id": "three-variables",
   "title": "Functions of three variables",
   "blocks": [
    {
     "kind": "p",
     "text": "Nothing above depended on having two variables. For $f(x,y,z)$ and a unit vector $\\mathbf u=\\langle a,b,c\\rangle$ in space,"
    },
    {
     "kind": "math",
     "tex": "D_{\\mathbf u}f(x_0,y_0,z_0)=\\lim_{h\\to0}\\frac{f(x_0+ha,y_0+hb,z_0+hc)-f(x_0,y_0,z_0)}{h},"
    },
    {
     "kind": "p",
     "text": "and if $f$ is differentiable, the same chain-rule proof (now with three intermediate variables) gives"
    },
    {
     "kind": "math",
     "tex": "\\nabla f=\\langle f_x,f_y,f_z\\rangle,\\qquad D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u=f_xa+f_yb+f_zc."
    },
    {
     "kind": "p",
     "text": "In vector notation, with $\\mathbf x_0$ the base point, $D_{\\mathbf u}f(\\mathbf x_0)=\\lim_{h\\to0}[f(\\mathbf x_0+h\\mathbf u)-f(\\mathbf x_0)]/h$ — the same formula in any number of dimensions. Interpretation: if $f$ is, say, the concentration of a pollutant in a room, $D_{\\mathbf u}f$ is how fast the concentration changes per metre as you move through the point in direction $\\mathbf u$. There is no longer a graph to look at (it would live in 4D), but level *surfaces* $f=k$ take over the role of contour lines."
    },
    {
     "kind": "example",
     "title": "A directional derivative in space",
     "problem": [
      {
       "kind": "p",
       "text": "Let $f(x,y,z)=xy^2+yz^3$. Find $D_{\\mathbf u}f(1,-1,2)$ in the direction of $\\mathbf v=\\langle2,1,-2\\rangle$."
      }
     ],
     "steps": [
      {
       "do": "$|\\mathbf v|=\\sqrt{4+1+4}=3$, so $\\mathbf u=\\langle\\tfrac23,\\tfrac13,-\\tfrac23\\rangle$.",
       "why": "Normalize the direction vector."
      },
      {
       "do": "$\\nabla f=\\langle y^2,\\;2xy+z^3,\\;3yz^2\\rangle$.",
       "why": "Partial derivatives in $x$, $y$, $z$ separately."
      },
      {
       "do": "At $(1,-1,2)$: $\\nabla f=\\langle1,\\;-2+8,\\;-12\\rangle=\\langle1,6,-12\\rangle$.",
       "why": "Evaluate at the given point (not at the tip of $\\mathbf v$!)."
      },
      {
       "do": "$D_{\\mathbf u}f=1\\cdot\\tfrac23+6\\cdot\\tfrac13+(-12)(-\\tfrac23)=\\tfrac{2+6+24}{3}=\\tfrac{32}{3}$.",
       "why": "$f$ is a polynomial, hence differentiable, so $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$."
      }
     ],
     "answer": "$D_{\\mathbf u}f(1,-1,2)=\\dfrac{32}{3}$."
    }
   ]
  },
  {
   "id": "maximizing",
   "title": "Maximizing the directional derivative",
   "blocks": [
    {
     "kind": "p",
     "text": "Standing at a point on a hillside, in which direction should you step to climb most steeply? The dot-product form answers this at once."
    },
    {
     "kind": "theorem",
     "title": "Maximum rate of change",
     "body": [
      {
       "kind": "p",
       "text": "Suppose $f$ (of two or three variables) is differentiable at $\\mathbf x_0$ and $\\nabla f(\\mathbf x_0)\\ne\\mathbf 0$. Then, over all unit vectors $\\mathbf u$:"
      },
      {
       "kind": "list",
       "items": [
        "the maximum value of $D_{\\mathbf u}f(\\mathbf x_0)$ is $|\\nabla f(\\mathbf x_0)|$, attained exactly when $\\mathbf u=\\nabla f(\\mathbf x_0)/|\\nabla f(\\mathbf x_0)|$;",
        "the minimum value is $-|\\nabla f(\\mathbf x_0)|$, attained exactly in the direction $-\\nabla f(\\mathbf x_0)$;",
        "$D_{\\mathbf u}f(\\mathbf x_0)=0$ exactly for directions perpendicular to $\\nabla f(\\mathbf x_0)$."
       ]
      },
      {
       "kind": "p",
       "text": "If $\\nabla f(\\mathbf x_0)=\\mathbf 0$, every directional derivative at $\\mathbf x_0$ is $0$."
      }
     ],
     "id": "thm-max-rate"
    },
    {
     "kind": "proof",
     "of": "Maximum rate of change",
     "assumptions": [
      "$f$ is differentiable at $\\mathbf x_0$, so $D_{\\mathbf u}f(\\mathbf x_0)=\\nabla f(\\mathbf x_0)\\cdot\\mathbf u$ for every unit $\\mathbf u$.",
      "$\\nabla f(\\mathbf x_0)\\neq\\mathbf 0$ (for the statements about attainment)."
     ],
     "strategy": "Write the dot product with the angle formula; then only $\\cos\\theta$ varies with $\\mathbf u$, and $\\cos\\theta$ has known extremes.",
     "steps": [
      {
       "claim": "$D_{\\mathbf u}f(\\mathbf x_0)=\\nabla f(\\mathbf x_0)\\cdot\\mathbf u$.",
       "justification": "Directional derivative as a dot product; uses differentiability.",
       "uses": [
        "Directional derivative formula"
       ]
      },
      {
       "claim": "$\\nabla f\\cdot\\mathbf u=|\\nabla f|\\,|\\mathbf u|\\cos\\theta=|\\nabla f|\\cos\\theta$, where $\\theta\\in[0,\\pi]$ is the angle between $\\nabla f(\\mathbf x_0)$ and $\\mathbf u$.",
       "justification": "Geometric form of the dot product (Chapter 12), valid for nonzero vectors; $|\\mathbf u|=1$.",
       "uses": [
        "Dot product angle formula"
       ]
      },
      {
       "claim": "$-|\\nabla f|\\le D_{\\mathbf u}f(\\mathbf x_0)\\le|\\nabla f|$.",
       "justification": "$-1\\le\\cos\\theta\\le1$ and $|\\nabla f|>0$ is a fixed number independent of $\\mathbf u$."
      },
      {
       "claim": "Equality on the right holds iff $\\cos\\theta=1$, i.e. $\\theta=0$, i.e. $\\mathbf u$ points the same way as $\\nabla f$: $\\mathbf u=\\nabla f/|\\nabla f|$.",
       "justification": "$\\cos\\theta=1$ on $[0,\\pi]$ only at $\\theta=0$; the only unit vector at angle $0$ to $\\nabla f$ is its normalization."
      },
      {
       "claim": "Equality on the left holds iff $\\theta=\\pi$, i.e. $\\mathbf u=-\\nabla f/|\\nabla f|$.",
       "justification": "$\\cos\\theta=-1$ on $[0,\\pi]$ only at $\\theta=\\pi$."
      },
      {
       "claim": "$D_{\\mathbf u}f(\\mathbf x_0)=0$ iff $\\cos\\theta=0$ iff $\\theta=\\pi/2$, i.e. $\\mathbf u\\perp\\nabla f(\\mathbf x_0)$.",
       "justification": "$|\\nabla f|\\ne0$, so the product vanishes only when the cosine does."
      },
      {
       "claim": "If $\\nabla f(\\mathbf x_0)=\\mathbf 0$ then $D_{\\mathbf u}f=\\mathbf 0\\cdot\\mathbf u=0$ for all $\\mathbf u$.",
       "justification": "Dot product with the zero vector."
      }
     ],
     "conclusion": "The gradient points in the direction of steepest ascent, its length is the steepest rate, the opposite direction is steepest descent, and the perpendicular directions are the directions of zero instantaneous change.",
     "theoremId": "thm-max-rate",
     "ifAssumptionFails": "Without differentiability $D_{\\mathbf u}f$ need not be $\\nabla f\\cdot\\mathbf u$ at all. For $f=x^2y/(x^2+y^2)$ at the origin, $\\nabla f(0,0)=\\mathbf 0$ yet $D_{\\mathbf u}f(0,0)=a^2b$ reaches its maximum $\\tfrac{2}{3\\sqrt3}$ at $\\mathbf u=\\langle\\pm\\sqrt{2/3},\\sqrt{1/3}\\rangle$, a direction the (zero) gradient knows nothing about."
    },
    {
     "kind": "example",
     "title": "Steepest direction and steepest rate",
     "problem": [
      {
       "kind": "p",
       "text": "For $f(x,y)=x^2+3y^2$, find the direction in which $f$ increases fastest at $(2,1)$, and the maximum rate."
      }
     ],
     "steps": [
      {
       "do": "$\\nabla f=\\langle2x,6y\\rangle$, so $\\nabla f(2,1)=\\langle4,6\\rangle$.",
       "why": "Gradient = vector of partials."
      },
      {
       "do": "Direction: $\\mathbf u=\\dfrac{\\langle4,6\\rangle}{\\sqrt{52}}=\\dfrac{\\langle2,3\\rangle}{\\sqrt{13}}$.",
       "why": "Maximum rate theorem: steepest ascent is along $\\nabla f$; normalize to get a unit direction."
      },
      {
       "do": "Maximum rate $=|\\nabla f(2,1)|=\\sqrt{16+36}=2\\sqrt{13}\\approx7.21$.",
       "why": "Same theorem: the maximum value of $D_{\\mathbf u}f$ is the length of the gradient."
      }
     ],
     "answer": "Fastest increase in direction $\\langle2,3\\rangle/\\sqrt{13}$, at rate $2\\sqrt{13}$.",
     "takeaway": "Notice the steepest direction is *not* toward or away from the minimum at the origin (that would be $\\langle2,1\\rangle$); the stronger $y$-curvature tilts the gradient toward the $y$-direction. Try it in the explorer."
    },
    {
     "kind": "viz",
     "viz": {
      "id": "gradient-explorer",
      "caption": "Set the point to $(2,1)$ on $f=x^2+3y^2$. Rotate the direction slider until $D_{\\mathbf u}f$ is largest: the arrow aligns with the gradient and the readout shows $2\\sqrt{13}\\approx7.21$. Turn 90° and the readout passes through $0$ as the arrow becomes tangent to the elliptical contour.",
      "config": {
       "f": "x^2 + 3y^2",
       "a": 2,
       "b": 1,
       "range": 3
      }
     }
    }
   ]
  },
  {
   "id": "level-curves",
   "title": "The gradient is perpendicular to level curves",
   "blocks": [
    {
     "kind": "p",
     "text": "A level curve $f(x,y)=k$ is where $f$ does not change. Moving along it, the rate of change of $f$ should be zero; by the maximum-rate theorem, zero rate happens exactly perpendicular to $\\nabla f$. So the curve should run perpendicular to the gradient. Here is a proof that does not rely on that heuristic."
    },
    {
     "kind": "theorem",
     "title": "Gradient is orthogonal to level curves",
     "body": [
      {
       "kind": "p",
       "text": "Let $f$ be differentiable at $P=(x_0,y_0)$ with $f(x_0,y_0)=k$, and let $\\mathbf r(t)=\\langle x(t),y(t)\\rangle$ be a differentiable curve lying in the level set $f(x,y)=k$ with $\\mathbf r(t_0)=(x_0,y_0)$ and $\\mathbf r'(t_0)\\ne\\mathbf 0$. Then"
      },
      {
       "kind": "math",
       "tex": "\\nabla f(x_0,y_0)\\cdot\\mathbf r'(t_0)=0."
      },
      {
       "kind": "p",
       "text": "Hence if $\\nabla f(x_0,y_0)\\ne\\mathbf 0$, the gradient is a normal vector to the level curve at $P$."
      }
     ],
     "id": "thm-grad-perp"
    },
    {
     "kind": "proof",
     "of": "Gradient is orthogonal to level curves",
     "assumptions": [
      "$f$ is differentiable at $\\mathbf r(t_0)$.",
      "$\\mathbf r$ is differentiable at $t_0$ and $f(\\mathbf r(t))=k$ for all $t$ near $t_0$.",
      "$\\mathbf r'(t_0)\\neq\\mathbf 0$ (so the curve has a genuine tangent direction) and, for the normal-vector conclusion, $\\nabla f(x_0,y_0)\\neq\\mathbf 0$."
     ],
     "strategy": "Differentiate the identity $f(\\mathbf r(t))=k$ with the chain rule.",
     "steps": [
      {
       "claim": "$\\dfrac{d}{dt}f(x(t),y(t))=\\dfrac{d}{dt}k=0$ for $t$ near $t_0$.",
       "justification": "The composition is constant because the curve stays in the level set."
      },
      {
       "claim": "$\\dfrac{d}{dt}f(x(t),y(t))\\Big|_{t_0}=f_x\\,x'(t_0)+f_y\\,y'(t_0)=\\nabla f(x_0,y_0)\\cdot\\mathbf r'(t_0)$.",
       "justification": "Chain Rule, Case 1 (14.5): hypotheses are differentiability of $f$ at $(x_0,y_0)$ and of $x,y$ at $t_0$.",
       "uses": [
        "Chain Rule (Case 1)"
       ]
      },
      {
       "claim": "$\\nabla f(x_0,y_0)\\cdot\\mathbf r'(t_0)=0$.",
       "justification": "Equate the two computations of the same derivative."
      },
      {
       "claim": "If $\\nabla f\\neq\\mathbf 0$ and $\\mathbf r'(t_0)\\ne\\mathbf 0$, they are perpendicular nonzero vectors, so $\\nabla f$ is normal to the tangent line of the curve.",
       "justification": "A zero dot product between nonzero vectors means a right angle (Chapter 12)."
      }
     ],
     "conclusion": "At each regular point of a level curve, $\\nabla f$ is perpendicular to the curve and points toward higher values of $f$.",
     "theoremId": "thm-grad-perp",
     "ifAssumptionFails": "If $\\nabla f(P)=\\mathbf 0$ the dot-product equation is vacuous and the level set need not be a smooth curve at all: for $f=xy$ the level set $xy=0$ is two crossing lines at the origin, where $\\nabla f=\\mathbf 0$ and there is no single tangent direction. If $\\mathbf r'(t_0)=\\mathbf 0$ the curve may have a cusp and “tangent direction” has no meaning. If $f$ is not differentiable the chain rule step is unavailable."
    },
    {
     "kind": "why",
     "title": "Geometric meaning on a contour map",
     "body": [
      {
       "kind": "p",
       "text": "Draw the gradient at many points of a contour map: the arrows cross each contour at right angles, pointing uphill, and they are long where contours are packed tightly (steep) and short where contours are spread out (gentle). A hiker who always walks along $\\nabla f$ crosses contours head-on — the path water would take in reverse."
      }
     ]
    },
    {
     "kind": "viz",
     "viz": {
      "id": "gradient-explorer",
      "caption": "Try $f(x,y)=\\sin x+\\cos y$. Drag the point around and observe that the gradient arrow is always perpendicular to the contour through the point. Find a point where the gradient vanishes (for instance $(\\pi/2,0)$, a peak): the direction readout is $0$ in every direction.",
      "config": {
       "f": "sin(x) + cos(y)",
       "a": 0.5,
       "b": 1,
       "range": 4
      }
     }
    }
   ]
  },
  {
   "id": "level-surfaces",
   "title": "Tangent planes to level surfaces",
   "blocks": [
    {
     "kind": "p",
     "text": "In three variables the same argument applies to a level surface $S: F(x,y,z)=k$. Every differentiable curve $\\mathbf r(t)$ on $S$ through $P=(x_0,y_0,z_0)$ satisfies $F(\\mathbf r(t))=k$, so the chain rule gives $\\nabla F(P)\\cdot\\mathbf r'(t_0)=0$. Thus $\\nabla F(P)$ is perpendicular to the tangent vector of *every* curve on $S$ through $P$. All those tangent vectors therefore lie in one plane — the plane through $P$ with normal $\\nabla F(P)$. That plane is the natural definition of the tangent plane."
    },
    {
     "kind": "definition",
     "title": "Tangent plane and normal line to a level surface",
     "body": [
      {
       "kind": "p",
       "text": "Let $F$ be differentiable at $P(x_0,y_0,z_0)$ on the surface $F(x,y,z)=k$, with $\\nabla F(x_0,y_0,z_0)\\neq\\mathbf 0$. The **tangent plane** to the surface at $P$ is"
      },
      {
       "kind": "math",
       "tex": "F_x(x_0,y_0,z_0)(x-x_0)+F_y(x_0,y_0,z_0)(y-y_0)+F_z(x_0,y_0,z_0)(z-z_0)=0,"
      },
      {
       "kind": "p",
       "text": "and the **normal line** at $P$ is the line through $P$ in the direction of $\\nabla F(P)$:"
      },
      {
       "kind": "math",
       "tex": "\\mathbf r(t)=\\langle x_0,y_0,z_0\\rangle+t\\,\\nabla F(x_0,y_0,z_0),\\qquad\\text{i.e.}\\quad\\frac{x-x_0}{F_x}=\\frac{y-y_0}{F_y}=\\frac{z-z_0}{F_z}"
      },
      {
       "kind": "p",
       "text": "(the symmetric form only when all three partials are nonzero)."
      }
     ],
     "id": "def-tangent-plane-level"
    },
    {
     "kind": "why",
     "title": "Why the condition $\\nabla F\\ne\\mathbf 0$?",
     "body": [
      {
       "kind": "p",
       "text": "A plane needs a nonzero normal vector. When $\\nabla F(P)=\\mathbf 0$ the equation above degenerates to $0=0$, and the surface may genuinely fail to have a tangent plane: the level surface $x^2+y^2-z^2=0$ is a double cone, and at its vertex $(0,0,0)$, where $\\nabla F=\\mathbf 0$, no single plane is tangent."
      }
     ]
    },
    {
     "kind": "example",
     "title": "Tangent plane and normal line to an ellipsoid",
     "problem": [
      {
       "kind": "p",
       "text": "Find the tangent plane and normal line to the ellipsoid $x^2+2y^2+3z^2=6$ at $(1,1,1)$."
      }
     ],
     "steps": [
      {
       "do": "Check the point: $1+2+3=6$. ✓",
       "why": "The point must lie on the level surface for the theorem to apply."
      },
      {
       "do": "$F(x,y,z)=x^2+2y^2+3z^2$, $\\nabla F=\\langle2x,4y,6z\\rangle$, $\\nabla F(1,1,1)=\\langle2,4,6\\rangle\\neq\\mathbf 0$.",
       "why": "$F$ is a polynomial, hence differentiable; nonzero gradient makes it a valid normal."
      },
      {
       "do": "Tangent plane: $2(x-1)+4(y-1)+6(z-1)=0$, i.e. $x+2y+3z=6$.",
       "why": "Point-normal form of a plane (Chapter 12) with normal $\\nabla F(P)$; we divided by 2."
      },
      {
       "do": "Normal line: $x=1+2t,\\;y=1+4t,\\;z=1+6t$ (equivalently $x=1+s,\\;y=1+2s,\\;z=1+3s$).",
       "why": "Line through $P$ along $\\nabla F(P)$; any nonzero multiple of the direction vector describes the same line."
      }
     ],
     "answer": "Tangent plane $x+2y+3z=6$; normal line $\\langle1,1,1\\rangle+s\\langle1,2,3\\rangle$.",
     "takeaway": "For a level surface you never solve for $z$; the gradient of $F$ is the normal vector."
    },
    {
     "kind": "viz",
     "viz": {
      "id": "level-surface",
      "caption": "The ellipsoid $x^2+2y^2+3z^2=6$ with the tangent plane at $(1,1,1)$. Rotate the view: the plane touches the surface at one point and the gradient $\\langle2,4,6\\rangle$ sticks straight out. Change $k$ to see the nested ellipsoids; the gradient always points to larger $k$.",
      "config": {
       "F": "x^2 + 2y^2 + 3z^2",
       "k": 6,
       "a": 1,
       "b": 1,
       "range": 3
      }
     }
    },
    {
     "kind": "connection",
     "title": "Back to 14.4: graphs are level surfaces",
     "body": [
      {
       "kind": "p",
       "text": "The graph $z=f(x,y)$ is the level surface $F(x,y,z)=f(x,y)-z=0$. Then $\\nabla F=\\langle f_x,f_y,-1\\rangle$ — never zero, because of the $-1$ — and the tangent-plane formula gives"
      },
      {
       "kind": "math",
       "tex": "f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)-(z-z_0)=0\\iff z-z_0=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0),"
      },
      {
       "kind": "p",
       "text": "exactly the tangent plane equation from 14.4. So the level-surface version strictly generalizes the graph version, and it also handles surfaces like spheres that are not graphs."
      }
     ]
    }
   ]
  },
  {
   "id": "significance",
   "title": "Significance of the gradient vector",
   "blocks": [
    {
     "kind": "p",
     "text": "Collecting the properties of $\\nabla f$ at a point where $f$ is differentiable and $\\nabla f\\ne\\mathbf 0$:"
    },
    {
     "kind": "list",
     "items": [
      "**Rates:** $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ for every unit $\\mathbf u$ (it is the derivative of $f$ in vector form).",
      "**Direction:** $\\nabla f$ points in the direction of fastest increase; $-\\nabla f$ of fastest decrease.",
      "**Size:** $|\\nabla f|$ is that fastest rate.",
      "**Orthogonality:** $\\nabla f$ is perpendicular to the level curve (2 variables) or level surface (3 variables) through the point."
     ]
    },
    {
     "kind": "heading",
     "text": "Steepest ascent and gradient descent"
    },
    {
     "kind": "p",
     "text": "A path that always heads in the direction of steepest ascent solves $\\mathbf r'(t)=\\nabla f(\\mathbf r(t))$; such curves cross every contour at right angles. Reversing the sign gives steepest descent. Numerically, **gradient descent** takes small steps $\\mathbf x_{n+1}=\\mathbf x_n-\\eta\\,\\nabla f(\\mathbf x_n)$ with a step size $\\eta>0$; each step locally decreases $f$ as fast as possible for its length. It is the workhorse for minimizing functions of thousands or millions of variables in machine learning. In 14.7 we will see that the points where these flows stop, $\\nabla f=\\mathbf 0$, are the critical points."
    },
    {
     "kind": "heading",
     "text": "Physics: heat flow and electric fields"
    },
    {
     "kind": "p",
     "text": "Heat flows from hot to cold, and Fourier's law says the heat flux is $-K\\nabla T$: it goes in the direction of fastest temperature *decrease*, with magnitude proportional to how steep the temperature drop is, and it crosses the isotherms (level curves/surfaces of $T$) at right angles. Similarly the electric field is $\\mathbf E=-\\nabla V$ for an electric potential $V$, so field lines are perpendicular to equipotential surfaces. These are the first examples of the gradient vector fields studied in Chapter 16."
    },
    {
     "kind": "connection",
     "title": "Connections",
     "body": [
      {
       "kind": "list",
       "items": [
        "**Single-variable calculus:** $D_{\\mathbf u}f$ is the ordinary derivative of $f$ restricted to a line, and $\\nabla f$ plays the role of $f'$ in $f(\\mathbf x_0+\\mathbf h)\\approx f(\\mathbf x_0)+\\nabla f\\cdot\\mathbf h$.",
        "**Chapter 12 (vectors):** unit vectors, the angle form of the dot product, and point-normal planes are exactly what the maximum-rate theorem and tangent planes use.",
        "**Chapter 13 (vector functions):** curves $\\mathbf r(t)$ on level sets and their tangent vectors $\\mathbf r'(t)$ are the heart of the orthogonality proof.",
        "**14.4–14.5:** differentiability provides the formula $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ via the chain rule; the 14.4 tangent plane is the special case $F=f(x,y)-z$.",
        "**Ahead:** 14.7 finds extrema where $\\nabla f=\\mathbf 0$; 14.8 (Lagrange multipliers) uses that at a constrained extremum $\\nabla f$ is parallel to the normal $\\nabla g$ of the constraint curve."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "mistakes",
   "title": "Common mistakes",
   "blocks": [
    {
     "kind": "warning",
     "title": "Using a non-unit direction vector",
     "body": [
      {
       "kind": "p",
       "text": "$\\nabla f\\cdot\\mathbf v$ with $|\\mathbf v|\\ne1$ is $|\\mathbf v|$ times the directional derivative. Always divide by $|\\mathbf v|$ first. (Exception: the *sign* of $\\nabla f\\cdot\\mathbf v$ is already correct, which is enough for questions like “is $f$ increasing in this direction?”.)"
      }
     ]
    },
    {
     "kind": "warning",
     "title": "Evaluating the gradient at the wrong point",
     "body": [
      {
       "kind": "p",
       "text": "The gradient must be evaluated at the base point $P$, not at the tip of the direction vector, and not at the point you are heading *toward*. In “the direction from $P=(1,2)$ toward $Q=(4,6)$”, use $\\nabla f(1,2)$ and $\\mathbf u=\\overrightarrow{PQ}/|\\overrightarrow{PQ}|=\\langle3,4\\rangle/5$."
      }
     ]
    },
    {
     "kind": "warning",
     "title": "Saying the gradient points along the level curve",
     "body": [
      {
       "kind": "p",
       "text": "The gradient is *perpendicular* (normal) to level curves and level surfaces, not tangent. Along the level curve the rate of change is $0$; along the gradient it is maximal. A mental check: on a topographic map, the steepest path cuts straight across the contour lines."
      }
     ]
    },
    {
     "kind": "warning",
     "title": "Applying $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ without differentiability",
     "body": [
      {
       "kind": "p",
       "text": "The formula requires $f$ to be differentiable at the point. Existence of $f_x$ and $f_y$, or even of all directional derivatives, is not enough (see $x^2y/(x^2+y^2)$ at the origin). For a piecewise-defined function at the seam, compute from the limit definition."
      }
     ]
    },
    {
     "kind": "warning",
     "title": "Confusing the gradient of $f(x,y)$ with a normal to the graph",
     "body": [
      {
       "kind": "p",
       "text": "$\\nabla f(x,y)=\\langle f_x,f_y\\rangle$ lives in the $xy$-plane and is normal to the *level curves* of $f$. A normal to the *graph* $z=f(x,y)$ in 3-space is $\\langle f_x,f_y,-1\\rangle=\\nabla F$ for $F=f(x,y)-z$."
      }
     ]
    },
    {
     "kind": "warning",
     "title": "Reporting the maximizing direction as the maximum rate (or vice versa)",
     "body": [
      {
       "kind": "p",
       "text": "The *direction* of steepest increase is the unit vector $\\nabla f/|\\nabla f|$; the *rate* is the scalar $|\\nabla f|$. And the minimum rate is $-|\\nabla f|$, not $0$."
      }
     ]
    }
   ]
  }
 ],
 "exercises": [
  {
   "id": "14.6-E1",
   "difficulty": "introductory",
   "type": "computational",
   "statement": "Let $f(x,y)=x^3-2xy+y^2$. Find the directional derivative of $f$ at $(1,2)$ in the direction of $\\mathbf v=\\langle 4,-3\\rangle$.",
   "hints": [
    "Is $\\mathbf v$ already a unit vector? Compute $|\\mathbf v|$ first.",
    "Find $\\nabla f(1,2)$, then dot it with $\\mathbf v/|\\mathbf v|$."
   ],
   "solutionSteps": [
    {
     "do": "$|\\mathbf v|=\\sqrt{16+9}=5$, so $\\mathbf u=\\langle \\tfrac45,-\\tfrac35\\rangle$.",
     "why": "The directional derivative is defined for unit vectors; dividing by the length keeps the direction and makes the rate per unit distance."
    },
    {
     "do": "$f_x=3x^2-2y$, $f_y=-2x+2y$, so $\\nabla f(1,2)=\\langle 3-4,\\,-2+4\\rangle=\\langle -1,2\\rangle$.",
     "why": "Ordinary partial differentiation, holding the other variable fixed."
    },
    {
     "do": "$D_{\\mathbf u}f(1,2)=\\nabla f(1,2)\\cdot\\mathbf u=(-1)\\tfrac45+2\\left(-\\tfrac35\\right)=-\\tfrac{4}{5}-\\tfrac{6}{5}=-2$.",
     "why": "$f$ is a polynomial, so its partials are continuous and $f$ is differentiable; that is the hypothesis under which $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ holds."
    }
   ],
   "commonMistakes": [
    "Dotting with $\\langle4,-3\\rangle$ itself and reporting $-10$ (five times too large).",
    "Evaluating the gradient at the wrong point, or at $\\mathbf v$."
   ],
   "finalAnswer": "$D_{\\mathbf u}f(1,2)=-2$: moving from $(1,2)$ in that direction, $f$ decreases at $2$ units per unit distance.",
   "check": {
    "kind": "number",
    "expected": -2,
    "tolerance": 1e-06
   },
   "references": [
    "14.6/computing",
    "14.6/gradient",
    "14.6/examples-directional"
   ]
  },
  {
   "id": "14.6-E2",
   "difficulty": "introductory",
   "type": "computational",
   "statement": "Let $f(x,y)=xy^2+x^2$. Find the rate of change of $f$ at $(1,2)$ in the direction of $\\mathbf v=\\langle 2,-1\\rangle$. Give the exact value and a decimal.",
   "hints": [
    "$|\\mathbf v|\\neq 1$. What do you have to do before taking a dot product?",
    "$\\nabla f=\\langle y^2+2x,\\;2xy\\rangle$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla f(1,2)=\\langle 4+2,\\;4\\rangle=\\langle 6,4\\rangle$.",
     "why": "Partial derivatives evaluated at the point; $f$ is a polynomial, hence differentiable, so the gradient formula applies."
    },
    {
     "do": "$|\\mathbf v|=\\sqrt5$, so $\\mathbf u=\\tfrac{1}{\\sqrt5}\\langle 2,-1\\rangle$.",
     "why": "Only a unit vector measures the change per unit of distance travelled; otherwise the answer would scale with the arrow's length."
    },
    {
     "do": "$D_{\\mathbf u}f(1,2)=\\tfrac{1}{\\sqrt5}(12-4)=\\tfrac{8}{\\sqrt5}=\\tfrac{8\\sqrt5}{5}\\approx 3.5777$.",
     "why": "$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ for differentiable $f$."
    }
   ],
   "commonMistakes": [
    "Reporting $\\nabla f\\cdot\\mathbf v=8$, forgetting to normalize; that is $|\\mathbf v|$ times the true rate.",
    "Normalizing the gradient instead of the direction vector."
   ],
   "finalAnswer": "$\\dfrac{8}{\\sqrt5}\\approx 3.5777$.",
   "check": {
    "kind": "number",
    "expected": 3.5777,
    "tolerance": 0.001
   },
   "references": [
    "14.6/directional-derivative",
    "14.6/computing"
   ]
  },
  {
   "id": "14.6-E3",
   "difficulty": "introductory",
   "type": "computational",
   "statement": "Let $f(x,y)=x^2\\sin y$ and let $\\mathbf u$ be the unit vector making angle $\\theta=\\pi/3$ with the positive $x$-axis. Find $D_{\\mathbf u}f(x,y)$ as a function of $x$ and $y$.",
   "hints": [
    "A unit vector at angle $\\theta$ is $\\langle\\cos\\theta,\\sin\\theta\\rangle$.",
    "Then $D_{\\mathbf u}f=f_x\\cos\\theta+f_y\\sin\\theta$."
   ],
   "solutionSteps": [
    {
     "do": "$\\mathbf u=\\langle\\cos\\tfrac\\pi3,\\sin\\tfrac\\pi3\\rangle=\\langle\\tfrac12,\\tfrac{\\sqrt3}{2}\\rangle$.",
     "why": "Every unit vector in the plane has this form; it already has length $1$, so no normalizing is needed."
    },
    {
     "do": "$f_x=2x\\sin y$, $f_y=x^2\\cos y$.",
     "why": "Product of a function of $x$ and a function of $y$: each partial differentiates one factor only."
    },
    {
     "do": "$D_{\\mathbf u}f=\\tfrac12(2x\\sin y)+\\tfrac{\\sqrt3}{2}x^2\\cos y=x\\sin y+\\tfrac{\\sqrt3}{2}x^2\\cos y$.",
     "why": "$f$ has continuous partials everywhere, so it is differentiable and $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ at every point."
    }
   ],
   "commonMistakes": [
    "Swapping $\\cos$ and $\\sin$ of the angle (using $\\langle\\tfrac{\\sqrt3}{2},\\tfrac12\\rangle$, the angle $\\pi/6$).",
    "Using the angle in degrees inside the trigonometric functions."
   ],
   "finalAnswer": "$D_{\\mathbf u}f(x,y)=x\\sin y+\\dfrac{\\sqrt3}{2}\\,x^2\\cos y$.",
   "check": {
    "kind": "expression",
    "expected": "x sin(y) + (sqrt(3)/2) x^2 cos(y)",
    "variables": [
     "x",
     "y"
    ]
   },
   "references": [
    "14.6/computing"
   ]
  },
  {
   "id": "14.6-E4",
   "difficulty": "introductory",
   "type": "conceptual",
   "statement": "At a point $P$, a differentiable function $f$ has $\\nabla f(P)=\\langle 3,-4\\rangle$. In which unit direction does $f$ increase most rapidly at $P$?",
   "hints": [
    "The directional derivative is $|\\nabla f|\\cos\\theta$, where $\\theta$ is the angle between $\\nabla f$ and $\\mathbf u$.",
    "The answer must be a *unit* vector."
   ],
   "solutionSteps": [
    {
     "do": "$D_{\\mathbf u}f(P)=\\nabla f(P)\\cdot\\mathbf u=|\\nabla f(P)|\\cos\\theta$.",
     "why": "Geometric form of the dot product from Chapter 12, with $|\\mathbf u|=1$."
    },
    {
     "do": "This is largest when $\\cos\\theta=1$, that is $\\mathbf u$ points along $\\nabla f(P)$: $\\mathbf u=\\langle3,-4\\rangle/5=\\langle\\tfrac35,-\\tfrac45\\rangle$, and the maximal rate is $|\\nabla f(P)|=5$.",
     "why": "$\\cos\\theta\\le1$ with equality only at $\\theta=0$."
    },
    {
     "do": "$\\langle\\tfrac45,\\tfrac35\\rangle$ is perpendicular to the gradient (rate $0$, along the level curve) and $\\langle-\\tfrac35,\\tfrac45\\rangle$ is the direction of fastest decrease.",
     "why": "$\\cos\\theta=0$ and $\\cos\\theta=-1$ respectively."
    }
   ],
   "commonMistakes": [
    "Choosing $\\langle3,-4\\rangle$ itself, which has the right direction but is not a unit vector.",
    "Confusing the direction of steepest ascent with the direction along the level curve."
   ],
   "finalAnswer": "$\\mathbf u=\\langle\\tfrac35,-\\tfrac45\\rangle$ (with maximal rate $5$).",
   "check": {
    "kind": "choice",
    "options": [
     "$\\langle 3,-4\\rangle$",
     "$\\langle \\tfrac35,-\\tfrac45\\rangle$",
     "$\\langle \\tfrac45,\\tfrac35\\rangle$",
     "$\\langle -\\tfrac35,\\tfrac45\\rangle$"
    ],
    "correctIndex": 1
   },
   "references": [
    "14.6/maximizing",
    "14.6/mistakes"
   ]
  },
  {
   "id": "14.6-E5",
   "difficulty": "intermediate",
   "type": "computational",
   "statement": "Let $f(x,y,z)=x^2+yz^2$. Find the maximum rate of change of $f$ at $(1,2,1)$ and the direction in which it occurs.",
   "hints": [
    "The maximum rate of change is the length of the gradient.",
    "$\\nabla f=\\langle 2x,\\;z^2,\\;2yz\\rangle$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla f(1,2,1)=\\langle 2,1,4\\rangle$.",
     "why": "Three partial derivatives, each holding the other two variables fixed."
    },
    {
     "do": "Maximum rate $=|\\nabla f(1,2,1)|=\\sqrt{4+1+16}=\\sqrt{21}\\approx4.583$.",
     "why": "$D_{\\mathbf u}f=|\\nabla f|\\cos\\theta$ is largest at $\\theta=0$; $f$ is a polynomial, so differentiable, and the theorem applies in three variables exactly as in two."
    },
    {
     "do": "It occurs in the direction $\\mathbf u=\\tfrac{1}{\\sqrt{21}}\\langle2,1,4\\rangle$.",
     "why": "The maximizing unit vector is the normalized gradient."
    }
   ],
   "commonMistakes": [
    "Reporting the vector $\\langle2,1,4\\rangle$ as the maximum rate: the rate is a scalar.",
    "Forgetting the $z$-component and answering $\\sqrt5$."
   ],
   "finalAnswer": "Maximum rate $\\sqrt{21}\\approx4.583$, in the direction $\\langle2,1,4\\rangle/\\sqrt{21}$.",
   "check": {
    "kind": "number",
    "expected": 4.58257569495584,
    "tolerance": 0.001
   },
   "references": [
    "14.6/three-variables",
    "14.6/maximizing"
   ]
  },
  {
   "id": "14.6-E6",
   "difficulty": "intermediate",
   "type": "geometric",
   "statement": "Find the tangent plane to the surface $xy+yz+zx=11$ at the point $(1,2,3)$. Write it in the form $z=\\ldots$ as a function of $x$ and $y$.",
   "hints": [
    "Treat the surface as a level surface $F(x,y,z)=11$ with $F=xy+yz+zx$.",
    "The gradient $\\nabla F(1,2,3)$ is a normal vector to the tangent plane."
   ],
   "solutionSteps": [
    {
     "do": "Check: $2+6+3=11$, so the point lies on the surface.",
     "why": "A tangent plane at $P$ only makes sense if $P$ is on the surface."
    },
    {
     "do": "$\\nabla F=\\langle y+z,\\;x+z,\\;x+y\\rangle$, so $\\nabla F(1,2,3)=\\langle5,4,3\\rangle\\neq\\mathbf 0$.",
     "why": "The gradient is perpendicular to every curve on the level surface through $P$ (chain rule applied to $F(\\mathbf r(t))=11$), so it is a normal vector; it is nonzero, so it determines a plane."
    },
    {
     "do": "$5(x-1)+4(y-2)+3(z-3)=0$, i.e. $5x+4y+3z=22$.",
     "why": "Point-normal equation of a plane from Chapter 12."
    },
    {
     "do": "Solve for $z$: $z=\\dfrac{22-5x-4y}{3}$.",
     "why": "Allowed because the $z$-component of the normal, $3$, is nonzero."
    }
   ],
   "commonMistakes": [
    "Using $\\langle y,x,0\\rangle$ or another partial-only gradient: each variable appears in two terms.",
    "Plugging the point into the plane equation incorrectly and getting the constant wrong (e.g. $11$ instead of $22$)."
   ],
   "finalAnswer": "$5x+4y+3z=22$, i.e. $z=\\dfrac{22-5x-4y}{3}$.",
   "check": {
    "kind": "expression",
    "expected": "(22 - 5x - 4y)/3",
    "variables": [
     "x",
     "y"
    ]
   },
   "references": [
    "14.6/level-surfaces"
   ]
  },
  {
   "id": "14.6-E7",
   "difficulty": "intermediate",
   "type": "application",
   "statement": "The temperature on a metal plate is $T(x,y)=80-x^2-2y^2$ (degrees, with distance in cm). A bug sits at $(3,1)$ and wants to cool off as fast as possible. At what rate (degrees per cm) does the temperature change if it moves in the best direction? Give the exact value and a decimal.",
   "hints": [
    "Fastest cooling means fastest *decrease*: the direction of $-\\nabla T$.",
    "The rate in that direction is $-|\\nabla T|$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla T=\\langle -2x,-4y\\rangle$, so $\\nabla T(3,1)=\\langle-6,-4\\rangle$.",
     "why": "Partial derivatives of a polynomial; $T$ is differentiable."
    },
    {
     "do": "The temperature decreases fastest in the direction of $-\\nabla T(3,1)=\\langle6,4\\rangle$, i.e. $\\mathbf u=\\langle3,2\\rangle/\\sqrt{13}$ (away from the hot centre).",
     "why": "$D_{\\mathbf u}T=|\\nabla T|\\cos\\theta$ is smallest when $\\cos\\theta=-1$."
    },
    {
     "do": "Rate $=-|\\nabla T(3,1)|=-\\sqrt{36+16}=-\\sqrt{52}=-2\\sqrt{13}\\approx-7.211$ degrees per cm.",
     "why": "Value of $|\\nabla T|\\cos\\theta$ at $\\theta=\\pi$."
    }
   ],
   "commonMistakes": [
    "Giving $+2\\sqrt{13}$: the temperature is falling, so the rate is negative.",
    "Saying the minimum rate is $0$; that is the rate along the isotherm, not the fastest cooling."
   ],
   "finalAnswer": "$-2\\sqrt{13}\\approx-7.211$ degrees per cm, moving in the direction $\\langle3,2\\rangle/\\sqrt{13}$.",
   "check": {
    "kind": "number",
    "expected": -7.211102550927978,
    "tolerance": 0.001
   },
   "references": [
    "14.6/maximizing",
    "14.6/significance"
   ]
  },
  {
   "id": "14.6-E8",
   "difficulty": "intermediate",
   "type": "multi-concept",
   "statement": "Let $f(x,y)=x^2-xy+2y^2$. For which number $c$ is the directional derivative of $f$ at $(1,1)$ in the direction of $\\langle 1,c\\rangle$ equal to $0$? Interpret the answer in terms of the level curve of $f$ through $(1,1)$.",
   "hints": [
    "Normalizing $\\langle1,c\\rangle$ multiplies the directional derivative by a positive number, so it cannot change whether the result is zero.",
    "Zero rate means the direction is perpendicular to $\\nabla f(1,1)$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla f=\\langle 2x-y,\\;-x+4y\\rangle$, so $\\nabla f(1,1)=\\langle1,3\\rangle$.",
     "why": "Partial derivatives of a polynomial."
    },
    {
     "do": "$D_{\\mathbf u}f(1,1)=\\dfrac{\\langle1,3\\rangle\\cdot\\langle1,c\\rangle}{\\sqrt{1+c^2}}=\\dfrac{1+3c}{\\sqrt{1+c^2}}$.",
     "why": "$f$ is differentiable, so $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ with $\\mathbf u=\\langle1,c\\rangle/\\sqrt{1+c^2}$."
    },
    {
     "do": "This vanishes exactly when $1+3c=0$, i.e. $c=-\\tfrac13$.",
     "why": "A fraction is zero when its numerator is zero; the denominator is never zero."
    },
    {
     "do": "Interpretation: $\\langle1,-\\tfrac13\\rangle$ is tangent to the level curve $x^2-xy+2y^2=2$ at $(1,1)$; its slope $-\\tfrac13$ is the slope of that curve there.",
     "why": "The gradient is perpendicular to level curves, so the directions of zero change are exactly the tangent directions. (Implicit differentiation gives $y'=-f_x/f_y=-\\tfrac13$, the same result.)"
    }
   ],
   "commonMistakes": [
    "Solving $\\nabla f\\cdot\\langle1,c\\rangle=1$ or some other nonzero value.",
    "Getting $c=3$ by mixing up which component goes with which."
   ],
   "finalAnswer": "$c=-\\tfrac13$; that direction is tangent to the level curve through $(1,1)$.",
   "check": {
    "kind": "number",
    "expected": -0.3333333333333333,
    "tolerance": 0.0001
   },
   "references": [
    "14.6/computing",
    "14.6/level-curves"
   ]
  },
  {
   "id": "14.6-E9",
   "difficulty": "advanced",
   "type": "proof",
   "statement": "Let $f$ and $g$ be differentiable functions of $x$ and $y$. Prove the product rule for gradients: $\\nabla(fg)=f\\,\\nabla g+g\\,\\nabla f$. Then use it to compute $\\nabla\\big(x^2e^{y}\\big)$ at $(1,0)$.",
   "hints": [
    "The gradient is computed component by component.",
    "Each component is a partial derivative, which is an ordinary one-variable derivative with the other variable held fixed."
   ],
   "solutionSteps": [
    {
     "do": "The first component of $\\nabla(fg)$ is $\\dfrac{\\partial}{\\partial x}(fg)$. Holding $y$ fixed, $fg$ is a product of two differentiable functions of $x$, so $\\dfrac{\\partial}{\\partial x}(fg)=f\\,g_x+g\\,f_x$.",
     "why": "A partial derivative is a one-variable derivative, so the single-variable Product Rule applies; its hypotheses (both factors differentiable in $x$) hold because $f_x,g_x$ exist."
    },
    {
     "do": "In the same way $\\dfrac{\\partial}{\\partial y}(fg)=f\\,g_y+g\\,f_y$.",
     "why": "Same reasoning with $x$ held fixed."
    },
    {
     "do": "Hence $\\nabla(fg)=\\langle fg_x+gf_x,\\;fg_y+gf_y\\rangle=f\\langle g_x,g_y\\rangle+g\\langle f_x,f_y\\rangle=f\\nabla g+g\\nabla f$.",
     "why": "Vector addition and scalar multiplication act componentwise (Chapter 12)."
    },
    {
     "do": "Example: $f=x^2$, $g=e^y$: $\\nabla(x^2e^y)=x^2\\langle0,e^y\\rangle+e^y\\langle2x,0\\rangle=\\langle2xe^y,\\;x^2e^y\\rangle$, which at $(1,0)$ is $\\langle2,1\\rangle$.",
     "why": "Direct application of the identity just proved."
    }
   ],
   "commonMistakes": [
    "Writing $\\nabla(fg)=\\nabla f\\,\\nabla g$ (a product of two vectors is not defined this way).",
    "Proving only the $x$-component and asserting the rest without saying the same argument applies."
   ],
   "finalAnswer": "$\\nabla(fg)=f\\nabla g+g\\nabla f$, proved componentwise from the one-variable Product Rule; $\\nabla(x^2e^y)(1,0)=\\langle2,1\\rangle$.",
   "check": {
    "kind": "self"
   },
   "references": [
    "14.6/gradient"
   ]
  },
  {
   "id": "14.6-E10",
   "difficulty": "advanced",
   "type": "geometric",
   "statement": "Find the points on the ellipsoid $x^2+2y^2+3z^2=21$ where the tangent plane is parallel to the plane $x+4y+6z=0$.",
   "hints": [
    "Two planes are parallel when their normal vectors are parallel.",
    "A normal to the ellipsoid at $(x,y,z)$ is $\\nabla F=\\langle2x,4y,6z\\rangle$. Set it equal to $t\\langle1,4,6\\rangle$."
   ],
   "solutionSteps": [
    {
     "do": "$F(x,y,z)=x^2+2y^2+3z^2$ gives $\\nabla F=\\langle2x,4y,6z\\rangle$, a normal vector to the tangent plane at any point of the ellipsoid.",
     "why": "The gradient is normal to level surfaces; it is nonzero at every point of the ellipsoid because $(0,0,0)$ is not on it."
    },
    {
     "do": "Parallel planes: $\\langle2x,4y,6z\\rangle=t\\langle1,4,6\\rangle$, so $x=t/2$, $y=t$, $z=t$.",
     "why": "Parallel normals differ by a scalar multiple."
    },
    {
     "do": "Substitute: $\\tfrac{t^2}{4}+2t^2+3t^2=\\tfrac{21}{4}t^2=21$, so $t=\\pm2$.",
     "why": "The point must lie on the ellipsoid."
    },
    {
     "do": "$t=2$ gives $(1,2,2)$; $t=-2$ gives $(-1,-2,-2)$.",
     "why": "Back-substitution. Two antipodal points, as expected from the symmetry of the ellipsoid."
    }
   ],
   "commonMistakes": [
    "Setting $\\nabla F$ *equal* to $\\langle1,4,6\\rangle$ without a scalar multiple; that point is generally not on the surface.",
    "Keeping only $t=2$ and missing the opposite point.",
    "Mixing signs and listing points such as $(1,-2,2)$, whose normal $\\langle2,-8,12\\rangle$ is not parallel to $\\langle1,4,6\\rangle$."
   ],
   "finalAnswer": "$(1,2,2)$ and $(-1,-2,-2)$.",
   "check": {
    "kind": "choice",
    "options": [
     "$(1,2,2)$ only",
     "$(1,2,2)$ and $(-1,-2,-2)$",
     "$(\\pm1,\\pm2,\\pm2)$ with all sign choices",
     "$(2,1,1)$ and $(-2,-1,-1)$"
    ],
    "correctIndex": 1
   },
   "references": [
    "14.6/level-surfaces",
    "14.6/three-variables"
   ]
  },
  {
   "id": "14.6-E11",
   "difficulty": "advanced",
   "type": "proof",
   "statement": "Let $f$ be differentiable at $(a,b)$. Suppose $D_{\\mathbf u}f(a,b)=0$ and $D_{\\mathbf v}f(a,b)=0$ for two unit vectors $\\mathbf u,\\mathbf v$ that are not parallel. Prove that $\\nabla f(a,b)=\\mathbf 0$, and hence that every directional derivative of $f$ at $(a,b)$ is $0$.",
   "hints": [
    "Write $\\nabla f(a,b)=\\langle p,q\\rangle$ and turn the two hypotheses into two linear equations.",
    "When does a $2\\times2$ linear system have only the zero solution?"
   ],
   "solutionSteps": [
    {
     "do": "Let $\\nabla f(a,b)=\\langle p,q\\rangle$, $\\mathbf u=\\langle u_1,u_2\\rangle$, $\\mathbf v=\\langle v_1,v_2\\rangle$. Then $u_1p+u_2q=0$ and $v_1p+v_2q=0$.",
     "why": "Because $f$ is differentiable at $(a,b)$, $D_{\\mathbf w}f(a,b)=\\nabla f(a,b)\\cdot\\mathbf w$ for every unit vector $\\mathbf w$."
    },
    {
     "do": "The determinant $u_1v_2-u_2v_1$ is nonzero.",
     "why": "If it were zero, $\\langle u_1,u_2\\rangle$ and $\\langle v_1,v_2\\rangle$ would be scalar multiples of each other, i.e. parallel, contradicting the hypothesis."
    },
    {
     "do": "So the homogeneous system has only the solution $p=q=0$, i.e. $\\nabla f(a,b)=\\mathbf 0$.",
     "why": "A square linear system with nonzero determinant has a unique solution, and $(0,0)$ is a solution. (Geometrically: $\\nabla f$ is perpendicular to two non-parallel vectors in the plane, which forces it to be the zero vector.)"
    },
    {
     "do": "Then $D_{\\mathbf w}f(a,b)=\\mathbf 0\\cdot\\mathbf w=0$ for every unit $\\mathbf w$.",
     "why": "Again the formula for differentiable functions."
    }
   ],
   "commonMistakes": [
    "Forgetting to use differentiability: without it, $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$ can fail, and the conclusion fails too (for $f=x^2y/(x^2+y^2)$, $f(0,0)=0$, the rates along $\\mathbf i$ and $\\mathbf j$ are $0$ but the rate along $\\langle1,1\\rangle/\\sqrt2$ is $1/(2\\sqrt2)$).",
    "Using two *parallel* directions such as $\\mathbf u$ and $-\\mathbf u$: they give only one independent equation."
   ],
   "finalAnswer": "$\\nabla f(a,b)\\cdot\\mathbf u=\\nabla f(a,b)\\cdot\\mathbf v=0$ with $\\mathbf u,\\mathbf v$ independent forces $\\nabla f(a,b)=\\mathbf 0$, so all directional derivatives vanish.",
   "check": {
    "kind": "self"
   },
   "references": [
    "14.6/computing",
    "14.6/gradient",
    "14.6/mistakes"
   ]
  },
  {
   "id": "14.6-E12",
   "difficulty": "challenging",
   "type": "multi-concept",
   "statement": "Let $g(x,y)=\\dfrac{xy^2}{x^2+y^4}$ for $(x,y)\\neq(0,0)$ and $g(0,0)=0$. (a) Using the limit definition, find $D_{\\mathbf u}g(0,0)$ for $\\mathbf u=\\langle\\tfrac35,\\tfrac45\\rangle$. (b) Show that $g$ is not continuous at the origin. (c) Explain why the formula $\\nabla g(0,0)\\cdot\\mathbf u$ gives the wrong answer. Enter the value from (a).",
   "hints": [
    "For (a) compute $g(\\tfrac35h,\\tfrac45h)/h$ and simplify before letting $h\\to0$.",
    "For (b) approach the origin along the parabola $x=y^2$."
   ],
   "solutionSteps": [
    {
     "do": "$g(ha,hb)=\\dfrac{h^3ab^2}{h^2a^2+h^4b^4}=\\dfrac{h\\,ab^2}{a^2+h^2b^4}$, so $\\dfrac{g(ha,hb)-g(0,0)}{h}=\\dfrac{ab^2}{a^2+h^2b^4}\\to\\dfrac{b^2}{a}$ as $h\\to0$ (for $a\\neq0$).",
     "why": "Limit definition of $D_{\\mathbf u}g$; cancelling $h$ is valid for $h\\neq0$, and the remaining expression is continuous in $h$ at $0$ since $a^2>0$."
    },
    {
     "do": "With $a=\\tfrac35$, $b=\\tfrac45$: $D_{\\mathbf u}g(0,0)=\\dfrac{16/25}{3/5}=\\dfrac{16}{15}\\approx1.0667$.",
     "why": "Substitution."
    },
    {
     "do": "Along $x=y^2$ ($y\\neq0$): $g(y^2,y)=\\dfrac{y^4}{2y^4}=\\tfrac12$, which does not tend to $g(0,0)=0$. So $g$ is discontinuous at the origin.",
     "why": "If a limit exists it must equal the limit along every path; here the path limit $\\tfrac12$ differs from the value $0$ (Section 14.2)."
    },
    {
     "do": "$g(x,0)=0$ and $g(0,y)=0$, so $g_x(0,0)=g_y(0,0)=0$ and $\\nabla g(0,0)\\cdot\\mathbf u=0\\neq\\tfrac{16}{15}$.",
     "why": "The formula $D_{\\mathbf u}g=\\nabla g\\cdot\\mathbf u$ requires differentiability. A differentiable function is continuous, so $g$ is not differentiable at the origin and the formula does not apply. Every directional derivative exists here, yet the function is not even continuous."
    }
   ],
   "commonMistakes": [
    "Using $\\nabla g(0,0)\\cdot\\mathbf u=0$ without checking differentiability.",
    "Concluding that $g$ is continuous because all directional derivatives exist: straight-line approach does not test curved paths."
   ],
   "finalAnswer": "(a) $D_{\\mathbf u}g(0,0)=\\tfrac{16}{15}$. (b) $g\\to\\tfrac12$ along $x=y^2$. (c) $g$ is not differentiable at $(0,0)$, so $\\nabla g\\cdot\\mathbf u=0$ is not the directional derivative.",
   "check": {
    "kind": "number",
    "expected": 1.0666666666666667,
    "tolerance": 0.001
   },
   "references": [
    "14.6/directional-derivative",
    "14.6/computing",
    "14.6/mistakes"
   ]
  },
  {
   "id": "14.6-E13",
   "difficulty": "challenging",
   "type": "application",
   "statement": "A hiker on the hill $z=4-x^2-2y^2$ starts above the point $(2,1)$ and always walks in the direction of steepest ascent. Find the curve $y=y(x)$ in the $xy$-plane that the hiker's path projects onto.",
   "hints": [
    "At each point the direction of travel is parallel to $\\nabla f=\\langle-2x,-4y\\rangle$, so the path's slope $dy/dx$ equals the ratio of the gradient's components.",
    "Solve the separable equation $dy/dx=2y/x$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla f(x,y)=\\langle-2x,-4y\\rangle$. The tangent to the projected path must be parallel to it, so $\\dfrac{dy}{dx}=\\dfrac{-4y}{-2x}=\\dfrac{2y}{x}$.",
     "why": "Steepest ascent at each point is the direction of $\\nabla f$; a curve whose tangent is parallel to $\\langle p,q\\rangle$ has slope $q/p$ (where $p\\neq0$)."
    },
    {
     "do": "Separate: $\\dfrac{dy}{y}=\\dfrac{2\\,dx}{x}$, so $\\ln|y|=2\\ln|x|+C$ and $y=Kx^2$.",
     "why": "Separable differential equation; valid on the region $x,y>0$ where the hiker walks (the path heads toward the summit $(0,0)$ without crossing the axes)."
    },
    {
     "do": "$y(2)=1$ gives $K=\\tfrac14$, so $y=\\tfrac{x^2}{4}$.",
     "why": "Initial condition from the starting point."
    }
   ],
   "commonMistakes": [
    "Using slope $f_x/f_y$ (the reciprocal) and obtaining $y^2=x$-type curves.",
    "Following a level curve $x^2+2y^2=\\text{const}$ instead: that is the path of *no* change, perpendicular to the steepest one."
   ],
   "finalAnswer": "$y=\\dfrac{x^2}{4}$ (traversed from $(2,1)$ toward the summit at the origin).",
   "check": {
    "kind": "expression",
    "expected": "x^2/4",
    "variables": [
     "x"
    ]
   },
   "references": [
    "14.6/maximizing",
    "14.6/significance",
    "14.6/level-curves"
   ]
  },
  {
   "id": "14.6-E14",
   "difficulty": "challenging",
   "type": "multi-concept",
   "statement": "The paraboloid $z=x^2+y^2$ and the plane $x+y+z=4$ meet in a curve through $(1,1,2)$. Which vector gives the direction of the tangent line to this curve at $(1,1,2)$?",
   "hints": [
    "The tangent line lies in both tangent planes, so it is perpendicular to both normal vectors.",
    "Normals come from gradients: write the paraboloid as $F=x^2+y^2-z=0$."
   ],
   "solutionSteps": [
    {
     "do": "$\\nabla F=\\langle2x,2y,-1\\rangle$ gives $\\mathbf n_1=\\langle2,2,-1\\rangle$ at $(1,1,2)$; for $G=x+y+z$, $\\mathbf n_2=\\langle1,1,1\\rangle$.",
     "why": "The gradient of a function is normal to its level surface at a point where it is nonzero; both are nonzero here."
    },
    {
     "do": "Direction $=\\mathbf n_1\\times\\mathbf n_2=\\langle 2\\cdot1-(-1)\\cdot1,\\;(-1)\\cdot1-2\\cdot1,\\;2\\cdot1-2\\cdot1\\rangle=\\langle3,-3,0\\rangle\\parallel\\langle1,-1,0\\rangle$.",
     "why": "The cross product (Chapter 12) is perpendicular to both normals, hence lies in both tangent planes; it is nonzero because the normals are not parallel."
    },
    {
     "do": "Tangent line: $\\mathbf r(t)=\\langle1+t,\\;1-t,\\;2\\rangle$.",
     "why": "Vector equation of a line from a point and a direction. Check: moving along $\\langle1,-1,0\\rangle$ keeps $x+y+z$ fixed and keeps $x^2+y^2$ fixed to first order at $(1,1)$."
    }
   ],
   "commonMistakes": [
    "Adding the normals instead of crossing them.",
    "Using a gradient of the graph $\\langle2x,2y\\rangle$ in two dimensions, which is not a normal to the surface in space."
   ],
   "finalAnswer": "Direction $\\langle1,-1,0\\rangle$; tangent line $\\mathbf r(t)=\\langle1+t,1-t,2\\rangle$.",
   "check": {
    "kind": "choice",
    "options": [
     "$\\langle 3,3,-1\\rangle$",
     "$\\langle1,-1,0\\rangle$",
     "$\\langle2,2,-1\\rangle$",
     "$\\langle1,1,1\\rangle$"
    ],
    "correctIndex": 1
   },
   "references": [
    "14.6/level-surfaces",
    "14.6/significance"
   ]
  }
 ]
};
