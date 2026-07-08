import { ShoppingBag, Send } from 'lucide-react'
import React from 'react'
import { faFacebookF, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    <>
    <div className='h-fit bg-blue-900 py-6 px-10 mt-5'> 
      <div className='grid grid-cols-1 sm:grid-cols-4 md:grid-cols-5 space-x-4'> 
            <div>
                <div className='flex gap-2 items-center'>
                    <ShoppingBag className='text-blue-600' />
                    <h1 className='font-bold text-2xl text-white'> ShopVerse</h1> 
                  </div> 
                  <p className='text-white font-semibold mt-2'>Your one-step shop for top <br /> quality product at the best <br /> prices</p>
            </div>

                  <div className='text-white font-semibold mt-2'>
                  <h1 className='text-2xl text-white font-bold mb-2'>Shop</h1>
                      <p>All product</p>
                      <p>Features</p>
                      <p>New Arrival</p>
                      <p>Best seller</p>
                      <p>Deals</p>
                  </div>

                      <div className='text-white mt-2 font-semibold'>
                      <h1 className='text-white font-bold text-2xl mb-2'>Customer Service</h1>
                            <p>Track order</p>
                            <p>Return</p>
                            <p>Shopping info</p>
                            <p>FAQs</p>
                            <p>Contact Us</p>
                      </div>

                        <div className='text-white font-semibold mt-2'> 
                         <h1 className='text-white font-bold text-2xl mb-2'>Company</h1> 
                            <p>About us</p>
                            <p>Contact us</p>
                            <p>Privacy policy</p>
                            <p>Terms of Service</p>
                        </div>

                      <div className='mt-2'> 
                        <h1 className='text-white font-bold text-2xl mb-3'>Subscribe to our newsletter</h1>
                        <p className='text-white font-semibold mb-4'>Get updated on new arrivals <br /> and special offers</p>

                      <div className='flex items-center w-fit bg-gray-800 border-gray-300 rounded-lg overflow-hidden'>
                            <input className='flex-1 outline-none text-white px-4 py-2 placeholder-gray-500'
                            type="email" 
                            placeholder='Enter Your email'
                            /> 
                         <button className='bg-blue-500 hover:bg-blue-600 p-4 cursor-pointer'><Send className='w-4 h-4 text-white'/></button> 
                      </div>
                  </div>
      </div>
    </div>
    </>
  )
}

export default Footer
