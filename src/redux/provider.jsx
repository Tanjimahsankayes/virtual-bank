"use client";

import { Provider, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { store } from "@/redux/store";
import { authApi } from "@/redux/api/authApi";
import { clearAuth, setInitialized } from "@/redux/features/auth/authSlice";
import { completeSessionBootstrap } from "@/redux/features/auth/sessionBootstrap";

function SessionBootstrap() {
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const restoreSession = async () => {
      try {
        await dispatch(
          authApi.endpoints.getMe.initiate(undefined, { subscribe: false }),
        ).unwrap();
      } catch {
        dispatch(clearAuth());
      } finally {
        dispatch(setInitialized(true));
        completeSessionBootstrap();
      }
    };

    restoreSession();
  }, [dispatch]);

  useEffect(() => {
    const handleUnauthorized = () => {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(
          "virtual-bank:returnTo",
          `${window.location.pathname}${window.location.search}`,
        );
      }
      router.replace("/auth/signin");
    };
    window.addEventListener("virtual-bank:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("virtual-bank:unauthorized", handleUnauthorized);
  }, [router]);

  return null;
}

export default function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      <SessionBootstrap />
      {children}
    </Provider>
  );
}
