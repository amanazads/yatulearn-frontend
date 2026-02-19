import axios from "axios";

const api = axios.create({
  baseURL: "https://yatulearn-server.onrender.com/api", // backend URL
  withCredentials: true, // ✅ must match backend CORS
});

export default api;
