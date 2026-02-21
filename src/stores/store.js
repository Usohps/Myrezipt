import { configureStore } from "@reduxjs/toolkit";
import kycReducer from './modules/kycSlice';
export const store = configureStore({
    reducer:{
         kyc: kycReducer
    }
})