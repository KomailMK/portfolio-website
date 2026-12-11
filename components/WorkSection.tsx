"use client";
import React, { memo, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import TechText from "./TechText";

interface ProjectLink {
  readonly label: string;
  readonly url: string;
}

interface Project {
  readonly index: string;
  readonly title: string;
  readonly category: string;
  readonly date: string;
  readonly description: readonly string[];
  readonly stack: readonly string[];
  readonly link?: ProjectLink;
  readonly titleLink?: string;
}

const PROJECTS: readonly Project[] = [
  {
    index: "01",
    title: "Federated Vision-Language Models for 3D Brain Tumor Segmentation",
    category: "Research · Medical imaging",
    date: "2026",
    description: [
      "Designed a privacy-preserving 3D medical imaging pipeline across heterogeneous clinical institutions.",
      "Applied deep learning, federated learning, and vision-language models.",
      "Co-authored a manuscript evaluating model accuracy and robustness; it is under academic peer review.",
    ],
    stack: ["Deep Learning", "Federated Learning", "Vision-Language Models"],
    link: {
      label: "Research Manuscript [Under Review]",
      url: "#contact",
    },
  },
  {
    index: "02",
    title: "Real-Time Crime & Incident Detection Using AI",
    category: "Research · Computer vision",
    date: "Jan 2026 — Jun 2026",
    description: [
      "Built a computer vision system to detect weapons and fire or smoke in live CCTV feeds.",
      "Used custom-trained YOLOv8 models for real-time threat detection.",
      "Received a provincial Undergraduate Research Support grant from DOST Peshawar; the research paper is under review.",
    ],
    stack: ["YOLOv8", "Computer Vision", "CCTV"],
    link: {
      label: "DOST Grant Report",
      url: "#contact",
    },
  },
  {
    index: "03",
    title: "Student GPA Prediction System",
    titleLink: "https://predictmygpa.pythonanywhere.com/",
    category: "Academic ML · Predictive modeling",
    date: "2026",
    description: [
      "Engineered an end-to-end machine learning web application predicting semester GPA with 97.6% R² accuracy on unseen records.",
      "Trained a scikit-learn Random Forest regression pipeline evaluating attendance, study hours, prior CGPA, and quiz scores.",
      "Built a Flask backend with MySQL persistence, SHA-256 credential hashing, and 6-digit SMTP email verification.",
    ],
    stack: ["Python", "Flask", "scikit-learn", "MySQL", "Random Forest"],
    link: {
      label: "Prediction Pipeline Spec",
      url: "https://github.com/KomailMK/Student_GPA_Predictions",
    },
  },
  {
    index: "04",
    title: "Linkora: Branded QR Code Studio",
    titleLink: "https://linkora-qr-studio.vercel.app/",
    category: "Web application · Serverless full stack",
    date: "2026",
    description: [
      "Engineered a serverless web studio for designing, customizing, and generating high-resolution branded QR codes and link cards.",
      "Implemented passwordless authentication with 6-digit Email OTPs and WebAuthn biometric passkeys powered by Supabase.",
      "Architected Row Level Security (RLS) policies, cloud design history, and client-side canvas PNG rendering.",
    ],
    stack: ["JavaScript", "Supabase", "Passkeys (WebAuthn)", "PostgreSQL", "Vercel"],
    link: {
      label: "Studio Architecture & Spec",
      url: "https://github.com/KomailMK/QR-Code-Generator-linkora",
    },
  },
  {
    index: "05",
    title: "AI-Based Anemia Detection Application",
    titleLink: "https://newany.pythonanywhere.com/",
    category: "Healthcare · Applied AI",
    date: "Apr 2025 — Nov 2026",
    description: [
      "Co-developed a diagnostic web app combining clinical test data with RGB pixel analysis of ocular images.",
      "Built a real-time prediction pipeline with Flask and optimized ONNX models.",
      "Focused on low-latency diagnostic inference for end users.",
    ],
    stack: ["Flask", "ONNX", "Python"],
    link: {
      label: "Diagnostic Pipeline Spec",
      url: "https://github.com/KomailMK/anemia-detection-using-machine-learning",
    },
  },
  {
    index: "06",
    title: "Multilingual RAG Application",
    titleLink: "https://hajj-chatbot-murex.vercel.app/",
    category: "Independent project · Applied AI",
    date: "2026",
    description: [
      "Independently engineered a multilingual retrieval-augmented generation system.",
      "Used LLMs, LangChain, and FastAPI.",
      "Built the system to deliver accurate, context-aware AI interactions.",
    ],
    stack: ["LLMs", "LangChain", "FastAPI"],
    link: {
      label: "RAG Architecture",
      url: "https://github.com/KomailMK/Multilingual-Hajj-Umrah-RAG-Chatbot",
    },
  },
  {
    index: "07",
    title: "Property Hub Pakistan",
    titleLink: "https://zameensalekpk.vercel.app/",
    category: "Independent project · Full stack",
    date: "2026",
    description: [
      "Developed a full-stack real estate marketplace.",
      "Integrated MySQL for data storage.",
      "Implemented OTP authentication.",
    ],
    stack: ["MySQL", "OTP Authentication", "Full Stack"],
    link: {
      label: "Platform Case Study",
      url: "https://zameensalekpk.vercel.app/",
    },
  },
];

const TOTAL_PROJECTS_LABEL = String(PROJECTS.length).padStart(2, "0");

const WORK_METRICS = [
  { value: "04", label: "research entries" },
  { value: "03", label: "professional roles" },
] as const;

const EXTERNAL_LINK_ATTRS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

const LINK_PREFIX_SLASH = (
  <span className="text-[#ff3b2f] select-none font-bold group-hover:translate-x-0.5 transition-transform">
    //
  </span>
);

const LINK_ARROW_ICON = (
  <ArrowUpRight className="w-3 h-3 text-[#ff3b2f] opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
);

const TECH_TEXT_PROPS = {
  text: "Work that ships.",
  textTransform: "uppercase",
  fontWeight: 400,
  fontSize: 110,
  reveal: "letter",
  dashLength: 4,
  dashGap: 2,
  specks: 15,
  intro: "none",
  introDuration: 2,
  clickKick: true,
  guides: false,
  fontFamily: "",
  letterSpacing: -0.03,
  color: "#efeeeb",
  accentColor: "#ff3b2f",
  reach: 180,
  softness: 0.7,
  lineStyle: "dashed",
  strokeWidth: 1.5,
  speed: 1,
  bounce: 0.4,
  selection: true,
  labels: true,
  align: "left",
  draggable: true,
  sweep: true,
} as const;

const SectionLabel = memo(function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label" data-build="type">
      <span className="label-dot" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
});

const WorkSection = memo(function WorkSection() {
  return (
    <section className="section work-section" id="work" aria-labelledby="work-heading">
      <div className="section-heading-row">
        <div className="section-heading-main">
          <SectionLabel>SELECTED WORK</SectionLabel>
          <h2 className="section-heading section-heading-tech" id="work-heading" data-build="type">
            <span className="sr-only">{TECH_TEXT_PROPS.text}</span>
            <TechText {...TECH_TEXT_PROPS} />
          </h2>
          <p className="section-lede" data-build="type">
            Research and products built across healthcare, applied AI, and full-stack
            engineering.
          </p>
        </div>
        <div className="work-metrics" aria-label="Resume highlights">
          {WORK_METRICS.map((metric) => (
            <div className="work-metric" key={metric.label} data-build="type">
              <span>{metric.value}</span>
              <small>{metric.label}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="project-list">
        {PROJECTS.map((project) => {
          const isExternalLink = project.link ? project.link.url.startsWith("http") : false;
          return (
            <article className="project-card" key={project.index}>
              <div className="project-topline">
                <span className="project-index" data-build="type">
                  {project.index} / {TOTAL_PROJECTS_LABEL}
                </span>
                <span className="project-date" data-build="type">{project.date}</span>
              </div>
              <div className="project-content">
                <div className="project-title-wrap">
                  <p className="project-category" data-build="type">{project.category}</p>
                  <h3 data-build="type">
                    {project.titleLink ? (
                      <a
                        href={project.titleLink}
                        {...EXTERNAL_LINK_ATTRS}
                        className="hover:text-[#ff3b2f] transition-colors"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  {project.link && (
                    <div className="mt-4" data-build="pop">
                      <a
                        href={project.link.url}
                        {...(isExternalLink ? EXTERNAL_LINK_ATTRS : undefined)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-zinc-300 hover:text-white bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 hover:border-[#ff3b2f]/60 rounded-[2px] transition-all duration-200 group shadow-sm"
                      >
                        {LINK_PREFIX_SLASH}
                        <span>{project.link.label}</span>
                        {LINK_ARROW_ICON}
                      </a>
                    </div>
                  )}
                </div>
                <div className="project-detail">
                  <ul>
                    {project.description.map((item) => (
                      <li key={item} data-build="type">{item}</li>
                    ))}
                  </ul>
                  <div className="project-bottom">
                    <div className="chip-list" data-build="pop" aria-label={`${project.title} technologies`}>
                      {project.stack.map((item) => (
                        <span className="tech-chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="section-footnote" data-build="type">
        Project descriptions and research milestones are drawn from verified academic and clinical work.
      </p>
    </section>
  );
});

export default WorkSection;
