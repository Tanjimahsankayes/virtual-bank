"use client";

import Image from "next/image";
import {
  FiUser,
  FiMail,
  FiShield,
  FiCalendar,
  FiEdit3,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import { USER_ROLES } from "@/constants/roles";

export default function UserProfile() {
  const { user, initialized } = useSelector((state) => state.auth);
  const role = user?.role;
  const isStaff = role === USER_ROLES.BANK_STAFF;

  if (!initialized) {
    return (
      <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 rounded-full bg-slate-200" />
          <div className="space-y-3">
            <div className="h-5 w-40 rounded bg-slate-200" />
            <div className="h-4 w-52 rounded bg-slate-200" />
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-20 rounded-xl bg-slate-100" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
        <FiAlertCircle className="mb-2 text-xl" />
        Please login to view your profile.
      </div>
    );
  }

  const details = [
    {
      label: "Full Name",
      value: `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Not provided",
      icon: FiUser,
    },
    {
      label: "Email Address",
      value: user.email || "Not provided",
      icon: FiMail,
    },
    {
      label: "Account Type",
      value: isStaff ? "Bank Staff" : "Customer",
      icon: FiShield,
    },
    {
      label: "Account Status",
      value: user.banned ? "Suspended" : "Active",
      icon: FiCheckCircle,
    },
    {
      label: "Email Verification",
      value: user.emailVerified ? "Verified" : "Not Verified",
      icon: FiCheckCircle,
    },
    {
      label: "Member Since",
      value: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })
        : "Not available",
      icon: FiCalendar,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071B3B] via-[#102F61] to-blue-700 p-6 text-white sm:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white/20 bg-white/10 text-3xl font-bold">
            {user.image ? (
              <Image
                src={user.image}
                alt={`${user.firstName || ""} ${user.lastName || ""}`.trim() || "Profile"}
                width={96}
                height={96}
                className="h-full w-full object-cover"
              />
            ) : (
              user.firstName?.charAt(0)?.toUpperCase() || "U"
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-blue-200">Welcome back</p>

            <h2 className="mt-1 break-words text-2xl font-bold sm:text-3xl">
              {`${user.firstName || ""} ${user.lastName || ""}`.trim() || "User"}
            </h2>

            <p className="mt-2 break-all text-sm text-blue-100">{user.email}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <FiShield />
                {isStaff ? "Bank Staff" : "Customer"}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/15 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {user.banned ? "Suspended" : "Active Account"}
              </span>
            </div>
          </div>

          <button
            disabled
            title="Profile editing is not available yet"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#102344] transition hover:bg-blue-50"
          >
            <FiEdit3 />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Profile Information */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-[#102344]">
            Personal Information
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Your account information and banking identity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-blue-100 hover:bg-blue-50/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Information */}
      <div className="flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <FiShield size={21} />
        </div>

        <div>
          <h4 className="font-bold text-[#102344]">
            Your account is protected
          </h4>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Your personal information is protected by our secure authentication
            system. Never share your password or banking credentials with
            anyone.
          </p>
        </div>
      </div>
    </div>
  );
}
