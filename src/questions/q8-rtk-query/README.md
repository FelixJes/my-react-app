# Question 8: User Posts with RTK Query

**Level:** Mid · **Suggested time:** 60–75 minutes

## Scenario

The support team likes the User Posts screen from Question 4, and now wants to edit post titles.
The app is also moving to Redux Toolkit, so the lead wants the hand-written `useFetch` replaced
with **RTK Query**.

In Question 4 you wrote loading states, error states and request cancelling yourself. Here the
library does most of that. Your job is to know **what** it does for you, and where it can still
go wrong.

## Setup (skip this if you installed them for Question 6)

```bash
npm install @reduxjs/toolkit react-redux
```

## APIs

```
GET   https://jsonplaceholder.typicode.com/users
GET   https://jsonplaceholder.typicode.com/posts?userId={id}
GET   https://jsonplaceholder.typicode.com/comments?postId={id}
PATCH https://jsonplaceholder.typicode.com/posts/{id}      body: { "title": "New title" }
```

**Important:** this is a fake API. `PATCH` replies with the updated post, but the server does
**not** save it. If you fetch the posts again, the old title comes back. Keep this in mind in Part 3.

## Requirements

### Part 1: the API and the store
1. In `postsApi.js`, use `createApi` and `fetchBaseQuery` (imported from
   `@reduxjs/toolkit/query/react`) with three queries: `getUsers`, `getPostsByUser(userId)` and
   `getCommentsByPost(postId)`. Export the generated hooks.
2. In `store.js`, create the store with `configureStore`. Add the API's **reducer** and its
   **middleware**.
3. `RtkUserPosts.jsx` is the component you render. It wraps the screen in react-redux's `Provider`,
   so `main.jsx` doesn't change.

### Part 2: the same screen as Question 4
4. Users on the left with the selected one highlighted. Posts on the right, under a heading such
   as **"Posts by Leanne Graham (10)"**. Before a user is selected, show **"Select a user to see
   their posts"**.
5. Clicking a post's title shows its comments. Only one post is open at a time, and switching user
   leaves nothing open.
6. The posts on screen must **always** belong to the user in the heading. While a new user's posts
   load for the first time, show a loading message, not the previous user's posts.
7. Every request has its own loading and error state. Show a readable message for both an HTTP
   error (404) and no network at all. Look at what `error` contains in each case first.
8. No `useEffect`, no `fetch`, and no copying of server data into `useState`.

### Part 3: edit a title
9. Add an `updatePostTitle` mutation. Each post has an **Edit** button that shows an input with
   **Save** and **Cancel**. An empty title can't be saved.
10. Make it an **optimistic update**: after Save, the new title appears immediately, before the
    server replies.
11. If the request fails, the old title comes back and an error message appears.

### Bonus (only once everything above works)
- Add a **Refresh** button for the current user's posts. Show "Refreshing..." while it runs and
  keep the posts visible. An edited title goes back to the original. Why?

## Rules

- Only `@reduxjs/toolkit` and `react-redux`. No other new libraries.
- Correct `key`s on every list.
- `rtkUserPosts.css` is a copy of your Question 4 CSS. You may copy the markup too. Don't change the
  Question 4 files.
- Split the screen into components however you like.

## How to run

`src/App.jsx` already renders the starter `RtkUserPosts.jsx`:

```jsx
import RtkUserPosts from './questions/q8-rtk-query/RtkUserPosts'
```

## How to test

Keep the Network tab open for all of these.

1. **Caching:** select user 1, then user 2, then user 1 again within a minute. The second visit to
   user 1 is instant and sends **no** request.
2. **Right posts:** set the Network tab to "Slow 4G" and switch between users you haven't opened yet.
   The heading and the posts must never belong to different users.
3. **HTTP error:** change the comments URL to `/commentz`. The error appears inside that post and
   the rest of the page still works.
4. **No network:** set the Network tab to "Offline" and select a user you haven't opened yet. You
   should see a readable message, not a blank one.
5. **Optimistic update:** on "Slow 4G", edit a title. It changes as soon as you click Save.
6. **Rollback:** change the PATCH URL to `/postz/{id}` and edit a title. The new title appears, then
   the old one returns with an error message.

## Think about these while you work

You'll be asked about them in the review:
- What is the difference between `isLoading` and `isFetching`?
- What is the difference between `data` and `currentData`?
- Why does the store need the API's middleware?
- The usual way to refresh data after a mutation is `providesTags` and `invalidatesTags`. Why would
  that go wrong with this API?

## When you're done

Tell me. I'll review the code and ask follow-up questions.
