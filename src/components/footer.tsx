import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full mt-32 bg-[#1a1c19] py-24">
      <div className="flex flex-col items-center justify-center gap-8 max-w-[720px] mx-auto px-6">
        <div className="font-[family-name:var(--font-geist)] text-[32px] font-bold text-[#f1f1ec] tracking-tight">
          Hashsham Khan
        </div>
        <div className="flex flex-col items-center gap-4">
          <a
            href="mailto:hashshamkhan8@gmail.com"
            className="font-[family-name:var(--font-geist)] text-[16px] text-[#c6c7c2] hover:opacity-80 transition-opacity"
          >
            hashshamkhan8@gmail.com
          </a>
          <div className="flex gap-8">
            {[
              { label: "Twitter", href: "#" },
              { label: "LinkedIn", href: "#" },
              { label: "GitHub", href: "#" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="font-[family-name:var(--font-jetbrains-mono)] text-[14px] font-medium tracking-widest uppercase text-[#c6c7c2] hover:opacity-80 transition-opacity"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        <p className="font-[family-name:var(--font-jetbrains-mono)] text-[14px] text-[#c6c7c2] opacity-50 mt-8">
          © 2024 Hashsham Khan. Editorial Systems Design.
        </p>
      </div>
    </footer>
  );
}
