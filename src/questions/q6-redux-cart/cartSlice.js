import { createSlice } from "@reduxjs/toolkit";
import { products } from "./products";

const getStock = (id) => products.find(p => p.id === id)?.stock ?? 0;

export const COUPON_CODE = 'SAVE10';

const initialState = {
    items: [],
    coupon: null
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const id = action.payload;
            const item = state.items.find((cart) => cart.id === id);
            const quantity = item ? item.quantity : 0;
            if (quantity >= getStock(id)) return;
            if (item)
                item.quantity += 1;
            else
                state.items.push({ id: id, quantity: 1 });
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter((cart) => cart.id !== action.payload);
        },
        removeQuantity: (state, action) => {
            const item = state.items.find((cart) => cart.id === action.payload);
            if (!item) return;
            if (item.quantity > 1)
                item.quantity -= 1;
            else
                state.items = state.items.filter((cart) => cart.id !== action.payload);

        },
        applyCoupon: (state, action) => {
            if (action.payload === COUPON_CODE) state.coupon = action.payload;
        },
        placeOrder: () => initialState,
    }
});



export const { addToCart, removeFromCart, removeQuantity, applyCoupon, placeOrder } = cartSlice.actions;
export default cartSlice.reducer;