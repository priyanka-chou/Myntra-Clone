import React from 'react'
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FiHeart } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import "./Header.css"
import { useSelector } from 'react-redux';


const Header = () => {

  const navigate=useNavigate();
  const cart=useSelector(state=>state.product.cart);
  
  return (
    <div className="myntra-header d-flex flex-row justify-content-between align-items-center">

      <div className="hearder-navigation mx-4 d-flex flex-row gap-5 align-items-center">
        <div className="myntra-logo">
          <img src="https://digitalprworld.com/wp-content/uploads/2022/06/Myntra.png" alt="Myntra Logo" className="logo-image" onClick={()=>navigate('/')} />  
        </div>

        <div className="nav d-flex flex-row gap-4 ">

          <div className="nav-item nav-item-women" onClick={()=>navigate('/products')}>
            <span>WOMEN</span>
          </div>

          <div className="nav-item nav-item-men" onClick={()=>navigate('/products')}>
            <span>MEN</span>
          </div>

          <div className="nav-item nav-item-kids" onClick={()=>navigate('/products')}>
            <span>KIDS</span>
          </div>

          <div className="nav-item nav-item-home-living"onClick={()=>navigate('/products')} >
            <span>HOME & LIVING</span>
          </div>

          <div className="nav-item nav-item-beauty" onClick={()=>navigate('/products')}>
            <span>BEAUTY</span>
          </div>

            <div className="nav-item nav-item-studio" onClick={()=>navigate('/products')}>
            <span>STUDIO</span>
          </div> 

        </div>

      </div>

      <div className="header-nav m-4 d-flex flex-row gap-3 align-items-center">
        <div className="header-search ">
         <IoIosSearch className="search-icon" />
          <input type="text" className="search-input" placeholder="Search for products, brands and more" />
        </div>
        <div className="header-items d-flex flex-row gap-3  ">
           <div className="header-item d-flex flex-column justify-content-center align-items-center " onClick={()=>navigate('/orders')}>
            <FaRegUser className='icon'/>
            <span>Profile</span>
           </div>
            <div className="header-item d-flex flex-column justify-content-center align-items-center"  onClick={()=>navigate('/wishlist')}>
            <FiHeart className='icon'/>
            <span>Wishlist</span>
            </div>
              <div className="header-item d-flex flex-column justify-content-center align-items-center"  onClick={()=>navigate('/cart')}>
              <HiOutlineShoppingBag className='icon'/>
                <span>Bag{cart.length} </span>
                
              </div>
        </div>
      </div>
    </div>
  )
}

export default Header
