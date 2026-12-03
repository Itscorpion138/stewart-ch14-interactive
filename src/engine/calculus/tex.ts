import { Expr } from './ast';

/** Render an expression as LaTeX for KaTeX. Parentheses are inserted only where precedence needs them. */

const PREC: Record<Expr['type'], number> = {
  add: 1, sub: 1, mul: 2, div: 3, neg: 2, pow: 4, call: 5, num: 6, const: 6, var: 6,
};

const FN_TEX: Record<string, string> = {
  sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot',
  asin: '\\sin^{-1}', acos: '\\cos^{-1}', atan: '\\tan^{-1}',
  sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', ln: '\\ln',
};

const GREEK_TEX: Record<string, string> = {
  theta: '\\theta', phi: '\\phi', rho: '\\rho', lambda: '\\lambda', alpha: '\\alpha', beta: '\\beta',
  gamma: '\\gamma', mu: '\\mu', omega: '\\omega', tau: '\\tau', sigma: '\\sigma',
};

function formatNumber(v: number): string {
  if (Number.isInteger(v)) return String(v);
  const r = Math.round(v * 1e6) / 1e6;
  return String(r);
}

function wrap(e: Expr, minPrec: number): string {
  const s = toTex(e);
  return PREC[e.type] < minPrec || (e.type === 'num' && e.value < 0) ? `\\left(${s}\\right)` : s;
}

export function toTex(e: Expr): string {
  switch (e.type) {
    case 'num': return formatNumber(e.value);
    case 'const': return e.name === 'pi' ? '\\pi' : 'e';
    case 'var': return GREEK_TEX[e.name] ?? e.name;
    case 'neg': return `-${wrap(e.arg, 2.5)}`;
    case 'add': return `${toTex(e.left)} + ${toTex(e.right)}`;
    case 'sub': return `${toTex(e.left)} - ${wrap(e.right, 2)}`;
    case 'mul': {
      const l = wrap(e.left, 2);
      const r = wrap(e.right, 2.5);
      // use a visible dot between two numbers or when the right factor starts with a digit
      const needDot = /[0-9]$/.test(l) && /^[0-9-]/.test(r);
      return needDot ? `${l} \\cdot ${r}` : `${l}\\,${r}`;
    }
    case 'div': return `\\frac{${toTex(e.left)}}{${toTex(e.right)}}`;
    case 'pow': {
      if (e.base.type === 'const' && e.base.name === 'e') return `e^{${toTex(e.exponent)}}`;
      if (e.base.type === 'call' && e.base.fn !== 'sqrt' && e.base.fn !== 'abs' && e.base.fn !== 'exp' && !e.base.fn.startsWith('a')) {
        return `${FN_TEX[e.base.fn]}^{${toTex(e.exponent)}}\\left(${toTex(e.base.arg)}\\right)`;
      }
      return `${wrap(e.base, 5)}^{${toTex(e.exponent)}}`;
    }
    case 'call': {
      if (e.fn === 'sqrt') return `\\sqrt{${toTex(e.arg)}}`;
      if (e.fn === 'abs') return `\\left|${toTex(e.arg)}\\right|`;
      if (e.fn === 'exp') return `e^{${toTex(e.arg)}}`;
      return `${FN_TEX[e.fn]}\\left(${toTex(e.arg)}\\right)`;
    }
  }
}

/** Plain-text form (used in inputs and tests). */
export function toText(e: Expr): string {
  switch (e.type) {
    case 'num': return formatNumber(e.value);
    case 'const': return e.name;
    case 'var': return e.name;
    case 'neg': return `-(${toText(e.arg)})`;
    case 'add': return `(${toText(e.left)} + ${toText(e.right)})`;
    case 'sub': return `(${toText(e.left)} - ${toText(e.right)})`;
    case 'mul': return `${toText(e.left)}*${toText(e.right)}`;
    case 'div': return `(${toText(e.left)})/(${toText(e.right)})`;
    case 'pow': return `(${toText(e.base)})^(${toText(e.exponent)})`;
    case 'call': return `${e.fn}(${toText(e.arg)})`;
  }
}
