import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../services/userService";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current_user"],
    queryFn: getCurrentUser,
    staleTime: 60 * 1000,
  });
};

