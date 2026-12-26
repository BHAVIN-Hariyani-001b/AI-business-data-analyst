import api from "../index";

export const UserProfileAPI = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};
