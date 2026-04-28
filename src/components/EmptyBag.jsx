import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./EmptyBag.css"

const EmptyBag = () => {
    const navigate=useNavigate();
  return (
    <div className="empty-cart">
        <img src ="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQv2WQ5Sw2OISd1feN_a9VRJ3cUpbPR0UbclT1zroAzbUtphV6Q" alt="bag"/>
        <span>
            Hey, it feels do light!
        </span>
        <p>There is nothing in your bag, Let,s add some items.</p>
        <button onClick={()=>navigate("/products")}>ADD ITEMS</button>
    </div>
  )
}

export default EmptyBag
