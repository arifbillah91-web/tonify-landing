import type { ReactNode } from "react";
import {
  CONTACT_EMAIL,
  DEMO_URL,
  EMAIL_URL,
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  TRIAL_URL,
  track,
} from "@/lib/contact";

const LAST_UPDATED = "30 December 2026";

function LegalLayout({ title, children, showUpdated = true, updated = LAST_UPDATED }: { title: string; children: ReactNode; showUpdated?: boolean; updated?: string }) {
  return (
    <main id="content" tabIndex={-1} style={{ background: "#000", minHeight: "100vh", padding: "120px 24px 80px" }}>
      <article style={{ maxWidth: 720, margin: "0 auto", color: "#d1d5db", fontSize: 15, lineHeight: 1.75 }}>
        <h1 style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 8 }}>{title}</h1>
        {showUpdated ? (
          <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 40 }}>Last updated: {updated}</p>
        ) : (
          <div style={{ marginBottom: 32 }} />
        )}
        {children}
      </article>
    </main>
  );
}

const h2: React.CSSProperties = { color: "#f3f4f6", fontSize: 20, fontWeight: 500, margin: "32px 0 12px" };
const link: React.CSSProperties = { color: "#f59e0b", textDecoration: "none" };
const list: React.CSSProperties = { paddingLeft: 20, listStyle: "disc", display: "flex", flexDirection: "column", gap: 6 };

function ContactLine() {
  return (
    <p>
      WhatsApp: <a href={WHATSAPP_URL} {...track("whatsapp_click", "legal_page")} style={link}>{WHATSAPP_DISPLAY}</a>
      {" · "}
      Email: <a href={EMAIL_URL} {...track("email_click", "legal_page")} style={link}>{CONTACT_EMAIL}</a>
      {" · "}
      Instagram: <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "legal_page")} style={link}>@{INSTAGRAM_HANDLE}</a>
    </p>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        Tonify AI is an AI content tool for marketing agencies. This page explains what information we
        collect on this website and in the Tonify app, and how we use it.
      </p>

      <h2 style={h2}>What we collect</h2>
      <ul style={list}>
        <li>Contact details you share with us (name, agency name, email address, phone number, Instagram handle).</li>
        <li>Account details you enter when you sign up for the app (name, agency name, email address) and your login details.</li>
        <li>
          Client profiles, recordings, transcripts and drafts you create in the app, and recordings and brand
          examples you send us for a free sample.
        </li>
        <li>How your account is used, such as minutes, jobs and security logs.</li>
        <li>
          Website usage data, collected with Umami Analytics: pages viewed, referring site, country,
          browser and device type, and taps on our contact links, video and FAQ. Umami does not use cookies,
          and we do not use this data to identify you.
        </li>
        <li>Basic technical data from our hosting provider.</li>
      </ul>

      <h2 style={h2}>How we use it</h2>
      <ul style={list}>
        <li>To run your account, create the drafts or samples you ask for, and reply to you.</li>
        <li>To send account emails, such as your sign-up code, and to keep the app secure.</li>
        <li>To improve Tonify's output quality for your account.</li>
      </ul>
      <p style={{ marginTop: 12 }}>We do not sell your data or your clients' data.</p>

      <h2 style={h2}>Who processes it</h2>
      <p>
        Recordings are processed by third-party transcription and AI providers, website analytics are
        processed by Umami, and third-party providers host the website, the app and its database and send
        our account emails. They process data only to provide their service to us.
      </p>

      <h2 style={h2}>Keeping and deleting data</h2>
      <p>
        Audio uploaded to Tonify is kept in private storage and deleted after processing. Transcripts
        and drafts are kept so you can use them. For recordings you send us by message or email, we
        keep sample files only as long as needed to deliver your sample. You can ask us to delete
        your data at any time and we will confirm once it is deleted.
      </p>

      <h2 style={h2}>Contact</h2>
      <ContactLine />
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout title="Terms of Use" updated="1 January 2027">
      <p>
        By using this website, signing up for the Tonify app or sending us material for a sample, you
        agree to these terms.
      </p>

      <h2 style={h2}>Free trial</h2>
      <ul style={list}>
        <li>The trial lasts 14 days and includes 60 minutes of audio. No payment card is needed.</li>
        <li>One minute of audio uses one minute of credit, rounded up. Minutes for failed jobs are refunded.</li>
        <li>We limit the number of new trials each day and may place sign-ups on a waitlist.</li>
        <li>Keep your login details private. You are responsible for what is done with your account.</li>
      </ul>

      <h2 style={h2}>Free samples</h2>
      <p>Samples are free and carry no obligation to buy.</p>

      <h2 style={h2}>Your content</h2>
      <ul style={list}>
        <li>You confirm you have the right to share any recording or material you send us.</li>
        <li>Content we produce for you belongs to you or your client.</li>
        <li>AI-generated content should be reviewed by you before publishing.</li>
      </ul>

      <h2 style={h2}>Pricing</h2>
      <p>
        Plan prices are shown on our <a href="/#pricing" style={{ color: "#f59e0b" }}>pricing section</a>, in US dollars. We invoice you
        directly before any paid use begins. Plans are monthly and you can cancel at any time. Plan
        minutes reset each month and do not roll over. Extra minutes last 90 days.
      </p>

      <h2 style={h2}>The service</h2>
      <p>
        Features may change as Tonify develops. The service is provided as is, and we
        are not liable for indirect losses arising from its use.
      </p>

      <h2 style={h2}>Governing law</h2>
      <p>These terms are governed by the laws of Pakistan.</p>

      <h2 style={h2}>Contact</h2>
      <ContactLine />
    </LegalLayout>
  );
}

export function ContactPage() {
  const card: React.CSSProperties = {
    display: "block",
    background: "#0a0a0a",
    border: "1px solid rgba(245,158,11,0.15)",
    borderRadius: 12,
    padding: 24,
    textDecoration: "none",
  };
  return (
    <LegalLayout title="Contact" showUpdated={false}>
      <p style={{ marginBottom: 32 }}>
        You can <a href={TRIAL_URL} {...track("trial_click", "contact_page")} style={link}>start a free trial</a> yourself:
        14 days, 60 minutes of audio, no card. Or send us one client recording and we'll send back a
        LinkedIn post, a reel script and a newsletter in that client's voice.
      </p>
      <div style={{ display: "grid", gap: 16 }}>
        <a href={WHATSAPP_URL} {...track("whatsapp_click", "contact_page")} style={card}>
          <div style={{ color: "#fbbf24", fontWeight: 600, marginBottom: 4 }}>WhatsApp</div>
          <div style={{ color: "#d1d5db" }}>{WHATSAPP_DISPLAY}</div>
        </a>
        <a href={EMAIL_URL} {...track("email_click", "contact_page")} style={card}>
          <div style={{ color: "#fbbf24", fontWeight: 600, marginBottom: 4 }}>Email</div>
          <div style={{ color: "#d1d5db" }}>{CONTACT_EMAIL}</div>
        </a>
        <a href={DEMO_URL} {...track("demo_click", "contact_page")} style={card}>
          <div style={{ color: "#fbbf24", fontWeight: 600, marginBottom: 4 }}>Ask for a demo</div>
          <div style={{ color: "#d1d5db" }}>Email us two or three times that suit you</div>
        </a>
        <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "contact_page")} style={card}>
          <div style={{ color: "#fbbf24", fontWeight: 600, marginBottom: 4 }}>Instagram DM</div>
          <div style={{ color: "#d1d5db" }}>@{INSTAGRAM_HANDLE}</div>
        </a>
      </div>
      <h2 style={h2}>How the free sample works</h2>
      <ol style={{ ...list, listStyle: "decimal" }}>
        <li>Message us on WhatsApp, email or Instagram with your agency name.</li>
        <li>Send one client recording: a podcast, interview, client call or voice note, in English.</li>
        <li>Share a few past posts from that client so we can match their voice.</li>
        <li>We send back a LinkedIn post, an Instagram script and a newsletter draft. No commitment.</li>
      </ol>
      <h2 style={h2}>Who we work with</h2>
      <p>
        Tonify is built for digital marketing agencies that manage content for several clients and
        want to publish more without hiring more writers. We are onboarding a small group of founding
        agencies.
      </p>
    </LegalLayout>
  );
}

export function NotFoundPage() {
  return (
    <LegalLayout title="Page not found" showUpdated={false}>
      <p>The page you are looking for doesn't exist or has moved.</p>
      <p style={{ marginTop: 24 }}>
        <a href="/" style={link}>Go to the Tonify homepage</a>
        {" · "}
        <a href={WHATSAPP_URL} {...track("whatsapp_click", "not_found")} style={link}>Get a free sample on WhatsApp</a>
      </p>
    </LegalLayout>
  );
}
