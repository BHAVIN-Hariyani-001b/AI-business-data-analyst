import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  LoginAPI,
  RegisterAPI,
  UserProfileAPI,
} from "../../middleware/auth/auth";
import { getErrorMessage } from "../../utils/getErrorMessage";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      return await LoginAPI({ email, password });
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Login failed"));
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ username, email, password }, { rejectWithValue }) => {
    try {
      return await RegisterAPI({ username, email, password });
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Register failed"));
    }
  },
);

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
