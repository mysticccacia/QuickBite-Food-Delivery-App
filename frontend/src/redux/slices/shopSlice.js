import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axiosInstance";

// 🔹 CREATE SHOP
export const createShop = createAsyncThunk(
  "shop/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post("/shop/create", formData);
      return res.data; // { success, message, shop }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create shop"
      );
    }
  }
);

// 🔹 EDIT SHOP
export const editShop = createAsyncThunk(
  "shop/edit",
  async ({ shopId, formData }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/shop/create/${shopId}`, formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to edit shop"
      );
    }
  }
);

// 🔹 GET MY SHOP
export const getMyShop = createAsyncThunk(
  "shop/getMyShop",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/shop/myshop");
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch shop"
      );
    }
  }
);

const shopSlice = createSlice({
  name: "shop",
  initialState: {
    shop: null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      // CREATE SHOP
      .addCase(createShop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createShop.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.shop;
      })
      .addCase(createShop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // EDIT SHOP
      .addCase(editShop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editShop.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.shop || action.payload;
      })
      .addCase(editShop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET MY SHOP
      .addCase(getMyShop.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyShop.fulfilled, (state, action) => {
        state.loading = false;
        state.shop = action.payload.shop || action.payload;
        state.error = null;
      })
      .addCase(getMyShop.rejected, (state, action) => {
        state.loading = false;
        state.shop = null;
        state.error = action.payload;
      });
  },
});

export default shopSlice.reducer;
