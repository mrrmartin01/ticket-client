import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import Constants from "expo-constants";
import EncryptedStorage from "react-native-encrypted-storage";
import { logout, setAuth } from "../features/authSlice";
import { AuthState } from "../features/types";

const mutex = new Mutex();

// Set your backend base URL here
// You can also move this to Constants.expoConfig.extra.API_URL if using app config
const BASE_URL = Constants.expoConfig?.extra?.API_URL ?? "https://your-api-url.com";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: async (headers) => {
    const token = await EncryptedStorage.getItem("accessToken");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithReauth: typeof baseQuery = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshToken = await EncryptedStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

        const refreshResult = await baseQuery(
          {
            url: "/auth/refresh/",
            method: "POST",
            body: { refresh: refreshToken },
          },
          api,
          extraOptions
        );

        if (refreshResult.data) {
          const data = refreshResult.data as AuthState["user"];
          if (data?.accessToken) {
            await EncryptedStorage.setItem("accessToken", data.accessToken);
          }
          api.dispatch(setAuth(data));

          // Retry original request
          result = await baseQuery(args, api, extraOptions);
        } else {
          throw new Error("Token refresh failed");
        }
      } catch (err) {
        await EncryptedStorage.removeItem("accessToken");
        await EncryptedStorage.removeItem("refreshToken");
        api.dispatch(logout());
        console.log(err)
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});
