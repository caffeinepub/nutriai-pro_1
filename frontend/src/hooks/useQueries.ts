import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, MealPlan, ProgressEntry, ShoppingListItem, ChatMessage } from '../backend';

// ─── User Profile ────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useDeleteAccount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteAccount();
    },
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

// ─── Meal Plan ───────────────────────────────────────────────────────────────

export function useGetMealPlan(weekOf: bigint) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<MealPlan | null>({
    queryKey: ['mealPlan', weekOf.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMealPlan(weekOf);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSaveMealPlan() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ weekOf, plan }: { weekOf: bigint; plan: MealPlan }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveMealPlan(weekOf, plan);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['mealPlan', variables.weekOf.toString()] });
    },
  });
}

// ─── Shopping List ───────────────────────────────────────────────────────────

export function useGetShoppingList() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ShoppingListItem[]>({
    queryKey: ['shoppingList'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getShoppingList();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddShoppingListItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (item: ShoppingListItem) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addShoppingListItem(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shoppingList'] });
    },
  });
}

export function useUpdateShoppingListItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ index, item }: { index: bigint; item: ShoppingListItem }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateShoppingListItem(index, item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shoppingList'] });
    },
  });
}

export function useRemoveShoppingListItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeShoppingListItem(index);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shoppingList'] });
    },
  });
}

// ─── Progress Entries ────────────────────────────────────────────────────────

export function useGetProgressEntries() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProgressEntry[]>({
    queryKey: ['progressEntries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProgressEntries();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddProgressEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (entry: ProgressEntry) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addProgressEntry(entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progressEntries'] });
    },
  });
}

// ─── Chat History ────────────────────────────────────────────────────────────

export function useGetChatHistory() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ChatMessage[]>({
    queryKey: ['chatHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChatHistory();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddChatMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: ChatMessage) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addChatMessage(message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chatHistory'] });
    },
  });
}
