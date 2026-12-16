import { useEffect, useState } from 'react';
import { calculateCountdown, type CountdownParts } from '../utils/dateUtils';

export function useCountdown(targetIso: string): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() => calculateCountdown(targetIso));

  useEffect(() => {
    const refresh = () => setParts(calculateCountdown(targetIso));
    refresh();

    const intervalId = window.setInterval(refresh, 1000);
    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
    };
  }, [targetIso]);

  return parts;
}
