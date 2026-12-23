// Helper for Questions 2, 4 and 5. Don't change this file.
// Works like fetch(url, options), but first waits a random 300–2500 ms,
// so responses can come back in a different order than the requests were made.

export default async function slowFetch(url, options = {}) {
  const delay = 300 + Math.random() * 2200;
  await new Promise((resolve) => setTimeout(resolve, delay));
  return fetch(url, options); // if options.signal was aborted during the wait, this rejects with AbortError
}
