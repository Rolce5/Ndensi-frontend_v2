
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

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

  /**
   * The authenticated user's stable ID.
   * Context preferences are stored separately per user.
   */
  userId: string | null;

  /**
   * Contexts already resolved from authorized backend data.
   */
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

  const storageKey = userId
    ? `${STORAGE_PREFIX}/${userId}`
    : null;

  /**
   * Restore the previously selected context for this user.
   */
  useEffect(() => {
    let cancelled = false;

    async function restoreContext() {
      setIsReady(false);
      setActiveContextId(null);

      if (!storageKey) {
        setIsReady(true);
        return;
      }

      try {
        const savedId = await AsyncStorage.getItem(storageKey);

        if (cancelled) return;

        const savedContextExists = contexts.some(
          (context) => context.id === savedId,
        );

        if (savedId && savedContextExists) {
          setActiveContextId(savedId);
        } else if (contexts.length === 1) {
          // Automatically select when only one authorized context exists.
          setActiveContextId(contexts[0].id);
        }
      } catch (error) {
        console.error('Failed to restore active context:', error);
      } finally {
        if (!cancelled) {
          setIsReady(true);
        }
      }
    }

    restoreContext();

    return () => {
      cancelled = true;
    };
  }, [storageKey, contexts]);

  /**
   * Persist the selected context.
   */
  useEffect(() => {
    if (!isReady || !storageKey) return;

    async function persistContext() {
      try {
        if (activeContextId) {
          await AsyncStorage.setItem(storageKey!, activeContextId);
        } else {
          await AsyncStorage.removeItem(storageKey!);
        }
      } catch (error) {
        console.error('Failed to persist active context:', error);
      }
    }

    persistContext();
  }, [activeContextId, isReady, storageKey]);

  const activeContext = useMemo(
    () =>
      contexts.find((context) => context.id === activeContextId) ?? null,
    [contexts, activeContextId],
  );

  /**
   * Select an available context.
   * A context not present in availableContexts cannot be selected.
   */
  const setActiveContext = useCallback(
    async (contextId: string) => {
      const exists = contexts.some(
        (context) => context.id === contextId,
      );

      if (!exists) {
        throw new Error('You are not authorized to access this context.');
      }

      setActiveContextId(contextId);
    },
    [contexts],
  );

  const clearActiveContext = useCallback(async () => {
    setActiveContextId(null);
  }, []);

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

/**
 * Access the currently selected workspace context.
 */
export function useActiveContext() {
  const context = useContext(ActiveContextContext);

  if (!context) {
    throw new Error(
      'useActiveContext must be used inside ActiveContextProvider.',
    );
  }

  return context;
}
