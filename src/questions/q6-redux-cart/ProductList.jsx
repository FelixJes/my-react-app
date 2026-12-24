import { products } from "./products";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice";


export default function ProductList() {
    const dispatch = useDispatch();
    return <>
        <div className="product-list">
            {products.map((product) => (<div key={product.id} className="product">
                <p>{product.name} - {product.price}</p>
                <button className="shop button" onClick={() => dispatch(addToCart({
                    id: product.id,
                    quantity: 1
                }))}>Add to Cart</button>
            </div>))}
        </div>
    </>
}