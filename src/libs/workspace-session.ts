import AsyncStorage from '@react-native-async-storage/async-storage';

const ACTIVE_WORKSPACE_ID_KEY = '@ndensi/active-workspace-id';

export async function getActiveWorkspaceId(): Promise<string | null> {
  return AsyncStorage.getItem(ACTIVE_WORKSPACE_ID_KEY);
}

export async function setActiveWorkspaceId(
  workspaceId: string | null,
): Promise<void> {
  if (workspaceId) {
    await AsyncStorage.setItem(
      ACTIVE_WORKSPACE_ID_KEY,
      workspaceId,
    );
    return;
  }

  await AsyncStorage.removeItem(ACTIVE_WORKSPACE_ID_KEY);
}