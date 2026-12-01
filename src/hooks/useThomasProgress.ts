import { useCallback, useEffect, useState } from 'react';
import type { ThomasProblem } from '../types';

const STORAGE_KEY = 'math1-v5-thomas-progress';

function loadSolved(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useThomasProgress() {
  const [solvedIds, setSolvedIds] = useState<string[]>(loadSolved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(solvedIds));
    } catch {
      /* ignore */
    }
  }, [solvedIds]);

  const toggleSolved = useCallback((id: string) => {
    setSolvedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const resetChapter = useCallback((problemsInChapter: ThomasProblem[]) => {
    const removeSet = new Set(problemsInChapter.map((p) => p.id));
    setSolvedIds((prev) => prev.filter((id) => !removeSet.has(id)));
  }, []);

  const resetAll = useCallback(() => {
    setSolvedIds([]);
  }, []);

  return {
    solvedIds,
    toggleSolved,
    resetChapter,
    resetAll,
  };
}
