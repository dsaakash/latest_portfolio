import type { Metadata } from "next"
import { Calendar, CheckCircle2 } from "lucide-react"
import PageShell from "@/components/page-shell"
import InquiryForm from "@/components/inquiry-form"
import { CAL_BOOKING_URL, ENGAGEMENT_STEPS } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Work With Me",
  description:
    "Structured client engagement workflow from discovery and architecture to production deployment and ongoing growth.",
}

export default function WorkWithMePage() {
  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
            Client Engagement Process
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            How We Move From Idea to Production
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#94A3B8]">
            A transparent, milestone-based collaboration model designed for startups, SaaS teams, EdTech
            companies, and growing businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-5">
          {ENGAGEMENT_STEPS.map((item) => (
            <div key={item.step} className="rounded-2xl border border-[#334155] bg-[#0B1120] p-5">
              <span className="font-mono text-xs font-semibold text-[#06B6D4]">STEP {item.step}</span>
              <h2 className="mt-1.5 text-lg font-bold text-[#E2E8F0]">{item.title}</h2>
              <p className="mt-2 text-xs font-medium text-[#E2E8F0]">{item.summary}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{item.details}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 lg:col-span-5">
            <h2 className="text-xl font-bold text-[#E2E8F0]">Engagement Models</h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Structured around clear deliverables, proposals, milestone reviews, and direct communication.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#E2E8F0]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Discovery calls &amp; architecture feasibility reviews</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Scoped project proposals &amp; milestone-based execution</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>End-to-end AI, SaaS, Full-Stack &amp; Cloud delivery</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>Ongoing technical advisory &amp; optimization retainers</span>
              </li>
            </ul>

            <div className="mt-6 border-t border-[#334155] pt-5">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Calendar className="h-4 w-4" />
                Schedule a Strategy Call on Cal.com
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#E2E8F0]">Submit Your Project Brief</h2>
            <p className="mt-1 mb-6 text-sm text-[#94A3B8]">
              Share your goals, timeline, and budget range to get started.
            </p>
            <InquiryForm sourceZone="work-with-me" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
