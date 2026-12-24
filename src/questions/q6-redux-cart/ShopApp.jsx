import { Provider } from "react-redux";
import { store } from "./store";
import Shop from "./Shop";

export default function ShopApp() {
    return (
        <Provider store={store}>
            <Shop />
        </Provider>
    );
}
