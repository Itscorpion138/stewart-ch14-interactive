import type { Section } from '../../types/content';

/** All section modules in this folder, ordered 14.1 … 14.8 then 14.R. */
const modules = import.meta.glob<{ section: Section }>('./sections/*.ts', { eager: true });

const order = (id: string) => (id === '14.R' ? 99 : Number(id.split('.')[1]));

export const chapter14: readonly Section[] = Object.values(modules)
  .map((m) => m.section)
  .filter((s): s is Section => !!s)
  .sort((a, b) => order(a.id) - order(b.id));

export const CHAPTER = {
  number: 14,
  title: 'Partial Derivatives',
  source: 'Stewart, Clegg & Watson, Calculus: Early Transcendentals, 9th ed. (Cengage, 2021), Chapter 14',
} as const;
