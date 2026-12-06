import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { queryClient } from '@/libs/query-client';
import { setActiveWorkspaceId } from '@/libs/workspace-session';

import type { ActiveContext } from '../types/active-context.types';

type ActiveContextContextValue = {
  availableContexts: ActiveContext[];
  activeContext: ActiveContext | null;
  isReady: boolean;

  setActiveContext: (contextId: string) => Promise<void>;
  clearActiveContext: () => Promise<void>;

  hasMultipleContexts: boolean;
};

const ActiveContextContext =
  createContext<ActiveContextContextValue | undefined>(undefined);

type ActiveContextProviderProps = {
  children: React.ReactNode;
  userId: string | null;
  contexts: ActiveContext[];
};

const STORAGE_PREFIX = '@ndensi/active-context';

export function ActiveContextProvider({
  children,
  userId,
  contexts,
}: ActiveContextProviderProps) {
  const [activeContextId, setActiveContextId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  /**
   * Serialize operations that modify the selected context and
   * the persisted workspace ID.
   *
   * This prevents a delayed restoration operation from overwriting
   * a newer workspace selection.
   */
  const operationQueue = useRef<Promise<void>>(Promise.resolve());

  const enqueueOperation = useCallback(
    <T,>(operation: () => Promise<T>): Promise<T> => {
      const nextOperation = operationQueue.current.then(
        operation,
        operation,
      );

      operationQueue.current = nextOperation.then(
        () => undefined,
        () => undefined,
      );

      return nextOperation;
    },
    [],
  );

  const storageKey = userId
    ? `${STORAGE_PREFIX}/${userId}`
    : null;

  /**
   * Restore the saved context whenever the authenticated user
   * or available contexts change.
   */
  useEffect(() => {
    let cancelled = false;

    setIsReady(false);
    setActiveContextId(null);

    const restoreContext = async () => {
      try {
        await enqueueOperation(async () => {
          // Stop requests using the previous context.
          await queryClient.cancelQueries();

          // Remove cached data from the previous context/user.
          queryClient.clear();

          // Clear the previous workspace before restoring another.
          await setActiveWorkspaceId(null);

          if (cancelled) {
            return;
          }

          if (!storageKey) {
            return;
          }

          let savedContextId: string | null = null;

          try {
            savedContextId = await AsyncStorage.getItem(storageKey);
          } catch (error) {
            console.warn(
              'Unable to read the saved active context:',
              error,
            );
          }

          if (cancelled) {
            return;
          }

          const savedContext = contexts.find(
            (context) => context.id === savedContextId,
          );

          const defaultContext =
            savedContext ??
            contexts.find((context) => context.isDefault) ??
            (contexts.length === 1 ? contexts[0] : null);

          if (!defaultContext) {
            return;
          }

          await setActiveWorkspaceId(
            defaultContext.workspaceId ?? null,
          );

          if (cancelled) {
            return;
          }

          setActiveContextId(defaultContext.id);

          try {
            await AsyncStorage.setItem(
              storageKey,
              defaultContext.id,
            );
          } catch (error) {
            console.warn(
              'Unable to persist the restored active context:',
              error,
            );
          }
        });
      } catch (error) {
        console.error(
          'Failed to restore active context:',
          error,
        );

        if (!cancelled) {
          try {
            await enqueueOperation(() =>
              setActiveWorkspaceId(null),
            );
          } catch (clearError) {
            console.error(
              'Failed to clear the workspace session:',
              clearError,
            );
          }
        }
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    };

    void restoreContext();

    return () => {
      cancelled = true;
    };
  }, [storageKey, contexts, enqueueOperation]);

  /**
   * Resolve the active context from its ID.
   */
  const activeContext = useMemo(
    () =>
      contexts.find(
        (context) => context.id === activeContextId,
      ) ?? null,
    [contexts, activeContextId],
  );

  /**
   * Select an available context.
   */
  const setActiveContext = useCallback(
    async (contextId: string) => {
      if (!isReady) {
        throw new Error(
          'The active context is still being initialized.',
        );
      }

      const selectedContext = contexts.find(
        (context) => context.id === contextId,
      );

      if (!selectedContext) {
        throw new Error(
          'You are not authorized to access this context.',
        );
      }

      await enqueueOperation(async () => {
        await queryClient.cancelQueries();

        // Update the workspace session first.
        await setActiveWorkspaceId(
          selectedContext.workspaceId ?? null,
        );

        // Persist the selected context for this user.
        if (storageKey) {
          try {
            await AsyncStorage.setItem(
              storageKey,
              selectedContext.id,
            );
          } catch (error) {
            console.warn(
              'Unable to persist the active context:',
              error,
            );
          }
        }

        // Remove data belonging to the previous context.
        queryClient.clear();

        // Publish the new active context.
        setActiveContextId(selectedContext.id);
      });
    },
    [
      contexts,
      storageKey,
      isReady,
      enqueueOperation,
    ],
  );

  /**
   * Clear the active context and workspace session.
   */
  const clearActiveContext = useCallback(async () => {
    await enqueueOperation(async () => {
      await queryClient.cancelQueries();

      if (storageKey) {
        await AsyncStorage.removeItem(storageKey);
      }

      await setActiveWorkspaceId(null);

      queryClient.clear();

      setActiveContextId(null);
    });
  }, [storageKey, enqueueOperation]);

  const value = useMemo<ActiveContextContextValue>(
    () => ({
      availableContexts: contexts,
      activeContext,
      isReady,
      setActiveContext,
      clearActiveContext,
      hasMultipleContexts: contexts.length > 1,
    }),
    [
      contexts,
      activeContext,
      isReady,
      setActiveContext,
      clearActiveContext,
    ],
  );

  return (
    <ActiveContextContext.Provider value={value}>
      {children}
    </ActiveContextContext.Provider>
  );
}

export function useActiveContext() {
  const context = useContext(ActiveContextContext);

  if (!context) {
    throw new Error(
      'useActiveContext must be used inside ActiveContextProvider.',
    );
  }

  return context;
}