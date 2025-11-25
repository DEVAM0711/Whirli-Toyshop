import { configureStore } from '@reduxjs/toolkit';
import userReducer from "../Redux/userSlice"
import planReducer from "../Redux/planSlice"
import bagReducer from "../Redux/bagSlice"

const store = configureStore({
  reducer: {
    user: userReducer,
    plan: planReducer,
    bag: bagReducer
  },
});

export default store;
