import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  UserProfileAPI,
} from "../../middleware/auth/auth";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const GetMeAPI = createAsyncThunk(
  "auth/userProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await UserProfileAPI();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "failed to get profile"));
    }
  },
);
