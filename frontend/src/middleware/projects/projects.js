import api from "../index.js";

const normalizeProject = (project) => ({
  ...project,
  project_desc: project.project_desc ?? project.description ?? null,
});

export const ListProjectsAPI = async () => {
  const response = await api.get("/project/all");
  return response.data.map(normalizeProject);
};

export const CreateProjectAPI = async (data) => {
  const response = await api.post("/project/create", data);
  return normalizeProject(response.data);
};

export const UpdateProjectAPI = async ({ projectId, data }) => {
  const response = await api.put(`/project/${projectId}`, data);
  return normalizeProject(response.data);
};

export const RemoveProjectAPI = async (projectId) => {
  await api.delete(`/project/remove/${projectId}`);
  return projectId;
};
