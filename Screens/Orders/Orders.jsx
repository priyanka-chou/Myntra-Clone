import React from 'react'
import HProductCard from '../../src/components/HProductCard'
import './Orders.css'
import { useSelector } from 'react-redux'
import EmptyBag from '../../src/components/EmptyBag'
const Orders = () => {

//  let data = {
//         id: 100,
//         brand: "Roadster",
//         name: "Loose Fit T-shirt Through Teddy Top",
//         rating:"4.5",
//         price: 799,
//         reviews: 1000,
//         wishList:false,
//         qty:1,
//         discount: 60,
//         MRP: 1999,
//         category: "mens",
//         imgURIs:[
//             "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKdtJGgvB53_t5swt3qI5ArvpMH0ZyAa7Bw&s",
            
//         ]
//         }

const orders =useSelector(state=>state.product.orders)

if(orders.length === 0){
    return <EmptyBag/>
}
  return (
    <div className="orders-container">
        <div className="orders-header">
            <span>Orders</span>
        </div>
        <div className="order-content">
            <span>Total Items : {orders.length}</span>

            {
                orders.map((item,index)=>{
                return  <HProductCard 
                data={item}
                key={index} 
                type={'orders'}/>
                })
            }
            
        </div>
    </div>
  )
}

export default Orders
