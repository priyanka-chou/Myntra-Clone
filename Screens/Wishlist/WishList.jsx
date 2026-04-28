import React from 'react'
import HProductCard from '../../src/components/HProductCard'
import './WishList.css'
import { useSelector } from 'react-redux'
import EmptyBag from '../../src/components/EmptyBag'
const WishList = () => {

    const products =useSelector(state => state.product.products)

if( products.filter(item=>item.wishList).length === 0){
    return <EmptyBag/>
}

  return (
    <div className="wishlist-container">
        <div className="wishlist-header">
            <span>Wishlist</span>
        </div>
        <div className="wishlist-content">
            <span>Total Items :1</span>

         { products.filter(item=>item.wishList).map((item,index) =>{
                return <HProductCard data={item} key={index} type={'wishlist'}/>
            })
        }
        </div>
    </div>
  )
}

export default WishList;
