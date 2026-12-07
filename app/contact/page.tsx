import type { Metadata } from "next"
import { Calendar, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import PageShell from "@/components/page-shell"
import InquiryForm from "@/components/inquiry-form"
import { CAL_BOOKING_URL, PROFILE } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Contact & Discovery Call",
  description:
    "Book a SaaS, AI & ERP strategy call or send a project inquiry directly to Aakash Savant.",
}

export default function ContactPage() {
  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">Contact</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something That Scales.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#94A3B8]">
            Book a discovery call directly on Cal.com or submit your project inquiry below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
              <h2 className="text-lg font-bold text-[#E2E8F0]">Direct Channels</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#94A3B8]">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#06B6D4]"
                  >
                    <Mail className="h-4 w-4 text-[#06B6D4]" />
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#06B6D4]"
                  >
                    <Phone className="h-4 w-4 text-[#06B6D4]" />
                    {PROFILE.phone}
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#06B6D4]" />
                  {PROFILE.location}
                </li>
              </ul>

              <div className="mt-6 flex gap-3 border-t border-[#334155] pt-5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#06B6D4]"
                >
                  <Linkedin className="h-4 w-4 text-[#06B6D4]" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#06B6D4]"
                >
                  <Github className="h-4 w-4 text-[#06B6D4]" />
                  GitHub
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
              <h3 className="text-base font-bold text-[#E2E8F0]">Instant Scheduling</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Prefer to pick a time immediately? Book a SaaS, AI &amp; ERP Strategy Call directly on Cal.com.
              </p>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Calendar className="h-4 w-4" />
                Open Cal.com Scheduler
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-8 lg:col-span-8">
            <h2 className="text-xl font-bold text-[#E2E8F0]">Project Inquiry Form</h2>
            <p className="mt-1 mb-6 text-sm text-[#94A3B8]">
              Provide a brief overview of your project, timeline, and goals.
            </p>
            <InquiryForm sourceZone="contact-page" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
