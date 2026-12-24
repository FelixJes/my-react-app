# Bug log

| Report | File and line | Cause | Fix |
|---|---|---|---|
| 1 | `selectors.js:10-12`, `store.js:12` | The store key is `filter`, but the selectors read `state.filters`. That was `undefined`, so reading `.search` crashed the page. | Read `state.filter` in the three selectors, so the names match the store. |
| 2 | `selectors.js:33` | `createSelector` passes results in the order of its input selectors. The function named them `(category, search, vegOnly)`, so search and category were swapped. | Use the same order as the inputs: `(search, category, vegOnly)`. |
| 3 | `Header.jsx:5` | `store.getState()` reads the state once and doesn't subscribe, so the header never re-rendered when the order changed. | Use `useSelector(selectItems)`, which subscribes to the store. |
| 4 | `MenuFilters.jsx:34` | `dispatch(toggleVegOnly)` sent the function itself, not an action. The thunk middleware accepts functions, so it called it and ignored the returned action. That is why there was no error. | Call the action creator: `dispatch(toggleVegOnly())`. |
| 5 | `OrderLine.jsx:8` | `item.quantity += 1` changed Redux state inside a component. Redux Toolkit freezes the state, so it threw a TypeError before the dispatch ran. | Send the new value without changing `item`: `quantity: item.quantity + 1`. |
| 6 | `orderSlice.js`, `selectors.js:14` | `total` was stored in state but only updated in `addItem`, so − and + left it out of date. | Remove `total` from state and calculate it from the items in `selectTotal`. |
| 7 | `orderSlice.js:24` | `state = initialState` only points the local variable at another object. Immer sees no change and nothing is returned, so the state stays the same. | Return the new state: `clearOrder: () => initialState`. |
| 8 | `tipSlice.js:15` | The slice listened for `'order/placed'`, but the real action type is `'order/placeOrder'`, so the case never ran. | Pass the `placeOrder` action creator to `addCase`, so the name can't be mistyped. |
| 9 | `OrderPanel.jsx:47`, `OrderHistory.jsx:15` | `new Date()` is a class instance, not plain data, so Redux Toolkit warns when it is put in an action or the state. | **To do:** store `Date.now()` (a number), and turn it into a date only when showing it: `new Date(order.placedAt).toLocaleTimeString()`. |
| 10 | `selectors.js:23` | `selectOrderLines` used `.map()` directly, which makes a new array on every call. `useSelector` compares with `===`, so it always looked changed. | Wrap it in `createSelector`, which returns the same array until `items` changes. |

## Bonus

- **Report 4:** Redux Toolkit includes the thunk middleware by default. It treats any dispatched
  function as a thunk and calls it, so the action was created but never dispatched.
- **Report 8:** The other code uses the action creator (`addCase(placeOrder, ...)`) instead of typing
  the name as a string. A misspelled import gives an error straight away; a misspelled string fails
  silently.
