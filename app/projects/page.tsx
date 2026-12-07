import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import PageShell from "@/components/page-shell"
import { PROJECTS } from "@/lib/portfolio-data"

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore real-world AI automation, multi-tenant SaaS, and enterprise backend architecture case studies by Aakash Savant.",
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <section className="studio-grid-bg border-b border-[#334155] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#06B6D4]">
            Project Portfolio
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#E2E8F0] sm:text-4xl lg:text-5xl">
            Built for Real Business Outcomes
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#94A3B8]">
            Every project begins with a business problem and is engineered with clear architecture, clean data
            models, and production reliability.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#334155] bg-[#0B1120]"
            >
              <div>
                <div className="relative h-48 w-full border-b border-[#334155] bg-[#1E293B]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-85"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block rounded border border-[#334155] bg-[#1E293B] px-2.5 py-0.5 text-xs font-medium text-[#06B6D4]">
                    {project.category}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[#E2E8F0]">{project.title}</h2>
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
              </div>

              <div className="flex items-center justify-between border-t border-[#334155] px-6 py-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06B6D4] hover:underline"
                >
                  Read Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-white"
                  >
                    Live App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
