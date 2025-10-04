import { QueryClient, useQueryClient } from "@tanstack/react-query";

const queryClientProvider = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

const queryClient = useQueryClient();

export { queryClientProvider, queryClient };
