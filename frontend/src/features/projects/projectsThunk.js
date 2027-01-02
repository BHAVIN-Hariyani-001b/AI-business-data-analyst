import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateProjectAPI,
  ListProjectsAPI,
  RemoveProjectAPI,
  UpdateProjectAPI,
} from "../../middleware/projects/projects.js";
import { getErrorMessage } from "../../utils/getErrorMessage.js";

export const fetchProjects = createAsyncThunk(
  "projects/list",
  async (_, { rejectWithValue }) => {
    try {
      return await ListProjectsAPI();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not load projects."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().projectsSlice.listStatus !== "loading",
  },
);

export const createProject = createAsyncThunk(
  "projects/create",
  async (data, { rejectWithValue }) => {
    try {
      return await CreateProjectAPI(data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not create project."));
    }
  },
  {
    condition: (_, { getState }) =>
      getState().projectsSlice.createStatus !== "loading",
  },
);

export const updateProject = createAsyncThunk(
  "projects/update",
  async ({ projectId, data }, { rejectWithValue }) => {
    try {
      return await UpdateProjectAPI({ projectId, data });
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not update project."));
    }
  },
  {
    condition: ({ projectId }, { getState }) =>
      getState().projectsSlice.updateStatus[String(projectId)] !== "loading",
  },
);

export const removeProject = createAsyncThunk(
  "projects/remove",
  async (projectId, { rejectWithValue }) => {
    try {
      return await RemoveProjectAPI(projectId);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not delete project."));
    }
  },
  {
    condition: (projectId, { getState }) =>
      getState().projectsSlice.deleteStatus[String(projectId)] !== "loading",
  },
);
