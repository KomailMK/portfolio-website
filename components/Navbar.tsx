"use client";
import React, { memo, useState, useEffect, useRef, useCallback, type CSSProperties, type MouseEvent } from "react";
import { Download, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "Work", href: "#work", index: "01" },
  { name: "Stack", href: "#stack", index: "02" },
  { name: "Record", href: "#record", index: "03" },
  { name: "About", href: "#about", index: "04" },
  { name: "Contact", href: "#contact", index: "05" },
] as const;

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1));
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const MOBILE_ITEM_STYLES: readonly CSSProperties[] = NAV_LINKS.map(
  (_, idx) => ({ "--nav-idx": idx }) as CSSProperties
);
const MOBILE_RESUME_STYLE = { "--nav-idx": NAV_LINKS.length } as CSSProperties;

const BRAND_CONTENT = (
  <>
    <div className="w-8 h-8 rounded-md bg-white/[0.06] border border-white/[0.14] flex items-center justify-center group-hover:border-[#ff3b2f] group-hover:bg-[#ff3b2f]/10 transition-colors">
      <span className="font-anton text-sm text-[#ff3b2f]">MK</span>
    </div>
    <div className="flex flex-col">
      <span className="font-anton text-base tracking-wider uppercase text-white group-hover:text-zinc-200 transition-colors">
        Komail Ahmad Khalil
      </span>
      <span className="font-mono text-[10px] text-zinc-400 tracking-wide uppercase">
        SE &amp; AI SPECIALIST
      </span>
    </div>
  </>
);

const DESKTOP_LINK_PREFIX = (
  <span className="text-[#ff3b2f] select-none font-bold mr-1">//</span>
);

const DESKTOP_RESUME_LINK = (
  <a
    href="/resume.pdf"
    download="Komail_Ahmad_Khalil_Resume.pdf"
    className="glass-nav-pill hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-zinc-100 hover:text-white font-mono text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3b2f]"
  >
    <Download className="w-3.5 h-3.5 text-[#ff3b2f]" />
    <span>Resume</span>
  </a>
);

const HAMBURGER_ICON = (
  <span className="hamburger-box" aria-hidden="true">
    <span className="hamburger-line" />
    <span className="hamburger-line" />
    <span className="hamburger-line" />
  </span>
);

const MOBILE_ARROW_ICON = (
  <ArrowUpRight className="w-4 h-4 text-zinc-500" aria-hidden="true" />
);

const MOBILE_RESUME_CONTENT = (
  <>
    <Download className="w-4 h-4" />
    <span>Download Resume</span>
  </>
);

const TRANSIT_BEAM = <span className="nav-transit-beam" aria-hidden="true" />;

function waitForScrollSettle(targetY: number, maxWaitMs = 1100): Promise<void> {
  if (Math.abs(window.scrollY - targetY) <= 4) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let settled = false;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (idleTimer) clearTimeout(idleTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
      window.removeEventListener("scrollend", finish);
      window.removeEventListener("scroll", onScroll);
      resolve();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - targetY) <= 4) {
        finish();
        return;
      }
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(finish, 110);
    };
    window.addEventListener("scrollend", finish, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    idleTimer = setTimeout(finish, 120);
    safetyTimer = setTimeout(finish, maxWaitMs);
  });
}

async function scrollToYAsync(targetY: number, reducedMotion: boolean): Promise<void> {
  if (Math.abs(window.scrollY - targetY) <= 2) {
    return;
  }
  const maybePromise = window.scrollTo({
    top: targetY,
    behavior: reducedMotion ? "auto" : "smooth",
  }) as unknown;
  if (maybePromise instanceof Promise) {
    await maybePromise;
    // Guard against Chrome's early Promise resolution on root scroller mid-flight
    if (!reducedMotion && Math.abs(window.scrollY - targetY) > 12) {
      await waitForScrollSettle(targetY);
    }
    return;
  }
  if (!reducedMotion) {
    await waitForScrollSettle(targetY);
  }
}

const Navbar = memo(function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#top");
  const [clickedMobileHref, setClickedMobileHref] = useState<string | null>(null);
  const [isTransiting, setIsTransiting] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const scrollTokenRef = useRef(0);
  const arrivalTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mobileCloseTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const arrivedElRef = useRef<HTMLElement | null>(null);
  const activeNavRef = useRef(false);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((prev) => !prev), []);

  useEffect(() => {
    return () => {
      scrollTokenRef.current += 1;
      if (arrivalTimerRef.current) clearTimeout(arrivalTimerRef.current);
      if (mobileCloseTimerRef.current) clearTimeout(mobileCloseTimerRef.current);
      arrivedElRef.current?.classList.remove("section-nav-arrived");
      arrivedElRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-transiting", isTransiting);
    return () => {
      document.documentElement.classList.remove("nav-transiting");
    };
  }, [isTransiting]);

  useEffect(() => {
    let rafId = 0;
    let lastScrolled: boolean | null = null;

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (y < 160 && !activeNavRef.current) {
        setActiveHref((prev) => (prev === "#top" ? prev : "#top"));
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scrollspy tracking: native scroll-target-group when supported + IntersectionObserver fallback
  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const syncFromTargetCurrent = () => {
      if (activeNavRef.current) return;
      const currentLink = desktopNavRef.current?.querySelector<HTMLAnchorElement>(
        "a:target-current"
      );
      const href = currentLink?.getAttribute("href");
      if (href) {
        setActiveHref((prev) => (prev === href ? prev : href));
      }
    };

    const supportsScrollTargetGroup =
      typeof CSS !== "undefined" &&
      Boolean(CSS.supports?.("scroll-target-group", "auto")) &&
      Boolean(CSS.supports?.("selector(:target-current)"));

    if (supportsScrollTargetGroup) {
      syncFromTargetCurrent();
      document.addEventListener("scrollend", syncFromTargetCurrent, { passive: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (activeNavRef.current) return;
        let nextHref: string | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            nextHref = `#${entry.target.id}`;
          }
        }
        if (nextHref) {
          setActiveHref((prev) => (prev === nextHref ? prev : nextHref));
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      observer.disconnect();
      if (supportsScrollTargetGroup) {
        document.removeEventListener("scrollend", syncFromTargetCurrent);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const mq = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    mq.addEventListener("change", handleBreakpoint);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      mq.removeEventListener("change", handleBreakpoint);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    async (
      event: MouseEvent<HTMLAnchorElement>,
      href: string,
      fromMobile = false
    ) => {
      if (!href.startsWith("#")) return;
      event.preventDefault();
      const scrollToken = ++scrollTokenRef.current;
      activeNavRef.current = true;
      setActiveHref(href);

      if (mobileCloseTimerRef.current) {
        clearTimeout(mobileCloseTimerRef.current);
        mobileCloseTimerRef.current = undefined;
      }

      if (fromMobile) {
        setClickedMobileHref(href);
        mobileCloseTimerRef.current = setTimeout(() => {
          mobileCloseTimerRef.current = undefined;
          if (scrollTokenRef.current === scrollToken) {
            setClickedMobileHref(null);
            setMobileMenuOpen(false);
          }
        }, 120);
      } else {
        setMobileMenuOpen(false);
      }

      window.dispatchEvent(new CustomEvent("portfolio:navigate", { detail: { href } }));
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) {
        activeNavRef.current = false;
        return;
      }

      // Clear previous section arrival highlight in O(1)
      if (arrivedElRef.current) {
        arrivedElRef.current.classList.remove("section-nav-arrived");
        arrivedElRef.current = null;
      }
      if (arrivalTimerRef.current) {
        clearTimeout(arrivalTimerRef.current);
        arrivalTimerRef.current = undefined;
      }

      const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      const currentScrollY = window.scrollY;
      const topBarBottom = topBarRef.current
        ? topBarRef.current.getBoundingClientRect().bottom + 12
        : 66;
      const targetY =
        href === "#top"
          ? 0
          : Math.max(
              0,
              Math.min(
                document.documentElement.scrollHeight - window.innerHeight,
                targetEl.getBoundingClientRect().top + currentScrollY - (topBarBottom + 12)
              )
            );

      if (!reducedMotion && Math.abs(currentScrollY - targetY) > 12) {
        setIsTransiting(true);
      }
      await scrollToYAsync(targetY, reducedMotion);
      if (scrollTokenRef.current !== scrollToken) return;
      setIsTransiting(false);
      activeNavRef.current = false;
      if (window.location.hash !== href) {
        window.history.replaceState(null, "", href);
      }
      if (!reducedMotion) {
        void targetEl.offsetWidth;
        targetEl.classList.add("section-nav-arrived");
        arrivedElRef.current = targetEl;
        arrivalTimerRef.current = setTimeout(() => {
          targetEl.classList.remove("section-nav-arrived");
          if (arrivedElRef.current === targetEl) {
            arrivedElRef.current = null;
          }
          arrivalTimerRef.current = undefined;
        }, 980);
      }
      // Move assistive focus without causing a second scroll
      const heading = targetEl.querySelector<HTMLElement>("h1, h2") ?? targetEl;
      if (!heading.hasAttribute("tabindex")) {
        heading.setAttribute("tabindex", "-1");
      }
      heading.focus({ preventScroll: true });
    },
    []
  );

  const handleDesktopLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const href = event.currentTarget.getAttribute("href");
      if (href) void handleNavClick(event, href, false);
    },
    [handleNavClick]
  );

  const handleMobileLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const href = event.currentTarget.getAttribute("href");
      if (href) void handleNavClick(event, href, true);
    },
    [handleNavClick]
  );

  return (
    <>
      {/* Subtle scrim behind mobile menu drawer for focus & outside-tap dismissal */}
      <div
        aria-hidden="true"
        data-open={mobileMenuOpen}
        onClick={closeMobileMenu}
        className="mobile-nav-backdrop md:hidden"
      />
      <header
        ref={headerRef}
        className={`glass-navbar ${scrolled ? "is-scrolled" : ""} ${
          mobileMenuOpen ? "is-open" : ""
        } ${isTransiting ? "is-transiting" : ""}`}
      >
        <div ref={topBarRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Brand / Logo */}
          <a
            href="#top"
            onClick={handleDesktopLinkClick}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3b2f] rounded active:scale-[0.98] transition-transform"
          >
            {BRAND_CONTENT}
          </a>
          {/* Desktop Nav Links */}
          <nav
            ref={desktopNavRef}
            aria-label="Main Navigation"
            className="glass-nav-desktop hidden md:flex items-center gap-6 font-mono text-xs"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                data-active={activeHref === link.href}
                aria-current={activeHref === link.href ? "location" : undefined}
                onClick={handleDesktopLinkClick}
                className="glass-nav-link text-zinc-300 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3b2f]"
              >
                {DESKTOP_LINK_PREFIX}
                {link.name}
              </a>
            ))}
          </nav>
          {/* Right Action: Resume Download & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            {DESKTOP_RESUME_LINK}
            {/* Animated Morphing Hamburger Button */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="hamburger-btn md:hidden text-zinc-200 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3b2f]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {HAMBURGER_ICON}
            </button>
          </div>
        </div>
        {/* Smooth Always-Mounted Frosted Mobile Drawer */}
        <div
          id="mobile-nav-drawer"
          data-open={mobileMenuOpen}
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          className="mobile-nav-shell md:hidden"
        >
          <div className="mobile-nav-inner">
            <nav aria-label="Mobile Navigation" className="mobile-nav-surface px-5 pt-3 pb-6 font-mono text-sm">
              <div className="divide-y divide-white/[0.06]">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.name}
                    href={link.href}
                    data-active={activeHref === link.href}
                    aria-current={activeHref === link.href ? "location" : undefined}
                    style={MOBILE_ITEM_STYLES[idx]}
                    onClick={handleMobileLinkClick}
                    className={`mobile-nav-item flex items-center justify-between py-3.5 px-2.5 -mx-2 rounded-lg text-zinc-200 hover:text-white hover:bg-white/[0.05] active:scale-[0.985] ${
                      clickedMobileHref === link.href ? "is-clicked bg-white/[0.09] text-white" : ""
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="mobile-nav-idx text-[11px] text-zinc-500">{link.index}</span>
                      <span className="tracking-wide">{link.name}</span>
                    </span>
                    {MOBILE_ARROW_ICON}
                  </a>
                ))}
              </div>
              <div
                style={MOBILE_RESUME_STYLE}
                className="mobile-nav-item pt-4"
              >
                <a
                  href="/resume.pdf"
                  download="Komail_Ahmad_Khalil_Resume.pdf"
                  onClick={closeMobileMenu}
                  className="inline-flex w-full justify-center items-center gap-2 px-4 py-3 rounded-lg bg-[#ff3b2f] hover:bg-[#ff5045] active:scale-[0.99] text-white font-medium text-xs uppercase tracking-wider shadow-[0_8px_24px_-6px_rgba(255,59,47,0.55)] transition-all"
                >
                  {MOBILE_RESUME_CONTENT}
                </a>
              </div>
            </nav>
          </div>
        </div>
        {/* Photonic glass edge transit beam during smooth navigation */}
        {TRANSIT_BEAM}
      </header>
    </>
  );
});

export default Navbar;
