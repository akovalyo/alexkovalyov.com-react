import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../lib/firebase";
import { ref, get } from "firebase/database";

const initialState = {
  posts: [],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Async thunk to load posts from Firebase Realtime Database
export const fetchBlogPosts = createAsyncThunk("blog/fetchBlogPosts", async () => {
  const snapshot = await get(ref(db, "posts"));
  const data = snapshot.val();
  if (!data) return [];

  if (Array.isArray(data)) {
    return data.filter(Boolean).map((p, idx) => ({ id: p?.id ?? String(idx), ...p }));
  }

  return Object.entries(data).map(([id, value]) => ({ id, ...value }));
});

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setPosts(state, action) {
      state.posts = action.payload ?? [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBlogPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.posts = action.payload ?? [];
      })
      .addCase(fetchBlogPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "Failed to load blog posts";
      });
  },
});

export const { setPosts } = blogSlice.actions;

export const selectBlogPosts = (state) => state.blog.posts;
export const selectBlogStatus = (state) => state.blog.status;
export const selectBlogError = (state) => state.blog.error;

export default blogSlice.reducer;
