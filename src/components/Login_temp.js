import React, { useState ,useRef } from 'react'
import Header from './Header';
import { checkValidateData } from '../utils/validators';
import {createUserWithEmailAndPassword ,signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';



const Login = () => {
const [isSignInForm,SetisSignInForm] = useState(true) //alwasy show sign in form true means
const [errorMessage , SeterrorMessage] = useState(null)
const email = useRef(null);
const password = useRef (null);
const navigate = useNavigate()

const toggleSignInForm = ()=>{
  SetisSignInForm(!isSignInForm)
}
const buttonHandleClick = ()=>{
let msg = checkValidateData(email.current.value , password.current.value)
SeterrorMessage(msg)

if(!msg){


  if(!isSignInForm){
  createUserWithEmailAndPassword(auth, email.current.value , password.current.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    updateProfile(user, {
  displayName: "Ranjith",
   photoURL: "https://example.com/jane-q-user/profile.jpg"
})
.then(() => {
 navigate("/Browse")
}).catch((error) => {
 SeterrorMessage(error.message)
});
    console.log(user)
     navigate("/Browse")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    SeterrorMessage(errorCode + "" + errorMessage)
    
  });



  } else{

   signInWithEmailAndPassword(auth, email.current.value , password.current.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
    navigate("/Browse")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    SeterrorMessage(errorCode + "" + errorMessage)
    
  });

  }

}

}
 
  return (
    <div  >
       
        <img className='absolute px-8 py-2'
       src = "https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
       alt = "newlogo"/>
       <Header/>

       <form onSubmit={(e)=>e.preventDefault()} className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-black rounded-lg bg-opacity-80'>
       <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
       {!isSignInForm && 
       (<input type = "text" 
       placeholder='Full Name' 
       className='p-2 my-2 w-full'/>)}

        <input 
        ref={email}
        type = "text" 
        placeholder='Email Address' 
        className='p-2 my-2 w-full'/>
          {/* <p className='text-red-700'>{errorMessage}</p> */}
        <input 
        ref = {password}
        type = "password" 
        placeholder='Password' 
        className='p-2 my-2 w-full'/>
        <p className='text-red-700'>{errorMessage}</p>
        <button className='p-4 my-4 bg-red-700 w-full' onClick={buttonHandleClick}>{isSignInForm ? "Sign In" : "Sign Up"}</button>
        <p className='py-6 cursor-pointer'  onClick={toggleSignInForm}>New to Netflix? Sign Up Now</p>
       </form>
    </div>
  )
}

export default Login