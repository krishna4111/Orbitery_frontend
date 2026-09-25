import { useQuery } from "@tanstack/react-query";
import { getAgents, getClients, getTickets } from "../api/ticket.api";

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
