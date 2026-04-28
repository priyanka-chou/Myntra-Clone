import React from 'react'
import './Filters.css';
import { MdRefresh } from "react-icons/md";

const Filter = ({ search, setSearch, price, setPrice }) => {

    const handleClearFilter=()=>{
        setSearch('');
        setPrice('');
    };
  
    console.log(search,price);
  

  return (
    <div className="filters">
        <div className="filter-header d-flex flex-row justify-content-between align-items-center ">
            <span >Filters</span>
            <MdRefresh className='refresh-icon' onClick={handleClearFilter} />
        </div>
        <div className="filter-search d-flex flex-column">
            <span>Product Name / Brand</span>
            <input type="text"
             placeholder='Search by name'
             value={search}
             onChange={(e)=>setSearch(e.target.value)} />
        </div>
        <div className="filter-price">
            <span>Price</span>
            <div className="high-low-filter ">
                <input type="radio"
                id='highlow'
                name='price'
                value={'highlow'} 
                checked={price==="highlow"}
                onChange={(e)=>{setPrice(e.target.value)}}
                />
                <label htmlFor="highlow">High to Low</label>
            </div>
            <div className="high-low-filter">
                <input type="radio"
                id='lowhigh'
                name='price'
                value={'lowhigh'} 
                checked={price==="lowhigh"}
                onChange={(e)=>{setPrice(e.target.value)}}
                />
                <label htmlFor="lowhigh">Low to High</label>
            </div>
        </div>
    </div>
  )
}

export default Filter
