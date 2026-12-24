import { useSelector } from "react-redux";

import { cartQantity } from "./selector";
import ProductList from "./ProductList";
import './cart.css';

export default function ShopApp() {
    const cartCount = useSelector(cartQantity);
    return <>
        <div className="shop">
            <header className="shop-header">
                <h2>Products List</h2>
                <button className="shop button">Cart ({cartCount})</button>
            </header>
            <ProductList></ProductList>
        </div>
    </>
}