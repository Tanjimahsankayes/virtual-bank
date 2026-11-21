"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FiGrid,
  FiCreditCard,
  FiRepeat,
  FiActivity,
  FiBriefcase,
  FiUsers,
  FiUserCheck,
  FiFileText,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronDown,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";


const roleNavigation = {
  customer: [
    { name: "Dashboard", href: "/dashboard", icon: FiGrid },
    { name: "My Accounts", href: "/accounts", icon: FiCreditCard },
    { name: "Transfers", href: "/transfers", icon: FiRepeat },
    { name: "Transactions", href: "/transactions", icon: FiActivity },
    { name: "Loans", href: "/loans", icon: FiBriefcase },
  ],

  bank_staff: [
    { name: "Dashboard", href: "/staff/dashboard", icon: FiGrid },
    { name: "Customers", href: "/staff/customers", icon: FiUsers },
    { name: "Accounts", href: "/staff/accounts", icon: FiCreditCard },
    { name: "Transactions", href: "/staff/transactions", icon: FiActivity },
    { name: "Loan Requests", href: "/staff/loans", icon: FiBriefcase },
  ],

  admin: [
    { name: "Dashboard", href: "/admin/dashboard", icon: FiGrid },
    { name: "Users", href: "/admin/users", icon: FiUsers },
    { name: "Staff", href: "/admin/staff", icon: FiUserCheck },
    { name: "Accounts", href: "/admin/accounts", icon: FiCreditCard },
    { name: "Transactions", href: "/admin/transactions", icon: FiActivity },
    { name: "Loans", href: "/admin/loans", icon: FiBriefcase },
    { name: "Reports", href: "/admin/reports", icon: FiBarChart2 },
  ],
};

export default function Navbar() {
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = session?.user;
  const role = user?.role?.toLowerCase();

  const isAuthenticated = !!user;

  const navigation = roleNavigation[role] || [];

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      setProfileOpen(false);
      setMobileOpen(false);
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  // Avoid showing incorrect navigation while checking session
  if (isPending) {
    return (
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1600px] items-center px-5 lg:px-10">
          <Image
            src="/logo.png"
            alt="Virtual Bank"
            width={160}
            height={55}
            priority
            className="h-12 w-auto object-contain"
          />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link
          href={isAuthenticated ? navigation[0]?.href || "/" : "/"}
          className="shrink-0"
        >
          <Image
            src="/logo.png"
            alt="Virtual Bank"
            width={160}
            height={55}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Unauthenticated Navigation */}
        {!isAuthenticated && (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/auth/signin"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Login
            </Link>

            <Link
              href="/auth/signup"
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        )}

        {/* Authenticated Desktop Navigation */}
        {isAuthenticated && (
          <>
            <div className="hidden items-center gap-1 xl:flex">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                    }`}
                  >
                    <Icon size={17} />
                    {item.name}

                    {active && (
                      <span className="absolute bottom-0 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-blue-600" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* User Profile */}
            <div className="relative ml-auto xl:ml-0">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-slate-50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 text-sm font-bold text-white">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="max-w-28 truncate text-sm font-bold text-slate-800">
                    {user.name || "User"}
                  </p>
                  <p className="text-[11px] capitalize text-slate-400">
                    {role?.replace("_", " ") || "User"}
                  </p>
                </div>

                <FiChevronDown
                  size={16}
                  className={`hidden text-slate-400 transition sm:block ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 z-50 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                  <div className="border-b border-slate-100 px-3 py-3">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <FiSettings size={17} />
                    Settings
                  </Link>

                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-3 rounded-lg border-t border-slate-100 px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
                  >
                    <FiLogOut size={17} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-blue-50 xl:hidden"
            >
              {mobileOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </>
        )}
      </nav>

      {/* Mobile Navigation */}
      {isAuthenticated && mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg xl:hidden">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-blue-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                {user.name}
              </p>
              <p className="text-xs capitalize text-blue-600">
                {role?.replace("_", " ")}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          <button
            onClick={handleSignOut}
            className="mt-4 flex w-full items-center gap-3 rounded-xl border-t border-slate-100 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            <FiLogOut size={18} />
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
}
