import { createSlice } from "@reduxjs/toolkit";
import {
  createProject,
  fetchProjects,
  removeProject,
  updateProject,
} from "./projectsThunk.js";

const initialState = {
  projects: [],
  selectedProjectId: null,
  listStatus: "idle",
  createStatus: "idle",
  updateStatus: {},
  deleteStatus: {},
  listError: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setSelectedProject(state, action) {
      state.selectedProjectId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.listStatus = "loading";
        state.listError = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.listStatus = "succeeded";
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        if (action.meta.condition) return;
        state.listStatus = "failed";
        state.listError = action.payload || action.error.message;
      })
      .addCase(createProject.pending, (state) => {
        state.createStatus = "loading";
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.createStatus = "succeeded";
        state.projects.unshift(action.payload);
        state.selectedProjectId = action.payload.id;
      })
      .addCase(createProject.rejected, (state) => {
        state.createStatus = "failed";
      })
      .addCase(updateProject.pending, (state, action) => {
        state.updateStatus[String(action.meta.arg.projectId)] = "loading";
      })
      .addCase(updateProject.fulfilled, (state, action) => {
        const projectId = String(action.payload.id);
        state.projects = state.projects.map((project) =>
          String(project.id) === projectId ? action.payload : project,
        );
        delete state.updateStatus[projectId];
      })
      .addCase(updateProject.rejected, (state, action) => {
        if (action.meta.condition) return;
        state.updateStatus[String(action.meta.arg.projectId)] = "failed";
      })
      .addCase(removeProject.pending, (state, action) => {
        state.deleteStatus[String(action.meta.arg)] = "loading";
      })
      .addCase(removeProject.fulfilled, (state, action) => {
        const projectId = String(action.payload);
        state.projects = state.projects.filter(
          (project) => String(project.id) !== projectId,
        );
        delete state.deleteStatus[projectId];
        if (String(state.selectedProjectId) === projectId) {
          state.selectedProjectId = null;
        }
      })
      .addCase(removeProject.rejected, (state, action) => {
        if (action.meta.condition) return;
        state.deleteStatus[String(action.meta.arg)] = "failed";
      });
  },
});

export const { setSelectedProject } = projectsSlice.actions;
export default projectsSlice.reducer;
