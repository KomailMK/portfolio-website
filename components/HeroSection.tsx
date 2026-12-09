"use client";
import React, { memo, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import SplitText from "./SplitText";
import TextType from "./TextType";

const CONTACT_EMAIL = "komikhalils091@gmail.com";
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`;
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;
const MOBILE_UA_REGEX = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

const SPLIT_TEXT_BASE_PROPS = {
  tag: "span",
  effect: "rise",
  splitType: "chars",
  delay: 50,
  duration: 1.25,
  staggerFrom: "start",
  trigger: "view",
  hoverEffect: "lift",
  loop: false,
  loopDelay: 1.5,
  mask: false,
  threshold: 0.1,
  rootMargin: "-100px",
  textAlign: "left",
} as const;

const HERO_NAME_SPLIT_PROPS = {
  ...SPLIT_TEXT_BASE_PROPS,
  className: "hero-name-line",
  touchHover: true,
} as const;

const HERO_BIO_LINES: string[] = [
  "Welcome to my portfolio.\nGood to see you here!",
  "I build some amazing experiences",
  "Have fun while exploring",
];

const TEXT_TYPE_PROPS = {
  as: "p",
  className: "hero-bio",
  typingSpeed: 75,
  pauseDuration: 1500,
  deletingSpeed: 50,
  deleteMode: "backspace",
  typeEffect: "none",
  mistakes: 0,
  cursorStyle: "underscore",
  cursorGlide: true,
  showCursor: true,
  cursorColor: "currentColor",
  prefixColor: "currentColor",
  cursorBlinkDuration: 0.5,
  cursorCharacter: "_",
  prefix: "",
} as const;

const HERO_STATS = [
  { value: "Software Engineer", label: "Khyber College of Dentistry" },
  { value: "DOST", label: "Provincial research support grant" },
  { value: "2026", label: "Research & engineering" },
] as const;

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

const HERO_BACKDROP = (
  <>
    <div className="hero-noise" aria-hidden="true" />
    <p className="hero-giant" data-build="wipe" aria-hidden="true">
      PORTFOLIO
    </p>
    <div className="hero-photo-glow" data-build="pop" aria-hidden="true" />
    <div className="hero-portrait" data-build="pop">
      <Image
        src="/headshot.png"
        alt="Portrait of Komail Ahmad Khalil"
        fill
        priority
        sizes="(max-width: 700px) 90vw, 58vw"
        className="portrait-image"
      />
      <span className="portrait-bottom-fade" aria-hidden="true" />
    </div>
  </>
);

const HERO_ROLE = (
  <p className="hero-role" data-build="type">
    Software Engineer <span className="hero-role-sep">·</span> Data Science &amp; AI Specialist
  </p>
);

const HERO_ACTIONS = (
  <div className="hero-actions">
    <a className="button button-primary" href="#work" data-build="pop">
      View work <ArrowDownRight size={16} aria-hidden="true" />
    </a>
    <a
      className="text-link"
      href={MAILTO_HREF}
      onClick={handleEmailClick}
      data-build="type"
    >
      <span>Get in touch</span> <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  </div>
);

const HERO_LOCATION = (
  <p className="location-line" data-build="type">
    <span className="location-marker" aria-hidden="true" />
    <span>Based in Peshawar, Pakistan</span>
  </p>
);

const HERO_STATS_ASIDE = (
  <aside className="hero-stats" aria-label="At a glance">
    <p className="stats-eyebrow" data-build="type">
      A LITTLE CONTEXT
    </p>
    {HERO_STATS.map((stat) => (
      <div className="hero-stat" key={stat.value} data-build="pop">
        <span className="hero-stat-value" data-build="type">
          {stat.value}
        </span>
        <span className="hero-stat-label" data-build="type">
          {stat.label}
        </span>
      </div>
    ))}
  </aside>
);

const HERO_CHROME = (
  <>
    <a className="hero-scroll" href="#work" data-build="type">
      <span>SCROLL TO EXPLORE</span> <ArrowDown size={13} aria-hidden="true" />
    </a>
    <span className="hero-index" data-build="type" aria-hidden="true">
      <span>01 / 05</span>
    </span>
  </>
);

const HeroSection = memo(function HeroSection() {
  return (
    <header className="hero pt-16 sm:pt-20" id="top">
      {HERO_BACKDROP}

      <div className="hero-content">
        <section className="hero-intro" aria-labelledby="hero-name">
          <p className="handwritten">
            <SplitText {...SPLIT_TEXT_BASE_PROPS} text="Hello, I'm" />
          </p>
          <h1
            className="hero-name"
            id="hero-name"
            aria-label="Komail Ahmad Khalil"
          >
            <SplitText {...HERO_NAME_SPLIT_PROPS} text="Komail" />
            <SplitText {...HERO_NAME_SPLIT_PROPS} text="Ahmad Khalil" />
            <span className="name-period" />
          </h1>
          {HERO_ROLE}
          <TextType {...TEXT_TYPE_PROPS} text={HERO_BIO_LINES} />
          {HERO_ACTIONS}
          {HERO_LOCATION}
        </section>

        {HERO_STATS_ASIDE}
      </div>

      {HERO_CHROME}
    </header>
  );
});

export default HeroSection;
