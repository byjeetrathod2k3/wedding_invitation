import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export type PerformanceTier = 'cinematic' | 'balanced' | 'lightweight';

export interface PerformanceProfile {
  tier: PerformanceTier;
  reducedMotion: boolean;
  isFinePointer: boolean;
  enableVideo: boolean;
  enableCanvasCrops: boolean;
  enableSpecularFoil: boolean;
  particleDensity: number;
}

function detectInitialTier(reducedMotion: boolean): { tier: PerformanceTier; isFinePointer: boolean } {
  if (typeof window === 'undefined') {
    return { tier: reducedMotion ? 'lightweight' : 'cinematic', isFinePointer: true };
  }

  const isFinePointer = window.matchMedia
    ? window.matchMedia('(pointer: fine)').matches
    : true;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g';
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;

  if (reducedMotion || saveData || slowNet || lowMem) {
    return { tier: 'lightweight', isFinePointer };
  }
  if (!isFinePointer || window.innerWidth < 1024) {
    return { tier: 'balanced', isFinePointer };
  }
  return { tier: 'cinematic', isFinePointer };
}

export function usePerformanceTier(): PerformanceProfile {
  const reducedMotion = useReducedMotion();

  // Compute synchronously at initial render so mobile/tablet NEVER triggers a post-mount tier flip & animation reset
  const [state, setState] = useState<{ tier: PerformanceTier; isFinePointer: boolean }>(() =>
    detectInitialTier(reducedMotion)
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');

    const sync = () => {
      const next = detectInitialTier(reducedMotion);
      setState((prev) =>
        prev.tier === next.tier && prev.isFinePointer === next.isFinePointer ? prev : next
      );
    };

    sync();
    mqPointer.addEventListener('change', sync);
    mqDesktop.addEventListener('change', sync);
    return () => {
      mqPointer.removeEventListener('change', sync);
      mqDesktop.removeEventListener('change', sync);
    };
  }, [reducedMotion]);

  return {
    tier: state.tier,
    reducedMotion,
    isFinePointer: state.isFinePointer,
    enableVideo: state.tier !== 'lightweight' && !reducedMotion,
    enableCanvasCrops: state.tier === 'cinematic' && !reducedMotion,
    enableSpecularFoil: state.tier === 'cinematic' && state.isFinePointer && !reducedMotion,
    particleDensity: state.tier === 'cinematic' ? 12 : state.tier === 'balanced' ? 6 : 0,
  };
}
