//Create a Product state as { pid:100, name:"TV", mrp:500000}. 
//Create 3 buttons with 15%, 25% and 50% discount labels. When you click on the buttons, that specific discount price on MRP should be displayed.

import React from 'react'
import { useEffect, useState } from 'react'
import './Product.css'
function Product(){
    const product = { 
        pid:100,
        name:"TV",
        mrp:500000
    }
    const [price,setPrice] = useState(product.mrp);

    const handleClick1 = ()=>{
        setPrice(()=>{
            return (0.15*product.mrp)
        })
    }
    const handleClick2 = ()=>{
        setPrice(()=>{
            return (0.25*product.mrp)
        })
    }
    const handleClick3 = ()=>{
        setPrice(()=>{
            return (0.5*product.mrp)
        })
    }

  return <div>
    <h1>Assingment-31 Question no : 2 </h1>
    <div className='product-container'>
        <p><b>Product-id   :</b>{product.pid}</p>
        <p><b>Product-name :</b>{product.name}</p>
        <p><b>Product-mrp  :</b>{product.mrp}</p>
        <p><b>Discount on Product-mrp  :</b>{price}</p>
    </div>
    <div>
        <button onClick={handleClick1} >15% Discount</button>
        <button onClick={handleClick2} >25% Discount</button>
        <button onClick={handleClick3} >50% Discount</button>
    </div>
  </div>
}

export default Product