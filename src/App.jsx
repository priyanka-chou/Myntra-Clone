

import { Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import HeaderLayout from './layout/HeaderLayout'
import Home from '../Screens/Home/Home'
import Product from '../Screens/Product/Product'
import Cart from '../Screens/Cart/Cart'
import Orders from '../Screens/Orders/Orders'
import WishList from '../Screens/Wishlist/WishList'

const App = () => {
  return (
    <div>
      <>
        <Routes>

          <Route element ={<HeaderLayout/>}>
            <Route path="/" element={<Home/>} />
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/orders" element={<Orders/>} />
            <Route path="/wishlist" element={<WishList/>} />
            <Route path="/products" element={<Product/>} />
          </Route>

        </Routes>
      </>
    </div>
  )
}

export default App
