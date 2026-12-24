import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyCoupon, COUPON_CODE } from "./cartSlice";
import { selectNeedsMoreForCoupon } from "./selectors";

export default function CouponForm() {
    // The text being typed and the error only matter here, so they stay out of Redux
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const needsMore = useSelector(selectNeedsMoreForCoupon);
    const dispatch = useDispatch();

    function handleSubmit(event) {
        event.preventDefault();
        const normalized = code.trim().toUpperCase();

        if (normalized !== COUPON_CODE) {
            setError('Invalid coupon code');
            return;
        }
        dispatch(applyCoupon(normalized));
        setError('');
        setCode('');
    }

    return (
        <>
            <form className="cart-coupon" onSubmit={handleSubmit}>
                <input
                    type="text"
                    aria-label="Coupon code"
                    placeholder="Enter Coupon Code"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                />
                <button type="submit" disabled={!code.trim()}>Apply</button>
            </form>
            {error && <p className="cart-message">{error}</p>}
            {needsMore && <p className="cart-message">Spend ₹1,000 or more to use {COUPON_CODE}</p>}
        </>
    );
}
