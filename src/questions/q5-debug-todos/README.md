# Question 5: Debug the Todo Board

**Level:** Mid · **Suggested time:** 60–75 minutes

## Scenario

A teammate built a todo screen and then went on leave. It looks finished, but QA has sent back
**10 bug reports**. Your job is to find the cause of each one and fix it.

This time you are not building anything. You are reading someone else's code, which is most of
the real job.

## How the screen should work

- Users are on the left. Clicking one loads their todos.
- You can add, tick and delete todos, search them, sort them A–Z, and type a note on each one.
- A timer shows how long you have been viewing the current user.
- Changes are kept in memory only. Reloading, or switching to another user, loads the original
  todos again. **That is expected, not a bug.**

## API

```
GET https://jsonplaceholder.typicode.com/users
GET https://jsonplaceholder.typicode.com/todos?userId={id}
```

A todo has `id`, `userId`, `title` and `completed`.

## Bug reports

Each report has one main cause. Some bugs hide others, so test everything again after each fix.

| # | What QA reported | Steps |
|---|---|---|
| 1 | Adding a todo reloads the whole page and the todo is lost. | Select a user, type a title, click **Add**. |
| 2 | Ticking a todo does nothing. | Click any todo's checkbox. |
| 3 | "X of 20 done" is wrong after ticking a todo. | Fix report 2 first, then tick a todo and watch the count. |
| 4 | "Sort A–Z" can't be undone. | Tick **Sort A–Z**, then untick it. The original order should come back. |
| 5 | A stray `0` appears on the page. | Search for `zzzz`. |
| 6 | Notes move to the wrong todo. | Type a note on the **second** todo, then delete the **first**. |
| 7 | Ticking or deleting a new todo also affects a different todo. | Fix report 1 first. Select **Ervin Howell**, add a todo, then delete it. The count drops by 2. |
| 8 | The timer counts too fast, and gets faster with every user you click. | Click through four users and watch it. |
| 9 | Sometimes the todos belong to a different user than the heading. | Click several users quickly. Repeat a few times, because it is random. |
| 10 | When the server returns an error, the page goes blank instead of showing a message. | Change `/todos` to `/todoz` in `TodoPanel.jsx`, then select a user. Change it back afterwards. |

## Rules

- Fix the **cause**, not the symptom. For example, don't fix report 9 by disabling the buttons.
- Keep each fix small. Most are one to five lines. Don't rewrite the components.
- Don't change `slowFetch.js`, and don't remove `StrictMode` from `main.jsx`.
- No new libraries.

## Suggested way of working

For each bug: **reproduce** it, **guess** the cause, **prove** the guess (React DevTools, the
Console, the Network tab or a `console.log`), **fix** it, then **test again**.

Write down each bug in `BUG_LOG.md` as you go. Explaining the cause clearly is half the marks.

### Bonus (only once all 10 are fixed)
- Reports 2 and 4 have something in common. What is it, and what rule would prevent both?
- Is the `useMemo` in `TodoList.jsx` worth keeping? Give a reason.

## How to run

`src/App.jsx` already renders this question:

```jsx
import TodoBoard from './questions/q5-debug-todos/TodoBoard'
```

## When you're done

Tell me. I'll review the fixes and your bug log, and ask follow-up questions.
