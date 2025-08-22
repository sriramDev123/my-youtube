import { createSlice } from "@reduxjs/toolkit";

const navSlice = createSlice({
  name: "nav",
  initialState: {
    isMenuOpen: true,
  },
  reducers: {
    isOpen: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    isClose: (state) => {
      state.isMenuOpen = false;
    },
  },
});

export const { isOpen, isClose } = navSlice.actions;

export default navSlice.reducer;
