import axios from "axios";

const axiosConnection = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 10000,
});

// Request Interceptor
axiosConnection.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosConnection.interceptors.response.use(
  (response) => response,
  (error) => {
    // Optional: Handle common error logic here (e.g., 401 logout)
    return Promise.reject(error);
  }
);

export default axiosConnection;
