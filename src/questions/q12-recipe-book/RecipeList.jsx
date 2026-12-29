


export default function RecipeList({ recipes, error, loading, onSelect, selectedRecipeId }) {

  if (error) return <p>Error: {error.message}</p>
  if (loading && !recipes) return <p>Loading... </p>

  return (<div>
    {
      recipes.length === 0 ? <p> No recipes </p> : recipes.map((recipe) => (<div key={recipe.id} className='recipe-list'>
        <p>Recipe name: {recipe.name}</p>
        <p>Recipe cuisine: {recipe.cuisine}</p>
        <button aria-selected={recipe.id === selectedRecipeId} onClick={() => onSelect(selectedRecipeId === recipe.id ? null : recipe.id)}>{recipe.id === selectedRecipeId ? 'Selected' : 'View'}</button>
      </div>))
    }
  </div>)
}
