import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  DEMO_URL, EMAIL_URL, INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, SAMPLE_URL, TRIAL_URL, track, trackNow,
} from "@/lib/contact";

/* ------------------------------------------------------------------ */
/* Real sample                                                         */
/* Our own 98-second recording, run through Tonify on 29 Dec 2026.     */
/* Text is quoted exactly as recorded and as generated. "[…]" marks a   */
/* cut. Do not reword it: the page says it is unedited.                 */
/* ------------------------------------------------------------------ */

type Tab = "linkedin" | "reel" | "newsletter";
const TABS: { key: Tab; label: string }[] = [
  { key: "linkedin", label: "LinkedIn post" },
  { key: "reel", label: "Reel script" },
  { key: "newsletter", label: "Newsletter" },
];

/** Pen correction: what the transcript heard, struck out, with the right name written above. */
const Fix = ({ heard, right }: { heard: string; right: string }) => (
  <span className="fix">
    <s>{heard}</s>
    <ins>{right}</ins>
  </span>
);

const Cut = () => <span className="cut">[…]</span>;

function LinkedInText({ full = false }: { full?: boolean }) {
  return (
    <>
      <p>Today I caught myself doing something odd. I built Tonify for agencies, and I never thought of using it for myself.</p>
      {full && <p>Here is how it works. Agencies record their client, upload the recording, and Tonify writes the content in that client's voice.</p>}
      <p><Cut /></p>
      <p>A founder will not sit down and write a LinkedIn post every week. <mark>But ask that founder one good question, and they will talk for ten minutes.</mark></p>
      <p>The good content is already in what they say. The hard part is turning it into a post that still sounds like them.</p>
      {full && (
        <>
          <p>That is the problem I want Tonify to solve.</p>
          <p>So from now on, I will use it for my own posts. <mark>If it doesn't sound like me, I will know before any customer does.</mark></p>
          <p>How do you get your busy clients to share their stories?</p>
          <p className="tags">#ContentMarketing #Agencies #FounderVoice</p>
        </>
      )}
    </>
  );
}

function ReelText({ full = false }: { full?: boolean }) {
  return (
    <>
      <p className="cue">[On-screen text: I built a tool and never used it for myself]</p>
      <p>Today something surprised me about my own product.</p>
      <p><Cut /></p>
      <p className="cue">[On-screen text: One good question = ten minutes of talking]</p>
      <p><mark>But ask a founder one good question, and they will talk for ten minutes.</mark> The good content is already there.</p>
      {full && (
        <>
          <p className="cue">[On-screen text: The hard part: it must still sound like them]</p>
          <p>The hard part is turning it into a post that still sounds like them. That is the problem I want Tonify to solve.</p>
          <p className="cue">[On-screen text: If it doesn't sound like me, I'll know first]</p>
          <p>So from now on, I use my own product for my own posts. <mark>If it doesn't sound like me, I will know before any customer does.</mark></p>
          <p><Cut /></p>
          <p className="cue">CAPTION</p>
          <p>I built Tonify for agencies, and today I realised I never used it for myself.</p>
          <p><Cut /></p>
        </>
      )}
    </>
  );
}

function NewsletterText({ full = false }: { full?: boolean }) {
  return (
    <>
      <p className="subject">Subject: I'm now my own first Tonify customer</p>
      <p>Today something surprised me about my own product.</p>
      <p><Cut /></p>
      <p>Think about the founders you work with. A founder will not sit down and write a LinkedIn post every week. They have a business to run.</p>
      {full && (
        <>
          <p><mark>But ask the same founder one good question, and they will talk for ten minutes.</mark> That is the part that matters.</p>
          <p><Cut /></p>
          <p>From now on, I will use Tonify for my own posts. <mark>If a post doesn't sound like me, I will know before any customer does.</mark></p>
          <p><Cut /></p>
          <p>Pick one busy client. Skip the request to write something. Ask them one good question, record the answer, and see what comes out.</p>
        </>
      )}
    </>
  );
}

const TEXT: Record<Tab, (p: { full?: boolean }) => JSX.Element> = {
  linkedin: LinkedInText,
  reel: ReelText,
  newsletter: NewsletterText,
};

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
);

/* Bar heights for the recording strip. Drawn, not measured. */
const WAVE = [22, 40, 64, 38, 80, 54, 30, 18, 46, 72, 92, 60, 34, 50, 28, 14, 20, 58, 84, 66, 42, 76, 36, 24, 52, 88, 70, 44, 30, 62, 40, 18, 12, 48, 74, 56, 90, 64, 38, 26, 44, 68, 34, 20, 54, 78, 46, 28];

export const OtherWays = ({ location }: { location: string }) => (
  <>
    <a href={SAMPLE_URL} {...track("whatsapp_click", location)}>Get a free sample first</a>,{" "}
    <a href={EMAIL_URL} {...track("email_click", location)}>email us</a> or{" "}
    <a href={DEMO_URL} {...track("demo_click", location)}>ask for a demo</a>
  </>
);

/* ------------------------------------------------------------------ */

function Desk() {
  const [front, setFront] = useState<Tab>("linkedin");
  const start = TABS.findIndex((t) => t.key === front);
  return (
    <div className="desk">
      <div className="tape">
        <div className="tape-head">
          <span>From a 98-second recording</span>
        </div>
        <div className="tape-wave" aria-hidden="true">
          {WAVE.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
        </div>
        <p className="tape-text">
          “I built <Fix heard="25" right="Tonify" /> for agencies. They record their client, upload their recordings…”
        </p>
        <button type="button" className="tape-play" onClick={() => window.dispatchEvent(new Event(PLAY_REEL))}>
          <PlayIcon />Hear it, 0:52
        </button>
      </div>

      <div className="stack">
        {TABS.map(({ key, label }, i) => {
          const pos = (i - start + TABS.length) % TABS.length;
          const Body = TEXT[key];
          return (
            <div key={key} className={`sheet sheet-${pos}`} aria-hidden={pos !== 0}>
              <div className="sheet-title">{label}</div>
              <div className="sheet-body"><Body /></div>
            </div>
          );
        })}
      </div>

      <div className="switch" role="group" aria-label="Show draft">
        {TABS.map(({ key, label }) => (
          <button key={key} type="button" aria-pressed={front === key} onClick={() => setFront(key)}>{label}</button>
        ))}
      </div>
      <p className="desk-note">Real drafts from Tonify, shortened but not edited.</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1>It sounds like your client because they said it.</h1>
          <p className="lede">
            Upload a client call, interview or voice note. Tonify AI writes the LinkedIn post, the Instagram reel script and
            the newsletter in that client's voice.<span className="wide"> Built for agencies that write for many clients.</span>
          </p>
          <div className="actions">
            <a className="btn" href={TRIAL_URL} {...track("trial_click", "hero")}>Start free trial</a>
            <a className="btn-line" href="#sample">Read the full sample</a>
          </div>
          <p className="fine hero-terms">14 days and 60 minutes of audio. No card needed. English recordings.</p>
          <p className="fine hero-other"><OtherWays location="hero" />.</p>
        </div>
        <Desk />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/* The hero button asks the reel to play through this event, so the two sections stay independent. */
const PLAY_REEL = "tonify:play-reel";

/** Words as shown in the reel's own captions. Update this if the video changes. */
const REEL_TRANSCRIPT = [
  "Today something surprised me about my own product. I built Tonify for agencies. They record their client, upload the recording, and Tonify writes the content in that client's voice.",
  "Then it hit me. Why not? I can use Tonify for my own marketing. I just talk and it writes my post. I built this thing. I never thought of using it for myself.",
  "Their clients are too busy. A founder will not sit down and write a LinkedIn post every week, but ask the founder one good question and they will talk for ten minutes.",
  "The hard part is turning it into a post that still sounds like them. That is the problem I want Tonify to solve. If it doesn't sound like me, I will know before any customer does.",
  "If you run an agency, how do you get busy clients to share their stories?",
];

/** Our founder's reel. Nothing but the still image loads until someone asks to play it. */
function Reel() {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const from = useRef<"hero" | "reel">("reel");
  const sent = useRef({ play: false, finished: false });

  const start = (source: "hero" | "reel") => {
    if (!sent.current.play) from.current = source;
    // Mount the video inside the click itself, otherwise Safari may refuse to play it with sound.
    flushSync(() => setOpen(true));
    const el = video.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    if (source === "hero") el.scrollIntoView({ block: "center" });
    el.play().catch(() => { /* blocked by the browser: the controls are there */ });
  };

  useEffect(() => {
    const onAsk = () => start("hero");
    window.addEventListener(PLAY_REEL, onAsk);
    return () => window.removeEventListener(PLAY_REEL, onAsk);
  }, []);

  // One of each per page view, so pausing, seeking or replaying never counts twice.
  const report = (kind: "play" | "finished") => {
    if (sent.current[kind]) return;
    sent.current[kind] = true;
    trackNow(`reel_${kind}`, { location: from.current });
  };

  return (
    <div className="reel" id="reel">
      <figure>
        {open ? (
          <video
            ref={video}
            src="/video/founder-reel.mp4"
            poster="/video/founder-reel.jpg"
            width={720}
            height={900}
            controls
            playsInline
            tabIndex={0}
            onPlaying={() => report("play")}
            onEnded={() => report("finished")}
            aria-label="Our founder's reel about Tonify, 52 seconds, with captions"
          />
        ) : (
          <button type="button" onClick={() => start("reel")} aria-label="Play, 0:52. Our founder's reel, with sound and captions">
            <img src="/video/founder-reel.jpg" alt="" width={720} height={900} loading="lazy" decoding="async" />
            <span className="reel-play" aria-hidden="true"><PlayIcon />Play, 0:52</span>
          </button>
        )}
        <figcaption>
          The reel we made from the same recording, cut down to 52 seconds. We adjusted the sound of his voice and added music.
        </figcaption>
      </figure>
      <details className="reel-text">
        <summary>Read the transcript</summary>
        {REEL_TRANSCRIPT.map((line) => <p key={line}>{line}</p>)}
      </details>
    </div>
  );
}

export function Sample() {
  const [tab, setTab] = useState<Tab>("linkedin");
  const Body = TEXT[tab];
  return (
    <section id="sample" className="light">
      <div className="wrap">
        <h2>Same story, before and after</h2>
        <p className="intro">
          This is our founder talking about Tonify for 98 seconds. The marked lines show where the drafts
          kept what was said.
        </p>
        <div className="compare">
          <div className="said">
            <h3>What was said</h3>
            <p>
              “Today, something surprised me about my own product. I built <Fix heard="25" right="Tonify" /> for agencies.
              They record their client, upload their recordings, and <Fix heard="25" right="Tonify" /> write the content in
              that that client voice. <Cut /> A founder will not sit down and write a LinkedIn post every week.{" "}
              <mark>But ask the founder one good question, and they will talk for ten minutes.</mark> The good the good
              content is already there in what they say. The hard part is turning it into a post that still sounds like
              them. That is the problem I want <Fix heard="25" right="Tonify" /> to solve. So from now on, I will use my own
              product for my own posts. <mark>If it doesn't sound like me, I will know before any customer does.</mark>”
            </p>
            <p className="aside">The transcript as it came out, repeats included. The pen marks are ours.</p>
            <Reel />
          </div>
          <div className="wrote">
            <div className="tabs" role="tablist" aria-label="Drafts">
              {TABS.map(({ key, label }) => (
                <button key={key} role="tab" type="button" id={`tab-${key}`} aria-controls="draft" aria-selected={tab === key} onClick={() => setTab(key)}>
                  {label}
                </button>
              ))}
            </div>
            <div id="draft" role="tabpanel" aria-labelledby={`tab-${tab}`} className="draft"><Body full /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function HowItWorks() {
  return (
    <section id="how-it-works">
      <div className="wrap">
        <h2>One recording, three drafts</h2>
        <ol className="steps">
          <li>
            <h3>Upload the recording</h3>
            <p>
              A client call, interview, podcast, webinar or voice note. MP3, WAV, M4A, AAC, OGG, FLAC or MP4, up to 50 MB
              and 60 minutes. For long recordings, use MP3 or M4A.
            </p>
          </li>
          <li>
            <h3>Pick the client</h3>
            <p>
              Each client has a saved profile, so you set up their voice once. Every draft after that is written against it.
            </p>
          </li>
          <li>
            <h3>Copy it or send it on</h3>
            <p>
              You get a LinkedIn post, a reel script with its caption, and a newsletter with a subject line. Copy each one
              with a click, or send all three to your own tools. Short recordings usually take under a minute.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Voice() {
  return (
    <section className="voice">
      <div className="wrap voice-in">
        <div>
          <h2>It heard “25”. It wrote Tonify.</h2>
          <p className="intro">
            Transcription gets names wrong, and a misspelled brand is the first thing a client notices. Save the right
            spellings in the client's profile and the drafts use those.
          </p>
          <table className="heard">
            <thead>
              <tr><th scope="col">Transcript heard</th><th scope="col">All three drafts wrote</th></tr>
            </thead>
            <tbody>
              <tr><td>25</td><td>Tonify</td></tr>
              <tr><td>Briunara</td><td>Brewnara</td></tr>
            </tbody>
          </table>
          <p className="fine">Both are from our own tests. Brewnara Coffee Co. is a made-up brand.</p>
        </div>

        <div className="card-index">
          <p className="card-name">Brewnara Coffee Co.</p>
          <dl>
            <div><dt>Tone</dt><dd>Warm, friendly, local, confident</dd></div>
            <div><dt>Style rules</dt><dd>Short sentences. No jargon. End with a question. Max 3 hashtags.</dd></div>
            <div><dt>Example posts</dt><dd>Up to 3 posts the client already likes</dd></div>
            <div><dt>Spellings</dt><dd>Up to 30 brand, product, people and place names</dd></div>
          </dl>
          <p className="fine">What a client profile holds. Illustrative.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/* Illustrative numbers: 9 jobs, 22 minutes, 27 pieces. Keep them adding up. */
const DAYS = [0, 0, 2, 0, 0, 3, 0, 0, 0, 2, 0, 0, 3, 0, 0, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 3, 0, 2, 0];
const CLIENTS = [
  { name: "Dental clinic", jobs: 4, min: 10 },
  { name: "Property developer", jobs: 3, min: 8 },
  { name: "Fintech startup", jobs: 2, min: 4 },
];
const STATS = [
  ["Minutes left", "38 of 60"],
  ["Trial", "9 days left"],
  ["Jobs this month", "9"],
  ["Content pieces", "27"],
];
const RECENT = [
  ["founder-interview.mp3", "Property developer"],
  ["monday-call.m4a", "Dental clinic"],
  ["launch-notes.wav", "Fintech startup"],
];

export function Dashboard() {
  return (
    <section className="dash-sec">
      <div className="wrap">
        <h2>See which client used what</h2>
        <p className="intro">
          The dashboard shows the minutes you have left, what you made this month and how much each client used. Useful
          when it's time to invoice.
        </p>
        <div className="dash" role="img" aria-label="Illustrative dashboard: 38 of 60 minutes left, 9 jobs and 27 content pieces this month, usage by day and by client, and recent jobs">
          <div className="dash-stats">
            {STATS.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
          </div>
          <div className="dash-main">
            <div className="dash-panel">
              <h3>Minutes used, last 30 days</h3>
              <div className="bars">{DAYS.map((d, i) => <i key={i} style={{ height: d ? `${(d / 3) * 100}%` : 3 }} className={d ? "on" : ""} />)}</div>
            </div>
            <div className="dash-panel">
              <h3>By client</h3>
              {CLIENTS.map((c) => (
                <div key={c.name} className="usage">
                  <div><span>{c.name}</span><span>{c.jobs} jobs, {c.min} min</span></div>
                  <i style={{ width: `${c.min * 10}%` }} />
                </div>
              ))}
            </div>
            <div className="dash-panel dash-recent">
              <h3>Recent jobs</h3>
              {RECENT.map(([f, c]) => <div key={f} className="job"><span>{f}</span><span>{c}</span><span>Complete</span></div>)}
            </div>
          </div>
        </div>
        <p className="fine">Illustrative numbers and client types.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Terms() {
  return (
    <section className="amber">
      <div className="wrap amber-in">
        <h2>One minute of audio costs one minute</h2>
        <dl>
          <div><dt>Simple billing</dt><dd>We round up to the next minute. If a job fails, the minutes go back to your account automatically.</dd></div>
          <div><dt>Recordings don't linger</dt><dd>Audio sits in private storage and is deleted after processing. Transcripts and drafts stay so you can use them.</dd></div>
          <div><dt>Your clients stay yours</dt><dd>Each agency's data is kept separate from every other agency's, behind its own login.</dd></div>
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const SOON = [
  ["AI visuals", "Turn a post into a LinkedIn image, and a reel script into visuals."],
  ["Client approval on WhatsApp", "Send finished content straight to your client to approve."],
  ["Slack delivery", "Drafts dropped into the channel you choose."],
  ["Team seats", "More than one login per agency."],
  ["Arabic output", "Drafts written in Arabic."],
];

export function ComingSoon() {
  return (
    <section className="soon">
      <div className="wrap soon-in">
        <div>
          <h2>Coming soon</h2>
          <p className="intro">None of these are ready yet. If one of them matters to you, tell us which. It helps us choose what comes first.</p>
        </div>
        <ul>
          {SOON.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Pricing() {
  return (
    <section id="pricing" className="light">
      <div className="wrap price-in">
        <div>
          <h2>Founding agency pricing: talk to us</h2>
          <p className="intro">
            We're agreeing prices with our first agencies one by one, in USD, and we invoice you directly. You deal with the
            founder, who will also help you set up your first client profiles.
          </p>
        </div>
        <div className="price-actions">
          <a className="btn btn-dark" href={TRIAL_URL} {...track("trial_click", "pricing")}>Start free trial</a>
          <a className="btn-line" href={SAMPLE_URL} {...track("whatsapp_click", "pricing")}>Message us on WhatsApp</a>
          <p className="fine">
            <a href={EMAIL_URL} {...track("email_click", "pricing")}>Email us</a>,{" "}
            <a href={DEMO_URL} {...track("demo_click", "pricing")}>ask for a demo</a> or DM{" "}
            <a href={INSTAGRAM_DM_URL} {...track("instagram_click", "pricing")}>@{INSTAGRAM_HANDLE}</a>. We open a limited
            number of new trials each day.
          </p>
        </div>
      </div>
    </section>
  );
}
