import React from "react"
import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Phone, Calendar, ArrowUpRight } from "lucide-react"
import { CAL_BOOKING_URL, PROFILE, SERVICES } from "@/lib/portfolio-data"

interface SiteFooterProps {
  onBookClick?: () => void
}

export default function SiteFooter({ onBookClick }: SiteFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#334155] bg-[#0B1120] text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12 rounded-2xl border border-[#334155] bg-[#0F172A] p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
                Start a Conversation
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">
                Let&apos;s Build Something That Scales.
              </h2>
              <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
                Whether you are scoping an AI-powered product, architecting a SaaS MVP, or stabilizing cloud
                infrastructure, let&apos;s map out a clear technical plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {onBookClick ? (
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Discovery Call
                </button>
              ) : (
                <a
                  href={CAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Discovery Call
                </a>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-[#E2E8F0] transition hover:border-[#06B6D4]"
              >
                Discuss Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="text-base font-bold text-[#E2E8F0]">{PROFILE.name}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{PROFILE.roleLine}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">{PROFILE.corePositioning}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-[#06B6D4]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-[#06B6D4]">
                  Digital Innovation Studio
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-[#06B6D4]">
                  Projects &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/work-with-me" className="transition hover:text-[#06B6D4]">
                  Work With Me
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#06B6D4]">
                  About Aakash
                </Link>
              </li>
              <li>
                <Link href="/resume" className="transition hover:text-[#06B6D4]">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">Direct Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#06B6D4]"
                >
                  <Mail className="h-4 w-4 text-[#06B6D4]" />
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition hover:text-[#06B6D4]"
                >
                  <Phone className="h-4 w-4 text-[#06B6D4]" />
                  {PROFILE.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#06B6D4]" />
                {PROFILE.location}
              </li>
              <li className="flex items-center gap-4 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-[#334155] p-2 transition hover:border-[#06B6D4] hover:text-[#E2E8F0]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-[#334155] p-2 transition hover:border-[#06B6D4] hover:text-[#E2E8F0]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#334155] pt-6 text-xs sm:flex-row sm:items-center">
          <p>&copy; {year} {PROFILE.name}. All rights reserved.</p>
          <p>aakashsavant.com · AI Solutions &amp; Product Engineering Studio</p>
        </div>
      </div>
    </footer>
  )
}
