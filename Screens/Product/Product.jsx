import React, { useState } from 'react'
import Filter from '../../pages/Filters/Filter'
import ProductCard from '../../src/components/ProductCard'
import './Product.css'
import { useSelector } from "react-redux";
import { useMemo } from "react";

const Product = () => {



  const products = useSelector((state) => state.product.products);

  const [price, setPrice] = useState('');
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {

    if (search !== '' || price !== '') {
      let output = products.filter((item) => {
        let name = false
        let brand = false



        name = item.name.toLowerCase().includes(search.toLowerCase());
        brand = item.brand.toLowerCase().includes(search.toLowerCase());

        return name || brand;
      })

      if(price ==="highlow"){
        output.sort((a,b)=>b.price-a.price)
      }
      else{
       output.sort((a,b)=>a.price-b.price)
      }
      return output;
    }
    else {
      return products;
    }
  }, [products, search, price])

  return (
    <div className="products">
      <div className="breadcrumb">
        <p>Home / Clothing / <b>Products</b></p>
      </div>
      <div className="products-conatiner d-flex">
        <Filter
          search={search}
          setSearch={setSearch}
          price={price}
          setPrice={setPrice}

        />
        <div className="products-content">
          {
            filteredProducts.map((item, index) => {
              return <ProductCard
                data={item}
                key={index} />

            })
          }
        </div>
      </div>
    </div>
  )
}

export default Product
