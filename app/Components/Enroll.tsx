"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ════════════════════════════════════════════════════════════
   DEVVERSE ACADEMY — PREMIUM ENROLL
   Glass form · Sticky sidebar · Animated progress
   Smooth validation · Premium success state
═══════════════════════════════════════════════════════════════ */

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  education: string;
  course: string;
  experience: string;
  message: string;
  agreed: boolean;
}

interface FormErrors {
  [key: string]: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const COURSES = [
  { value: "cit",        label: "CIT",              full: "Computer Information Technology", badge: "Beginner",  accent: "#22c55e" },
  { value: "web-dev",    label: "Web Development",  full: "HTML · CSS · JavaScript · React", badge: "Popular",   accent: "#3b82f6" },
  { value: "python",     label: "Python",           full: "Basics to Advanced",               badge: "In Demand", accent: "#a78bfa" },
  { value: "it-fund",    label: "IT Fundamentals",  full: "Core IT Concepts",                 badge: "Beginner",  accent: "#0ea5e9" },
  { value: "ai",         label: "AI",               full: "AI & Machine Learning",            badge: "Advanced",  accent: "#6366f1" },
  { value: "prompt-eng", label: "Prompt Eng.",      full: "AI Prompt Design",                 badge: "New",       accent: "#ec4899" },
];

const EDUCATION_LEVELS = [
  "Matriculation (10th)",
  "Intermediate (12th)",
  "Bachelor's Degree",
  "Master's Degree",
  "Other",
];

const EXPERIENCE_LEVELS = [
  "No experience — complete beginner",
  "Some basics — heard of it",
  "Intermediate — done small projects",
  "Experienced — looking to advance",
];

export default function EnrollPage() {
  const [form, setForm] = useState<FormData>({
    fullName: "", email: "", phone: "", city: "",
    education: "", course: "", experience: "",
    message: "", agreed: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [msgLen, setMsgLen] = useState(0);

  const requiredFields: (keyof FormData)[] = ["fullName","email","phone","course","education","experience","agreed"];
  const filled = requiredFields.filter(f => f === "agreed" ? form[f] : String(form[f]).trim() !== "").length;
  const progress = Math.round((filled / requiredFields.length) * 100);
  const step = filled < 2 ? 1 : filled < 5 ? 2 : 3;
  const selectedCourse = COURSES.find(c => c.value === form.course);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fullName.trim())   e.fullName  = "Full name is required";
    if (!form.email.trim())      e.email     = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim())      e.phone     = "Phone number is required";
    else if (!/^[\d\s+\-()]{7,15}$/.test(form.phone)) e.phone = "Enter a valid number";
    if (!form.city.trim())       e.city      = "City is required";
    if (!form.education)         e.education = "Select your education level";
    if (!form.course)            e.course    = "Please select a course";
    if (!form.experience)        e.experience = "Select your experience level";
    if (!form.agreed)            e.agreed    = "You must agree to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus(data.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const val = e.target.type === "checkbox"
      ? (e.target as HTMLInputElement).checked
      : e.target.value;
    setForm(p => ({ ...p, [field]: val }));
    if (field === "message") setMsgLen(String(val).length);
    if (errors[field]) setErrors(p => { const n = { ...p }; delete n[field]; return n; });
  };

  const selectCourse = (val: string) => {
    setForm(p => ({ ...p, course: val }));
    if (errors.course) setErrors(p => { const n = { ...p }; delete n.course; return n; });
  };

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll(".ep-reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("ep-visible"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // SUCCESS
  if (status === "success") {
    return (
      <section className="ep" id="enroll">
        <Styles />
        <div className="ep-bg" />
        <div className="ep-blob ep-blob-1" />
        <div className="ep-blob ep-blob-2" />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "80px auto", padding: "0 24px" }}>
          <div className="ep-panel">
            <div className="ep-success">
              <div className="ep-success-ring">
                <div className="ep-success-check">
                  <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
              </div>
              <h2 className="ep-success-title">
                Enrollment <em>Submitted</em>
              </h2>
              <p className="ep-success-body">
                Thank you, <strong>{form.fullName}</strong>. Your enrollment request for{" "}
                <strong>{selectedCourse?.label}</strong> has been received.
                Our team will contact you within 24 hours to confirm your seat.
              </p>
              <div className="ep-success-tag">
                <span className="ep-success-tag-dot" />
                Confirmation sent to: {form.email}
              </div>
              <Link href="/" className="ep-back-link">
                <span>←</span> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ep" id="enroll">
      <Styles />
      <div className="ep-bg" />
      <div className="ep-blob ep-blob-1" />
      <div className="ep-blob ep-blob-2" />

      {/* Top accent shimmer line */}
      <div className="ep-accent-line" aria-hidden="true" />

      <div className="ep-layout">

        {/* ── SIDEBAR ─────────────────────────────── */}
        <aside className="ep-sidebar">
          <div className="ep-brand ep-reveal">
            <div className="ep-brand-tag">
              <span className="ep-brand-tag-dot" />
              DevVerse Academy
            </div>
            <h1 className="ep-h1">
              Begin Your<br />
              <em>Tech Career</em>
            </h1>
            <p className="ep-subtitle">
              Fill in the form and we&rsquo;ll reach out within 24 hours to confirm
              your seat and share details.
            </p>
          </div>

          <div className="ep-courses-label ep-reveal">Choose a Course</div>

          <div className="ep-course-list ep-reveal">
            {COURSES.map((c) => (
              <div
                key={c.value}
                className={`ep-course-item${form.course === c.value ? " active" : ""}`}
                onClick={() => selectCourse(c.value)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === "Enter" && selectCourse(c.value)}
                style={{ "--accent": c.accent } as React.CSSProperties}
              >
                <span
                  className="ep-course-bar"
                  style={{ background: form.course === c.value ? c.accent : "transparent" }}
                />
                <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
                  <span className="ep-course-name">{c.label}</span>
                  <span className="ep-course-sub">{c.full}</span>
                </div>
                <span
                  className="ep-course-badge"
                  style={{ color: c.accent, borderColor: `${c.accent}40`, background: `${c.accent}10` }}
                >
                  {c.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="ep-next-panel ep-reveal">
            <div className="ep-next-title">What happens next</div>
            {[
              "We review your enrollment within 24 hours",
              "Our team contacts you to confirm seat & fee",
              "Classes begin on your confirmed start date",
              "Access to course materials and community",
            ].map((text, i) => (
              <div className="ep-next-step" key={i}>
                <div className="ep-next-num">{i + 1}</div>
                <div className="ep-next-text">{text}</div>
              </div>
            ))}
          </div>
        </aside>

        {/* ── FORM PANEL ──────────────────────────── */}
        <div className="ep-panel ep-reveal">
          <div className="ep-panel-glow" />

          {/* Header */}
          <div className="ep-form-header">
            <div>
              <div className="ep-form-title">Enrollment Form</div>
              <div className="ep-form-desc">All fields marked with * are required.</div>
            </div>
            <div className="ep-progress-block">
              <div className="ep-progress-track">
                {requiredFields.map((_, i) => (
                  <div
                    key={i}
                    className={`ep-progress-seg${i < filled ? " done" : i === filled ? " active" : ""}`}
                  />
                ))}
              </div>
              <div className="ep-progress-label">{progress}% complete</div>
            </div>
          </div>

          {/* Step tabs */}
          <div className="ep-steps">
            {[
              { num: "01", label: "Personal Info" },
              { num: "02", label: "Education & Course" },
              { num: "03", label: "Review & Submit" },
            ].map(({ num, label }, i) => {
              const s = i + 1;
              const cls = s < step ? "done" : s === step ? "active" : "";
              return (
                <div key={num} className={`ep-step-tab${cls ? " " + cls : ""}`}>
                  <div className="ep-step-dot">{s < step ? "✓" : num}</div>
                  {label}
                </div>
              );
            })}
          </div>

          {/* Body */}
          <div className="ep-form-body">
            {status === "error" && (
              <div className="ep-err-banner">
                <div className="ep-err-banner-icon">!</div>
                Something went wrong. Please try again or contact us directly.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              <div className="ep-section-label">Personal Information</div>
              <div className="ep-grid-2">
                <div className="ep-field">
                  <label className="ep-label">Full Name <span className="ep-req">*</span></label>
                  <input
                    type="text"
                    className={`ep-input${errors.fullName ? " err" : ""}`}
                    placeholder="Muhammad Ali"
                    value={form.fullName}
                    onChange={set("fullName")}
                    autoComplete="name"
                  />
                  {errors.fullName && <div className="ep-err-msg">{errors.fullName}</div>}
                </div>

                <div className="ep-field">
                  <label className="ep-label">Email Address <span className="ep-req">*</span></label>
                  <input
                    type="email"
                    className={`ep-input${errors.email ? " err" : ""}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={set("email")}
                    autoComplete="email"
                  />
                  {errors.email && <div className="ep-err-msg">{errors.email}</div>}
                </div>

                <div className="ep-field">
                  <label className="ep-label">Phone Number <span className="ep-req">*</span></label>
                  <input
                    type="tel"
                    className={`ep-input${errors.phone ? " err" : ""}`}
                    placeholder="+92 3XX XXXXXXX"
                    value={form.phone}
                    onChange={set("phone")}
                    autoComplete="tel"
                  />
                  {errors.phone && <div className="ep-err-msg">{errors.phone}</div>}
                </div>

                <div className="ep-field">
                  <label className="ep-label">City <span className="ep-req">*</span></label>
                  <input
                    type="text"
                    className={`ep-input${errors.city ? " err" : ""}`}
                    placeholder="Karachi, Lahore..."
                    value={form.city}
                    onChange={set("city")}
                  />
                  {errors.city && <div className="ep-err-msg">{errors.city}</div>}
                </div>
              </div>

              <div className="ep-section-label" style={{ marginTop: 8 }}>Education & Course</div>
              <div className="ep-grid-2">
                <div className="ep-field">
                  <label className="ep-label">Education Level <span className="ep-req">*</span></label>
                  <div className="ep-select-wrap">
                    <select
                      className={`ep-select${errors.education ? " err" : ""}`}
                      value={form.education}
                      onChange={set("education")}
                    >
                      <option value="">Select level</option>
                      {EDUCATION_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  {errors.education && <div className="ep-err-msg">{errors.education}</div>}
                </div>

                <div className="ep-field">
                  <label className="ep-label">Your Experience <span className="ep-req">*</span></label>
                  <div className="ep-select-wrap">
                    <select
                      className={`ep-select${errors.experience ? " err" : ""}`}
                      value={form.experience}
                      onChange={set("experience")}
                    >
                      <option value="">Select level</option>
                      {EXPERIENCE_LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  {errors.experience && <div className="ep-err-msg">{errors.experience}</div>}
                </div>
              </div>

              <div className="ep-field ep-grid-1">
                <label className="ep-label">Select Course <span className="ep-req">*</span></label>
                <div className="ep-select-wrap">
                  <select
                    className={`ep-select${errors.course ? " err" : ""}`}
                    value={form.course}
                    onChange={set("course")}
                  >
                    <option value="">Choose your course</option>
                    {COURSES.map(c => <option key={c.value} value={c.value}>{c.label} — {c.full}</option>)}
                  </select>
                </div>
                {errors.course && <div className="ep-err-msg">{errors.course}</div>}
              </div>

              {selectedCourse && (
                <div
                  className="ep-course-preview"
                  style={{
                    borderColor: `${selectedCourse.accent}30`,
                    color: selectedCourse.accent,
                    background: `${selectedCourse.accent}0d`
                  }}
                >
                  <div className="ep-course-preview-dot" style={{ background: selectedCourse.accent }} />
                  <span>Selected: <strong>{selectedCourse.label}</strong> — {selectedCourse.full}</span>
                </div>
              )}

              <div className="ep-section-label" style={{ marginTop: 8 }}>Additional Information</div>
              <div className="ep-field ep-grid-1" style={{ marginBottom: 18 }}>
                <label className="ep-label">
                  Message or Questions{" "}
                  <span style={{ fontFamily: "var(--font-sans)", textTransform: "none", letterSpacing: 0, fontSize: 11, color: "var(--muted-2)", fontWeight: 400 }}>
                    (optional)
                  </span>
                </label>
                <div className="ep-textarea-wrap">
                  <textarea
                    className="ep-textarea"
                    placeholder="Any questions, preferred schedule, or additional info..."
                    value={form.message}
                    onChange={set("message")}
                    maxLength={300}
                  />
                  <span className="ep-char">{msgLen}/300</span>
                </div>
              </div>

              <label className="ep-check-wrap">
                <input
                  type="checkbox"
                  className="ep-checkbox"
                  checked={form.agreed}
                  onChange={set("agreed")}
                />
                <span className="ep-check-text">
                  I agree to the <a href="/terms">Terms & Conditions</a> and{" "}
                  <a href="/privacy">Privacy Policy</a> of DevVerse Academy.
                  I consent to being contacted regarding my enrollment.
                </span>
              </label>
              {errors.agreed && <div className="ep-err-msg" style={{ marginTop: 8 }}>{errors.agreed}</div>}

              <button type="submit" className="ep-submit" disabled={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <div className="ep-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enrollment</span>
                    <span className="ep-submit-arrow">→</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="ep-form-footer">
            <div className="ep-footer-note">
              <div className="ep-footer-dot" />
              Responses within 24 hours
            </div>
            <div className="ep-footer-fill">
              {filled} of {requiredFields.length} required fields
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════ STYLES ════════ */
function Styles() {
  return (
    <style>{`
      .ep {
        position: relative;
        isolation: isolate;
        min-height: 100vh;
        background: var(--bg);
        padding: 80px 28px 100px;
        overflow: hidden;
      }

      .ep-bg {
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background:
          radial-gradient(ellipse 60% 50% at 25% 15%, rgba(99,102,241,0.10) 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 80% 75%, rgba(236,72,153,0.07) 0%, transparent 55%);
        background-image: radial-gradient(circle at 1px 1px, rgba(8,9,12,0.05) 1px, transparent 0);
        background-size: 32px 32px;
      }

      .ep-blob {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        z-index: 0;
        pointer-events: none;
      }
      .ep-blob-1 {
        top: -120px; left: -80px;
        width: 400px; height: 400px;
        background: radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%);
        animation: epBlob1 14s ease-in-out infinite alternate;
      }
      .ep-blob-2 {
        bottom: -100px; right: -60px;
        width: 360px; height: 360px;
        background: radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%);
        animation: epBlob2 12s ease-in-out infinite alternate;
      }
      @keyframes epBlob1 { from { transform: translate(0,0); } to { transform: translate(40px,30px); } }
      @keyframes epBlob2 { from { transform: translate(0,0); } to { transform: translate(-30px,-20px); } }

      .ep-accent-line {
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--brand) 0%, #6366f1 30%, #ec4899 60%, var(--brand) 100%);
        background-size: 250% 100%;
        animation: epShimmer 4s linear infinite;
        z-index: 100;
      }
      @keyframes epShimmer {
        0%   { background-position: 250% 0; }
        100% { background-position: -250% 0; }
      }

      .ep-layout {
        position: relative;
        z-index: 1;
        max-width: 1180px;
        margin: 0 auto;
        padding: 40px 0 60px;
        display: grid;
        grid-template-columns: 320px 1fr;
        gap: 32px;
        align-items: start;
      }

      /* ── SIDEBAR ── */
      .ep-sidebar {
        position: sticky;
        top: 140px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .ep-brand { padding-bottom: 8px; }
      .ep-brand-tag {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--brand);
        background: var(--brand-soft);
        border: 1px solid var(--brand-line);
        padding: 5px 12px;
        border-radius: 999px;
        margin-bottom: 18px;
      }
      .ep-brand-tag-dot {
        width: 6px; height: 6px;
        border-radius: 50%;
        background: var(--brand);
        box-shadow: 0 0 0 2px rgba(37,99,235,0.18);
      }
      .ep-h1 {
        font-family: var(--font-serif);
        font-size: 42px;
        font-weight: 400;
        color: var(--ink);
        line-height: 1.06;
        letter-spacing: -0.022em;
        margin-bottom: 14px;
      }
      .ep-h1 em {
        font-style: italic;
        background: var(--grad-brand);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
      }
      .ep-subtitle {
        font-size: 13.5px;
        color: var(--muted);
        line-height: 1.72;
      }

      .ep-courses-label {
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--muted-2);
        padding: 24px 0 12px;
      }

      .ep-course-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .ep-course-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 14px 12px 18px;
        border: 1px solid transparent;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.25s var(--ease);
        position: relative;
        overflow: hidden;
        background: transparent;
      }
      .ep-course-bar {
        position: absolute;
        left: 0; top: 0; bottom: 0;
        width: 3px;
        border-radius: 3px 0 0 3px;
        transition: background 0.25s;
      }
      .ep-course-item:hover {
        background: rgba(255,255,255,0.7);
        border-color: var(--border);
        backdrop-filter: blur(12px);
        transform: translateX(2px);
      }
      .ep-course-item.active {
        background: #fff;
        border-color: var(--border);
        box-shadow: 0 6px 18px rgba(8,9,12,0.08);
        transform: translateX(4px);
      }
      .ep-course-name {
        font-size: 13px;
        font-weight: 700;
        color: var(--ink);
        display: block;
        letter-spacing: -0.01em;
      }
      .ep-course-sub {
        font-size: 11px;
        color: var(--muted);
        margin-top: 2px;
        display: block;
      }
      .ep-course-badge {
        font-family: var(--font-mono);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 3px 9px;
        border-radius: 999px;
        flex-shrink: 0;
        border: 1px solid;
      }

      .ep-next-panel {
        margin-top: 24px;
        padding: 22px;
        background: linear-gradient(135deg, #08090c 0%, #14161e 100%);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 18px;
        position: relative;
        overflow: hidden;
        box-shadow: 0 20px 50px rgba(8,9,12,0.20);
      }
      .ep-next-panel::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 2px;
        background: var(--grad-brand);
      }
      .ep-next-panel::after {
        content: '';
        position: absolute;
        top: -60px; right: -60px;
        width: 200px; height: 200px;
        background: radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%);
        pointer-events: none;
      }
      .ep-next-title {
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(255,255,255,0.45);
        margin-bottom: 16px;
        position: relative;
        z-index: 1;
      }
      .ep-next-step {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 12px;
        position: relative;
        z-index: 1;
      }
      .ep-next-step:last-child { margin-bottom: 0; }
      .ep-next-num {
        font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 700;
        color: #fff;
        background: var(--grad-brand);
        width: 22px; height: 22px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(37,99,235,0.4);
      }
      .ep-next-text {
        font-size: 12.5px;
        color: rgba(255,255,255,0.7);
        line-height: 1.55;
        margin-top: 2px;
      }

      /* ── FORM PANEL ── */
      .ep-panel {
        position: relative;
        background: rgba(255,255,255,0.85);
        backdrop-filter: blur(20px) saturate(180%);
        -webkit-backdrop-filter: blur(20px) saturate(180%);
        border: 1px solid rgba(255,255,255,0.7);
        border-radius: 24px;
        overflow: hidden;
        box-shadow:
          0 1px 0 rgba(255,255,255,0.7) inset,
          0 30px 80px rgba(8,9,12,0.08),
          0 8px 24px rgba(8,9,12,0.04);
      }
      .ep-panel-glow {
        position: absolute;
        top: -60px; left: -60px;
        width: 280px; height: 280px;
        background: radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%);
        filter: blur(20px);
        pointer-events: none;
      }

      .ep-form-header {
        position: relative;
        padding: 32px 40px 28px;
        border-bottom: 1px solid var(--border);
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 24px;
        z-index: 1;
      }
      .ep-form-title {
        font-family: var(--font-serif);
        font-size: 26px;
        font-weight: 400;
        color: var(--ink);
        letter-spacing: -0.02em;
        line-height: 1.15;
      }
      .ep-form-desc {
        font-size: 13.5px;
        color: var(--muted);
        margin-top: 6px;
        line-height: 1.6;
      }
      .ep-progress-block { flex-shrink: 0; text-align: right; }
      .ep-progress-track {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .ep-progress-seg {
        width: 30px; height: 4px;
        border-radius: 2px;
        background: rgba(8,9,12,0.08);
        transition: background 0.45s ease, transform 0.3s ease;
      }
      .ep-progress-seg.done   { background: var(--brand); }
      .ep-progress-seg.active { background: var(--brand); opacity: 0.4; transform: scaleY(1.25); }
      .ep-progress-label {
        font-family: var(--font-mono);
        font-size: 10.5px;
        color: var(--muted-2);
        margin-top: 8px;
      }

      .ep-steps {
        display: flex;
        padding: 0 40px;
        border-bottom: 1px solid var(--border);
        background: linear-gradient(180deg, rgba(8,9,12,0.025), rgba(8,9,12,0.035));
        position: relative;
        z-index: 1;
        gap: 30px;
        overflow-x: auto;
      }
      .ep-step-tab {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 16px 0;
        border-bottom: 2px solid transparent;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--muted-2);
        transition: all 0.3s ease;
        cursor: default;
        white-space: nowrap;
        letter-spacing: -0.01em;
      }
      .ep-step-tab.active {
        color: var(--brand);
        border-bottom-color: var(--brand);
      }
      .ep-step-tab.done { color: var(--ink); }
      .ep-step-dot {
        width: 22px; height: 22px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 700;
        background: rgba(8,9,12,0.08);
        color: var(--muted-2);
        transition: all 0.3s ease;
      }
      .ep-step-tab.active .ep-step-dot {
        background: var(--grad-brand);
        color: #fff;
        box-shadow: 0 4px 12px rgba(37,99,235,0.4);
      }
      .ep-step-tab.done .ep-step-dot {
        background: var(--ink);
        color: #fff;
      }

      .ep-form-body {
        padding: 36px 40px;
        position: relative;
        z-index: 1;
      }

      .ep-section-label {
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--muted-2);
        margin-bottom: 18px;
        margin-top: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .ep-section-label::after {
        content: '';
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, var(--border), transparent);
      }

      .ep-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 18px; }
      .ep-grid-1 { display: grid; grid-template-columns: 1fr;   gap: 18px; margin-bottom: 18px; }
      .ep-field  { display: flex; flex-direction: column; gap: 8px; }

      .ep-label {
        font-family: var(--font-mono);
        font-size: 10.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-2);
        display: flex;
        align-items: center;
        gap: 4px;
        font-weight: 600;
      }
      .ep-req { color: var(--brand); font-size: 13px; line-height: 1; }

      .ep-input,
      .ep-select,
      .ep-textarea {
        width: 100%;
        height: 46px;
        padding: 0 15px;
        font-size: 14px;
        font-family: var(--font-sans);
        font-weight: 400;
        color: var(--ink);
        background: rgba(255,255,255,0.85);
        border: 1.5px solid var(--border);
        border-radius: 12px;
        outline: none;
        transition: all 0.22s var(--ease);
        appearance: none;
        -webkit-appearance: none;
        letter-spacing: -0.01em;
      }
      .ep-textarea {
        height: 110px;
        padding: 13px 15px;
        resize: vertical;
        line-height: 1.6;
      }
      .ep-input:hover, .ep-select:hover, .ep-textarea:hover {
        border-color: rgba(8,9,12,0.18);
        background: #fff;
      }
      .ep-input:focus, .ep-select:focus, .ep-textarea:focus {
        border-color: var(--brand);
        background: #fff;
        box-shadow: 0 0 0 4px rgba(37,99,235,0.12);
      }
      .ep-input.err, .ep-select.err {
        border-color: #ef4444 !important;
        box-shadow: 0 0 0 4px rgba(239,68,68,0.08) !important;
      }
      .ep-input::placeholder, .ep-textarea::placeholder { color: var(--muted-2); }

      .ep-err-msg {
        font-family: var(--font-mono);
        font-size: 11px;
        color: #ef4444;
        display: flex;
        align-items: center;
        gap: 6px;
        font-weight: 500;
      }
      .ep-err-msg::before {
        content: '!';
        width: 15px; height: 15px;
        border-radius: 50%;
        background: #ef4444;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 9px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .ep-select-wrap { position: relative; }
      .ep-select-wrap::after {
        content: '';
        position: absolute;
        right: 15px; top: 50%;
        transform: translateY(-50%);
        width: 0; height: 0;
        border-left: 5px solid transparent;
        border-right: 5px solid transparent;
        border-top: 6px solid var(--muted-2);
        pointer-events: none;
      }
      .ep-select { cursor: pointer; padding-right: 38px; }

      .ep-textarea-wrap { position: relative; }
      .ep-char {
        position: absolute;
        right: 12px; bottom: 10px;
        font-family: var(--font-mono);
        font-size: 10px;
        color: var(--muted-2);
        pointer-events: none;
        background: rgba(255,255,255,0.8);
        padding: 2px 6px;
        border-radius: 4px;
      }

      .ep-course-preview {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 12px 16px;
        border: 1px solid;
        border-radius: 12px;
        margin-top: -8px;
        margin-bottom: 18px;
        font-size: 13px;
        font-weight: 500;
        transition: all 0.3s ease;
        animation: epPreviewIn 0.4s var(--ease-out);
      }
      @keyframes epPreviewIn {
        from { opacity: 0; transform: translateY(-6px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .ep-course-preview-dot {
        width: 9px; height: 9px;
        border-radius: 50%;
        flex-shrink: 0;
        box-shadow: 0 0 0 3px rgba(0,0,0,0.04);
      }

      .ep-check-wrap {
        display: flex;
        align-items: flex-start;
        gap: 13px;
        margin-top: 6px;
        cursor: pointer;
        padding: 16px;
        border: 1.5px solid var(--border);
        border-radius: 14px;
        background: rgba(255,255,255,0.6);
        transition: all 0.22s var(--ease);
      }
      .ep-check-wrap:hover {
        border-color: rgba(8,9,12,0.18);
        background: #fff;
      }
      .ep-checkbox {
        width: 19px; height: 19px;
        border: 2px solid rgba(8,9,12,0.2);
        border-radius: 5px;
        flex-shrink: 0;
        appearance: none;
        -webkit-appearance: none;
        cursor: pointer;
        position: relative;
        margin-top: 1px;
        transition: all 0.2s ease;
        background: #fff;
      }
      .ep-checkbox:checked {
        background: var(--brand);
        border-color: var(--brand);
        box-shadow: 0 0 0 4px rgba(37,99,235,0.18);
      }
      .ep-checkbox:checked::after {
        content: '';
        position: absolute;
        left: 5px; top: 2px;
        width: 5px; height: 9px;
        border: 1.8px solid white;
        border-top: none;
        border-left: none;
        transform: rotate(40deg);
      }
      .ep-check-text {
        font-size: 13px;
        color: var(--ink-2);
        line-height: 1.65;
      }
      .ep-check-text a {
        color: var(--brand);
        text-decoration: none;
        font-weight: 600;
      }
      .ep-check-text a:hover { text-decoration: underline; }

      .ep-submit {
        width: 100%;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-top: 24px;
        font-size: 14px;
        font-weight: 700;
        font-family: var(--font-sans);
        letter-spacing: -0.01em;
        color: white;
        background: var(--ink);
        border: none;
        border-radius: 14px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.25s var(--ease);
        box-shadow:
          0 1px 0 rgba(255,255,255,0.15) inset,
          0 12px 32px rgba(8,9,12,0.30);
      }
      .ep-submit::before {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--grad-brand);
        opacity: 0;
        transition: opacity 0.3s;
      }
      .ep-submit::after {
        content: '';
        position: absolute;
        top: 0; left: -100%;
        width: 50%; height: 100%;
        background: linear-gradient(120deg, transparent, rgba(255,255,255,0.3), transparent);
        transition: left 0.7s ease;
      }
      .ep-submit:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 20px 48px var(--brand-glow);
      }
      .ep-submit:hover:not(:disabled)::before { opacity: 1; }
      .ep-submit:hover:not(:disabled)::after  { left: 150%; }
      .ep-submit:active:not(:disabled) { transform: translateY(0); }
      .ep-submit:disabled { opacity: 0.6; cursor: not-allowed; }
      .ep-submit > * { position: relative; z-index: 1; }
      .ep-submit-arrow {
        font-size: 17px;
        transition: transform 0.25s var(--spring);
      }
      .ep-submit:hover .ep-submit-arrow { transform: translateX(5px); }

      .ep-spin {
        width: 17px; height: 17px;
        border: 2px solid rgba(255,255,255,0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: epSpin 0.8s linear infinite;
      }
      @keyframes epSpin { to { transform: rotate(360deg); } }

      .ep-err-banner {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 13px 16px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 12px;
        font-size: 13.5px;
        color: #b91c1c;
        margin-bottom: 22px;
        font-weight: 500;
      }
      .ep-err-banner-icon {
        width: 20px; height: 20px;
        border-radius: 50%;
        background: #ef4444;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .ep-form-footer {
        padding: 18px 40px;
        border-top: 1px solid var(--border);
        background: linear-gradient(180deg, rgba(8,9,12,0.025), rgba(8,9,12,0.035));
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        z-index: 1;
      }
      .ep-footer-note {
        font-family: var(--font-mono);
        font-size: 11px;
        color: var(--muted);
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
      }
      .ep-footer-dot {
        width: 7px; height: 7px;
        border-radius: 50%;
        background: #10b981;
        box-shadow: 0 0 0 3px rgba(16,185,129,0.18), 0 0 8px rgba(16,185,129,0.5);
        animation: epDotPulse 2s ease-in-out infinite;
      }
      @keyframes epDotPulse {
        0%, 100% { box-shadow: 0 0 0 3px rgba(16,185,129,0.18), 0 0 8px rgba(16,185,129,0.5); }
        50%       { box-shadow: 0 0 0 6px rgba(16,185,129,0.06), 0 0 12px rgba(16,185,129,0.7); }
      }
      .ep-footer-fill {
        font-family: var(--font-mono);
        font-size: 11px;
        color: var(--muted-2);
        font-weight: 500;
      }

      /* SUCCESS */
      .ep-success {
        padding: 72px 44px;
        text-align: center;
      }
      .ep-success-ring {
        width: 88px; height: 88px;
        border-radius: 50%;
        background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(16,185,129,0.05));
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 28px;
        animation: epPopIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 0 0 6px rgba(16,185,129,0.06), 0 12px 36px rgba(16,185,129,0.2);
      }
      .ep-success-check {
        width: 60px; height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #10b981, #059669);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      @keyframes epPopIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      .ep-success-check svg {
        width: 28px; height: 28px;
        stroke: #fff;
        stroke-width: 3;
        fill: none;
      }
      .ep-success-title {
        font-family: var(--font-serif);
        font-size: 36px;
        color: var(--ink);
        margin-bottom: 14px;
        font-weight: 400;
        letter-spacing: -0.022em;
      }
      .ep-success-title em {
        font-style: italic;
        background: var(--grad-brand);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
      }
      .ep-success-body {
        font-size: 15px;
        color: var(--muted);
        line-height: 1.75;
        max-width: 440px;
        margin: 0 auto 22px;
      }
      .ep-success-tag {
        font-family: var(--font-mono);
        font-size: 12px;
        color: var(--brand);
        background: var(--brand-soft);
        border: 1px solid var(--brand-line);
        padding: 8px 18px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 32px;
        font-weight: 600;
      }
      .ep-success-tag-dot {
        width: 7px; height: 7px;
        background: var(--brand);
        border-radius: 50%;
        box-shadow: 0 0 0 3px rgba(37,99,235,0.16);
      }
      .ep-back-link {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 46px;
        padding: 0 24px;
        font-size: 13.5px;
        font-weight: 600;
        color: var(--ink);
        background: #fff;
        border: 1.5px solid var(--border);
        border-radius: 12px;
        text-decoration: none;
        transition: all 0.22s var(--ease);
      }
      .ep-back-link:hover {
        background: var(--brand-soft);
        border-color: var(--brand-line);
        color: var(--brand);
        transform: translateY(-1px);
      }

      /* Scroll reveal */
      .ep-reveal {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
      }
      .ep-reveal.ep-visible {
        opacity: 1;
        transform: translateY(0);
      }

      /* Responsive */
      @media (max-width: 900px) {
        .ep-layout { grid-template-columns: 1fr; gap: 28px; }
        .ep-sidebar { position: static; }
        .ep-course-list { display: grid; grid-template-columns: 1fr 1fr; }
        .ep-h1 { font-size: 36px; }
      }
      @media (max-width: 640px) {
        .ep { padding: 60px 18px 80px; }
        .ep-form-header, .ep-form-body, .ep-form-footer { padding-left: 24px; padding-right: 24px; }
        .ep-steps { padding-left: 24px; padding-right: 24px; gap: 18px; }
        .ep-grid-2 { grid-template-columns: 1fr; }
        .ep-course-list { grid-template-columns: 1fr; }
        .ep-form-header { flex-direction: column; align-items: stretch; }
        .ep-progress-block { text-align: left; }
        .ep-success { padding: 50px 24px; }
      }
    `}</style>
  );
}
