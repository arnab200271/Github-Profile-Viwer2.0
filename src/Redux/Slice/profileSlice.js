import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { end_point } from "../../Api/api_url";
import axiosInstance from "../../Api/axiosIntance/axiosinstance";

export const profilefeatch = createAsyncThunk(
  "user/profilefeatch",
  async ({ username }) => {
    let url = `${end_point.profile}${username}`;
    const res = await axiosInstance.get(url);
    return res?.data;
  }
);
export const fetchCategoryData = createAsyncThunk(
  "gituser/fetchCategoryData",
  async ({ username, category }) => {
    let url = `${end_point.profile}${username}/${category}`;
    let res = await axiosInstance.get(url);
    return { category, data: res.data };
  }
);
let initialvalue = { users: {},categoryData: {
    repos: [],
    followers: [],
    following: [],
  }, isLoading: false, error: null };
export const featchuser = createSlice({
  name: "user",
  initialState: initialvalue,
  extraReducers: (bulider) => {
    bulider.addCase(profilefeatch.pending, (state, action) => {
      state.isLoading = true;
    });
    bulider.addCase(profilefeatch.fulfilled, (state, action) => {
      state.isLoading = false;
      state.users = action.payload;
      state.error = null;
    });
    bulider.addCase(profilefeatch.rejected, (state, action) => {
      state.isLoading = false;
      state.users = {};
      state.error = action.error.message;
    });
    //category fetch
    bulider.addCase(fetchCategoryData.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    bulider.addCase(fetchCategoryData.fulfilled, (state, action) => {
      state.isLoading = false;
      state.categoryData[action.payload.category] = action.payload.data;
    });
    bulider.addCase(fetchCategoryData.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
  },
});
export default featchuser.reducer;
