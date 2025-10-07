import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext)
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('')

  useEffect(() => {
    const fetchProductData = () => {
      const foundProduct = products.find(item => item._id === productId);
      if (foundProduct) {
        setProductData(foundProduct);
        setImage(foundProduct.image[0]);
      }
    }
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='pt-10 px-4 md:px-10 transition-opacity duration-500 opacity-100'>
      {/* Product Section */}
      <div className='flex flex-col sm:flex-row gap-10'>
        {/* Images */}
        <div className='flex-1 flex flex-col sm:flex-row gap-4'>
          <div className='flex sm:flex-col sm:overflow-y-auto overflow-x-auto gap-2 sm:gap-3 max-h-[400px]'>
            {productData.image.map((item, index) => (
              <img
                key={index}
                onClick={() => setImage(item)}
                src={item}
                alt='Thumbnail'
                className='w-20 h-20 object-contain border cursor-pointer hover:border-blue-500 transition duration-200'
              />
            ))}
          </div>
          <div className='flex-1'>
            <img src={image} alt='Main product' className='w-full h-full object-contain rounded-md border' />
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='text-2xl font-semibold mb-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mb-4'>
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} alt="star" className="w-4" />
            ))}
            <img src={assets.star_dull_icon} alt="star" className="w-4" />
            <span className='ml-2 text-sm text-gray-600'>(122)</span>
          </div>

          <p className='text-3xl font-medium mb-4'>{currency}{productData.price}</p>
          <p className='text-gray-600 mb-3'>{productData.description}</p>
          <p className='text-gray-600 mb-1'><span className='font-medium'>Type:</span> {productData.type}</p>
          <p className='text-gray-600 mb-4'><span className='font-medium'>Uses:</span> {productData.uses}</p>

          <button
            onClick={() => addToCart(productData._id)}
            className='bg-black text-white px-8 py-3 text-sm hover:bg-gray-800 transition rounded cursor-pointer'
          >
            ADD TO CART
          </button>

          <hr className='my-6' />
          <ul className='text-sm text-gray-500 space-y-1'>
            <li>✅ 100% Original product.</li>
            <li>💰 Cash on delivery available.</li>
            <li>🔁 Easy return & exchange policy (7 days).</li>
          </ul>
        </div>
      </div>

      {/* Description */}
      <div className='mt-16'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className='border px-6 py-6 text-sm text-gray-500 space-y-4'>
          <p>Caremeds provides trusted and quality-assured medicines to support your health and well-being. All products are sourced from verified manufacturers and meet pharmaceutical standards for safety and effectiveness.</p>
          <p>For optimal results, follow the recommended dosage as advised by your healthcare provider. Keep out of reach of children and store in a cool, dry place.</p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : (
    <div className='opacity-0'></div>
  );
};

export default Product


