# Question 4: User Posts with useReducer

**Level:** Mid · **Suggested time:** 60 minutes

## Scenario

Our support team needs a screen to read what users have posted. Users are listed on the left.
Clicking a user shows their posts. Clicking a post opens it and loads its comments.

In Questions 2 and 3 you wrote each fetch by hand. This time you write **one** reusable hook
and use it for every request on the screen.

## APIs

```
GET https://jsonplaceholder.typicode.com/users
GET https://jsonplaceholder.typicode.com/posts?userId={id}
GET https://jsonplaceholder.typicode.com/comments?postId={id}
```

- A post has `id`, `userId`, `title` and `body`.
- A comment has `id`, `postId`, `name`, `email` and `body`.

## Requirements

### Part 1: a reusable fetch hook (`useFetch.js`)
1. Write `useFetch(url)`. It returns `{ data, loading, error }`.
2. If `url` is `null`, it sends no request and returns `{ data: null, loading: false, error: null }`.
   This is how a component says "nothing to load yet".
3. Manage the state with **`useReducer`**, not three separate `useState`s. Use three actions:
   `FETCH_START`, `FETCH_SUCCESS` and `FETCH_ERROR`.
4. Use `slowFetch` (in this folder) for every request.
5. It must be race-safe: the result always belongs to the **latest** `url`.
6. Handle HTTP errors (`response.ok`) as in the earlier questions.

### Part 2: users and posts
7. Components, each in its own file: `UserPosts.jsx` (the parent, rendered from `App.jsx`),
   `UserList.jsx`, `PostList.jsx` and `PostItem.jsx`.
8. **Every** request in these components goes through `useFetch`. No component calls `fetch`
   or has its own data-loading `useEffect`.
9. The list of users shows a highlight on the selected user.
10. Before a user is selected, show **"Select a user to see their posts"**. After that, show a
    heading such as **"Posts by Leanne Graham (10)"**, with the number of posts.

### Part 3: comments
11. Clicking a post's title **expands** it and loads its comments. Clicking it again collapses it.
12. Only **one** post can be expanded at a time. Opening another post closes the first.
13. Each comment shows its `name`, `email` and `body`. Comments have their own loading and error
    states. The rest of the page stays usable while they load.
14. Switching to another user must **not** leave a post expanded from the previous user.

### Bonus (only once everything above works)
- **Caching:** once a URL has loaded, loading it again shows the data instantly, with no request.
  The cache is shared between components, and failed requests are not cached. RTK Query does this
  for you in Question 6. Building it by hand first shows you what RTK Query does behind the scenes.

## Rules

- Only React's built-in hooks. No libraries such as React Query or SWR.
- Correct `key`s on every list.
- Keep the styling simple. The logic matters most.

## How to run

In `src/App.jsx`, import and render the new component:

```jsx
import UserPosts from './questions/q4-user-posts/UserPosts'
```

## How to test

1. **Race:** click users 1, 2 and 3 quickly. You must end up with user 3's posts.
2. **Comments:** expand a post and wait for its comments. Collapse it.
3. **One expanded post:** expand post A, then post B. Post A closes.
4. **Switching users:** expand a post, then select a different user. Nothing is expanded.
5. **Errors:** temporarily break the comments URL (`/commentz`). The error appears inside that post,
   and the rest of the page still works.

## When you're done

Tell me. I'll review the code and ask follow-up questions.
