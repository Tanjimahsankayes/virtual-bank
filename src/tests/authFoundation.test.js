import { describe, expect, it } from "vitest";
import authReducer, {
  clearAuth,
  setCredentials,
  setUser,
} from "../redux/features/auth/authSlice";
import { isStrongPassword, validatePassword } from "../utils/validation";
import { currencyToMinor, formatMinor } from "../utils/money";
import {
  completeSessionBootstrap,
  waitForSessionBootstrap,
} from "../redux/features/auth/sessionBootstrap";

describe("authentication foundation", () => {
  it("validates the backend password rules", () => {
    expect(isStrongPassword("StrongPassword123!")).toBe(true);
    expect(isStrongPassword("weak")).toBe(false);

    const checks = validatePassword("StrongPassword123!");
    expect(checks).toEqual({
      length: true,
      uppercase: true,
      lowercase: true,
      number: true,
      special: true,
    });
  });

  it("stores credentials and user state in Redux", () => {
    const state = authReducer(
      undefined,
      setCredentials({
        user: { _id: "user-1", role: "CUSTOMER" },
        accessToken: "access-token",
      }),
    );

    expect(state.user.role).toBe("CUSTOMER");
    expect(state.accessToken).toBe("access-token");
  });

  it("updates and clears session state", () => {
    let state = authReducer(undefined, setUser({ _id: "user-2", role: "ADMIN" }));
    expect(state.user.role).toBe("ADMIN");

    state = authReducer(state, clearAuth());
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
  });

  it("holds protected API work until session restoration completes", async () => {
    let restored = false;
    const waiting = waitForSessionBootstrap().then(() => {
      restored = true;
    });

    await Promise.resolve();
    expect(restored).toBe(false);

    completeSessionBootstrap();
    await waiting;
    expect(restored).toBe(true);
  });

  it("converts currency input to integer minor units only", () => {
    expect(currencyToMinor("125.50")).toBe(12550);
    expect(currencyToMinor("125")).toBe(12500);
    expect(currencyToMinor("12.345")).toBeNull();
    expect(currencyToMinor("-100")).toBeNull();
    expect(formatMinor(12550)).toContain("125");
  });
});
