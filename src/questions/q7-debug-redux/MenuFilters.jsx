import { useDispatch, useSelector } from 'react-redux';
import { menu } from './menu';
import { selectSearch, selectCategory, selectVegOnly } from './selectors';
import { setSearch, setCategory, toggleVegOnly } from './filtersSlice';

const categories = ['All', ...new Set(menu.map((dish) => dish.category))];

export default function MenuFilters() {
    const dispatch = useDispatch();
    const search = useSelector(selectSearch);
    const category = useSelector(selectCategory);
    const vegOnly = useSelector(selectVegOnly);

    return (
        <div className="food-filters">
            <input
                type="text"
                aria-label="Search dishes"
                placeholder="Search dishes"
                value={search}
                onChange={(event) => dispatch(setSearch(event.target.value))}
            />
            <select
                aria-label="Category"
                value={category}
                onChange={(event) => dispatch(setCategory(event.target.value))}
            >
                {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
            <label>
                <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={() => dispatch(toggleVegOnly())}
                />
                Veg only
            </label>
        </div>
    );
}
