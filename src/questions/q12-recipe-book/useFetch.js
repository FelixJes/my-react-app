import { useEffect, useState } from "react"

export default function useFetch(url) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true);
        setData(null);
        setError(null);
        const abortController = new AbortController();

        async function fetchData() {
            try {
                const response = await fetch(url, {
                    signal: abortController.signal
                });
                if (!response.ok) throw new Error(response?.message ?? `Failed to Fetch Data ${response.status}`)
                const data = await response.json();
                setData(data);
            } catch (error) {
                if (error.name === 'AbortError') return;
                setError(error);
            }
            finally {
                if (!abortController.signal.aborted) setLoading(false);
            }
        }
        fetchData();

        return () => abortController.abort();
    }, [url]);


    return { data, error, loading }
}