import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { CreateBookingInput, UserProfile, BookingStatus, ServiceType } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched
  };
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    }
  });
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateBookingInput) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createBooking(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['myBookings'] });
    }
  });
}

export function useGetBooking(bookingId: bigint | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['booking', bookingId?.toString()],
    queryFn: async () => {
      if (!actor || !bookingId) throw new Error('Actor or booking ID not available');
      return actor.getBooking(bookingId);
    },
    enabled: !!actor && !actorFetching && bookingId !== undefined,
    retry: false
  });
}

export function useGetMyBookings() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery({
    queryKey: ['myBookings'],
    queryFn: async () => {
      if (!actor || !identity) throw new Error('Actor not available');
      const principal = identity.getPrincipal();
      return actor.getBookingsByCustomer(principal);
    },
    enabled: !!actor && !actorFetching && !!identity,
    retry: false
  });
}

export function useCreatePartnerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, serviceType }: { name: string; serviceType: ServiceType }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createPartnerProfile(name, serviceType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      queryClient.invalidateQueries({ queryKey: ['partners'] });
    }
  });
}

export function useGetPartnerProfile(partnerId: bigint | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['partnerProfile', partnerId?.toString()],
    queryFn: async () => {
      if (!actor || !partnerId) throw new Error('Actor or partner ID not available');
      return actor.getPartnerProfile(partnerId);
    },
    enabled: !!actor && !actorFetching && partnerId !== undefined,
    retry: false
  });
}

export function useGetPartnerBookings(partnerId: bigint | undefined) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['partnerBookings', partnerId?.toString()],
    queryFn: async () => {
      if (!actor || !partnerId) throw new Error('Actor or partner ID not available');
      return actor.getBookingsByPartner(partnerId);
    },
    enabled: !!actor && !actorFetching && partnerId !== undefined,
    retry: false
  });
}

export function useUpdatePartnerAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ partnerId, available }: { partnerId: bigint; available: boolean }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePartnerAvailability(partnerId, available);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['partnerProfile', variables.partnerId.toString()] });
    }
  });
}

export function useUpdateBookingForPartner() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bookingId, status }: { bookingId: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateBookingForPartner(bookingId, status);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['booking', variables.bookingId.toString()] });
      queryClient.invalidateQueries({ queryKey: ['partnerBookings'] });
    }
  });
}

export function useGetAllBookings() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['allBookings'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAllBookings();
    },
    enabled: !!actor && !actorFetching,
    retry: false
  });
}

export function useGetAllPartners() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['allPartners'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAllPartners();
    },
    enabled: !!actor && !actorFetching,
    retry: false
  });
}

export function useAssignBookingToPartner() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bookingId, partnerId }: { bookingId: bigint; partnerId: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.assignBookingToPartner(bookingId, partnerId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allBookings'] });
      queryClient.invalidateQueries({ queryKey: ['partnerBookings'] });
      queryClient.invalidateQueries({ queryKey: ['booking'] });
    }
  });
}

