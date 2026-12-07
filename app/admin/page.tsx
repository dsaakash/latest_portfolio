"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { RefreshCw } from "lucide-react"
import PageShell from "@/components/page-shell"
import { PROJECTS, SERVICES, STUDIO_ZONES } from "@/lib/portfolio-data"
import type { InquiryRecord } from "@/lib/inquiries-store"

export default function AdminPage() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"inquiries" | "content">("inquiries")

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/inquiries")
      const data = await res.json()
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : [])
    } catch {
      setInquiries([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const updateStatus = async (id: string, status: InquiryRecord["status"]) => {
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      })
      if (res.ok) {
        setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)))
      }
    } catch {
      // ignore
    }
  }

  return (
    <PageShell>
      <section className="border-b border-[#334155] bg-[#0B1120] py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
              Studio Operations
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#E2E8F0] sm:text-3xl">
              Admin &amp; Lead Management
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#2563EB] text-white"
                  : "border border-[#334155] text-[#94A3B8]"
              }`}
            >
              Inquiries ({inquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("content")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "content"
                  ? "bg-[#2563EB] text-white"
                  : "border border-[#334155] text-[#94A3B8]"
              }`}
            >
              Studio Content
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {activeTab === "inquiries" ? (
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#E2E8F0]">Submitted Project Inquiries</h2>
              <button
                type="button"
                onClick={fetchInquiries}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-1.5 text-xs text-[#94A3B8] hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
            </div>

            {loading ? (
              <p className="text-sm text-[#94A3B8]">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="text-sm text-[#94A3B8]">
                No inquiries submitted yet. Test the form in the Consultation Lounge or{" "}
                <Link href="/contact" className="text-[#06B6D4] underline">
                  Contact page
                </Link>
                .
              </p>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-xl border border-[#334155] bg-[#0F172A] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#E2E8F0]">
                          {inq.name} {inq.company ? `· ${inq.company}` : ""}
                        </p>
                        <p className="text-xs text-[#94A3B8]">
                          {inq.email} {inq.phone ? `· ${inq.phone}` : ""}
                        </p>
                      </div>
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          updateStatus(inq.id, e.target.value as InquiryRecord["status"])
                        }
                        className="rounded-lg border border-[#334155] bg-[#0B1120] px-2.5 py-1 text-xs text-[#E2E8F0]"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="scheduled">Scheduled</option>
                      </select>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#E2E8F0]">{inq.requirements}</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[#94A3B8]">
                      <span>Type: {inq.businessType}</span>
                      <span>Budget: {inq.budget}</span>
                      <span>Timeline: {inq.timeline}</span>
                      {inq.sourceZone && <span>Source: {inq.sourceZone}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
              <h2 className="text-sm font-bold text-[#E2E8F0]">Studio Zones ({STUDIO_ZONES.length})</h2>
              <ul className="mt-3 space-y-2 text-xs text-[#94A3B8]">
                {STUDIO_ZONES.map((z) => (
                  <li key={z.id}>
                    {z.number} · {z.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
              <h2 className="text-sm font-bold text-[#E2E8F0]">Services ({SERVICES.length})</h2>
              <ul className="mt-3 space-y-2 text-xs text-[#94A3B8]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="hover:text-[#06B6D4]">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
              <h2 className="text-sm font-bold text-[#E2E8F0]">Case Studies ({PROJECTS.length})</h2>
              <ul className="mt-3 space-y-2 text-xs text-[#94A3B8]">
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/projects/${p.slug}`} className="hover:text-[#06B6D4]">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  )
}
