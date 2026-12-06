import AsyncStorage from "@react-native-async-storage/async-storage";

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
import { setActiveWorkspaceId } from "@/libs/workspace-session";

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
const LOGIN_WORKSPACES_STORAGE_PREFIX = "@ndensi/login-workspaces";

function getLoginWorkspacesStorageKey(userId: string) {
  return `${LOGIN_WORKSPACES_STORAGE_PREFIX}/${userId}`;
}

async function getStoredWorkspaces(
  userId: string | undefined,
): Promise<AuthUser["workspaces"]> {
  if (!userId) return undefined;

  const savedWorkspaces = await AsyncStorage.getItem(
    getLoginWorkspacesStorageKey(userId),
  );
  if (!savedWorkspaces) return undefined;

  const parsed: unknown = JSON.parse(savedWorkspaces);
  if (!Array.isArray(parsed)) {
    throw new Error("Stored workspace data is invalid.");
  }

  return parsed.flatMap((workspace): NonNullable<AuthUser["workspaces"]> => {
    if (
      typeof workspace !== "object" ||
      workspace === null ||
      !("id" in workspace) ||
      typeof workspace.id !== "string" ||
      !("type" in workspace) ||
      typeof workspace.type !== "string"
    ) {
      return [];
    }

    return [
      {
        id: workspace.id,
        type: workspace.type,
        status:
          "status" in workspace && typeof workspace.status === "string"
            ? workspace.status
            : undefined,
        organizationId:
          "organizationId" in workspace &&
          typeof workspace.organizationId === "string"
            ? workspace.organizationId
            : undefined,
      },
    ];
  });
}

async function storeWorkspaces(
  userId: string | undefined,
  workspaces: AuthUser["workspaces"],
) {
  if (!userId || workspaces === undefined) return;

  await AsyncStorage.setItem(
    getLoginWorkspacesStorageKey(userId),
    JSON.stringify(workspaces),
  );
}

async function removeStoredWorkspaces(userId: string | undefined) {
  if (!userId) return;

  await AsyncStorage.removeItem(getLoginWorkspacesStorageKey(userId));
}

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
      const workspaces =
        currentUser.workspaces ??
        (await getStoredWorkspaces(currentUser.id));
      await storeWorkspaces(currentUser.id, workspaces);

      setUser({ ...currentUser, workspaces });
      setStatus("authenticated");
    } catch (error) {
      const isUnauthorized =
        (error as { response?: { status?: number } })?.response?.status === 401;

      if (isUnauthorized) {
        await tokenStorage.clearTokens();
        await setActiveWorkspaceId(null);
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
      await setActiveWorkspaceId(null);

      const response = await authApi.login(payload);

      // Save the returned authentication tokens.
      if (!response.accessToken) {
        throw new Error("The login response did not include an access token.");
      }

      await tokenStorage.setTokens(response.accessToken, response.refreshToken);

      // Retrieve the authenticated user's profile.
      const currentUser = await authApi.getCurrentUser();
      const loginUser = response.user;
      const workspaces =
        loginUser?.workspaces ??
        currentUser.workspaces ??
        (await getStoredWorkspaces(currentUser.id));
      const authenticatedUser: AuthUser = {
        ...currentUser,
        roles: loginUser?.roles ?? currentUser.roles,
        workspaces,
      };
      await storeWorkspaces(authenticatedUser.id, workspaces);

      setUser(authenticatedUser);
      setStatus("authenticated");

      // Remove any stale cached data from a previous session.
      await queryClient.cancelQueries();
      queryClient.clear();

      return authenticatedUser;
    } catch (error) {
      await tokenStorage.clearTokens();
      await setActiveWorkspaceId(null);

      setUser(null);
      setStatus("unauthenticated");

      throw error;
    }
  }, []);

  const refreshCurrentUser = useCallback(async () => {
    const currentUser = await authApi.getCurrentUser();
    const updatedUser = {
      ...currentUser,
      workspaces:
        currentUser.workspaces ??
        user?.workspaces ??
        (await getStoredWorkspaces(currentUser.id)),
    };
    await storeWorkspaces(updatedUser.id, updatedUser.workspaces);
    setUser(updatedUser);
    setStatus("authenticated");
    return updatedUser;
  }, [user]);

  /**
   * Sign out locally and clear cached server data.
   */
  const signOut = useCallback(async () => {
    await tokenStorage.clearTokens();
    await setActiveWorkspaceId(null);
    await removeStoredWorkspaces(user?.id);

    await queryClient.cancelQueries();
    queryClient.clear();

    setUser(null);
    setInitializationError(null);
    setStatus("unauthenticated");
  }, [user?.id]);

  /**
   * Initialize authentication once when the provider mounts.
   */
  useEffect(() => {
    setAuthFailureHandler(async () => {
      await setActiveWorkspaceId(null);
      await removeStoredWorkspaces(user?.id);
      setUser(null);
      setInitializationError(null);
      setStatus("unauthenticated");
    });

    void Promise.resolve().then(initialize);

    return () => setAuthFailureHandler(null);
  }, [initialize, user?.id]);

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
