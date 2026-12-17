import { useEffect, useState } from 'react';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { checkServiceability } from './api';
/**
 * Debounces typing, then checks the pincode. A newer pincode aborts the older
 * request, so a slow response can never overwrite a newer answer.
 */
export function usePincode(pincode) {
  const debounced = useDebouncedValue(pincode, 450);
  const [state, setState] = useState({ status: 'idle' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (debounced.length === 0) return setState({ status: 'idle' });
    if (!/^[1-9]\d{5}$/.test(debounced)) return setState({ status: 'invalid' });
    const controller = new AbortController();
    setState({ status: 'checking' });
    checkServiceability(debounced, controller.signal)
      .then((result) => setState({ status: 'done', result }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', message: err.message });
      });
    return () => controller.abort();
  }, [debounced, attempt]);
  return {
    state: pincode === debounced ? state : { status: pincode ? 'checking' : 'idle' },
    retry: () => setAttempt((n) => n + 1),
  };
}
