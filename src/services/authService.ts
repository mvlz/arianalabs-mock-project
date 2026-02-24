import axiosInstance from "./axiosInstance";

export const loginRequest = async (data) => {
    const response = await axiosInstance.post("/staff/auth/", data);
    return response.data;
};
export const registerRequest = async (formData) => {
    const response = await axiosInstance.post("/staff/register/", formData);
    return response.data;
};

// import axiosInstance from "./axiosInstance";

export const loginApi = async (data: {
  username: string;
  password: string;
}) => {
  const response = await axiosInstance.post("/staff/auth/", data);
  return response.data;
};

export const registerApi = async (data: {
  username: string;
  password: string;
  first_name: string;
  last_name: string;
}) => {
  const response = await axiosInstance.post("/staff/register/", data);
  return response.data;
};