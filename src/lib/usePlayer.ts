import { useCallback, useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Steps through `count` snapshots. While playing it advances every `interval` ms
 * and stops on the last step. Changing `resetKey` rewinds to the start.
 */
export function usePlayer(count: number, resetKey: string, interval = 1400) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = count - 1;
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [resetKey]);

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    timer.current = window.setTimeout(() => setIndex((i) => Math.min(i + 1, last)), interval);
    return () => window.clearTimeout(timer.current);
  }, [playing, index, last, interval]);

  const play = useCallback(() => {
    setIndex((i) => (i >= last ? 0 : i));
    setPlaying(true);
  }, [last]);

  return {
    index,
    playing,
    atStart: index === 0,
    atEnd: index === last,
    play,
    pause: useCallback(() => setPlaying(false), []),
    next: useCallback(() => {
      setPlaying(false);
      setIndex((i) => Math.min(i + 1, last));
    }, [last]),
    prev: useCallback(() => {
      setPlaying(false);
      setIndex((i) => Math.max(i - 1, 0));
    }, []),
    jumpToEnd: useCallback(() => {
      setPlaying(false);
      setIndex(last);
    }, [last]),
    restart: useCallback(() => {
      setPlaying(false);
      setIndex(0);
    }, []),
  };
}
