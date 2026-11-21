"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
  FiCheck,
} from "react-icons/fi";

import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Password strength
  const passwordChecks = [
    formData.password.length >= 8,
    /[A-Z]/.test(formData.password),
    /[a-z]/.test(formData.password),
    /[0-9]/.test(formData.password),
    /[^A-Za-z0-9]/.test(formData.password),
  ];

  const strength = passwordChecks.filter(Boolean).length;

  const strengthLabel = ["Very weak", "Weak", "Fair", "Good", "Strong"][
    strength
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      return setError("Please enter your full name.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return setError("Please enter a valid email address.");
    }

    if (strength < 3) {
      return setError(
        "Please create a stronger password with at least 8 characters.",
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }

    if (!agreeTerms) {
      return setError("Please accept the Terms and Conditions.");
    }

    try {
      setLoading(true);

      const { data, error: authError } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        callbackURL: "/dashboard",
      });

      if (authError) {
        throw new Error(authError.message || "Unable to create your account.");
      }

      if (data?.user) {
        setSuccess("Your account has been created successfully!");

        router.push("/dashboard");
        router.refresh();
      } else {
        setSuccess(
          "Registration successful. Please check your email if verification is required.",
        );
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");

    try {
      setGoogleLoading(true);

      const { error: authError } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });

      if (authError) {
        throw new Error(authError.message);
      }
    } catch (err) {
      setError(err.message || "Google signup failed.");
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F8FF]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT SIDE - BRANDING */}
        <section className="relative hidden overflow-hidden bg-[#071B3B] lg:flex lg:flex-col lg:justify-between">
          {/* Background effects */}
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-[100px]" />

          <div className="relative z-10 p-12 xl:p-16">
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

            <div className="mt-24 max-w-lg">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-blue-300">
                <FiShield size={15} />
                Banking Reimagined
              </div>

              <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
                Your money.
                <br />
                Your future.
                <br />
                <span className="text-blue-400">Your control.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                Experience smarter digital banking with secure transactions,
                effortless money management and complete financial control.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mt-12 grid max-w-lg grid-cols-2 gap-4">
              {[
                {
                  title: "Bank with confidence",
                  description: "Security-focused banking experience",
                  icon: FiShield,
                },
                {
                  title: "Manage with ease",
                  description: "Your finances in one place",
                  icon: FiCheckCircle,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-12 py-7 text-xs text-slate-400 xl:px-16">
            <p>© {new Date().getFullYear()} Virtual Bank</p>
            <p>Banking Made Smarter.</p>
          </div>
        </section>

        {/* RIGHT SIDE - SIGNUP FORM */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-[460px]">
            {/* Mobile logo */}
            <div className="mb-9 flex justify-center lg:hidden">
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

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <FiUser size={24} />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#102344]">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Join Virtual Bank and take control of your financial future.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                <FiAlertCircle className="mt-0.5 shrink-0" size={18} />
                <p>{error}</p>
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                role="status"
                className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
              >
                <FiCheckCircle className="mt-0.5 shrink-0" size={18} />
                <p>{success}</p>
              </div>
            )}

            {/* Google Signup */}
            <button
              type="button"
              onClick={handleGoogleSignup}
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
                OR SIGN UP WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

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
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                </div>

                {/* Password Strength */}
                {formData.password && (
                  <div className="mt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        Password strength
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        {strengthLabel}
                      </span>
                    </div>

                    <div className="flex gap-1.5">
                      {passwordChecks.map((passed, index) => (
                        <div
                          key={index}
                          className={`h-1.5 flex-1 rounded-full transition ${
                            passed
                              ? strength <= 2
                                ? "bg-red-400"
                                : strength <= 3
                                  ? "bg-amber-400"
                                  : "bg-emerald-500"
                              : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-slate-400">
                      Use 8+ characters with uppercase, lowercase, numbers and
                      symbols.
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                </div>

                {formData.confirmPassword && (
                  <p
                    className={`mt-2 flex items-center gap-1.5 text-xs ${
                      formData.password === formData.confirmPassword
                        ? "text-emerald-600"
                        : "text-red-500"
                    }`}
                  >
                    {formData.password === formData.confirmPassword ? (
                      <FiCheck size={14} />
                    ) : (
                      <FiAlertCircle size={14} />
                    )}
                    {formData.password === formData.confirmPassword
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}
              </div>

              {/* Terms */}
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
                />

                <span className="text-xs leading-6 text-slate-500">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? "Creating account..." : "Create Account"}

                {!loading && (
                  <FiArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Login */}
            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-blue-600 transition hover:text-blue-800"
              >
                Sign in
              </Link>
            </p>

            {/* Security note */}
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <FiShield size={15} className="text-emerald-500" />
              Your information is protected with secure authentication.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
