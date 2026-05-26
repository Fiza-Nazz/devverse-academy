"use client";

import { useEffect, useRef, type ReactElement } from "react";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM ABOUT
   3D tilt cards · Magazine grid · Timeline · CTA banner
   Scroll-reveal · Animated SVGs · Glass surfaces
═══════════════════════════════════════════════════════════════ */

/* ══ SVG ICONS ══ */
const ICONS: Record<string, ReactElement> = {
  curriculum: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  project: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  mentor: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  placement: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  access: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
};

const FEATURES = [
  { key: "curriculum", title: "Future-Ready Curriculum", desc: "Only the technologies that will define the next decade — AI agents, full-stack development, automation, and modern dev tooling.",      accent: "#2563eb" },
  { key: "project",    title: "Project-First Approach",  desc: "Build real, deployable projects from week one — for your portfolio, your resume, and your first clients.",                              accent: "#6366f1" },
  { key: "mentor",     title: "1-on-1 Live Mentorship",  desc: "Direct guidance from working engineers — live sessions focused on your code, your questions, your progress.",                           accent: "#10b981" },
  { key: "placement",  title: "Career-Path Support",     desc: "Resume reviews, mock interviews, freelance gigs and job referrals — support at every step, not just a certificate.",                    accent: "#f59e0b" },
  { key: "access",     title: "Lifetime Access",         desc: "Enroll once. Every future update, new module and added resource stays with you — forever.",                                              accent: "#ec4899" },
  { key: "community",  title: "First-Batch Advantage",   desc: "Be part of our opening cohort — small group, dedicated attention, and founding-member priority that lasts forever.",                    accent: "#14b8a6" },
];

/* Forward-looking career roadmap — your journey, not our history. */
const TIMELINE = [
  { year: "Day 01",   title: "Take the First Step",       desc: "Pick your track and begin the foundations — every great career starts with one decision." },
  { year: "Week 04",  title: "Build the Foundations",     desc: "Master the core concepts every modern developer relies on — the skills that hold everything else together." },
  { year: "Month 03", title: "Ship Your First Project",   desc: "Move past tutorials — deploy your first real project that solves an actual problem for real users." },
  { year: "Month 06", title: "Portfolio-Ready Developer", desc: "Walk into interviews with deployed work — not claims, but proof. Your projects become your resume." },
  { year: "Month 09", title: "Freelance / Internship",    desc: "Start earning while you learn — your first paid client, your first internship, or your first freelance gig." },
  { year: "Year 01+", title: "Your Career Launches",      desc: "Full-time role, freelance practice, or your own startup — future-ready skills open every door." },
];

const PILLS = ["Full-Stack Dev", "Computer Information Technology", "AI & ML", "Python Programming", "OpenAi Agents SDK", "Prompt Engineering", "N8N"];

/* AI illustration */
function AIIllustration() {
  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: 320, height: "auto" }}
      aria-hidden="true"
    >
      {[30, 60, 90].map((y) =>
        [70, 90, 110].map((hy) => (
          <line key={`l-${y}-${hy}`} x1="52" y1={y} x2="132" y2={hy} stroke="rgba(99,102,241,0.4)" strokeWidth="0.8" />
        ))
      )}
      {[70, 90, 110].map((hy) =>
        [55, 90].map((oy) => (
          <line key={`h${hy}-o${oy}`} x1="148" y1={hy} x2="228" y2={oy} stroke="rgba(99,102,241,0.4)" strokeWidth="0.8" />
        ))
      )}
      {[55, 90].map((oy) => (
        <line key={`o-${oy}`} x1="244" y1={oy} x2="292" y2="72" stroke="rgba(99,102,241,0.35)" strokeWidth="0.8" />
      ))}

      {[30, 60, 90].map((y, i) => (
        <g key={`in-${y}`}>
          <circle cx="40" cy={y} r="11" fill="rgba(37,99,235,0.18)" stroke="rgba(37,99,235,0.6)" strokeWidth="1.2" />
          <circle cx="40" cy={y} r="4" fill="#3b82f6" style={{ animation: `abNodePulse ${1.5 + i * 0.3}s ease-in-out infinite alternate` }} />
        </g>
      ))}
      {[70, 90, 110].map((y, i) => (
        <g key={`h-${y}`}>
          <circle cx="140" cy={y} r="11" fill="rgba(99,102,241,0.18)" stroke="rgba(99,102,241,0.55)" strokeWidth="1.2" />
          <circle cx="140" cy={y} r="4" fill="#818cf8" style={{ animation: `abNodePulse ${1.8 + i * 0.25}s ease-in-out infinite alternate` }} />
        </g>
      ))}
      {[55, 90].map((y, i) => (
        <g key={`o-${y}`}>
          <circle cx="236" cy={y} r="11" fill="rgba(236,72,153,0.16)" stroke="rgba(236,72,153,0.55)" strokeWidth="1.2" />
          <circle cx="236" cy={y} r="4" fill="#ec4899" style={{ animation: `abNodePulse ${2 + i * 0.3}s ease-in-out infinite alternate` }} />
        </g>
      ))}
      <circle cx="300" cy="72" r="16" fill="rgba(245,158,11,0.20)" stroke="rgba(245,158,11,0.65)" strokeWidth="1.5" />
      <circle cx="300" cy="72" r="6" fill="#f59e0b" />

      <text x="40"  y="115" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Input</text>
      <text x="140" y="130" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Hidden</text>
      <text x="236" y="115" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Output</text>

      <style>{`@keyframes abNodePulse { from { opacity: 0.5; r: 3; } to { opacity: 1; r: 5; } }`}</style>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="11" height="11" xmlns="http://www.w3.org/2000/svg">
      <polyline points="2,8 6,12 14,4" stroke="#6366f1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ══ Scroll Reveal ══ */
function useReveal() {
  useEffect(() => {
    const all = document.querySelectorAll(".ab-reveal");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("ab-visible");
        }),
      { threshold: 0.1 }
    );
    all.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ══ 3D Tilt card ══ */
function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y - r.height / 2) / r.height) * -10;
    const ry = ((x - r.width / 2) / r.width) * 10;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div className="ab-tilt-wrap ab-reveal ab-d2">
      <div className="ab-tilt-glow" />
      <div className="ab-tilt-card" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="ab-tc-corner tl" />
        <div className="ab-tc-corner tr" />
        <div className="ab-tc-corner bl" />
        <div className="ab-tc-corner br" />

        <div className="ab-tc-visual">
          <AIIllustration />
        </div>

        <div className="ab-tc-heading">
          Building Pakistan&rsquo;s <em>Best Developers</em>
        </div>
        <p className="ab-tc-sub">
          DevVerse was founded on one belief — talent doesn&rsquo;t lack potential,
          it lacks the right system. We built that system.
        </p>
        <hr className="ab-tc-divider" />
        <div className="ab-tc-rows">
          {[
            "Founded in Karachi · 2026",
            "6 future-focused tracks — AI, Web, Automation",
            "Live mentorship from active practitioners",
          ].map((t) => (
            <div className="ab-tc-row" key={t}>
              <div className="ab-tc-row-icon">
                <CheckIcon />
              </div>
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════ */
export default function About() {
  useReveal();

  return (
    <section className="ab-root" id="about">
      <style>{`
        /* ══ ROOT ══ */
        .ab-root {
          position: relative;
          isolation: isolate;
          padding: 120px 28px 100px;
          overflow: hidden;
          background: var(--bg);
        }

        /* Soft mesh background */
        .ab-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse 60% 50% at 15% 20%, rgba(99,102,241,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 55% 45% at 85% 70%, rgba(236,72,153,0.08) 0%, transparent 55%);
        }

        /* Fine grid lines */
        .ab-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(8,9,12,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,9,12,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 70% 50% at 50% 50%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 70% 50% at 50% 50%, black 30%, transparent 80%);
          z-index: 0;
          pointer-events: none;
        }

        /* Ambient blobs */
        .ab-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          pointer-events: none;
        }
        .ab-blob-1 {
          top: -140px; left: -100px;
          width: 460px; height: 460px;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          animation: abBlobFloat1 12s ease-in-out infinite alternate;
        }
        .ab-blob-2 {
          bottom: -100px; right: -80px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(236,72,153,0.16) 0%, transparent 70%);
          animation: abBlobFloat2 14s ease-in-out infinite alternate;
        }
        @keyframes abBlobFloat1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%       { transform: translate(40px,30px) scale(1.12); }
        }
        @keyframes abBlobFloat2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%       { transform: translate(-30px,-20px) scale(1.1); }
        }

        /* ══ LAYOUT ══ */
        .ab-container {
          position: relative;
          z-index: 1;
          max-width: 1180px;
          margin: 0 auto;
        }

        /* Eyebrow */
        .ab-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--brand);
          margin-bottom: 20px;
        }
        .ab-eyebrow-bar {
          width: 28px; height: 1.5px;
          background: linear-gradient(90deg, var(--brand), transparent);
        }

        /* Headline */
        .ab-h2 {
          font-family: var(--font-serif);
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 400;
          line-height: 1.04;
          letter-spacing: -0.025em;
          color: var(--ink);
        }
        .ab-h2 em {
          font-style: italic;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .ab-body {
          font-size: 16px;
          font-weight: 400;
          line-height: 1.75;
          color: var(--muted);
        }

        /* ══ TOP SPLIT ══ */
        .ab-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          margin-bottom: 110px;
        }
        @media (max-width: 900px) {
          .ab-top { grid-template-columns: 1fr; gap: 60px; }
        }

        .ab-left { max-width: 520px; }
        .ab-left .ab-body { margin: 20px 0 0; max-width: 460px; }
        .ab-left .ab-body + .ab-body { margin-top: 14px; }

        /* Pills */
        .ab-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 32px;
        }
        .ab-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 16px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border);
          font-size: 12.5px;
          font-weight: 500;
          color: var(--ink-2);
          cursor: default;
          border-radius: 999px;
          transition: all 0.25s var(--ease);
          letter-spacing: 0.01em;
        }
        .ab-pill:hover {
          background: var(--brand);
          color: #fff;
          border-color: var(--brand);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37,99,235,0.25);
        }
        .ab-pill-dash {
          width: 14px; height: 1.5px;
          background: currentColor;
          opacity: 0.5;
        }

        /* ══ 3D TILT CARD ══ */
        .ab-tilt-wrap {
          perspective: 1200px;
          cursor: default;
          position: relative;
        }
        .ab-tilt-glow {
          position: absolute;
          inset: -20px;
          background: var(--grad-brand);
          filter: blur(60px);
          opacity: 0.25;
          z-index: -1;
          border-radius: 32px;
        }
        .ab-tilt-card {
          position: relative;
          background: linear-gradient(135deg, #0a0c12 0%, #15171f 100%);
          color: #fff;
          padding: 48px 42px 42px;
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.06);
          transform-style: preserve-3d;
          transition: transform 0.1s linear;
          will-change: transform;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.08) inset,
            0 40px 100px rgba(8,9,12,0.30),
            0 8px 24px rgba(37,99,235,0.15);
        }
        .ab-tilt-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--grad-brand);
          border-radius: 24px 24px 0 0;
        }
        .ab-tilt-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(99,102,241,0.18) 0%, transparent 65%);
          pointer-events: none;
          border-radius: 24px;
        }
        .ab-tc-corner {
          position: absolute;
          width: 18px; height: 18px;
          opacity: 0.25;
        }
        .ab-tc-corner.tl { top: 14px;    left: 14px;   border-top: 1px solid #fff; border-left:  1px solid #fff; }
        .ab-tc-corner.tr { top: 14px;    right: 14px;  border-top: 1px solid #fff; border-right: 1px solid #fff; }
        .ab-tc-corner.bl { bottom: 14px; left: 14px;   border-bottom: 1px solid #fff; border-left:  1px solid #fff; }
        .ab-tc-corner.br { bottom: 14px; right: 14px;  border-bottom: 1px solid #fff; border-right: 1px solid #fff; }

        .ab-tc-visual {
          width: 100%;
          height: 145px;
          margin-bottom: 30px;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding-bottom: 26px;
        }

        .ab-tc-heading {
          font-family: var(--font-serif);
          font-size: 24px;
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 12px;
          color: #fff;
          position: relative;
          z-index: 1;
        }
        .ab-tc-heading em {
          font-style: italic;
          background: linear-gradient(90deg, #a5b4fc 0%, #f9a8d4 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .ab-tc-sub {
          font-size: 14px;
          font-weight: 300;
          color: rgba(255,255,255,0.55);
          line-height: 1.65;
          margin-bottom: 26px;
          position: relative;
          z-index: 1;
        }
        .ab-tc-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.08);
          margin: 0 0 24px;
        }
        .ab-tc-rows {
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
          z-index: 1;
        }
        .ab-tc-row {
          display: flex;
          align-items: center;
          gap: 13px;
          font-size: 13.5px;
          color: rgba(255,255,255,0.75);
        }
        .ab-tc-row-icon {
          width: 22px; height: 22px;
          background: rgba(99,102,241,0.18);
          border: 1px solid rgba(99,102,241,0.3);
          border-radius: 6px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ══ FEATURE CARDS ══ */
        .ab-features-head {
          text-align: center;
          margin-bottom: 48px;
        }
        .ab-features-head .ab-eyebrow { justify-content: center; }

        .ab-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 100px;
        }
        @media (max-width: 900px) { .ab-cards-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 540px) { .ab-cards-grid { grid-template-columns: 1fr; } }

        .ab-fcard {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.5);
          padding: 32px 28px;
          border-radius: 20px;
          position: relative;
          overflow: hidden;
          cursor: default;
          transition: all 0.35s var(--ease);
          box-shadow: 0 4px 16px rgba(8,9,12,0.04);
        }
        .ab-fcard::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--grad-brand);
          opacity: 0;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s var(--ease), opacity 0.3s;
        }
        .ab-fcard:hover {
          background: #fff;
          border-color: rgba(255,255,255,0.9);
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(8,9,12,0.12), 0 0 0 1px rgba(37,99,235,0.08);
        }
        .ab-fcard:hover::before {
          opacity: 1;
          transform: scaleX(1);
        }
        .ab-fcard-glow {
          position: absolute;
          top: -40px; right: -40px;
          width: 140px; height: 140px;
          border-radius: 50%;
          opacity: 0;
          filter: blur(40px);
          transition: opacity 0.4s;
          pointer-events: none;
        }
        .ab-fcard:hover .ab-fcard-glow { opacity: 0.35; }

        .ab-fcard-icon {
          width: 52px; height: 52px;
          background: var(--brand-soft);
          border: 1px solid var(--brand-line);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          color: var(--brand);
          transition: all 0.4s var(--spring);
        }
        .ab-fcard:hover .ab-fcard-icon {
          background: var(--grad-brand);
          color: #fff;
          border-color: transparent;
          transform: scale(1.08) rotate(-6deg);
          box-shadow: 0 10px 24px rgba(37,99,235,0.35);
        }

        .ab-fcard-title {
          font-family: var(--font-sans);
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin-bottom: 8px;
        }
        .ab-fcard-desc {
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.65;
          color: var(--muted);
        }

        /* ══ TIMELINE ══ */
        .ab-tl-head {
          text-align: center;
          margin-bottom: 56px;
        }
        .ab-tl-head .ab-eyebrow { justify-content: center; }
        .ab-tl-h {
          font-family: var(--font-serif);
          font-size: clamp(28px, 3.2vw, 42px);
          font-weight: 400;
          letter-spacing: -0.025em;
          color: var(--ink);
          margin-top: 12px;
        }
        .ab-tl-h em {
          font-style: italic;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .ab-timeline {
          max-width: 720px;
          margin: 0 auto 100px;
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .ab-tl-item {
          display: grid;
          grid-template-columns: 96px 1fr;
          gap: 28px;
          padding-bottom: 44px;
          cursor: default;
          position: relative;
        }
        .ab-tl-item:last-child { padding-bottom: 0; }

        .ab-tl-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 4px;
        }
        .ab-tl-year {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          color: var(--brand);
          letter-spacing: 0.08em;
          margin-bottom: 10px;
        }
        .ab-tl-dot {
          width: 14px; height: 14px;
          background: var(--brand);
          border: 3px solid #fff;
          border-radius: 50%;
          box-shadow: 0 0 0 3px var(--brand), 0 6px 14px rgba(37,99,235,0.3);
          transition: transform 0.3s var(--spring), box-shadow 0.3s;
          z-index: 1;
        }
        .ab-tl-item:hover .ab-tl-dot {
          transform: scale(1.4);
          box-shadow: 0 0 0 3px var(--brand), 0 0 24px rgba(37,99,235,0.55);
        }
        .ab-tl-line {
          flex: 1;
          width: 2px;
          background: linear-gradient(to bottom, var(--brand), transparent);
          margin-top: 6px;
          opacity: 0.3;
        }
        .ab-tl-item:last-child .ab-tl-line { display: none; }

        .ab-tl-content {
          background: rgba(255,255,255,0.5);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.6);
          padding: 18px 22px;
          border-radius: 14px;
          transition: all 0.3s var(--ease);
        }
        .ab-tl-item:hover .ab-tl-content {
          background: #fff;
          transform: translateX(6px);
          box-shadow: 0 12px 28px rgba(8,9,12,0.08);
        }
        .ab-tl-title {
          font-family: var(--font-sans);
          font-size: 16px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin-bottom: 6px;
        }
        .ab-tl-desc {
          font-size: 13.5px;
          font-weight: 400;
          color: var(--muted);
          line-height: 1.65;
        }

        /* ══ CTA BANNER ══ */
        .ab-cta {
          position: relative;
          background: linear-gradient(135deg, #08090c 0%, #14161e 100%);
          padding: 56px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 36px;
          flex-wrap: wrap;
          overflow: hidden;
          border-radius: 28px;
          border: 1px solid rgba(255,255,255,0.05);
          box-shadow: 0 30px 80px rgba(8,9,12,0.20);
        }
        .ab-cta::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--grad-brand);
        }
        .ab-cta::after {
          content: '';
          position: absolute;
          top: -100px; right: -100px;
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%);
          pointer-events: none;
        }
        .ab-cta-text { position: relative; z-index: 1; }
        .ab-cta-text h3 {
          font-family: var(--font-serif);
          font-size: clamp(22px, 2.8vw, 32px);
          font-weight: 400;
          color: #fff;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
          line-height: 1.15;
        }
        .ab-cta-text h3 em {
          font-style: italic;
          background: linear-gradient(90deg, #a5b4fc, #f9a8d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .ab-cta-text p {
          font-size: 14.5px;
          font-weight: 300;
          color: rgba(255,255,255,0.55);
        }
        .ab-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          color: var(--ink);
          font-size: 14.5px;
          font-weight: 700;
          padding: 16px 30px;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
          transition: all 0.25s var(--ease);
          box-shadow: 0 6px 24px rgba(0,0,0,0.3);
          letter-spacing: -0.01em;
          overflow: hidden;
        }
        .ab-cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ab-cta-btn:hover {
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(37,99,235,0.45);
        }
        .ab-cta-btn:hover::before { opacity: 1; }
        .ab-cta-btn > * { position: relative; z-index: 1; }
        .ab-cta-arrow { display: inline-block; transition: transform 0.25s var(--spring); }
        .ab-cta-btn:hover .ab-cta-arrow { transform: translateX(5px); }

        /* ══ SCROLL REVEAL ══ */
        .ab-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
        }
        .ab-reveal.ab-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .ab-d1 { transition-delay: 0.08s; }
        .ab-d2 { transition-delay: 0.16s; }
        .ab-d3 { transition-delay: 0.24s; }
        .ab-d4 { transition-delay: 0.32s; }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 640px) {
          .ab-root { padding: 80px 20px 72px; }
          .ab-cta { padding: 40px 26px; }
          .ab-tl-item { grid-template-columns: 78px 1fr; gap: 16px; }
          .ab-tilt-card { padding: 36px 28px 30px; }
        }
      `}</style>

      {/* Background */}
      <div className="ab-bg" />
      <div className="ab-grid" />
      <div className="ab-blob ab-blob-1" />
      <div className="ab-blob ab-blob-2" />

      <div className="ab-container">
        {/* ── TOP ── */}
        <div className="ab-top">
          <div className="ab-left">
            <div className="ab-eyebrow ab-reveal">
              <span className="ab-eyebrow-bar" />
              About DevVerse
            </div>

            <h2 className="ab-h2 ab-reveal ab-d1">
              The future belongs<br />
              to those who <em>learn today.</em>
            </h2>

            <p className="ab-body ab-reveal ab-d2">
              DevVerse Academy is just getting started — built in Karachi with one simple
              belief: the next decade belongs to AI, full-stack development, automation,
              and modern tooling. The students who take these skills seriously today
              will lead the fastest-growing industries of tomorrow.
            </p>

            <p className="ab-body ab-reveal ab-d3">
              We don&rsquo;t claim massive numbers — because we&rsquo;ve only just begun.
              But what we offer is real: a future-ready curriculum, live mentorship,
              and a system where every single student actually matters. Joining our
              first batch means stepping in at the ground floor — with full attention,
              direct access, and founding-member priority.
            </p>

            <div className="ab-pills ab-reveal ab-d4">
              {PILLS.map((p) => (
                <span className="ab-pill" key={p}>
                  <span className="ab-pill-dash" />
                  {p}
                </span>
              ))}
            </div>
          </div>

          <TiltCard />
        </div>

        {/* ── FEATURES ── */}
        <div className="ab-features-head ab-reveal">
          <div className="ab-eyebrow">
            <span className="ab-eyebrow-bar" />
            Why DevVerse
            <span className="ab-eyebrow-bar" />
          </div>
          <h2 className="ab-h2" style={{ fontSize: "clamp(28px,3.5vw,46px)", marginTop: 10 }}>
            Built for <em>serious learners.</em>
          </h2>
        </div>

        <div className="ab-cards-grid">
          {FEATURES.map((f, i) => (
            <div className={`ab-fcard ab-reveal ab-d${(i % 3) + 1}`} key={f.key}>
              <div className="ab-fcard-glow" style={{ background: f.accent }} />
              <div className="ab-fcard-icon">{ICONS[f.key]}</div>
              <div className="ab-fcard-title">{f.title}</div>
              <p className="ab-fcard-desc">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* ── ROADMAP ── */}
        <div className="ab-tl-head ab-reveal">
          <div className="ab-eyebrow">
            <span className="ab-eyebrow-bar" />
            Your Career Roadmap
            <span className="ab-eyebrow-bar" />
          </div>
          <h2 className="ab-tl-h">
            Where will you be <em>one year</em> from now?
          </h2>
          <p className="ab-body" style={{ maxWidth: 560, margin: "16px auto 0" }}>
            A clear path from enrolment to career launch. Every milestone is an outcome
            of real effort — not just time spent.
          </p>
        </div>

        <div className="ab-timeline">
          {TIMELINE.map((t, i) => (
            <div className={`ab-tl-item ab-reveal ab-d${(i % 3) + 1}`} key={t.year}>
              <div className="ab-tl-left">
                <span className="ab-tl-year">{t.year}</span>
                <div className="ab-tl-dot" />
                <div className="ab-tl-line" />
              </div>
              <div className="ab-tl-content">
                <div className="ab-tl-title">{t.title}</div>
                <p className="ab-tl-desc">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA BANNER ── */}
        <div className="ab-cta ab-reveal">
          <div className="ab-cta-text">
            <h3>
              First batch — <em>limited seats.</em> Become a founding member.
            </h3>
            <p>Step in at the ground floor — more guidance, more attention, more opportunity.</p>
          </div>
          <a href="#courses" className="ab-cta-btn">
            <span>Explore Courses</span>
            <span className="ab-cta-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
