import React from 'react'
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';


const Header = () => {
  const navigate = useNavigate()

  const auth = getAuth();
  const handleSignOut = ()=>{
    signOut(auth).then(() => {
navigate("/")

}).catch((error) => {

});
  }
  return (
    <div  className="absolute w-screen px-8 py-2  bg-gradient-to-b from-black z-10 flex justify-between">
       <img className='w-44'
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png" 
        alt ="log" />
        <button onClick={handleSignOut} className='bg-red-800 text-red-600 align-r w-12 h-12'>Sign Out</button>
    </div>
  )
}

export default Header