"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM FOOTER
   Dark glass · Aurora glow · Animated grid · Magnetic socials
   GSAP scroll reveal · Newsletter form · Back-to-top
═══════════════════════════════════════════════════════════════ */

/* ── SVG Icons ── */
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.92 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const ChevronRight = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const COURSES_LINKS = [
  { label: "CIT — Computer Info Tech",     href: "#courses" },
  { label: "Web Development",              href: "#courses" },
  { label: "Python Programming",           href: "#courses" },
  { label: "IT Fundamentals",              href: "#courses" },
  { label: "Artificial Intelligence",      href: "#courses" },
  { label: "Prompt Engineering",           href: "#courses" },
];

const QUICK_LINKS = [
  { label: "Home",        href: "/"        },
  { label: "Courses",     href: "#courses" },
  { label: "About Us",    href: "#about"   },
  { label: "Contact",     href: "#enroll"  },
  { label: "Enroll Now",  href: "#enroll"  },
];

export default function Footer() {
  const topBtnRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  /* Back-to-top visibility */
  useEffect(() => {
    const onScroll = () => {
      if (!topBtnRef.current) return;
      if (window.scrollY > 500) {
        topBtnRef.current.classList.add("ft-top-btn--visible");
      } else {
        topBtnRef.current.classList.remove("ft-top-btn--visible");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* GSAP entrance (lazy import) */
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(
          ".ft-brand-col",
          { x: -24, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.75, ease: "power3.out",
            scrollTrigger: { trigger: ".ft", start: "top 90%" },
          }
        );
        gsap.fromTo(
          ".ft-col",
          { y: 24, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: "power2.out",
            scrollTrigger: { trigger: ".ft", start: "top 90%" }, delay: 0.18,
          }
        );
        gsap.fromTo(
          ".ft-bottom",
          { opacity: 0 },
          {
            opacity: 1, duration: 0.65, ease: "power2.out",
            scrollTrigger: { trigger: ".ft-bottom", start: "top 98%" }, delay: 0.3,
          }
        );
      } catch {
        /* GSAP not available, fail silently */
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubbed(true);
      setTimeout(() => { setSubbed(false); setEmail(""); }, 3000);
    }
  };

  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        /* ════ FOOTER ROOT ════ */
        .ft {
          position: relative;
          isolation: isolate;
          background: #06070a;
          color: rgba(255,255,255,0.7);
          overflow: hidden;
        }

        /* Aurora gradient backdrop */
        .ft::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 15% 0%, rgba(99,102,241,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 85% 100%, rgba(37,99,235,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 40% 30% at 50% 50%, rgba(236,72,153,0.10) 0%, transparent 60%);
          pointer-events: none;
          z-index: 0;
        }

        /* Grid lines */
        .ft-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%);
          z-index: 0;
          pointer-events: none;
        }

        .ft-blob {
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          filter: blur(80px);
        }
        .ft-blob-1 {
          bottom: -200px; left: -120px;
          background: radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%);
          animation: ftBlob1 14s ease-in-out infinite alternate;
        }
        .ft-blob-2 {
          top: -150px; right: 0;
          width: 380px; height: 380px;
          background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%);
          animation: ftBlob2 16s ease-in-out infinite alternate;
        }
        @keyframes ftBlob1 { from { transform: translate(0,0); } to { transform: translate(40px,-30px); } }
        @keyframes ftBlob2 { from { transform: translate(0,0); } to { transform: translate(-30px,40px); } }

        /* Top sweep line */
        .ft-accent {
          height: 3px;
          background: linear-gradient(90deg, #2563eb 0%, #6366f1 25%, #ec4899 50%, #6366f1 75%, #2563eb 100%);
          background-size: 250% 100%;
          animation: ftSweep 5s linear infinite;
          position: relative;
          z-index: 1;
        }
        @keyframes ftSweep {
          0%   { background-position: 250% 0; }
          100% { background-position: -250% 0; }
        }

        /* ════ TOP CTA BAND ════ */
        .ft-top-band {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
          padding: 60px 32px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .ft-top-text { max-width: 540px; }
        .ft-top-h {
          font-family: var(--font-serif);
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 400;
          color: #fff;
          letter-spacing: -0.025em;
          line-height: 1.08;
          margin-bottom: 10px;
        }
        .ft-top-h em {
          font-style: italic;
          background: linear-gradient(90deg, #a5b4fc, #f9a8d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .ft-top-sub {
          font-size: 15px;
          color: rgba(255,255,255,0.55);
          line-height: 1.65;
        }
        .ft-top-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 30px;
          background: #fff;
          color: #06070a;
          font-size: 14.5px;
          font-weight: 700;
          letter-spacing: -0.01em;
          text-decoration: none;
          border-radius: 14px;
          position: relative;
          overflow: hidden;
          transition: transform 0.25s var(--ease), box-shadow 0.3s;
          box-shadow: 0 10px 28px rgba(0,0,0,0.35);
          white-space: nowrap;
        }
        .ft-top-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ft-top-cta:hover {
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 14px 36px rgba(99,102,241,0.45);
        }
        .ft-top-cta:hover::before { opacity: 1; }
        .ft-top-cta > * { position: relative; z-index: 1; }
        .ft-top-cta-arrow { transition: transform 0.25s var(--spring); }
        .ft-top-cta:hover .ft-top-cta-arrow { transform: translateX(4px); }

        /* ════ MAIN GRID ════ */
        .ft-main {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
          padding: 56px 32px 48px;
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
          gap: 56px;
        }

        /* ── BRAND COLUMN ── */
        .ft-brand-col {}
        .ft-logo-wrap {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 22px;
          text-decoration: none;
        }
        .ft-logo-hex {
          width: 46px; height: 46px;
          background: var(--grad-brand);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          flex-shrink: 0;
          transition: transform 0.5s var(--spring);
          color: #fff;
          position: relative;
        }
        .ft-logo-wrap:hover .ft-logo-hex {
          transform: rotate(60deg) scale(1.1);
        }
        .ft-brand-name {
          display: block;
          font-family: var(--font-sans);
          font-size: 18px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.025em;
          line-height: 1.1;
        }
        .ft-brand-name em {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          background: linear-gradient(90deg, #a5b4fc, #f9a8d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .ft-brand-tag {
          display: block;
          font-family: var(--font-mono);
          font-size: 10px;
          color: #818cf8;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 3px;
        }
        .ft-tagline {
          font-size: 14px;
          color: rgba(255,255,255,0.52);
          line-height: 1.75;
          margin: 0 0 26px;
          max-width: 320px;
        }

        /* Socials */
        .ft-socials {
          display: flex;
          gap: 10px;
          margin-bottom: 28px;
        }
        .ft-social {
          width: 42px; height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.5);
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 11px;
          text-decoration: none;
          transition: all 0.3s var(--ease);
          position: relative;
          overflow: hidden;
        }
        .ft-social::before {
          content: '';
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .ft-social--ig::before { background: linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045); }
        .ft-social--li::before { background: #0077b5; }
        .ft-social--tw::before { background: #1d1d1d; }
        .ft-social:hover {
          color: #fff;
          border-color: transparent;
          transform: translateY(-3px) scale(1.06);
          box-shadow: 0 10px 24px rgba(0,0,0,0.4);
        }
        .ft-social:hover::before { opacity: 1; }
        .ft-social svg { position: relative; z-index: 1; }

        /* Newsletter */
        .ft-newsletter {
          display: flex;
          gap: 0;
          position: relative;
        }
        .ft-newsletter-input {
          flex: 1;
          height: 44px;
          padding: 0 14px;
          font-size: 13px;
          font-family: var(--font-sans);
          color: #fff;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-right: none;
          border-radius: 10px 0 0 10px;
          outline: none;
          transition: all 0.22s;
        }
        .ft-newsletter-input::placeholder { color: rgba(255,255,255,0.35); }
        .ft-newsletter-input:focus {
          background: rgba(255,255,255,0.08);
          border-color: rgba(99,102,241,0.5);
          box-shadow: 0 0 0 4px rgba(99,102,241,0.12);
        }
        .ft-newsletter-btn {
          height: 44px;
          padding: 0 22px;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          background: var(--grad-brand);
          border: none;
          border-radius: 0 10px 10px 0;
          cursor: pointer;
          transition: all 0.22s var(--ease);
          white-space: nowrap;
          letter-spacing: -0.01em;
        }
        .ft-newsletter-btn:hover {
          box-shadow: 0 6px 20px rgba(99,102,241,0.5);
        }
        .ft-newsletter-success {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: #4ade80;
          font-weight: 600;
        }
        .ft-newsletter-success-dot {
          width: 7px; height: 7px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(74,222,128,0.18);
        }

        /* ── COLUMN HEADINGS ── */
        .ft-col-title {
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin: 0 0 22px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ft-col-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(255,255,255,0.12), transparent);
        }

        /* ── LINKS ── */
        .ft-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ft-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 0;
          font-size: 13.5px;
          color: rgba(255,255,255,0.52);
          text-decoration: none;
          transition: all 0.25s var(--ease);
          position: relative;
        }
        .ft-link svg {
          opacity: 0;
          transform: translateX(-4px);
          transition: all 0.25s var(--ease);
          flex-shrink: 0;
          color: #818cf8;
        }
        .ft-link:hover {
          color: #fff;
          padding-left: 10px;
        }
        .ft-link:hover svg {
          opacity: 1;
          transform: translateX(0);
        }

        /* ── CONTACT ── */
        .ft-contact-items {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .ft-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .ft-contact-icon {
          width: 36px; height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99,102,241,0.12);
          border: 1px solid rgba(99,102,241,0.25);
          color: #a5b4fc;
          flex-shrink: 0;
          border-radius: 9px;
          transition: all 0.3s var(--ease);
        }
        .ft-contact-item:hover .ft-contact-icon {
          background: var(--grad-brand);
          color: #fff;
          border-color: transparent;
          transform: scale(1.1) rotate(-6deg);
        }
        .ft-contact-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          display: block;
          margin-bottom: 3px;
          font-weight: 600;
        }
        .ft-contact-val {
          font-size: 13.5px;
          color: rgba(255,255,255,0.78);
          text-decoration: none;
          transition: color 0.25s ease;
          display: block;
          line-height: 1.4;
          font-weight: 500;
        }
        .ft-contact-val:hover { color: #a5b4fc; }

        /* ── DIVIDER ── */
        .ft-divider {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .ft-divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        }

        /* ── BOTTOM BAR ── */
        .ft-bottom {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
          padding: 24px 32px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
        }
        .ft-copy {
          font-size: 12.5px;
          color: rgba(255,255,255,0.4);
          font-family: var(--font-mono);
        }
        .ft-copy span {
          background: linear-gradient(90deg, #a5b4fc, #f9a8d4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
        }
        .ft-copy .ft-heart { color: #ec4899; }

        .ft-bottom-links {
          display: flex;
          align-items: center;
          gap: 22px;
        }
        .ft-bottom-link {
          font-size: 12.5px;
          color: rgba(255,255,255,0.4);
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .ft-bottom-link:hover { color: #a5b4fc; }
        .ft-bottom-sep {
          width: 1px;
          height: 12px;
          background: rgba(255,255,255,0.12);
        }

        /* ── BACK TO TOP ── */
        .ft-top-btn {
          position: fixed;
          bottom: 32px;
          right: 32px;
          width: 48px; height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--grad-brand);
          color: #fff;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 14px;
          cursor: pointer;
          z-index: 999;
          transition: all 0.35s var(--ease);
          opacity: 0;
          transform: translateY(20px) scale(0.85);
          pointer-events: none;
          box-shadow: 0 10px 28px rgba(99,102,241,0.45);
        }
        .ft-top-btn--visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          pointer-events: all;
        }
        .ft-top-btn:hover {
          transform: translateY(-4px) scale(1.08);
          box-shadow: 0 14px 32px rgba(99,102,241,0.6);
        }

        .ft-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 700;
          padding: 3px 9px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border-radius: 999px;
          margin-left: 8px;
          vertical-align: middle;
        }
        .ft-badge--new { background: rgba(34,197,94,0.14); color: #4ade80; border: 1px solid rgba(34,197,94,0.3); }
        .ft-badge--hot { background: rgba(236,72,153,0.14); color: #f9a8d4; border: 1px solid rgba(236,72,153,0.3); }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .ft-main { grid-template-columns: 1fr 1fr; gap: 40px; }
        }
        @media (max-width: 700px) {
          .ft-main { grid-template-columns: 1fr; padding: 44px 22px 36px; gap: 32px; }
          .ft-top-band { padding: 44px 22px 28px; flex-direction: column; align-items: flex-start; }
          .ft-bottom {
            flex-direction: column;
            align-items: flex-start;
            padding: 20px 22px 28px;
          }
          .ft-top-btn { bottom: 20px; right: 20px; width: 44px; height: 44px; }
        }
      `}</style>

      <footer className="ft">
        <div className="ft-grid" />
        <div className="ft-blob ft-blob-1" />
        <div className="ft-blob ft-blob-2" />

        {/* Sweep line */}
        <div className="ft-accent" />

        {/* ─── TOP CTA BAND ─── */}
        <div className="ft-top-band">
          <div className="ft-top-text">
            <h3 className="ft-top-h">
              Ready to launch your <em>tech career?</em>
            </h3>
            <p className="ft-top-sub">
              Join our first batch and learn the right way — with real mentors,
              real projects, and the skills shaping the next decade of tech.
            </p>
          </div>
          <a href="#enroll" className="ft-top-cta">
            <span>Get Started</span>
            <span className="ft-top-cta-arrow">→</span>
          </a>
        </div>

        {/* ─── MAIN GRID ─── */}
        <div className="ft-main">

          {/* Brand */}
          <div className="ft-brand-col">
            <Link href="/" className="ft-logo-wrap">
              <div className="ft-logo-hex">D</div>
              <div>
                <span className="ft-brand-name">
                  Dev<em>Verse</em>
                </span>
                <span className="ft-brand-tag">Next-Gen IT Education</span>
              </div>
            </Link>

            <p className="ft-tagline">
              Empowering the next generation of tech talent in Pakistan with
              world-class IT education, hands-on training, and industry-ready skills.
            </p>

            <div className="ft-socials">
              <a
                href="https://www.instagram.com/devverse_academy/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social ft-social--ig"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/devverse-academy-6073b5411/"
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social ft-social--li"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href="#"
                className="ft-social ft-social--tw"
                aria-label="Twitter / X"
              >
                <TwitterIcon />
              </a>
            </div>

            <form className="ft-newsletter" onSubmit={handleNewsletter}>
              <input
                type="email"
                className="ft-newsletter-input"
                placeholder="Get updates via email..."
                aria-label="Newsletter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="ft-newsletter-btn">Subscribe</button>
            </form>
            {subbed && (
              <div className="ft-newsletter-success">
                <span className="ft-newsletter-success-dot" />
                Subscribed! Welcome to the family.
              </div>
            )}
          </div>

          {/* Courses */}
          <div className="ft-col">
            <h3 className="ft-col-title">Our Courses</h3>
            <ul className="ft-links">
              {COURSES_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="ft-link">
                    <ChevronRight />
                    <span>{label}</span>
                    {label.includes("Artificial") && <span className="ft-badge ft-badge--hot">Hot</span>}
                    {label.includes("Prompt") && <span className="ft-badge ft-badge--new">New</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="ft-col">
            <h3 className="ft-col-title">Quick Links</h3>
            <ul className="ft-links">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="ft-link">
                    <ChevronRight />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="ft-col">
            <h3 className="ft-col-title">Contact Us</h3>
            <div className="ft-contact-items">
              <div className="ft-contact-item">
                <div className="ft-contact-icon"><PhoneIcon /></div>
                <div>
                  <span className="ft-contact-label">Phone</span>
                  <a href="tel:+923710026378" className="ft-contact-val">+92 371 002 6378</a>
                </div>
              </div>
              <div className="ft-contact-item">
                <div className="ft-contact-icon"><MailIcon /></div>
                <div>
                  <span className="ft-contact-label">Email</span>
                  <a href="mailto:Fizanaazz321@gmail.com" className="ft-contact-val">Fizanaazz321@gmail.com</a>
                </div>
              </div>
              <div className="ft-contact-item">
                <div className="ft-contact-icon"><InstagramIcon /></div>
                <div>
                  <span className="ft-contact-label">Instagram</span>
                  <a
                    href="https://www.instagram.com/devverse_academy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ft-contact-val"
                  >
                    @devverse_academy
                  </a>
                </div>
              </div>
              <div className="ft-contact-item">
                <div className="ft-contact-icon"><MapPinIcon /></div>
                <div>
                  <span className="ft-contact-label">Location</span>
                  <span className="ft-contact-val">Karachi, Pakistan</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="ft-divider">
          <div className="ft-divider-line" />
        </div>

        {/* Bottom */}
        <div className="ft-bottom">
          <p className="ft-copy">
            © {year} <span>DevVerse Academy</span>. Built with{" "}
            <span className="ft-heart">❤</span> in Pakistan.
          </p>
          <div className="ft-bottom-links">
            <Link href="#" className="ft-bottom-link">Privacy Policy</Link>
            <div className="ft-bottom-sep" />
            <Link href="#" className="ft-bottom-link">Terms of Use</Link>
            <div className="ft-bottom-sep" />
            <Link href="#enroll" className="ft-bottom-link">Enroll Now →</Link>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <button
        ref={topBtnRef}
        className="ft-top-btn"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUpIcon />
      </button>
    </>
  );
}
