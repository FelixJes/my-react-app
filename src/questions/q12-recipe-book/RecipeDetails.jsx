// Part 3: fetch the selected recipe and show it.
// Decide which props this component needs.

import { getRecipeUrl } from "./recipeUrls";
import useFetch from "./useFetch";

export default function RecipeDetails({ recipeId, onClose }) {
  const url = getRecipeUrl(recipeId);
  const { data: recipeDetails, error, loading } = useFetch(url);

  if (error) return <p>Error fetching recipe details: {error.message}</p>;
  if (loading) return <p>Loading recipe details...</p>;
  if (!recipeDetails) return <p>No recipe details found</p>;
  return (<div className="recipe-details">
    <h1>
      {recipeDetails.name}
    </h1>
    <p>Ingredients: {recipeDetails.ingredients.join(", ")}</p>
    <p>Instructions: {recipeDetails.instructions.join(", ")}</p>
    <p>Preparation time: {recipeDetails.prepTimeMinutes} minutes</p>
    <p>Cooking time: {recipeDetails.cookTimeMinutes} minutes</p>
    <p>Servings: {recipeDetails.servings}</p>
    <button onClick={onClose} >Close</button>
  </div>)
}
