"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, CheckCircle2, Download, ExternalLink, Linkedin } from "lucide-react"
import {
  CAL_BOOKING_URL,
  ENGAGEMENT_STEPS,
  PROFILE,
  PROJECTS,
  SERVICES,
} from "@/lib/portfolio-data"
import InquiryForm from "@/components/inquiry-form"

interface TraditionalPortfolioProps {
  onBookClick: () => void
  onSwitchToStudio: () => void
}

export default function TraditionalPortfolio({
  onBookClick,
  onSwitchToStudio,
}: TraditionalPortfolioProps) {
  return (
    <div className="bg-[#0F172A] text-[#E2E8F0]">
      {/* Hero */}
      <section className="studio-grid-bg border-b border-[#334155]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#1E293B]/80 px-3.5 py-1 text-xs font-medium text-[#06B6D4]">
              <span>{PROFILE.heroSubtitle}</span>
            </div>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#E2E8F0] sm:text-5xl lg:text-6xl">
              {PROFILE.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {PROFILE.supportingMessage}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onSwitchToStudio}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Explore Interactive Studio
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-[#E2E8F0] transition hover:border-[#06B6D4]"
              >
                <Calendar className="h-4 w-4 text-[#06B6D4]" />
                Book a Discovery Call
              </button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#94A3B8]">
              <Link href="/projects" className="hover:text-[#06B6D4]">
                View Projects →
              </Link>
              <Link href="/resume" className="inline-flex items-center gap-1.5 hover:text-[#06B6D4]">
                <Download className="h-3.5 w-3.5" />
                Resume
              </Link>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#06B6D4]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="border-b border-[#334155] py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#1E293B] p-2">
              <Image
                src={PROFILE.photo}
                alt="Aakash Savant"
                width={400}
                height={400}
                className="aspect-square w-full rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">About Aakash</p>
            <h2 className="mt-2 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">
              Engineering Execution Grounded in Business Outcomes
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Most software projects stall when technology decisions are disconnected from business reality. I combine
              AI systems architecture, senior Python &amp; full-stack engineering, and cloud infrastructure to take
              products cleanly from discovery to production.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-4">
                <p className="text-sm font-bold text-[#E2E8F0]">AI + SaaS Focus</p>
                <p className="mt-1 text-xs text-[#94A3B8]">LLM workflows, RAG &amp; multi-tenant platforms</p>
              </div>
              <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-4">
                <p className="text-sm font-bold text-[#E2E8F0]">Full-Stack Ownership</p>
                <p className="mt-1 text-xs text-[#94A3B8]">Next.js, React, FastAPI, Django &amp; PostgreSQL</p>
              </div>
              <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-4">
                <p className="text-sm font-bold text-[#E2E8F0]">Production Ready</p>
                <p className="mt-1 text-xs text-[#94A3B8]">Docker, Kubernetes, Terraform &amp; CI/CD</p>
              </div>
            </div>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] hover:underline"
              >
                Read full profile &amp; engineering philosophy
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-[#334155] bg-[#0B1120] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">Capabilities</p>
              <h2 className="mt-2 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">Services &amp; Expertise</h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#06B6D4] hover:underline">
              All Services →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-[#334155] bg-[#0F172A] p-6 transition hover:border-[#06B6D4]"
              >
                <h3 className="text-lg font-bold text-[#E2E8F0] group-hover:text-[#06B6D4]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8]">{service.tagline}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#94A3B8]">
                  {service.deliverables.slice(0, 3).map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-b border-[#334155] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">Case Studies</p>
              <h2 className="mt-2 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">Selected Work</h2>
            </div>
            <Link href="/projects" className="text-sm font-semibold text-[#06B6D4] hover:underline">
              Explore Portfolio →
            </Link>
          </div>
          <div className="mt-8 grid gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#334155] bg-[#0B1120] p-6"
              >
                <div>
                  <span className="inline-block rounded border border-[#334155] bg-[#1E293B] px-2.5 py-0.5 text-xs font-medium text-[#06B6D4]">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#E2E8F0]">{project.title}</h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">{project.overview}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#334155] px-2 py-0.5 text-xs text-[#E2E8F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#334155] pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] hover:underline"
                  >
                    Case Study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-white"
                    >
                      Live Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="border-b border-[#334155] bg-[#0B1120] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">Collaboration</p>
          <h2 className="mt-2 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">How We Work Together</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ENGAGEMENT_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl border border-[#334155] bg-[#0F172A] p-5">
                <span className="font-mono text-xs font-semibold text-[#06B6D4]">{item.step}</span>
                <h3 className="mt-1 text-base font-bold text-[#E2E8F0]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Inquiry */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#E2E8F0]">Start a Project or Strategy Call</h2>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Share your project requirements or{" "}
                  <a
                    href={CAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#06B6D4] underline"
                  >
                    schedule directly on Cal.com
                  </a>
                  .
                </p>
              </div>
            </div>
            <InquiryForm sourceZone="traditional-portfolio" onBookClick={onBookClick} />
          </div>
        </div>
      </section>
    </div>
  )
}
