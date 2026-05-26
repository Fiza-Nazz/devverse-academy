"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM NAVBAR (no ticker)
   Larger glassmorphism pill · Magnetic CTA · Mega dropdown
═══════════════════════════════════════════════════════════════ */

const NAV_LINKS = [
  {
    label: "Courses",
    href: "#courses",
    mega: true,
    children: [
      { label: "CIT",                desc: "MS Word · Excel · PowerPoint",   icon: "01", accent: "#22c55e" },
      { label: "Web Development",    desc: "HTML · CSS · JS · React",         icon: "02", accent: "#3b82f6" },
      { label: "Python",             desc: "Fundamentals to Advanced",        icon: "03", accent: "#a78bfa" },
      { label: "AI & Automation",    desc: "OpenAI · Agents · Workflows",     icon: "04", accent: "#6366f1" },
      { label: "Prompt Engineering", desc: "Pakistan's First Course",         icon: "05", accent: "#ec4899" },
      { label: "IT Fundamentals",    desc: "Networking · OS · Cyber",         icon: "06", accent: "#0ea5e9" },
    ],
  },
  { label: "About",       href: "#about"   },
  { label: "Instructors", href: "/"        },
  { label: "Community",   href: "/"        },
];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctaRef        = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 10);
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (sy / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Magnetic CTA */
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
    };
    const onLeave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const handleEnter = (label: string) => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setActiveDropdown(label);
  };
  const handleLeave = () => {
    dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 180);
  };

  return (
    <>
      <style>{`
        /* ── NAV SHELL ── */
        .nv-shell {
          position: fixed;
          top: 18px;
          left: 0; right: 0;
          z-index: 1000;
          transition: top 0.4s var(--ease), padding 0.4s var(--ease);
          padding: 0 24px;
        }
        .nv-shell.scrolled { top: 12px; }

        .nv-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 28px;
          height: 78px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.78);
          backdrop-filter: blur(28px) saturate(180%);
          -webkit-backdrop-filter: blur(28px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 22px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.7) inset,
            0 8px 28px rgba(8, 9, 12, 0.06),
            0 1px 3px rgba(8, 9, 12, 0.04);
          position: relative;
          transition: all 0.4s var(--ease);
        }
        .nv-shell.scrolled .nv-inner {
          background: rgba(255, 255, 255, 0.92);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.8) inset,
            0 14px 40px rgba(8, 9, 12, 0.10),
            0 4px 12px rgba(8, 9, 12, 0.06);
          border-color: rgba(255,255,255,0.78);
        }

        /* Scroll progress bar (bottom inside pill) */
        .nv-progress {
          position: absolute;
          bottom: 0; left: 0;
          height: 2.5px;
          background: var(--grad-brand);
          border-radius: 0 0 22px 22px;
          transition: width 0.12s linear;
          box-shadow: 0 0 12px var(--brand-glow);
        }

        /* ── LOGO ── */
        .nv-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          flex-shrink: 0;
          position: relative;
          padding: 4px 0;
        }
        .nv-logo-box {
          width: 48px; height: 48px;
          position: relative;
          flex-shrink: 0;
          background: linear-gradient(135deg, #ffffff 0%, #f5f5f0 100%);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          box-shadow: 0 2px 6px rgba(8,9,12,0.08);
          transition: transform 0.5s var(--spring), box-shadow 0.4s, border-color 0.4s;
        }
        .nv-logo-box::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 28% 22%, rgba(255,255,255,0.7) 0%, transparent 55%);
          pointer-events: none;
        }
        .nv-logo:hover .nv-logo-box {
          transform: scale(1.08) rotate(-4deg);
          border-color: var(--brand-line);
          box-shadow: 0 0 0 4px var(--brand-soft), 0 10px 24px rgba(37,99,235,0.20);
        }
        .nv-logo-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
          line-height: 1;
        }
        .nv-logo-word {
          font-family: var(--font-sans);
          font-size: 21px;
          font-weight: 800;
          color: var(--ink);
          letter-spacing: -0.045em;
          line-height: 1;
        }
        .nv-logo-word em {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.01em;
        }
        .nv-logo-tag {
          font-family: var(--font-mono);
          font-size: 9.5px;
          font-weight: 500;
          color: var(--muted-2);
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        /* ── NAV LINKS (center) ── */
        .nv-links {
          display: flex;
          align-items: center;
          gap: 4px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .nv-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 11px 18px;
          font-size: 14.5px;
          font-weight: 500;
          color: var(--ink-2);
          text-decoration: none;
          background: none;
          border: none;
          letter-spacing: -0.015em;
          transition: color 0.2s, background 0.22s;
          border-radius: 11px;
          white-space: nowrap;
        }
        .nv-link:hover  { color: var(--ink); background: rgba(8,9,12,0.05); }
        .nv-link.open   { color: var(--brand); background: var(--brand-soft); }

        .nv-chev {
          display: inline-block;
          width: 9px; height: 9px;
          border-right: 1.8px solid currentColor;
          border-bottom: 1.8px solid currentColor;
          transform: rotate(45deg) translateY(-2px);
          transition: transform 0.35s var(--spring);
          margin-left: 2px;
        }
        .nv-link.open .nv-chev { transform: rotate(-135deg) translateY(-2px); }

        /* ── MEGA DROPDOWN ── */
        .nv-mega {
          position: absolute;
          top: calc(100% + 18px);
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          width: 700px;
          max-width: 90vw;
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 22px;
          box-shadow: var(--shadow-xl);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.32s var(--ease), transform 0.32s var(--ease);
          overflow: hidden;
        }
        .nv-mega.open {
          opacity: 1;
          pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }
        .nv-mega::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: var(--grad-brand);
        }
        .nv-mega-head {
          padding: 18px 24px 16px;
          border-bottom: 1px solid var(--border-soft);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nv-mega-label {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          color: var(--brand);
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .nv-mega-link {
          font-size: 12.5px;
          font-weight: 700;
          color: var(--brand);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          letter-spacing: -0.01em;
          transition: gap 0.2s;
        }
        .nv-mega-link:hover { gap: 9px; }

        .nv-mega-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          padding: 12px;
          gap: 4px;
        }
        @media (max-width: 700px) {
          .nv-mega-grid { grid-template-columns: 1fr 1fr; }
        }
        .nv-mega-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 13px 15px;
          border-radius: 13px;
          text-decoration: none;
          color: inherit;
          transition: background 0.22s, transform 0.28s var(--ease);
          position: relative;
          overflow: hidden;
        }
        .nv-mega-item:hover {
          background: linear-gradient(135deg, rgba(99,102,241,0.06), rgba(37,99,235,0.04));
          transform: translateY(-1px);
        }
        .nv-mega-item-num {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          color: var(--brand);
          opacity: 0.6;
          padding-top: 3px;
          flex-shrink: 0;
          width: 22px;
          letter-spacing: 0.03em;
        }
        .nv-mega-item-name {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
          margin-bottom: 3px;
        }
        .nv-mega-item-desc {
          font-size: 11.5px;
          font-weight: 400;
          color: var(--muted);
          line-height: 1.45;
        }
        .nv-mega-item-bar {
          position: absolute;
          left: 0; top: 18%; bottom: 18%;
          width: 3px;
          border-radius: 3px;
          opacity: 0;
          transition: opacity 0.22s;
        }
        .nv-mega-item:hover .nv-mega-item-bar { opacity: 1; }

        .nv-mega-foot {
          padding: 14px 24px;
          background: linear-gradient(180deg, rgba(8,9,12,0.025), rgba(8,9,12,0.045));
          border-top: 1px solid var(--border-soft);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .nv-mega-foot-info {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          color: var(--muted);
          letter-spacing: 0.06em;
        }
        .nv-mega-foot-info strong { color: var(--ink); font-weight: 700; }
        .nv-mega-status {
          display: flex;
          align-items: center;
          gap: 7px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          color: #10b981;
          letter-spacing: 0.06em;
        }
        .nv-mega-status-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #10b981;
          animation: nvPulse 2s ease-in-out infinite;
        }
        @keyframes nvPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); }
          50%       { box-shadow: 0 0 0 6px rgba(16,185,129,0); }
        }

        /* ── RIGHT CTAs ── */
        .nv-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .nv-phone {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 18px;
          background: rgba(255,255,255,0.55);
          border: 1.5px solid var(--border);
          border-radius: 11px;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          color: var(--ink-2);
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: all 0.25s var(--ease);
          white-space: nowrap;
        }
        .nv-phone:hover {
          border-color: var(--brand-line);
          background: var(--brand-soft);
          color: var(--brand);
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(37,99,235,0.12);
        }
        .nv-phone-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #10b981;
          flex-shrink: 0;
          animation: nvPulse 2s ease-in-out infinite;
        }

        .nv-cta {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 28px;
          background: var(--ink);
          border: none;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          cursor: pointer;
          letter-spacing: -0.015em;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.2s var(--ease), box-shadow 0.35s;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.15) inset,
            0 6px 20px rgba(8,9,12,0.28);
          position: relative;
          overflow: hidden;
        }
        .nv-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.35s;
        }
        .nv-cta::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.32), transparent);
          transition: left 0.7s ease;
        }
        .nv-cta:hover { box-shadow: 0 12px 32px var(--brand-glow); }
        .nv-cta:hover::before { opacity: 1; }
        .nv-cta:hover::after  { left: 150%; }
        .nv-cta > * { position: relative; z-index: 1; }
        .nv-cta-arrow {
          display: inline-block;
          transition: transform 0.28s var(--spring);
          font-size: 15px;
        }
        .nv-cta:hover .nv-cta-arrow { transform: translateX(5px); }

        /* ── HAMBURGER ── */
        .nv-ham {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 12px 13px;
          background: rgba(255,255,255,0.65);
          border: 1.5px solid var(--border);
          border-radius: 11px;
          transition: border-color 0.22s, background 0.22s;
        }
        .nv-ham:hover { border-color: var(--brand-line); background: var(--brand-soft); }
        .nv-ham-line {
          width: 20px; height: 2px;
          background: var(--ink);
          border-radius: 2px;
          transition: all 0.36s var(--spring);
          transform-origin: center;
        }
        .nv-ham.open .nv-ham-line:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .nv-ham.open .nv-ham-line:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .nv-ham.open .nv-ham-line:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* ── MOBILE MENU ── */
        .nv-mobile {
          position: fixed;
          inset: 0;
          background: linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
          z-index: 999;
          transform: translateX(100%);
          transition: transform 0.45s var(--ease);
          overflow-y: auto;
          padding-top: 110px;
        }
        .nv-mobile.open { transform: translateX(0); }

        .nv-mob-label {
          font-family: var(--font-mono);
          font-size: 9.5px;
          font-weight: 700;
          color: var(--brand);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 24px 28px 12px;
        }
        .nv-mob-course {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 28px;
          text-decoration: none;
          border-bottom: 1px solid var(--border-soft);
          transition: background 0.22s, padding-left 0.22s var(--ease);
        }
        .nv-mob-course:hover { background: var(--brand-soft); padding-left: 36px; }
        .nv-mob-course-num {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          color: var(--brand);
          opacity: 0.6;
          width: 22px;
          flex-shrink: 0;
        }
        .nv-mob-course-name {
          font-size: 14.5px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
        }
        .nv-mob-course-desc {
          font-size: 12px;
          color: var(--muted);
          margin-top: 3px;
        }
        .nv-mob-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 28px;
          font-size: 15.5px;
          font-weight: 600;
          color: var(--ink);
          text-decoration: none;
          border-bottom: 1px solid var(--border-soft);
          letter-spacing: -0.02em;
          transition: all 0.22s;
        }
        .nv-mob-nav:hover { color: var(--brand); background: var(--brand-soft); }
        .nv-mob-arrow { opacity: 0.4; font-size: 15px; }

        .nv-mob-cta-block {
          padding: 30px 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .nv-mob-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 16px;
          background: var(--ink);
          color: #fff;
          font-size: 14.5px;
          font-weight: 700;
          text-decoration: none;
          border-radius: 13px;
          letter-spacing: -0.02em;
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 22px rgba(8,9,12,0.25);
        }
        .nv-mob-cta::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .nv-mob-cta:hover::after { opacity: 1; }
        .nv-mob-cta span { position: relative; z-index: 1; }

        .nv-mob-phone {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px;
          background: var(--surface);
          color: var(--ink);
          font-family: var(--font-mono);
          font-size: 12.5px;
          font-weight: 500;
          text-decoration: none;
          border: 1.5px solid var(--border);
          border-radius: 13px;
          letter-spacing: 0.02em;
          transition: all 0.22s;
        }
        .nv-mob-phone:hover { border-color: var(--brand-line); background: var(--brand-soft); color: var(--brand); }
        .nv-mob-tag {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          color: var(--muted-2);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-align: center;
          padding-top: 10px;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1080px) {
          .nv-links { display: none !important; }
        }
        @media (max-width: 760px) {
          .nv-phone { display: none !important; }
          .nv-cta   { display: none !important; }
          .nv-ham   { display: flex !important; }
        }
        @media (max-width: 520px) {
          .nv-shell { padding: 0 14px; }
          .nv-inner { padding: 0 18px; height: 68px; }
          .nv-logo-box { width: 42px; height: 42px; border-radius: 12px; }
          .nv-logo-word { font-size: 18px; }
          .nv-logo-tag { font-size: 9px; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav
        className={`nv-shell${scrolled ? " scrolled" : ""}`}
        role="navigation"
        aria-label="Primary"
      >
        <div className="nv-inner">
          <div className="nv-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

          {/* Logo */}
          <Link href="/" className="nv-logo" aria-label="DevVerse Academy — Home">
            <div className="nv-logo-box">
              <Image
                src="/logo.png"
                alt="DevVerse Academy"
                width={34}
                height={34}
                style={{ objectFit: "contain", display: "block" }}
                priority
              />
            </div>
            <div className="nv-logo-text">
              <span className="nv-logo-word">
                Dev<em>Verse</em>
              </span>
              <span className="nv-logo-tag">Academy · Karachi</span>
            </div>
          </Link>

          {/* Center Links */}
          <div className="nv-links" role="menubar">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                style={{ position: "relative" }}
                onMouseEnter={() => link.mega && handleEnter(link.label)}
                onMouseLeave={link.mega ? handleLeave : undefined}
              >
                <Link
                  href={link.href}
                  role="menuitem"
                  className={`nv-link${activeDropdown === link.label ? " open" : ""}`}
                  aria-haspopup={link.mega ? "true" : undefined}
                  aria-expanded={link.mega ? activeDropdown === link.label : undefined}
                >
                  {link.label}
                  {link.mega && <span className="nv-chev" aria-hidden="true" />}
                </Link>

                {link.mega && (
                  <div
                    className={`nv-mega${activeDropdown === link.label ? " open" : ""}`}
                    role="menu"
                    onMouseEnter={() => handleEnter(link.label)}
                    onMouseLeave={handleLeave}
                  >
                    <div className="nv-mega-head">
                      <span className="nv-mega-label">{"// All Programs"}</span>
                      <a href="#courses" className="nv-mega-link">
                        View All Courses →
                      </a>
                    </div>

                    <div className="nv-mega-grid">
                      {link.children!.map((c) => (
                        <a key={c.label} href="#courses" className="nv-mega-item" role="menuitem">
                          <div className="nv-mega-item-bar" style={{ background: c.accent }} />
                          <span className="nv-mega-item-num">{c.icon}</span>
                          <div>
                            <div className="nv-mega-item-name">{c.label}</div>
                            <div className="nv-mega-item-desc">{c.desc}</div>
                          </div>
                        </a>
                      ))}
                    </div>

                    <div className="nv-mega-foot">
                      <span className="nv-mega-foot-info">
                        <strong>6 Courses</strong> · 3 Months Each · Live Online
                      </span>
                      <span className="nv-mega-status">
                        <span className="nv-mega-status-dot" />
                        Enrolling Now
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right CTAs */}
          <div className="nv-right">
            <a href="tel:+923710026378" className="nv-phone" aria-label="Call us">
              <span className="nv-phone-dot" aria-hidden="true" />
              +92 371 002 6378
            </a>
            <a
              ref={ctaRef}
              href="#enroll"
              className="nv-cta"
              aria-label="Enroll in DevVerse Academy"
            >
              <span>Enroll Now</span>
              <span className="nv-cta-arrow" aria-hidden="true">→</span>
            </a>

            {/* Hamburger (mobile only) */}
            <button
              className={`nv-ham${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="nv-ham-line" />
              <span className="nv-ham-line" />
              <span className="nv-ham-line" />
            </button>
          </div>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={`nv-mobile${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="nv-mob-label">{"// Courses"}</div>

        {NAV_LINKS[0].children!.map((c) => (
          <a
            key={c.label}
            href="#courses"
            className="nv-mob-course"
            onClick={() => setMenuOpen(false)}
          >
            <span className="nv-mob-course-num">{c.icon}</span>
            <div>
              <div className="nv-mob-course-name">{c.label}</div>
              <div className="nv-mob-course-desc">{c.desc}</div>
            </div>
          </a>
        ))}

        <div className="nv-mob-label" style={{ marginTop: 14 }}>{"// Navigate"}</div>

        {NAV_LINKS.slice(1).map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="nv-mob-nav"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
            <span className="nv-mob-arrow">→</span>
          </a>
        ))}

        <div className="nv-mob-cta-block">
          <a
            href="#enroll"
            className="nv-mob-cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Enroll Now</span>
            <span>→</span>
          </a>
          <a href="tel:+923710026378" className="nv-mob-phone">
            <span className="nv-phone-dot" aria-hidden="true" />
            +92 371 002 6378
          </a>
          <p className="nv-mob-tag">DevVerse Academy · Karachi, Pakistan</p>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div style={{ height: 114 }} aria-hidden="true" />
    </>
  );
}
