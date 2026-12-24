import { useSelector } from 'react-redux';
import { selectItems } from './selectors';

export default function Header() {
    const items = useSelector(selectItems);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="food-header">
            <h2>Food Order</h2>
            <span className="food-count">Order ({count})</span>
        </header>
    );
}
