import { createSlice } from "@reduxjs/toolkit"

const userSlice = createSlice({
name :"user",
initialState : null,
reducers:{
    addUser :(state , action)=>{
        return action.payload
    },     
    removeUser : (state , action)=>{
        return action.payload
    }

  }  
})

export const {addUser,removeUser} = userSlice.actions

export default userSlice.reducer;


// src/features/user/userSlice.js


// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   name: null,
//   email: null,
//   isLoggedIn: false,
// };

// const userSlice = createSlice({
//   name: 'user',
//   initialState, // ✅ must be defined
//   reducers: {
//     login: (state, action) => {
//       state.name = action.payload.name;
//       state.email = action.payload.email;
//       state.isLoggedIn = true;
//     },
//     logout: (state) => {
//       state.name = null;
//       state.email = null;
//       state.isLoggedIn = false;
//     },
//   },
// });

// export const { login, logout } = userSlice.actions;
// export default userSlice.reducer; // ✅ export the reducer, not the slice

