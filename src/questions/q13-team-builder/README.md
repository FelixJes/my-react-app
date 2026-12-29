# Question 13: Team Builder

**Level:** Beginner · **Suggested time:** 45 minutes

## Scenario

Build a screen for choosing a project team. It loads a list of people. Clicking a person shows
their profile, and from there you can add them to your team. A team has **3 people at most**.

The shape is the same as Question 12: a list, then the details. The new part is **`useReducer`**.
You write two small reducers:

| Reducer | What it manages | Where it is used |
|---|---|---|
| `fetchReducer` | `data`, `loading` and `error` of one request | Inside `useFetch` |
| `teamReducer` | The selected person and the team | Inside `TeamApp` |

## APIs (free, no API key)

Both URLs are ready for you in `userUrls.js`.

**All people: `USERS_URL`.** The array is inside an object, under `users`:

```json
{ "users": [{ "id": 1, "firstName": "Emily", "lastName": "Johnson" }], "total": 208 }
```

**One person: `getUserUrl(id)`** (shortened here):

```json
{
  "id": 1,
  "firstName": "Emily",
  "lastName": "Johnson",
  "email": "emily.johnson@x.dummyjson.com",
  "company": { "title": "Sales Manager", "department": "Engineering" },
  "address": { "city": "Phoenix", "country": "United States" }
}
```

## Requirements

Finish and test each part before you start the next one.

### Part 1: the two reducers (no React yet)

Write them in `fetchReducer.js` and `teamReducer.js`. The starting states are already there.
Use these exact action names, in lowercase:

**`fetchReducer`**

| Action | What happens |
|---|---|
| `{ type: 'started' }` | Back to the starting state: loading, with no data and no error |
| `{ type: 'loaded', payload: data }` | Save the data and stop loading |
| `{ type: 'failed', payload: error }` | Save the error and stop loading |

**`teamReducer`**

| Action | What happens |
|---|---|
| `{ type: 'selected', payload: id }` | Select this person |
| `{ type: 'closed' }` | Nobody is selected. The team stays the same |
| `{ type: 'added', payload: id }` | Add the id to the end of the team. Ignore it if the person is already in the team, or the team is full |
| `{ type: 'removed', payload: id }` | Remove the id from the team |

- Never change the old state. Return a new object or array.
- When an action is ignored, return the **same** `state`.
- An unknown action must `throw` an error, so a spelling mistake is easy to find.

Test them from the project folder:

```
node src/questions/q13-team-builder/checkReducers.js
```

### Part 2: `useFetch` and the list
1. Write `useFetch(url)` in `useFetch.js`. It uses `useReducer` with `fetchReducer`, and returns
   `{ data, loading, error }`. There is no `useState` in it.
2. Check `response.ok`, and cancel the old request in the effect's cleanup.
3. Show **"Loading people..."**, then the list, or an error message.
4. In `UserList.jsx`, show each person's full name as a button. Clicking it selects the person and
   highlights the button.

### Part 3: the profile and the team
5. Before anyone is selected, show **"Select a person to see their profile"**.
6. In `UserDetails.jsx`, fetch the selected person with `useFetch`. Show their name, job title,
   department, email and city, with separate loading and error messages.
7. The profile must always match the selected person, even when you click quickly.
8. Add an **"Add to team"** button. It is disabled when the person is already in the team
   (**"In your team"**) or the team is full (**"Team is full"**).
9. Add a **"Close"** button that dispatches `closed`.
10. In `Team.jsx`, show a heading such as **"Your team (2 of 3)"** and each member's name with a
    **"Remove"** button. When the team is empty, show **"No one in your team yet"**.

### Bonus (only once everything above works)
- A **"Clear team"** button with its own `cleared` action.

## Rules

- `useReducer` and `useEffect` only. No `useState` and no libraries.
- The team stores only **ids**. Get the names from the list you already loaded.
- Don't store the number of members in state. Work it out.
- Correct `key`s on every list.
- The styles are ready in `team.css`. The class names are listed at the top of that file.

## Hints (open one only when you're stuck)

<details>
<summary>How do I start a reducer?</summary>

This example is for a different app:

```js
export function lampReducer(state, action) {
  switch (action.type) {
    case 'switched-on':
      return { ...state, on: true }
    case 'color-changed':
      return { ...state, color: action.payload }
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}
```
</details>

<details>
<summary>How do I add to or remove from an array without changing it?</summary>

`push` and `splice` change the old array. Use `[...list, item]` to add and `list.filter(...)` to
remove.
</details>

<details>
<summary>How do I turn my useState version of useFetch into a reducer?</summary>

Look for the places where you call several setters for one event. Each **event** becomes one
`dispatch`: the request started, the data loaded, the request failed.
</details>

<details>
<summary>How do I get the names of the team members?</summary>

For each id in the team, `find` the person with that id in the list.
</details>

## How to run

`src/App.jsx` already renders `TeamApp`. Run `npm run dev` and open the URL it prints.

## How to test the screen

| What | Steps | You should see |
|---|---|---|
| Quick clicks | Click **Emily Johnson**, then **Michael Williams** straight away. Wait 5 seconds. | Michael, and he stays |
| Full team | Add three people, then select a fourth. | "Team is full", and the button is disabled |
| Remove | Remove one person from the full team. | "2 of 3", and you can add someone again |
| List error | In `userUrls.js`, change `/users?` to `/userz?`. Change it back afterwards. | Your error message, not a blank page |
| Profile error | In `getUserUrl`, change `/users/` to `/userz/`, then click a person. Change it back afterwards. | An error in the profile area, with the list still working |

Emily's profile is deliberately slow (3 extra seconds), so the quick-clicks test catches a
mistake every time.

## When you're done

Tell me after each part, or at the end. I'll review your code and then ask questions such as:

1. When would you choose `useReducer` instead of `useState`?
2. Why must a reducer not change the old state, or send a request?
3. Why does the "3 people at most" rule belong in the reducer, even though the button is disabled?
4. Why does the team store ids and not whole people?
