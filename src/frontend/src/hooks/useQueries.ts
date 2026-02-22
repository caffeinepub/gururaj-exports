import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PublicSalesInquiry } from '../backend';

export function useGetUserInquiries() {
  const { actor, isFetching } = useActor();

  return useQuery<PublicSalesInquiry[]>({
    queryKey: ['userInquiries'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getUserInquiries();
      } catch (error) {
        // Return empty array if no inquiries found
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCurrentUserInquiry() {
  const { actor, isFetching } = useActor();

  return useQuery<PublicSalesInquiry | null>({
    queryKey: ['currentUserInquiry'],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getCurrentUserInquiry();
      } catch (error) {
        // Return null if no current inquiry found
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}
