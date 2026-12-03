import { Expr, UnaryFn, UNARY_FUNCTIONS, add, call, div, mul, neg, num, pow, sub, variable } from './ast';

/**
 * Recursive-descent parser for the expression language students type.
 *
 * Grammar (precedence low → high):
 *   expr    := term (('+' | '-') term)*
 *   term    := unary (('*' | '/' | <implicit>) unary)*
 *   unary   := ('-' | '+') unary | power
 *   power   := postfix ('^' unary)?          // right-associative, binds tighter than unary minus on the left: -x^2 = -(x^2)
 *   postfix := number | name | name '(' expr ')' | '(' expr ')'
 *
 * Implicit multiplication ("2x", "x y", "3sin(x)", "(x+1)(x-1)") is accepted because students write it.
 * Multi-letter identifiers that are not functions/constants are split into single-letter variables
 * only when every letter is an allowed variable ("xy" → x*y). Known multi-letter variable names
 * (theta, phi, rho, lambda, alpha, beta, ...) are kept whole.
 */

export class ParseError extends Error {
  constructor(message: string, readonly position: number) {
    super(message);
    this.name = 'ParseError';
  }
}

type Token =
  | { kind: 'num'; value: number; pos: number }
  | { kind: 'name'; value: string; pos: number }
  | { kind: 'op'; value: '+' | '-' | '*' | '/' | '^' | '(' | ')' | ','; pos: number };

const GREEK = ['theta', 'phi', 'rho', 'lambda', 'alpha', 'beta', 'gamma', 'mu', 'omega', 'tau', 'sigma'];

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i]!;
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      const start = i;
      while (i < src.length && /[0-9.]/.test(src[i]!)) i++;
      // scientific notation like 1e-3 is intentionally NOT supported: "2e" must mean 2·e.
      const text = src.slice(start, i);
      const value = Number(text);
      if (!Number.isFinite(value) || (text.match(/\./g)?.length ?? 0) > 1) {
        throw new ParseError(`Malformed number "${text}"`, start);
      }
      tokens.push({ kind: 'num', value, pos: start });
      continue;
    }
    if (/[a-zA-Z_]/.test(c)) {
      const start = i;
      while (i < src.length && /[a-zA-Z_0-9]/.test(src[i]!)) i++;
      tokens.push({ kind: 'name', value: src.slice(start, i), pos: start });
      continue;
    }
    if (c === '*' && src[i + 1] === '*') { tokens.push({ kind: 'op', value: '^', pos: i }); i += 2; continue; }
    if ('+-*/^(),'.includes(c)) {
      tokens.push({ kind: 'op', value: c as '+', pos: i });
      i++;
      continue;
    }
    if (c === '[' || c === '{') { tokens.push({ kind: 'op', value: '(', pos: i }); i++; continue; }
    if (c === ']' || c === '}') { tokens.push({ kind: 'op', value: ')', pos: i }); i++; continue; }
    throw new ParseError(`Unexpected character "${c}"`, i);
  }
  return tokens;
}

const FN_ALIASES: Record<string, UnaryFn> = { log: 'ln', arcsin: 'asin', arccos: 'acos', arctan: 'atan' };

export interface ParseOptions {
  /** Variables the student is allowed to use. Unknown names produce a helpful error. */
  readonly variables?: readonly string[];
}

export function parse(src: string, options: ParseOptions = {}): Expr {
  const allowed = new Set(options.variables ?? ['x', 'y', 'z', 't', 'u', 'v', 's', 'r', 'w', ...GREEK]);
  const tokens = tokenize(src);
  if (tokens.length === 0) throw new ParseError('The expression is empty', 0);
  let p = 0;

  const peek = (): Token | undefined => tokens[p];
  const isOp = (t: Token | undefined, v: string): boolean => t?.kind === 'op' && t.value === v;
  const expectOp = (v: string): void => {
    const t = peek();
    if (!isOp(t, v)) throw new ParseError(`Expected "${v}"`, t?.pos ?? src.length);
    p++;
  };

  function nameToExpr(name: string, pos: number): Expr {
    if (name === 'pi') return { type: 'const', name: 'pi' };
    if (name === 'e') return { type: 'const', name: 'e' };
    if (allowed.has(name)) return variable(name);
    // split "xy" into x*y when every character is a permitted single-letter variable or e
    const letters = name.split('');
    if (letters.every((l) => allowed.has(l) || l === 'e')) {
      return letters.map((l) => nameToExpr(l, pos)).reduce((a, b) => mul(a, b));
    }
    throw new ParseError(
      `Unknown name "${name}". Allowed variables: ${[...allowed].filter((v) => v.length === 1).join(', ')}`,
      pos,
    );
  }

  function parseExpr(): Expr {
    let left = parseTerm();
    for (;;) {
      const t = peek();
      if (isOp(t, '+')) { p++; left = add(left, parseTerm()); }
      else if (isOp(t, '-')) { p++; left = sub(left, parseTerm()); }
      else return left;
    }
  }

  function startsOperand(t: Token | undefined): boolean {
    return !!t && (t.kind === 'num' || t.kind === 'name' || isOp(t, '('));
  }

  function parseTerm(): Expr {
    let left = parseUnary();
    for (;;) {
      const t = peek();
      if (isOp(t, '*')) { p++; left = mul(left, parseUnary()); }
      else if (isOp(t, '/')) { p++; left = div(left, parseUnary()); }
      else if (startsOperand(t)) { left = mul(left, parsePower()); } // implicit multiplication
      else return left;
    }
  }

  function parseUnary(): Expr {
    const t = peek();
    if (isOp(t, '-')) { p++; return neg(parseUnary()); }
    if (isOp(t, '+')) { p++; return parseUnary(); }
    return parsePower();
  }

  function parsePower(): Expr {
    const base = parsePostfix();
    if (isOp(peek(), '^')) {
      p++;
      return pow(base, parseUnary());
    }
    return base;
  }

  function parsePostfix(): Expr {
    const t = peek();
    if (!t) throw new ParseError('Unexpected end of expression', src.length);
    if (t.kind === 'num') { p++; return num(t.value); }
    if (isOp(t, '(')) {
      p++;
      const inner = parseExpr();
      expectOp(')');
      return inner;
    }
    if (t.kind === 'name') {
      p++;
      const fnName = FN_ALIASES[t.value] ?? t.value;
      if ((UNARY_FUNCTIONS as readonly string[]).includes(fnName)) {
        const fn = fnName as UnaryFn;
        // allow sin^2(x) → (sin x)^2
        let power: Expr | null = null;
        if (isOp(peek(), '^')) { p++; power = parsePostfix(); }
        if (!isOp(peek(), '(')) {
          // allow "sin x" with a single operand
          const operand = parsePower();
          const applied = call(fn, operand);
          return power ? pow(applied, power) : applied;
        }
        p++;
        const arg = parseExpr();
        expectOp(')');
        const applied = call(fn, arg);
        return power ? pow(applied, power) : applied;
      }
      return nameToExpr(t.value, t.pos);
    }
    throw new ParseError(`Unexpected "${t.value}"`, t.pos);
  }

  const result = parseExpr();
  if (p < tokens.length) {
    const t = tokens[p]!;
    throw new ParseError(`Unexpected "${String(t.value)}"`, t.pos);
  }
  return result;
}

/** Parse without throwing: returns either the expression or a student-readable error. */
export function tryParse(
  src: string,
  options: ParseOptions = {},
): { ok: true; expr: Expr } | { ok: false; error: string; position: number } {
  try {
    return { ok: true, expr: parse(src, options) };
  } catch (err) {
    if (err instanceof ParseError) return { ok: false, error: err.message, position: err.position };
    throw err;
  }
}
