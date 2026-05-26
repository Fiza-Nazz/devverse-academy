import { Resend } from "resend";
import { NextResponse } from "next/server";

/* ════════════════════════════════════════════════════════════
   DevVerse Academy — Enrollment API
   Sends enrollment notification via Resend with proper error
   capture, retry-safe response, and console logging.
═══════════════════════════════════════════════════════════════ */

const RESEND_KEY = process.env.RESEND_API_KEY;
const NOTIFY_TO  = (process.env.ENROLL_NOTIFY_EMAIL || "fizanaazz321@gmail.com").trim().toLowerCase();
const FROM_ADDR  = process.env.RESEND_FROM || "DevVerse Academy <onboarding@resend.dev>";

interface EnrollPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  education?: string;
  course?: string;
  experience?: string;
  message?: string;
  agreed?: boolean;
}

function esc(v: unknown): string {
  if (v === undefined || v === null) return "—";
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  /* ── Guard: API key missing ── */
  if (!RESEND_KEY) {
    console.error("[enroll] RESEND_API_KEY is not set in environment.");
    return NextResponse.json(
      { success: false, error: "Email service is not configured." },
      { status: 500 }
    );
  }

  /* ── Parse body ── */
  let body: EnrollPayload;
  try {
    body = (await req.json()) as EnrollPayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { fullName, email, phone, city, education, course, experience, message } = body;

  if (!fullName || !email || !phone || !course) {
    return NextResponse.json(
      { success: false, error: "Required fields missing." },
      { status: 400 }
    );
  }

  const resend = new Resend(RESEND_KEY);

  /* Timestamp + reference id for the "boarding-pass" header */
  const now = new Date();
  const dateStr = now.toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const refId = `DV-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;

  /* Two-letter monogram for the avatar */
  const initials = (fullName || "DV")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0]?.toUpperCase() ?? "")
    .join("") || "DV";

  /* Build a clean mailto + tel link */
  const mailHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${course} — DevVerse Academy`)}`;
  const telHref  = `tel:${String(phone).replace(/[^\d+]/g, "")}`;

  const subject = `New Enrollment · ${course} · ${fullName}`;

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${esc(subject)}</title>
    <!--[if mso]>
    <style type="text/css">
      body, table, td, p, a { font-family: 'Segoe UI', Arial, sans-serif !important; }
    </style>
    <![endif]-->
    <style>
      @media (max-width: 620px) {
        .container { width: 100% !important; }
        .px-32 { padding-left: 22px !important; padding-right: 22px !important; }
        .py-40 { padding-top: 28px !important; padding-bottom: 28px !important; }
        .hero-title { font-size: 22px !important; line-height: 1.18 !important; }
        .stack { display: block !important; width: 100% !important; }
        .stack-pad { padding: 10px 0 !important; }
        .label-cell { width: 100% !important; display: block !important; padding-bottom: 4px !important; padding-top: 12px !important; }
        .value-cell { width: 100% !important; display: block !important; padding-top: 0 !important; }
        .btn-stack { display: block !important; width: 100% !important; margin-bottom: 10px !important; }
        .ticket-id { font-size: 12px !important; }
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background:#eef1f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Inter',Helvetica,Arial,sans-serif;color:#0b1220;">
    <!-- Preheader (hidden in body) -->
    <div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#eef1f7;opacity:0;">
      New enrollment received — ${esc(fullName)} for ${esc(course)}. Reference ${refId}.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef1f7;">
      <tr>
        <td align="center" style="padding:36px 14px;">

          <!-- ============== CARD ============== -->
          <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#ffffff;border-radius:22px;overflow:hidden;box-shadow:0 24px 60px -22px rgba(15,23,42,0.28),0 8px 24px -10px rgba(15,23,42,0.12);">

            <!-- ====== HERO ====== -->
            <tr>
              <td style="padding:0;background:#0b1220;background-image:linear-gradient(135deg,#0b1220 0%,#1a2452 38%,#3340b8 68%,#5d4cf2 100%);">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">

                  <!-- Top bar: logo word + ref id -->
                  <tr>
                    <td class="px-32" style="padding:26px 36px 0 36px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="left" style="font-family:-apple-system,'Segoe UI','Inter',Arial,sans-serif;font-size:13px;letter-spacing:0.22em;color:#cbd5ff;text-transform:uppercase;font-weight:700;">
                            DevVerse&nbsp;<span style="color:#ffffff;">Academy</span>
                          </td>
                          <td align="right" class="ticket-id" style="font-family:'SFMono-Regular',Menlo,Consolas,'JetBrains Mono',monospace;font-size:11px;color:#ffffff;background:rgba(255,255,255,0.10);padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);letter-spacing:0.08em;">
                            ${refId}
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Hero title -->
                  <tr>
                    <td class="px-32 py-40" style="padding:26px 36px 38px 36px;">
                      <p style="margin:0 0 10px;font-size:12px;letter-spacing:0.28em;text-transform:uppercase;color:#9aa6ff;font-weight:600;">
                        Enrollment Received
                      </p>
                      <h1 class="hero-title" style="margin:0;font-family:-apple-system,'Segoe UI','Inter',Arial,sans-serif;font-size:30px;line-height:1.15;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">
                        A new student just<br/>joined the journey.
                      </h1>
                      <p style="margin:14px 0 0;font-size:14px;line-height:1.55;color:#dbe1ff;max-width:440px;">
                        Reach out within <strong style="color:#ffffff;">24&nbsp;hours</strong> to confirm a seat. Below is everything you need to begin onboarding.
                      </p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>

            <!-- ====== TICKET NOTCH ====== -->
            <tr>
              <td style="padding:0;background:#ffffff;height:0;line-height:0;font-size:0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background:#ffffff;height:18px;line-height:18px;font-size:0;border-bottom:1px dashed #d8dde8;"></td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- ====== STUDENT IDENTITY ====== -->
            <tr>
              <td class="px-32" style="padding:30px 36px 6px 36px;background:#ffffff;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="64" style="vertical-align:middle;padding-right:18px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="center" valign="middle" width="64" height="64" style="width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,#3340b8,#5d4cf2);color:#ffffff;font-family:-apple-system,'Segoe UI','Inter',Arial,sans-serif;font-size:22px;font-weight:700;letter-spacing:0.04em;">
                            ${esc(initials)}
                          </td>
                        </tr>
                      </table>
                    </td>
                    <td style="vertical-align:middle;">
                      <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#7c8aa6;font-weight:600;">Student</p>
                      <p style="margin:4px 0 0;font-size:20px;font-weight:700;color:#0b1220;letter-spacing:-0.01em;">${esc(fullName)}</p>
                      <p style="margin:6px 0 0;">
                        <span style="display:inline-block;font-size:12px;font-weight:600;color:#3340b8;background:#eef0ff;padding:5px 11px;border-radius:999px;letter-spacing:0.02em;">${esc(course)}</span>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- ====== QUICK ACTIONS ====== -->
            <tr>
              <td class="px-32" style="padding:24px 36px 8px 36px;background:#ffffff;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td class="btn-stack" style="padding-right:8px;" width="50%">
                      <a href="${mailHref}" style="display:block;text-align:center;text-decoration:none;background:#0b1220;color:#ffffff;font-size:14px;font-weight:600;padding:13px 18px;border-radius:12px;letter-spacing:0.01em;">
                        Reply to Student
                      </a>
                    </td>
                    <td class="btn-stack" style="padding-left:8px;" width="50%">
                      <a href="${telHref}" style="display:block;text-align:center;text-decoration:none;background:#ffffff;color:#0b1220;border:1.5px solid #d8dde8;font-size:14px;font-weight:600;padding:11.5px 18px;border-radius:12px;letter-spacing:0.01em;">
                        Call ${esc(phone)}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- ====== DETAILS SECTION ====== -->
            <tr>
              <td class="px-32" style="padding:22px 36px 6px 36px;background:#ffffff;">
                <p style="margin:0 0 14px;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#7c8aa6;font-weight:700;">
                  Applicant Details
                </p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e6e9f2;border-radius:14px;overflow:hidden;">

                  <tr>
                    <td class="label-cell" width="36%" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;border-bottom:1px solid #e6e9f2;">
                      Email
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;border-bottom:1px solid #e6e9f2;">
                      <a href="mailto:${esc(email)}" style="color:#3340b8;text-decoration:none;">${esc(email)}</a>
                    </td>
                  </tr>

                  <tr>
                    <td class="label-cell" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;border-bottom:1px solid #e6e9f2;">
                      Phone
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;border-bottom:1px solid #e6e9f2;">
                      <a href="${telHref}" style="color:#0b1220;text-decoration:none;">${esc(phone)}</a>
                    </td>
                  </tr>

                  <tr>
                    <td class="label-cell" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;border-bottom:1px solid #e6e9f2;">
                      City
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;border-bottom:1px solid #e6e9f2;">
                      ${esc(city)}
                    </td>
                  </tr>

                  <tr>
                    <td class="label-cell" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;border-bottom:1px solid #e6e9f2;">
                      Education
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;border-bottom:1px solid #e6e9f2;">
                      ${esc(education)}
                    </td>
                  </tr>

                  <tr>
                    <td class="label-cell" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;border-bottom:1px solid #e6e9f2;">
                      Experience
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;border-bottom:1px solid #e6e9f2;">
                      ${esc(experience)}
                    </td>
                  </tr>

                  <tr>
                    <td class="label-cell" style="padding:14px 18px;background:#f7f8fc;font-size:12px;color:#6b7691;font-weight:600;letter-spacing:0.04em;">
                      Submitted
                    </td>
                    <td class="value-cell" style="padding:14px 18px;font-size:14px;color:#0b1220;font-weight:500;">
                      ${esc(dateStr)} <span style="color:#7c8aa6;font-weight:400;">PKT</span>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>

            ${message ? `
            <!-- ====== MESSAGE ====== -->
            <tr>
              <td class="px-32" style="padding:22px 36px 6px 36px;background:#ffffff;">
                <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#7c8aa6;font-weight:700;">
                  Message from Student
                </p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="padding:18px 20px;background:#f7f8fc;border-left:3px solid #5d4cf2;border-radius:0 12px 12px 0;font-size:14.5px;line-height:1.65;color:#1f2a44;white-space:pre-wrap;font-style:italic;">
                      &ldquo;${esc(message)}&rdquo;
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            ` : ""}

            <!-- ====== NEXT STEPS ====== -->
            <tr>
              <td class="px-32" style="padding:26px 36px 30px 36px;background:#ffffff;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:linear-gradient(135deg,#fafbff,#eef0ff);border:1px solid #e1e4f5;border-radius:16px;">
                  <tr>
                    <td style="padding:20px 22px;">
                      <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#0b1220;letter-spacing:0.01em;">
                        Suggested next step
                      </p>
                      <p style="margin:0;font-size:13.5px;line-height:1.6;color:#3c4663;">
                        Confirm seat availability for <strong style="color:#0b1220;">${esc(course)}</strong> and share onboarding details, payment link, and the first session schedule.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- ====== FOOTER ====== -->
            <tr>
              <td style="background:#0b1220;padding:26px 36px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td class="stack" align="left" style="font-size:13px;color:#9aa6ff;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;" valign="middle">
                      DevVerse Academy
                    </td>
                    <td class="stack stack-pad" align="right" style="font-size:12px;color:#8b94b8;" valign="middle">
                      Next-Gen IT Education · +92&nbsp;371&nbsp;002&nbsp;6378
                    </td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding-top:14px;border-top:1px solid rgba(255,255,255,0.08);">
                      <p style="margin:14px 0 0;font-size:11px;color:#6b7596;line-height:1.6;">
                        This email was automatically generated from the DevVerse Academy enrollment form. Reference&nbsp;<span style="font-family:'SFMono-Regular',Menlo,Consolas,monospace;color:#cbd5ff;">${refId}</span>.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

          </table>
          <!-- ============== /CARD ============== -->

          <p style="margin:18px 0 0;font-size:11px;color:#94a0b8;letter-spacing:0.04em;">
            © ${now.getFullYear()} DevVerse Academy · Karachi, Pakistan
          </p>

        </td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    /* ── Send the email ── */
    const result = await resend.emails.send({
      from: FROM_ADDR,
      to: [NOTIFY_TO],
      replyTo: email,
      subject,
      html,
    });

    /* ── Inspect Resend response carefully ── */
    if (result?.error) {
      console.error("[enroll] Resend returned error:", result.error);
      return NextResponse.json(
        {
          success: false,
          error: result.error.message || "Email delivery failed.",
          name:  result.error.name,
        },
        { status: 502 }
      );
    }

    console.log("[enroll] Email queued. ID:", result?.data?.id, "→", NOTIFY_TO);

    return NextResponse.json({
      success: true,
      id: result?.data?.id ?? null,
    });
  } catch (err) {
    /* ── Network / SDK error ── */
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("[enroll] Send failed:", msg, err);
    return NextResponse.json(
      { success: false, error: msg },
      { status: 500 }
    );
  }
}

/* Optional GET for liveness check */
export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "DevVerse Enroll API",
    configured: !!RESEND_KEY,
    notifyTo: NOTIFY_TO,
    from: FROM_ADDR,
  });
}
