"use client";

import Link from "next/link";
import {
  FiArrowUpRight,
  FiShield,
  FiCreditCard,
  FiTrendingUp,
  FiPlay,
} from "react-icons/fi";

const Banner = () => {
  return (
    <section className="relative isolate min-h-[720px] overflow-hidden bg-[#061326] lg:min-h-[800px]">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/bank-banner-poster.jpg"
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      >
        <source src="/videos/bank-banner.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 -z-20 bg-[#061326]/55" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#061326] via-[#061326]/90 to-[#061326]/35" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#061326] via-transparent to-[#061326]/30" />

      {/* Decorative Glow */}
      <div className="absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-28 sm:px-10 lg:min-h-[800px] lg:px-8">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Content */}
          <div className="max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/25 bg-blue-400/10 px-4 py-2.5 backdrop-blur-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
              </span>
              <span className="text-xs font-semibold tracking-[0.18em] text-blue-200 sm:text-sm">
                THE FUTURE OF DIGITAL BANKING
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl xl:text-[82px]">
              Banking
              <br />
              Without
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                Boundaries.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Your finances, your freedom. Experience seamless money transfers,
              smarter account management, and secure digital banking — all in
              one place.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/auth/signup"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Open Your Account
                <FiArrowUpRight className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/auth/signin"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/[0.07] px-8 py-4 font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
              >
                <FiPlay className="text-blue-300" />
                Access Your Bank
              </Link>
            </div>

            {/* Trust Features */}
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/10 pt-7">
              <div className="flex items-center gap-3">
                <FiShield className="text-xl text-cyan-300" />
                <span className="text-sm font-medium text-slate-300">
                  Secure Banking
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FiCreditCard className="text-xl text-cyan-300" />
                <span className="text-sm font-medium text-slate-300">
                  Easy Transactions
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FiTrendingUp className="text-xl text-cyan-300" />
                <span className="text-sm font-medium text-slate-300">
                  Smart Finance
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Floating Glass Card */}
          <div className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="absolute -inset-8 rounded-full bg-blue-500/15 blur-[80px]" />

            <div className="relative rounded-3xl border border-white/20 bg-white/[0.09] p-7 shadow-2xl shadow-black/30 backdrop-blur-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Virtual Bank</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    Banking Dashboard
                  </h3>
                </div>

                <div className="rounded-xl border border-blue-300/20 bg-blue-400/15 p-3">
                  <FiCreditCard className="text-2xl text-cyan-300" />
                </div>
              </div>

              <div className="mt-9 rounded-2xl border border-white/10 bg-[#07182f]/80 p-6">
                <p className="text-sm text-slate-400">
                  Your banking experience
                </p>
                <p className="mt-3 text-3xl font-bold text-white">
                  Simplified<span className="text-blue-400">.</span>
                </p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
                </div>
                <div className="mt-3 flex justify-between text-xs text-slate-400">
                  <span>Smart</span>
                  <span>Secure</span>
                  <span>Seamless</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <FiShield className="text-xl text-cyan-300" />
                  <p className="mt-4 text-sm font-semibold text-white">
                    Protected
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Security focused
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <FiTrendingUp className="text-xl text-cyan-300" />
                  <p className="mt-4 text-sm font-semibold text-white">
                    Connected
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Banking anywhere
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20">
                  <FiShield className="text-blue-300" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Your security matters
                  </p>
                  <p className="text-xs text-slate-400">
                    Designed with security in mind
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-[#061326] to-transparent" />
    </section>
  );
};

export default Banner;
