import { useEffect, useRef } from 'react';

interface BackgroundWeddingAudioOptions {
  src: string;
  targetVolume?: number;
  fadeInMs?: number;
}

/**
 * Headless background wedding song player (no UI/play-pause controls).
 * Starts at audible volume on mount (when allowed) or on the first user
 * interaction (pointerdown, click, touchend, keydown) and loops seamlessly.
 */
export function useBackgroundWeddingAudio({
  src,
  targetVolume = 0.75,
  fadeInMs = 900,
}: BackgroundWeddingAudioOptions) {
  const startedRef = useRef(false);

  useEffect(() => {
    let disposed = false;
    startedRef.current = false;

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = Math.min(targetVolume, 0.35);
    audio.setAttribute('aria-hidden', 'true');
    audio.style.display = 'none';
    document.body.appendChild(audio);

    let fadeTimer: number | null = null;

    const stopFade = () => {
      if (fadeTimer !== null) {
        window.clearInterval(fadeTimer);
        fadeTimer = null;
      }
    };

    const fadeVolumeToTarget = () => {
      stopFade();
      const startTime = Date.now();
      const startVol = audio.volume;
      fadeTimer = window.setInterval(() => {
        if (disposed) {
          stopFade();
          return;
        }
        const elapsed = Date.now() - startTime;
        const t = Math.min(1, elapsed / fadeInMs);
        audio.volume = Math.min(targetVolume, +(startVol + (targetVolume - startVol) * t).toFixed(3));
        if (t >= 1) {
          audio.volume = targetVolume;
          stopFade();
        }
      }, 45);
    };

    const cleanupUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('touchend', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const tryStart = async () => {
      if (disposed) return;
      if (startedRef.current && !audio.paused) return;
      try {
        await audio.play();
        if (disposed) {
          audio.pause();
          return;
        }
        startedRef.current = true;
        fadeVolumeToTarget();
        cleanupUnlockListeners();
      } catch {
        // Browser autoplay policy waiting for first user gesture; keep capture listeners armed
      }
    };

    function handleFirstInteraction() {
      void tryStart();
    }

    const handleVisibilityChange = () => {
      if (disposed || !startedRef.current) return;
      if (document.hidden) {
        stopFade();
        audio.pause();
      } else if (audio.paused) {
        audio.play().then(fadeVolumeToTarget).catch(() => {});
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('touchend', handleFirstInteraction, { capture: true, passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Attempt autoplay right on page open
    void tryStart();

    return () => {
      disposed = true;
      startedRef.current = false;
      stopFade();
      cleanupUnlockListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      audio.pause();
      audio.src = '';
      if (audio.parentNode) {
        audio.parentNode.removeChild(audio);
      }
    };
  }, [src, targetVolume, fadeInMs]);
}
