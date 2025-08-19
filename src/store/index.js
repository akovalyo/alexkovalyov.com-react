import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./blog-slice";

export const store = configureStore({
  reducer: {
    blog: blogReducer,
  },
});

export default store;