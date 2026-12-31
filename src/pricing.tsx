import type { ReactNode } from "react";
import { EMAIL_URL, PRO_EMAIL_URL, PRICING_WHATSAPP_URL, TRIAL_URL, YEARLY_EMAIL_URL, track } from "@/lib/contact";

/* Prices and plan facts: approved 1 Jan 2027 (98_MARKETING_HANDOFF, "Pricing — FINAL").      */
/* If a price changes, also change: PRICE_ANSWER below, the offers in index.html, and /terms.  */

const PLANS = [
  {
    key: "starter", name: "Starter", price: 19, tagline: "For small agencies getting started",
    points: ["200 minutes of audio per month (about 13 client recordings of 15 min)", "Best for 1–4 clients"],
  },
  {
    key: "agency", name: "Agency", price: 49, tagline: "For agencies with a full client list",
    points: ["600 minutes per month (about 40 recordings)", "Best for 5–15 clients", "Includes free setup of up to 3 client voice profiles"],
  },
  {
    key: "pro", name: "Pro", price: 129, tagline: "For high-volume agencies",
    points: ["1,800 minutes per month (about 120 recordings)", "Best for 15+ clients", "Includes free setup of up to 3 client voice profiles"],
  },
];

/** Used by the main FAQ, so the price is written once. */
export const PRICE_ANSWER =
  "Plans start at $19 a month for 200 minutes of audio. The Agency plan is $49 for 600 minutes, and Pro is $129 for 1,800 minutes. These are launch prices in USD, and we invoice you directly. There is no card checkout yet.";

export const PRICING_FAQS = [
  { q: "What counts as a minute?", a: "One minute of recording = one minute of credit, rounded up per recording. Failed jobs are refunded automatically." },
  { q: "What if I run out?", a: "New uploads pause until you add minutes ($10 per 100) or move up a plan. Nothing you've made is lost." },
  { q: "Do unused minutes roll over?", a: "No, plan minutes reset each month. Extra minutes last 90 days." },
  { q: "How do I pay?", a: "We invoice you directly in USD. Card checkout is coming later." },
  { q: "Can I change plans?", a: "Yes, any time. Tell us and we'll switch it from your next month." },
  { q: "Is there a contract?", a: "No. Monthly, cancel any time." },
];

const Yes = () => <><span className="tick" aria-hidden="true">✓</span><span className="sr">Included</span></>;
const No = () => <><span className="cross" aria-hidden="true">✗</span><span className="sr">Not included</span></>;
const Soon = () => <span className="later">Coming soon</span>;
const all = (x: ReactNode): ReactNode[] => [x, x, x];

const GUIDE = "Self-serve setup guide";
const GRID: { group: string; rows: [string, ReactNode[]][] }[] = [
  { group: "Usage", rows: [
    ["Minutes per month", ["200", "600", "1,800"]],
    ["Extra minutes", all("$10 per 100 min")],
    ["Client profiles", all("Unlimited")],
    ["Max file, per recording", all("50 MB or 60 minutes")],
    ["File types", all("Audio and MP4")],
    ["Language", all("English")],
  ] },
  { group: "Content per recording", rows: [
    ["LinkedIn post", all(<Yes />)],
    ["Instagram reel script + caption", all(<Yes />)],
    ["Newsletter with subject line", all(<Yes />)],
    ["One-click copy", all(<Yes />)],
  ] },
  { group: "Client voice", rows: [
    ["Voice profile per client (tone words, style rules, up to 3 example posts)", all(<Yes />)],
    ["Up to 30 brand spellings per client (names, products, places)", all(<Yes />)],
  ] },
  { group: "Delivery & integrations", rows: [
    ["Signed webhook (send drafts to your own tools)", all(<Yes />)],
    ["Slack delivery", all(<Soon />)],
    ["Send drafts to your client on WhatsApp", all(<Soon />)],
  ] },
  { group: "Team", rows: [
    ["Logins per agency", all("1")],
    ["Team seats", all(<Soon />)],
  ] },
  { group: "Dashboard", rows: [["Minutes left, recent jobs, usage by client", all(<Yes />)]] },
  { group: "Support", rows: [
    ["Email support", all(<Yes />)],
    ["Free voice setup (up to 3 profiles, done for you within 48 h)", [<No />, <Yes />, <Yes />]],
    [GUIDE, all(<Yes />)],
  ] },
  { group: "Privacy", rows: [
    ["Recordings deleted after processing", all(<Yes />)],
    ["Each agency's data kept separate", all(<Yes />)],
  ] },
];

export function Pricing() {
  return (
    <section id="pricing" className="light">
      <div className="wrap">
        <h2>Simple pricing for agencies</h2>
        <p className="intro">Launch prices. Start with a 14-day free trial — 60 minutes, no card.</p>
        <p className="fine price-usd">Prices in USD. Invoiced directly.</p>

        <div className="plans">
          {PLANS.map((p) => (
            <div key={p.key} className={`plan plan-${p.key}`}>
              <div className="plan-name">
                <h3>{p.name}</h3>
                {p.key === "agency" && <span>Recommended</span>}
              </div>
              <p className="plan-tag">{p.tagline}</p>
              <p className="plan-price"><strong>${p.price}</strong>/month</p>
              <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.key === "pro" ? (
                <a className="btn-line" href={PRO_EMAIL_URL} {...track("email_click", "pricing_pro")}>Talk to us</a>
              ) : (
                <a className="btn btn-dark" href={TRIAL_URL} {...track("trial_click", `pricing_${p.key}`)}>Start free trial</a>
              )}
            </div>
          ))}
        </div>
        <p className="yearly">
          Want to pay yearly? Get 2 months free — <a href={YEARLY_EMAIL_URL} {...track("email_click", "pricing_yearly")}>just ask</a>.
        </p>
        {/* Remove this line once 5 agencies are signed. */}
        <p className="fine">Early-agency offer: the first 5 paying agencies keep their price for 12 months.</p>

        <h3 className="grid-title" id="compare">Compare plans</h3>
        <div className="grid-scroll" role="region" aria-labelledby="compare" tabIndex={0}>
          <table className="plan-grid">
            <thead>
              <tr><th scope="col"><span className="sr">Feature</span></th>{PLANS.map((p) => <th scope="col" key={p.key}>{p.name}</th>)}</tr>
            </thead>
            {GRID.map(({ group, rows }) => (
              <tbody key={group}>
                <tr className="grid-group"><th scope="rowgroup" colSpan={4}><span>{group}</span></th></tr>
                {rows.map(([label, cells]) => (
                  <tr key={label}><th scope="row">{label === GUIDE ? <a href="/blog/client-voice-profile-template">{label}</a> : label}</th>{cells.map((c, i) => <td key={PLANS[i].key}>{c}</td>)}</tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <h3 className="grid-title">Pricing questions</h3>
        <div className="price-faq">
          {PRICING_FAQS.map(({ q, a }) => (
            <details key={q}>
              <summary data-umami-event="faq_click" data-umami-event-question={q}>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <p className="fine price-more">Something else? <a href={EMAIL_URL} {...track("email_click", "pricing")}>Email us</a> or <a href={PRICING_WHATSAPP_URL} {...track("whatsapp_click", "pricing")}>message us on WhatsApp</a>.</p>
      </div>
    </section>
  );
}
