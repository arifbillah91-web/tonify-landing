import { INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, LOGIN_URL, TRIAL_URL, track } from "@/lib/contact";
import { ContactPage, NotFoundPage, PrivacyPage, TermsPage } from "@/pages/legal";
import { ComingSoon, Dashboard, Hero, HowItWorks, OtherWays, Pricing, Sample, Terms, Voice } from "@/sections";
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

function Navbar() {
  return (
    <>
    <a className="skip" href="#content">Skip to content</a>
    <nav className="nav" aria-label="Main">
      <a href="/" className="brand"><TonifyLogo /><span>Tonify</span></a>
      <div>
        <a href="/blog" className="nav-blog">Blog</a>
        <a href={LOGIN_URL} {...track("login_click", "navbar")}>Log in</a>
        <a href={TRIAL_URL} {...track("trial_click", "navbar")} className="btn btn-small">Start free trial</a>
      </div>
    </nav>
    </>
  );
}

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does Tonify do?",
    a: "Tonify is an AI content repurposing tool for marketing agencies. You upload a client recording, such as a call, interview or podcast, and get a LinkedIn post, an Instagram reel script with a caption, and a newsletter, written in that client's voice.",
  },
  {
    q: "Will it actually sound like my client?",
    a: "The drafts start from what your client said, and each client has a profile with tone words, style rules, up to 3 example posts and up to 30 correct spellings. You should still read every draft before it goes out. Expect to polish, not to start again.",
  },
  {
    q: "What do I get in the free trial?",
    a: "14 days and 60 minutes of audio. You sign up yourself with a code we email you, and you don't need a card. If the code doesn't arrive, check your spam folder. We open a limited number of new trials each day, so you may be put on a short waitlist.",
  },
  {
    q: "Which files can I upload?",
    a: "MP3, WAV, M4A, AAC, OGG, FLAC and MP4, up to 50 MB and 60 minutes. WAV files get big quickly, so use MP3 or M4A for long recordings.",
  },
  {
    q: "Which languages does it work in?",
    a: "English recordings in, English drafts out. Arabic output is planned.",
  },
  {
    q: "How long does it take?",
    a: "Short recordings usually take under a minute. Longer ones take longer, and we don't promise a fixed time.",
  },
  {
    q: "How are minutes counted?",
    a: "One minute of audio uses one minute of credit, rounded up to the next minute. If a job fails, the minutes are refunded automatically.",
  },
  {
    q: "Can I send drafts to our other tools?",
    a: "Yes. Connect a webhook and send a finished job to your own tools with one click. Each delivery is signed, so your developer can check it came from Tonify. Slack delivery is coming soon.",
  },
  {
    q: "Can my whole team use it?",
    a: "Today each agency has one login. Team seats are coming soon.",
  },
  {
    q: "How much does it cost after the trial?",
    a: "We're agreeing founding agency prices one by one, in USD, and we invoice you directly. There is no card checkout yet. Message us on WhatsApp or by email.",
  },
  {
    q: "What happens to my clients' recordings?",
    a: "Audio is kept in private storage and deleted after processing. Transcripts and drafts are kept so you can use them, and you can ask us to delete them at any time. We never sell your data, and each agency's data is kept separate. The Privacy Policy has the details.",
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
    <section id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="wrap faq-in">
        <h2>Questions agencies ask</h2>
        <div>
          {FAQS.map(({ q, a }) => (
            <details key={q}>
              <summary data-umami-event="faq_click" data-umami-event-question={q}>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="last">
      <div className="wrap">
        <h2>You already have the recording. Try it with that one.</h2>
        <div className="actions">
          <a className="btn" href={TRIAL_URL} {...track("trial_click", "final_cta")}>Start free trial</a>
        </div>
        <p className="fine"><OtherWays location="final_cta" />.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>© 2026 Tonify, a <a href="https://fusiontech.com.pk" target="_blank" rel="noopener">FusionTech</a> product</span>
        <div>
          <a href="/blog">Blog</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
          <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "footer")}>@{INSTAGRAM_HANDLE}</a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Hero />
        <HowItWorks />
        <Sample />
        <Voice />
        <Dashboard />
        <Terms />
        <ComingSoon />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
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
