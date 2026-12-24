import { useDispatch, useSelector } from "react-redux"
import { selectCart, getItem, selectDiscount, selectTotal, selectSubtotal } from './selectors'
import { addToCart, removeQuantity, removeFromCart, placeOrder } from "./cartSlice";
import CouponForm from "./CouponForm";


export default function CartItems() {
    const cartItems = useSelector(selectCart);
    const total = useSelector(selectTotal);
    const subTotal = useSelector(selectSubtotal);
    const discount = useSelector(selectDiscount);
    const dispatch = useDispatch();
    return <>
        <div className="cart">
            {cartItems.length === 0 ? <p>Your Cart is Empty</p> : <div className="cart-content">
                {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                        <p className="cart-item-name">{getItem(item.id)?.name}</p>
                        <p>Quantity: {item.quantity}</p>
                        <p>Stock: {getItem(item.id).stock}</p>
                        <p>Price: ₹{getItem(item.id).price * item.quantity}</p>
                        <div className="cart-row">
                            <button onClick={() => dispatch(removeQuantity(item.id))}> - </button>
                            <button disabled={item.quantity >= getItem(item.id).stock} onClick={() => dispatch(addToCart(item.id))}> + </button>
                            <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                        </div>
                    </div>
                ))}
                <CouponForm />
                <p className="cart-row"><span>Subtotal</span><span>₹{subTotal}</span></p>
                <p className="cart-row"><span>Discount</span><span>₹{discount}</span></p>
                <p className="cart-row cart-total"><span>Total</span><span>₹{total}</span></p>
            </div>}
            <button disabled={cartItems.length === 0} onClick={() => dispatch(placeOrder())}>Place order</button>
        </div>
    </>
}