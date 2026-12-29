import { createSlice } from '@reduxjs/toolkit';

const initialState = { search: '', category: 'All', vegOnly: false };

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },  
        setCategory: (state, action) => {
            state.category = action.payload;
        },
        toggleVegOnly: (state) => {
            state.vegOnly = !state.vegOnly;
        },
    },
});

export const { setSearch, setCategory, toggleVegOnly } = filtersSlice.actions;
export default filtersSlice.reducer;
