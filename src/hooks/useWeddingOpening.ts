import { useCallback, useState } from 'react';

export type OpeningStage =
  | 'sealed'
  | 'ribbonReleasing'
  | 'ribbonReleased'
  | 'coverOpening'
  | 'curtainRevealing'
  | 'heroRevealing'
  | 'experienceReady';

export function deriveOpeningStage(progress: number, isOpen: boolean): OpeningStage {
  if (isOpen || progress >= 0.985) return 'experienceReady';
  if (progress < 0.02) return 'sealed';
  if (progress < 0.16) return 'ribbonReleasing';
  if (progress < 0.24) return 'ribbonReleased';
  if (progress < 0.58) return 'coverOpening';
  if (progress < 0.88) return 'curtainRevealing';
  return 'heroRevealing';
}

export function useWeddingOpening(isOpen: boolean) {
  const [stage, setStage] = useState<OpeningStage>(() => (isOpen ? 'experienceReady' : 'sealed'));

  const syncStageFromProgress = useCallback(
    (progress: number) => {
      const next = deriveOpeningStage(progress, isOpen);
      setStage((prev) => (prev === next ? prev : next));
      return next;
    },
    [isOpen]
  );

  return {
    stage: isOpen ? ('experienceReady' as const) : stage,
    syncStageFromProgress,
  };
}
