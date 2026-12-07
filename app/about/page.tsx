import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react"
import PageShell from "@/components/page-shell"
import { CAL_BOOKING_URL, PROFILE } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "About Aakash Savant",
  description:
    "Engineering philosophy, product thinking, and technical capabilities of Aakash Savant, AI Solutions Architect and Full-Stack Consultant.",
}

export default function AboutPage() {
  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#0B1120] p-2">
              <Image
                src={PROFILE.photo}
                alt="Aakash Savant"
                width={420}
                height={420}
                priority
                className="aspect-square w-full rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
              About Aakash Savant
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
              Technology Is Easy. Building The Right Product Is Hard.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Most software projects struggle not because of missing frameworks, but because engineering execution
              becomes disconnected from business outcomes. I partner with founders, SaaS teams, EdTech companies,
              and growing businesses to turn complex ideas into scalable, production-grade AI and web products.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Calendar className="h-4 w-4" />
                Book a Discovery Call
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-5 py-2.5 text-sm font-semibold text-[#E2E8F0] hover:border-[#06B6D4]"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#E2E8F0]">Engineering Philosophy</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Every technical decision should serve a clear business objective. Rather than over-engineering early or
              shipping fragile prototypes that require immediate rewrites, I focus on clean domain boundaries,
              validated API contracts, and maintainable architectures.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#E2E8F0]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Problem-first discovery before selecting tools or models</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Production reliability, observability, and clean data modeling</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Transparent milestone-driven collaboration with founders &amp; teams</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#E2E8F0]">Core Technical Capabilities</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">AI &amp; Automation</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  LLM integrations, LangGraph &amp; LangChain agent workflows, RAG pipelines, async Celery workers.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">Backend &amp; APIs</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  Python, FastAPI, Django REST Framework, Node.js, PostgreSQL schema &amp; query design.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">Frontend</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  React, Next.js, TypeScript, Tailwind CSS, responsive SaaS dashboards.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">Cloud &amp; DevOps</p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  Docker, Kubernetes, Terraform, CI/CD pipelines, AWS deployment &amp; monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
