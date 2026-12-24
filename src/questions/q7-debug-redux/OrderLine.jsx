import { useDispatch } from 'react-redux';
import { setQuantity, removeItem } from './orderSlice';

export default function OrderLine({ item, dish }) {
    const dispatch = useDispatch();

    function increase() {
        dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }));
    }

    function decrease() {
        if (item.quantity === 1) dispatch(removeItem(item.id));
        else dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }

    return (
        <div className="food-line">
            <span className="food-name">{dish.name}</span>
            <button type="button" aria-label={`One less ${dish.name}`} onClick={decrease}>−</button>
            <span>{item.quantity}</span>
            <button type="button" aria-label={`One more ${dish.name}`} onClick={increase}>+</button>
        </div>
    );
}
