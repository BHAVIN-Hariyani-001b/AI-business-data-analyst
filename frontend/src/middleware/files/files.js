import api from "../index.js";

export const UploadFileAPI = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/file/upload_file", formData);
  return response.data;
};

export const ListFilesAPI = async () => {
  const response = await api.get("/file/");
  return response.data;
};

export const ReadFileAPI = async ({ fileId, skip = 0, limit = 100 }) => {
  const response = await api.get(`/file/${fileId}/data`, {
    params: { skip, limit },
  });
  return response.data;
};

export const RemoveFileAPI = async ({ fileId }) => {
  await api.delete(`/file/${fileId}`);
  return fileId;
};
