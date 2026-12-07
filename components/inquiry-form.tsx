"use client"

import React, { useState } from "react"
import { Calendar, CheckCircle2, Loader2, Send } from "lucide-react"
import { CAL_BOOKING_URL } from "@/lib/portfolio-data"

interface InquiryFormProps {
  sourceZone?: string
  defaultService?: string
  onBookClick?: () => void
}

export default function InquiryForm({ sourceZone, defaultService = "", onBookClick }: InquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    businessType: "Startup / SaaS",
    serviceInterest: defaultService || "AI Product Development",
    budget: "$5k – $15k",
    timeline: "1 – 2 months",
    requirements: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sourceZone }),
      })
      const data = await res.json()
      if (!res.ok) {
        const firstIssue = data?.issues ? Object.values(data.issues).flat()[0] : null
        throw new Error(String(firstIssue || data?.error || "Unable to submit inquiry"))
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#06B6D4]/40 bg-[#0B1120] p-6 text-center sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#06B6D4]/15 text-[#06B6D4]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#E2E8F0]">Project Inquiry Received</h3>
        <p className="mt-2 text-sm text-[#94A3B8]">
          Thank you, {form.name}. Your requirements have been logged. Want to lock in a time to walk through your
          architecture immediately?
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {onBookClick ? (
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              <Calendar className="h-4 w-4" />
              Book Discovery Call Now
            </button>
          ) : (
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              <Calendar className="h-4 w-4" />
              Book Discovery Call Now
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setForm((prev) => ({ ...prev, requirements: "" }))
            }}
            className="rounded-lg border border-[#334155] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] hover:border-[#475569]"
          >
            Submit Another Brief
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-name">
            Full Name *
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#E2E8F0] placeholder-[#64748B] focus:border-[#06B6D4] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-company">
            Company / Organization
          </label>
          <input
            id="inq-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#E2E8F0] placeholder-[#64748B] focus:border-[#06B6D4] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-email">
            Work Email *
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#E2E8F0] placeholder-[#64748B] focus:border-[#06B6D4] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-phone">
            Phone / WhatsApp
          </label>
          <input
            id="inq-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 / +91 ..."
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#E2E8F0] placeholder-[#64748B] focus:border-[#06B6D4] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-business">
            Business Type
          </label>
          <select
            id="inq-business"
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2.5 text-sm text-[#E2E8F0] focus:border-[#06B6D4] focus:outline-none"
          >
            <option>Startup / SaaS</option>
            <option>EdTech Company</option>
            <option>Growing Business / SME</option>
            <option>Enterprise Team</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-budget">
            Estimated Budget
          </label>
          <select
            id="inq-budget"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2.5 text-sm text-[#E2E8F0] focus:border-[#06B6D4] focus:outline-none"
          >
            <option>Under $5k</option>
            <option>$5k – $15k</option>
            <option>$15k – $35k</option>
            <option>$35k+</option>
            <option>Advisory / Retainer</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-timeline">
            Expected Timeline
          </label>
          <select
            id="inq-timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2.5 text-sm text-[#E2E8F0] focus:border-[#06B6D4] focus:outline-none"
          >
            <option>Immediate (2 – 4 weeks)</option>
            <option>1 – 2 months</option>
            <option>2 – 4 months</option>
            <option>Flexible / Exploratory</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[#94A3B8]" htmlFor="inq-req">
          Project Requirements &amp; Business Problem *
        </label>
        <textarea
          id="inq-req"
          rows={4}
          required
          value={form.requirements}
          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
          placeholder="Describe the business problem you want to solve, key workflows, or technical goals..."
          className="w-full rounded-lg border border-[#334155] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#E2E8F0] placeholder-[#64748B] focus:border-[#06B6D4] focus:outline-none"
        />
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {submitting ? "Submitting..." : "Submit Project Inquiry"}
        </button>

        {onBookClick ? (
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition hover:border-[#06B6D4]"
          >
            <Calendar className="h-4 w-4 text-[#06B6D4]" />
            Or Book Directly on Cal.com
          </button>
        ) : (
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#1E293B] px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition hover:border-[#06B6D4]"
          >
            <Calendar className="h-4 w-4 text-[#06B6D4]" />
            Or Book Directly on Cal.com
          </a>
        )}
      </div>
    </form>
  )
}
