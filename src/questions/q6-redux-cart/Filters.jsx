import { useDispatch, useSelector } from "react-redux";
import { products } from "./products";
import { selectSearchTerm, selectCategory, selectSortBy } from "./selectors";
import { setSearchTerm, setCategory, setSortBy } from "./filtersSlice";

// products never changes, so this only needs to be worked out once
const categories = ['All', ...new Set(products.map((product) => product.category))];

export default function Filters() {
    const dispatch = useDispatch();
    const searchTerm = useSelector(selectSearchTerm);
    const category = useSelector(selectCategory);
    const sortBy = useSelector(selectSortBy);

    return (
        <div className="shop-filters">
            <input
                type="text"
                aria-label="Search products"
                placeholder="Search products"
                value={searchTerm}
                onChange={(event) => dispatch(setSearchTerm(event.target.value))}
            />
            <select
                aria-label="Category"
                value={category}
                onChange={(event) => dispatch(setCategory(event.target.value))}
            >
                {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
            <select
                aria-label="Sort by"
                value={sortBy}
                onChange={(event) => dispatch(setSortBy(event.target.value))}
            >
                <option value="default">Default order</option>
                <option value="priceLowToHigh">Price: low to high</option>
                <option value="priceHighToLow">Price: high to low</option>
            </select>
        </div>
    );
}
