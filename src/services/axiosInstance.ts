import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://mock.arianalabs.io/api",
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        const trimmed = token.trim();
        const value = trimmed.toLowerCase().startsWith("token ")
          ? trimmed
          : `Token ${trimmed}`;
        config.headers.Authorization = value;
    }
    return config;
});

export default axiosInstance;
