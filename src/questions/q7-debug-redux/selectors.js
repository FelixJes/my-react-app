import { createSelector } from '@reduxjs/toolkit';
import { menu } from './menu';

export const getDish = (id) => menu.find((entry) => entry.id === id);

export const selectItems = (state) => state.order.items;
export const selectTipPercent = (state) => state.tip.percent;
export const selectHistory = (state) => state.history;

export const selectSearch = (state) => state.filter.search;
export const selectCategory = (state) => state.filter.category;
export const selectVegOnly = (state) => state.filter.vegOnly;

export const selectTotal = createSelector(
    [selectItems],
    (items) => items.reduce((sum, item) => sum + getDish(item.id).price * item.quantity, 0)
);

export const selectTip = (state) =>
    Math.round((selectTotal(state) * selectTipPercent(state)) / 100);

// Joins each order item with its dish from the menu
export const selectOrderLines =
    createSelector([selectItems],
        (items) => items.map((item) => ({
            item,
            dish: menu.find((dish) => dish.id === item.id),
        }))
    );

export const selectVisibleDishes = createSelector(
    [selectSearch, selectCategory, selectVegOnly],
    (search, category, vegOnly) =>
        menu.filter((dish) =>
            dish.name.toLowerCase().includes(search.trim().toLowerCase()) &&
            (category === 'All' || dish.category === category) &&
            (!vegOnly || dish.veg)
        )
);
