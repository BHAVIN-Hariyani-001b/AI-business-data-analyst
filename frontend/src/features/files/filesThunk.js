import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  ListFilesAPI,
  RemoveFileAPI,
  ReadFileAPI,
  UploadFileAPI,
} from "../../middleware/files/files.js";
import { getErrorMessage } from "../../utils/getErrorMessage.js";

export const fetchUploadedFiles = createAsyncThunk(
  "files/list",
  async (_, { rejectWithValue }) => {
    try {
      const files = await ListFilesAPI();
      return files.filter((file) =>
        /\.(csv|xlsx)$/i.test(file.file_name || ""),
      );
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not load files."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().filesSlice.listStatus !== "loading",
  },
);

export const uploadFile = createAsyncThunk(
  "files/upload",
  async (file, { rejectWithValue }) => {
    try {
      return await UploadFileAPI(file);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "File upload failed."));
    }
  },
);

export const fetchFilePreview = createAsyncThunk(
  "files/read",
  async (params, { rejectWithValue }) => {
    try {
      return await ReadFileAPI(params);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not open this file."));
    }
  },
);

export const removeUploadedFile = createAsyncThunk(
  "files/remove",
  async (fileId, { rejectWithValue }) => {
    try {
      return await RemoveFileAPI({ fileId });
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Could not delete this file."),
      );
    }
  },
  {
    condition: (fileId, { getState }) =>
      getState().filesSlice.deleteStatus[String(fileId)] !== "loading",
  },
);
