// Helper for Question 12. Don't change this file, except for the error tests in the README.

const BASE_URL = 'https://dummyjson.com'

export const RECIPES_URL = `${BASE_URL}/recipes?limit=8&select=name,cuisine`

// Recipe 1 (the pizza) is slow on purpose, so you can test quick clicks.
export function getRecipeUrl(id) {
  const delay = id === 1 ? '?delay=3000' : ''
  return `${BASE_URL}/recipes/${id}${delay}`
}
