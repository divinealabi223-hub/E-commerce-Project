import React from 'react'
import Collection from "../assets/Collection.png"
import Collection2 from "../assets/Collection2.png"
import Collection3 from "../assets/Collection3.png"
import Men from "../assets/Men clothes.png"
import Women from "../assets/Women fashion.png"
import Shoes from "../assets/Shoes.png"
import Headphone from "../assets/Headphones.png"
import { Link, useNavigate } from 'react-router-dom'
import { getproducts } from '../data/product'
import { faFacebookMessenger } from '@fortawesome/free-brands-svg-icons'
// import { div } from 'framer-motion/client'

function Shop() {
  const navigate = useNavigate();
  const products = getproducts();
  return (
    <>
       <div className='py-3 px-5 md:py-5 md:px-20'> 
        <h1 className='font-bold text-2xl'>Shop by Categories</h1>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className='py-3 md:py-4'> 
        <div className='bg-gray-100 rounded-md'> 
            <img src={ Men } className='w-full h-35 object-contain rounded-md cursor-pointer pt-2' onClick={() => navigate ('/men') }/>   
        </div>
            <div className='mt-3'> 
               <h1 className='font-bold'>Men Fashion</h1>
               <p className='font-semibold'>20 items</p> 
            </div>
          </div>

          <div className='py-3 md:py-2'> 
        <div className='bg-gray-100 rounded-md'>
            <img src={ Women } className='w-full h-35 object-contain rounded-md  cursor-pointer pt-2' onClick={() => navigate ('/women') }/> 
        </div>
            <div className='mt-3'> 
               <h1 className='font-bold'>Women Fashion</h1>
               <p className='font-semibold'>20 items</p> 
            </div>
        </div>

          <div className='py-3 md:py-2'> 
        <div className='bg-gray-200 rounded-md '>
            <img src={ Shoes } className='w-full h-35 rounded-md object-contain cursor-pointer pt-2' onClick={() => navigate ('/shoes') }/> 
        </div>
            <div className='mt-3'>
               <h1 className='font-bold'>Shoes</h1>
               <p className='font-semibold'>20 items</p> 
            </div>
        </div>

          <div className='py-3 md:py-2'> 
        <div className='bg-gray-200 rounded-md'>
            <img src={ Headphone } className='w-full h-35 rounded-md object-contain cursor-pointer pt-2' onClick={() => navigate ('/electronics') }/> 
        </div>
            <div className='mt-3'>
               <h1 className='font-bold'>Electronics</h1> 
               <p className='font-semibold'>20 items</p> 
            </div>
        </div>
        </div>
       </div>
      
      <div>
      <h1 className='text-3xl font-bold px-10'>Featured Product</h1> 
     <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 md:px-10 rounded-md'>
       {products.map((product) => (
         <div key={product.id}>
          <img src={product.image} /> 
          <div className='flex-col'> 
            <h3 className='font-bold mb-2 text-gray-800'>{product.name}</h3>
            <p className='font-semibold text-blue-500 mb-2'>${product.price}</p>
            <div className='flex gap-2 mt-auto'>
              <Link to={`/product/${product.id}`} className='bg-gray-500 hover:bg-blue-500 py-2 px-3 text-center text-white font-medium rounded-md'>View product</Link>
              <button className='bg-blue-500 rounded md py-2 px-3 text-white text-center font-medium cursor-pointer'>Add to Cart</button>
            </div>
          </div>
        </div>

))}
     </div>
</div>


<div>
  <faFacebookMessenger />
</div>
       
    </>
  )
}

export default Shop
