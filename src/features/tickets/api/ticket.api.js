import apiClient from "../../../lib/apiClient.js";
import {
  cleanParams,
  normalizeFilterParams,
} from "../../../utils/cleanParam.js";

//NOTE:  as of now we only have agents so get only agent to show in the dropdown.
export const getAgents = () => {
  return apiClient("/users/dropDown-agents", {
    method: "GET",
  });
};

export const getClients = () => {
  return apiClient("/users/dropDown-clients", {
    method: "GET",
  });
};

export const getTickets = (params) => {
  params = normalizeFilterParams(params);
  params = cleanParams(params);

  return apiClient(`/tickets/view-all?${new URLSearchParams(params)}`, {
    method: "GET",
    fullResponse: true,
  });
};

export const createTicket = (ticketData) => {
  return apiClient("/tickets/create", {
    method: "POST",
    body: JSON.stringify(ticketData),
  });
};
