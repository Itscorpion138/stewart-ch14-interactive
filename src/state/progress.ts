import { useSyncExternalStore } from 'react';

/** Solved-exercise progress, persisted in localStorage (falls back to memory if storage is unavailable). */
const KEY = 'stewart-ch14-progress-v1';
let solved = new Set<string>(load());
const listeners = new Set<() => void>();

function load(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]; } catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify([...solved])); } catch { /* storage unavailable */ }
}
function subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); }

export function markSolved(id: string) {
  if (solved.has(id)) return;
  solved = new Set(solved).add(id);
  save();
  listeners.forEach((l) => l());
}
export function resetProgress() { solved = new Set(); save(); listeners.forEach((l) => l()); }

export function useProgress() {
  const s = useSyncExternalStore(subscribe, () => solved, () => solved);
  return { solved: s, markSolved, resetProgress };
}
