import { FETCH_START, FETCH_SUCCESS, FETCH_ERROR, RESET } from './userPostConst'

const initialState = {
    data: null,
    loading: false,
    error: null
}

function fetchReducer(state, action) {
    switch (action.type) {
        case FETCH_START:
            return {
                data: null,
                loading: true,
                error: null,
            };
        case FETCH_SUCCESS:
            return {
                data: action.payload,
                loading: false,
                error: null
            };
        case FETCH_ERROR:
            return {
                ...state,
                error: action.payload,
                loading: false
            };
        case RESET:
            return initialState;
        default: return state;
    }
}

export { initialState, fetchReducer };