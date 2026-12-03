// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { chapter14 } from '../chapters/chapter14';
import { Blocks } from './blocks/BlockView';
import { ExerciseCard } from './exercises/ExerciseCard';

describe('every section renders without runtime errors', () => {
  it('has all nine sections in order', () => {
    expect(chapter14.map((s) => s.id)).toEqual(['14.1', '14.2', '14.3', '14.4', '14.5', '14.6', '14.7', '14.8', '14.R']);
  });
  for (const s of chapter14) {
    it(s.id, () => {
      const { container, unmount } = render(<>{s.parts.map((p) => <Blocks key={p.id} blocks={p.blocks} />)}{s.exercises.map((e) => <ExerciseCard key={e.id} ex={e} />)}</>);
      expect(container.querySelectorAll('.katex').length).toBeGreaterThan(10);
      expect(container.querySelector('.tex-error')).toBeNull();
      unmount();
    });
  }
});
