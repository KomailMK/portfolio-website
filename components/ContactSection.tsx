"use client";

import React, { type MouseEvent, type ReactNode } from "react";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import TechText from "./TechText";
import CrystalizedBall from "./CrystalizedBall";

const CONTACT_EMAIL = "komikhalils091@gmail.com";
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
const LINKEDIN_URL = "https://linkedin.com/in/get-in-touch-with-komail-ahmad";
const MOBILE_UA_REGEX = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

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

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label" data-build="type">
      <span className="label-dot" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export default function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <SectionLabel>THE NEXT CHAPTER</SectionLabel>
      <div className="contact-card" data-build="pop">
        <div className="contact-card-glow" aria-hidden="true" />
        <div className="contact-copy">
          <span className="contact-overline" data-build="type">HAVE A GOOD CHALLENGE?</span>
          <h2 className="contact-heading-tech" id="contact-heading" data-build="type">
            <span className="sr-only">Let&apos;s make something matter.</span>
            <div className="tech-contact-line">
              <TechText
                text="Let's make"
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
            </div>
            <div className="tech-contact-line">
              <TechText
                text="something matter."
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
            </div>
          </h2>
          <p data-build="type">Reach out for conversations about software, applied AI, and research.</p>
          <a
            className="button button-primary contact-button"
            href={MAILTO_HREF}
            onClick={handleEmailClick}
            data-build="pop"
          >
            <Mail size={16} aria-hidden="true" />
            Send me an email <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-side">
          <div className="contact-side-mark" data-build="pop" aria-hidden="true">
            <CrystalizedBall
              preset="plasma"
              color="#F25BD0"
              size={0.62}
              crackle={0.85}
              fill={0.5}
              interactive
              hoverStrength={0.9}
              strands={6}
              flares={0.5}
              glow={0.8}
              sparks={0.7}
              particleCount={15000}
              motion="rise"
              particleShape="round"
              depth={0.6}
              sway={0.5}
              twinkle={0.5}
              haze={0.8}
              dustSpeed={1.65}
              speed={1}
              intro
              paused={false}
              style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}
            />
          </div>
          <span className="contact-location" data-build="type">
            <span className="location-marker" aria-hidden="true" />
            <span>Peshawar, Pakistan</span>
          </span>
        </div>
      </div>

      <footer className="site-footer">
        <a className="footer-brand" href="#top" data-build="type">MK</a>
        <span className="footer-note" data-build="type" style={{ fontSize: "10px", lineHeight: "1.5" }}>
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
    </section>
  );
}
