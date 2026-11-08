import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'ndensi_access_token';
const REFRESH_TOKEN_KEY = 'ndensi_refresh_token';

export const tokenStorage = {
  getAccessToken: () =>
    SecureStore.getItemAsync(ACCESS_TOKEN_KEY),

  getRefreshToken: () =>
    SecureStore.getItemAsync(REFRESH_TOKEN_KEY),

  setTokens: async (accessToken: string, refreshToken?: string) => {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);

    if (refreshToken) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
    }
  },

  clearTokens: async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
    ]);
  },
};