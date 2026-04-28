import React from 'react'
import './HProductCard.css'
import { useDispatch, useSelector } from 'react-redux'
import { setCart, setProducts } from "../Redux/Slice/productSlice";

const HProductCard = ({ data, type }) => {


    const dispatch = useDispatch();

    const cart = useSelector(state => state.product.cart)
    const products = useSelector(state => state.product.products)
    
    const handleRemove =()=> {

        if (type === 'cart'){
            dispatch(setCart(cart.filter((item) => item.id !== data.id)));
    }
        else {
            dispatch(setProducts(products.map((item) => item.id === data.id ? {...item, "wishList": false} : item)))
        }
    }

    const handleQty=(event)=>{

        let values=cart.map((item)=>{
            if(item.id === data.id){
                return {...item ,"qty":parseInt(event.target.value)}
            }
            else{
                return item
            }
        })
        dispatch(setCart(values))
    }

      const handleAddtoCart = () => {
    
            if (cart.length === 0) {
                dispatch(setCart([data]))
                return
            }
            let isExist = cart.filter((item) => item.id == data.id)
    
            if (isExist.length === 0) {
                dispatch(setCart([...cart, data ]))
            }
            else {
                let values = cart.map((item) => {
                    if (item.id === data.id) {
                        return {
                            ...item, "qty": item.qty + 1
    
                        }
                    }
    
                    return item
    
                })
                dispatch(setCart(values));
            }
    
     }

    return (
        <div className="h-product-container">
            <div className="h-product-image">
                <img src={data.imgURIs} alt={data.name} />
            </div>
            <div className="h-product-details">
                <div className="h-product-info">
                    <span>{data.brand}</span>
                    <p>{data.name}</p>
                </div>
                <div className="h-product-qty">{
                    type === "cart" && (
                    <select value={data.qty} onChange={handleQty}>
                        <option value={1}>Qty.1</option>
                        <option value={2}>Qty.2</option>
                        <option value={3}>Qty.3</option>
                        <option value={4}>Qty.4</option>
                        <option value={5}>Qty.5</option>
                        <option value={6}>Qty.6</option>
                        <option value={7}>Qty.7</option>
                        <option value={8}>Qty.8</option>
                        <option value={9}>Qty.9</option>
                        <option value={10}>Qty.10</option>

                    </select>)
                }{
                        type === "orders" && (<span>Qty. {data.qty}</span>)
                    }{
                        type === "wishlist" && (<button onClick={handleAddtoCart}>Add to Cart</button>)
                    }

                </div>
                <div className="h-product-price">
                    <p>Rs.{data.price}<del>Rs.{data.MRP}</del><span>({data.discount}%)
                        OFF</span></p>
                </div>
            </div>
            {type !== 'orders' && (<div className="h-product-close" onClick={handleRemove}>✕</div>)}


        </div>
    )
}

export default HProductCard;
