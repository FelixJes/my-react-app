import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice";

import { selectCart, selectVisibleProducts } from "./selectors";
import Filters from "./Filters";


export default function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCart)
    const products = useSelector(selectVisibleProducts);
    const getQuantity = (id) => cartItems.find((item) => item.id === id)?.quantity || 0
    return <div>
        <Filters />
        {products.length === 0 && <p>No products found</p>}
        <div className="product-list">
            {products.map((product) => (<div key={product.id} className="product">
                <p className="product-name">{product.name}</p>
                <p>Price - ₹{product.price}</p>
                {product.stock > 0 ? <button disabled={getQuantity(product.id) >= product.stock} onClick={() => dispatch(addToCart(
                    product.id
                ))}>Add to Cart</button> : <p className="product-out-of-stock">Out of Stock</p>}
            </div>))}
        </div>
    </div>
}