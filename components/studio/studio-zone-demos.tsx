"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ExternalLink, Play, RotateCcw } from "lucide-react"
import { ENGAGEMENT_STEPS, PROJECTS } from "@/lib/portfolio-data"
import InquiryForm from "@/components/inquiry-form"

interface ZoneDemoProps {
  zoneId: string
  onBookClick: () => void
}

const AI_WORKFLOWS = [
  {
    id: "ops-triage",
    label: "Support & Ops Triage",
    input: "Incoming customer request + order history payload",
    steps: [
      { stage: "1. Input Validation", detail: "FastAPI Pydantic schema validates payload & extracts metadata." },
      { stage: "2. Context Retrieval", detail: "Query PostgreSQL & vector store for account & policy context." },
      { stage: "3. Agent Reasoning", detail: "LangGraph classifies intent, confidence, and next action." },
      { stage: "4. Structured Output", detail: "Celery dispatches CRM update + drafted response with audit log." },
    ],
    output: `{ "intent": "billing_discrepancy", "priority": "high", "route_to": "finance_ops", "status": "queued_with_context" }`,
  },
  {
    id: "rag-docs",
    label: "Enterprise Doc RAG",
    input: "Policy question across 1,200+ internal PDFs & SOPs",
    steps: [
      { stage: "1. Query Normalization", detail: "Clean query & apply tenant access-control filter." },
      { stage: "2. Hybrid Search", detail: "Combine vector similarity + keyword reranking over indexed chunks." },
      { stage: "3. Grounded Synthesis", detail: "LLM synthesizes answer strictly from retrieved citations." },
      { stage: "4. Verified Response", detail: "Stream answer to React UI with source document links." },
    ],
    output: `{ "answer_grounded": true, "citations": ["SOP-204.pdf#p4", "SLA-Guide.pdf#p11"], "fallback_triggered": false }`,
  },
]

const SAAS_LAYERS = [
  {
    id: "frontend",
    label: "Next.js / React UI",
    role: "Tenant-aware dashboard, optimistic updates & role-based views",
    guard: "Prevents: brittle UI state & inconsistent user experiences",
  },
  {
    id: "api",
    label: "FastAPI / Django API",
    role: "Validated REST endpoints, JWT/session auth & rate limiting",
    guard: "Prevents: unsecured routes & unvalidated business logic",
  },
  {
    id: "workers",
    label: "Celery Async Workers",
    role: "Background billing, PDF exports, emails & AI tasks",
    guard: "Prevents: request timeouts during heavy operations",
  },
  {
    id: "db",
    label: "PostgreSQL Schema",
    role: "Normalized multi-tenant tables, indexes & transactional locks",
    guard: "Prevents: data corruption & slow reporting queries",
  },
]

const PIPELINE_STAGES = [
  { id: "commit", label: "Git Push", detail: "Feature branch merged with typed contracts & lint checks." },
  { id: "test", label: "Automated Tests", detail: "API integration tests & schema migrations verified in CI." },
  { id: "build", label: "Docker Build", detail: "Immutable multi-stage container image tagged & scanned." },
  { id: "infra", label: "Terraform / Cloud", detail: "Declarative AWS / Kubernetes configuration synced." },
  { id: "live", label: "Zero-Downtime Rollout", detail: "Health probes pass; logs & latency metrics streamed." },
]

export default function StudioZoneDemo({ zoneId, onBookClick }: ZoneDemoProps) {
  const [aiScenarioIdx, setAiScenarioIdx] = useState(0)
  const [aiActiveStep, setAiActiveStep] = useState(0)
  const [saasLayerId, setSaasLayerId] = useState("frontend")
  const [pipelineIdx, setPipelineIdx] = useState(0)
  const [strategyStep, setStrategyStep] = useState(0)

  if (zoneId === "ai-lab") {
    const scenario = AI_WORKFLOWS[aiScenarioIdx]
    return (
      <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155] pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
              Interactive AI Workflow Simulator
            </p>
            <p className="text-xs text-[#94A3B8]">Inspect Input → Processing → Structured Output</p>
          </div>
          <div className="flex gap-2">
            {AI_WORKFLOWS.map((wf, idx) => (
              <button
                key={wf.id}
                type="button"
                onClick={() => {
                  setAiScenarioIdx(idx)
                  setAiActiveStep(0)
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  aiScenarioIdx === idx
                    ? "bg-[#2563EB] text-white"
                    : "border border-[#334155] text-[#94A3B8] hover:text-[#E2E8F0]"
                }`}
              >
                {wf.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-[#334155] bg-[#0F172A] px-3.5 py-2.5 text-xs text-[#E2E8F0]">
          <span className="font-semibold text-[#06B6D4]">Input: </span>
          {scenario.input}
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {scenario.steps.map((s, idx) => (
            <button
              key={s.stage}
              type="button"
              onClick={() => setAiActiveStep(idx)}
              className={`rounded-lg border p-3 text-left transition ${
                aiActiveStep === idx
                  ? "border-[#06B6D4] bg-[#2563EB]/10"
                  : "border-[#334155] bg-[#0F172A] hover:border-[#475569]"
              }`}
            >
              <p className="text-xs font-semibold text-[#E2E8F0]">{s.stage}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#94A3B8]">{s.detail}</p>
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#334155] bg-[#0F172A] p-3">
          <code className="overflow-x-auto text-[11px] text-[#06B6D4]">{scenario.output}</code>
          <button
            type="button"
            onClick={() => setAiActiveStep((prev) => (prev + 1) % scenario.steps.length)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#334155] px-2.5 py-1 text-xs font-medium text-[#E2E8F0] hover:border-[#06B6D4]"
          >
            <Play className="h-3 w-3" />
            Step Next
          </button>
        </div>
      </div>
    )
  }

  if (zoneId === "saas-studio" || zoneId === "fullstack-studio") {
    const activeLayer = SAAS_LAYERS.find((l) => l.id === saasLayerId) || SAAS_LAYERS[0]
    return (
      <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-5">
        <div className="border-b border-[#334155] pb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
            Interactive System Architecture Explorer
          </p>
          <p className="text-xs text-[#94A3B8]">
            Select any layer to see how frontend, APIs, background workers, and PostgreSQL connect.
          </p>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-4">
          {SAAS_LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSaasLayerId(layer.id)}
              className={`rounded-lg border p-3 text-left transition ${
                saasLayerId === layer.id
                  ? "border-[#06B6D4] bg-[#2563EB]/15"
                  : "border-[#334155] bg-[#0F172A] hover:border-[#475569]"
              }`}
            >
              <p className="text-xs font-semibold text-[#E2E8F0]">{layer.label}</p>
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-[#334155] bg-[#0F172A] p-4">
          <p className="text-sm font-semibold text-[#E2E8F0]">{activeLayer.label}</p>
          <p className="mt-1 text-xs text-[#94A3B8]">{activeLayer.role}</p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#06B6D4]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {activeLayer.guard}
          </p>
        </div>
      </div>
    )
  }

  if (zoneId === "cloud-command") {
    const current = PIPELINE_STAGES[pipelineIdx]
    return (
      <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#334155] pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
              Deployment Pipeline Simulator
            </p>
            <p className="text-xs text-[#94A3B8]">Source Code → Container Build → Production Rollout</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPipelineIdx((prev) => (prev + 1) % PIPELINE_STAGES.length)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <Play className="h-3 w-3" />
              Advance Stage
            </button>
            <button
              type="button"
              onClick={() => setPipelineIdx(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#334155] px-2.5 py-1.5 text-xs text-[#94A3B8] hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-5">
          {PIPELINE_STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setPipelineIdx(idx)}
              className={`rounded-lg border p-2.5 text-left transition ${
                idx <= pipelineIdx
                  ? "border-[#06B6D4]/70 bg-[#2563EB]/15 text-[#E2E8F0]"
                  : "border-[#334155] bg-[#0F172A] text-[#94A3B8]"
              }`}
            >
              <span className="text-[10px] font-mono text-[#06B6D4]">0{idx + 1}</span>
              <p className="mt-0.5 text-xs font-semibold">{st.label}</p>
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-[#334155] bg-[#0F172A] p-3.5 text-xs text-[#E2E8F0]">
          <span className="font-semibold text-[#06B6D4]">{current.label}: </span>
          {current.detail}
        </div>
      </div>
    )
  }

  if (zoneId === "strategy-room") {
    const active = ENGAGEMENT_STEPS[strategyStep]
    return (
      <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-5">
        <div className="border-b border-[#334155] pb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
            Idea-to-Production Journey
          </p>
          <p className="text-xs text-[#94A3B8]">Explore each phase from business discovery to production scale.</p>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-5">
          {ENGAGEMENT_STEPS.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStrategyStep(idx)}
              className={`rounded-lg border p-3 text-left transition ${
                strategyStep === idx
                  ? "border-[#06B6D4] bg-[#2563EB]/15"
                  : "border-[#334155] bg-[#0F172A] hover:border-[#475569]"
              }`}
            >
              <span className="text-[11px] font-mono text-[#06B6D4]">{s.step}</span>
              <p className="mt-0.5 text-xs font-semibold text-[#E2E8F0]">{s.title}</p>
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-[#334155] bg-[#0F172A] p-4">
          <p className="text-sm font-semibold text-[#E2E8F0]">
            {active.step} · {active.title}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{active.details}</p>
        </div>
      </div>
    )
  }

  if (zoneId === "project-gallery") {
    return (
      <div className="grid gap-4">
        {PROJECTS.map((project) => (
          <div
            key={project.slug}
            className="flex flex-col justify-between rounded-xl border border-[#334155] bg-[#0B1120] p-4"
          >
            <div>
              <span className="inline-block rounded-md border border-[#334155] bg-[#1E293B] px-2.5 py-0.5 text-[11px] font-medium text-[#06B6D4]">
                {project.category}
              </span>
              <h4 className="mt-3 text-base font-bold text-[#E2E8F0]">{project.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{project.overview}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#334155] px-2 py-0.5 text-[11px] text-[#E2E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#334155] pt-3">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#06B6D4] hover:underline"
              >
                Explore Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#E2E8F0]"
                >
                  Live
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-[#334155] bg-[#0B1120] p-5">
      <div className="mb-4 border-b border-[#334155] pb-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
          Discovery &amp; Project Inquiry
        </p>
        <p className="text-xs text-[#94A3B8]">
          Submit your requirements below or book directly on Cal.com.
        </p>
      </div>
      <InquiryForm sourceZone="consultation-lounge" onBookClick={onBookClick} />
    </div>
  )
}
