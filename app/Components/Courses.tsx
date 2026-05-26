"use client";

import React, { useEffect, useRef, useState } from "react";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM COURSES
   3D tilt cards · Glass surfaces · Magnetic CTAs
   Smooth filter transitions · SVG course visuals
═══════════════════════════════════════════════════════════════ */

/* ══ COURSE VISUALS ══ */

function VisualCIT() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <rect x="40" y="20" width="80" height="56" rx="6" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
      <rect x="48" y="30" width="64" height="8" rx="2" fill="#22c55e" opacity=".25" />
      <rect x="48" y="42" width="48" height="4" rx="1" fill="#94a3b8" opacity=".5" />
      <rect x="48" y="50" width="56" height="4" rx="1" fill="#94a3b8" opacity=".4" />
      <rect x="48" y="58" width="40" height="4" rx="1" fill="#94a3b8" opacity=".3" />
      <rect x="160" y="20" width="80" height="56" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" />
      <rect x="168" y="28" width="64" height="6" rx="1" fill="#3b82f6" opacity=".22" />
      <rect x="168" y="38" width="64" height="18" rx="3" fill="#dbeafe" stroke="#93c5fd" strokeWidth="0.8" />
      <text x="200" y="51" fill="#2563eb" fontSize="9" textAnchor="middle" fontWeight="500">Sheet</text>
      <rect x="168" y="60" width="28" height="12" rx="2" fill="#3b82f6" opacity=".18" />
      <text x="182" y="70" fill="#2563eb" fontSize="8" textAnchor="middle">SUM</text>
      <rect x="60"  y="84" width="40" height="26" rx="4" fill="#dbeafe" stroke="#93c5fd" strokeWidth="0.8" />
      <text x="80"  y="101" fill="#2563eb" fontSize="9" textAnchor="middle" fontWeight="500">Word</text>
      <rect x="114" y="84" width="52" height="26" rx="4" fill="#fef3c7" stroke="#fcd34d" strokeWidth="0.8" />
      <text x="140" y="101" fill="#d97706" fontSize="9" textAnchor="middle" fontWeight="500">PowerPoint</text>
      <rect x="180" y="84" width="40" height="26" rx="4" fill="#dcfce7" stroke="#86efac" strokeWidth="0.8" />
      <text x="200" y="101" fill="#16a34a" fontSize="9" textAnchor="middle" fontWeight="500">Excel</text>
    </svg>
  );
}

function VisualWebDev() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <rect x="30" y="18" width="220" height="94" rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
      <rect x="30" y="18" width="220" height="22" rx="8" fill="#1e293b" />
      <rect x="30" y="34" width="220" height="6" fill="#1e293b" />
      <circle cx="44" cy="29" r="4" fill="#ef4444" opacity=".75" />
      <circle cx="56" cy="29" r="4" fill="#f59e0b" opacity=".75" />
      <circle cx="68" cy="29" r="4" fill="#22c55e" opacity=".75" />
      <rect x="90" y="24" width="110" height="10" rx="2" fill="rgba(255,255,255,0.08)" />
      <text x="145" y="32" fill="rgba(255,255,255,0.5)" fontSize="7" textAnchor="middle">devverse.academy</text>
      <text x="44" y="56" fill="#f97316" fontSize="9" fontFamily="monospace">&lt;div</text>
      <text x="80" y="56" fill="#818cf8" fontSize="9" fontFamily="monospace"> class=</text>
      <text x="122" y="56" fill="#4ade80" fontSize="9" fontFamily="monospace">&quot;hero&quot;</text>
      <text x="157" y="56" fill="#f97316" fontSize="9" fontFamily="monospace">&gt;</text>
      <text x="52" y="68" fill="#0f172a" fontSize="9" fontFamily="monospace">Build.</text>
      <text x="52" y="80" fill="#f97316" fontSize="9" fontFamily="monospace">&lt;/div&gt;</text>
      <rect x="180" y="48" width="58" height="58" rx="4" fill="#1e293b" />
      <rect x="186" y="54" width="46" height="4" rx="1" fill="#3b82f6" opacity=".7" />
      <rect x="186" y="62" width="34" height="3" rx="1" fill="#475569" />
      <rect x="186" y="68" width="40" height="3" rx="1" fill="#475569" />
      <rect x="186" y="84" width="22" height="11" rx="2" fill="#3b82f6" />
      <text x="197" y="92" fill="#fff" fontSize="7" textAnchor="middle" fontWeight="500">Enroll</text>
    </svg>
  );
}

function VisualPython() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <rect x="24" y="14" width="232" height="102" rx="8" fill="#1e1e2e" />
      <rect x="24" y="14" width="232" height="16" rx="8" fill="#181825" />
      <rect x="24" y="22" width="232" height="8" fill="#181825" />
      <circle cx="36" cy="22" r="3.5" fill="#ef4444" opacity=".75" />
      <circle cx="46" cy="22" r="3.5" fill="#f59e0b" opacity=".75" />
      <circle cx="56" cy="22" r="3.5" fill="#22c55e" opacity=".75" />
      <text x="34" y="42" fill="#6272a4" fontSize="9" fontFamily="monospace">1</text>
      <text x="48" y="42" fill="#ff79c6" fontSize="9" fontFamily="monospace">def </text>
      <text x="72" y="42" fill="#50fa7b" fontSize="9" fontFamily="monospace">train_model</text>
      <text x="138" y="42" fill="#f8f8f2" fontSize="9" fontFamily="monospace">(data):</text>
      <text x="34" y="54" fill="#6272a4" fontSize="9" fontFamily="monospace">2</text>
      <text x="48" y="54" fill="#6272a4" fontSize="9" fontFamily="monospace" opacity=".7">  # fit model</text>
      <text x="34" y="66" fill="#6272a4" fontSize="9" fontFamily="monospace">3</text>
      <text x="48" y="66" fill="#f8f8f2" fontSize="9" fontFamily="monospace">  model = </text>
      <text x="104" y="66" fill="#8be9fd" fontSize="9" fontFamily="monospace">LinearReg</text>
      <text x="160" y="66" fill="#f8f8f2" fontSize="9" fontFamily="monospace">()</text>
      <text x="34" y="78" fill="#6272a4" fontSize="9" fontFamily="monospace">4</text>
      <text x="48" y="78" fill="#f8f8f2" fontSize="9" fontFamily="monospace">  model.</text>
      <text x="90" y="78" fill="#50fa7b" fontSize="9" fontFamily="monospace">fit</text>
      <text x="106" y="78" fill="#f8f8f2" fontSize="9" fontFamily="monospace">(data)</text>
      <text x="34" y="90" fill="#6272a4" fontSize="9" fontFamily="monospace">5</text>
      <text x="48" y="90" fill="#ff79c6" fontSize="9" fontFamily="monospace">  return </text>
      <text x="90" y="90" fill="#f8f8f2" fontSize="9" fontFamily="monospace">model</text>
      <rect x="24" y="102" width="232" height="14" fill="#11111b" />
      <text x="30" y="112" fill="#50fa7b" fontSize="8" fontFamily="monospace">&gt;&gt;&gt; </text>
      <text x="50" y="112" fill="#f8f8f2" fontSize="8" fontFamily="monospace">Trained — Accuracy: 97.3%</text>
    </svg>
  );
}

function VisualAI() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <circle cx="140" cy="65" r="24" fill="rgba(99,102,241,0.12)" stroke="#6366f1" strokeWidth="1.5" />
      <circle cx="140" cy="65" r="15" fill="rgba(99,102,241,0.22)" stroke="#6366f1" strokeWidth="1" />
      <circle cx="140" cy="65" r="7" fill="#6366f1" style={{ animation: "crAiPulse 2s ease-in-out infinite" }} />
      {[
        [50, 30],
        [230, 30],
        [40, 100],
        [240, 100],
        [90, 110],
        [190, 18],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <line x1={cx} y1={cy} x2="140" y2="65" stroke="rgba(99,102,241,0.28)" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx={cx} cy={cy} r="11" fill="rgba(99,102,241,0.08)" stroke="rgba(99,102,241,0.4)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r="4" fill="#818cf8" style={{ animation: `crAiPulse ${1.4 + i * 0.2}s ease-in-out infinite alternate` }} />
        </g>
      ))}
      <text x="140" y="68" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="700">AI</text>
      <text x="50" y="22" fill="#6b7280" fontSize="7" textAnchor="middle">Agent</text>
      <text x="230" y="22" fill="#6b7280" fontSize="7" textAnchor="middle">SDK</text>
      <text x="40" y="118" fill="#6b7280" fontSize="7" textAnchor="middle">OpenAI</text>
      <text x="240" y="118" fill="#6b7280" fontSize="7" textAnchor="middle">Tools</text>
      <style>{`@keyframes crAiPulse { from { opacity: .4; r: 3; } to { opacity: 1; r: 5; } }`}</style>
    </svg>
  );
}

function VisualPrompt() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <rect x="24" y="16" width="232" height="98" rx="8" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="1" />
      <rect x="110" y="26" width="130" height="30" rx="6" fill="#fbcfe8" stroke="#f9a8d4" strokeWidth="0.8" />
      <text x="175" y="38" fill="#9d174d" fontSize="8" textAnchor="middle" fontWeight="500">Write me a Python script</text>
      <text x="175" y="49" fill="#9d174d" fontSize="8" textAnchor="middle">to scrape a website.</text>
      <text x="238" y="62" fill="#a78bfa" fontSize="7">You</text>
      <rect x="36" y="68" width="148" height="40" rx="6" fill="#fff" stroke="#e9d5ff" strokeWidth="0.8" />
      <text x="110" y="81" fill="#374151" fontSize="8" textAnchor="middle" fontFamily="monospace">import requests</text>
      <text x="110" y="92" fill="#374151" fontSize="8" textAnchor="middle" fontFamily="monospace">from bs4 import BS4</text>
      <text x="110" y="102" fill="#374151" fontSize="8" textAnchor="middle" fontFamily="monospace">...</text>
      <text x="36" y="116" fill="#a78bfa" fontSize="7">AI Response</text>
      <path d="M174 59 L174 65" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#crArr)" />
      <defs>
        <marker id="crArr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#ec4899" />
        </marker>
      </defs>
    </svg>
  );
}

function VisualITFund() {
  return (
    <svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <rect x="30" y="20" width="60" height="90" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
      {[30, 44, 58, 72, 86].map((y, i) => (
        <g key={y}>
          <rect x="34" y={y + 20} width="52" height="10" rx="2" fill={i === 0 ? "#dbeafe" : i === 2 ? "#dcfce7" : "#f8fafc"} stroke="#e2e8f0" strokeWidth="0.8" />
          <circle cx="80" cy={y + 25} r="2.5" fill={i === 0 ? "#3b82f6" : i === 2 ? "#22c55e" : "#94a3b8"} />
        </g>
      ))}
      <text x="60" y="118" fill="#94a3b8" fontSize="7" textAnchor="middle">Server</text>
      <line x1="90" y1="65" x2="140" y2="45" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
      <line x1="90" y1="65" x2="140" y2="65" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
      <line x1="90" y1="65" x2="140" y2="85" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
      <rect x="120" y="56" width="28" height="16" rx="3" fill="#1e293b" />
      <circle cx="128" cy="64" r="2" fill="#22c55e" />
      <circle cx="136" cy="64" r="2" fill="#22c55e" opacity=".6" />
      <circle cx="144" cy="64" r="2" fill="#f59e0b" />
      {[35, 55, 75].map((y, i) => (
        <g key={y}>
          <line x1="148" y1="64" x2="172" y2={y + 6} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 2" />
          <rect x="172" y={y} width="36" height="22" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.8" />
          <rect x="175" y={y + 3} width="30" height="12" rx="2" fill={i === 0 ? "#dbeafe" : i === 1 ? "#fef3c7" : "#f0fdf4"} />
          <text x="190" y={y + 32} fill="#94a3b8" fontSize="6" textAnchor="middle">{["PC", "Laptop", "Device"][i]}</text>
        </g>
      ))}
      <ellipse cx="240" cy="30" rx="22" ry="13" fill="#eff6ff" stroke="#93c5fd" strokeWidth="0.8" />
      <ellipse cx="228" cy="34" rx="12" ry="9" fill="#eff6ff" stroke="#93c5fd" strokeWidth="0.8" />
      <ellipse cx="250" cy="34" rx="14" ry="9" fill="#eff6ff" stroke="#93c5fd" strokeWidth="0.8" />
      <text x="240" y="34" fill="#2563eb" fontSize="8" textAnchor="middle" fontWeight="500">Cloud</text>
    </svg>
  );
}

const VISUALS: Record<string, React.ReactElement> = {
  cit:    <VisualCIT />,
  webdev: <VisualWebDev />,
  python: <VisualPython />,
  ai:     <VisualAI />,
  prompt: <VisualPrompt />,
  itfund: <VisualITFund />,
};

const VISUAL_BG: Record<string, string> = {
  cit:    "linear-gradient(135deg,#f0fdf4 0%,#dcfce7 100%)",
  webdev: "linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)",
  python: "linear-gradient(135deg,#1e1e2e 0%,#181825 100%)",
  ai:     "linear-gradient(135deg,#f5f3ff 0%,#e0e7ff 100%)",
  prompt: "linear-gradient(135deg,#fdf2f8 0%,#fce7f3 100%)",
  itfund: "linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%)",
};

const ACCENT: Record<string, string> = {
  cit:    "#22c55e",
  webdev: "#3b82f6",
  python: "#a78bfa",
  ai:     "#6366f1",
  prompt: "#ec4899",
  itfund: "#0ea5e9",
};

/* ══ DATA ══ */
interface Course {
  id: string;
  category: string;
  badge: string;
  title: string;
  desc: string;
  topics: string[];
  level: string;
  duration: string;
}

const COURSES: Course[] = [
  {
    id: "cit",
    category: "Foundation",
    badge: "Beginner",
    title: "Computer Information Technology",
    desc: "Master essential office productivity tools used in every modern workplace — from document creation to spreadsheet analysis and presentations.",
    topics: ["MS Word", "Excel", "PowerPoint", "Outlook", "File Management"],
    level: "Beginner",
    duration: "6 Weeks",
  },
  {
    id: "webdev",
    category: "Development",
    badge: "Popular",
    title: "Web Development",
    desc: "Build fully responsive, modern websites from scratch — semantic HTML, advanced CSS layouts and dynamic JavaScript.",
    topics: ["HTML5", "CSS3", "JavaScript", "Flexbox & Grid", "Responsive Design"],
    level: "Beginner → Intermediate",
    duration: "10 Weeks",
  },
  {
    id: "python",
    category: "Development",
    badge: "In Demand",
    title: "Python Programming",
    desc: "From syntax basics to real-world applications — Python for automation, data handling, scripting and a strong base for AI/ML.",
    topics: ["Syntax", "OOP", "File I/O", "Libraries", "Automation"],
    level: "Beginner → Intermediate",
    duration: "8 Weeks",
  },
  {
    id: "ai",
    category: "AI & Tech",
    badge: "New",
    title: "AI & Automation with OpenAI",
    desc: "Harness the power of LLMs to build intelligent automation pipelines. Work with OpenAI APIs, Agents SDK and real workflows.",
    topics: ["OpenAI API", "Agents SDK", "RAG Systems", "Function Calling"],
    level: "Intermediate",
    duration: "8 Weeks",
  },
  {
    id: "prompt",
    category: "AI & Tech",
    badge: "Trending",
    title: "Prompt Engineering",
    desc: "The art and science of communicating with AI. Master techniques to craft precise prompts that get consistent, high-quality outputs.",
    topics: ["Chain-of-Thought", "Few-Shot", "System Prompts", "RAG", "GPT-4 & Claude"],
    level: "All Levels",
    duration: "4 Weeks",
  },
  {
    id: "itfund",
    category: "Foundation",
    badge: "Essential",
    title: "IT Fundamentals",
    desc: "Build a rock-solid foundation in computing, networking, operating systems and cybersecurity basics before diving into specialised tracks.",
    topics: ["Networking", "OS Basics", "Hardware", "Cloud", "Cybersecurity"],
    level: "Beginner",
    duration: "6 Weeks",
  },
];

const TABS = ["All", "Foundation", "Development", "AI & Tech"];

/* ══ Scroll Reveal ══ */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".cr-reveal");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("cr-visible");
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ══ COURSE CARD ══ */
function CourseCard({ course, delay }: { course: Course; delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y - r.height / 2) / r.height) * -7;
    const ry = ((x - r.width / 2) / r.width) * 7;
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div className={`cr-card-wrap cr-reveal cr-d${delay}`}>
      <div className="cr-card" ref={cardRef} onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="cr-card-shine" />
        <div className="cr-card-topbar" style={{ background: `linear-gradient(90deg, ${ACCENT[course.id]}, ${ACCENT[course.id]}80)` }} />

        <div className="cr-card-visual" style={{ background: VISUAL_BG[course.id] }}>
          {VISUALS[course.id]}
          <div className="cr-card-visual-shine" />
        </div>

        <div className="cr-card-body">
          <span className="cr-card-badge" style={{ background: `${ACCENT[course.id]}15`, color: ACCENT[course.id], borderColor: `${ACCENT[course.id]}30` }}>
            <span className="cr-card-badge-dot" style={{ background: ACCENT[course.id] }} />
            {course.badge}
          </span>
          <h3 className="cr-card-title">{course.title}</h3>
          <p className="cr-card-desc">{course.desc}</p>

          <div className="cr-card-topics">
            {course.topics.map((t) => (
              <span className="cr-topic" key={t}>
                {t}
              </span>
            ))}
          </div>

          <div className="cr-card-footer">
            <div className="cr-card-meta">
              <span className="cr-card-level">{course.level}</span>
              <span className="cr-card-duration">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {course.duration}
              </span>
            </div>
            <a href="#enroll" className="cr-card-cta">
              Enroll <span className="cr-cta-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══ MAIN ══ */
export default function Courses() {
  const [activeTab, setActiveTab] = useState("All");
  useReveal();

  const filtered =
    activeTab === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === activeTab);

  return (
    <section className="cr-root" id="courses">
      <style>{`
        /* ══ ROOT ══ */
        .cr-root {
          position: relative;
          isolation: isolate;
          background: linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
          padding: 120px 28px 110px;
          overflow: hidden;
        }
        .cr-bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(8,9,12,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(8,9,12,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 85% 60% at 50% 30%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 85% 60% at 50% 30%, black 30%, transparent 80%);
          z-index: 0;
          pointer-events: none;
        }
        .cr-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 0;
          pointer-events: none;
        }
        .cr-blob-1 {
          top: -100px; left: -80px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          animation: crBlobF1 13s ease-in-out infinite alternate;
        }
        .cr-blob-2 {
          bottom: -80px; right: -60px;
          width: 380px; height: 380px;
          background: radial-gradient(circle, rgba(236,72,153,0.16) 0%, transparent 70%);
          animation: crBlobF2 11s ease-in-out infinite alternate;
        }
        @keyframes crBlobF1 { from { transform: translate(0,0); } to { transform: translate(40px,25px); } }
        @keyframes crBlobF2 { from { transform: translate(0,0); } to { transform: translate(-25px,-20px); } }

        /* ══ LAYOUT ══ */
        .cr-container {
          position: relative;
          z-index: 1;
          max-width: 1240px;
          margin: 0 auto;
        }

        .cr-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--brand);
          margin-bottom: 18px;
        }
        .cr-eyebrow-bar {
          width: 28px; height: 1.5px;
          background: linear-gradient(90deg, var(--brand), transparent);
        }

        /* Header */
        .cr-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 28px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        .cr-h2 {
          font-family: var(--font-serif);
          font-size: clamp(36px, 5vw, 60px);
          font-weight: 400;
          line-height: 1.06;
          letter-spacing: -0.028em;
          color: var(--ink);
        }
        .cr-h2 em {
          font-style: italic;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .cr-sub {
          font-size: 16px;
          font-weight: 400;
          color: var(--muted);
          margin-top: 14px;
          max-width: 460px;
          line-height: 1.65;
        }

        /* Filter tabs */
        .cr-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 48px;
          padding: 6px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.6);
          border-radius: 999px;
          width: fit-content;
          box-shadow: var(--shadow-sm);
        }
        .cr-tab {
          padding: 9px 22px;
          background: transparent;
          border: none;
          font-size: 13px;
          font-weight: 600;
          color: var(--muted);
          cursor: pointer;
          border-radius: 999px;
          transition: all 0.25s var(--ease);
          letter-spacing: -0.01em;
          white-space: nowrap;
        }
        .cr-tab:hover { color: var(--ink); background: rgba(8,9,12,0.04); }
        .cr-tab.active {
          background: var(--ink);
          color: #fff;
          box-shadow: 0 4px 14px rgba(8,9,12,0.25);
        }

        /* ══ COURSE GRID ══ */
        .cr-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }
        @media (max-width: 1000px) { .cr-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px)  { .cr-grid { grid-template-columns: 1fr; } }

        .cr-card-wrap {
          perspective: 1000px;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .cr-card {
          position: relative;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(16px) saturate(180%);
          -webkit-backdrop-filter: blur(16px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.6);
          border-radius: 22px;
          overflow: hidden;
          cursor: default;
          transform-style: preserve-3d;
          transition: transform 0.1s linear, box-shadow 0.35s ease, border-color 0.35s ease;
          will-change: transform;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.6) inset,
            0 4px 16px rgba(8,9,12,0.04);
        }
        .cr-card:hover {
          background: #fff;
          box-shadow:
            0 1px 0 rgba(255,255,255,0.8) inset,
            0 30px 60px rgba(8,9,12,0.12),
            0 8px 20px rgba(37,99,235,0.08);
          border-color: rgba(255,255,255,0.9);
        }
        .cr-card-shine {
          position: absolute;
          inset: 0;
          background: radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.10), transparent 40%);
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
          border-radius: 22px;
          z-index: 1;
        }
        .cr-card:hover .cr-card-shine { opacity: 1; }

        .cr-card-topbar {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s var(--ease);
          z-index: 2;
        }
        .cr-card:hover .cr-card-topbar { transform: scaleX(1); }

        .cr-card-visual {
          height: 150px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-bottom: 1px solid var(--border-soft);
        }
        .cr-card-visual-shine {
          position: absolute;
          top: 0; left: -100%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent);
          transition: left 0.85s ease;
        }
        .cr-card:hover .cr-card-visual-shine { left: 150%; }

        .cr-card-body {
          padding: 26px 26px 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
          position: relative;
          z-index: 2;
        }

        .cr-card-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 11px;
          border: 1px solid;
          border-radius: 999px;
          margin-bottom: 14px;
          width: fit-content;
        }
        .cr-card-badge-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
        }

        .cr-card-title {
          font-family: var(--font-sans);
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--ink);
          line-height: 1.22;
          margin-bottom: 10px;
        }

        .cr-card-desc {
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.62;
          color: var(--muted);
          margin-bottom: 20px;
          flex: 1;
        }

        .cr-card-topics {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 22px;
        }
        .cr-topic {
          font-family: var(--font-mono);
          font-size: 10.5px;
          font-weight: 500;
          color: var(--muted);
          background: var(--border-soft);
          padding: 4px 10px;
          border-radius: 999px;
          letter-spacing: 0.02em;
          transition: all 0.2s;
        }
        .cr-card:hover .cr-topic {
          background: var(--brand-soft);
          color: var(--brand);
        }

        .cr-card-footer {
          border-top: 1px solid var(--border-soft);
          padding-top: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .cr-card-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .cr-card-level {
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--brand);
        }
        .cr-card-duration {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 500;
          color: var(--muted);
        }

        .cr-card-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--ink);
          color: #fff;
          font-size: 12.5px;
          font-weight: 700;
          padding: 9px 18px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          letter-spacing: -0.01em;
          border-radius: 999px;
          position: relative;
          overflow: hidden;
          transition: transform 0.2s var(--ease), box-shadow 0.3s;
        }
        .cr-card-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .cr-card-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px var(--brand-glow);
        }
        .cr-card-cta:hover::before { opacity: 1; }
        .cr-card-cta > * { position: relative; z-index: 1; }
        .cr-cta-arrow {
          display: inline-block;
          transition: transform 0.22s var(--spring);
        }
        .cr-card-cta:hover .cr-cta-arrow { transform: translateX(3px); }

        /* ══ BOTTOM CTA ══ */
        .cr-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          padding: 48px 56px;
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.7);
          border-radius: 24px;
          position: relative;
          overflow: hidden;
          flex-wrap: wrap;
          box-shadow: var(--shadow-lg);
        }
        .cr-bottom::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--grad-brand);
        }
        .cr-bottom::after {
          content: '';
          position: absolute;
          top: -120px; right: -100px;
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%);
          pointer-events: none;
        }
        .cr-bottom-text { position: relative; z-index: 1; }
        .cr-bottom-text h3 {
          font-family: var(--font-serif);
          font-size: clamp(22px, 2.8vw, 30px);
          font-weight: 400;
          letter-spacing: -0.025em;
          color: var(--ink);
          margin-bottom: 6px;
          line-height: 1.2;
        }
        .cr-bottom-text h3 em {
          font-style: italic;
          background: var(--grad-brand);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .cr-bottom-text p {
          font-size: 14.5px;
          font-weight: 400;
          color: var(--muted);
        }
        .cr-bottom-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--ink);
          color: #fff;
          font-size: 14.5px;
          font-weight: 700;
          padding: 16px 30px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
          border-radius: 14px;
          position: relative;
          z-index: 1;
          overflow: hidden;
          letter-spacing: -0.01em;
          transition: transform 0.2s var(--ease), box-shadow 0.3s;
          box-shadow: 0 1px 0 rgba(255,255,255,0.15) inset, 0 8px 24px rgba(8,9,12,0.25);
        }
        .cr-bottom-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--grad-brand);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .cr-bottom-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 32px var(--brand-glow);
        }
        .cr-bottom-btn:hover::before { opacity: 1; }
        .cr-bottom-btn > * { position: relative; z-index: 1; }
        .cr-bottom-arrow { display: inline-block; transition: transform 0.25s var(--spring); }
        .cr-bottom-btn:hover .cr-bottom-arrow { transform: translateX(4px); }

        /* ══ SCROLL REVEAL ══ */
        .cr-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
        }
        .cr-reveal.cr-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .cr-d1 { transition-delay: 0.06s; }
        .cr-d2 { transition-delay: 0.14s; }
        .cr-d3 { transition-delay: 0.22s; }

        /* ══ RESPONSIVE ══ */
        @media (max-width: 640px) {
          .cr-root { padding: 80px 18px 80px; }
          .cr-bottom { padding: 32px 24px; }
        }
      `}</style>

      <div className="cr-bg-grid" />
      <div className="cr-blob cr-blob-1" />
      <div className="cr-blob cr-blob-2" />

      <div className="cr-container">
        {/* Header */}
        <div className="cr-header">
          <div>
            <div className="cr-eyebrow cr-reveal">
              <span className="cr-eyebrow-bar" />
              Our Courses
            </div>
            <h2 className="cr-h2 cr-reveal cr-d1">
              Skills that get you <em>hired.</em>
            </h2>
            <p className="cr-sub cr-reveal cr-d2">
              6 carefully designed tracks — from zero to industry-ready.
              Every course built around what employers actually need.
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="cr-tabs cr-reveal cr-d3">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`cr-tab${activeTab === tab ? " active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="cr-grid">
          {filtered.map((course, i) => (
            <CourseCard key={course.id} course={course} delay={(i % 3) + 1} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="cr-bottom cr-reveal">
          <div className="cr-bottom-text">
            <h3>
              Not sure which course to <em>pick?</em>
            </h3>
            <p>Talk to our counsellors — free guidance, no pressure.</p>
          </div>
          <a href="#enroll" className="cr-bottom-btn">
            <span>Get Free Counselling</span>
            <span className="cr-bottom-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
