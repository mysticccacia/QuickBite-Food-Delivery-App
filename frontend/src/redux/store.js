import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slices/userSlice";
import shopSlice from "./slices/shopSlice";
import itemSlice from "./slices/itemSlice";

export const store = configureStore({
  reducer: {
    user: userSlice,
    shop: shopSlice,
    item: itemSlice,
  },
});