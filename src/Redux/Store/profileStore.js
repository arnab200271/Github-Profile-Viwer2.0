import { configureStore } from '@reduxjs/toolkit';
import profileview from "../Slice/profileSlice"
const store = configureStore({
    reducer:{
      gituser:profileview
    }
})
export default store