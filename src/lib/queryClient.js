import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, //60 sec the data is fresh , no refetching for 60 sec.
      retry: 1, //don't hammer a failing endpoint 3x times by default 
    },
  },
});
