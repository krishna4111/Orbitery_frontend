import { useQuery } from "@tanstack/react-query";
import { getDashboardDetails } from "../api/dashboard";

export const useDashboardDetails = () => {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardDetails,
  });
};
