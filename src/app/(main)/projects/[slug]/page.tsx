import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

const underDevelopment: Record<
  string,
  { title: string; subtitle: string; tags: string[]; tech: string[] }
> = {
  wagex: {
    title: "WageX",
    subtitle: "AI-Powered Payroll Intelligence",
    tags: ["AI", "Payroll", "MERN"],
    tech: ["TypeScript", "NestJS", "React", "MongoDB", "LangChain", "AWS"],
  },
  "sterling-hospitals": {
    title: "Sterling Hospitals",
    subtitle: "Hiring Management System",
    tags: ["HR Tech", "Internal Tool"],
    tech: ["React.js", "NestJS", "PostgreSQL"],
  },
  genie: {
    title: "Genie",
    subtitle: "Live Streaming Infrastructure",
    tags: ["Video", "Streaming", "Real-time"],
    tech: ["Node.js", "Kafka", "FFmpeg", "WebSockets", "Docker", "Redis"],
  },
};

export function generateStaticParams() {
  return Object.keys(underDevelopment).map((slug) => ({ slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = underDevelopment[slug];

  if (!project) notFound();

  return (
    <div className="font-[family-name:var(--font-geist)] min-h-[70vh] max-w-[720px] mx-auto px-6 pt-24 pb-32 flex flex-col justify-center">
      {/* Back link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-medium tracking-widest uppercase text-[#888888] hover:text-[#111111] transition-colors mb-20 w-fit"
      >
        <ArrowLeft size={13} /> Back to Projects
      </Link>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-widest uppercase text-[#888888] border border-[#E5E5E0] px-2 py-0.5 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-[clamp(40px,7vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] mb-3">
        {project.title}
      </h1>
      <p className="text-[16px] text-[#888888] mb-16">{project.subtitle}</p>

      {/* Status block */}
      <div className="border border-dashed border-[#E5E5E0] px-10 py-14 flex flex-col gap-5">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#c4c7c7]">
          Status · Under Development
        </span>
        <p className="text-[22px] font-medium leading-[1.3] text-[#111111] max-w-[480px]">
          This project is currently under active development.
        </p>
        <p className="text-[16px] leading-[1.8] text-[#888888] max-w-[480px]">
          We&apos;re building something that isn&apos;t quite ready to show yet.
          Check back soon — or reach out if you&apos;d like early access.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#111111] text-white px-6 py-3 text-[14px] rounded hover:opacity-90 transition-opacity w-fit mt-2"
        >
          Get in touch
        </Link>
      </div>

      {/* Tech stack */}
      <div className="mt-12 flex flex-col gap-3">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium tracking-[0.18em] uppercase text-[#888888]">
          Built With
        </span>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] px-3 py-1 bg-[#eeeee9] text-[#444748] rounded-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
