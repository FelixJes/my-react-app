# Question 12: Recipe Book

**Level:** Beginner · **Suggested time:** 30–45 minutes

## Scenario

Build a small recipe app. It loads a list of recipes. When the user clicks a recipe, the app
fetches and shows its ingredients and steps.

It has the same shape as Question 2: **a list, then the details of the selected item.** Try to
build it without looking at your Question 2 code.

## APIs (free, no API key)

Both URLs are ready for you in `recipeUrls.js`.

### 1. All recipes: `RECIPES_URL`

The array is **inside** an object, under `recipes`:

```json
{
  "recipes": [
    { "id": 1, "name": "Classic Margherita Pizza", "cuisine": "Italian" }
  ],
  "total": 50
}
```

### 2. One recipe: `getRecipeUrl(id)`

This one is a plain object (shortened here):

```json
{
  "id": 1,
  "name": "Classic Margherita Pizza",
  "ingredients": ["Pizza dough", "Tomato sauce"],
  "instructions": ["Preheat the oven to 475°F (245°C).", "Roll out the pizza dough."],
  "prepTimeMinutes": 20,
  "cookTimeMinutes": 15,
  "servings": 4
}
```

## Requirements

Finish and test each part before you start the next one.

### Part 1: show the list
1. In `RecipeApp.jsx`, fetch the recipes once, when the component mounts.
2. Show **"Loading recipes..."** while they load.
3. Show an error message if the request fails. Remember that `fetch` does **not** reject on a
   404, so check `response.ok`.
4. In `RecipeList.jsx`, show each recipe as a button with its **name and cuisine**.

### Part 2: select a recipe
5. Clicking a recipe selects it. Highlight it with the `selected` class.
6. Before anything is selected, show **"Select a recipe to see how to make it"**.

### Part 3: show the details
7. In `RecipeDetails.jsx`, fetch the selected recipe and show:
   - its name as a heading
   - the total time (prep + cook), such as **"35 minutes"**, and the servings
   - the ingredients in a `<ul>` and the instructions in an `<ol>`
8. The details have their **own** loading and error messages. The list stays visible and
   clickable while they load.
9. The details must **always match the selected recipe**, even when you click quickly.

### Bonus (only once everything above works)
- A **"Close"** button that clears the selection and brings back the "Select a recipe" message.

## Rules

- Only `useState` and `useEffect`. No libraries.
- Correct `key`s on every list.
- Don't change `recipeUrls.js`, except for the error tests below.
- The styles are ready in `recipes.css`. The class names are listed at the top of that file.

## Hints (open one only when you're stuck)

<details>
<summary>Which component should own which state?</summary>

`RecipeApp` needs the recipes and the selected id, because both of its children depend on them.
Only `RecipeDetails` uses the full recipe, so it can own that.
</details>

<details>
<summary>"recipes.map is not a function"</summary>

Look at the first API response again. What you get back isn't the array itself.
</details>

<details>
<summary>The details don't change when I click another recipe</summary>

Which value does the effect in `RecipeDetails` use? It belongs in the dependency array.
</details>

<details>
<summary>The wrong recipe appears after quick clicks</summary>

The old request is still running. Cancel it in the effect's cleanup function with an
`AbortController`, and ignore the `AbortError` that this causes.
</details>

## How to run

`src/App.jsx` already renders `RecipeApp`. Run `npm run dev` and open the URL it prints.

## How to test

| What | Steps | You should see |
|---|---|---|
| List error | In `recipeUrls.js`, change `/recipes?` to `/recipezz?`. Change it back afterwards. | Your error message, not a blank page |
| Details error | In `getRecipeUrl`, change `/recipes/` to `/recipezz/`, then click a recipe. Change it back afterwards. | An error in the details area, with the list still working |
| Quick clicks | Click **Classic Margherita Pizza**, then **Vegetarian Stir-Fry** straight away. Wait 5 seconds. | The stir-fry, and it stays |

The pizza is deliberately slow (3 extra seconds), so the quick-clicks test catches a mistake
every time.

## When you're done

Tell me after each part, or at the end. I'll review your code and then ask questions such as:

1. Why does the selected id live in `RecipeApp` and not in `RecipeList`?
2. What happens if you leave out the dependency array? What if you leave it empty?
3. Why is the total time not stored in state?
4. When does an effect's cleanup function run?
