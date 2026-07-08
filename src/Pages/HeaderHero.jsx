import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import "swiper/css";
// import "swiper/css/navigation";
import "swiper/css/effect-fade";
// import "swiper/css/pagination"; 
import { motion } from 'framer-motion';
import Collection from "../assets/Collection.png"
import Collection2 from "../assets/Collection2.png"
import Collection3 from "../assets/Collection3.png"
import { ArrowBigLeft, ArrowLeft, ArrowRight, Truck, RefreshCcw, KeyIcon, Lock, Headphones, CircleCheck, BadgeCheck, ShieldCheck, ChevronRight } from 'lucide-react';
import Shop from "../Pages/Shop"

function HeaderHero() {
  return (
    <> 
      <Swiper
     modules={[

      // Navigation,

    //  Pagination,

     Autoplay,

     EffectFade

     ]}

  //  navigation={true}

  //   pagination={{

  //  clickable:true,

  //  }}

autoplay={{

delay:5000,

}}

loop={true}

effect="fade"

speed={1200}

>
      <SwiperSlide>
      <section
      className="relative h-100 bg-cover bg-center" 
      style={{ backgroundImage: `url(${Collection})`}}> 

      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-600/20 "></div> 

      {/* Content */} 
      <div className="relative z-10 flex h-full"> 
        <div className="px-10 py-20 md:px-20 md:py-15"> 

          <motion.h1
            initial={{ opacity: 0, x: 70 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold text-white" 
          >
            Discover Your <br /> <span className='text-blue-500'>Style</span> with Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white"> 
            Trending collection, Top brands and exclusive offers just for you. 
          </motion.p> 

          <motion.button
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 rounded-md bg-gray-950 p-3 text-white flex gap-1 cursor-pointer"
          >
            Shop Now <ArrowRight />
          </motion.button> 
        </div>
      </div>
    </section>
      </SwiperSlide>

      <SwiperSlide>

          <section
      className=" h-100 bg-cover bg-center"
      style={{ backgroundImage: `url(${Collection2})` }} 
      >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-700/40"></div> 

      {/* Content */}
      <div className="relative z-10 flex h-full items-center"> 
        <div className="px-10 py-10 md:px-20 md:py-15"> 

          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold text-white"
          >
          Discover the <br /> <span className='text-blue-500'>Best</span> Electronics from ShopVerse Store.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white"
          >
          Trending collection, Top brands and exclusive offers just for you.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 rounded-md bg-gray-950 p-3 text-white flex gap-1 cursor-pointer"
          >
            Shop Now <ArrowRight />
          </motion.button>
        </div>
      </div>
    </section>
      </SwiperSlide>

      <SwiperSlide>
           <section
      className="relative h-100 bg-cover bg-center" 
      style={{ backgroundImage: `url(${Collection3})` }}
      >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-600/20"></div> 

      {/* Content */}
      <div className="relative z-10 flex h-full"> 
        <div className="py-20 md:px-20 md:py-15 px-6">

          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className=" text-3xl md:text-5xl font-bold text-white"
            >
            Discover Your <br /> <span className='text-blue-500'>Style</span> with Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 70 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-white"
          >
            Top brands and exclusive offers just for you.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 rounded-md bg-gray-950 p-3 text-white flex gap-1 cursor-pointer"
            >
            Shop Now <ArrowRight />
          </motion.button>
        </div>
      </div>

    </section>
      </SwiperSlide>
    </Swiper>


      {/* <div className='bg-white rounded-2xl shadow-lg overflow-hidden'>   */}
       <div className='py-3 px-5 grid grid-cols-1 md:py-5 md:px-20 md:grid-cols-2 lg:grid-cols-4 gap-5'>  

        
         <div className='flex gap-3 items-center md:border-r'> 
          <Truck size={22} />
          <div>
          <h3 className='font-bold'>Free Shipping</h3>
          <p className='font-semibold text-sm'>On order over $100</p> 
          </div>
         </div>

         <div className='flex gap-3 items-center md:border-r '> 
            <RefreshCcw size={22} /> 
            <div>
            <h3 className='font-semibold'>30-Days Return</h3>
            <p className='font-semibold text-sm'>Money back guarantee</p> 
            </div>
         </div>

          <div className='flex gap-3 items-center md:border-r '>
            <ShieldCheck size={22} />
            <div>
            <h3 className='font-bold'>30-Days Return</h3>
            <p className='font-semibold text-sm'>Money back guarantee</p>
            </div> 
         </div>

          <div className='flex gap-2 items-center'> 
            <Headphones size={22} /> 
            <div>
            <h3 className='font-bold'>24/7 Support</h3>
            <p className='font-semibold text-sm'>Dedicated Support</p>
            </div>
         </div>
       </div>
      {/* </div> */}
    <Shop /> 
    </>
  )
}

export default HeaderHero