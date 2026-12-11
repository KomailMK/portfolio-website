"use client";
import React, { type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import TechText from "./TechText";

interface TimelineEntry {
  readonly period: string;
  readonly type: string;
  readonly title: string;
  readonly organization: string;
  readonly points?: readonly string[];
  readonly copy?: string;
}

const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    period: "Jun 2026 — Present",
    type: "EXPERIENCE / 01",
    title: "Software Engineer",
    organization: "Khyber College of Dentistry",
    points: [
      "Building software for clinical workflows, patient data management, and hospital operations.",
      "Working with healthcare teams on secure, scalable web applications.",
      "Optimizing system architecture for availability and low-latency performance.",
    ],
  },
  {
    period: "Nov 2025 — Nov 2026",
    type: "EXPERIENCE / 02",
    title: "Full Stack Developer",
    organization: "University of Engineering & Technology (UET) Mardan",
    points: [
      "Led the redesign and full-stack development of the official university web portal.",
      "The portal won a university-wide web design competition.",
      "Moved the platform from a static prototype to a responsive, database-driven application.",
    ],
  },
  {
    period: "Dec 2024 — May 2025",
    type: "EXPERIENCE / 03",
    title: "AI & Data Science Intern",
    organization: "AI and Data Science Career Launchpad Program",
    points: [
      "Engineered predictive healthcare solutions, including anemia detection and heart disease prediction.",
      "Built end-to-end machine learning pipelines with Python, Pandas, and Scikit-Learn.",
      "Contributed to research tasks, technical reports, and presentations.",
    ],
  },
  {
    period: "2026",
    type: "RESEARCH / RECOGNITION",
    title: "Undergraduate Research Support grant",
    organization: "DOST Peshawar",
    copy: "Provincial support for the Real-Time Crime & Incident Detection research project.",
  },
  {
    period: "Jun 2026",
    type: "EDUCATION / 04",
    title: "Bachelor of Science in Computer Science",
    organization: "Data Science track · University of Engineering & Technology (UET) Mardan",
  },
  {
    period: "Jul 2022",
    type: "EDUCATION / 05",
    title: "FSc / High School in Computer Science",
    organization: "Capital Degree College",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label" data-build="type">
      <span className="label-dot" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export default function RecordSection() {
  return (
    <section className="section record-section" id="record" aria-labelledby="record-heading">
      <div className="section-heading-row">
        <div className="section-heading-main">
          <SectionLabel>THE RECORD</SectionLabel>
          <h2 className="section-heading section-heading-tech" id="record-heading" data-build="type">
            <span className="sr-only">Built over time.</span>
            <TechText
              text="Built over time."
              textTransform="uppercase"
              fontWeight={400}
              fontSize={110}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
              fontFamily=""
              letterSpacing={-0.03}
              color="#efeeeb"
              accentColor="#ff3b2f"
              reach={180}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.5}
              speed={1}
              bounce={0.4}
              selection
              labels
              align="left"
              draggable
              sweep
            />
          </h2>
          <p className="section-lede" data-build="type">
            Experience, research, and education: one step at a time.
          </p>
        </div>
        <span className="record-mark" data-build="pop" aria-hidden="true">
          <Sparkles size={24} strokeWidth={1.2} />
        </span>
      </div>
      <div className="timeline">
        {TIMELINE_ENTRIES.map((entry) => (
          <article className="timeline-entry" key={entry.title}>
            <div className="timeline-date" data-build="type">{entry.period}</div>
            <span className="timeline-node" data-build="pop" aria-hidden="true" />
            <div className="timeline-content">
              <span className="timeline-type" data-build="type">{entry.type}</span>
              <h3 data-build="type">{entry.title}</h3>
              <p className="timeline-organization" data-build="type">{entry.organization}</p>
              {entry.points && (
                <ul className="timeline-points">
                  {entry.points.map((detail) => (
                    <li key={detail} data-build="type">{detail}</li>
                  ))}
                </ul>
              )}
              {entry.copy && (
                <p className="timeline-copy" data-build="type">{entry.copy}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
