import apiClient from "../../../lib/apiClient";

export const getDashboardDetails = () => {
  return apiClient("/dashboard", { method: "GET" });
};
