import './App.css'
import ShopApp from './questions/q6-redux-cart/Shop.jsx'
import { store } from './questions/q6-redux-cart/store.js'
import { Provider } from 'react-redux'

function App() {
  return <Provider store={store}>
    <ShopApp />
  </Provider>
}

export default App
