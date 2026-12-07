import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react"
import PageShell from "@/components/page-shell"
import { CAL_BOOKING_URL, SERVICES } from "@/lib/portfolio-data"

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return { title: "Service Not Found" }
  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) notFound()

  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#06B6D4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>
          <h1 className="mt-4 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            {service.title}
          </h1>
          <p className="mt-3 text-base text-[#06B6D4]">{service.tagline}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {service.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Business Problems Solved</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              {service.businessProblems.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Key Deliverables</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E2E8F0]">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
          <h2 className="text-base font-bold text-[#E2E8F0]">Core Technologies &amp; Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-[#E2E8F0]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#E2E8F0]">{service.ctaHeadline}</h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Ideal for: {service.idealFor.join(" · ")}
            </p>
          </div>
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Calendar className="h-4 w-4" />
            Book a Discovery Call
          </a>
        </div>
      </section>
    </PageShell>
  )
}
