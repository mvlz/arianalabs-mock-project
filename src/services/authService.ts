import axiosInstance from "./axiosInstance";

export const loginApi = async (data: {
  username: string;
  password: string;
}) => {
  const response = await axiosInstance.post("/staff/auth/", data);
  return response.data;
};

export const registerApi = async (
  data:
    | FormData
    | {
        username: string;
        password: string;
        confirm_password?: string;
        first_name: string;
        last_name: string;
        avatar?: string | File;
      },
) => {
  const response = await axiosInstance.post("/staff/register/", data);
  return response.data;
};
