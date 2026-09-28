import { useQuery } from "@tanstack/react-query";
import {
  getAgents,
  getClients,
  getMessagesByTicket,
  getTicket,
  getTickets,
} from "../api/ticket.api";

export const useGetAgents = () => {
  return useQuery({
    queryKey: ["agents"],
    queryFn: getAgents,
  });
};

export const useGetClients = () => {
  return useQuery({
    queryKey: ["clients"],
    queryFn: getClients,
  });
};

export const useGetTickets = (filters) => {
  return useQuery({
    queryKey: ["tickets", filters],
    queryFn: () => getTickets(filters),
  });
};

export const useGetTicketDetails = (ticketId) => {
  return useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => {
      return getTicket(ticketId);
    },
    enabled: !!ticketId,
  });
};

export const useGetTicketsMessages = (ticketId) => {
  return useQuery({
    queryKey: ["ticket_messages", ticketId],
    queryFn: () => getMessagesByTicket(ticketId),
    enabled: !!ticketId,
  });
};
