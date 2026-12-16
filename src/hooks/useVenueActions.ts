import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig, type Language } from '../config/weddingConfig';

export interface VenueFeedback {
  id: number;
  message: string;
}

async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Centralized venue action handlers (Google Maps Directions, Web Share + Link Copy,
 * and Address Copy) backed strictly by the single source of truth in `weddingConfig.venue`.
 */
export function useVenueActions(lang: Language) {
  const { venue } = weddingConfig;
  const [locationCopied, setLocationCopied] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);
  const [feedback, setFeedback] = useState<VenueFeedback | null>(null);
  const timerRef = useRef<number | null>(null);
  const msgCounterRef = useRef(0);

  const showFeedback = useCallback((message: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    msgCounterRef.current += 1;
    setFeedback({ id: msgCounterRef.current, message });
    timerRef.current = window.setTimeout(() => {
      setFeedback(null);
      setLocationCopied(false);
      setAddressCopied(false);
      timerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleShareLocation = useCallback(async () => {
    const shareText = `${venue.name[lang]} — ${venue.address[lang]}\n${venue.googleMapsDirectionsUrl}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: venue.name[lang],
          text: `${venue.name[lang]} — ${venue.address[lang]}`,
          url: venue.googleMapsDirectionsUrl,
        });
        showFeedback(
          lang === 'gu' ? 'સ્થાનની માહિતી શેર કરવામાં આવી' : 'Venue location shared'
        );
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Fallback to copying link below
      }
    }

    const copied = await copyTextSafe(shareText);
    if (copied) {
      setLocationCopied(true);
      showFeedback(
        lang === 'gu' ? 'સ્થાનની લિંક કૉપી થઈ ગઈ છે' : 'Location link copied to clipboard'
      );
    } else {
      window.open(venue.googleMapsDirectionsUrl, '_blank', 'noopener,noreferrer');
    }
  }, [lang, showFeedback, venue.address, venue.googleMapsDirectionsUrl, venue.name]);

  const handleCopyAddress = useCallback(async () => {
    const fullAddress = `${venue.name[lang]}, ${venue.address[lang]}`;
    const copied = await copyTextSafe(fullAddress);
    if (copied) {
      setAddressCopied(true);
      showFeedback(
        lang === 'gu' ? 'સ્થળનું સરનામું કૉપી થઈ ગયું છે' : 'Venue address copied'
      );
    } else {
      showFeedback(
        lang === 'gu' ? 'કૃપા કરીને સરનામું પસંદ કરીને કૉપી કરો' : 'Unable to access clipboard'
      );
    }
  }, [lang, showFeedback, venue.address, venue.name]);

  return {
    venue,
    locationCopied,
    addressCopied,
    feedback,
    handleShareLocation,
    handleCopyAddress,
  };
}
