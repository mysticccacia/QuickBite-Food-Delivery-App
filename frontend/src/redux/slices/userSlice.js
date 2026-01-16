import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userDetails: null,
    loading: false,
    error: null,
    },
    reducers: {
    setUserDetails: (state, action) => {
      state.userDetails = action.payload;
    }
    }
});

export const { setUserDetails } = userSlice.actions;
export default userSlice.reducer;