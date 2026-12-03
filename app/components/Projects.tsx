"use client";

import { useState, useEffect } from "react";
import AnimateIn from "./AnimateIn";

const projects = [
  {
    id: "closetrack",
    label: "Side Project",
    featured: true,
    title: "Closetrack",
    tagline: "Built an AI-directed product for BC notaries. Started with a Gmail-monitoring follow-up agent, then grew into a full second workflow with real payments infrastructure.\n\nRan customer discovery first. Found a real gap: notaries tracking 15 to 40 active files manually across scattered email threads. Directed the AI-assisted build with Claude Code, defining behavior rules myself, including a hard line against false-positive follow-ups, and reviewing every output.\n\nLater expanded into notarial services with a full billing feature: itemized Stripe invoicing, dual payment paths, an append-only audit trail, and a reconciliation dashboard with automated exceptions detection. Found and fixed real production bugs through live testing.\n\nEnd-to-end ownership: discovery, requirements, technical direction, iteration.",
    tech: ["Agent-as-a-Service", "AI", "Gmail OAuth", "Supabase", "React", "Vite", "Stripe", "Billing & Invoicing", "Customer Discovery", "0 to 1 Product"],
    liveUrl: "https://notary-rosy.vercel.app",
    summary:
      "The problem was not that notaries did not know what to do. It was that they had no time to do it.",
    sections: [
      {
        heading: "The Problem",
        body: "Independent notaries in BC manage 15 to 40 active closing files simultaneously. Tracking outstanding documents - signed deeds, title transfers, mortgage discharges - was manual, scattered across email threads, and easy to miss. There was no system keeping them on top of what needed to come back before a closing could complete.",
      },
      {
        heading: "Customer Discovery",
        body: "Started with discovery interviews with practicing notaries to validate the gap. Confirmed that follow-up tracking was a real pain point consuming significant time and causing stress during busy periods. Used those interviews to define the core workflow before the build.",
      },
      {
        heading: "What I Built",
        body: "An AI agent that monitors Gmail via OAuth, matches incoming emails to open closing files, generates contextual follow-up messages based on what's outstanding, and sends emails automatically from the notary's own account. Built with React, Vite, Supabase, and an AI model for email classification and message generation.",
      },
      {
        heading: "Outcome",
        body: "Shipped from customer discovery to live deployment in two weeks. The project demonstrates end-to-end product thinking: starting with real user pain, validating the problem before building, making technical architecture decisions, and deploying a working product.",
      },
    ],
  },
  {
    id: "careconnect",
    label: "PHSA",
    featured: false,
    title: "CareConnect",
    tagline: "BC's provincial clinical information system, serving clinicians across all health authorities. Owned roadmap contributions, vendor relationships for EMR integrations, SaaS configuration, and cross-system release delivery at scale. Managed 3+ years of iterative delivery on a platform touching clinical care for millions of BC residents.",
    tech: ["Roadmap Ownership", "Requirements Documentation", "Enterprise SaaS", "Digital Health", "EMR Integration", "Stakeholder Management", "Vendor Management"],
    summary:
      "Led product strategy and delivery for CareConnect, BC's provincial clinical information system. Clinicians across all health authorities use it as their single, secure point of access to patient health data regardless of where in the province that care was delivered.",
    sections: [
      {
        heading: "The Problem",
        body: "Clinicians across BC health authorities had no single view of a patient's health records. Each health authority held its own data in disconnected systems, forcing clinicians to chase records across platforms during time-sensitive care decisions.",
      },
      {
        heading: "What I Did",
        body: "Led product strategy and delivery for CareConnect, BC's provincial clinical information system. Worked across clinical, operational, and technical stakeholder groups to translate complex workflows into prioritized product improvements and coordinated cross-system releases.",
      },
      {
        heading: "Key Decisions",
        body: "Prioritized data consistency and integration reliability over new feature velocity. Coordinated release sequencing carefully across interconnected health authority systems to avoid cascading failures. Reduced manual coordination overhead by 30% through clearer requirements and stakeholder alignment processes.",
      },
      {
        heading: "What I Learned",
        body: "Enterprise integration products live or die on trust. When data is inconsistent or a sync breaks, clinical workflows break with it. That gave me a ground-level understanding of why reliable data flow across systems is non-negotiable at scale.",
      },
    ],
  },
  {
    id: "checkingin",
    label: "CheckingIn",
    featured: false,
    title: "Intake and Onboarding Workflows",
    tagline: "Led discovery, requirements, and delivery for intake and onboarding workflows across CheckingIn's mobile app and web platform. Wrote 300+ user stories and 20+ PRDs from scratch, established the first formal PM process for the team, and shipped across 5 platform modules. Built and validated Figma prototypes directly with stakeholders before engineering handoff.",
    tech: ["Mobile App", "Web Platform", "User Research", "Prototyping", "Conversion Optimization", "Figma", "PRD", "User Stories", "Backlog Management"],
    summary:
      "CheckingIn is a mobile and web platform serving Indigenous communities, combining a culture app with a care navigation tool supporting detox, treatment, and aftercare pathways. I drove roadmap priorities using customer interviews and usage data, building prototypes directly to validate solutions before engineering handoff.",
    images: [
      { src: "/checkingin2.png", caption: "Treatment Intake & Facility Matching Workflow" },
      { src: "/checkingin1.png", caption: "Culture is Healing - Client-Facing Mobile App" },
    ],
    sections: [
      {
        heading: "The Product",
        body: "CheckingIn delivers two interconnected products: a culture app that supports language learning, teachings, and community connection, and a care navigation platform that guides members through intake, referral, treatment, and aftercare. Both ship across mobile and web, and the products are customized for each Indigenous nation.",
      },
      {
        heading: "The Problem",
        body: "Organizations trialing the platform were hitting friction early. Onboarding steps didn't map to how their teams actually worked, and intake workflows had unnecessary steps that slowed adoption. Drop-off was happening before users reached the core value of the product.",
      },
      {
        heading: "What I Did",
        body: "Led discovery and delivery for operational workflows across intake, referral, and onboarding. Used customer interviews and usage data to identify where friction was highest, then built prototypes directly to validate solutions before engineering got involved. Managed backlog, sprint planning, stakeholder demos, and release execution across a distributed team.",
      },
      {
        heading: "Outcome",
        body: "Building prototypes myself rather than describing requirements in documents changed the quality of feedback I got from users and stakeholders. When people can click through something real, they give specific, actionable input. It also gave engineering a much clearer picture of what done looked like before a line of production code was written, reducing rework by roughly 25%.",
      },
    ],
  },
  {
    id: "crm",
    label: "Side Project",
    featured: true,
    title: "Simple CRM",
    tagline: "Built a functional CRM from scratch using Next.js, Prisma, Supabase, and TypeScript as a hands-on way to stay sharp on full-stack product development and understand what engineers are building when I write requirements.",
    tech: ["Next.js", "Prisma", "Supabase", "TypeScript"],
    liveUrl: "https://simple-crm-pearl.vercel.app/",
    summary: "",
    sections: [
      {
        heading: "The Problem",
        body: "My cousin runs a small business and could not justify paying for a full CRM tool. Contacts lived in a spreadsheet, follow-ups were tracked in a notes app, and tasks were forgotten entirely. I decided to build something lightweight they could actually use. Dashboard, contacts, companies, and a task manager with priorities and due dates. No bloat, just the core of what a small team needs to manage relationships.",
      },
      {
        heading: "What I Built",
        body: "A full-stack CRM with a pipeline dashboard, contacts linked to companies, tag-based segmentation, task management with priority levels, and user authentication with row-level permissions. Built with Next.js, Prisma ORM, and Supabase. Every feature was driven by a real workflow question: what does someone actually need to track a relationship and never miss a follow-up?",
      },
      {
        heading: "Key Decisions",
        body: "I built user authentication with row-level permissions so each user only sees their own data. I kept the data structure simple and intentional: contacts linked to companies, activities tied to contacts, tasks assigned to owners. Every field had a clear purpose. That discipline kept the UI clean and the product usable for someone with no technical background.",
      },
      {
        heading: "What I Learned",
        body: "Building something real rather than just describing it changes how you think about the problem. I now understand what it actually takes to keep relationship data clean and consistent, and why that gets exponentially harder when you try to sync it across multiple systems. That is exactly the problem Riva solves.",
      },
    ],
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setExpanded(hash);
  }, []);

  return (
    <section id="projects" className="pt-10 pb-16 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-[#4F6EF7]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[#4F6EF7]">
            Projects &amp; Work
          </span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-[#0F172A] mb-3">
          Selected Work
        </h2>
        <p className="text-[#64748B] mb-8 text-lg">
          Case studies from enterprise platforms and side projects.
        </p>

        <div className="space-y-3">
          {projects.map((project, index) => (
            <AnimateIn key={project.id} delay={index * 100}>
            <div
              id={project.id}
              className={`hover-lift border rounded-2xl overflow-hidden transition-[border-color,box-shadow] duration-300 ${
                expanded === project.id
                  ? "border-[#4F6EF7] shadow-lg shadow-[#4F6EF7]/10"
                  : "border-[#E2E8F0] hover:border-[#C7D2FE] hover:shadow-md"
              }`}
            >
              <button
                onClick={(e) => {
                  const isExpanding = expanded !== project.id;
                  const card = e.currentTarget.parentElement as HTMLElement;
                  e.currentTarget.blur();
                  setExpanded(expanded === project.id ? null : project.id);
                  if (isExpanding) {
                    requestAnimationFrame(() => {
                      const rect = card.getBoundingClientRect();
                      const NAV = 72;
                      if (rect.top < NAV) {
                        document.documentElement.style.scrollBehavior = "auto";
                        window.scrollTo(0, window.scrollY + rect.top - NAV);
                        document.documentElement.style.scrollBehavior = "";
                      }
                    });
                  }
                }}
                className="press-scale-lg w-full text-left p-7 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        project.featured
                          ? "text-[#4F6EF7] bg-[#EEF2FF] border border-[#C7D2FE]"
                          : "text-[#64748B] bg-[#F1F5F9] border border-[#E2E8F0]"
                      }`}>
                        {project.label}
                      </span>
                      {project.featured && (
                        <span className="text-xs font-semibold text-[#059669] bg-[#D1FAE5] border border-[#A7F3D0] px-3 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                      {project.title}
                    </h3>
                    {project.tagline.split("\n\n").map((para, i) => (
                      <p key={i} className="text-sm text-[#64748B] leading-relaxed mt-2 first:mt-0">
                        {para}
                      </p>
                    ))}
                  </div>
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className={`w-8 h-8 flex items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ${
                        expanded === project.id
                          ? "border-[#4F6EF7] bg-[#4F6EF7] text-white rotate-180"
                          : "border-[#E2E8F0] text-[#94A3B8]"
                      }`}
                    >
                      <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                        <path
                          d="M1 1l5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium text-[#4F6EF7] bg-[#EEF2FF] px-3 py-1.5 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {"liveUrl" in project && project.liveUrl && (
                  <div className="mt-3 flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-lift press-scale inline-block text-xs font-medium text-[#64748B] border border-[#E2E8F0] px-3 py-1.5 rounded-lg hover:border-[#4F6EF7] hover:text-[#4F6EF7] transition-colors duration-200"
                    >
                      View Live ↗
                    </a>
                  </div>
                )}
              </button>

              {expanded === project.id && (
                <div className="border-t border-[#EEF2FF] px-7 py-8 bg-[#F8FAFC]">
                  {project.summary && (
                  <p className="text-[#1E293B] mb-10 text-base leading-relaxed font-medium border-l-4 border-[#4F6EF7] pl-4 bg-[#EEF2FF]/50 py-3 pr-4 rounded-r-xl">
                    {project.summary}
                  </p>
                  )}
                  {project.id === "closetrack" && (
                    <div className="-mx-7 mb-10">
                      <img
                        src="/closetrack.gif"
                        alt="Closetrack agent demo"
                        className="w-full max-h-[600px] object-contain rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
                      />
                    </div>
                  )}
                  {project.id === "careconnect" && (
                    <div className="-mx-7 mb-10">
                      <img
                        src="/cc.png"
                        alt="CareConnect screenshot"
                        className="w-full rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
                      />
                      <p className="mt-2 mb-4 text-xs text-[#94A3B8] text-center px-4">Community Documents view showing cross-system data aggregation across BC health authorities</p>
                    </div>
                  )}
                  {project.id === "crm" && (
                    <div className="-mx-7 mb-10">
                      <img
                        src="/crm1.gif"
                        alt="Simple CRM walkthrough"
                        className="w-full rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
                      />
                    </div>
                  )}
                  {"images" in project && project.images && (
                    <div className="-mx-7 grid grid-cols-1 md:grid-cols-2 gap-px mb-10">
                      {project.images.map((img) => (
                        <div key={img.src}>
                          <img
                            src={img.src}
                            alt={img.caption}
                            className="w-full min-h-[300px] object-contain bg-[#F1F5F9] outline outline-1 -outline-offset-1 outline-black/10"
                          />
                          <p className="mt-2 mb-4 text-xs text-[#94A3B8] text-center px-4">{img.caption}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-8">
                    {project.sections.map((section) => (
                      <div key={section.heading} className="bg-white border border-[#E2E8F0] rounded-xl p-5">
                        <h4 className="text-xs font-bold text-[#4F6EF7] mb-3 uppercase tracking-widest">
                          {section.heading}
                        </h4>
                        <p className="text-[#475569] leading-relaxed text-sm">
                          {section.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
