import { useEffect, useState } from "react";
import { INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, PRIMARY_CTA_LABEL, PRIMARY_CTA_URL, track } from "@/lib/contact";
import { ContactPage, NotFoundPage, PrivacyPage, TermsPage } from "@/pages/legal";
import { BeforeAfter, EmailOrDemo, Hero, HowItWorks, Pricing, SpeakNaturally } from "@/sections";
import { BlogIndex, BlogPostPage } from "@/pages/blog";

const TonifyLogo = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="core" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fbbf24" stopOpacity="1"/>
        <stop offset="100%" stopColor="#d97706" stopOpacity="0"/>
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="1.5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <circle cx="18" cy="18" r="15" stroke="#f59e0b" strokeWidth="0.9" strokeOpacity="0.55" filter="url(#glow)"/>
    <ellipse cx="18" cy="18" rx="15" ry="4.5" stroke="#f59e0b" strokeWidth="0.8" strokeOpacity="0.4"/>
    <ellipse cx="18" cy="18" rx="15" ry="9" stroke="#f59e0b" strokeWidth="0.7" strokeOpacity="0.3"/>
    <line x1="18" y1="3" x2="18" y2="33" stroke="#f59e0b" strokeWidth="0.7" strokeOpacity="0.38"/>
    <line x1="5" y1="10.5" x2="31" y2="25.5" stroke="#f59e0b" strokeWidth="0.7" strokeOpacity="0.38"/>
    <line x1="5" y1="25.5" x2="31" y2="10.5" stroke="#f59e0b" strokeWidth="0.7" strokeOpacity="0.38"/>
    <circle cx="18" cy="3" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="18" cy="33" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="5" cy="10.5" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="31" cy="10.5" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="5" cy="25.5" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="31" cy="25.5" r="2.2" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="18" cy="18" r="8" stroke="#fbbf24" strokeWidth="0.9" strokeOpacity="0.6" filter="url(#glow)"/>
    <circle cx="18" cy="18" r="4" stroke="#fcd34d" strokeWidth="1.1" strokeOpacity="0.75"/>
    <circle cx="18" cy="18" r="2.5" fill="url(#core)" filter="url(#glow)"/>
    <circle cx="18" cy="18" r="1.5" fill="#fbbf24"/>
    <circle cx="18" cy="18" r="0.7" fill="#fef3c7"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="2 8 6 12 14 4"/>
  </svg>
);

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".scroll-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="navbar fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10"
      style={{
        height: 64,
        background: scrolled ? "rgba(0,0,0,0.92)" : "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(245,158,11,0.10)",
      }}
    >
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <TonifyLogo />
        <span style={{ color: "#f3f4f6", fontSize: 18, fontWeight: 300, letterSpacing: "-0.02em" }}>Tonify</span>
      </a>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <a href="/blog" style={{ color: "#9ca3af", fontSize: 14, textDecoration: "none" }}>
          Blog
        </a>
        <a
          href={INSTAGRAM_DM_URL} {...track("instagram_click", "navbar")}
          className="hidden md:block"
          style={{ color: "#9ca3af", fontSize: 14, textDecoration: "none", transition: "color 0.15s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#f3f4f6")}
          onMouseLeave={e => (e.currentTarget.style.color = "#9ca3af")}
        >
          Instagram
        </a>
        <a
          href={PRIMARY_CTA_URL} {...track("whatsapp_click", "navbar")}
          style={{
            background: "#f59e0b",
            color: "#000",
            fontSize: 14,
            fontWeight: 500,
            textDecoration: "none",
            padding: "8px 16px",
            borderRadius: 8,
            transition: "background-color 0.15s ease-in-out",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "#d97706")}
          onMouseLeave={e => (e.currentTarget.style.background = "#f59e0b")}
        >
          {PRIMARY_CTA_LABEL}
        </a>
      </div>
    </nav>
  );
}

function ForAgencies() {
  const bullets = [
    "Multiple client profiles in one dashboard",
    "Brand voice preserved across every output",
    "Drafts in minutes, not hours",
    "Up to 30 exact brand spellings per client",
    "Send drafts to Zapier, Make or your own tools as signed JSON (job.completed webhook)",
    "Slack delivery (coming soon)",
  ];

  return (
    <section style={{
      background: "#0a0a0a",
      padding: "96px 24px",
      borderTop: "1px solid rgba(245,158,11,0.08)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 64, alignItems: "center" }}>
        <div className="scroll-reveal">
          <p style={{ color: "#f59e0b", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>Built For</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(24px,3.5vw,36px)", fontWeight: 300, marginBottom: 20, lineHeight: 1.2 }}>
            Agencies managing multiple brand voices
          </h2>
          <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
            Your team shouldn't spend hours repurposing content for every client. Tonify handles
            the heavy lifting — you handle the strategy.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {bullets.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ marginTop: 1, flexShrink: 0 }}><CheckIcon /></span>
                <span style={{ color: "#d1d5db", fontSize: 15 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="scroll-reveal scroll-reveal-delay-2">
          <div style={{ background: "#000", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 16, padding: 24 }}>
            <p style={{ color: "#6b7280", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
              Client voice profiles
            </p>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { name: "Dental clinic", tone: "Warm · simple · reassuring", initials: "DC", active: false },
                { name: "Real estate developer", tone: "Confident · polished · premium", initials: "RE", active: true },
                { name: "Fintech startup", tone: "Sharp · data-led · direct", initials: "FS", active: false },
              ].map((c) => (
                <div
                  key={c.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: c.active ? "rgba(245,158,11,0.10)" : "#0a0a0a",
                    border: `1px solid ${c.active ? "rgba(245,158,11,0.45)" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: c.active ? "#f59e0b" : "rgba(255,255,255,0.06)",
                    color: c.active ? "#000" : "#9ca3af",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600,
                  }}>{c.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: "#f3f4f6", fontSize: 14, fontWeight: 500 }}>{c.name}</div>
                    <div style={{ color: "#9ca3af", fontSize: 13 }}>{c.tone}</div>
                  </div>
                  {c.active && <span style={{ color: "#fbbf24", fontSize: 12 }}>Writing…</span>}
                </div>
              ))}
            </div>
            <p style={{ color: "#6b7280", fontSize: 13, marginTop: 16, marginBottom: 0 }}>
              Same recording, different client, different voice. Example client types.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does Tonify do?",
    a: "Tonify is an AI content repurposing tool for marketing agencies. You upload a client recording, such as a podcast, interview or call, and Tonify turns it into a LinkedIn post, an Instagram script and a newsletter written in that client's brand voice.",
  },
  {
    q: "Will the content actually sound like my client?",
    a: "Each client gets a brand profile with their tone, style rules, past writing examples and up to 30 exact brand spellings, so a name the transcript hears as \"Quill Avo\" is written as \"Quillavo\". Tonify writes every draft against that profile, so your team edits lightly instead of rewriting. You always review before anything is published.",
  },
  {
    q: "Which languages does Tonify support?",
    a: "English. Upload English recordings and get drafts written in English.",
  },
  {
    q: "What kind of recordings can I upload?",
    a: "Podcasts, client calls, interviews, webinars and voice notes in MP3, WAV, M4A, or MP4 — up to 50 MB or 60 minutes. Use MP3 or M4A for long recordings, because WAV files reach 50 MB quickly.",
  },
  {
    q: "How is Tonify different from other content repurposing tools?",
    a: "Tonify is built for agencies managing many client voices, with a brand profile per client. It starts from recordings rather than a blank prompt, and one upload gives you three drafts written against that client's profile.",
  },
  {
    q: "Can Tonify send drafts to our other tools?",
    a: "Yes. Connect a custom webhook and send a finished job to Zapier, Make or your own tools in one click. Each delivery is signed JSON with a job.completed event, so your system can verify it came from Tonify. Slack delivery is coming soon.",
  },
  {
    q: "How much does Tonify cost?",
    a: "Tonify is in early access. Founding-agency pricing is in USD, agreed with each agency and invoiced directly. Message us on WhatsApp or by email for a quote.",
  },
  {
    q: "Can I try Tonify before paying?",
    a: "Yes. Send us one client recording on WhatsApp or by email and we will send back a free sample: a LinkedIn post, an Instagram script and a newsletter. There is no commitment.",
  },
  {
    q: "What happens to my clients' recordings?",
    a: "We use recordings only to create your content and never sell your data. Audio uploaded to Tonify is kept in private storage and deleted after processing. Transcripts and drafts are kept so your team can use them, and you can ask us to delete them at any time. See our Privacy Policy for details.",
  },
];

function FAQ() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section id="faq" style={{ background: "#0a0a0a", padding: "96px 24px", borderTop: "1px solid rgba(245,158,11,0.08)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <p style={{ color: "#f59e0b", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", textAlign: "center", marginBottom: 16 }}>
          FAQ
        </p>
        <h2 style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", fontWeight: 300, textAlign: "center", marginBottom: 48 }}>
          Questions agencies ask
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              style={{ background: "#000", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 12, padding: "18px 22px" }}
            >
              <summary data-umami-event="faq_click" data-umami-event-question={q} style={{ color: "#f3f4f6", fontSize: 16, fontWeight: 500, cursor: "pointer", listStyle: "none" }}>
                {q}
              </summary>
              <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.7, marginTop: 12 }}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section style={{
      background: "#000",
      padding: "128px 24px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 600,
        height: 400,
        background: "radial-gradient(ellipse at center, rgba(245,158,11,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto" }}>
        <h2 className="scroll-reveal" style={{
          fontSize: "clamp(32px,5vw,64px)",
          fontWeight: 300,
          color: "#fff",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: 20,
        }}>
          Your content backlog ends here.
        </h2>
        <p className="scroll-reveal" style={{ color: "#9ca3af", fontSize: 18, marginBottom: 40 }}>
          Be one of our first agencies. Send one client recording and get a free sample back.
        </p>
        <div className="scroll-reveal">
          <a
            href={PRIMARY_CTA_URL} {...track("whatsapp_click", "final_cta")}
            className="btn-primary"
            style={{
              display: "inline-block",
              background: "#f59e0b",
              color: "#000",
              fontWeight: 600,
              fontSize: 18,
              padding: "20px 40px",
              borderRadius: 12,
              textDecoration: "none",
            }}
          >
            {PRIMARY_CTA_LABEL}
          </a>
          <p style={{ color: "#4b5563", fontSize: 14, marginTop: 16 }}>
            Early access · No commitment · We reply on WhatsApp or email
          </p>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 8 }}>
            <EmailOrDemo location="final_cta" />
          </p>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  const points = [
    "Agency clients say their best ideas out loud: on calls, in interviews, on podcasts. Most of it never becomes content.",
    "Turning one recording into posts that sound like that client takes a writer a lot of time, and every client sounds different.",
    "Generic AI tools write in one generic voice. Clients notice, and your team ends up rewriting everything anyway.",
  ];

  return (
    <section id="story" style={{ background: "#000", padding: "88px 24px", borderTop: "1px solid rgba(245,158,11,0.08)" }}>
      <div className="scroll-reveal" style={{ maxWidth: 760, margin: "0 auto" }}>
        <p style={{ color: "#f59e0b", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", textAlign: "center", marginBottom: 16 }}>
          Why Tonify exists
        </p>
        <h2 style={{ color: "#fff", fontSize: "clamp(24px,3.5vw,34px)", fontWeight: 300, textAlign: "center", marginBottom: 32 }}>
          Built for agencies that run on client voices
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
          {points.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ color: "#f59e0b", fontWeight: 600, fontSize: 14, minWidth: 20 }}>0{i + 1}</span>
              <p style={{ color: "#9ca3af", fontSize: 16, lineHeight: 1.7, margin: 0 }}>{p}</p>
            </div>
          ))}
        </div>
        <p style={{ color: "#d1d5db", fontSize: 16, lineHeight: 1.7, marginBottom: 20 }}>
          So we built Tonify: upload a client recording and get a LinkedIn post, an Instagram script and a
          newsletter written in that client's voice. Your team edits instead of starting from a blank page.
        </p>
        <div style={{ background: "#0a0a0a", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 12, padding: "18px 22px" }}>
          <p style={{ color: "#f3f4f6", fontSize: 15, fontWeight: 500, marginBottom: 4 }}>Founder-led, from day one</p>
          <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
            Every founding agency works directly with the founder: voice-profile setup, your free sample and support.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: "#000",
      borderTop: "1px solid rgba(245,158,11,0.08)",
      padding: "32px 24px",
    }}>
      <div style={{
        maxWidth: 1100,
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 20,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <TonifyLogo />
          <span style={{ color: "#4b5563", fontSize: 14 }}>
            © 2026 Tonify · A{" "}
            <a href="https://fusiontech.com.pk" target="_blank" rel="noopener" style={{ color: "#6b7280", textDecoration: "underline" }}>
              FusionTech
            </a>{" "}
            product
          </span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[["Blog", "/blog"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/contact"]].map(([link, href]) => (
            <a key={link} href={href} style={{ color: "#4b5563", fontSize: 14, textDecoration: "none", transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#9ca3af")}
              onMouseLeave={e => (e.currentTarget.style.color = "#4b5563")}
            >
              {link}
            </a>
          ))}
        </div>
        <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "footer")} style={{ color: "rgba(245,158,11,0.6)", fontSize: 14, textDecoration: "none", transition: "color 0.15s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#f59e0b")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,158,11,0.6)")}
        >
          @{INSTAGRAM_HANDLE}
        </a>
      </div>
    </footer>
  );
}

function Home() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <BeforeAfter />
      <SpeakNaturally />
      <ForAgencies />
      <Pricing />
      <Founder />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}

export default function App({ path }: { path: string }) {
  const pages: Record<string, () => JSX.Element> = {
    "/privacy": PrivacyPage,
    "/terms": TermsPage,
    "/contact": ContactPage,
  };
  if (path === "/") return <Home />;
  const blogSlug = path.startsWith("/blog/") ? path.slice("/blog/".length) : null;
  const Page =
    path === "/blog"
      ? BlogIndex
      : blogSlug
        ? () => <BlogPostPage slug={blogSlug} />
        : (pages[path] ?? NotFoundPage);
  return (
    <>
      <Navbar />
      <Page />
      <Footer />
    </>
  );
}
