import { describe, expect, it } from 'vitest';
import type { Section } from '../../types/content';
import { validateSection } from './validate';

// Every section module exports `section` (a Section). Discovered automatically.
const modules = import.meta.glob<{ section: Section }>('./sections/*.ts', { eager: true });

describe('chapter 14 content', () => {
  const entries = Object.entries(modules).filter(([p]) => !p.endsWith('.test.ts'));
  it('has section modules', () => {
    expect(entries.length).toBeGreaterThan(0);
  });
  for (const [path, mod] of entries) {
    describe(path, () => {
      it('exports a section', () => {
        expect(mod.section).toBeDefined();
      });
      it('passes static validation (KaTeX, parsable expressions, ids)', () => {
        const problems = validateSection(mod.section);
        expect(problems).toEqual([]);
      });
      it('has at least 4 exercises per difficulty-tier mix', () => {
        const tiers = new Set(mod.section.exercises.map((e) => e.difficulty));
        if (mod.section.id !== '14.R') expect(tiers.size).toBe(4);
      });
    });
  }
});
