"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowLeft,
} from "react-icons/fi";

import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Redirect according to authenticated user's role
  const getDashboardPath = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "/admin/dashboard";

      case "bank_staff":
        return "/staff/dashboard";

      case "customer":
        return "/dashboard";

      default:
        return "/";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      return setError("Please enter your email and password.");
    }

    try {
      setLoading(true);

      const { data, error: authError } = await authClient.signIn.email({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        rememberMe,
      });

      if (authError) {
        throw new Error(authError.message || "Invalid email or password.");
      }

      // Get authenticated user information
      const sessionResult = await authClient.getSession();

      const user = sessionResult?.data?.user || data?.user;

      if (!user) {
        throw new Error("Unable to retrieve your account information.");
      }

      const destination = getDashboardPath(user.role);

      if (destination === "/") {
        throw new Error(
          "Your account role is not configured. Please contact support.",
        );
      }

      router.replace(destination);
      router.refresh();
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");

    try {
      setGoogleLoading(true);

      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
    } catch (err) {
      setError(err.message || "Google login failed.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F8FF]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT SIDE - BRANDING */}
        <section className="relative hidden overflow-hidden bg-[#071B3B] lg:flex lg:flex-col lg:justify-between">
          {/* Background Effects */}
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative z-10 p-12 xl:p-16">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo.png"
                alt="Virtual Bank"
                width={180}
                height={65}
                priority
                className="h-14 w-auto object-contain brightness-0 invert"
              />
            </Link>

            {/* Hero Content */}
            <div className="mt-24 max-w-lg">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-300">
                <FiShield size={15} />
                Secure Digital Banking
              </div>

              <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
                Welcome back.
                <br />
                Your finances,
                <br />
                <span className="text-blue-400">your way.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                Sign in to your Virtual Bank account and experience seamless
                financial management, secure transactions and smarter banking.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="mt-12 grid max-w-lg grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                  <FiShield size={20} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-white">
                  Secure Access
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Your account and financial data matter.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                  <FiCheckCircle size={20} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-white">
                  Easy Banking
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Manage your money anytime, anywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-12 py-7 text-xs text-slate-400 xl:px-16">
            <p>© {new Date().getFullYear()} Virtual Bank</p>
            <p>Banking Made Smarter.</p>
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN FORM */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-[440px]">
            {/* Mobile Logo */}
            <div className="mb-10 flex justify-center lg:hidden">
              <Link href="/">
                <Image
                  src="/logo.png"
                  alt="Virtual Bank"
                  width={180}
                  height={65}
                  priority
                  className="h-14 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Back to Home */}
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-600"
            >
              <FiArrowLeft size={15} />
              Back to home
            </Link>

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <FiLock size={23} />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#102344]">
                Welcome back
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your credentials to access your Virtual Bank account.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                <FiAlertCircle className="mt-0.5 shrink-0" size={18} />
                <p>{error}</p>
              </div>
            )}

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading || loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FcGoogle size={21} />
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </button>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs font-medium text-slate-400">
                OR CONTINUE WITH EMAIL
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-blue-600"
                  />

                  <span className="text-xs font-medium text-slate-500">
                    Remember me
                  </span>
                </label>

                <div className="flex items-center gap-1.5 text-xs text-emerald-600">
                  <FiShield size={14} />
                  Secure login
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? "Signing in..." : "Sign In to Your Account"}

                {!loading && (
                  <FiArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Register */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-bold text-blue-600 transition hover:text-blue-800"
              >
                Create account
              </Link>
            </p>

            {/* Security Footer */}
            <div className="mt-9 flex items-center justify-center gap-2 text-xs text-slate-400">
              <FiShield size={15} className="text-emerald-500" />
              Your connection is protected by secure authentication.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
