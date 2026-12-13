
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { propertyApi } from "../services/api";
import type { PaymentRequest } from "../types/property";

export const propertyKeys = {
  dues: ["property", "dues"] as const,
  inclusions: ["property", "inclusions"] as const,
  exclusions: ["property", "exclusions"] as const,
  payments: ["property", "payments"] as const,
};

const queryOptions = {
  retry: 2,
  retryDelay: (attempt: number) =>
    Math.min(1000 * 2 ** attempt, 5000),
  staleTime: 30_000,
};

export function useDues() {
  return useQuery({
    queryKey: propertyKeys.dues,
    queryFn: propertyApi.getDues,
    ...queryOptions,
  });
}

export function useInclusions() {
  return useQuery({
    queryKey: propertyKeys.inclusions,
    queryFn: propertyApi.getInclusions,
    ...queryOptions,
  });
}

export function useExclusions() {
  return useQuery({
    queryKey: propertyKeys.exclusions,
    queryFn: propertyApi.getExclusions,
    ...queryOptions,
  });
}

export function usePayments() {
  return useQuery({
    queryKey: propertyKeys.payments,
    queryFn: propertyApi.getPayments,
    ...queryOptions,
  });
}

export function useCreatePayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: PaymentRequest) => propertyApi.createPayment(payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: propertyKeys.payments }),
        queryClient.invalidateQueries({ queryKey: propertyKeys.dues }),
      ]);
    },
  });
}

