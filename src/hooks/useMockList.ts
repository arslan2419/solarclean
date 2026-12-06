import { useCallback, useEffect, useState } from 'react';

/**
 * Brief initial load delay, then always render live `data` from the store.
 * (Do not copy into local state — status/price/active updates must stay fresh.)
 */
export function useMockList<T>(data: T, emptyValue: T) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  return {
    items: loading ? emptyValue : data,
    loading,
    error,
    reload: () => {
      reload();
    },
  };
}
