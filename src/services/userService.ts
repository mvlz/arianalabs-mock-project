import axiosInstance from "./axiosInstance";

export type CurrentUser = {
  username: string;
  first_name?: string;
  last_name?: string;
  avatar?: string;
};

export const getCurrentUser = async () => {
  const res = await axiosInstance.get<CurrentUser>("/staff/current_user/");
  return res.data;
};

