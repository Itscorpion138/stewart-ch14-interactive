import { describe, expect, it } from 'vitest';
import { grade } from './grading';
import { tokenizeRich } from '../common/RichText';

describe('answer grading', () => {
  it('accepts algebraically equivalent expressions', () => {
    const check = { kind: 'expression', expected: '2x y + y^2', variables: ['x', 'y'] } as const;
    expect(grade(check, 'y(2x+y)').status).toBe('correct');
    expect(grade(check, '2xy+y^2').status).toBe('correct');
    expect(grade(check, '2x y').status).toBe('incorrect');
    expect(grade(check, '2x +* y').status).toBe('invalid');
  });
  it('grades numbers typed as expressions', () => {
    const check = { kind: 'number', expected: Math.sqrt(21), tolerance: 1e-3 } as const;
    expect(grade(check, 'sqrt(21)').status).toBe('correct');
    expect(grade(check, '4.5826').status).toBe('correct');
    expect(grade(check, '4.6').status).toBe('incorrect');
  });
  it('tokenizes rich text with escaped dollars and display math', () => {
    const t = tokenizeRich('cost \\$5, $x^2$ and $$\\int f$$');
    expect(t.map((x) => x.kind)).toEqual(['text', 'math', 'text', 'dmath']);
    expect(t[0]!.value).toBe('cost $5, ');
  });
});
