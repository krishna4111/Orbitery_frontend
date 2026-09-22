import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendInvite, acceptInvite } from "../api/team.api";

export const useSendInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invites"] });
    },
  });
};

export const useAcceptInvite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acceptInvite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invites"] });
    },
  });
};
