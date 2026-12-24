import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [], // { id, quantity }
};

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        addItem: (state, action) => {
            const item = state.items.find((entry) => entry.id === action.payload);
            if (item) item.quantity += 1;
            else state.items.push({ id: action.payload, quantity: 1 });
        },
        setQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((entry) => entry.id === id);
            if (item) item.quantity = quantity;
        },
        removeItem: (state, action) => {
            state.items = state.items.filter((entry) => entry.id !== action.payload);
        },
        clearOrder: () => initialState,
        placeOrder: () => initialState,
    },
});

export const { addItem, setQuantity, removeItem, clearOrder, placeOrder } = orderSlice.actions;
export default orderSlice.reducer;
