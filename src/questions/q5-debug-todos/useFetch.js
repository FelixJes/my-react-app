import { useEffect, useReducer } from 'react';
import slowFetch from './slowFetch';
import { FETCH_START, FETCH_SUCCESS, FETCH_ERROR, initialState, fetchReducer } from './fetchReducer';

export default function useFetch(url) {
    const [state, dispatch] = useReducer(fetchReducer, initialState);

    useEffect(() => {
        const abortController = new AbortController();
        async function fetchData() {
            dispatch({ type: FETCH_START });
            try {
                const response = await slowFetch(url, {
                    signal: abortController.signal,
                });
                if (!response.ok) {
                    throw new Error(`Failed to fetch Todos ${response.status}`)
                }
                const data = await response.json();
                dispatch({ type: FETCH_SUCCESS, payload: data });
            } catch (error) {
                if (error.name === 'AbortError') return;
                dispatch({ type: FETCH_ERROR, payload: error });
            }
        }

        fetchData();
        return () => abortController.abort();
    }, [url]);

    return state;
}
