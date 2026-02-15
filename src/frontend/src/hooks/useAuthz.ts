import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { UserProfile } from '../backend';

export function useAuthz() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const profileQuery = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false
  });

  const roleQuery = useQuery({
    queryKey: ['currentUserRole'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false
  });

  const isAdminQuery = useQuery({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false
  });

  return {
    isAuthenticated,
    userProfile: profileQuery.data ?? null,
    isProfileLoading: actorFetching || profileQuery.isLoading,
    isProfileFetched: !!actor && profileQuery.isFetched,
    isPartner: profileQuery.data?.isPartner ?? false,
    isAdmin: isAdminQuery.data ?? false,
    isAuthLoading: actorFetching || (isAuthenticated && (profileQuery.isLoading || roleQuery.isLoading))
  };
}

