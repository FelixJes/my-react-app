export const selectCartCount = (state) => state.cart.length;
export const selectCart = (state) => state.cart;
export const cartQantity = (state) => state.cart.reduce(((total, cart) => total + cart.quantity), 0);