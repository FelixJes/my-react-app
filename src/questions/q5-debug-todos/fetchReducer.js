export const FETCH_START = 'FETCH_START';
export const FETCH_SUCCESS = 'FETCH_SUCCESS';
export const FETCH_ERROR = 'FETCH_ERROR';

export const initialState = { data: null, loading: false, error: null };

export function fetchReducer(state, action) {
    switch (action.type) {
        case FETCH_START:
            return { data: null, loading: true, error: null };
        case FETCH_SUCCESS:
            return { data: action.payload, loading: false, error: null };
        case FETCH_ERROR:
            return { data: null, loading: false, error: action.payload };
        default:
            return state;
    }
}
