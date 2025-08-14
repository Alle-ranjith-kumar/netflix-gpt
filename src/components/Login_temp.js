import React, { useState } from 'react'
import Header from './Header'



const Login = () => {
const [isSignInForm,SetisSignInForm] = useState(true) //alwasy show sign in form true means

const toggleSignInForm = ()=>{
  SetisSignInForm(!isSignInForm)
}
 
  return (
    <div  >
       
        <img className='absolute px-8 py-2'
       src = "https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
       alt = "newlogo"/>
       <Header/>

       <form className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80'>
       <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
       {!isSignInForm && (<input type = "text" placeholder='Full Name' className='p-2 my-2 w-full'/>)}
        <input type = "text" placeholder='Email Address' className='p-2 my-2 w-full'/>
        <input type = "password" placeholder='Password' className='p-2 my-2 w-full'/>
        <button className='p-4 my-4 bg-red-700 w-full'>{isSignInForm ? "Sign In" : "Sign Up"}</button>
        <p className='py-6 cursor-pointer'  onClick={toggleSignInForm}>New to Netflix? Sign Up Now</p>
       </form>
    </div>
  )
}

export default Login