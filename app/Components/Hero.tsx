"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM HERO v4
   Split layout · Sophisticated 3D scene · Parallax · Magnetic CTAs
   Dark glass centerpiece · Real SVG tech badges · Aurora depth
═══════════════════════════════════════════════════════════════ */

const STATS = [
  { num: "1st",   label: "Batch Starting Soon" },
  { num: "6",     label: "Premium Courses"     },
  { num: "100%",  label: "Live Mentorship"     },
  { num: "3 Mo",  label: "Each Track"          },
];

const TAGS = [
  "Ms.Word", "Excel", "PowerPoint", "HTML", "CSS", "JavaScript",
  "TypeScript", "React.js", "Next.js", "Tailwind CSS", "OpenAI Agents SDK", "Python",
  "Prompt Engineering", "AI", "AI Automation", "N8N", "Vibe Coding",
];

/* ════════ Premium SVG tech icons (no emojis) ════════ */
const TechIcon = {
  python: (
    <svg viewBox="0 0 32 32" width="16" height="16" fill="none">
      <defs>
        <linearGradient id="py-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b8def" /><stop offset="1" stopColor="#306998" />
        </linearGradient>
        <linearGradient id="py-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe873" /><stop offset="1" stopColor="#ffd43b" />
        </linearGradient>
      </defs>
      <path fill="url(#py-a)" d="M16 3c-3.5 0-3.3 1.5-3.3 1.5v1.6h3.4v.5H11.4S9 6.3 9 9.9s2.1 3.4 2.1 3.4h1.6V11.6s-.1-2.1 2-2.1h3.4s2 0 2-2V5s.3-2-4-2zm-1.9 1.1c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6z" />
      <path fill="url(#py-b)" d="M16 29c3.5 0 3.3-1.5 3.3-1.5v-1.6h-3.4v-.5h4.7s2.4.3 2.4-3.3-2.1-3.4-2.1-3.4h-1.6v1.7s.1 2.1-2 2.1h-3.4s-2 0-2 2v3.4S11.6 29 16 29zm1.9-1.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 32 32" width="18" height="18" fill="none" stroke="#61dafb" strokeWidth="1.2">
      <circle cx="16" cy="16" r="2.2" fill="#61dafb" stroke="none" />
      <ellipse cx="16" cy="16" rx="11" ry="4.2" />
      <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="11" ry="4.2" transform="rotate(120 16 16)" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 32 32" width="16" height="16">
      <circle cx="16" cy="16" r="14" fill="#000" />
      <path d="M11.5 9.5h2.2v13h-2.2zm9 0v9.8L13.8 9.5h-1.3l8.5 13h1.1V9.5z" fill="#fff" />
    </svg>
  ),
  ts: (
    <svg viewBox="0 0 32 32" width="16" height="16">
      <rect width="32" height="32" rx="6" fill="#3178c6" />
      <path fill="#fff" d="M18.4 16.4v1.7h2.6v7.4h2.1V18h2.6v-1.7zm-3.6.5c.6.3 1 .8 1.3 1.4l-1.6.9c-.1-.2-.3-.5-.5-.6-.2-.2-.5-.2-.8-.2s-.6.1-.8.2c-.2.2-.3.4-.3.7 0 .2.1.4.2.5.2.1.5.3 1 .5l.8.3c1 .4 1.7.8 2.2 1.3.5.5.7 1.2.7 2 0 1-.4 1.8-1.2 2.4-.8.6-1.7.9-2.7.9-1.1 0-2-.2-2.8-.7-.7-.4-1.3-1-1.7-1.7l1.7-1c.5.9 1.2 1.3 2.4 1.3.5 0 .9-.1 1.2-.3.3-.2.4-.5.4-.8s-.1-.6-.4-.8-.7-.4-1.3-.7l-.8-.3c-.9-.4-1.6-.8-2-1.3-.4-.5-.6-1.1-.6-1.8 0-1 .3-1.7 1-2.3.7-.6 1.6-.9 2.7-.9 1 0 1.8.2 2.4.6z" />
    </svg>
  ),
  openai: (
    <svg viewBox="0 0 32 32" width="16" height="16" fill="#fff">
      <circle cx="16" cy="16" r="14" fill="#000" />
      <path d="M22.2 14.4c.2-.6.3-1.2.3-1.9 0-1.5-.5-2.9-1.5-4-.9-1-2.2-1.7-3.6-1.9-.5-.1-1.1-.1-1.6 0-.7-.7-1.6-1.2-2.6-1.4-1-.2-2.1-.1-3 .2-1 .4-1.8 1-2.4 1.8-.6.8-1 1.8-1 2.8 0 .6.1 1.2.3 1.8-.8.6-1.4 1.4-1.7 2.3-.4.9-.5 1.9-.3 2.9.2 1 .7 1.9 1.4 2.6-.2.6-.3 1.2-.3 1.9 0 1.5.5 2.9 1.5 4 .9 1 2.2 1.7 3.6 1.9.5.1 1.1.1 1.6 0 .7.7 1.6 1.2 2.6 1.4 1 .2 2.1.1 3-.2 1-.4 1.8-1 2.4-1.8.6-.8 1-1.8 1-2.8 0-.6-.1-1.2-.3-1.8.8-.6 1.4-1.4 1.7-2.3.4-.9.5-1.9.3-2.9-.2-1-.7-1.9-1.4-2.6zM16 23.8c-.9 0-1.7-.3-2.4-.8l3-1.8c.2-.1.3-.3.3-.5v-4.6l1.5.9v3.7c0 1.7-1.4 3.1-3.1 3.1zm-5.7-2.4c-.5-.8-.6-1.7-.4-2.6l.4.2 3 1.7c.2.1.4.1.5 0l3.6-2.1v1.7l-3 1.7c-.4.2-.9.3-1.4.3-1.1.1-2.2-.4-2.8-1.3zm-1-7.6c.5-.8 1.2-1.4 2.1-1.7v3.7c0 .2.1.4.3.5l3.6 2.1-1.5.9-3-1.7c-.7-.4-1.2-1-1.5-1.7-.3-.7-.3-1.5 0-2.1zm9.9 2.3l-3.6-2.1 1.5-.9 3 1.7c.5.3 1 .8 1.3 1.4.3.6.4 1.3.3 1.9-.1.7-.4 1.3-.8 1.8-.4.5-1 .9-1.7 1.1v-3.7c0-.2-.2-.4-.4-.5l.4-.7zm1.5-2.3l-.4-.3-3-1.7c-.2-.1-.4-.1-.5 0l-3.6 2.1V12l3-1.7c.5-.3 1-.4 1.6-.4.6 0 1.2.2 1.7.5.5.3.9.7 1.2 1.2.3.5.4 1.1.3 1.7-.1.2-.1.4-.3.5zm-7.7 3.2l-1.5-.9v-3.7c0-.6.2-1.2.5-1.7s.8-.9 1.3-1.1c.6-.2 1.2-.3 1.8-.2.6.1 1.2.4 1.6.8l-.4.2-3 1.7c-.2.1-.3.3-.3.5l-.1 4.4zm.8-1.7l1.6-.9 1.6.9v1.8l-1.6.9-1.6-.9z" />
    </svg>
  ),
  cursor: (
    <svg viewBox="0 0 32 32" width="16" height="16">
      <defs>
        <linearGradient id="cu-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" /><stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <path fill="url(#cu-g)" d="M16 4 27 10v12L16 28 5 22V10z" />
      <path fill="#0b1220" opacity=".25" d="M16 16 5 10l11 6v12l11-6V10z" />
      <path fill="#fff" opacity=".6" d="M16 4v12l11 6V10z" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 32 32" width="18" height="14" fill="none">
      <path fill="#38bdf8" d="M11.5 8c-3 0-4.9 1.5-5.5 4.5 1-1.5 2.1-2 3.5-1.7.8.2 1.4.8 2 1.5 1 1 2.1 2.2 4.5 2.2 3 0 4.9-1.5 5.5-4.5-1 1.5-2.1 2-3.5 1.7-.8-.2-1.4-.8-2-1.5-1-1-2.1-2.2-4.5-2.2zm-5.5 8c-3 0-4.9 1.5-5.5 4.5C1.5 19 2.6 18.5 4 18.8c.8.2 1.4.8 2 1.5 1 1 2.1 2.2 4.5 2.2 3 0 4.9-1.5 5.5-4.5-1 1.5-2.1 2-3.5 1.7-.8-.2-1.4-.8-2-1.5-1-1-2.1-2.2-4.5-2.2z" transform="translate(5 0)" />
    </svg>
  ),
  n8n: (
    <svg viewBox="0 0 32 32" width="16" height="16">
      <circle cx="16" cy="16" r="14" fill="#ea4b71" />
      <circle cx="11" cy="11" r="2.4" fill="#fff" />
      <circle cx="21" cy="11" r="2.4" fill="#fff" />
      <circle cx="11" cy="21" r="2.4" fill="#fff" />
      <circle cx="21" cy="21" r="2.4" fill="#fff" />
      <path stroke="#fff" strokeWidth="1.4" d="M11 11 21 21M21 11 11 21" />
    </svg>
  ),
} as const;

type BadgeKey = keyof typeof TechIcon;

/* 3D floating course badges around centerpiece */
const FLOAT_BADGES: { label: string; icon: BadgeKey; x: number; y: number; z: number; rot: number; tint: string; delay: number }[] = [
  { label: "Python",     icon: "python",   x: -210, y:  -70, z: 60, rot: -10, tint: "#5b8def", delay: 0.3 },
  { label: "React",      icon: "react",    x:  205, y: -115, z: 70, rot:  10, tint: "#61dafb", delay: 0.5 },
  { label: "Next.js",    icon: "next",     x: -195, y:  130, z: 50, rot:   6, tint: "#94a3b8", delay: 0.7 },
  { label: "TypeScript", icon: "ts",       x:  210, y:  120, z: 65, rot:  -7, tint: "#3178c6", delay: 0.9 },
  { label: "OpenAI",     icon: "openai",   x:    0, y: -210, z: 80, rot:   3, tint: "#a78bfa", delay: 1.1 },
  { label: "Cursor AI",  icon: "cursor",   x:   25, y:  215, z: 70, rot:  -3, tint: "#67e8f9", delay: 1.3 },
  { label: "Tailwind",   icon: "tailwind", x: -270, y:   40, z: 30, rot:  -5, tint: "#38bdf8", delay: 1.5 },
  { label: "n8n",        icon: "n8n",      x:  270, y:    0, z: 45, rot:   8, tint: "#ea4b71", delay: 1.7 },
];

function useCountUp(target: number, duration = 1700, delay = 800) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        setV(Math.floor(ease * target));
        if (p < 1) requestAnimationFrame(tick);
        else setV(target);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(t);
  }, [target, duration, delay]);
  return v;
}

function AnimatedStat({ stat, idx }: { stat: typeof STATS[0]; idx: number }) {
  const hasNum = /^\d/.test(stat.num);
  const numericPart = parseInt(stat.num.replace(/\D/g, ""), 10) || 0;
  const suffix = stat.num.replace(/[\d.,]/g, "");
  const value = useCountUp(numericPart, 1600, 900 + idx * 90);

  return (
    <div className="hr-stat" style={{ animationDelay: `${1.0 + idx * 0.08}s` }}>
      <span className="hr-stat-num">
        {hasNum ? `${value}${suffix}` : stat.num}
      </span>
      <span className="hr-stat-label">{stat.label}</span>
    </div>
  );
}

export default function Hero() {
  const rootRef  = useRef<HTMLElement | null>(null);
  const ctaRef   = useRef<HTMLAnchorElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const orb1Ref  = useRef<HTMLDivElement | null>(null);
  const orb2Ref  = useRef<HTMLDivElement | null>(null);

  /* Parallax on background orbs + 3D scene rotation */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;

      if (orb1Ref.current)
        orb1Ref.current.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
      if (orb2Ref.current)
        orb2Ref.current.style.transform = `translate(${x * -50}px, ${y * -30}px)`;

      if (sceneRef.current) {
        sceneRef.current.style.setProperty("--rx", `${y * -8}deg`);
        sceneRef.current.style.setProperty("--ry", `${x * 12}deg`);
      }

      root.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
      root.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
    };
    root.addEventListener("mousemove", onMove);
    return () => root.removeEventListener("mousemove", onMove);
  }, []);

  /* Magnetic CTA */
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.35}px)`;
    };
    const onLeave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const doubled = [...TAGS, ...TAGS];

  return (
    <section className="hr-root" ref={rootRef}>
      <style>{`
        /* ════════ HERO ROOT ════════ */
        .hr-root {
          position: relative;
          isolation: isolate;
          background: var(--bg);
          padding: 40px 28px 100px;
          overflow: hidden;
        }

        /* Aurora mesh */
        .hr-aurora {
          position: absolute;
          inset: -40px;
          background: var(--grad-aurora);
          z-index: 0;
          pointer-events: none;
          filter: blur(40px);
          opacity: 0.9;
        }

        /* Grid */
        .hr-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(8,9,12,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,9,12,0.04) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 85% 65% at 50% 30%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 85% 65% at 50% 30%, black 30%, transparent 80%);
          z-index: 1;
          pointer-events: none;
        }

        /* Spotlight */
        .hr-spot {
          position: absolute;
          left: 0; top: 0;
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 60%);
          pointer-events: none;
          z-index: 1;
          mix-blend-mode: multiply;
          transform: translate(calc(var(--spot-x, 50%) - 350px), calc(var(--spot-y, 50%) - 350px));
          transition: transform 0.2s cubic-bezier(0.22,1,0.36,1);
        }

        /* Floating orbs */
        .hr-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
          transition: transform 0.7s cubic-bezier(0.22,1,0.36,1);
          will-change: transform;
        }
        .hr-orb-1 {
          top: -140px; left: -100px;
          width: 520px; height: 520px;
          background: radial-gradient(circle, rgba(99,102,241,0.55) 0%, transparent 70%);
          animation: hrOrb1 14s ease-in-out infinite alternate;
        }
        .hr-orb-2 {
          bottom: -180px; right: -140px;
          width: 560px; height: 560px;
          background: radial-gradient(circle, rgba(236,72,153,0.42) 0%, transparent 70%);
          animation: hrOrb2 18s ease-in-out infinite alternate;
        }
        .hr-orb-3 {
          top: 30%; left: 45%;
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(20,184,166,0.30) 0%, transparent 70%);
          animation: hrOrb3 22s ease-in-out infinite alternate;
        }
        @keyframes hrOrb1 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(60px,40px) scale(1.15); } }
        @keyframes hrOrb2 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(-40px,-30px) scale(1.18); } }
        @keyframes hrOrb3 { 0% { transform: translate(-50%,-50%) scale(1); } 100% { transform: translate(-50%,-50%) scale(1.25); } }

        /* Corners */
        .hr-corner {
          position: absolute;
          width: 24px; height: 24px;
          z-index: 2;
          opacity: 0.18;
        }
        .hr-corner.tl { top: 28px;    left: 28px;   border-top: 1.5px solid var(--brand); border-left:  1.5px solid var(--brand); }
        .hr-corner.tr { top: 28px;    right: 28px;  border-top: 1.5px solid var(--brand); border-right: 1.5px solid var(--brand); }
        .hr-corner.bl { bottom: 28px; left: 28px;   border-bottom: 1.5px solid var(--brand); border-left:  1.5px solid var(--brand); }
        .hr-corner.br { bottom: 28px; right: 28px;  border-bottom: 1.5px solid var(--brand); border-right: 1.5px solid var(--brand); }

        /* ════════ MAIN WRAPPER ════════ */
        .hr-wrap {
          position: relative;
          z-index: 3;
          max-width: 1280px;
          margin: 0 auto;
          padding-top: 30px;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 80px;
          align-items: center;
        }
        @media (max-width: 1080px) {
          .hr-wrap { grid-template-columns: 1fr; gap: 60px; text-align: center; }
        }

        /* ── LEFT COLUMN ── */
        .hr-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        @media (max-width: 1080px) { .hr-left { align-items: center; } }

        /* Badge */
        .hr-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px 8px 12px;
          background: rgba(255,255,255,0.78);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
          color: var(--ink-2);
          letter-spacing: 0.02em;
          margin-bottom: 28px;
          box-shadow: 0 4px 14px rgba(8,9,12,0.06);
          text-decoration: none;
          opacity: 0;
          transform: translateY(12px);
          animation: hrFadeUp 0.7s var(--ease-out) forwards 0.12s;
        }
        .hr-badge:hover { background: #fff; }
        .hr-badge-pip {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 0 3px rgba(16,185,129,0.22), 0 0 12px rgba(16,185,129,0.45);
          animation: hrPipPulse 2.4s ease-in-out infinite;
        }
        @keyframes hrPipPulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(16,185,129,0.22), 0 0 12px rgba(16,185,129,0.4); }
          50%       { box-shadow: 0 0 0 6px rgba(16,185,129,0.06), 0 0 18px rgba(16,185,129,0.6); }
        }
        .hr-badge-arrow {
          font-size: 11px;
          color: var(--brand);
          opacity: 0.55;
          margin-left: 4px;
          transition: transform 0.25s, opacity 0.25s;
        }
        .hr-badge:hover .hr-badge-arrow { transform: translateX(3px); opacity: 1; }

        /* Eyebrow */
        .hr-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          color: var(--brand);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 22px;
          opacity: 0;
          animation: hrFadeUp 0.7s var(--ease-out) forwards 0.18s;
        }
        .hr-eyebrow-bar {
          width: 24px; height: 1.5px;
          background: linear-gradient(90deg, var(--brand), transparent);
        }

        /* Headline */
        .hr-h1 {
          font-family: var(--font-serif);
          font-size: clamp(46px, 6.4vw, 92px);
          font-weight: 400;
          line-height: 1.0;
          letter-spacing: -0.035em;
          color: var(--ink);
          margin-bottom: 4px;
          max-width: 600px;
        }
        @media (max-width: 1080px) { .hr-h1 { max-width: none; } }
        .hr-h1-line {
          display: block;
          opacity: 0;
          transform: translateY(28px);
          animation: hrFadeUp 0.9s var(--ease-out) forwards;
        }
        .hr-h1-line:nth-child(1) { animation-delay: 0.24s; }
        .hr-h1-line:nth-child(2) { animation-delay: 0.38s; }
        .hr-h1-em {
          font-style: italic;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          position: relative;
        }
        .hr-h1-em::after {
          content: '';
          position: absolute;
          left: 4px; right: 4px;
          bottom: 5px;
          height: 3px;
          background: var(--grad-brand);
          opacity: 0.25;
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          animation: hrUnderline 1.1s var(--ease-out) forwards 1.4s;
        }
        @keyframes hrUnderline { to { transform: scaleX(1); } }

        /* Sub */
        .hr-sub {
          font-size: clamp(15.5px, 1.7vw, 18px);
          font-weight: 400;
          color: var(--muted);
          max-width: 520px;
          line-height: 1.7;
          margin-top: 24px;
          margin-bottom: 36px;
          opacity: 0;
          transform: translateY(14px);
          animation: hrFadeUp 0.7s var(--ease-out) forwards 0.6s;
        }

        /* CTAs */
        .hr-ctas {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(12px);
          animation: hrFadeUp 0.7s var(--ease-out) forwards 0.74s;
        }
        @media (max-width: 1080px) { .hr-ctas { justify-content: center; } }

        .hr-btn-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 16px 30px;
          background: var(--ink);
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
          text-decoration: none;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.15) inset,
            0 12px 32px rgba(8,9,12,0.30);
          transition: transform 0.18s var(--ease), box-shadow 0.3s;
          overflow: hidden;
          will-change: transform;
        }
        .hr-btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.35s;
        }
        .hr-btn-primary::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
          transition: left 0.7s ease;
        }
        .hr-btn-primary:hover {
          box-shadow:
            0 1px 0 rgba(255,255,255,0.2) inset,
            0 20px 48px var(--brand-glow);
        }
        .hr-btn-primary:hover::before { opacity: 1; }
        .hr-btn-primary:hover::after  { left: 150%; }
        .hr-btn-primary > * { position: relative; z-index: 1; }
        .hr-btn-arrow {
          font-size: 16px;
          display: inline-block;
          transition: transform 0.28s var(--spring);
        }
        .hr-btn-primary:hover .hr-btn-arrow { transform: translateX(5px); }

        .hr-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 15px 26px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(12px);
          color: var(--ink-2);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: -0.01em;
          text-decoration: none;
          border: 1.5px solid rgba(255,255,255,0.6);
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.25s var(--ease);
          box-shadow: 0 4px 14px rgba(8,9,12,0.06);
        }
        .hr-btn-ghost:hover {
          border-color: var(--brand-line);
          color: var(--brand);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(37,99,235,0.16);
        }
        .hr-btn-play {
          width: 22px; height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--brand);
          color: #fff;
          border-radius: 50%;
          font-size: 9px;
          margin-right: -2px;
        }

        /* Trust strip */
        .hr-trust {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 30px;
          padding: 10px 16px 10px 12px;
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255,255,255,0.55);
          border-radius: 999px;
          opacity: 0;
          animation: hrFadeUp 0.7s var(--ease-out) forwards 0.92s;
          box-shadow: 0 4px 14px rgba(8,9,12,0.04);
        }
        .hr-trust-icon {
          width: 30px; height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--grad-brand);
          color: #fff;
          border-radius: 50%;
          font-size: 14px;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(37,99,235,0.3);
        }
        .hr-trust-text {
          font-size: 13.5px;
          font-weight: 500;
          color: var(--ink-2);
          letter-spacing: -0.01em;
        }
        .hr-trust-text strong {
          color: var(--brand);
          font-weight: 700;
        }
        .hr-trust-divider {
          width: 1px; height: 20px;
          background: var(--border);
          margin: 0 2px;
        }
        .hr-trust-mini {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          color: var(--muted);
          letter-spacing: 0.06em;
        }
        .hr-trust-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #10b981;
          animation: hrPipPulse 2.4s ease-in-out infinite;
        }

        /* ════════ RIGHT 3D SCENE ════════ */
        .hr-scene {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          max-width: 540px;
          margin: 0 auto;
          perspective: 1400px;
          opacity: 0;
          transform: translateY(20px);
          animation: hrFadeUp 0.95s var(--ease-out) forwards 0.55s;
        }
        @media (max-width: 1080px) { .hr-scene { max-width: 460px; } }
        @media (max-width: 600px)  { .hr-scene { max-width: 360px; } }

        .hr-scene-inner {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
          transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 0.5s var(--ease);
        }

        /* Ambient multi-layer glow */
        .hr-scene-glow,
        .hr-scene-glow-2 {
          position: absolute;
          inset: 8%;
          border-radius: 50%;
          filter: blur(70px);
          z-index: 0;
          pointer-events: none;
        }
        .hr-scene-glow {
          background: radial-gradient(circle at 30% 30%, rgba(93,76,242,0.50) 0%, transparent 60%);
          animation: hrSceneGlow 7s ease-in-out infinite alternate;
        }
        .hr-scene-glow-2 {
          inset: 20%;
          background: radial-gradient(circle at 70% 70%, rgba(236,72,153,0.32) 0%, transparent 60%);
          animation: hrSceneGlow2 9s ease-in-out infinite alternate;
        }
        @keyframes hrSceneGlow  { from { opacity: 0.4; transform: scale(1); } to { opacity: 0.7; transform: scale(1.1); } }
        @keyframes hrSceneGlow2 { from { opacity: 0.3; transform: scale(1); } to { opacity: 0.55; transform: scale(1.12); } }

        /* Concentric rings — premium gradient borders */
        .hr-ring {
          position: absolute;
          left: 50%; top: 50%;
          border-radius: 50%;
          transform: translate(-50%, -50%) translateZ(-30px);
          animation: hrSpin 60s linear infinite;
        }
        .hr-ring::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          padding: 1px;
          background: conic-gradient(
            from 0deg,
            rgba(99,102,241,0.0) 0deg,
            rgba(99,102,241,0.55) 60deg,
            rgba(236,72,153,0.40) 180deg,
            rgba(99,102,241,0.0) 360deg
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
        }
        .hr-ring-1 { width: 70%; height: 70%; }
        .hr-ring-2 {
          width: 88%; height: 88%;
          animation-direction: reverse;
          animation-duration: 80s;
        }
        .hr-ring-3 {
          width: 102%; height: 102%;
          animation-duration: 120s;
        }
        .hr-ring-3::before {
          background: conic-gradient(
            from 90deg,
            rgba(255,255,255,0.0) 0deg,
            rgba(16,185,129,0.32) 90deg,
            rgba(245,158,11,0.22) 270deg,
            rgba(255,255,255,0.0) 360deg
          );
        }
        @keyframes hrSpin { to { transform: translate(-50%, -50%) translateZ(-30px) rotate(360deg); } }

        /* Ring orbiting dots — gradient orb with glow */
        .hr-particle {
          position: absolute;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, #ffffff 0%, var(--brand) 55%, rgba(99,102,241,0.0) 100%);
          box-shadow:
            0 0 0 2px rgba(255,255,255,0.4) inset,
            0 0 16px rgba(99,102,241,0.65),
            0 0 28px rgba(99,102,241,0.35);
          transform: translateZ(20px);
        }
        .hr-particle::after {
          content: '';
          position: absolute;
          left: 50%; top: 50%;
          width: 22px; height: 22px;
          border-radius: 50%;
          background: rgba(99,102,241,0.18);
          transform: translate(-50%, -50%);
          filter: blur(4px);
          z-index: -1;
        }

        /* ════════ CENTRAL CARD — dark sophisticated glass ════════ */
        .hr-center {
          position: absolute;
          left: 50%; top: 50%;
          width: 60%;
          aspect-ratio: 0.92 / 1;
          transform: translate(-50%, -50%) translateZ(70px);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%),
            linear-gradient(145deg, #0c0f1c 0%, #131730 55%, #0c0f1c 100%);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 26px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.18) inset,
            0 0 0 1px rgba(99,102,241,0.10) inset,
            0 40px 100px rgba(8,9,18,0.55),
            0 18px 48px rgba(93,76,242,0.30),
            0 6px 20px rgba(8,9,18,0.30);
          padding: 22px 22px 18px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          overflow: hidden;
          animation: hrCenterBob 7s ease-in-out infinite;
        }
        @keyframes hrCenterBob {
          0%, 100% { transform: translate(-50%, -50%) translateZ(70px) translateY(0px); }
          50%       { transform: translate(-50%, -50%) translateZ(70px) translateY(-10px); }
        }

        /* Top gradient hairline */
        .hr-center::before {
          content: '';
          position: absolute;
          top: 0; left: 12%; right: 12%;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, #a78bfa 30%, #67e8f9 70%, transparent);
          opacity: 0.85;
          filter: blur(0.2px);
        }

        /* Inner aurora wash + holographic shimmer */
        .hr-center::after {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(93,76,242,0.28) 0%, transparent 70%),
            radial-gradient(ellipse 50% 30% at 100% 100%, rgba(236,72,153,0.18) 0%, transparent 70%);
          pointer-events: none;
          border-radius: 26px;
        }
        .hr-center-shimmer {
          position: absolute;
          top: 0; left: -40%;
          width: 40%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.08), transparent);
          transform: skewX(-12deg);
          animation: hrShimmer 6s ease-in-out infinite;
          pointer-events: none;
          z-index: 2;
        }
        @keyframes hrShimmer {
          0%, 30% { left: -40%; }
          70%, 100% { left: 130%; }
        }

        /* Top bar — Live indicator + ref id */
        .hr-center-topbar {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 3;
        }
        .hr-center-live {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.85);
          text-transform: uppercase;
        }
        .hr-center-live-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 0 3px rgba(16,185,129,0.18), 0 0 10px rgba(16,185,129,0.65);
          animation: hrPipPulse 2s ease-in-out infinite;
        }
        .hr-center-ref {
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.10em;
          color: rgba(255,255,255,0.42);
          padding: 4px 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 6px;
        }

        /* Logo block */
        .hr-center-logo {
          position: relative;
          width: 56px; height: 56px;
          align-self: center;
          z-index: 3;
          margin-top: 6px;
          padding: 7px;
          background:
            linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 14px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.15) inset,
            0 8px 24px rgba(93,76,242,0.45);
        }
        .hr-center-logo::before {
          content: '';
          position: absolute;
          inset: -1px;
          padding: 1px;
          border-radius: 15px;
          background: linear-gradient(135deg, rgba(167,139,250,0.6), rgba(103,232,249,0.4), transparent);
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
                  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
          pointer-events: none;
        }
        .hr-center-logo > * { border-radius: 8px; overflow: hidden; }

        /* Brand name */
        .hr-center-name {
          text-align: center;
          font-family: var(--font-sans);
          font-size: clamp(18px, 2.2vw, 24px);
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.025em;
          line-height: 1;
          position: relative;
          z-index: 3;
        }
        .hr-center-name em {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          background: linear-gradient(90deg, #a78bfa 0%, #f9a8d4 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .hr-center-tag {
          text-align: center;
          font-size: 10px;
          font-weight: 600;
          color: rgba(255,255,255,0.42);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-top: 2px;
          position: relative;
          z-index: 3;
        }

        /* Stats row inside card */
        .hr-center-stats {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1px;
          margin-top: auto;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          overflow: hidden;
        }
        .hr-center-stat {
          padding: 10px 6px;
          background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.0));
          text-align: center;
        }
        .hr-center-stat-val {
          font-family: var(--font-serif);
          font-size: 15px;
          font-weight: 400;
          background: linear-gradient(90deg, #a78bfa, #f9a8d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          line-height: 1;
          letter-spacing: -0.01em;
        }
        .hr-center-stat-key {
          display: block;
          margin-top: 3px;
          font-family: var(--font-mono);
          font-size: 8px;
          font-weight: 600;
          color: rgba(255,255,255,0.40);
          letter-spacing: 0.10em;
          text-transform: uppercase;
        }

        /* Bottom enrol bar */
        .hr-center-enrol {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 8px 12px;
          background: linear-gradient(90deg, rgba(167,139,250,0.18), rgba(103,232,249,0.12));
          border: 1px solid rgba(167,139,250,0.30);
          border-radius: 10px;
        }
        .hr-center-enrol-label {
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.92);
          text-transform: uppercase;
        }
        .hr-center-enrol-arrow {
          font-size: 13px;
          color: rgba(255,255,255,0.85);
        }

        @media (max-width: 600px) {
          .hr-center { width: 68%; padding: 18px 16px 14px; }
          .hr-center-logo { width: 46px; height: 46px; }
          .hr-center-name { font-size: 18px; }
        }

        /* ════════ FLOATING TECH BADGES — refined premium ════════ */
        .hr-float-badge {
          position: absolute;
          left: 50%; top: 50%;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px 9px 10px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(252,253,255,0.92) 100%);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.9) inset,
            0 14px 32px rgba(8,9,18,0.16),
            0 6px 14px rgba(8,9,18,0.08);
          white-space: nowrap;
          will-change: transform;
          opacity: 0;
          transition: box-shadow 0.3s var(--ease);
        }
        .hr-float-badge::before {
          content: '';
          position: absolute;
          top: 0; left: 12%; right: 12%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--badge-tint, #6366f1), transparent);
          opacity: 0.5;
          border-radius: 999px;
        }
        .hr-float-badge:hover {
          box-shadow:
            0 1px 0 rgba(255,255,255,0.9) inset,
            0 20px 40px rgba(8,9,18,0.20),
            0 0 0 1px var(--badge-tint, #6366f1);
        }
        .hr-float-badge-icon {
          width: 22px; height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #fff, #f5f6fb);
          border: 1px solid rgba(8,9,18,0.05);
          border-radius: 7px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.9) inset,
            0 2px 6px rgba(8,9,18,0.06);
          flex-shrink: 0;
        }
        .hr-float-badge-icon svg { display: block; }
        @media (max-width: 600px) {
          .hr-float-badge { padding: 7px 12px 7px 8px; font-size: 10.5px; gap: 6px; }
          .hr-float-badge-icon { width: 18px; height: 18px; }
          .hr-float-badge-icon svg { transform: scale(0.78); }
        }

        /* Stats glass bar */
        .hr-stats {
          margin-top: 80px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          background: rgba(255,255,255,0.78);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.65);
          border-radius: 24px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.6) inset,
            0 30px 80px rgba(8,9,12,0.08),
            0 8px 24px rgba(8,9,12,0.04);
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          animation: hrFadeUp 0.8s var(--ease-out) forwards 1.0s;
          position: relative;
          max-width: 1180px;
          margin-left: auto;
          margin-right: auto;
        }
        .hr-stats::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--brand), transparent);
          opacity: 0.4;
        }
        .hr-stat {
          padding: 30px 24px;
          border-right: 1px solid var(--border-soft);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 7px;
          position: relative;
          transition: background 0.25s;
          cursor: default;
        }
        .hr-stat:last-child { border-right: none; }
        .hr-stat:hover { background: rgba(37,99,235,0.04); }
        .hr-stat::after {
          content: '';
          position: absolute;
          top: 0; left: 20%; right: 20%;
          height: 2px;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.25s;
        }
        .hr-stat:hover::after { opacity: 1; }
        .hr-stat-num {
          font-family: var(--font-serif);
          font-size: clamp(30px, 3.5vw, 42px);
          font-weight: 400;
          line-height: 1;
          letter-spacing: -0.02em;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .hr-stat-label {
          font-size: 11.5px;
          font-weight: 600;
          color: var(--muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-align: center;
        }

        /* Tags */
        .hr-tags {
          width: 100%;
          overflow: hidden;
          margin-top: 56px;
          position: relative;
          opacity: 0;
          animation: hrFadeIn 0.7s ease forwards 1.2s;
        }
        .hr-tags::before, .hr-tags::after {
          content: ''; position: absolute; top: 0; bottom: 0;
          width: 120px; z-index: 2; pointer-events: none;
        }
        .hr-tags::before { left: 0;  background: linear-gradient(90deg, var(--bg), transparent); }
        .hr-tags::after  { right: 0; background: linear-gradient(270deg, var(--bg), transparent); }

        .hr-tags-track {
          display: flex;
          gap: 12px;
          width: max-content;
          animation: hrTagsScroll 32s linear infinite;
        }
        .hr-tags-track:hover { animation-play-state: paused; }
        @keyframes hrTagsScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        .hr-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255,255,255,0.6);
          padding: 9px 20px;
          font-size: 13px;
          font-weight: 500;
          color: var(--muted);
          white-space: nowrap;
          cursor: default;
          border-radius: 999px;
          transition: all 0.25s var(--ease);
          box-shadow: 0 2px 8px rgba(8,9,12,0.04);
        }
        .hr-tag:hover {
          background: #fff;
          color: var(--brand);
          border-color: var(--brand-line);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(37,99,235,0.15);
        }
        .hr-tag-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--grad-brand);
        }

        /* ── ANIMATIONS ── */
        @keyframes hrFadeUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes hrFadeIn { to { opacity: 1; } }
        @keyframes hrFloatBob {
          0%, 100% { transform: translate(-50%, -50%) translate3d(var(--bx), var(--by), var(--bz)) rotate(var(--br)); }
          50%       { transform: translate(-50%, -50%) translate3d(var(--bx), calc(var(--by) - 10px), var(--bz)) rotate(var(--br)); }
        }
        @keyframes hrFloatIn {
          from { opacity: 0; transform: translate(-50%, -50%) translate3d(var(--bx), var(--by), 0) rotate(var(--br)) scale(0.5); }
          to   { opacity: 1; transform: translate(-50%, -50%) translate3d(var(--bx), var(--by), var(--bz)) rotate(var(--br)); }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 760px) {
          .hr-root { padding: 30px 18px 80px; }
          .hr-stats { grid-template-columns: 1fr 1fr; gap: 0; }
          .hr-stat { padding: 22px 14px; }
          .hr-stat:nth-child(2) { border-right: none; }
          .hr-stat:nth-child(1), .hr-stat:nth-child(2) { border-bottom: 1px solid var(--border-soft); }
          .hr-trust { gap: 10px; padding: 8px 14px 8px 10px; flex-wrap: wrap; justify-content: center; }
          .hr-trust-divider { display: none; }
          .hr-corner { width: 18px; height: 18px; }
        }
        @media (max-width: 500px) {
          .hr-ctas { flex-direction: column; width: 100%; }
          .hr-btn-primary, .hr-btn-ghost { width: 100%; justify-content: center; }
          .hr-trust-text { font-size: 12.5px; }
        }
      `}</style>

      {/* Background */}
      <div className="hr-aurora" />
      <div className="hr-grid" />
      <div className="hr-spot" />
      <div ref={orb1Ref} className="hr-orb hr-orb-1" />
      <div ref={orb2Ref} className="hr-orb hr-orb-2" />
      <div className="hr-orb hr-orb-3" />

      <div className="hr-corner tl" />
      <div className="hr-corner tr" />
      <div className="hr-corner bl" />
      <div className="hr-corner br" />

      {/* ════════ MAIN GRID ════════ */}
      <div className="hr-wrap">
        {/* LEFT */}
        <div className="hr-left">
          <a href="#about" className="hr-badge">
            <span className="hr-badge-pip" />
            New · Karachi&rsquo;s Newest Tech Academy
            <span className="hr-badge-arrow">→</span>
          </a>

          <span className="hr-eyebrow">
            <span className="hr-eyebrow-bar" />
            Learn · Build · Get Hired
          </span>

          <h1 className="hr-h1">
            <span className="hr-h1-line">Build Real Skills.</span>
            <span className="hr-h1-line">
              Land <span className="hr-h1-em">Real Jobs.</span>
            </span>
          </h1>

          <p className="hr-sub">
            DevVerse Academy delivers industry-grade courses in web development,
            AI, and beyond — built by mentors who actually ship products. Live,
            on-camera, project-driven learning that gets you hired.
          </p>

          <div className="hr-ctas">
            <a ref={ctaRef} href="#courses" className="hr-btn-primary">
              <span>Explore Courses</span>
              <span className="hr-btn-arrow">→</span>
            </a>
            <a href="#about" className="hr-btn-ghost">
              <span className="hr-btn-play">▶</span>
              Watch Intro
            </a>
          </div>

          {/* Trust strip — initial-stage appropriate */}
          <div className="hr-trust">
            <div className="hr-trust-icon">★</div>
            <span className="hr-trust-text">
              <strong>Limited seats</strong> · First Batch
            </span>
            <div className="hr-trust-divider" />
            <span className="hr-trust-mini">
              <span className="hr-trust-dot" />
              Live Enrolment Open
            </span>
          </div>
        </div>

        {/* RIGHT — PREMIUM 3D ACADEMY SCENE */}
        <div className="hr-scene" aria-hidden="true">
          <div className="hr-scene-inner" ref={sceneRef}>
            {/* Ambient depth glows */}
            <div className="hr-scene-glow" />
            <div className="hr-scene-glow-2" />

            {/* Concentric rings with gradient borders */}
            <div className="hr-ring hr-ring-1" />
            <div className="hr-ring hr-ring-2" />
            <div className="hr-ring hr-ring-3" />

            {/* Orbiting gradient particles */}
            <div className="hr-particle" style={{ left: "92%", top: "44%" }} />
            <div className="hr-particle" style={{ left: "8%",  top: "56%" }} />
            <div className="hr-particle" style={{ left: "50%", top: "2%"  }} />
            <div className="hr-particle" style={{ left: "50%", top: "98%" }} />

            {/* Floating tech badges */}
            {FLOAT_BADGES.map((b) => (
              <div
                key={b.label}
                className="hr-float-badge"
                style={{
                  ["--bx" as string]: `${b.x}px`,
                  ["--by" as string]: `${b.y}px`,
                  ["--bz" as string]: `${b.z}px`,
                  ["--br" as string]: `${b.rot}deg`,
                  ["--badge-tint" as string]: b.tint,
                  animation: `hrFloatIn 0.9s var(--ease-out) forwards ${b.delay}s, hrFloatBob ${5 + b.delay}s ease-in-out infinite ${b.delay + 0.6}s`,
                }}
              >
                <span className="hr-float-badge-icon">{TechIcon[b.icon] as ReactNode}</span>
                {b.label}
              </div>
            ))}

            {/* ── CENTRAL CARD — dark sophisticated glass ── */}
            <div className="hr-center">
              <div className="hr-center-shimmer" />

              <div className="hr-center-topbar">
                <span className="hr-center-live">
                  <span className="hr-center-live-dot" />
                  Live · Karachi
                </span>
                <span className="hr-center-ref">BATCH 01</span>
              </div>

              <div className="hr-center-logo">
                <Image
                  src="/logo.png"
                  alt="DevVerse Academy"
                  fill
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>

              <div className="hr-center-name">
                Dev<em>Verse</em> Academy
              </div>
              <div className="hr-center-tag">Next-Gen IT Education</div>

              <div className="hr-center-stats">
                <div className="hr-center-stat">
                  <span className="hr-center-stat-val">6</span>
                  <span className="hr-center-stat-key">Tracks</span>
                </div>
                <div className="hr-center-stat">
                  <span className="hr-center-stat-val">100%</span>
                  <span className="hr-center-stat-key">Live</span>
                </div>
                <div className="hr-center-stat">
                  <span className="hr-center-stat-val">1:1</span>
                  <span className="hr-center-stat-key">Mentor</span>
                </div>
              </div>

              <div className="hr-center-enrol">
                <span className="hr-center-enrol-label">Enrolment Open</span>
                <span className="hr-center-enrol-arrow">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="hr-stats">
        {STATS.map((s, i) => (
          <AnimatedStat key={s.label} stat={s} idx={i} />
        ))}
      </div>

      {/* ── Tags carousel ── */}
      <div className="hr-tags">
        <div className="hr-tags-track">
          {doubled.map((tag, i) => (
            <span key={i} className="hr-tag">
              <span className="hr-tag-dot" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
