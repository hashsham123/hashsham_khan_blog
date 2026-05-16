"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: "wagex",
    title: "WageX",
    subtitle: "AI-Powered Payroll Intelligence",
    tags: ["AI", "Payroll", "MERN"],
    description:
      "Built a RAG-powered payroll engine with automated ACH disbursements, real-time compliance auditing, and 97%+ accuracy on claim extraction from unstructured documents. Processes 5,000+ payroll claims per month.",
    tech: ["TypeScript", "NestJS", "React", "MongoDB", "LangChain", "AWS"],
    href: "/projects/wagex",
  },
  {
    id: "digisparsh",
    title: "DigiSparsh",
    subtitle: "Healthcare Revenue Cycle Management",
    tags: ["Healthcare", "RCM", "AI"],
    description:
      "AI-driven insurance claims reconciliation platform with automated denial management, real-time eligibility checks, and prior-authorization workflows. Reduced manual processing time by 70%.",
    tech: ["NestJS", "PostgreSQL", "React", "Redis", "FastAPI", "GCP"],
    href: "https://digisparsh.in/",
  },
  {
    id: "ujala-cygnus",
    title: "Ujala Cygnus",
    subtitle: "Hospital Chain Web Platform",
    tags: ["Healthcare", "Enterprise", "Search"],
    description:
      "Built the web platform for North India's largest NABH-certified hospital chain — 25 super-specialty hospitals, 300+ doctors, and 3M+ patients served. Features full-text clinical search via Elasticsearch and high-throughput session caching with Redis.",
    tech: ["Next.js", "NestJS", "Elasticsearch", "Redis"],
    href: "https://ujalacygnus.com/",
  },
  {
    id: "sterling-hospitals",
    title: "Sterling Hospitals",
    subtitle: "Hiring Management System",
    tags: ["HR Tech", "Internal Tool"],
    description:
      "End-to-end hiring management platform for Sterling Hospitals — structured interview pipelines, role-based access for HR and department heads, applicant tracking, and offer management built on a PostgreSQL backend.",
    tech: ["React.js", "NestJS", "PostgreSQL"],
    href: "/projects/sterling-hospitals",
  },
  {
    id: "genie",
    title: "Genie",
    subtitle: "Live Streaming Infrastructure",
    tags: ["Video", "Streaming", "Real-time"],
    description:
      "Scalable live-streaming backbone with Kafka-driven event sourcing, HLS adaptive bitrate delivery, and WebSocket-powered real-time chat. Engineered for concurrent multi-stream workloads with sub-second latency.",
    tech: ["Node.js", "Kafka", "FFmpeg", "WebSockets", "Docker", "Redis"],
    href: "/projects/genie",
  },
];

type Tab = "client" | "personal";

function ProjectCard({
  title,
  subtitle,
  tags,
  description,
  tech,
  href,
}: {
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  tech: string[];
  href: string;
}) {
  const isExternal = href.startsWith("http");
  const btnClass =
    "inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-3 text-[14px] rounded hover:opacity-90 transition-opacity w-fit";

  return (
    <article className="group flex flex-col gap-6 border border-[#E5E5E0] p-8 bg-white h-full transition-all duration-300 hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.10)] hover:-translate-y-0.5">
      <div className="flex flex-col gap-3 flex-1">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-widest uppercase text-[#888888] border border-[#E5E5E0] px-2 py-0.5 rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <h2 className="text-[24px] font-medium leading-[1.2] text-[#111111]">
            {title}
          </h2>
          <p className="text-[14px] leading-snug text-[#888888] mt-0.5">
            {subtitle}
          </p>
        </div>

        <p className="text-[15px] leading-[1.6] text-[#5e5e5e]">{description}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] px-2 py-0.5 bg-[#eeeee9] text-[#444748] rounded-sm"
            >
              {t}
            </span>
          ))}
        </div>

        {isExternal ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={btnClass}>
            View Project <ArrowRight size={14} />
          </a>
        ) : (
          <Link href={href} className={btnClass}>
            View Project <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [tab, setTab] = useState<Tab>("client");

  return (
    <div className="font-[family-name:var(--font-geist)] max-w-[720px] mx-auto px-6 pt-24 pb-32">
      {/* Header */}
      <ScrollReveal className="mb-12">
        <h1 className="text-[clamp(40px,7vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] mb-4">
          Projects
        </h1>
        <p className="text-[18px] leading-[1.8] text-[#888888] max-w-[540px]">
          Things I&apos;ve built and things I&apos;m still building — shipped or
          not, every project here represents real engineering work.
        </p>
      </ScrollReveal>

      {/* Tabs */}
      <div className="flex border-b border-[#E5E5E0] mb-12">
        {(
          [
            { key: "client", label: "Client Work" },
            { key: "personal", label: "Personal Projects" },
          ] as { key: Tab; label: string }[]
        ).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-[0.18em] uppercase pb-4 pr-8 border-b-2 transition-all",
              tab === key
                ? "text-[#111111] border-[#111111]"
                : "text-[#888888] border-transparent hover:text-[#111111]"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Client Work tab */}
      {tab === "client" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map(({ id, title, subtitle, tags, description, tech, href }, i) => (
            <ScrollReveal key={id} delay={i * 60}>
              <ProjectCard
                title={title}
                subtitle={subtitle}
                tags={tags}
                description={description}
                tech={tech}
                href={href}
              />
            </ScrollReveal>
          ))}
        </div>
      )}

      {/* Personal Projects tab */}
      {tab === "personal" && (
        <ScrollReveal>
          <div className="border border-dashed border-[#E5E5E0] px-8 py-20 flex flex-col items-center gap-4 text-center">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#c4c7c7]">
              Coming Soon
            </span>
            <p className="text-[18px] font-medium text-[#888888]">
              No personal projects yet.
            </p>
            <p className="text-[14px] leading-[1.6] text-[#c4c7c7] max-w-[320px]">
              Working on a few things in the background. Check back soon.
            </p>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
