import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Separator } from "@/components/ui/separator";

const posts = [
  {
    date: "Apr 2025",
    title: "Improving RAG Pipeline Accuracy in Production",
    teaser: "Why naive chunking kills retrieval quality and what to do instead.",
    slug: "rag-pipeline-accuracy",
  },
  {
    date: "Mar 2025",
    title: "Event-Driven Architecture Without the Buzzwords",
    teaser: "A practical guide to Kafka, queues, and why you might not need them.",
    slug: "event-driven-architecture",
  },
  {
    date: "Feb 2025",
    title: "The Day I Stopped Writing Plain JavaScript",
    teaser: "TypeScript was friction. Then it became a superpower.",
    slug: "leaving-javascript",
  },
  {
    date: "Jan 2025",
    title: "Healthcare RCM is Broken — Here's What I Learned Building DigiSparsh",
    teaser: "Claims reconciliation, denial management, and why AI changes everything.",
    slug: "healthcare-rcm",
  },
  {
    date: "Dec 2024",
    title: "NestJS vs Express: A Field Report After 6 Months",
    teaser: "When the framework earns its weight — and when it doesn't.",
    slug: "nestjs-vs-express",
  },
];

export default function WritingPage() {
  return (
    <div className="font-[family-name:var(--font-geist)] max-w-[720px] mx-auto px-6 pt-24 pb-32">
      {/* Header */}
      <ScrollReveal className="mb-16">
        <h1 className="text-[clamp(40px,7vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#111111] mb-4">
          Writing
        </h1>
        <p className="text-[18px] leading-[1.8] text-[#888888]">
          Thoughts on engineering, systems design, and building in public.
        </p>
      </ScrollReveal>

      <Separator className="bg-[#E5E5E0] mb-0" />

      {/* Post list */}
      <div className="flex flex-col">
        {posts.map(({ date, title, teaser, slug }, i) => (
          <ScrollReveal key={slug} delay={i * 60}>
            <Link href={`/writing/${slug}`} className="group block">
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 py-8 border-b border-[#E5E5E0]">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-medium tracking-wider uppercase text-[#888888] shrink-0 md:w-20">
                  {date}
                </span>
                <div className="flex flex-col gap-1 flex-1">
                  <h2 className="text-[18px] font-medium leading-[1.4] text-[#111111] group-hover:opacity-70 transition-opacity">
                    {title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-[#888888]">
                    {teaser}
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-16">
        <p className="font-[family-name:var(--font-jetbrains-mono)] text-[13px] tracking-widest uppercase text-[#888888] text-center">
          More coming soon.
        </p>
      </ScrollReveal>
    </div>
  );
}
