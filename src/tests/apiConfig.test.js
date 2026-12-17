import { describe, expect, it } from "vitest";
import { USER_ROLES } from "../constants/roles";
import {
  getRoleDashboard,
  getRoleForPath,
  getSafeReturnTo,
} from "../constants/roleRoutes";

describe("API and role configuration", () => {
  it("uses the documented backend API base URL", async () => {
    const { API_URL } = await import("../config/api");
    expect(API_URL).toBe("http://localhost:5000/api/v1");
  });

  it("uses exact backend role values", () => {
    expect(USER_ROLES.CUSTOMER).toBe("CUSTOMER");
    expect(USER_ROLES.BANK_STAFF).toBe("BANK_STAFF");
    expect(USER_ROLES.ADMIN).toBe("ADMIN");
  });

  it("maps exact backend roles to role dashboards", () => {
    expect(getRoleDashboard(USER_ROLES.CUSTOMER)).toBe("/dashboard");
    expect(getRoleDashboard(USER_ROLES.BANK_STAFF)).toBe("/staff");
    expect(getRoleDashboard(USER_ROLES.ADMIN)).toBe("/admin");
  });

  it("detects protected route role prefixes", () => {
    expect(getRoleForPath("/dashboard/customer/profile")).toBe(USER_ROLES.CUSTOMER);
    expect(getRoleForPath("/staff")).toBe(USER_ROLES.BANK_STAFF);
    expect(getRoleForPath("/admin")).toBe(USER_ROLES.ADMIN);
  });

  it("prevents cross-role return URLs", () => {
    expect(getSafeReturnTo(USER_ROLES.CUSTOMER, "/staff")).toBe("/dashboard");
    expect(getSafeReturnTo(USER_ROLES.BANK_STAFF, "/admin")).toBe("/staff");
    expect(getSafeReturnTo(USER_ROLES.ADMIN, "/dashboard")).toBe("/admin");
  });
});
