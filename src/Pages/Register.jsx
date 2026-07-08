import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      <div className='min-h-screen bg-gray-100 flex justify-center items-center p-4'> 
            <div>
                <h1 className='text-3xl'>Register to continue</h1> 
            </div>
      </div>
    </>
  )
}

export default Register
