import { createSelector } from "@reduxjs/toolkit";
import { products } from "./products";
import { COUPON_CODE } from "./cartSlice";

const COUPON_MIN_SUBTOTAL = 1000;

export const getItem = (id) => products.find((product) => product.id === id) ?? null;

export const selectCart = (state) => state.cart.items;
export const selectCoupon = (state) => state.cart.coupon;
export const cartQuantity = (state) => state.cart.items.reduce(((total, cart) => total + cart.quantity), 0);

export const selectSubtotal = createSelector(
    [selectCart],
    (cartItems) => cartItems.reduce(((total, cart) => total + getItem(cart.id).price * cart.quantity), 0)
);

export const selectDiscount = createSelector(
    [selectSubtotal, selectCoupon],
    (subTotal, coupon) =>
        coupon === COUPON_CODE && subTotal >= COUPON_MIN_SUBTOTAL ? Math.round(subTotal * 0.1) : 0
);

export const selectNeedsMoreForCoupon = (state) =>
    selectCoupon(state) !== null && selectSubtotal(state) < COUPON_MIN_SUBTOTAL;

export const selectTotal = createSelector(
    [selectSubtotal, selectDiscount],
    (subTotal, discount) => subTotal - discount,
)


export const selectSearchTerm = (state) => state.filters.searchTerm;
export const selectCategory = (state) => state.filters.category;
export const selectSortBy = (state) => state.filters.sortBy;

// Returns a new array, so it needs createSelector: the same filters give the same array back
export const selectVisibleProducts = createSelector(
    [selectSearchTerm, selectCategory, selectSortBy],
    (searchTerm, category, sortBy) => {
        const search = searchTerm.trim().toLowerCase();

        // filter returns a new array, so sorting it below doesn't change products
        const visible = products.filter((product) =>
            product.name.toLowerCase().includes(search) &&
            (category === 'All' || product.category === category)
        );

        if (sortBy === 'priceLowToHigh') visible.sort((a, b) => a.price - b.price);
        if (sortBy === 'priceHighToLow') visible.sort((a, b) => b.price - a.price);

        return visible;
    }
);
