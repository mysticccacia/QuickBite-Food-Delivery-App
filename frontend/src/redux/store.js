import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slices/userSlice";
import shopSlice from "./slices/shopSlice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    shop: shopSlice,
  },
});