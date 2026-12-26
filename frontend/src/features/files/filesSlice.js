import { createSlice } from "@reduxjs/toolkit";
import {
  fetchFilePreview,
  fetchUploadedFiles,
  removeUploadedFile,
  uploadFile,
} from "./filesThunk.js";

const initialState = {
  files: [],
  previews: {},
  previewStatus: {},
  activePreviewId: null,
  listStatus: "idle",
  uploadStatus: "idle",
  deleteStatus: {},
  listError: null,
  uploadError: null,
  previewErrors: {},
};

const filesSlice = createSlice({
  name: "files",
  initialState,
  reducers: {
    closeFilePreview(state) {
      state.activePreviewId = null;
    },
    clearUploadError(state) {
      state.uploadError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUploadedFiles.pending, (state) => {
        state.listStatus = "loading";
        state.listError = null;
      })
      .addCase(fetchUploadedFiles.fulfilled, (state, action) => {
        state.listStatus = "succeeded";
        state.files = action.payload;
      })
      .addCase(fetchUploadedFiles.rejected, (state, action) => {
        if (action.meta.condition) return;
        state.listStatus = "failed";
        state.listError = action.payload || action.error.message;
      })
      .addCase(uploadFile.pending, (state) => {
        state.uploadStatus = "loading";
        state.uploadError = null;
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.uploadStatus = "succeeded";
        const preview = action.payload;
        if (preview.file_id) {
          state.previews[preview.file_id] = preview;
          state.activePreviewId = preview.file_id;
        }
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.uploadStatus = "failed";
        state.uploadError = action.payload || action.error.message;
      });
    builder
      .addCase(removeUploadedFile.pending, (state, action) => {
        state.deleteStatus[String(action.meta.arg)] = "loading";
      })
      .addCase(removeUploadedFile.fulfilled, (state, action) => {
        const fileId = String(action.payload);
        state.files = state.files.filter((file) => String(file.id) !== fileId);
        delete state.deleteStatus[fileId];
        delete state.previews[fileId];
        delete state.previewStatus[fileId];
        delete state.previewErrors[fileId];
        if (String(state.activePreviewId) === fileId) {
          state.activePreviewId = null;
        }
      })
      .addCase(removeUploadedFile.rejected, (state, action) => {
        if (action.meta.condition) return;
        state.deleteStatus[String(action.meta.arg)] = "failed";
      });
    builder
      .addCase(fetchFilePreview.pending, (state, action) => {
        const { fileId } = action.meta.arg;
        state.activePreviewId = fileId;
        state.previewStatus[fileId] = "loading";
        delete state.previewErrors[fileId];
      })
      .addCase(fetchFilePreview.fulfilled, (state, action) => {
        const preview = action.payload;
        state.previews[preview.file_id] = preview;
        state.previewStatus[preview.file_id] = "succeeded";
      })
      .addCase(fetchFilePreview.rejected, (state, action) => {
        const { fileId } = action.meta.arg;
        state.previewStatus[fileId] = "failed";
        state.previewErrors[fileId] =
          action.payload || action.error.message || "Could not open this file.";
        state.activePreviewId = null;
      });
  },
});

export const {
  clearUploadError,
  closeFilePreview,
} = filesSlice.actions;

export default filesSlice.reducer;
