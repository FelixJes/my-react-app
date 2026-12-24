import { createSlice } from '@reduxjs/toolkit';
import { placeOrder } from './orderSlice';

const initialState = { percent: 0 };

const tipSlice = createSlice({
    name: 'tip',
    initialState,
    reducers: {
        setTipPercent: (state, action) => {
            state.percent = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(placeOrder, () => initialState);
    },
});

export const { setTipPercent } = tipSlice.actions;
export default tipSlice.reducer;
