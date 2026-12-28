import { QueryClient, environmentManager } from "@tanstack/react-query";

const ONE_MINUTE = 60_000;

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: ONE_MINUTE, refetchOnWindowFocus: false, retry: 1 },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (environmentManager.isServer()) {
    return createQueryClient();
  }

  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}
