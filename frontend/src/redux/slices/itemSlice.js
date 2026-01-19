import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../utils/axiosInstance";

/* ------------------ ADD ITEM ------------------ */
export const addItem = createAsyncThunk(
  "item/add",
  async ({ shopId, payload }, { rejectWithValue }) => {
    try {
      console.log("INSIDE ADD ITEM THUNK", shopId, payload);
      const res = await API.post(`/item/add/${shopId}`, payload);
      console.log("Add Item Response:", res.data);
      return res.data.item;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add item",
      );
    }
  },
);

/* ================= EDIT ITEM ================= */
export const editItem = createAsyncThunk(
  "item/edit",
  async ({ shopId, itemId, payload }, { rejectWithValue }) => {
    try {
      const res = await API.put(`/item/edit/${shopId}/${itemId}`, payload);

      return res.data.item;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update item",
      );
    }
  },
);

/* ------------------ DELETE ITEM ------------------ */
export const deleteItem = createAsyncThunk(
  "item/delete",
  async ({ shopId, itemId }, { rejectWithValue }) => {
    try {
      const res = await API.delete(`/item/delete/${shopId}/${itemId}`);
      return res.data.itemId;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete item",
      );
    }
  },
);

/* ------------------ GET ITEMS BY SHOP ------------------ */
export const getItemsByShop = createAsyncThunk(
  "item/getByShop",
  async (shopId, { rejectWithValue }) => {
    try {
      const res = await API.get(`/item/shop/${shopId}`);
      console.log("Get Items By Shop Response:", res.data);
      return res.data.items;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch items",
      );
    }
  },
);

const itemSlice = createSlice({
  name: "item",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearItems: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder

      /* ---------- ADD ITEM ---------- */
      .addCase(addItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload); // newest first
      })
      .addCase(addItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* ---------- EDIT ITEM ---------- */
      .addCase(editItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editItem.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.items.findIndex(
          (item) => item._id === action.payload._id,
        );

        if (index !== -1) {
          state.items[index] = action.payload; // 🔥 replace item
        }
      })
      .addCase(editItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* ---------- GET ITEMS ---------- */
      .addCase(getItemsByShop.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getItemsByShop.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getItemsByShop.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* ---------- DELETE ITEM ---------- */
      .addCase(deleteItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item._id !== action.payload);
      })
      .addCase(deleteItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearItems } = itemSlice.actions;
export default itemSlice.reducer;
