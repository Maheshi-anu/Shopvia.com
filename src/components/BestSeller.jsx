import React, { useEffect } from 'react'
import { useContext, useState } from 'react';
import Title from './Title';
import { ProductItem } from './ProductItem';
import { ShopContext } from '../context/ShopContext';

function BestSeller() {

    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller));
        setBestSeller(bestProduct.slice(0, 5))
},[])

  return (
    <div className='my-10'>
        <div className='text-center text-3xl py-8'>
            <Title text1={"BEST"} text2={"SELLERS"}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
            Discover Our Best Sellers -
            Handpicked by our customers, these top-selling products combine style, quality, and value. Whether you're shopping for everyday essentials or standout pieces, our best sellers are proven favorites that never go out of fashion. Don't miss out on what everyone else is loving — explore the most popular picks of the season!
            </p>
        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            bestSeller.map((item,index)=>(
                <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
            ))
        }
        </div>
    </div>
  )
}

export default BestSeller
