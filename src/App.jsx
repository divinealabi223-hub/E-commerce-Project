import React from 'react'
import Navbar from './components/Navbar'
import Login from './Pages/Login'
import { Routes, Route } from 'react-router-dom'
import HeaderHero from './Pages/HeaderHero'
import Register from './Pages/Register'
import Footer from './components/Footer'
// import Shop from './components/Shop'
// import Men from './components/Men'

function App() {
  return (
    <>
    <Navbar />
    <Routes>
       <Route path='/' element={ <HeaderHero /> } /> 
       <Route path='/Login' element={ <Login /> } />  
       <Route path='/Register' element={ <Register /> } />  
       {/* <Route path='/men' element={ <Men /> } />  */} 
    </Routes>
    <Footer />


     {/* <HeaderHero />  */} 
    </>
  )
}

export default App
