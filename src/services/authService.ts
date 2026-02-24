import axiosInstance from "./axiosInstance";

export const loginRequest = async (data) => {
    const response = await axiosInstance.post("/staff/auth/", data);
    return response.data;
};
export const registerRequest = async (formData) => {
    const response = await axiosInstance.post("/staff/register/", formData);
    return response.data;
};