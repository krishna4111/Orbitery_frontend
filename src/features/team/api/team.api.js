import apiClient from "../../../lib/apiClient.js";
import { cleanParams } from "../../../utils/cleanParam.js";

export const getAllInvites = (params) => {
  params = cleanParams(params);

  return apiClient(`/users/view-all-invites?${new URLSearchParams(params)}`, {
    method: "GET",
    fullResponse: true,
  });
};

export const sendInvite = (invitationBody) => {
  return apiClient("/users/invite", {
    method: "POST",
    body: JSON.stringify(invitationBody),
  });
};

export const acceptInvite = ({ token, ...acceptInviteBody }) => {
  return apiClient(`/users/accept-invite?token=${token}`, {
    method: "POST",
    body: JSON.stringify(acceptInviteBody),
  });
};
