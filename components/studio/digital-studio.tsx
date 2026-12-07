"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  Keyboard,
  Layers,
  Linkedin,
  RotateCcw,
} from "lucide-react"
import { CAL_BOOKING_URL, PROFILE, STUDIO_ZONES } from "@/lib/portfolio-data"
import StudioZoneDemo from "@/components/studio/studio-zone-demos"

interface DigitalStudioProps {
  onBookClick: () => void
  onSwitchToTraditional: () => void
}

export default function DigitalStudio({ onBookClick, onSwitchToTraditional }: DigitalStudioProps) {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0)
  const [showWelcome, setShowWelcome] = useState(true)
  const activeZone = STUDIO_ZONES[activeZoneIdx]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return

      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D" || e.key === "s" || e.key === "S") {
        setActiveZoneIdx((prev) => (prev + 1) % STUDIO_ZONES.length)
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A" || e.key === "w" || e.key === "W") {
        setActiveZoneIdx((prev) => (prev - 1 + STUDIO_ZONES.length) % STUDIO_ZONES.length)
      } else if (e.key >= "1" && e.key <= "7") {
        setActiveZoneIdx(Number(e.key) - 1)
      } else if (e.key === "r" || e.key === "R") {
        setActiveZoneIdx(0)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="bg-[#0F172A] text-[#E2E8F0]">
      {/* Entry Introduction Overlay */}
      {showWelcome && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-studio-title"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#334155] bg-[#0B1120] p-7 shadow-2xl sm:p-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#1E293B] px-3 py-1 text-xs font-medium text-[#06B6D4]">
              <Compass className="h-3.5 w-3.5" />
              <span>{PROFILE.name} · Digital Innovation Studio</span>
            </div>
            <h2 id="welcome-studio-title" className="mt-4 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">
              Welcome to my digital studio.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Explore the different areas to discover how I build AI-powered products and scalable software—starting
              from real business challenges through architecture, live workflows, and project evidence.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowWelcome(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Explore the Digital Studio
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowWelcome(false)
                  onSwitchToTraditional()
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-5 py-3 text-sm font-semibold text-[#E2E8F0] transition hover:border-[#06B6D4]"
              >
                View Traditional Portfolio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compact Studio Hero */}
      <section className="studio-grid-bg border-b border-[#334155]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#1E293B]/80 px-3 py-1 text-xs font-medium text-[#06B6D4]">
                <span>{PROFILE.heroSubtitle}</span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#E2E8F0] sm:text-4xl lg:text-5xl">
                {PROFILE.headline}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {PROFILE.supportingMessage}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#studio-headquarters"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  Explore My Studio
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2.5 text-sm font-semibold text-[#E2E8F0] transition hover:border-[#06B6D4]"
                >
                  <Calendar className="h-4 w-4 text-[#06B6D4]" />
                  Book a Discovery Call
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
              <Link href="/projects" className="rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 hover:border-[#06B6D4] hover:text-[#E2E8F0]">
                View Projects
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 hover:border-[#06B6D4] hover:text-[#E2E8F0]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </Link>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 hover:border-[#06B6D4] hover:text-[#E2E8F0]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Studio Headquarters */}
      <section id="studio-headquarters" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Architectural Floorplan Map Bar */}
        <div className="mb-6 rounded-2xl border border-[#334155] bg-[#0B1120] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#06B6D4]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
                Studio Architectural Map · Select a Workstation
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#94A3B8]">
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Keyboard className="h-3.5 w-3.5" />
                WASD / Arrows or 1–7 to navigate
              </span>
              <button
                type="button"
                onClick={() => setActiveZoneIdx(0)}
                className="inline-flex items-center gap-1 rounded border border-[#334155] px-2 py-1 text-[11px] text-[#E2E8F0] hover:border-[#06B6D4]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {STUDIO_ZONES.map((zone, idx) => {
              const isSelected = idx === activeZoneIdx
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneIdx(idx)}
                  aria-current={isSelected ? "step" : undefined}
                  className={`rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? "border-[#06B6D4] bg-[#2563EB]/15 shadow-sm"
                      : "border-[#334155] bg-[#0F172A] hover:border-[#475569]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#06B6D4]">{zone.number}</span>
                    {isSelected && <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />}
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#E2E8F0]">{zone.shortName}</p>
                  <p className="mt-0.5 truncate text-[10px] text-[#94A3B8]">{zone.wing}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Zone Problem-First Workstation */}
        <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:p-8">
          {/* Zone Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#334155] pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#06B6D4]">
                <span className="font-mono">ZONE {activeZone.number}</span>
                <span>·</span>
                <span>{activeZone.wing}</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">{activeZone.name}</h2>
              <p className="mt-1 text-sm text-[#94A3B8]">{activeZone.tagline}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveZoneIdx((prev) => (prev - 1 + STUDIO_ZONES.length) % STUDIO_ZONES.length)
                }
                aria-label="Previous studio zone"
                className="inline-flex items-center gap-1 rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#06B6D4]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => setActiveZoneIdx((prev) => (prev + 1) % STUDIO_ZONES.length)}
                aria-label="Next studio zone"
                className="inline-flex items-center gap-1 rounded-lg border border-[#334155] bg-[#0F172A] px-3 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#06B6D4]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Problem → Approach → Solution Grid */}
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-[#334155] bg-[#0F172A] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                1. Business Problem
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#E2E8F0]">
                {activeZone.businessProblems.map((problem) => (
                  <li key={problem} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#0F172A] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
                2. Engineering Approach
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0]">{activeZone.engineeringApproach}</p>
              <div className="mt-4 border-t border-[#334155] pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Business Outcome
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{activeZone.businessOutcome}</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#0F172A] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                3. Solutions Implemented
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#E2E8F0]">
                {activeZone.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Demonstration */}
          <div className="mt-6">
            <StudioZoneDemo zoneId={activeZone.id} onBookClick={onBookClick} />
          </div>

          {/* Evidence & Contextual CTA Bar */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#334155] bg-[#0F172A] p-5 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                Project Evidence · {activeZone.projectEvidence.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                {activeZone.projectEvidence.summary}
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs">
                <Link
                  href={`/projects/${activeZone.projectEvidence.slug}`}
                  className="font-semibold text-[#E2E8F0] hover:text-[#06B6D4]"
                >
                  View Case Study →
                </Link>
                {activeZone.serviceSlug && (
                  <Link
                    href={`/services/${activeZone.serviceSlug}`}
                    className="font-semibold text-[#94A3B8] hover:text-[#06B6D4]"
                  >
                    Explore Service Details →
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <p className="text-xs font-medium text-[#E2E8F0]">{activeZone.contextualCta}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book a Discovery Call
                </button>
                <a
                  href={CAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#334155] px-3 py-2 text-xs font-medium text-[#94A3B8] hover:border-[#06B6D4] hover:text-[#E2E8F0]"
                >
                  Cal.com Link
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
