"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM HERO v3
   Split layout · 3D academy scene · Parallax · Magnetic CTAs
   Initial-stage stats · Fully responsive
═══════════════════════════════════════════════════════════════ */

const STATS = [
  { num: "1st",   label: "Batch Starting Soon" },
  { num: "6",     label: "Premium Courses"     },
  { num: "100%",  label: "Live Mentorship"     },
  { num: "3 Mo",  label: "Each Track"          },
];

const TAGS = [
  "Ms.Word", "Excel", "powerpoint", "Html", "Css", "JavaScript",
  "TypeScript", "React.js", "Next.js", "TailwindCss", "OpenAI Agents SDK", "Python",
  "Prompt Engineerig", "Ai", "Ai Automation", "N8N",
];

/* 3D floating course badges around centerpiece */
const FLOAT_BADGES = [
  { label: "Python",       icon: "🐍", x: -160, y: -80,  z: 40,  rot: -12, color: "#a78bfa", delay: 0.3 },
  { label: "React",        icon: "⚛",  x:  170, y: -110, z: 60,  rot:  10, color: "#3b82f6", delay: 0.5 },
  { label: "OpenAI",       icon: "✦",  x: -190, y:  90,  z: 30,  rot:   8, color: "#6366f1", delay: 0.7 },
  { label: "Web Dev",      icon: "</>",x:  180, y:  100, z: 50,  rot: -8,  color: "#0ea5e9", delay: 0.9 },
  { label: "Prompt Eng.",  icon: "✨", x:   30, y: -180, z: 20,  rot:  4,  color: "#ec4899", delay: 1.1 },
  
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

        /* Ambient glow behind scene */
        .hr-scene-glow {
          position: absolute;
          inset: 12% 12%;
          background: var(--grad-brand);
          filter: blur(60px);
          opacity: 0.30;
          border-radius: 50%;
          animation: hrSceneGlow 6s ease-in-out infinite alternate;
          z-index: 0;
        }
        @keyframes hrSceneGlow {
          from { opacity: 0.25; transform: scale(1); }
          to   { opacity: 0.42; transform: scale(1.08); }
        }

        /* Concentric rings */
        .hr-ring {
          position: absolute;
          left: 50%; top: 50%;
          border: 1.5px dashed rgba(99,102,241,0.22);
          border-radius: 50%;
          transform: translate(-50%, -50%) translateZ(-20px);
          animation: hrSpin 40s linear infinite;
        }
        .hr-ring-1 { width: 78%; height: 78%; }
        .hr-ring-2 {
          width: 95%; height: 95%;
          border-color: rgba(236,72,153,0.18);
          animation-direction: reverse;
          animation-duration: 50s;
        }
        @keyframes hrSpin { to { transform: translate(-50%, -50%) translateZ(-20px) rotate(360deg); } }

        /* Particles (decorative dots on rings) */
        .hr-particle {
          position: absolute;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--brand);
          box-shadow: 0 0 12px var(--brand-glow);
          transform: translateZ(20px);
        }

        /* Central card with logo */
        .hr-center {
          position: absolute;
          left: 50%; top: 50%;
          width: 56%;
          aspect-ratio: 1 / 1;
          transform: translate(-50%, -50%) translateZ(60px);
          background: rgba(255,255,255,0.88);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1.5px solid rgba(255,255,255,0.85);
          border-radius: 32px;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.8) inset,
            0 30px 80px rgba(8,9,12,0.15),
            0 12px 32px rgba(37,99,235,0.18);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          padding: 16px;
          animation: hrCenterBob 6s ease-in-out infinite;
        }
        @keyframes hrCenterBob {
          0%, 100% { transform: translate(-50%, -50%) translateZ(60px) translateY(0px); }
          50%       { transform: translate(-50%, -50%) translateZ(60px) translateY(-8px); }
        }

        .hr-center::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: var(--grad-brand);
          border-radius: 32px 32px 0 0;
        }
        .hr-center::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.7) 0%, transparent 55%);
          pointer-events: none;
          border-radius: 32px;
        }

        .hr-center-logo {
          width: 42%;
          aspect-ratio: 1 / 1;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hr-center-name {
          font-family: var(--font-sans);
          font-size: clamp(18px, 2vw, 24px);
          font-weight: 800;
          color: var(--ink);
          letter-spacing: -0.025em;
          line-height: 1;
          position: relative;
          z-index: 1;
        }
        .hr-center-name em {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .hr-center-loc {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          background: var(--brand-soft);
          border: 1px solid var(--brand-line);
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 9.5px;
          font-weight: 600;
          color: var(--brand);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          position: relative;
          z-index: 1;
        }
        .hr-center-loc-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--brand);
        }

        /* Floating 3D badges around centerpiece */
        .hr-float-badge {
          position: absolute;
          left: 50%; top: 50%;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          border: 1.5px solid rgba(255,255,255,0.95);
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          box-shadow:
            0 10px 28px rgba(8,9,12,0.10),
            0 4px 12px rgba(8,9,12,0.05);
          white-space: nowrap;
          will-change: transform;
          opacity: 0;
        }
        .hr-float-badge-icon {
          font-size: 14px;
          line-height: 1;
        }
        @media (max-width: 600px) {
          .hr-float-badge { padding: 7px 12px; font-size: 11px; }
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

        {/* RIGHT — 3D ACADEMY SCENE */}
        <div className="hr-scene" aria-hidden="true">
          <div className="hr-scene-inner" ref={sceneRef}>
            <div className="hr-scene-glow" />
            <div className="hr-ring hr-ring-1" />
            <div className="hr-ring hr-ring-2" />

            {/* Ring particles */}
            <div className="hr-particle" style={{ left: "85%", top: "50%" }} />
            <div className="hr-particle" style={{ left: "15%", top: "50%", background: "#ec4899", boxShadow: "0 0 12px rgba(236,72,153,0.6)" }} />
            <div className="hr-particle" style={{ left: "50%", top: "5%",  background: "#10b981", boxShadow: "0 0 12px rgba(16,185,129,0.6)" }} />
            <div className="hr-particle" style={{ left: "50%", top: "95%", background: "#f59e0b", boxShadow: "0 0 12px rgba(245,158,11,0.6)" }} />

            {/* Floating badges around centerpiece */}
            {FLOAT_BADGES.map((b) => (
              <div
                key={b.label}
                className="hr-float-badge"
                style={{
                  ["--bx" as string]: `${b.x}px`,
                  ["--by" as string]: `${b.y}px`,
                  ["--bz" as string]: `${b.z}px`,
                  ["--br" as string]: `${b.rot}deg`,
                  animation: `hrFloatIn 0.8s var(--ease-out) forwards ${b.delay}s, hrFloatBob ${5 + (b.delay)}s ease-in-out infinite ${b.delay + 0.6}s`,
                  color: b.color,
                }}
              >
                <span className="hr-float-badge-icon">{b.icon}</span>
                {b.label}
              </div>
            ))}

            {/* Central card — logo + name */}
            <div className="hr-center">
              <div className="hr-center-logo">
                <Image
                  src="/logo.png"
                  alt="DevVerse Academy Logo"
                  fill
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>
              <div className="hr-center-name">
                Dev<em>Verse</em>
              </div>
              <div className="hr-center-loc">
                <span className="hr-center-loc-dot" />
                Karachi · PK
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
