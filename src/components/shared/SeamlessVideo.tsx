import React, { useEffect, useRef, useState } from 'react';

interface SeamlessVideoProps {
  src: string;
  poster: string;
  alt?: string;
  enableVideo: boolean;
  /** 'immediate' keeps playing continuously; 'viewport' plays while near/inside viewport. */
  playMode?: 'immediate' | 'viewport';
  isActive?: boolean;
  preload?: 'auto' | 'metadata';
  className?: string;
}

/**
 * Flicker-free looping video with frame-matched poster underlay and smooth ready reveal.
 */
export const SeamlessVideo: React.FC<SeamlessVideoProps> = ({
  src,
  poster,
  alt = '',
  enableVideo,
  playMode = 'immediate',
  isActive = true,
  preload = 'auto',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Check synchronously if cached video already decoded a current frame on mount/source swap
  useEffect(() => {
    const vid = videoRef.current;
    setIsReady(Boolean(vid && vid.readyState >= 2));
  }, [src]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !enableVideo) return undefined;

    const tryPlay = () => {
      if (vid.paused) {
        vid.play().catch(() => {
          // Autoplay blocked -> poster underlay stays visible seamlessly
        });
      }
    };

    if (playMode === 'immediate') {
      if (isActive) tryPlay();
      else vid.pause();
      return undefined;
    }

    const root = containerRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      if (isActive) tryPlay();
      return undefined;
    }

    // Start decoding/playing 250px before entering viewport so entry is already smooth
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && isActive) {
          tryPlay();
        } else {
          vid.pause();
        }
      },
      { threshold: 0.01, rootMargin: '250px 0px' }
    );
    obs.observe(root);
    return () => obs.disconnect();
  }, [enableVideo, playMode, isActive, src]);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      {/* Frame-0 matched poster underlay eliminates first-frame or loop-seek black flicker */}
      <img
        src={poster}
        alt={alt}
        fetchPriority={playMode === 'immediate' ? 'high' : 'auto'}
        decoding="async"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
      />

      {enableVideo && (
        <video
          key={src}
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload={preload}
          onLoadedData={() => setIsReady(true)}
          onCanPlayThrough={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          onEnded={() => {
            const vid = videoRef.current;
            if (vid && isActive) {
              vid.currentTime = 0;
              vid.play().catch(() => {});
            }
          }}
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
