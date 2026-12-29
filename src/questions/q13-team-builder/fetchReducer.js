// Part 1: the state of one request.
// Actions: started, loaded, failed (see the table in the README).

export const initialFetchState = { data: null, loading: true, error: null }

export function fetchReducer(state, action) {
  switch (action.type) {
    case 'started':
      return {
        data: null,
        loading: true,
        error: null
      }
    case 'loaded':
      return {
        data: action.payload,
        loading: false,
        error: null
      }
    case 'failed':
      return {
        data: null,
        loading: false,
        error: action.payload
      }
    default:
      return state;
  }
}
