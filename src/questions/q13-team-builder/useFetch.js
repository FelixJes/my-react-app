import { useReducer } from "react";
import { fetchReducer, initialFetchState } from "./fetchReducer";
import { useEffect } from "react";

export default function useFetch(url) {
  const [state, dispatch] = useReducer(fetchReducer, initialFetchState)
  useEffect(() => {
    dispatch({ type: 'started' });
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const response = await fetch(url, {
          signal: abortController.signal
        });
        if (!response.ok) throw new Error(response?.message ?? `Failed to Fetch Data ${response.status}`)
        const data = await response.json();
        dispatch({ type: 'loaded', payload: data });
      } catch (error) {
        if (error.name === 'AbortError') return;
        dispatch({ type: 'failed', payload: error?.message || 'Something went wrong' });
      }
    }
    fetchData();

    return () => abortController.abort();
  }, [url]);

  const data = state.data;
  const error = state.error;
  const loading = state.loading;



  return { data, error, loading }
}
