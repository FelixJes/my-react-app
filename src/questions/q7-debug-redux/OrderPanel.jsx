import { useDispatch, useSelector } from 'react-redux';
import { selectOrderLines, selectTotal, selectTip, selectTipPercent } from './selectors';
import { clearOrder, placeOrder } from './orderSlice';
import { setTipPercent } from './tipSlice';
import OrderLine from './OrderLine';

const tipOptions = [0, 5, 10];

export default function OrderPanel() {
    const dispatch = useDispatch();
    const lines = useSelector(selectOrderLines);
    const total = useSelector(selectTotal);
    const tip = useSelector(selectTip);
    const tipPercent = useSelector(selectTipPercent);
    const isEmpty = lines.length === 0;

    return (
        <section className="food-panel">
            <h2>Your order</h2>
            {isEmpty && <p>Nothing ordered yet</p>}
            {lines.map(({ item, dish }) => <OrderLine key={item.id} item={item} dish={dish} />)}

            <div className="food-tips">
                <span>Tip</span>
                {tipOptions.map((percent) => (
                    <button
                        key={percent}
                        type="button"
                        aria-pressed={percent === tipPercent}
                        onClick={() => dispatch(setTipPercent(percent))}
                    >
                        {percent}%
                    </button>
                ))}
            </div>

            <p className="food-row"><span>Food</span><span>₹{total}</span></p>
            <p className="food-row"><span>Tip</span><span>₹{tip}</span></p>
            <p className="food-row food-name"><span>To pay</span><span>₹{total + tip}</span></p>

            <button type="button" disabled={isEmpty} onClick={() => dispatch(clearOrder())}>
                Clear order
            </button>
            <button
                type="button"
                disabled={isEmpty}
                onClick={() => dispatch(placeOrder({ amount: total + tip, placedAt: Date.now() }))}
            >
                Place order
            </button>
        </section>
    );
}
