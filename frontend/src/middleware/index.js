import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_BASE_URL}/api/v1/`,
  timeout: 10000,
  withCredentials: true,
});

export default api;
