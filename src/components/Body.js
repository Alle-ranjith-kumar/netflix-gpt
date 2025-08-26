import React, { useEffect } from 'react'
import Browse from './Browse'
import Login from './Login_temp.js'
import {  createBrowserRouter, RouterProvider  } from "react-router-dom"
import { useDispatch } from 'react-redux'
import { addUser, removeUser } from '../utils/userSlice.js'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../utils/firebase.js'

const Body = () => {

   const dispatch = useDispatch()

    const appRouter = createBrowserRouter([
        {
            path:"/",
            element:<Login/>
        },
          {
            path:"/browse",
            element:<Browse/>
        }
    ]);

    useEffect(()=>{
      onAuthStateChanged(auth, (user) => {
  if (user) {
   
    const {uid,email,displayName} = user
    dispatch(addUser({
      uid: uid , 
      emaill:email ,
      displayName:displayName
     }))

  } else {
   dispatch(removeUser())
  }
});
    },[])
  return (
    <div>
      
       <RouterProvider router={appRouter} />
        
        
    </div>
  )
}

export default Body