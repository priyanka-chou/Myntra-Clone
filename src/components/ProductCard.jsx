import React from 'react'
import './ProductCard.css'
import { FaRegStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { setCart, setProducts } from "../Redux/Slice/productSlice";


const ProductCard = ({ data }) => {

    const dispatch = useDispatch();
    const cart = useSelector(state => state.product.cart);
    const products = useSelector(state => state.product.products);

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

 const handlwishlist =()=>{

    let values = products.map((item)=>{

        return item.id===data.id ?{...item, "wishList": !item.wishList} :item

        
    })
    dispatch(setProducts(values));

 }

    return (
        <div className="product-card d-flex flex-row justify-content-center align-items-center">
            <div className="product-card-img">
                <img src={data.imgURIs} alt="product" />
                <div className="product-card-rating">
                    <p><span>{data.rating}</span><FaRegStar className='star-icon' /><span>|{data.reviews}</span></p>
                </div>
                {!data.wishList ? <FaRegHeart onClick={handlwishlist} className='product-heart' /> : <FaHeart className='product-heart' onClick ={handlwishlist} />}


                <div className="product-card-details">
                    <span className='product-card-brand'>{data.brand} </span>
                    <span className='product-name'>{data.name} </span>
                    <p className='product-price'>{data.price} <del> Rs. {data.MRP}</del> <span>{`(${data.discount}% OFF )`}</span></p>

                </div>
                <div className="product-card-button">
                    <button onClick={handleAddtoCart}>Add to Cart</button>
                </div>
            </div>
        </div>

    )
}

export default ProductCard
