import { createSlice } from "@reduxjs/toolkit";
import { placeOrder } from "./cartSlice";

const initialState = {
    searchTerm: '',
    category: 'All',
    sortBy: 'default'
};

export const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setCategory: (state, action) => {
            state.category = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(placeOrder, () => initialState);
    }
});

export const { setSearchTerm, setCategory, setSortBy } = filtersSlice.actions;
export default filtersSlice.reducer;
