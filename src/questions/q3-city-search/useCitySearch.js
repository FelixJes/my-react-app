import { useEffect, useState } from "react";

export default function useCitySearch(query) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [cities, setCities] = useState([]);

    async function fetchCities(abortController, query) {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10`, { signal: abortController.signal });

            const data = await response.json().catch(() => []);
            if (!response.ok) {
                throw new Error(data.reason ?? 'Something went wrong');
            }
            setCities(data.results ?? []);
        } catch (error) {
            if (error.name === 'AbortError') return;
            setError(error.message);
        } finally {
            if (!abortController.signal.aborted) setLoading(false);
        }
    }

    useEffect(() => {
        if (query.trim().length < 2) {
            setLoading(false);
            setCities([]);
            setError(null);
            return;
        }
        const abortController = new AbortController();
        fetchCities(abortController, query);
        return () => abortController.abort();
    }, [query]);

    return { loading, error, cities };
}
