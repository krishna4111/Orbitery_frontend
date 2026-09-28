import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createMessage,
  createTicket,
  updateTicketStatusAndPriority,
} from "../api/ticket.api";

export const useCreateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTicket,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
    },
  });
};

export const useTicketStatusAndPriorityUpdate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTicketStatusAndPriority,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket"] });
    },
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ticket_messages"] });
    },
  });
};
