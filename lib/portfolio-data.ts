export const CAL_BOOKING_URL = "https://cal.com/aakashsavant/saas-ai-and-erp-strategy-call"
export const CAL_EMBED_URL = "https://cal.com/aakashsavant/saas-ai-and-erp-strategy-call?embed=true"

export const PROFILE = {
  name: "Aakash Savant",
  website: "https://aakashsavant.com",
  roleLine: "AI Solutions Architect | Senior Python Engineer | Full-Stack Developer | SaaS & Product Consultant",
  heroSubtitle: "AI Solutions Architect | Product Engineer | Full-Stack Developer",
  headline: "Turning Complex Ideas Into Scalable AI-Powered Products.",
  corePositioning: "I help businesses turn ideas into scalable AI-powered products.",
  supportingMessage:
    "I help startups, SaaS companies, and growing businesses design, build, and scale intelligent digital products through AI engineering, full-stack development, and cloud architecture.",
  email: "savantaakash322@gmail.com",
  phone: "+91 9353083597",
  location: "Karnataka, India",
  github: "https://github.com/dsaakash",
  linkedin: "https://www.linkedin.com/in/aakashsavant/",
  calUrl: CAL_BOOKING_URL,
  photo: "/aakash.png",
}

export interface StudioZone {
  id: string
  number: string
  slug: string
  name: string
  shortName: string
  tagline: string
  wing: string
  businessProblems: string[]
  engineeringApproach: string
  solutions: string[]
  projectEvidence: {
    title: string
    summary: string
    slug: string
  }
  businessOutcome: string
  contextualCta: string
  serviceSlug?: string
}

export const STUDIO_ZONES: StudioZone[] = [
  {
    id: "ai-lab",
    number: "01",
    slug: "ai-engineering",
    name: "AI & Automation Lab",
    shortName: "AI Lab",
    tagline: "Intelligent workflows, LLM integrations, and production RAG systems.",
    wing: "North Wing · Applied AI",
    businessProblems: [
      "Repetitive manual operations slowing down core teams",
      "Fragmented business workflows across disconnected tools",
      "Difficulty integrating AI reliably into existing production systems",
      "Inefficient information processing across documents and databases",
      "Prototype-grade AI scripts that fail under real-world edge cases",
    ],
    engineeringApproach:
      "Start with the operational bottleneck, not the model. Design deterministic state machines, grounded retrieval pipelines, and observable API boundaries before wiring LLMs into business-critical paths.",
    solutions: [
      "AI-powered business applications",
      "Production LLM integrations",
      "Stateful AI agents & automated workflows",
      "Retrieval-Augmented Generation (RAG) systems",
      "Document & information processing pipelines",
      "API-first AI service integration",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail RCA SaaS",
      summary:
        "Deployed production SaaS architecture demonstrating structured backend APIs, automated billing/inventory workflows, and extensible foundations for AI-assisted retail operations.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Reduced manual operational overhead, structured decision-making, and predictable AI behavior ready for production workloads.",
    contextualCta: "Have an AI product idea? Let's explore how to build it.",
    serviceSlug: "ai-engineering",
  },
  {
    id: "saas-studio",
    number: "02",
    slug: "saas-product-development",
    name: "SaaS Product Engineering Studio",
    shortName: "SaaS Studio",
    tagline: "From founder vision to multi-tenant, maintainable SaaS architecture.",
    wing: "East Wing · Product Systems",
    businessProblems: [
      "Founders have validated ideas but lack reliable technical execution",
      "MVP development drags on without a structured architecture",
      "Applications become brittle and hard to maintain as features grow",
      "Poor data modeling creates early scaling bottlenecks",
      "Technical debt slows down product iteration and customer onboarding",
    ],
    engineeringApproach:
      "Architect clean domain boundaries, normalized PostgreSQL schemas, and modular backend services so your MVP launches quickly without needing a rewrite six months later.",
    solutions: [
      "End-to-end SaaS architecture",
      "Rapid, production-grade MVP development",
      "Multi-tenant backend & API engineering",
      "Relational database architecture & indexing",
      "Billing, permissions & role-based access",
      "Continuous product engineering & iteration",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail SaaS",
      summary:
        "High-performance retail management SaaS platform for clothing business owners—covering inventory tracking, billing generation, and real-time sales reporting.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Faster time-to-market with a clean, extensible codebase that supports ongoing feature velocity and real customer workflows.",
    contextualCta: "Planning a SaaS product? Let's architect it properly.",
    serviceSlug: "saas-product-development",
  },
  {
    id: "fullstack-studio",
    number: "03",
    slug: "full-stack-engineering",
    name: "Full-Stack Development Studio",
    shortName: "Full-Stack",
    tagline: "Type-safe frontends unified with high-throughput Python & Node backends.",
    wing: "Central Core · Application Layer",
    businessProblems: [
      "Slow or inconsistent user experiences across web applications",
      "Fragile contracts between frontend interfaces and backend APIs",
      "Hard-to-maintain endpoints lacking validation and documentation",
      "Unstructured codebases that resist onboarding and testing",
      "Applications that degrade as data volume and concurrency rise",
    ],
    engineeringApproach:
      "Pair modern React, Next.js, and TypeScript interfaces with strongly typed FastAPI, Django, or Node.js services backed by PostgreSQL and clean REST/API contracts.",
    solutions: [
      "React & Next.js web applications",
      "TypeScript end-to-end type safety",
      "Python engineering (FastAPI & Django)",
      "Node.js API & service layers",
      "PostgreSQL schema & query design",
      "Third-party & payment API integrations",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail SaaS",
      summary:
        "Unified React frontend with Django REST APIs and PostgreSQL to deliver responsive inventory, billing, and reporting workflows.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Consistent, responsive product experiences supported by maintainable APIs and reliable data integrity.",
    contextualCta: "Need senior full-stack execution? Let's review your architecture.",
    serviceSlug: "full-stack-engineering",
  },
  {
    id: "cloud-command",
    number: "04",
    slug: "cloud-devops",
    name: "Cloud & DevOps Command Center",
    shortName: "Cloud & DevOps",
    tagline: "Containerized deployments, CI/CD automation, and production observability.",
    wing: "West Wing · Infrastructure",
    businessProblems: [
      "Unreliable manual deployments that cause avoidable downtime",
      "Overly complex infrastructure setups that slow down releases",
      "Applications struggling under production traffic spikes",
      "Lack of visibility into errors, latency, and queue backlogs",
      "Environment drift between local development and production",
    ],
    engineeringApproach:
      "Standardize environments with Docker, automate validation and releases via CI/CD pipelines, and build clear observability into services from day one.",
    solutions: [
      "Cloud architecture design",
      "Docker containerization & orchestration",
      "Automated CI/CD release pipelines",
      "Deployment automation & zero-downtime rollouts",
      "Infrastructure & database optimization",
      "Monitoring, logging & production readiness",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail RCA SaaS",
      summary:
        "Deployed production SaaS architecture demonstrating reliable backend services, clean relational data modeling, and maintainable cloud-ready deployment.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Predictable releases, resilient production infrastructure, and engineering teams freed from deployment firefighting.",
    contextualCta: "Struggling with deployments or scale? Let's stabilize your stack.",
    serviceSlug: "cloud-devops",
  },
  {
    id: "strategy-room",
    number: "05",
    slug: "technical-consulting",
    name: "Product Strategy & Architecture Room",
    shortName: "Strategy Room",
    tagline: "Translating business goals into clear roadmaps and technical decisions.",
    wing: "South Wing · Technical Leadership",
    businessProblems: [
      "Unclear technical direction before committing engineering budget",
      "Risky technology choices made without long-term trade-off analysis",
      "Unvalidated product assumptions leading to wasted build cycles",
      "Uncontrolled scope creep delaying MVP launch",
      "Lack of senior technical leadership to bridge founders and developers",
    ],
    engineeringApproach:
      "Run structured technical discovery to align business priorities, define a pragmatic MVP scope, select boring-where-it-counts technology, and establish clear milestones.",
    solutions: [
      "Technical discovery & feasibility audits",
      "System & product architecture blueprints",
      "Pragmatic MVP scoping & planning",
      "Technology stack selection & trade-off analysis",
      "Phased engineering roadmaps",
      "Fractional technical leadership & advisory",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail RCA SaaS",
      summary:
        "Structured architecture planning and technical roadmapping translating retail business requirements into a deployed production SaaS platform.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Clarity before code, controlled development scope, and confident engineering decisions aligned with business outcomes.",
    contextualCta: "Need architectural clarity before building? Book a strategy call.",
    serviceSlug: "technical-consulting",
  },
  {
    id: "project-gallery",
    number: "06",
    slug: "projects",
    name: "Project Showcase Gallery",
    shortName: "Projects",
    tagline: "Selected systems engineered for real operational and business value.",
    wing: "Atrium · Case Studies",
    businessProblems: [
      "Evaluating whether an engineer can ship complete, real-world systems",
      "Seeing how business requirements translate into concrete architecture",
    ],
    engineeringApproach:
      "Every engagement is documented from the business problem through system architecture, stack selection, and implementation details.",
    solutions: [
      "Nirvriksh Retail RCA SaaS (React, Django, PostgreSQL, REST API) — Live at rca.nirvriksh.com",
    ],
    projectEvidence: {
      title: "Nirvriksh Retail RCA SaaS",
      summary: "Live retail management SaaS platform accessible at rca.nirvriksh.com.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "Verifiable engineering depth across AI workflows, multi-tenant SaaS products, and enterprise infrastructure.",
    contextualCta: "Want to build a system like these? Let's discuss your requirements.",
  },
  {
    id: "consultation-lounge",
    number: "07",
    slug: "work-with-me",
    name: "Collaboration & Consultation Lounge",
    shortName: "Consult",
    tagline: "Structured discovery, transparent execution, and direct partnership.",
    wing: "Executive Suite · Engagement",
    businessProblems: [
      "Uncertainty around how to start, scope, and budget a technical engagement",
      "Need for a dependable partner from discovery through production launch",
    ],
    engineeringApproach:
      "A clear 5-step engagement model—Discovery, Strategy & Architecture, Development, Testing & Deployment, and Growth & Optimization—with direct Cal.com scheduling and structured project scoping.",
    solutions: [
      "AI product development",
      "SaaS application development",
      "Full-stack engineering",
      "Cloud & DevOps consulting",
      "Technical architecture reviews",
      "Product engineering consulting",
    ],
    projectEvidence: {
      title: "Direct Strategy Call & Project Inquiry",
      summary: "Book a 1-on-1 SaaS, AI & ERP Strategy Call or submit your project brief directly.",
      slug: "nirvriksh-retail-saas",
    },
    businessOutcome:
      "A clear, actionable technical path forward from your very first discovery conversation.",
    contextualCta: "Let's Build Something That Scales.",
  },
]

export interface ServiceItem {
  slug: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  businessProblems: string[]
  deliverables: string[]
  technologies: string[]
  idealFor: string[]
  ctaHeadline: string
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    shortTitle: "AI Engineering",
    tagline: "Production AI systems, LLM integrations, and intelligent automation.",
    description:
      "Design and engineer reliable AI-powered products, stateful agent workflows, and Retrieval-Augmented Generation (RAG) systems integrated cleanly into your existing software.",
    businessProblems: [
      "Manual, repetitive operational workflows consuming team capacity",
      "Unstructured knowledge trapped across documents, tickets, and databases",
      "AI prototypes that hallucinate or break when exposed to real users",
    ],
    deliverables: [
      "AI-powered product development",
      "LLM integrations & structured tool calling",
      "AI agents & asynchronous workflows",
      "Retrieval-Augmented Generation (RAG) applications",
      "Business process automation pipelines",
      "Intelligent internal & customer-facing tools",
    ],
    technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "OpenAI & Claude APIs", "Celery", "Vector Databases", "AWS"],
    idealFor: ["SaaS teams adding AI capabilities", "Startups building AI-native products", "Businesses automating manual workflows"],
    ctaHeadline: "Have an AI product idea? Let's explore how to build it.",
  },
  {
    slug: "saas-product-development",
    title: "SaaS & Product Development",
    shortTitle: "SaaS & Product",
    tagline: "End-to-end SaaS architecture, MVP engineering, and scalable backends.",
    description:
      "Take your SaaS concept from initial scoping and database modeling to a multi-tenant, production-ready application engineered for maintainability and growth.",
    businessProblems: [
      "Slow MVP timelines delaying market validation",
      "Brittle early architecture creating technical debt",
      "Disconnected frontend, backend, and billing workflows",
    ],
    deliverables: [
      "SaaS application development",
      "Rapid MVP engineering",
      "Multi-tenant product architecture",
      "Backend systems & business logic",
      "RESTful API development",
      "PostgreSQL database architecture",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Python", "Django", "FastAPI", "PostgreSQL", "Docker"],
    idealFor: ["Startup founders launching an MVP", "SaaS founders scaling or refactoring", "Growing businesses digitizing operations"],
    ctaHeadline: "Planning a SaaS product? Let's architect it properly.",
  },
  {
    slug: "full-stack-engineering",
    title: "Full-Stack Engineering",
    shortTitle: "Full-Stack",
    tagline: "Modern web interfaces paired with high-performance Python & Node backends.",
    description:
      "Build cohesive, responsive web applications with clean separation of concerns, type-safe APIs, and production-grade database design.",
    businessProblems: [
      "Sluggish or inconsistent user interfaces",
      "Tightly coupled codebases that are hard to test or extend",
      "Unreliable third-party API integrations",
    ],
    deliverables: [
      "React & Next.js frontend applications",
      "TypeScript architecture & component systems",
      "Python backends with FastAPI & Django",
      "Node.js services & API gateways",
      "PostgreSQL data modeling & query optimization",
      "Third-party API & webhook integrations",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Python", "FastAPI", "Django", "Node.js", "PostgreSQL"],
    idealFor: ["Product teams needing senior full-stack velocity", "Companies modernizing legacy web apps"],
    ctaHeadline: "Need senior full-stack execution? Let's talk.",
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    tagline: "Reliable deployments, containerization, CI/CD, and observability.",
    description:
      "Eliminate deployment fragility with containerized workloads, automated CI/CD pipelines, infrastructure-as-code, and production monitoring.",
    businessProblems: [
      "Manual, error-prone deployment processes",
      "Infrastructure complexity slowing down feature releases",
      "Limited visibility into production bottlenecks",
    ],
    deliverables: [
      "Cloud architecture design",
      "Docker containerization",
      "CI/CD pipeline automation",
      "Deployment automation & rollbacks",
      "Infrastructure optimization",
      "Monitoring & observability setup",
    ],
    technologies: ["Docker", "Kubernetes", "Terraform", "AWS", "GitHub Actions", "PostgreSQL", "Redis"],
    idealFor: ["Teams preparing for production launch", "Growing SaaS apps needing reliability & scale"],
    ctaHeadline: "Want reliable, automated deployments? Let's audit your setup.",
  },
  {
    slug: "technical-consulting",
    title: "Technical Consulting",
    shortTitle: "Technical Consulting",
    tagline: "Technical discovery, architecture reviews, and fractional leadership.",
    description:
      "Make confident technology decisions before writing expensive code. Get structured architecture blueprints, stack guidance, and hands-on technical leadership.",
    businessProblems: [
      "Uncertainty around stack choices and build-vs-buy decisions",
      "Scope creep and unclear engineering milestones",
      "Lack of senior architectural oversight for growing teams",
    ],
    deliverables: [
      "Technical discovery & feasibility assessment",
      "Architecture & codebase reviews",
      "Engineering roadmaps & milestone planning",
      "Technology strategy & stack selection",
      "Fractional technical leadership",
    ],
    technologies: ["System Architecture", "AI Strategy", "SaaS Modeling", "Cloud Cost & Scale Analysis"],
    idealFor: ["Non-technical or semi-technical founders", "Enterprise technology teams", "EdTech & SaaS leadership"],
    ctaHeadline: "Need architectural clarity before committing budget? Book a call.",
  },
]

export interface ProjectCaseStudy {
  slug: string
  title: string
  category: string
  tagline: string
  liveUrl?: string
  image: string
  overview: string
  businessContext: string
  businessProblem: string
  objectives: string[]
  solutionArchitecture: string[]
  architectureLayers: {
    layer: string
    component: string
    detail: string
  }[]
  stack: string[]
  contribution: string
  implementationDetails: string[]
  verifiedOutcomes: string[]
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "nirvriksh-retail-saas",
    title: "Nirvriksh Retail RCA SaaS",
    category: "Deployed SaaS Platform",
    tagline: "Full-stack retail management SaaS for clothing business operations.",
    liveUrl: "https://rca.nirvriksh.com",
    image: "/inventory-management-dashboard.png",
    overview:
      "A deployed, high-performance retail management SaaS platform built for clothing business owners to unify inventory tracking, billing generation, and real-time sales reporting.",
    businessContext:
      "Retail clothing businesses often rely on fragmented spreadsheets or disconnected desktop billing tools, making real-time stock visibility and multi-counter reporting difficult.",
    businessProblem:
      "Store owners lacked a unified, responsive web system to track garment inventory accurately, generate fast customer bills, and inspect real-time sales performance from anywhere.",
    objectives: [
      "Deliver a fast, intuitive interface for daily retail billing and inventory operations",
      "Ensure strict data consistency across stock updates, invoices, and sales summaries",
      "Architect a maintainable multi-component SaaS foundation ready for ongoing feature expansion",
    ],
    solutionArchitecture: [
      "Decoupled React frontend communicating over structured REST APIs",
      "Django backend encapsulating business rules for inventory, billing, and reporting",
      "PostgreSQL relational database ensuring transactional integrity on stock and invoice records",
    ],
    architectureLayers: [
      { layer: "Client Interface", component: "React Web Application", detail: "Responsive billing, inventory & reporting workflows" },
      { layer: "API & Domain Layer", component: "Django REST Framework", detail: "Validated endpoints, auth & business logic" },
      { layer: "Data Persistence", component: "PostgreSQL", detail: "Normalized relational schema for SKUs, invoices & sales" },
    ],
    stack: ["React", "Django", "PostgreSQL", "REST API"],
    contribution:
      "End-to-end product architecture, backend API engineering, database modeling, and frontend application development.",
    implementationDetails: [
      "Modeled clothing inventory SKUs, billing line items, and sales ledger tables in PostgreSQL with transactional safety.",
      "Built RESTful API endpoints in Django for inventory updates, invoice generation, and real-time sales aggregation.",
      "Engineered a responsive React dashboard tailored for rapid daily retail workflows.",
    ],
    verifiedOutcomes: [
      "Successfully deployed live production SaaS platform at rca.nirvriksh.com",
      "Unified inventory tracking, billing generation, and real-time sales reporting in a single system",
    ],
  },
]

export const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Discovery",
    summary: "Understand the business problem, goals, requirements, and constraints.",
    details:
      "We align on your core business objective, user workflows, technical constraints, and success criteria before committing to a build.",
  },
  {
    step: "02",
    title: "Strategy & Architecture",
    summary: "Define the technical approach, architecture, scope, and milestones.",
    details:
      "You receive a clear system blueprint, database and API design, stack rationale, and milestone-based execution roadmap.",
  },
  {
    step: "03",
    title: "Development",
    summary: "Build and iterate on the product with regular communication.",
    details:
      "Clean, modular engineering across AI pipelines, Python/Node backends, and React/Next.js frontends with transparent progress updates.",
  },
  {
    step: "04",
    title: "Testing & Deployment",
    summary: "Validate the solution, improve reliability, and deploy.",
    details:
      "End-to-end validation, containerization, CI/CD automation, and production cloud rollout with monitoring in place.",
  },
  {
    step: "05",
    title: "Growth & Optimization",
    summary: "Monitor, maintain, and continuously improve the product.",
    details:
      "Ongoing performance tuning, feature iteration, and architectural scaling as your user base and business needs evolve.",
  },
]
