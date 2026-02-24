import axiosInstance from "../../services/axiosInstance";

export const loginRequest = async (data) => {
    const response = await axiosInstance.post("/staff/auth/", data);
    return response.data;
};