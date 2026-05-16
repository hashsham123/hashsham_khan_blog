import { ScrollReveal } from "@/components/scroll-reveal";

export default function ContactPage() {
  return (
    <div className="font-[family-name:var(--font-geist)] max-w-[720px] mx-auto px-6 pt-24 pb-32">
      <ScrollReveal className="mb-16">
        <h1 className="text-[clamp(40px,7vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] mb-4">
          Contact
        </h1>
        <p className="text-[18px] leading-[1.8] text-[#888888] max-w-[480px]">
          Available for consulting on backend architecture, AI integration, and
          systems design. Let&apos;s talk.
        </p>
      </ScrollReveal>

      <ScrollReveal className="mb-12">
        <a
          href="mailto:hashshamkhan8@gmail.com"
          className="inline-flex items-center gap-3 bg-[#111111] text-white px-10 py-5 text-[18px] rounded hover:opacity-90 transition-opacity"
        >
          hashshamkhan8@gmail.com
        </a>
      </ScrollReveal>

      <ScrollReveal>
        <div className="flex gap-8 mt-8">
          {[
            { label: "Twitter", href: "#" },
            { label: "LinkedIn", href: "#" },
            { label: "GitHub", href: "#" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-widest uppercase text-[#888888] hover:text-[#111111] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
