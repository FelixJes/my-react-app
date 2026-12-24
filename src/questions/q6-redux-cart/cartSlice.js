import { createSlice } from "@reduxjs/toolkit";


export const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            state.push(action.payload);
        },
        removeFromCart: (state, action) => {
            state.filter((cart) => cart.id !== action.payload);
        },
        addQuantity: (state, action) => {
            const item = state.find((cart) => cart.id === action.payload);
            if (item) item.quantity += 1;
        },
        removeQuantity: (state, action) => {
            const item = state.find((cart) => cart.id === action.payload);
            if (item) item.quantity -= 1;
        },
    }
});



export const { addToCart, removeFromCart, addQuantity, removeQuantity } = cartSlice.actions;
export default cartSlice.reducer;