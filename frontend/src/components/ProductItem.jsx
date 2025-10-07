import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'>
      <div className='bg-white rounded-xl shadow-md p-3 flex flex-col justify-between h-[300px] hover:shadow-lg transition'>
        {/* Image */}
        <div className='overflow-hidden flex items-center justify-center h-[160px]'>
          <img
            className='object-contain h-full transition-transform duration-300 hover:scale-110'
            src={image[0]}
            alt="Product"
          />
        </div>

        {/* Name */}
        <p className='pt-3 text-sm font-medium line-clamp-2 h-[40px]'>{name}</p>

        {/* Price */}
        <p className='text-sm font-semibold text-green-600'>{currency}{price}</p>
      </div>
    </Link>
  );
}

export default ProductItem;
