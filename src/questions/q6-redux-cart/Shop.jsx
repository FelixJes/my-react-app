import { useSelector } from "react-redux";

import { cartQuantity } from "./selectors";
import ProductList from "./ProductList";
import './cart.css';
import CartItems from "./CartItems";

export default function Shop() {
    const cartCount = useSelector(cartQuantity);
    return <>
        <div className="shop">
            <header className="shop-header">
                <h2>Products List</h2>
                <button>Cart ({cartCount})</button>
            </header>
            <ProductList></ProductList>
            <CartItems></CartItems>
        </div>
    </>
}