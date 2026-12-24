# Question 7: Debug the Food Order App (Redux Toolkit)

**Level:** Mid · **Suggested time:** 60–75 minutes

## Scenario

A restaurant's order screen was built with Redux Toolkit, much like your cart in Question 6. The
developer has moved to another team, and QA has sent back **10 bug reports**. Find the cause of each
one and fix it.

In Question 5 most bugs were about React itself. Here they are about **Redux**: the store, slices,
selectors, dispatching, and how components read the state.

## How the screen should work

- The menu is on the left. It can be searched and filtered by category and "Veg only".
- The order is on the right, with − and + on each dish. − at quantity 1 removes the dish.
- A tip of 0%, 5% or 10% is added to the food total.
- **Clear order** empties the order and keeps the chosen tip.
- **Place order** adds the order to "Past orders", empties the order, and sets the tip back to 0%.
- Everything is in memory only. Reloading the page resets it. **That is expected, not a bug.**

## Bug reports

Each report has one main cause. Reports 1 and 2 block everything else, so fix them first. After
that, the order is up to you. Test everything again after each fix.

| # | What QA reported | Steps |
|---|---|---|
| 1 | The page is blank. | Open the app and read the Console. |
| 2 | The menu always says "No dishes found". | Fix report 1 first, then open the app. |
| 3 | The header always says "Order (0)". | Add any dish. |
| 4 | "Veg only" can't be ticked, and there is **no** error in the Console. | Click the checkbox. |
| 5 | **+** does nothing. | Add a dish, click its **+**, and read the Console. |
| 6 | The food total is wrong. | Add Masala Dosa twice (₹240), then click **−** once. It should be ₹120. |
| 7 | **Clear order** does nothing. | Add a dish, then click it. |
| 8 | The tip isn't reset after an order. | Add a dish, choose 10%, click **Place order**. |
| 9 | The Console shows "A non-serializable value was detected". | Click **Place order**. |
| 10 | The Console shows "Selector ... returned a different result when called with the same parameters". | Open the app with the Console open. |

## Rules

- Fix the **cause**, not the symptom. Turning off a Console warning, for example with
  `serializableCheck: false`, doesn't count as a fix.
- Keep each fix small. Report 6 is the largest, and it should remove more code than it adds.
- Don't change `menu.js`. No new libraries and no `useEffect`.

## Useful tools

- **Redux DevTools** (browser extension): shows every action and the state after it. For each bug,
  ask: was an action sent? Did it have the right payload? Did the state change? Did the screen
  change? The first "no" tells you where to look.
- **The Console:** several reports have a message that names the problem. Read all of it.

Try to find the bugs without `npm run lint` first. Then run it and see what it would have caught.

## Bug log

Fill in the table in `BUG_LOG.md` as you go. One short sentence per box is enough.

### Bonus (only once all 10 are fixed)
- Report 4 showed no error, although the code was clearly wrong. What did Redux Toolkit do with the
  value it was given?
- Report 8 was possible because of how the action was named in `tipSlice.js`. How do the other slices
  avoid that mistake?

## How to run

`src/App.jsx` already renders this question:

```jsx
import FoodApp from './questions/q7-debug-redux/FoodApp'
```

## When you're done

Tell me. I'll review the fixes and your bug log, and ask follow-up questions.
