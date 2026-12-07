import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, CheckCircle2, ExternalLink } from "lucide-react"
import PageShell from "@/components/page-shell"
import { CAL_BOOKING_URL, PROJECTS } from "@/lib/portfolio-data"

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }
  return {
    title: project.title,
    description: project.overview,
  }
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#06B6D4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Case Studies
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded border border-[#334155] bg-[#1E293B] px-2.5 py-0.5 text-xs font-medium text-[#06B6D4]">
              {project.category}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#E2E8F0] hover:text-[#06B6D4]"
              >
                {project.liveUrl}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base text-[#94A3B8] sm:text-lg">{project.overview}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#334155] bg-[#0B1120]">
          <div className="relative h-64 w-full sm:h-80">
            <Image src={project.image} alt={project.title} fill className="object-cover" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Business Context &amp; Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{project.businessContext}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0]">{project.businessProblem}</p>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Project Objectives</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#94A3B8]">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
          <h2 className="text-base font-bold text-[#E2E8F0]">System Architecture</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {project.architectureLayers.map((layer) => (
              <div key={layer.layer} className="rounded-xl border border-[#334155] bg-[#0F172A] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                  {layer.layer}
                </p>
                <p className="mt-1 text-sm font-bold text-[#E2E8F0]">{layer.component}</p>
                <p className="mt-1 text-xs text-[#94A3B8]">{layer.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Key Implementation Details</h2>
            <p className="mt-2 text-xs text-[#06B6D4]">Role: {project.contribution}</p>
            <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
              {project.implementationDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#334155] bg-[#0B1120] p-6">
            <h2 className="text-base font-bold text-[#E2E8F0]">Verified Outcomes &amp; Stack</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#E2E8F0]">
              {project.verifiedOutcomes.map((out) => (
                <li key={out} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#334155] pt-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-xs text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#334155] bg-[#0B1120] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#E2E8F0]">
              Want to architect a similar solution for your business?
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Book a discovery call to discuss your technical roadmap and requirements.
            </p>
          </div>
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Calendar className="h-4 w-4" />
            Book a Discovery Call
          </a>
        </div>
      </section>
    </PageShell>
  )
}
