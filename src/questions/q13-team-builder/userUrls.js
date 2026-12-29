// Helper for Question 13. Don't change this file, except for the error tests in the README.

const BASE_URL = 'https://dummyjson.com'

export const USERS_URL = `${BASE_URL}/users?limit=8&select=firstName,lastName`

// Person 1 (Emily) is slow on purpose, so you can test quick clicks.
export function getUserUrl(id) {
  const delay = id === 1 ? '&delay=3000' : ''
  return `${BASE_URL}/users/${id}?select=firstName,lastName,email,company,address${delay}`
}
