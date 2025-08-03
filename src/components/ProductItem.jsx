import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

export const ProductItem = ({id, image, name, price}) => {

    const {currency} = useContext(ShopContext);
  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
        <div className="relative w-full aspect-[3/4] overflow-hidden rounded-md">
            <img
                className="w-full h-full object-cover hover:scale-110 transition ease-in-out"
                src={image[0]}
                alt="latest images"
            />
        </div>

        <p className='pt-3 pb-1 text-sm'>
            {name}
        </p>
        <p className='text-sm font-medium'>
            {currency} {price}
        </p>
    </Link>
  )
}
