// fetchBaseQuery errors have no .message. Two shapes matter here:
//   HTTP error:  { status: 404, data: {...} }
//   no network:  { status: 'FETCH_ERROR', error: 'TypeError: Failed to fetch' }
export function getErrorMessage(error) {
    if (!error) return 'Something went wrong.';
    if (typeof error.status === 'number') return `Server error ${error.status}.`;
    if (error.status === 'FETCH_ERROR') return 'No network connection. Check your internet and try again.';
    return error.error ?? 'Something went wrong.';
}
