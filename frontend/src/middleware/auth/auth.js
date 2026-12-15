import api from "../index";

export const LoginAPI = async ({ email, password }) => {
  const response = await api.post("/login", { email, password });
  return response.data;
};

export const RegisterAPI = async ({ username, email, password }) => {
  const response = await api.post("/register", { username, email, password });
  return response.data;
};

export const UserProfileAPI = async () => {
  const response = await api.get("/file/profile");
  return response.data;
};
