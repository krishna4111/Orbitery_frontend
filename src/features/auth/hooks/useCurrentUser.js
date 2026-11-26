import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../api/authApi";

export const useCurrentUsers = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false, //a 401 means not logged
  });
};
