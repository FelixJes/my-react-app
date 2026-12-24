import { Provider } from 'react-redux';
import { store } from './store';
import Header from './Header';
import MenuFilters from './MenuFilters';
import MenuList from './MenuList';
import OrderPanel from './OrderPanel';
import OrderHistory from './OrderHistory';
import './food.css';

export default function FoodApp() {
    return (
        <Provider store={store}>
            <div className="food">
                <Header />
                <div>
                    <MenuFilters />
                    <MenuList />
                </div>
                <div>
                    <OrderPanel />
                    <OrderHistory />
                </div>
            </div>
        </Provider>
    );
}
