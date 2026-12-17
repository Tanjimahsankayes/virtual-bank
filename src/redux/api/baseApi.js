import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_URL } from "@/config/api";
import { clearAuth, setCredentials } from "@/redux/features/auth/authSlice";
import { waitForSessionBootstrap } from "@/redux/features/auth/sessionBootstrap";

let refreshPromise = null;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const accessToken = getState().auth?.accessToken;
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }
    headers.set("Accept", "application/json");
    return headers;
  },
});

const shouldSkipRefresh = (url) =>
  url.startsWith("/auth/login") ||
  url.startsWith("/auth/register") ||
  url.startsWith("/auth/me") ||
  url.startsWith("/auth/refresh") ||
  url.startsWith("/auth/logout");

const sessionBootstrapPaths = new Set([
  "/auth/login",
  "/auth/register",
  "/auth/me",
  "/auth/refresh",
  "/auth/logout",
  "/auth/forgot-password",
  "/auth/reset-password",
]);

const isSessionBootstrapRequest = (url) =>
  sessionBootstrapPaths.has(url.split("?")[0]);

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: async (args, api, extraOptions) => {
    const url = typeof args === "string" ? args : args.url;

    if (!isSessionBootstrapRequest(url)) {
      if (!api.getState().auth?.initialized) {
        await waitForSessionBootstrap();
      }

      if (!api.getState().auth?.user) {
        return {
          error: {
            status: 401,
            data: { message: "Authentication required" },
          },
        };
      }
    }

    let result = await rawBaseQuery(args, api, extraOptions);

    if (result?.meta?.response?.status !== 401) {
      return result;
    }

    if (shouldSkipRefresh(url)) {
      return result;
    }

    if (!refreshPromise) {
      refreshPromise = rawBaseQuery(
        { url: "/auth/refresh", method: "POST" },
        api,
        extraOptions,
      ).then((refreshResult) => {
        if (refreshResult.data?.success) {
          api.dispatch(
            setCredentials({
              accessToken: refreshResult.data.data?.accessToken ?? null,
            }),
          );
        }
        return refreshResult;
      });
    }

    const refreshResult = await refreshPromise;
    refreshPromise = null;

    if (refreshResult.data?.success) {
      return rawBaseQuery(args, api, extraOptions);
    }

    api.dispatch(clearAuth());
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("virtual-bank:unauthorized"));
    }
    return refreshResult;
  },
  tagTypes: [
    "Dashboard",
    "User",
    "Account",
    "Transaction",
    "Deposit",
    "Withdrawal",
    "Loan",
    "Notification",
    "Audit",
  ],
  endpoints: () => ({}),
});
