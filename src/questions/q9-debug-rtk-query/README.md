# Question 9: Debug the Support Posts Screen (RTK Query)

**Level:** Mid · **Suggested time:** 60–75 minutes

## Scenario

Another team rebuilt your Question 8 screen for the support agents: users, their posts, comments,
and an optimistic title edit, all with RTK Query. It "almost works". QA has sent back **10 bug
reports**. Find the cause of each one and fix it.

In Question 7 the bugs were about Redux slices. Here they are about **RTK Query**: the store setup,
query arguments, the cache, error objects, and mutations with `onQueryStarted`.

## How the screen should work

- The page title shows the number of users. The users are on the left, and you click one to see
  their posts.
- The heading, such as **"Posts by Leanne Graham (10)"**, always matches the posts below it. While a
  user's posts load for the first time, you see "Loading posts...", not another user's posts.
- Clicking a post's title shows its comments. Only one post is open at a time.
- Going back to a user or post you opened in the **last 60 seconds** uses the cache and sends **no**
  request.
- Errors are readable. A 404 says **"Server error 404."**, and no network says **"No network
  connection..."**.
- **Edit** on a post shows an input with **Save** and **Cancel**. After Save, the new title appears
  **at once**. If the request fails, the old title comes back and an error appears under the post.
- The API is fake: `PATCH` replies with success but doesn't save. Refreshing the page brings back
  the original titles. **That is expected, not a bug.**

## Bug reports

Each report has one main cause. Reports 1 and 2 block everything, and 3 must be fixed before 4.
Report 8 can only be seen once 7 is fixed. Otherwise, the order is up to you. Test everything again
after each fix.

| # | What QA reported | Steps |
|---|---|---|
| 1 | The page is blank. | Open the app and read the Console. |
| 2 | Still blank, now with a different message. | Fix report 1 first, then read the **whole** message. |
| 3 | Every user has **0 posts**. | Click any user and look at the request URL in the Network tab. |
| 4 | The heading and the posts don't match. | Set the Network tab to "Slow 4G". Click user 1, then a user you haven't opened yet. For a moment the new name appears above user 1's posts. |
| 5 | Every post says "No comments found." | Open any post, then look at the request URL. |
| 6 | When offline, the message says **"Server error FETCH_ERROR."** | Set the Network tab to "Offline" and click a user you haven't opened yet. |
| 7 | Saving a title does nothing. The Network tab shows `PATCH 200`, and there's no error. | Click Edit on a post, change the title, then click Save. |
| 8 | When the save fails, the error appears but the **new** title stays. | Fix 7 first. Change the PATCH URL to `postz/${id}`, then edit a title. Change it back afterwards. |
| 9 | Going back to a user always sends a new request and shows "Loading posts..." again. | Click user 1, user 2, then user 1 again. Close and reopen a post's comments: same problem. |
| 10 | Clicking Edit on one post opens the editor on **every** post. | Click Edit on any post. |

## Rules

- Fix the **cause**, not the symptom. For example, report 4 isn't fixed by hiding the heading while
  loading.
- Keep each fix small. Most are one line.
- No new libraries, no `useEffect` and no `fetch`. Don't copy server data into `useState`.

## Useful tools

- **The Network tab:** for each request, check the URL, the method, the payload and the status. For
  reports 3, 5 and 9, the URL or the number of requests tells you most of the story.
- **Redux DevTools:** open the `postsApi` → `queries` part of the state. Each cache entry is named
  after the endpoint and its argument, such as `getPostsByUser(1)`. For report 7, look at **which**
  entry the update tried to change.
- **The Console:** reports 1 and 2 have messages that name the problem. Several other bugs show
  **no** error at all. Ask yourself why.

## Bug log

Fill in the table in `BUG_LOG.md` as you go. One short sentence per box is enough.

### Bonus (only once all 10 are fixed)
- Report 7 changed nothing and showed no warning. What does `updateQueryData` do when the cache entry
  it's given doesn't exist?
- Report 9: what is the default for `keepUnusedDataFor`? What makes a cache entry "unused", and when
  does the 60-second countdown start?
- Report 4 can be fixed in two ways: with a `key`, or with a different value from the hook. Which
  one did you use, and what else changes with each one?

## How to run

`src/App.jsx` already renders this question:

```jsx
import SupportPosts from './questions/q9-debug-rtk-query/SupportPosts.jsx'
```

## When you're done

Tell me. I'll review the fixes and your bug log, and ask follow-up questions.
