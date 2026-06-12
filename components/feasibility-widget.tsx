"use client"

import React, { useState } from "react"

interface FeasibilityWidgetProps {
  onBookClick: () => void
}

interface RoadmapStep {
  title: string
  desc: string
}

interface RoadmapConfig {
  stack: string
  steps: RoadmapStep[]
}

const roadmapData: Record<string, Record<string, RoadmapConfig>> = {
  saas: {
    agents: {
      stack: "FastAPI + Celery + OpenAI Assistants + React",
      steps: [
        { title: "Task Audit & Flow Mapping", desc: "Identify operational bottlenecks and construct LangGraph state machine diagrams." },
        { title: "Agent Integration & Tool Binding", desc: "Develop custom tool actions to connect OpenAI models to your APIs, CRM, and databases." },
        { title: "Production Deployment", desc: "Launch on AWS ECS / GCP Cloud Run with Redis backend queue and detailed LLM telemetry logging." }
      ]
    },
    mvp: {
      stack: "React / Next.js + Django / FastAPI + PostgreSQL",
      steps: [
        { title: "Interactive Mockups & Data Schema", desc: "Define user flows, core relational database schemas, and clean FastAPI route endpoints." },
        { title: "Frontend Assembly & API Integration", desc: "Build responsive pages, wire up secure JWT auth, and connect to payment gateways." },
        { title: "Staging Audit & Cloud Push", desc: "Deploy static pages to Vercel and backend APIs to Docker containers on AWS, ready for launch." }
      ]
    },
    scale: {
      stack: "Kubernetes + PostgreSQL (Aurora) + Redis Cache + Terraform",
      steps: [
        { title: "Load Profiling & DB Optimization", desc: "Conduct database query analysis, add secondary read replicas, and set up Redis query caching." },
        { title: "CI/CD Pipeline & Orchestration", desc: "Dockerize microservices and build continuous integration loops utilizing Github Actions." },
        { title: "Zero-Downtime Deployment", desc: "Configure horizontal pod autoscaling and rollout secure configurations via Terraform." }
      ]
    },
    chat: {
      stack: "FastAPI + LangChain / LlamaIndex + Qdrant Vector DB + Next.js",
      steps: [
        { title: "Data Ingestion & Chunking strategy", desc: "Write pipelines to index PDFs, docs, and structured data with optimal semantic overlap." },
        { title: "RAG Pipeline Tuning", desc: "Integrate vector search rerankers and hybrid keyword queries to minimize hallucination rates." },
        { title: "Chat UI Embed", desc: "Deliver a fluid stream-rendered chat drawer widget that drops straight into your existing app." }
      ]
    }
  },
  edtech: {
    agents: {
      stack: "FastAPI + LangGraph + MongoDB + React",
      steps: [
        { title: "Curriculum Data Model", desc: "Define skill graphs and personalized learning recommendation parameters." },
        { title: "Agentic Tutor Development", desc: "Implement custom prompt loops with LangGraph to adjust difficulty dynamically based on student metrics." },
        { title: "Scale Deployment", desc: "Optimize websocket streaming connections to ensure fast, real-time responses to students." }
      ]
    },
    mvp: {
      stack: "Next.js + FastAPI + PostgreSQL + Stripe",
      steps: [
        { title: "Course Engine & Video Hosting", desc: "Configure scalable media storage alongside progress tracking API databases." },
        { title: "Multi-Role UI Integration", desc: "Build tailored portal dashboards for administrators, teachers, and students." },
        { title: "Billing & Launch", desc: "Hook up Stripe Subscription engines and deploy containerized services on Render/AWS." }
      ]
    },
    scale: {
      stack: "FastAPI + AWS ElastiCache + PostgreSQL (Aurora) + Terraform",
      steps: [
        { title: "Websocket & Session Optimization", desc: "Implement Redis state queues to handle concurrent classroom websocket traffic." },
        { title: "Caching & DB Optimization", desc: "Add read replicas for high-traffic student query routes." },
        { title: "Load Test Auditing", desc: "Profile server throughput under heavy traffic spikes using Locust script simulations." }
      ]
    },
    chat: {
      stack: "FastAPI + Pinecone + Claude API + React",
      steps: [
        { title: "Textbook Parsing & Chunking", desc: "Index educational materials, curricula, and guidelines into vector databases." },
        { title: "Guardrail Systems", desc: "Integrate NeMo Guardrails to keep responses educational, safe, and age-appropriate." },
        { title: "Interactive Canvas UI", desc: "Construct a side-by-side split viewport layout for textbook reading and tutor Q&A." }
      ]
    }
  },
  startup: {
    agents: {
      stack: "FastAPI + Celery + OpenAI API + React",
      steps: [
        { title: "Workflow Feasibility Analysis", desc: "Identify 1-2 core automation use cases that yield immediate operational value." },
        { title: "Rapid Agent Prototype", desc: "Whip up an interactive proof-of-concept using FastAPI and OpenAI within 7 days." },
        { title: "Launch & Validate", desc: "Deploy to a minimal serverless host and gather immediate feedback from initial testers." }
      ]
    },
    mvp: {
      stack: "React + FastAPI + SQLite / PostgreSQL (Supabase)",
      steps: [
        { title: "Design Core Flow", desc: "Cut down features to a lean, single-focus value proposition for faster feedback." },
        { title: "Build and Integrate Stack", desc: "Wire up basic DB connections and UI layouts to validate core business processes." },
        { title: "Vercel / Supabase Launch", desc: "Deploy with one click to highly cost-efficient serverless hosting platforms." }
      ]
    },
    scale: {
      stack: "FastAPI + PostgreSQL + Docker + AWS ECS",
      steps: [
        { title: "Transition to Production DB", desc: "Migrate database structures to managed, automated backup databases." },
        { title: "Containerization", desc: "Dockerize all components to enable seamless migrations to standard cloud providers." },
        { title: "Infrastructure Scripting", desc: "Write basic Terraform scripts to easily duplicate server environments." }
      ]
    },
    chat: {
      stack: "FastAPI + LlamaIndex + Supabase pgvector + React",
      steps: [
        { title: "Document Indexing", desc: "Implement simple document indexing routines utilizing affordable OpenAI embeddings." },
        { title: "Simple QA Endpoint", desc: "Construct standard API response endpoints with robust context retrieval." },
        { title: "Drop-in Web Widget", desc: "Bundle into a lightweight iframe widget for instant deployment on any landing page." }
      ]
    }
  },
  enterprise: {
    agents: {
      stack: "LangGraph + FastAPI + Redis Queue + AWS (EKS)",
      steps: [
        { title: "Security & Governance Review", desc: "Draft IAM permission scopes, data isolation criteria, and compliance guardrails." },
        { title: "Stateful Graph Logic", desc: "Build LangGraph structures with human-in-the-loop validation checkpoints." },
        { title: "Monitoring & Tracing", desc: "Integrate LangSmith or Arize Phoenix to trace agent calls and monitor prompt token costs." }
      ]
    },
    mvp: {
      stack: "Next.js + FastAPI / Django + PostgreSQL + SSO Auth",
      steps: [
        { title: "SSO / SAML Security Integration", desc: "Configure enterprise identity provider hookups (Okta, Azure AD)." },
        { title: "Modular Architecture Setup", desc: "Draft microservices frameworks using clean, scalable domain-driven designs." },
        { title: "Audit Ready Staging", desc: "Deploy to isolated AWS VPC clusters with security group validation policies." }
      ]
    },
    scale: {
      stack: "Kubernetes (EKS) + PostgreSQL + Redis Cluster + Terraform",
      steps: [
        { title: "Multi-region Failover setup", desc: "Define replication routines and active-active database clusters." },
        { title: "Kubernetes Orchestration", desc: "Implement autoscaling configurations to manage volatile transaction spikes." },
        { title: "Strict Compliance Auditing", desc: "Integrate runtime health checks, security scans, and detailed compliance logs." }
      ]
    },
    chat: {
      stack: "FastAPI + Qdrant Enterprise + Claude API + Azure AI Search",
      steps: [
        { title: "Intranet Data Ingestion", desc: "Create ingestion pipelines to crawl and index enterprise SharePoint and internal portals." },
        { title: "Hybrid Search & Access Controls", desc: "Configure metadata filters to enforce existing user permission policies during search." },
        { title: "Launch & LLM Cost Analytics", desc: "Deploy behind enterprise API gateways with token consumption analytics." }
      ]
    }
  }
}

export default function FeasibilityWidget({ onBookClick }: FeasibilityWidgetProps) {
  const [business, setBusiness] = useState("saas")
  const [goal, setGoal] = useState("agents")
  const [generated, setGenerated] = useState(false)
  const [stack, setStack] = useState("")
  const [steps, setSteps] = useState<RoadmapStep[]>([])

  const handleGenerate = () => {
    const config = roadmapData[business]?.[goal] || roadmapData["startup"]["mvp"]
    setStack(config.stack)
    setSteps(config.steps)
    setGenerated(true)
  }

  return (
    <section className="section section-dark fade-in-section" id="roadmap">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            AI Feasibility & <span>Roadmap Planner</span>
          </h2>
          <p className="section-subtitle">
            Draft a customized high-level technical recommendation for your project in under 30 seconds.
          </p>
        </div>

        <div className="generator-card">
          <div className="generator-form">
            <div>
              <h3 className="widget-title">Configure Your Build</h3>
              <p className="widget-desc">
                Provide parameters about your product idea to generate your initial architecture stack and execution phases.
              </p>
            </div>

            <div className="widget-group">
              <label className="widget-label" htmlFor="widget-business">
                Business Type
              </label>
              <select
                className="widget-select"
                id="widget-business"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
              >
                <option value="saas">SaaS Platform</option>
                <option value="edtech">EdTech Business</option>
                <option value="startup">Early-Stage Startup</option>
                <option value="enterprise">Enterprise Organization</option>
              </select>
            </div>

            <div className="widget-group">
              <label className="widget-label" htmlFor="widget-goal">
                Primary AI / Product Goal
              </label>
              <select
                className="widget-select"
                id="widget-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="agents">Agentic AI & Operations Automation</option>
                <option value="mvp">Full Stack SaaS MVP (Zero to One)</option>
                <option value="scale">Scale Existing Backend & Cloud Systems</option>
                <option value="chat">Intelligent Chatbots & Custom RAG Systems</option>
              </select>
            </div>

            <div className="widget-group">
              <label className="widget-label" htmlFor="widget-timeline">
                Target Launch Timeline
              </label>
              <select className="widget-select" id="widget-timeline" defaultValue="3m">
                <option value="1m">Under 1 Month (Rapid Validation / MVP)</option>
                <option value="3m">1 - 3 Months (Standard Production Launch)</option>
                <option value="6m">3+ Months (Complex Enterprise Scale)</option>
              </select>
            </div>

            <button onClick={handleGenerate} className="btn btn-primary" style={{ marginTop: "12px", width: "100%" }}>
              Generate My Architecture Roadmap
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginLeft: "8px" }}
              >
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </button>
          </div>

          {/* Interactive Generator Output */}
          <div className="generator-output" id="generator-output-box">
            {!generated ? (
              <div className="output-placeholder" id="output-placeholder">
                <div className="output-placeholder-icon">⚙️</div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 700, color: "#FFFFFF" }}>
                  Configure and click Generate
                </h4>
                <p style={{ fontSize: "0.85rem", maxWidth: "260px", marginInline: "auto", marginTop: "8px" }}>
                  I'll formulate a recommended stack and phase-by-phase execution path for your business needs.
                </p>
              </div>
            ) : (
              <div className="output-content" style={{ display: "flex", flexDirection: "column", gap: "16px" }} id="output-content">
                <div className="output-header-block">
                  <span className="output-stack-label">Recommended Stack</span>
                  <h4 id="output-recommended-stack" className="output-stack-title">
                    {stack}
                  </h4>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }} id="roadmap-steps-list">
                  {steps.map((step, idx) => (
                    <div key={idx} className="roadmap-step">
                      <div className="roadmap-step-num">{idx + 1}</div>
                      <div className="roadmap-step-text">
                        <span className="roadmap-step-title">{step.title}</span>
                        <span className="roadmap-step-desc">{step.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onBookClick}
                  className="btn btn-accent btn-book-trigger"
                  style={{ marginTop: "24px", padding: "12px", fontSize: "0.95rem", width: "100%" }}
                >
                  Claim Free Architecture Review
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
