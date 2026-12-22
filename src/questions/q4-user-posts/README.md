# Question 4: User Posts Viewer

**Level:** Mid · **Suggested time:** 45–60 minutes

## Scenario

Product liked the User Directory. Now they want a **master–detail** screen: a list of users on
the left, and when you click a user, their posts appear on the right.

## APIs

```
GET https://jsonplaceholder.typicode.com/users
GET https://jsonplaceholder.typicode.com/posts?userId={id}
```

Each post has `id`, `userId`, `title` and `body`.

## Requirements

### Layout and components
1. Split the screen into at least **three components**, each in its own file in this folder:
   - `UserPosts.jsx`: the parent. It is the one you render from `App.jsx`.
   - `UserList.jsx`: shows the list of users.
   - `PostList.jsx`: shows the posts of the selected user.
2. `UserList` and `PostList` must get what they need **through props**. Decide yourself which
   component owns which state, and be ready to explain why.

### Users (left side)
3. Load the users when the screen mounts, with loading and error states (as in Question 1).
4. Clicking a user **selects** them. The selected user must be **visibly highlighted**.

### Posts (right side)
5. Before anything is selected, show **"Select a user to see their posts"**.
6. When a user is selected, fetch their posts and show each post's **title and body**.
7. The heading above the posts shows the selected user's **name**, e.g. **"Posts by Leanne Graham"**.
8. The posts have their **own** loading and error states. While posts load, the user list on the
   left must stay visible and clickable.

### The tricky part: race conditions
9. Use the `slowFetch` helper in `slowFetch.js` (already written for you) for the **posts**
   request. It waits a random 0.3–2.5 seconds before fetching, like a slow real-world network.
10. Click quickly between several users. The posts on screen must **always belong to the user
    who is currently selected**, never to a user you clicked earlier.

## Rules

- Only `useState` and `useEffect` (plus `useMemo` if you can justify it). No libraries.
- Correct `key`s on every list.
- Plain inline styles or a CSS file are both fine. Keep the styling simple; logic matters more.

## How to run

In `src/App.jsx`, change the import to:

```jsx
import UserPosts from './questions/q4-user-posts/UserPosts'
```

and render `<UserPosts />`.

## How to test requirement 10

1. Click user 1, then immediately click user 2, then user 3.
2. Wait. The right side must end up showing user 3's posts, and stay that way.
3. Repeat a few times. Because the delay is random, a broken solution only fails *sometimes*,
   and that is exactly what makes this bug dangerous in real apps.

## When you're done

Tell me. I'll review the code and ask follow-up questions.
