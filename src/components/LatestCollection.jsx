
import React, { useContext, useEffect } from 'react';
import Title from './Title';
import Product from '../pages/Product';
import { ProductItem } from './ProductItem';
import { useState } from 'react';
import { ShopContext } from '../context/ShopContext';

function LatestCollection() {

    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        setLatestProducts(products.slice(0, 10)); // Assuming you want the first 4 products as latest
    },[]);

  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1={"LATEST"} text2={"COLLECTION"}></Title>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                Discover our latest collection of products that are sure to elevate your style and comfort. From trendy apparel to must-have accessories, explore the freshest arrivals that define the season's fashion trends.
            </p>
        </div>
        {/* Rendering products*/}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {latestProducts.map((item,index)=> (
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
            ))
            }
        </div>

    </div>
  )
}

export default LatestCollection