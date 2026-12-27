// Turns an RTK Query error into a sentence for the screen.
export function getErrorMessage(error) {
    if (!error) return 'Something went wrong.';
    if (error.status) return `Server error ${error.status}.`;
    if (error.status === 'FETCH_ERROR') return 'No network connection. Check your internet and try again.';
    return error.error ?? 'Something went wrong.';
}
