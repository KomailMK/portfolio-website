"use client";

import React, { memo, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import TechText from "./TechText";
import CrystalizedBall from "./CrystalizedBall";

const CONTACT_EMAIL = "komikhalils091@gmail.com";
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
const LINKEDIN_URL = "https://linkedin.com/in/get-in-touch-with-komail-ahmad";
const MOBILE_UA_REGEX = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

const CONTACT_HEADING_LINES = ["Let's make", "something matter."] as const;

const TECH_TEXT_BASE_PROPS = {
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

const CRYSTALIZED_BALL_STYLE: CSSProperties = {
  width: "100%",
  height: "100%",
  position: "relative",
  overflow: "hidden",
};

const CRYSTALIZED_BALL_PROPS = {
  preset: "plasma",
  color: "#F25BD0",
  size: 0.62,
  crackle: 0.85,
  fill: 0.5,
  interactive: true,
  hoverStrength: 0.9,
  strands: 6,
  flares: 0.5,
  glow: 0.8,
  sparks: 0.7,
  particleCount: 15000,
  motion: "rise",
  particleShape: "round",
  depth: 0.6,
  sway: 0.5,
  twinkle: 0.5,
  haze: 0.8,
  dustSpeed: 1.65,
  speed: 1,
  intro: true,
  style: CRYSTALIZED_BALL_STYLE,
} as const;

const FOOTER_NOTE_STYLE: CSSProperties = {
  fontSize: "10px",
  lineHeight: "1.5",
};

function handleEmailClick(e: MouseEvent<HTMLAnchorElement>) {
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) {
    return;
  }
  const isMobile =
    typeof navigator !== "undefined" && MOBILE_UA_REGEX.test(navigator.userAgent);
  if (!isMobile) {
    e.preventDefault();
    window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
  }
}

const SectionLabel = memo(function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label" data-build="type">
      <span className="label-dot" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
});

const CONTACT_LABEL = <SectionLabel>THE NEXT CHAPTER</SectionLabel>;
const CONTACT_CARD_GLOW = <div className="contact-card-glow" aria-hidden="true" />;
const CONTACT_OVERLINE = (
  <span className="contact-overline" data-build="type">HAVE A GOOD CHALLENGE?</span>
);
const CONTACT_SR_HEADING = (
  <span className="sr-only">Let&apos;s make something matter.</span>
);
const CONTACT_DESCRIPTION = (
  <p data-build="type">Reach out for conversations about software, applied AI, and research.</p>
);
const CONTACT_EMAIL_BUTTON = (
  <a
    className="button button-primary contact-button"
    href={MAILTO_HREF}
    onClick={handleEmailClick}
    data-build="pop"
  >
    <Mail size={16} aria-hidden="true" />
    Send me an email <ArrowUpRight size={16} aria-hidden="true" />
  </a>
);
const CONTACT_LOCATION = (
  <span className="contact-location" data-build="type">
    <span className="location-marker" aria-hidden="true" />
    <span>Peshawar, Pakistan</span>
  </span>
);
const SITE_FOOTER = (
  <footer className="site-footer">
    <a className="footer-brand" href="#top" data-build="type">MK</a>
    <span className="footer-note" data-build="type" style={FOOTER_NOTE_STYLE}>
      Data Science &amp; AI Specialist
    </span>
    <div className="footer-links" data-build="pop">
      <a
        href={MAILTO_HREF}
        onClick={handleEmailClick}
        aria-label="Email Komail Ahmad Khalil"
        title="Email"
      >
        <Mail size={17} />
      </a>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <Linkedin size={17} />
      </a>
      <a href="#top" className="back-to-top" aria-label="Back to top" title="Back to top">
        <ArrowUpRight size={17} />
      </a>
    </div>
    <span className="footer-credit" data-build="type">BUILT WITH INTENTION</span>
  </footer>
);

const ContactOrb = memo(function ContactOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: "200px 0px", threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="contact-side-mark" data-build="pop" aria-hidden="true">
      <CrystalizedBall {...CRYSTALIZED_BALL_PROPS} paused={!isVisible} />
    </div>
  );
});

const ContactSection = memo(function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      {CONTACT_LABEL}
      <div className="contact-card" data-build="pop">
        {CONTACT_CARD_GLOW}
        <div className="contact-copy">
          {CONTACT_OVERLINE}
          <h2 className="contact-heading-tech" id="contact-heading" data-build="type">
            {CONTACT_SR_HEADING}
            {CONTACT_HEADING_LINES.map((line) => (
              <div className="tech-contact-line" key={line}>
                <TechText {...TECH_TEXT_BASE_PROPS} text={line} />
              </div>
            ))}
          </h2>
          {CONTACT_DESCRIPTION}
          {CONTACT_EMAIL_BUTTON}
        </div>
        <div className="contact-side">
          <ContactOrb />
          {CONTACT_LOCATION}
        </div>
      </div>

      {SITE_FOOTER}
    </section>
  );
});

export default ContactSection;
