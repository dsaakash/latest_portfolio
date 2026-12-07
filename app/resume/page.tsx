import type { Metadata } from "next"
import Link from "next/link"
import { Calendar, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import PageShell from "@/components/page-shell"
import { CAL_BOOKING_URL, PROFILE, PROJECTS, SERVICES } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Resume & Technical Profile",
  description:
    "Technical profile, core engineering stack, architecture capabilities, and project evidence for Aakash Savant.",
}

export default function ResumePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#334155] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold text-[#E2E8F0]">{PROFILE.name}</h1>
              <p className="mt-1 text-sm font-medium text-[#06B6D4]">{PROFILE.roleLine}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Strategy Call
              </a>
            </div>
          </div>

          {/* Contact Strip */}
          <div className="flex flex-wrap gap-4 border-b border-[#334155] py-4 text-xs text-[#94A3B8]">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-[#06B6D4]" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#06B6D4]" />
              {PROFILE.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#06B6D4]" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-[#06B6D4]" />
              GitHub
            </a>
          </div>

          {/* Summary */}
          <div className="border-b border-[#334155] py-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
              Executive Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">{PROFILE.supportingMessage}</p>
          </div>

          {/* Core Capabilities */}
          <div className="border-b border-[#334155] py-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
              Core Engineering &amp; Architecture Capabilities
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <div key={service.slug} className="rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                  <h3 className="text-sm font-bold text-[#E2E8F0]">{service.title}</h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">{service.technologies.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div className="py-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
              Selected Production Systems
            </h2>
            <div className="mt-4 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.slug} className="rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-base font-bold text-[#E2E8F0] hover:text-[#06B6D4]"
                    >
                      {project.title}
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#06B6D4] hover:underline"
                      >
                        {project.liveUrl}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">{project.overview}</p>
                  <p className="mt-2 text-[11px] font-medium text-[#E2E8F0]">
                    Stack: {project.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
