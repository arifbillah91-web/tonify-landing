import { useEffect, useState } from "react";
import { DEMO_URL, EMAIL_URL, INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, PRIMARY_CTA_LABEL, PRIMARY_CTA_URL, track } from "@/lib/contact";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const AMBER = "#f59e0b";

const Eyebrow = ({ children, center = true }: { children: React.ReactNode; center?: boolean }) => (
  <p
    style={{
      color: AMBER,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.12em",
      marginBottom: 14,
      textAlign: center ? "center" : "left",
    }}
  >
    {children}
  </p>
);

const LinkedInGlyph = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

const InstagramGlyph = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="#E1306C" stroke="none" />
  </svg>
);

const MailGlyph = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={AMBER} strokeWidth="2.5" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* Illustrative content, used across the demo and the before/after section.
   Replace with the real sample once it exists. */
const TRANSCRIPT =
  "So, umm, basically most businesses are on LinkedIn, right? But nothing really happens there. Everything goes out from the company page… and, you know, people follow people, not logos.";

const OUTPUTS = {
  linkedin: {
    label: "LinkedIn post",
    icon: <LinkedInGlyph />,
    short: "Most businesses are on LinkedIn. Very few actually use it.",
    full: [
      "Most businesses are on LinkedIn. Very few actually use it.",
      "The pattern is always the same: everything goes out from the company page. Logo, banner, “We are pleased to announce…”",
      "But people follow people, not logos.",
      "When a founder or team member speaks in their own voice, engagement follows.",
      "Who on your team should be posting this week?",
    ],
  },
  instagram: {
    label: "Instagram script",
    icon: <InstagramGlyph />,
    short: "HOOK: Your company page is not your LinkedIn strategy.",
    full: [
      "HOOK (0–3s): Your company page is not your LinkedIn strategy.",
      "BEAT 1: Most brands post from the logo… and wonder why nobody engages.",
      "BEAT 2: People follow people. Put a real face and a real voice in front.",
      "CTA: Save this for your next content meeting.",
    ],
  },
  newsletter: {
    label: "Newsletter",
    icon: <MailGlyph />,
    short: "Subject: People follow people, not logos",
    full: [
      "Subject: People follow people, not logos",
      "Most businesses treat LinkedIn like a noticeboard: post from the company page, add a logo, hope for the best.",
      "This week, one change that fixes it: let the people behind the brand speak in their own words.",
      "Here's how to pick who posts, what they talk about, and how often.",
    ],
  },
} as const;

type OutputKey = keyof typeof OUTPUTS;
const OUTPUT_KEYS: OutputKey[] = ["linkedin", "instagram", "newsletter"];

/** Email and demo options, shown next to the WhatsApp button. */
export const EmailOrDemo = ({ location }: { location: string }) => (
  <>
    Prefer email?{" "}
    <a href={EMAIL_URL} {...track("email_click", location)} style={{ color: AMBER, textDecoration: "none" }}>
      Email us
    </a>{" "}
    or{" "}
    <a href={DEMO_URL} {...track("demo_click", location)} style={{ color: AMBER, textDecoration: "none" }}>
      book a demo
    </a>
  </>
);

/* ------------------------------------------------------------------ */
/* Hero demo animation                                                 */
/* ------------------------------------------------------------------ */

const FINAL_PHASE = 4;
const PHASE_LABELS = [
  "Uploading client call…",
  "Transcribing…",
  "Writing in the client's voice…",
  "Writing in the client's voice…",
  "3 drafts ready",
];
const PHASE_PROGRESS = [22, 48, 68, 86, 100];

function HeroDemo() {
  // Server render shows the finished state (readable without JS / for crawlers).
  const [phase, setPhase] = useState(FINAL_PHASE);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setLive(true);
    setPhase(0);
    let current = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      current = current >= FINAL_PHASE ? 0 : current + 1;
      setPhase(current);
      timer = setTimeout(tick, current === FINAL_PHASE ? 3800 : 1500);
    };
    timer = setTimeout(tick, 1300);
    return () => clearTimeout(timer);
  }, []);

  const on = (p: number) => (phase >= p ? "demo-step" : "demo-step off");

  return (
    <div className={`demo-shell ${live ? "demo-live" : ""}`} aria-label="Illustrative demo: a client recording becomes three content drafts">
      {/* Recording */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, position: "relative" }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: "rgba(245,158,11,0.12)",
            border: "1px solid rgba(245,158,11,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" aria-hidden="true">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0M12 17v5" />
          </svg>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: "#e5e7eb" }}>client-call.m4a</span>
            <span style={{ color: "#6b7280" }}>4:12</span>
          </div>
          <div className="wave">
            {Array.from({ length: 34 }).map((_, i) => (
              <span
                key={i}
                style={{
                  height: `${28 + ((i * 37) % 60)}%`,
                  animationDelay: `${(i % 9) * 0.09}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Status */}
      <div style={{ marginBottom: 14, position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
          <span style={{ color: phase === FINAL_PHASE ? "#fbbf24" : "#9ca3af" }}>
            {phase === FINAL_PHASE ? "✓ " : ""}
            {PHASE_LABELS[phase]}
          </span>
          <span style={{ color: "#4b5563" }}>Illustrative</span>
        </div>
        <div className="demo-progress">
          <div style={{ width: `${PHASE_PROGRESS[phase]}%` }} />
        </div>
      </div>

      {/* Transcript */}
      <div
        className={on(1)}
        style={{
          background: "rgba(0,0,0,0.5)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 12,
          padding: "12px 14px",
          marginBottom: 12,
          position: "relative",
        }}
      >
        <div style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6 }}>
          Transcript
        </div>
        <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.55, margin: 0, fontStyle: "italic" }}>
          “…everything goes out from the company page, and, you know, <span className="hl">people follow people, not logos</span>.”
        </p>
      </div>

      {/* Outputs */}
      <div style={{ display: "grid", gap: 10, position: "relative" }}>
        {OUTPUT_KEYS.map((key, i) => {
          const o = OUTPUTS[key];
          const p = 2 + i;
          return (
            <div
              key={key}
              className={on(p)}
              style={{
                background: "#0a0a0a",
                border: `1px solid ${phase === p ? "rgba(245,158,11,0.45)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: 12,
                padding: "10px 14px",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <div style={{ paddingTop: 2 }}>{o.icon}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 2 }}>{o.label}</div>
                <div className={phase === p && live && phase < FINAL_PHASE ? "caret" : ""} style={{ fontSize: 13, color: "#f3f4f6", lineHeight: 1.45 }}>
                  {o.short}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section
      className="hero-sec"
      style={{
        display: "flex",
        alignItems: "center",
        padding: "112px 24px 72px",
        background:
          "radial-gradient(ellipse 70% 45% at 70% 10%, rgba(245,158,11,0.09) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(245,158,11,0.05) 0%, transparent 60%), #000",
      }}
    >
      <div className="hero-grid">
        <div className="hero-text" style={{ textAlign: "center" }}>
          <div className="hero-content" style={{ marginBottom: 20 }}>
            <span
              style={{
                display: "inline-block",
                background: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.20)",
                color: "#fbbf24",
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                borderRadius: 9999,
                padding: "6px 16px",
              }}
            >
              AI content repurposing for agencies · Early access
            </span>
          </div>

          <h1
            className="hero-content-delay-1"
            style={{
              fontSize: "clamp(38px, 5.2vw, 68px)",
              fontWeight: 300,
              color: "#fff",
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              marginBottom: 22,
            }}
          >
            Client content that <span style={{ color: AMBER }}>sounds like your client.</span> No rewriting.
          </h1>

          <p
            className="hero-content-delay-2 hero-sub"
            style={{
              color: "#9ca3af",
              fontSize: "clamp(15px, 1.7vw, 18px)",
              maxWidth: 520,
              margin: "0 auto 30px",
              lineHeight: 1.6,
            }}
          >
            Drop in a client call, podcast or voice note. Get ready-to-edit drafts in that client's voice, and take on
            more clients without hiring more writers.
          </p>

          <div className="hero-content-delay-3 hero-ctas" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 22 }}>
            <a
              href={PRIMARY_CTA_URL}
              {...track("whatsapp_click", "hero")}
              className="btn-primary"
              style={{
                background: AMBER,
                color: "#000",
                fontWeight: 600,
                fontSize: 15,
                padding: "14px 28px",
                borderRadius: 12,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              {PRIMARY_CTA_LABEL} →
            </a>
            <a
              href="#before-after"
              className="btn-secondary"
              style={{
                border: "1px solid rgba(245,158,11,0.30)",
                color: "#fbbf24",
                fontSize: 15,
                padding: "14px 28px",
                borderRadius: 12,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              See an example
            </a>
          </div>

          <p className="hero-content-delay-3" style={{ color: "#6b7280", fontSize: 14, marginBottom: 22 }}>
            <EmailOrDemo location="hero" />
          </p>

          <div className="hero-content-delay-3 hero-chips" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
            <span className="chip"><i /> English recordings</span>
            <span className="chip"><i /> 3 drafts per recording</span>
            <span className="chip"><i /> Free sample, no commitment</span>
          </div>
        </div>

        <div className="hero-content-delay-2">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How it works: connected timeline                                    */
/* ------------------------------------------------------------------ */

export function HowItWorks() {
  const steps = [
    { title: "Upload a recording", body: "MP3, WAV, M4A, or MP4 — up to 50 MB or 60 minutes (use MP3 or M4A for long recordings)." },
    { title: "Pick the client's voice", body: "Each client has a profile with their tone, style rules, past posts and exact brand spellings." },
    { title: "Copy, polish, and publish", body: "Get a LinkedIn post, Instagram script and newsletter. Polish, don't rewrite." },
  ];
  return (
    <section id="how-it-works" style={{ background: "#000", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="scroll-reveal" style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, textAlign: "center", marginBottom: 56 }}>
          One recording in. Three drafts out.
        </h2>
        <div className="steps-grid">
          <div
            className="steps-line"
            aria-hidden="true"
            style={{
              display: "none",
              position: "absolute",
              top: 22,
              left: "16%",
              right: "16%",
              height: 1,
              background: "linear-gradient(90deg, rgba(245,158,11,0.05), rgba(245,158,11,0.5), rgba(245,158,11,0.05))",
            }}
          />
          {steps.map((s, i) => (
            <div key={s.title} className={`scroll-reveal scroll-reveal-delay-${i + 1}`} style={{ textAlign: "center", position: "relative" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  margin: "0 auto 18px",
                  background: "#000",
                  border: "1px solid rgba(245,158,11,0.5)",
                  color: "#fbbf24",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                  fontSize: 15,
                  boxShadow: "0 0 24px rgba(245,158,11,0.15)",
                }}
              >
                {i + 1}
              </div>
              <h3 style={{ color: "#f3f4f6", fontSize: 18, fontWeight: 500, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.6, maxWidth: 300, margin: "0 auto" }}>{s.body}</p>
            </div>
          ))}
        </div>
        <div className="scroll-reveal" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 48 }}>
          {["Audio deleted after processing", "Private storage", "Failed jobs automatically refunded"].map((t) => (
            <span key={t} className="chip">
              <Check /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Before / after with tabs                                            */
/* ------------------------------------------------------------------ */

export function BeforeAfter() {
  const [active, setActive] = useState<OutputKey>("linkedin");
  const o = OUTPUTS[active];

  return (
    <section
      id="before-after"
      style={{ background: "#0a0a0a", padding: "96px 24px", borderTop: "1px solid rgba(245,158,11,0.08)", borderBottom: "1px solid rgba(245,158,11,0.08)" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Eyebrow>Before → after</Eyebrow>
        <h2 className="scroll-reveal" style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, textAlign: "center", marginBottom: 12 }}>
          What your client said. What you publish.
        </h2>
        <p className="scroll-reveal" style={{ color: "#6b7280", fontSize: 14, textAlign: "center", marginBottom: 44 }}>
          Illustrative example
        </p>

        <div className="ba-grid scroll-reveal">
          {/* Before */}
          <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }} />
              <span style={{ fontSize: 12, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase" }}>Client voice note · 4:12</span>
            </div>
            <p style={{ color: "#d1d5db", fontSize: 16, lineHeight: 1.75, fontStyle: "italic", margin: 0 }}>“{TRANSCRIPT}”</p>
            <p style={{ color: "#4b5563", fontSize: 13, marginTop: 16, marginBottom: 0 }}>Exactly as spoken: fillers, pauses and all</p>
          </div>

          {/* Arrow */}
          <div className="ba-arrow" aria-hidden="true" style={{ display: "none", alignItems: "center", justifyContent: "center" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: AMBER,
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 700,
                boxShadow: "0 0 30px rgba(245,158,11,0.35)",
              }}
            >
              →
            </div>
          </div>

          {/* After */}
          <div style={{ background: "#000", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 16, padding: 24 }}>
            <div role="tablist" aria-label="Output format" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              {OUTPUT_KEYS.map((key) => (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={active === key}
                  className="tab-btn"
                  onClick={() => setActive(key)}
                >
                  {OUTPUTS[key].icon}
                  {OUTPUTS[key].label}
                </button>
              ))}
            </div>
            <div key={active} className="fade-swap" role="tabpanel">
              {o.full.map((line, i) => (
                <p
                  key={i}
                  style={{
                    color: i === 0 ? "#f3f4f6" : "#d1d5db",
                    fontSize: i === 0 ? 17 : 15,
                    fontWeight: i === 0 ? 500 : 400,
                    lineHeight: 1.65,
                    margin: "0 0 12px",
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Speak naturally, publish polished                                   */
/* ------------------------------------------------------------------ */

export function SpeakNaturally() {
  const rows = [
    {
      tag: "Rambling",
      said: "so umm, basically, the thing is, people don't really follow, like, company pages… they follow people, you know?",
      out: "People follow people, not logos.",
    },
    {
      tag: "Long answer",
      said: "we've had clients who post every day for a month and then just… disappear for three months, and then they wonder why nothing works",
      out: "Consistency beats intensity. Two good posts a week, every week.",
    },
    {
      tag: "Brand spelling",
      said: "so, umm, the CommFeet range is, like, the one people keep coming back for",
      out: "The Comfeet range is the one people keep coming back for.",
    },
  ];
  return (
    <section
      style={{
        padding: "96px 24px",
        background: "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(245,158,11,0.10) 0%, rgba(245,158,11,0.02) 55%, transparent 80%), #000",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <Eyebrow>Built for how clients actually talk</Eyebrow>
        <h2 className="scroll-reveal" style={{ color: "#fff", fontSize: "clamp(28px,4vw,42px)", fontWeight: 300, textAlign: "center", marginBottom: 14 }}>
          Speak naturally. <span style={{ color: AMBER }}>Publish polished.</span>
        </h2>
        <p className="scroll-reveal" style={{ color: "#9ca3af", fontSize: 16, textAlign: "center", maxWidth: 580, margin: "0 auto 44px", lineHeight: 1.6 }}>
          Clients ramble, repeat themselves and use names that transcription gets wrong. Tonify keeps what they meant, and each client profile holds up to 30 exact brand spellings.
        </p>
        <div style={{ display: "grid", gap: 14 }}>
          {rows.map((r, i) => (
            <div
              key={i}
              className={`talk-row scroll-reveal scroll-reveal-delay-${i + 1}`}
              style={{ background: "rgba(10,10,10,0.85)", border: "1px solid rgba(245,158,11,0.14)", borderRadius: 14, padding: "16px 20px" }}
            >
              <div>
                <span style={{ display: "inline-block", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b7280", marginBottom: 6 }}>
                  {r.tag}
                </span>
                <p style={{ color: "#9ca3af", fontSize: 15, fontStyle: "italic", margin: 0, lineHeight: 1.55 }}>“{r.said}”</p>
              </div>
              <div className="talk-arrow" aria-hidden="true" style={{ color: AMBER, fontSize: 20, textAlign: "center", transform: "rotate(90deg)" }}>
                →
              </div>
              <p style={{ color: "#f3f4f6", fontSize: 16, fontWeight: 500, margin: 0 }}>{r.out}</p>
            </div>
          ))}
        </div>
        <p style={{ color: "#4b5563", fontSize: 13, textAlign: "center", marginTop: 20 }}>Illustrative examples</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Compact pricing                                                     */
/* ------------------------------------------------------------------ */

export function Pricing() {
  const features = [
    "Voice profile for each client",
    "Up to 30 brand spellings per client",
    "Founder-led onboarding and support",
    "Signed webhooks for Zapier, Make or custom tools",
    "Slack delivery (coming soon)",
  ];
  return (
    <section id="pricing" style={{ background: "#000", padding: "80px 24px" }}>
      <div
        className="scroll-reveal"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          border: "1px solid rgba(245,158,11,0.3)",
          borderRadius: 20,
          padding: "36px 32px",
          background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(10,10,10,0.9) 55%)",
        }}
      >
        <div className="pricing-strip">
          <div style={{ maxWidth: 560 }}>
            <Eyebrow center={false}>Pricing</Eyebrow>
            <h2 style={{ color: "#fff", fontSize: "clamp(26px,3.4vw,36px)", fontWeight: 300, marginBottom: 12 }}>Founding-agency pricing in USD</h2>
            <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.6, marginBottom: 18 }}>
              Invoiced directly — start with a free sample. We're onboarding a small group of founding agencies and agreeing pricing with each one.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {features.map((f) => (
                <span key={f} className="chip">
                  <Check /> {f}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
            <a
              href={PRIMARY_CTA_URL}
              {...track("whatsapp_click", "pricing")}
              className="btn-primary"
              style={{ background: AMBER, color: "#000", fontWeight: 600, fontSize: 16, padding: "14px 30px", borderRadius: 12, textDecoration: "none", whiteSpace: "nowrap" }}
            >
              Message us on WhatsApp →
            </a>
            <span style={{ color: "#6b7280", fontSize: 14 }}>
              or DM{" "}
              <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "pricing")} style={{ color: AMBER, textDecoration: "none" }}>
                @{INSTAGRAM_HANDLE}
              </a>
            </span>
            <span style={{ color: "#6b7280", fontSize: 14 }}>
              <EmailOrDemo location="pricing" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
