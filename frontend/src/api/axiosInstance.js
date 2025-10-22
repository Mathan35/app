// src/api/axiosInstance.js
import axios from "axios";
import { getToken, removeToken } from "../utils/auth";

const instance = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request if available
instance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) config.headers["Authorization"] = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      window.location.href = "/login"; // redirect to login if unauthorized
    }
    return Promise.reject(error);
  }
);

export default instance;