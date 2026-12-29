import './recipes.css'
import { useState } from 'react';
import useFetch from './useFetch';
import { RECIPES_URL } from "./recipeUrls";
import RecipeList from './RecipeList';
import RecipeDetails from './RecipeDetails';

export default function RecipeApp() {
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const { data, error, loading } = useFetch(RECIPES_URL);
  const recipes = data?.recipes;
  return (
    <main className="recipes">
      <h1>Recipe Book</h1>
      <div className='recipe-layout'>
        <RecipeList recipes={recipes} error={error} loading={loading} onSelect={setSelectedRecipeId} selectedRecipeId={selectedRecipeId} />
        <section className='recipe-details'>
          {
            selectedRecipeId ? <RecipeDetails key={selectedRecipeId} recipeId={selectedRecipeId} onClose={() => setSelectedRecipeId(null)} /> : <div className='recipe-details'>Select a recipe to see how to make it</div>
          }
        </section>
      </div>
    </main>
  )
}
