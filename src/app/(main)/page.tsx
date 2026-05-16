import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Separator } from "@base-ui/react";

const stats = [
  { label: "Execution", value: "3 Production Systems" },
  { label: "Throughput", value: "5,000+ Claims/mo" },
  { label: "Precision", value: "97%+ AI Accuracy" },
];

const projects = [
  {
    id: "wagex",
    title: "WageX",
    subtitle: "AI-Powered Payroll Intelligence",
    tags: ["AI", "Payroll", "MERN"],
    description:
      "Architecting the next generation of automated payroll systems with real-time compliance auditing.",
    href: "/projects/wagex",
  },
  {
    id: "digisparsh",
    title: "DigiSparsh",
    subtitle: "Healthcare Revenue Cycle Management",
    tags: ["Healthcare", "RCM", "AI"],
    description:
      "Modernizing healthcare infrastructure with AI-driven insurance claim processing and patient data management.",
    href: "https://digisparsh.in/",
  },
  {
    id: "ujala-cygnus",
    title: "Ujala Cygnus",
    subtitle: "Hospital Chain Web Platform",
    tags: ["Healthcare", "Enterprise", "Search"],
    description:
      "Web platform for North India's largest NABH-certified hospital chain — 25 hospitals, 300+ doctors, 3M+ patients.",
    href: "https://ujalacygnus.com/",
  },
  {
    id: "sterling-hospitals",
    title: "Sterling Hospitals",
    subtitle: "Hiring Management System",
    tags: ["HR Tech", "Internal Tool"],
    description:
      "End-to-end hiring platform with structured interview pipelines, role-based access, and applicant tracking.",
    href: "/projects/sterling-hospitals",
  },
  {
    id: "genie",
    title: "Genie",
    subtitle: "Live Streaming Infrastructure",
    tags: ["Video", "Streaming", "Real-time"],
    description:
      "Scalable live-streaming backbone with Kafka event sourcing, HLS delivery, and WebSocket real-time chat.",
    href: "/projects/genie",
  },
];

export default function Home() {
  const timeline = [
    {
      date: "Jun 2023",
      role: "Backend Engineer",
      company: "Techpanda",
      desc: "Built scalable REST APIs and automation tooling.",
    },
    {
      date: "Sep 2023",
      role: "Full Stack Developer",
      company: "Mavoix",
      desc: "Developed real-time communication features.",
    },
    {
      date: "Jun 2024",
      role: "Software Engineer",
      company: "CDN Solutions",
      desc: "Worked on enterprise-level content delivery and streaming.",
    },
    {
      date: "Jan 2025",
      role: "Full Stack Engineer",
      company: "Moreyeahs",
      desc: "Leading WageX & DigiSparsh — AI payroll and healthcare RCM.",
    },
  ];

  const philosophy = [
    "TypeScript or nothing.",
    "Tests are documentation.",
    "Ship it. Then make it better.",
  ];

  const stack: Record<string, string[]> = {
    Languages: ["TypeScript", "JavaScript", "Python"],
    Frontend: ["React", "Next.js", "Tailwind CSS"],
    Backend: ["Node.js", "NestJS", "Express", "FastAPI"],
    Databases: ["PostgreSQL", "MongoDB", "Redis"],
    Cloud: ["AWS", "GCP", "Docker", "Kubernetes"],
    "AI / LLM": ["LangChain", "RAG Pipelines", "OpenAI API", "Pinecone"],
  };
  return (
    <div className="font-[family-name:var(--font-geist)]">
      {/* Hero */}
      <header className="max-w-[720px] mx-auto px-6 mt-32">
        <div className="flex flex-col gap-8 animate-reveal">
          <h1 className="text-[clamp(48px,8vw,72px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#111111] max-w-[600px]">
            I build things that work.
          </h1>
          <p className="text-[18px] leading-[1.8] text-[#5e5e5e] max-w-[580px]">
            Full Stack Engineer. I turn complex backend problems into clean,
            scalable systems — from AI-powered payroll platforms to real-time
            video streaming infrastructure.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 bg-[#111111] text-white px-8 py-4 text-[16px] rounded hover:opacity-90 transition-opacity"
            >
              See all projects <ArrowRight size={18} />
            </Link>
           
          </div>
        </div>
      </header>

      {/* Stats */}
      <ScrollReveal className="max-w-[720px] mx-auto px-6 mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-[#E5E5E0] py-12">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-2">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[14px] font-medium tracking-widest uppercase text-[#888888]">
                {label}
              </span>
              <span className="text-[32px] font-medium leading-[1.3] text-[#111111]">
                {value}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <div className="font-[family-name:var(--font-geist)] max-w-[720px] mx-auto px-6 pt-24">
        {/* Pull quote */}
        <ScrollReveal>
          <blockquote className="border-l-4 border-[#111111] pl-8 mb-24">
            <p className="text-[clamp(32px,5vw,44px)] font-medium leading-[1.2] text-[#111111]">
              &ldquo;I didn&apos;t set out to be an engineer. I set out to build
              things that matter.&rdquo;
            </p>
          </blockquote>
        </ScrollReveal>

        {/* Intro */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 mb-24">
            <p className="text-[18px] leading-[1.8] text-[#5e5e5e]">
              I&apos;m Hashsham Khan, a Full Stack Engineer from Indore, Madhya
              Pradesh, India. I graduated from AITR and have spent the last few
              years building production systems that solve real problems — not toy
              projects.
            </p>
            <p className="text-[18px] leading-[1.8] text-[#5e5e5e]">
              My engineering philosophy is simple: write clean, testable code,
              ship fast, and iterate relentlessly. I&apos;m equally comfortable
              designing a distributed event-driven architecture and debugging a
              CSS edge case at 2am.
            </p>
          </div>
        </ScrollReveal>

        <Separator className="bg-[#E5E5E0] mb-24" />

        {/* Timeline */}
        <ScrollReveal>
          <h2 className="text-[32px] font-medium leading-[1.3] text-[#111111] mb-12">
            Experience
          </h2>
        </ScrollReveal>

        <div className="relative mb-24">
          {/* vertical line */}
          <div className="absolute left-[120px] top-0 bottom-0 w-px bg-[#E5E5E0] hidden md:block" />

          <div className="flex flex-col gap-12">
            {timeline.map(({ date, role, company, desc }, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="flex flex-col md:flex-row gap-4 md:gap-0">
                  <div className="md:w-[120px] md:pr-8 shrink-0">
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-wider uppercase text-[#888888]">
                      {date}
                    </span>
                  </div>
                  <div className="md:pl-12 flex flex-col gap-1">
                    {/* dot */}
                    <div className="absolute left-[114px] mt-[6px] w-3 h-3 rounded-full bg-[#111111] border-2 border-[#F8F8F3] hidden md:block" />
                    <p className="text-[16px] font-medium text-[#111111]">
                      {role} — {company}
                    </p>
                    <p className="text-[16px] leading-[1.6] text-[#5e5e5e]">
                      {desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <Separator className="bg-[#E5E5E0] mb-24" />

        {/* Philosophy */}
        <ScrollReveal>
          <h2 className="text-[32px] font-medium leading-[1.3] text-[#111111] mb-12">
            How I work
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-6 mb-24">
          {philosophy.map((p, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="border-l-2 border-[#111111] pl-6">
                <p className="text-[24px] font-medium leading-[1.3] text-[#111111]">
                  {p}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <Separator className="bg-[#E5E5E0] mb-24" />

        {/* Tech stack */}
        <ScrollReveal>
          <h2 className="text-[32px] font-medium leading-[1.3] text-[#111111] mb-12">
            Tech stack
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-8">
          {Object.entries(stack).map(([category, items], i) => (
            <ScrollReveal key={category} delay={i * 60}>
              <div className="flex flex-col gap-3">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-widest uppercase text-[#888888]">
                  {category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] px-3 py-1 border border-[#E5E5E0] text-[#444748] rounded-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      {/* CTA */}
      <ScrollReveal className="max-w-[720px] mx-auto px-6 my-32">
        <div className="bg-[#eeeee9] p-12 flex flex-col gap-8 text-center items-center border border-[#E5E5E0]">
          <h2 className="text-[32px] font-medium leading-[1.3] text-[#111111]">
            Let&apos;s build something scalable.
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#5e5e5e] max-w-[480px]">
            Available for consulting on backend architecture, AI integration,
            and systems design.
          </p>
          <Link
            href="/contact"
            className="bg-[#111111] text-white px-10 py-4 text-[16px] rounded hover:opacity-90 transition-all active:scale-95"
          >
            Get in touch
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
