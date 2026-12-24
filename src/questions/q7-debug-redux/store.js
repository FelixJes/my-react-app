import { configureStore } from '@reduxjs/toolkit';
import orderReducer from './orderSlice';
import tipReducer from './tipSlice';
import historyReducer from './historySlice';
import filtersReducer from './filtersSlice';

export const store = configureStore({
    reducer: {
        order: orderReducer,
        tip: tipReducer,
        history: historyReducer,
        filter: filtersReducer,
    },
});
