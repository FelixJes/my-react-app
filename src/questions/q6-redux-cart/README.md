# Question 6: Shopping Cart with Redux Toolkit

**Level:** Mid · **Suggested time:** 60–75 minutes

## Scenario

A small shop needs a product page with a cart. The header, the product list and the cart all need
the same data, so the team has decided to keep it in **Redux**.

Everything here is **client state**: data that lives only in the browser. There is no API and no
loading state. Question 7 covers **server state** with RTK Query, using the same store setup.

## Setup

```bash
npm install @reduxjs/toolkit react-redux
```

## What you are given

- `products.js`: the product list. Import it directly; it never changes, so it does **not** go in
  the store.
- `cart.css`: ready-made styles. Use these class names if you want them:
  `shop`, `shop-header`, `shop-filters`, `product-list`, `product`, `product-name`, `cart`,
  `cart-item`, `cart-item-name`, `cart-coupon`, `cart-row`, `cart-total`, `cart-message`.
  Put `shop` on the outer element, with the header, the products and the cart directly inside it.

## Requirements

### Part 1: the store and the cart
1. In `cartSlice.js`, use `createSlice`. For each cart item store only the **product id and the
   quantity**, not a copy of the product.
2. In `store.js`, create the store with `configureStore`. `ShopApp.jsx` is the component you render.
   It wraps the page in `Provider`, so `main.jsx` doesn't change.
3. Each product shows its name, price and an **Add to cart** button. Adding a product that is
   already in the cart increases its quantity instead of adding a second row.
4. Each cart item has **+**, **−** and **Remove** buttons. Pressing − at quantity 1 removes the item.
5. The quantity can never go above the product's `stock`. Disable the buttons that would do it. A
   product with `stock: 0` shows **"Out of stock"**. The limit must also hold in the **reducer**,
   not only in the button.
6. The header shows the total number of items, such as **"Cart (3)"**. Two mice and one notebook
   count as 3. An empty cart shows **"Your cart is empty"**.

### Part 2: filters and selectors
7. In `filtersSlice.js`, keep the search text, the category ("All" by default) and the sort order
   (default, price low to high, price high to low). They all work together.
8. Put selectors in `selectors.js`. Work out the visible products, item count, subtotal, discount and
   total there. **None of these values are stored in the state.**
9. Use `createSelector` for the selectors that return a new array or object. Know why.

### Part 3: coupon and checkout
10. An input and an **Apply** button accept the coupon `SAVE10`, in upper or lower case. Any other
    code shows **"Invalid coupon code"**.
11. `SAVE10` takes 10% off when the subtotal is **₹1,000 or more**. Round the discount to the nearest
    rupee. Below ₹1,000 the coupon stays applied, the discount is 0, and the page shows **"Spend
    ₹1,000 or more to use SAVE10"**. The discount must come and go by itself as the cart changes.
12. A **Place order** button dispatches **one** action. The cart slice reacts by clearing the items
    and the coupon, and the filters slice reacts by resetting the filters. Use `extraReducers` or a
    shared action. The button is disabled when the cart is empty.

### Bonus (only once everything above works)
- Keep the cart after a page reload, using `localStorage`. Reducers must stay pure, so the saving
  can't happen inside one. The page must still open if the saved data is broken.

## Rules

- Only `@reduxjs/toolkit` and `react-redux`. No other new libraries.
- No `useEffect` in the components.
- Decide what belongs in Redux and what belongs in `useState`, and be ready to defend it. For
  example, where does the coupon text go while the user is still typing?
- Correct `key`s on every list.

## How to run

Once `ShopApp.jsx` exists, render it in `src/App.jsx`:

```jsx
import ShopApp from './questions/q6-redux-cart/ShopApp'
```

## How to test

1. **Quantity:** add the mouse twice. You see one row with quantity 2, and "Cart (2)".
2. **Stock:** add the desk lamp until the buttons are disabled. The quantity stops at 2.
3. **Filters:** choose "Home" and sort by price, low to high. You see mug, bottle, lamp. Switch the
   sort back to default: the original order returns.
4. **Coupon:** start with an empty cart. Work through these in order:

   | Step | Subtotal | Discount | Total |
   |---|---|---|---|
   | Add 1 mouse and 1 notebook, apply `save10` | ₹919 | ₹0, with the "Spend ₹1,000" message | ₹919 |
   | Add a second notebook | ₹1,039 | ₹104 | ₹935 |
   | Remove one notebook | ₹919 | ₹0, and the message is back | ₹919 |

5. **Place order:** set a filter, then place the order. The cart, the coupon and the filters all reset.
6. **Console:** use the whole page with the Console open. There should be no warnings, including
   "Selector ... returned a different result when called with the same parameters".
7. **Redux DevTools** (optional browser extension): each click should be one clearly named action.

## Think about these while you work

You'll be asked about them in the review:
- In Question 5 you learned not to change state directly. Why is `state.items.push(...)` allowed
  inside `createSlice`?
- Why is it a mistake to store the total in the state?
- When does a component that uses `useSelector` render again?
- When would you choose Redux over `useState` or Context?

## When you're done

Tell me. I'll review the code and ask follow-up questions.
