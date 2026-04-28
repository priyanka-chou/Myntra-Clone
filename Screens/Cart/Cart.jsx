import React from 'react'
import HProductCard from '../../src/components/HProductCard'
import './Cart.css'
import { useSelector,useDispatch } from 'react-redux'
import EmptyBag from '../../src/components/EmptyBag'
import { setCart, setOrders } from '../../src/Redux/Slice/productSlice'


const Cart = () => {


    const cart = useSelector(state => state.product.cart)
      const dispatch = useDispatch();

    if(cart.length === 0){
        return <EmptyBag/>
    }

    const handleplaceorder=()=>{
         dispatch(setOrders(cart))
         dispatch(setCart([]));
    }

    return (
        <div className="cart-container">
            <div className="cart-item-section">
                <div className="cart-delivery-service">
                    <span>Check delivery time &service</span>
                    <button>ENTER PIN CODE</button>
                </div>
                <div className="cart-items">
                    <span>{cart.length} ITEMS SELECTED</span>
                    <div className="cart-item-container">

                        {cart.map((item, index) => {
                            return <HProductCard
                                data={item} 
                                type={'cart'}
                                key={index}
                            />
                        })
                        }
                    </div>
                </div>
            </div>
            <div className="cart-billing-section">
                <div className="cart-bill-coupon">
                    <span>Apply coupon</span>
                    <button>APPLY</button>
                </div>
                <div className="cart-bill">
                    <span>PRICE DETAILS ({cart.length} item)</span>
                    <table>
                        <tbody>
                            <tr>
                                <td>Total MRP</td>
                                <td></td>
                                <td>₹{getTotalAmount(cart)}</td>
                            </tr>
                            <tr>
                                <td>Platform Free</td>
                                <td></td>
                                <td>₹</td>
                            </tr>
                            <tr>
                                <td>Shipping Free</td>
                                <td></td>
                                <td>₹{getTotalAmount(cart)}</td>
                            </tr>
                            <tr className='total-amount'>
                                <td>Total Amount</td>
                                <td></td>
                                <td>0</td>
                            </tr>
                        </tbody>
                    </table>
                    <button onClick={handleplaceorder}>PLACE ORDER</button>
                </div>
            </div>
        </div>
    )
}

export default Cart;


function getTotalAmount(list){

return  list.reduce((a,b)=>{
  return  a + (parseInt(b.price) *parseInt(b.qty));
},0)
}
