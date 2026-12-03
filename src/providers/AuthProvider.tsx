import {
    createContext,
    PropsWithChildren,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

import { authApi } from "@/features/auth/api/auth.api";
import {
    AuthStatus,
    AuthUser,
    LoginRequest,
} from "@/features/auth/types/auth.types";
import { setAuthFailureHandler } from "@/libs/client";
import { queryClient } from "@/libs/query-client";
import { tokenStorage } from "@/libs/token-storage";

type AuthContextValue = {
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  isInitializing: boolean;
  initializationError: Error | null;

  signIn: (payload: LoginRequest) => Promise<AuthUser>;
  refreshCurrentUser: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const [status, setStatus] = useState<AuthStatus>("loading");

  const [initializationError, setInitializationError] = useState<Error | null>(
    null,
  );

  /**
   * Restore an existing session when the application starts.
   */
  const initialize = useCallback(async () => {
    setStatus("loading");
    setInitializationError(null);

    try {
      const accessToken = await tokenStorage.getAccessToken();

      // No stored token means the user is not authenticated.
      if (!accessToken) {
        setUser(null);
        setStatus("unauthenticated");
        return;
      }

      // Validate the session by retrieving the current user.
      const currentUser = await authApi.getCurrentUser();

      setUser(currentUser);
      setStatus("authenticated");
    } catch (error) {
      const isUnauthorized =
        (error as { response?: { status?: number } })?.response?.status === 401;

      if (isUnauthorized) {
        await tokenStorage.clearTokens();
        setUser(null);
        setStatus("unauthenticated");
        return;
      }

      // Preserve the token if the request failed due to a
      // network or server problem.
      setInitializationError(
        error instanceof Error
          ? error
          : new Error("Unable to initialize authentication."),
      );

      setStatus("error");
    }
  }, []);

  /**
   * Authenticate the user.
   */
  const signIn = useCallback(async (payload: LoginRequest) => {
    try {
      setInitializationError(null);

      const response = await authApi.login(payload);

      // Save the returned authentication tokens.
      if (!response.accessToken) {
        throw new Error("The login response did not include an access token.");
      }

      await tokenStorage.setTokens(response.accessToken, response.refreshToken);

      // Retrieve the authenticated user's profile.
      const currentUser = await authApi.getCurrentUser();

      setUser(currentUser);
      setStatus("authenticated");

      // Remove any stale cached data from a previous session.
      await queryClient.cancelQueries();
      queryClient.clear();

      return currentUser;
    } catch (error) {
      await tokenStorage.clearTokens();

      setUser(null);
      setStatus("unauthenticated");

      throw error;
    }
  }, []);

  const refreshCurrentUser = useCallback(async () => {
    const currentUser = await authApi.getCurrentUser();
    setUser(currentUser);
    setStatus("authenticated");
    return currentUser;
  }, []);

  /**
   * Sign out locally and clear cached server data.
   */
  const signOut = useCallback(async () => {
    await tokenStorage.clearTokens();

    await queryClient.cancelQueries();
    queryClient.clear();

    setUser(null);
    setInitializationError(null);
    setStatus("unauthenticated");
  }, []);

  /**
   * Initialize authentication once when the provider mounts.
   */
  useEffect(() => {
    setAuthFailureHandler(() => {
      setUser(null);
      setInitializationError(null);
      setStatus("unauthenticated");
    });

    void Promise.resolve().then(initialize);

    return () => setAuthFailureHandler(null);
  }, [initialize]);

  const value: AuthContextValue = {
    user,
    status,
    isAuthenticated: status === "authenticated",
    isInitializing: status === "loading",
    initializationError,
    signIn,
    refreshCurrentUser,
    signOut,
    initialize,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Access authentication state and actions.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
