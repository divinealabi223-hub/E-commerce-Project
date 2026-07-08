import React, { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import Collect from '../assets/Collection.png'
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  // const [form, setform] = useState({
  //   email: "",
  //   password: ""
  // })
  return (
    <>
      {/* <div className='h-fit mt-20 flex justify-center items-center'>
        <div className='bg-white border-gray-200 shadow-lg w-2/5'> 
           <h2 className='text-center font-bold text-2xl'>Login</h2>
           <p className='font-semibold text-center'>Welcome back to continue shopping</p> 

         <div className='p-4'>  
         <form> 
           <label className='font-bold'>Email</label>
           <input className='border border-gray-300 rounded-md p-2 m-2 outline-none'
           type="email" 
           value={form.email}
           placeholder='Input your email'
           onChange={(e) => setform({...form, email: e.target.value})} 
           required
           />
           
           <label className='font-bold'>Password</label> 
           <input className='border border-gray-300 rounded-md p-2 m-2 outline-none' 
           value={form.password} 
           type="Password" 
           placeholder='Input your Password'
           onChange={(e) => setform({...form, password: e.target.value})}
           />
         </form>
        </div>
      </div>
      </div> */}
{/* className='flex items-center justify-center h-fit */}

<section className='min-h-screen bg-gray-100 flex items-center justify-center p-5'>
 <div className='w-full max-w-6xl bg-white rounded-3xl shadow-lg overflow-hidden grid lg:grid-cols-2'> 
  <div className='hidden lg:flex bg-blue-600 items-center justify-center p-10'>
    <img src={Collect} className='w-350' /> 
  </div>
      <div className='p-8 md:p-14'>
        <h1 className='text-3xl font-bold'>Welcome Back</h1>
        <p className='text-gray-400'>Login to continue shopping with ShopVerse</p>
        <div className='mt-6'>
             <label className='font-medium'>Email Address</label>
             <div className='mt-2 flex items-center border border-gray-400 rounded-md px-4 py-2'>
                 <Mail size={20} className='text-gray-400' /> 
                 <input type="email" 
                 placeholder='example@gmail.com'
                 className='w-4/5 outline-none px-3' 
                 />
             </div>

             <div className='mt-6'>
                <label className='font-medium'>Password</label> 
                <div className='mt-2 flex items-center border border-gray-400 rounded-md px-4 py-2'>
                    <Lock size={20} className='text-gray-400' />
                    <input type={showPassword ? "text" : "password"} 
                    placeholder='Enter your password'
                    className='w-4/5 outline-none px-3'
                    />
                    <button onClick={() => setShowPassword(!showPassword)}> 
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button> 
                </div>
             </div>

             <div className='flex justify-between mt-5'> 
                <div className='flex gap-2'>
                   <input type="checkbox" class='accent-indigo-500' />
                   <p className='font-medium'>Remember Me</p>
                </div>
              <button className='text-blue-600 font-medium cursor-pointer'>Forgot Password</button>
             </div>

             <button className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md mt-5 transition font-medium'>Login</button>
             
        </div>
            <div className='flex items-center gap-3 my-8'> 
                <hr className='w-full' />
                <p className='text-gray-400'>OR</p>
                <hr className='w-full' /> 
             </div>

             <div className='grid grid-cols-3 gap-3'> 
                <button className='border border-gray-200 rounded-md py-3 font-bold'><faGoogle />Google</button>
                <button className='border border-gray-200 rounded-md py-3 font-bold'>Apple</button>
                <button className='border border-gray-200 rounded-md py-3 font-bold'>FaceBook</button> 
             </div>


             <p className='font-medium mt-4 text-center'>Don't have and account <span onClick={() => navigate("/Register")} className='cursor-pointer text-blue-600 font-medium ml-2'>Register</span></p>
             
      </div>
    </div>
</section>
    </>
  )
}

export default Login
