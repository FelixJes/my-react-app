import { useSelector } from 'react-redux';
import { selectHistory } from './selectors';

export default function OrderHistory() {
    const history = useSelector(selectHistory);

    if (history.length === 0) return null;

    return (
        <section className="food-panel food-history">
            <h2>Past orders</h2>
            {/* Orders are only ever added at the end, so the index is a safe key here */}
            {history.map((order, index) => (
                <p key={index} className="food-row">
                    <span>#{index + 1} at {new Date(order.placedAt).toLocaleTimeString()}</span>
                    <span>₹{order.amount}</span>
                </p>
            ))}
        </section>
    );
}
