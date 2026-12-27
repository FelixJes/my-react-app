# Question 10: Create and Edit Posts with RTK Query, React Hook Form and Zod

**Level:** Mid · **Suggested time:** 90 minutes

## Scenario

The support team can now read posts and fix titles (Question 8). Next they want to **write new
posts** and **edit every field** of an existing one, not just the title.

The lead has three conditions:
- Forms use **React Hook Form**. No `useState` for each field.
- Validation rules are written **once**, in a **Zod** schema. The form shows the messages that come
  from the schema.
- Create and Edit use **the same form component**.

## Setup

These are already installed. Run this only if they're missing from `package.json`:

```bash
npm install react-hook-form zod @hookform/resolvers
```

```js
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
```

## APIs

```
GET  https://jsonplaceholder.typicode.com/users
GET  https://jsonplaceholder.typicode.com/posts?userId={id}
POST https://jsonplaceholder.typicode.com/posts        body: { title, body, userId }
PUT  https://jsonplaceholder.typicode.com/posts/{id}   body: { id, title, body, userId }
```

**This is a fake API.** I checked these replies before writing the question:
- `POST` returns the new post with **`id: 101`, every single time**. Nothing is saved.
- `PUT /posts/1` to `/posts/100` returns the updated post. Nothing is saved.
- `PUT /posts/101` returns **404**, because the server never stored the post it "created".

You'll need all three facts in Part 4.

## Requirements

### Part 1: API and store (this is the same as Question 8, so be quick)
1. In `postsApi.js`, set up `createApi` with the queries `getUsers` and `getPostsByUser(userId)`, and
   the mutations `addPost(newPost)` and `updatePost(post)`. `updatePost` sends the **whole** post
   with `PUT`.
2. Add `store.js`. `PostsManager.jsx` is the component you render: it wraps the screen in
   `Provider`.

### Part 2: the schema (`postSchema.js`)
3. One Zod schema with these fields:
   - **title:** text, with spaces trimmed from both ends, **5 to 80** characters.
   - **body:** text, trimmed, **20 to 500** characters.
   - **userId:** the author, chosen from a `<select>` of users. It is required, with the message
     *"Choose an author"*. A `<select>` always gives a **string**, but the server must get a
     **number**.
4. A rule across two fields: the body can't be the same as the title (ignoring upper and lower
   case). The message must appear **under the body field**, not as a general form error.
5. Every message comes from the schema. There are no hard-coded error messages in the JSX.

### Part 3: one form for Create and Edit (`PostForm.jsx`)
6. `PostForm` uses `useForm` with `zodResolver(postSchema)`, and connects the inputs with `register`.
   It doesn't know **which** mutation it calls: the parent component passes in what happens on
   submit.
7. A field's error appears **after the user leaves that field**, and then updates as they type. On
   submit, every error appears. A field with an error has `aria-invalid="true"`, and its message is
   linked to it with `aria-describedby`.
8. The body has a live counter, such as **"123 / 500"**.
9. While the request runs, the submit button reads **"Saving..."** and is disabled. In **Edit**,
   Save also stays disabled until something has changed.
10. **Create:** a **New post** button above the list opens an empty form. The author defaults to
    the user currently selected.
    **Edit:** each post has an **Edit** button that opens the form filled with that post. Only one
    form is open at a time. Going straight from editing post A to editing post B shows **B's**
    values.
11. If the request fails, the error appears **in the form**. What the user typed stays, and the
    form stays open. If it succeeds, the form closes.

### Part 4: keep the cache right without refetching
12. Don't use `providesTags` or `invalidatesTags`. A refetch would bring the old data back, for the
    same reason as in Question 8. Use **pessimistic updates** instead: wait for the server's reply,
    then write **the server's reply** into the cache with `updateQueryData`.
13. A new post appears at the **top** of its author's list. If you change the author while editing,
    the post **moves** from the old author's list to the new one.
14. Creating two posts in a row must not produce two posts with the same id. Check the console for
    React key warnings.
15. Editing a post you created yourself hits the `PUT /posts/101` → 404 case. The app must not
    crash or get stuck. Choose what should happen, make it clear to the user, and be ready to
    explain your choice.

### Bonus
- A **Delete** button that removes the post optimistically, as in Question 8: it disappears at once
  and comes back if the request fails.
- If the user closes a form with unsaved changes, ask *"Discard your changes?"* first.

## Rules

- No `useEffect`, no `fetch`, and no `useState` holding the value of a form field.
- Validation lives only in `postSchema.js`.
- Only the libraries listed above. `postsManager.css` already has classes for the layout, the
  form, the field errors and the buttons. Use them or change them.

## How to run

In `src/App.jsx`, render the starter instead of the Question 8 screen:

```jsx
import PostsManager from './questions/q10-post-forms/PostsManager.jsx'
```

## How to test

1. **Validation timing:** click into Title, type "Hi", then click out. The error appears. Type
   more letters: it updates on every key and disappears at 5 characters.
2. **Spaces:** type 10 spaces in Title. It must still fail.
3. **Number:** create a post and look at the request payload in the Network tab. `userId` must be a
   number (`3`), not a string (`"3"`).
4. **Cross-field rule:** use the same title and body ("Hello there friends, how are you all"). The
   message appears under Body.
5. **Edit, untouched:** open Edit on a post. Save is disabled until you change a field.
6. **A to B:** open Edit on post A, change the title but don't save, then open Edit on post B. You
   should see B's real values.
7. **Pessimistic create:** set the Network tab to Slow 4G and create a post. The form shows
   "Saving...", and the post appears at the top of the list only after the reply.
8. **Two creates:** create two posts. There should be no duplicate-key warning, and each post can be
   edited on its own.
9. **Move:** edit a post of user 1, set the author to user 2 and save. It leaves user 1's list and
   is in user 2's list.
10. **Failure:** change the POST URL to `/postz`, fill the form and submit. The error appears in
    the form and your text is still there.

## Think about these while you work

You'll be asked about them in the review:
- `register` works for `<input>`, `<textarea>` and `<select>`. When would you need `Controller`?
- `defaultValues` is read **once**. How did you make test 6 work: with a `key`, or with `reset()`?
  What are the trade-offs?
- `z.coerce.number()` or `.transform(Number)`: which did you use for `userId`? What does an empty
  `""` become with each one?
- Why **pessimistic** for Create, when Question 8 used **optimistic** for Edit? What value don't you
  have before the server replies?
- `updateQueryData` on a user's list that was **never fetched**: what happens, and does it matter
  for requirement 13?
- What does `handleSubmit` do before your `onSubmit` function runs? Where does `isSubmitting` come
  from?

## When you're done

Tell me. I'll review the code and ask follow-up questions.
