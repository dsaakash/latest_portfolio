import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import PageShell from "@/components/page-shell"
import { SERVICES } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Services & Expertise",
  description:
    "AI Engineering, SaaS & Product Development, Full-Stack Engineering, Cloud & DevOps, and Technical Consulting.",
}

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
            Services &amp; Capabilities
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            Engineering Services Built Around Business Outcomes
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#94A3B8]">
            Explore how each discipline solves concrete product, operational, and scaling challenges from concept
            through production.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#334155] bg-[#0B1120] p-6"
            >
              <div>
                <h2 className="text-xl font-bold text-[#E2E8F0]">{service.title}</h2>
                <p className="mt-2 text-sm text-[#94A3B8]">{service.description}</p>
                <ul className="mt-5 space-y-2 text-xs text-[#E2E8F0]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-[#334155] pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] hover:underline"
                >
                  Explore {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
