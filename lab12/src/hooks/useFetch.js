import { useEffect, useState } from 'react';

export function useFetch(url) {
  const [result, setResult] = useState({ requestKey: null, data: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${url}#${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);

        const data = await response.json();
        if (!controller.signal.aborted) setResult({ requestKey, data, error: null });
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return;
        setResult({ requestKey, data: null, error: error.message });
      }
    }

    load();
    return () => controller.abort();
  }, [url, requestKey]);

  // A result belongs only to the URL and retry attempt that produced it.
  const loading = result.requestKey !== requestKey;

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    refetch: () => setAttempt((current) => current + 1),
  };
}
