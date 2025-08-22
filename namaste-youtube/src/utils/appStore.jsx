import React from "react";
import { configureStore } from "@reduxjs/toolkit";
import navReducer from "../utils/navSlice";

const appStore = configureStore({
  reducer: {
    nav: navReducer,
  },
});

export default appStore;
