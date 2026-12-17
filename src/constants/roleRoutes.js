import { USER_ROLES } from "@/constants/roles";

export const ROLE_DASHBOARD_PATHS = {
  [USER_ROLES.CUSTOMER]: "/dashboard",
  [USER_ROLES.BANK_STAFF]: "/staff",
  [USER_ROLES.ADMIN]: "/admin",
};

export function getRoleDashboard(role) {
  return ROLE_DASHBOARD_PATHS[role] || null;
}

export function getRoleForPath(pathname) {
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return USER_ROLES.CUSTOMER;
  }
  if (pathname === "/staff" || pathname.startsWith("/staff/")) {
    return USER_ROLES.BANK_STAFF;
  }
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return USER_ROLES.ADMIN;
  }
  return null;
}

export function getSafeReturnTo(role, returnTo) {
  if (!returnTo || !returnTo.startsWith("/")) return getRoleDashboard(role);

  if (role === USER_ROLES.CUSTOMER && !returnTo.startsWith("/dashboard")) {
    return getRoleDashboard(role);
  }
  if (role === USER_ROLES.BANK_STAFF && !returnTo.startsWith("/staff")) {
    return getRoleDashboard(role);
  }
  if (role === USER_ROLES.ADMIN && !returnTo.startsWith("/admin")) {
    return getRoleDashboard(role);
  }
  return returnTo;
}
