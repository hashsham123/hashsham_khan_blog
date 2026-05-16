"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "sign-in" | "sign-up";

export function AuthForm({ defaultTab }: { defaultTab: Tab }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  const handleTabChange = (t: Tab) => {
    setTab(t);
    router.replace(t === "sign-in" ? "/sign-in" : "/sign-up", { scroll: false });
  };

  return (
    <main className="min-h-screen flex flex-col md:flex-row font-[family-name:var(--font-geist)]">
      {/* ── Left panel (60%) ── */}
      <section className="md:w-3/5 bg-[#F8F8F3] flex flex-col justify-between p-8 md:p-16 lg:p-24 border-r border-[#E5E5E0]">
        <div className="max-w-[500px]">
          {/* Wordmark */}
          <Link
            href="/"
            className="block text-[28px] font-bold text-[#111111] tracking-tight mb-16 hover:opacity-70 transition-opacity"
          >
            Hashsham Khan
          </Link>

          {/* Heading */}
          <h1 className="text-[clamp(36px,5vw,44px)] font-medium leading-[1.2] text-[#111111] mb-6">
            One account.
            <br />
            All projects.
          </h1>

          {/* Subheading */}
          <p className="text-[18px] leading-[1.8] text-[#888888] max-w-[420px] mb-12">
            Access the engineering blog, technical case studies, and private
            project repositories with a single identity. A unified workspace
            for deep focus and architectural insight.
          </p>

          {/* Trust badge */}
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#888888]" />
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-[0.18em] uppercase text-[#888888]">
              Your data is safe.
            </span>
          </div>
        </div>

        {/* Mobile bottom accent */}
        <div className="md:hidden mt-12 border-t border-[#E5E5E0] pt-8">
          <div className="h-px w-12 bg-[#111111]" />
        </div>
      </section>

      {/* ── Right panel (40%) ── */}
      <section className="md:w-2/5 bg-white flex items-center justify-center p-8 md:p-12 lg:p-20">
        <div className="w-full max-w-[360px]">

          {/* Tabs */}
          <div className="flex border-b border-[#E5E5E0] mb-10">
            <button
              onClick={() => handleTabChange("sign-in")}
              className={cn(
                "font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-widest uppercase pb-4 pr-6 transition-all border-b-2",
                tab === "sign-in"
                  ? "text-[#111111] border-[#111111]"
                  : "text-[#888888] border-transparent hover:text-[#111111]"
              )}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabChange("sign-up")}
              className={cn(
                "font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-widest uppercase pb-4 px-6 transition-all border-b-2",
                tab === "sign-up"
                  ? "text-[#111111] border-[#111111]"
                  : "text-[#888888] border-transparent hover:text-[#111111]"
              )}
            >
              Create Account
            </button>
          </div>

          {/* ── Sign In Form ── */}
          {tab === "sign-in" && (
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888] block"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="w-full bg-transparent border-b border-[#E5E5E0] py-3 text-[16px] text-[#111111] placeholder:text-[#c4c7c7] focus:outline-none focus:border-[#111111] transition-colors rounded-none px-0"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="password"
                    className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] tracking-widest uppercase text-[#888888] hover:text-[#111111] border-b border-transparent hover:border-[#111111] transition-colors"
                  >
                    Forgot?
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full bg-transparent border-b border-[#E5E5E0] py-3 text-[16px] text-[#111111] placeholder:text-[#c4c7c7] focus:outline-none focus:border-[#111111] transition-colors rounded-none px-0 pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 bottom-3 text-[#888888] hover:text-[#111111] transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      {showPassword ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group w-full bg-[#111111] text-white py-5 font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-[0.18em] uppercase hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Sign In
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>
          )}

          {/* ── Sign Up Form ── */}
          {tab === "sign-up" && (
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888] block"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full bg-transparent border-b border-[#E5E5E0] py-3 text-[16px] text-[#111111] placeholder:text-[#c4c7c7] focus:outline-none focus:border-[#111111] transition-colors rounded-none px-0"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="signup-email"
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888] block"
                >
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  className="w-full bg-transparent border-b border-[#E5E5E0] py-3 text-[16px] text-[#111111] placeholder:text-[#c4c7c7] focus:outline-none focus:border-[#111111] transition-colors rounded-none px-0"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="signup-password"
                  className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888] block"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Min. 8 characters"
                    autoComplete="new-password"
                    className="w-full bg-transparent border-b border-[#E5E5E0] py-3 text-[16px] text-[#111111] placeholder:text-[#c4c7c7] focus:outline-none focus:border-[#111111] transition-colors rounded-none px-0 pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 bottom-3 text-[#888888] hover:text-[#111111] transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      {showPassword ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group w-full bg-[#111111] text-white py-5 font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-[0.18em] uppercase hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Create Account
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>
          )}

          {/* ── Divider ── */}
          <div className="relative py-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5E5E0]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-widest uppercase text-[#888888]">
                or continue with
              </span>
            </div>
          </div>

          {/* ── Google OAuth ── */}
          <button
            type="button"
            className="w-full bg-transparent border border-[#E5E5E0] text-[#111111] py-4 font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-widest uppercase hover:bg-[#eeeee9] transition-all flex items-center justify-center gap-3"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          {/* ── Legal ── */}
          <p className="mt-10 text-center font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-wider uppercase text-[#888888] leading-relaxed">
            By accessing, you agree to our{" "}
            <Link
              href="#"
              className="underline underline-offset-2 hover:text-[#111111] transition-colors"
            >
              terms
            </Link>{" "}
            and{" "}
            <Link
              href="#"
              className="underline underline-offset-2 hover:text-[#111111] transition-colors"
            >
              privacy policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
        opacity="0.7"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
        opacity="0.7"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
        opacity="0.7"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
        opacity="0.7"
      />
    </svg>
  );
}
