import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAllInvites } from "../api/team.api";

export const useGetInvitedUsers = (filters) => {
  return useQuery({
    queryKey: ["invites", filters],
    queryFn: () => getAllInvites(filters),
    placeholderData: keepPreviousData,
  });
};
