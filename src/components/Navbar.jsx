import React, { useState } from 'react'
import { ShoppingBag, Heart, ShoppingCart, User, Search, Menu, ChevronDown, Home, ChevronUp, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom';
// import HeaderHero from "../components/HeaderHero"
// import { div } from 'framer-motion/client';

function Navbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [men, setMen] = useState(false);
  return (
    <> 
         <div className='hidden sm:block md:block'> 
                <div className='bg-blue-500 py-3 px-10  flex justify-between items-center'>  
                        <p className='text-white'>Free shipping on order over $100</p>
                        <div className='flex gap-3'>
                        <p className='text-white'>Track Order</p>
                        <p className='text-white'>Help & Support</p> 
                        <div className='relative'>
                        <p className='text-white flex gap-1'>EN <ChevronDown size={18} className='mt-1'/></p>  
                        </div>
                        </div> 
                </div>
       </div>



            <div className='flex justify-between items-center  md:py-6 md:px-8 py-4 px-7 top-0 z-50 sticky bg-white shadow-lg'> 
                    <div className='flex gap-2 items-center'> 
                                <ShoppingBag className='text-blue-600' size={20} /> 
                                <h1 className='text-2xl font-bold '>ShopVerse</h1>   
                     </div>
                
         
                     <div className='hidden md:block'> 
                        <div className='flex items-center gap-8 py-2 px-8'> 
                            <NavLink to='/' className={({isActive}) => 
                                `hover:text-blue-400 transition-all hover:underline decoration-2 underline-offset-4 text-amber-300 ${isActive ? 'text-blue-600 font-bold' :""}`
                                }>Home</NavLink>


                            <div className='relative'> 
                                {/* <label className="block text-sm font-medium text-blue-200 ">Category</label> */}
                                 {/* <select className="mt-1 block w-full border border-blue-100 ">
                                    <option>Shoes</option>
                                    <option>Fashion</option>
                                    <option>Electronics</option>
                                    <option>Watches</option>
                                    <option>Home</option>
                                 </select> */}
                            <p onClick={() => setOpen(!open)} className='flex items-center gap-1 cursor-pointer font-bold'>Category
                                {!open ? <ChevronDown size={18} className='mt-1' /> : <ChevronUp size={18} className='mt-1' />} 
                                </p> 

                                {open && ( 
                                     <div className="absolute top-full left-0 mt-3 w-48 bg-blue-500 shadow-lg rounded-md"> 
                                         <p className='px-4 py-3 hover:bg-blue-300 cursor-pointer font-bold' onClick={() => navigate('/men')}> 
                                           Men Fashion</p> 
                                          <p className='px-4 py-3 hover:bg-blue-300 cursor-pointer font-bold'>Women Fashion</p> 
                                           <p className='px-4 py-3 hover:bg-blue-300 cursor-pointer font-bold'>Shoes</p> 
                                            <p className='px-4 py-3 hover:bg-blue-300 cursor-pointer font-bold'>Electronics</p> 
                                     </div> 
                                )}
                            </div> 



                             <NavLink to='/Home' className={({isActive}) => 
                                `hover:text-black font-bold ${isActive ? 'text-black font-bold' :""}`
                                }>Deals</NavLink> 

                             <NavLink to='/Home' className={({isActive}) => 
                                `hover:text-black font-bold ${isActive ? 'text-black font-bold' :""}`
                                }>About</NavLink> 
                          
                            <NavLink to='/Home' className={({isActive}) =>
                            `font-bold`
                        }>Contact</NavLink>
                        </div>
                  </div>

                    <div className='hidden sm:block md:block lg:block items-center'> 
                        <div className='bg-gray-200 rounded-md flex items-center p-1.5 justify-between py-2 px-4'> 

                            <Search size={18} />
                            <input
                            type="text" placeholder='Enter Product....' 
                            className='outline-none text-gray-950 ml-2 w-56' 
                            
                            /> 
                      </div>
                    </div>

                        <div className='flex gap-5 items-center'>
                                <Heart className='cursor-pointer' /> 
                                <div className='relative cursor-pointer'> 
                                <ShoppingCart  /> 
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex justify-center items-center ">2</span>
                                </div>


                                <NavLink to='/Login'><User className='hidden md:block hover:text-blue-600 transition' /></NavLink>
                                <button className='md:hidden block' onClick={() => setMen(!men)}> 
                                    {!men ? <Menu /> : <X />} 
                                </button>
                        </div>
                  </div>
                        {men && (
                            <div className='absolute right-0 w-100 bg-blue-400 shadow-lg rounded-md p-8 md:hidden block'> 
                             <p>Home</p> 

                               <p onClick={() => setOpen(!open)} className='flex items-center gap-1 cursor-pointer font-bold mt-4'>Category
                                {!open ? <ChevronDown size={18} className='mt-1' /> : <ChevronUp size={18} className='mt-1' />}
                                </p> 
                            </div> 
                        )}
    </>
  )
}

export default Navbar
