import api from "../index.js";

export const ListUsersAPI = async () => {
  const response = await api.get("/user/all");
  return response.data;
};

export const UpdateUserAPI = async ({ userId, data }) => {
  const response = await api.put(`/user/${userId}`, data);
  return response.data;
};

export const RemoveUserAPI = async (userId) => {
  await api.delete(`/user/${userId}`);
  return userId;
};
