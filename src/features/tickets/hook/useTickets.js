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
    onMutate: async ({ ticketId, updateData }) => {
      await queryClient.cancelQueries({ queryKey: ["tickets"] });
      await queryClient.cancelQueries({ queryKey: ["ticket", ticketId] });

      const previousTickets = queryClient.getQueriesData({
        queryKey: ["tickets"],
      });
      const previousTicket = queryClient.getQueryData(["ticket", ticketId]);

      queryClient.setQueriesData({ queryKey: ["tickets"] }, (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: old.data.map((ticket) =>
            ticket._id === ticketId ? { ...ticket, ...updateData } : ticket,
          ),
        };
      });

      queryClient.setQueryData(["ticket", ticketId], (old) => {
        if (!old) return old;
        return { ...old, ...updateData };
      });

      return { previousTickets, previousTicket };
    },
    onError: (_error, { ticketId }, context) => {
      context?.previousTickets?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
      if (context?.previousTicket) {
        queryClient.setQueryData(["ticket", ticketId], context.previousTicket);
      }
    },
    onSettled: (_data, _error, { ticketId }) => {
      queryClient.invalidateQueries({ queryKey: ["tickets"] });
      queryClient.invalidateQueries({ queryKey: ["ticket", ticketId] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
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
