import { createSlice } from '@reduxjs/toolkit';
import { placeOrder } from './orderSlice';

const historySlice = createSlice({
    name: 'history',
    initialState: [], // { amount, placedAt }
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(placeOrder, (state, action) => {
            state.push(action.payload);

        });
    },
});

export default historySlice.reducer;
