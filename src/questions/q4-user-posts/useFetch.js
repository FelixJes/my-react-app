import { useEffect, useReducer } from "react";
import { initialState, fetchReducer } from "./fetchReducer";

import slowFetch from './slowFetch';
import { FETCH_START, FETCH_SUCCESS, FETCH_ERROR, RESET } from './userPostConst';


export default function useFetch(url) {
    const [state, dispatch] = useReducer(fetchReducer, initialState);

    async function fetchData(abortController) {
        dispatch({ type: FETCH_START });
        try {
            const response = await slowFetch(url, {
                signal: abortController.signal,
            });
            const data = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(data?.reason ?? 'Failed to Fetch the Data')
            }
            dispatch({ type: FETCH_SUCCESS, payload: data });
        } catch (error) {
            if (error.name === 'AbortError') return;
            dispatch({ type: FETCH_ERROR, payload: error.message });
        }
    }



    useEffect(() => {
        if (!url) {
            dispatch({ type: RESET});
            return;
        }
        const abortController = new AbortController()
        fetchData(abortController);
        return () => abortController.abort();
    }, [url]);


    const data = state.data;
    const loading = state.loading;
    const error = state.error;

    return { data, loading, error };
}