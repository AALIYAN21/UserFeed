import { fetchPost } from "@/services/postApi";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface FeedState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  likedPosts: number[]; // store liked post IDs
}

const initialState: FeedState = {
  posts: [],
  loading: false,
  error: null,
  likedPosts: [],
};

// Async to fetch posts
export const fetchPosts = createAsyncThunk("feed/fetchPosts", async () => {
  const response = await fetchPost();
  return response as Post[];
});

const feedSlice = createSlice({
  name: "feed",
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<number>) => {
      const postId = action.payload;
      if (state.likedPosts.includes(postId)) {
        state.likedPosts = state.likedPosts.filter((id) => id !== postId);
      } else {
        state.likedPosts.push(postId);
      }
    },
    // Reset feed state (on logout)
    resetFeed: (state) => {
      state.posts = [];
      state.loading = false;
      state.error = null;
      state.likedPosts = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch posts";
      });
  },
});

export const { toggleLike, resetFeed } = feedSlice.actions;
export default feedSlice.reducer;
