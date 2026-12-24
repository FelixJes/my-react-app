import { useDispatch, useSelector } from 'react-redux';
import { selectVisibleDishes } from './selectors';
import { addItem } from './orderSlice';

export default function MenuList() {
    const dispatch = useDispatch();
    const dishes = useSelector(selectVisibleDishes);

    if (dishes.length === 0) return <p>No dishes found</p>;

    return (
        <div className="food-menu">
            {dishes.map((dish) => (
                <div key={dish.id} className="food-dish">
                    <p className="food-name">{dish.name}</p>
                    <p>₹{dish.price} · {dish.veg ? 'Veg' : 'Non-veg'}</p>
                    <button type="button" onClick={() => dispatch(addItem(dish.id))}>Add</button>
                </div>
            ))}
        </div>
    );
}
