import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTicket } from "../api/ticket.api";

export const useCreateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
};
