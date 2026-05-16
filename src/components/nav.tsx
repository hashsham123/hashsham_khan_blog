"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/writing", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#F8F8F3]/80 backdrop-blur-sm border-b border-[#E5E5E0]">
      <div className="flex justify-between items-center max-w-[720px] mx-auto px-6 py-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-geist)] text-[32px] font-bold text-[#111111] tracking-tight leading-tight"
        >
          Hashsham Khan
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "font-[family-name:var(--font-geist)] text-[16px] leading-relaxed transition-colors duration-200",
                pathname === href
                  ? "text-[#111111] border-b border-[#111111] pb-1"
                  : "text-[#888888] hover:text-[#111111]"
              )}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/sign-in"
            className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-widest uppercase border border-[#111111] text-[#111111] px-4 py-2 hover:bg-[#111111] hover:text-white transition-all"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#111111]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
                <line x1="4" y1="17" x2="20" y2="17" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#E5E5E0] bg-[#F8F8F3]">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "font-[family-name:var(--font-geist)] text-[16px] py-1",
                  pathname === href ? "text-[#111111]" : "text-[#888888]"
                )}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/sign-in"
              onClick={() => setOpen(false)}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-widest uppercase border border-[#111111] text-[#111111] px-4 py-2 mt-2 w-fit hover:bg-[#111111] hover:text-white transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
