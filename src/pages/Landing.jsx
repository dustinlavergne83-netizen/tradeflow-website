import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BRAND = {
  blue: "#0b3ea8",
  darkBlue: "#092d7e",
  orange: "#fc6b04",
  gray: "#f8fafc",
  textDark: "#111827",
  textMid: "#374151",
  textLight: "#6b7280",
};

const CONTACT_EMAIL = "info@tradeflowllc.com";

const APP_URL = import.meta.env.VITE_APP_URL || "https://app.tradeflowllc.com";

// Screens and videos in /public/media are recorded from the real web app with
// the Acme Plumbing sample company (made-up customers and crew).
const M = (f) => `/media/${f}`;

// ─── Small pieces ────────────────────────────────────────────────────────────
function TFLogo({ size = 40 }) {
  return (
    <div style={{
      width: size, height: size, background: BRAND.orange, borderRadius: size * 0.18,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 900, fontSize: size * 0.42, color: "#fff", fontStyle: "italic", letterSpacing: -1, flexShrink: 0,
    }}>
      TF
    </div>
  );
}

function Eyebrow({ children, light }) {
  return (
    <span style={{
      display: "inline-block",
      backgroundColor: light ? "rgba(252,107,4,0.18)" : "rgba(11,62,168,0.08)",
      color: light ? BRAND.orange : BRAND.blue,
      border: light ? "1px solid rgba(252,107,4,0.45)" : "none",
      padding: "5px 16px", borderRadius: 20, fontSize: 12, fontWeight: 800, letterSpacing: 1,
      textTransform: "uppercase", marginBottom: 14,
    }}>
      {children}
    </span>
  );
}

function BrowserFrame({ src, alt, url }) {
  return (
    <div style={{ background: "#1e293b", borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 70px rgba(15,23,42,0.28)" }}>
      <div style={{ background: "#334155", padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#ef4444", "#f59e0b", "#22c55e"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
        </div>
        <div style={{ flex: 1, background: "#1e293b", borderRadius: 6, padding: "4px 12px", fontSize: 11, color: "#94a3b8", fontFamily: "monospace", textAlign: "center", overflow: "hidden", whiteSpace: "nowrap" }}>
          {url}
        </div>
      </div>
      <img src={src} alt={alt} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
    </div>
  );
}

function Phone({ src, alt, width = 220 }) {
  return (
    <div style={{ width, borderRadius: width * 0.16, background: "#0f172a", padding: width * 0.04, boxShadow: "0 24px 60px rgba(15,23,42,0.4)" }}>
      <img src={src} alt={alt} loading="lazy" style={{ display: "block", width: "100%", borderRadius: width * 0.12 }} />
    </div>
  );
}

function Tablet({ src, alt }) {
  return (
    <div style={{ background: "#0f172a", borderRadius: 30, padding: 14, boxShadow: "0 30px 80px rgba(15,23,42,0.35)" }}>
      <img src={src} alt={alt} loading="lazy" style={{ display: "block", width: "100%", height: "auto", borderRadius: 16 }} />
    </div>
  );
}

function CheckList({ items }) {
  return (
    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, margin: "22px 0 0" }}>
      {items.map(([title, desc]) => (
        <li key={title} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: "50%", background: "rgba(11,62,168,0.1)", color: BRAND.blue, fontWeight: 900, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>✓</span>
          <span style={{ fontSize: 15, color: BRAND.textMid, lineHeight: 1.6 }}>
            <strong style={{ color: BRAND.textDark }}>{title}</strong> {desc}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ─── Content ─────────────────────────────────────────────────────────────────
const products = [
  {
    id: "timeclock",
    icon: "⏱️",
    eyebrow: "Timeclock",
    title: "Know who's working, where, and on which job.",
    desc: "Your crew clocks in from the TradeFlow app on their phone. You see it live, and timesheets and payroll add themselves up.",
    bullets: [
      ["GPS clock-in.", "Every punch records where it happened, and the GPS page shows who is on the clock right now."],
      ["Hours by job.", "Employees pick the project when they clock in, so you know what each job really costs in labor."],
      ["Timesheets that build themselves.", "Search by employee or job, fix a missed punch, and export to CSV."],
      ["Payroll export.", "Regular and overtime hours for the pay period, ready for Gusto, QuickBooks, ADP or Paychex."],
    ],
    tabs: [
      { label: "Timesheets", img: "shot-timesheets.jpg", url: "app.tradeflowllc.com/timesheets" },
      { label: "GPS", img: "shot-gps.jpg", url: "app.tradeflowllc.com/gps" },
      { label: "Payroll", img: "shot-payroll.jpg", url: "app.tradeflowllc.com/payroll" },
      { label: "Dashboard", img: "shot-dashboard.jpg", url: "app.tradeflowllc.com/dashboard" },
    ],
    phone: "phone-6.jpg",
  },
  {
    id: "estimates",
    icon: "📝",
    eyebrow: "Estimates",
    title: "Send a proposal from the job site. Get it signed the same day.",
    desc: "Build the estimate line by line, then email or text it. Your customer opens the link on any phone, signs with a finger, and accepts. No app or login for them.",
    bullets: [
      ["Fast to build.", "Customer, job, lines and tax. TradeFlow does the math and keeps your terms and warranty on every proposal."],
      ["Email or text the proposal.", "One link your customer can read, print or save as a PDF."],
      ["Signed online.", "They accept and sign right on the link. You see when it was opened and who signed."],
      ["Change orders.", "Extra work gets its own change order that the customer signs the same way."],
    ],
    tabs: [
      { label: "Customer's view", img: "shot-proposal.jpg", url: "app.tradeflowllc.com/view/…" },
      { label: "Estimate", img: "shot-estimate.jpg", url: "app.tradeflowllc.com/estimates/1006" },
    ],
  },
  {
    id: "invoices",
    icon: "🧾",
    eyebrow: "Invoices & progress billing",
    title: "Turn signed work into invoices, and bill big jobs in draws.",
    desc: "Small job? Invoice the whole estimate in one click. Bigger job? Bill it in draws from the project, by percent complete, and TradeFlow tracks what's left on every line.",
    bullets: [
      ["Invoice in full.", "One click turns an accepted estimate into an invoice."],
      ["Progress billing.", "Bill draws from inside the project. Deposits once the estimate is accepted, credited back on later draws."],
      ["Projects that add up.", "Contract, invoiced, paid, balance due and left to bill, plus crew hours on the job."],
      ["Know what you're owed.", "Record payments and see outstanding and overdue invoices on the dashboard."],
    ],
    tabs: [
      { label: "Progress billing", img: "shot-progress.jpg", url: "app.tradeflowllc.com/estimates/1003/bill" },
      { label: "Project", img: "shot-project.jpg", url: "app.tradeflowllc.com/jobs/sunrise-apartments" },
      { label: "Invoices", img: "shot-invoices.jpg", url: "app.tradeflowllc.com/invoices" },
    ],
  },
];

// iPad screens come from the TradeFlow iOS app's office layout, run with the same sample company.
const ipadTabs = [
  { label: "Dashboard", img: "ipad-dash.jpg" },
  { label: "Estimate", img: "ipad-est-edit.jpg" },
  { label: "Invoices", img: "ipad-inv-list.jpg" },
  { label: "Payroll", img: "ipad-payroll.jpg" },
  { label: "Projects", img: "ipad-projects.jpg" },
];

const devices = [
  { icon: "📱", name: "Phone", who: "For the crew", desc: "Clock in and out, pick the job, see their own hours. Supervisors also get Crew Clock." },
  { icon: "📲", name: "iPad", who: "For the office, anywhere", desc: "The same sidebar and pages as the web portal. Build and send estimates and invoices, run payroll, check the crew.", highlight: true },
  { icon: "💻", name: "Web", who: "For the desk", desc: "Everything, from any browser at app.tradeflowllc.com." },
];

const videos = [
  { key: "timeclock", label: "Timeclock", length: "1 min", src: "timeclock.mp4", poster: "timeclock-poster.jpg", desc: "Clock in from the phone, see the crew live, then timesheets and payroll export." },
  { key: "estimates", label: "Estimates", length: "1 min 30 sec", src: "estimates.mp4", poster: "estimates-poster.jpg", desc: "Build an estimate, email the proposal, and watch the customer sign and accept it." },
  { key: "invoices", label: "Invoices & progress billing", length: "1 min 10 sec", src: "invoices.mp4", poster: "invoices-poster.jpg", desc: "Bill a draw from the project, send the invoice, and record the payment." },
];

const plans = [
  {
    key: "timeclock", name: "Timeclock", price: 49, icon: "⏱️",
    blurb: "Track your crew's time",
    items: ["GPS clock-in on every punch", "Hours by job and project", "Live dashboard and GPS page", "Weekly timesheets, CSV export", "Payroll export with overtime", "iPhone and Android app for your crew", "Unlimited employees"],
  },
  {
    key: "both", name: "Timeclock + Estimates & Invoices", price: 88, icon: "⚡", popular: true,
    blurb: "Run the whole job in one place",
    items: ["Everything in Timeclock", "Everything in Estimates & Invoices", "Crew hours and billing on the same project", "Save $10 a month"],
  },
  {
    key: "estimates_invoices", name: "Estimates & Invoices", price: 49, icon: "📝",
    blurb: "Win the work and get paid",
    items: ["Proposals by email or text", "Customers sign and accept online", "Change orders", "Invoice in full with one click", "Progress billing and deposits", "Record payments, see what's overdue", "Projects with contract and billing totals"],
  },
];

const steps = [
  { num: "01", icon: "✍️", title: "Sign up in minutes", desc: "Create your company, pick Timeclock, Estimates & Invoices, or both. No setup fees, no contracts." },
  { num: "02", icon: "👷", title: "Add your crew and customers", desc: "Invite employees by email to get the app. Add customers as you write your first estimate." },
  { num: "03", icon: "🚀", title: "Run your jobs", desc: "Crew clocks in, proposals go out, signed work turns into invoices. You see it all from one dashboard." },
];

const trades = [
  { icon: "⚡", name: "Electrical" }, { icon: "🔧", name: "Plumbing" }, { icon: "❄️", name: "HVAC" }, { icon: "🏠", name: "Roofing" },
  { icon: "🪟", name: "Windows & Doors" }, { icon: "🏗️", name: "General Contractors" }, { icon: "🎨", name: "Painting" }, { icon: "🔩", name: "Mechanical" },
];

const faqs = [
  ["Can I buy just one part?", "Yes. Timeclock is $49 a month and Estimates & Invoices is $49 a month on their own. Both together are $88 a month. You can add the other one anytime from Billing."],
  ["Is it really unlimited employees?", "Yes. One flat monthly price no matter how many people are on your crew."],
  ["Do my customers need an app or an account?", "No. They get a link by email or text, and they can read, sign and accept the proposal or view the invoice on any phone or computer."],
  ["What does the crew use?", "The free TradeFlow app for iPhone and Android. They clock in, pick the job, and see their own hours."],
  ["Does it work on an iPad?", "Yes, and it's more than the phone app. On an iPad, owners and office admins get the full office layout with the same sidebar and pages as the web portal, so you can build estimates, send invoices and run payroll from it."],
  ["Can I bring my existing customers, estimates and invoices?", `Yes. Send us an export from QuickBooks, your current app or a spreadsheet at ${CONTACT_EMAIL}, and we'll import your customers, open estimates and invoices into your account.`],
  ["What happens after the free trial?", "Nothing is charged today. Your card is billed the plan's flat monthly price when the 14-day trial ends, and you can cancel anytime before then."],
];

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState({ timeclock: 0, estimates: 0, invoices: 0 });
  const [video, setVideo] = useState(0);
  const [ipadTab, setIpadTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  function scrollTo(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
  const goPlan = (key) => navigate(key ? `/get-started?plan=${key}` : "/get-started");
  const navItems = [["timeclock", "Timeclock"], ["estimates", "Estimates"], ["invoices", "Invoices"], ["ipad", "iPad"], ["videos", "Videos"], ["pricing", "Pricing"], ["contact", "Contact"]];
  const v = videos[video];

  const orangeBtn = {
    background: BRAND.orange, color: "#fff", border: "none", borderRadius: 12, fontWeight: 900, cursor: "pointer",
    boxShadow: "0 4px 24px rgba(252,107,4,0.45)",
  };
  const ghostBtn = {
    background: "rgba(255,255,255,0.12)", color: "#fff", border: "2px solid rgba(255,255,255,0.35)", borderRadius: 12, fontWeight: 700, cursor: "pointer",
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", color: BRAND.textDark, overflowX: "hidden" }}>

      {/* ═══ NAV ═══ */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, backgroundColor: BRAND.blue, boxShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <TFLogo size={38} />
            <div>
              <div style={{ color: BRAND.orange, fontSize: 20, fontWeight: 900, fontStyle: "italic", lineHeight: 1 }}>TradeFlow</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Built For The Trades</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: "8px 12px", borderRadius: 6 }}>
                {label}
              </button>
            ))}
            <button onClick={() => window.location.assign(`${APP_URL}/login`)} style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", padding: "9px 20px", borderRadius: 8, marginLeft: 8 }}>
              Sign In
            </button>
            <button onClick={() => goPlan()} style={{ ...orangeBtn, fontSize: 14, fontWeight: 800, padding: "9px 22px", borderRadius: 8, marginLeft: 8 }}>
              Start Free Trial →
            </button>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 26, cursor: "pointer" }} className="hamburger" aria-label="Menu">
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div style={{ backgroundColor: BRAND.darkBlue, padding: "12px 24px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navItems.map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.85)", fontSize: 16, fontWeight: 600, cursor: "pointer", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "left" }}>
                {label}
              </button>
            ))}
            <button onClick={() => window.location.assign(`${APP_URL}/login`)} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", padding: "12px", borderRadius: 8, marginTop: 10 }}>
              Sign In
            </button>
            <button onClick={() => goPlan()} style={{ ...orangeBtn, fontSize: 15, fontWeight: 800, padding: "13px", borderRadius: 8, marginTop: 8 }}>
              Start Free Trial →
            </button>
          </div>
        )}
      </nav>

      {/* ═══ HERO ═══ */}
      <section style={{
        background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 55%, #1a5fc7 100%)`,
        position: "relative", overflow: "hidden", padding: "72px 24px 80px",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 75% 40%, rgba(252,107,4,0.18) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div className="hero-grid" style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 56, alignItems: "center" }}>
          <div>
            <Eyebrow light>⚡ Built for trade contractors</Eyebrow>
            <h1 style={{ fontSize: "clamp(34px, 5vw, 56px)", fontWeight: 900, color: "#fff", margin: "0 0 20px 0", lineHeight: 1.08 }}>
              Clock in. Send the estimate.<br />
              <span style={{ color: BRAND.orange }}>Get paid.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.82)", lineHeight: 1.7, margin: "0 0 26px", maxWidth: 540 }}>
              TradeFlow tracks your crew's time with GPS, sends proposals your customers sign from their phone, and turns signed work into invoices and progress draws. One app, built for the trades.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
              {["⏱️ GPS timeclock", "📝 Estimates signed online", "🧾 Invoices & progress billing", "📱 iPhone, iPad & Android"].map((item) => (
                <span key={item} style={{ backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>
                  {item}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 22 }}>
              <button onClick={() => goPlan()} style={{ ...orangeBtn, padding: "16px 36px", fontSize: 17 }}>Start Free Trial →</button>
              <button onClick={() => scrollTo("videos")} style={{ ...ghostBtn, padding: "16px 30px", fontSize: 17 }}>▶ Watch how it works</button>
            </div>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, fontWeight: 600 }}>
              14-day free trial · $0 today · Unlimited employees · Cancel anytime
            </p>
          </div>

          <div style={{ position: "relative", paddingBottom: 40 }}>
            <BrowserFrame src={M("shot-dashboard.jpg")} alt="TradeFlow dashboard with money owed, estimates waiting and crew on the clock" url="app.tradeflowllc.com/dashboard" />
            <div className="hero-phone" style={{ position: "absolute", right: -18, bottom: -10 }}>
              <Phone src={M("phone-6.jpg")} alt="TradeFlow app time clock screen" width={160} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRADES STRIP ═══ */}
      <section style={{ backgroundColor: "#f1f5f9", padding: "26px 24px", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ textAlign: "center", fontSize: 13, fontWeight: 700, color: BRAND.textLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
            Made for every trade
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {trades.map((t) => (
              <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: 24, padding: "7px 16px", fontSize: 14, fontWeight: 600, color: BRAND.textMid }}>
                <span>{t.icon}</span> {t.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ONE APP, THREE JOBS ═══ */}
      <section style={{ padding: "90px 24px 30px", backgroundColor: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <Eyebrow>Everything in one place</Eyebrow>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 14px 0" }}>From the first clock-in to the last payment</h2>
          <p style={{ fontSize: 17, color: BRAND.textLight, maxWidth: 620, margin: "0 auto 44px", lineHeight: 1.7 }}>
            Use the timeclock, estimates and invoices, or both. Everything lands on the same project, so labor and billing finally line up.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {products.map((p) => (
              <button key={p.id} onClick={() => scrollTo(p.id)} style={{
                textAlign: "left", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 18, padding: "26px 26px 28px",
                boxShadow: "0 2px 16px rgba(0,0,0,0.05)", cursor: "pointer", font: "inherit", color: "inherit",
              }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(11,62,168,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 16 }}>{p.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.orange, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{p.eyebrow}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.textDark, lineHeight: 1.35, marginBottom: 10 }}>{p.title}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.blue }}>See how →</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRODUCT SECTIONS ═══ */}
      {products.map((p, idx) => {
        const active = p.tabs[tab[p.id]];
        const flip = idx % 2 === 1;
        return (
          <section key={p.id} id={p.id} style={{ padding: "80px 24px", backgroundColor: idx % 2 === 0 ? BRAND.gray : "#fff", scrollMarginTop: 64 }}>
            <div className={`feature-grid ${flip ? "flip" : ""}`} style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "center" }}>
              <div className="feature-copy">
                <Eyebrow>{p.icon} {p.eyebrow}</Eyebrow>
                <h2 style={{ fontSize: "clamp(26px, 3.4vw, 38px)", fontWeight: 900, margin: "0 0 14px 0", lineHeight: 1.15 }}>{p.title}</h2>
                <p style={{ fontSize: 16, color: BRAND.textLight, lineHeight: 1.75, margin: 0 }}>{p.desc}</p>
                <CheckList items={p.bullets} />
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                  <button onClick={() => { setVideo(videos.findIndex((x) => x.key === p.id)); scrollTo("videos"); }} style={{ background: "#fff", color: BRAND.blue, border: `2px solid ${BRAND.blue}`, borderRadius: 10, padding: "11px 20px", fontSize: 15, fontWeight: 800, cursor: "pointer" }}>
                    ▶ Watch the video
                  </button>
                  <button onClick={() => goPlan(p.id === "timeclock" ? "timeclock" : "estimates_invoices")} style={{ ...orangeBtn, borderRadius: 10, padding: "11px 20px", fontSize: 15 }}>
                    Try it free →
                  </button>
                </div>
              </div>

              <div className="feature-media">
                {p.tabs.length > 1 && (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                    {p.tabs.map((t, i) => (
                      <button key={t.label} onClick={() => setTab({ ...tab, [p.id]: i })} style={{
                        padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "2px solid",
                        borderColor: tab[p.id] === i ? BRAND.blue : "#e2e8f0",
                        background: tab[p.id] === i ? BRAND.blue : "#fff",
                        color: tab[p.id] === i ? "#fff" : BRAND.textMid,
                      }}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                )}
                <div style={{ position: "relative" }}>
                  <BrowserFrame src={M(active.img)} alt={`TradeFlow ${active.label} screen`} url={active.url} />
                  {p.phone && (
                    <div className="hero-phone" style={{ position: "absolute", left: -26, bottom: -30 }}>
                      <Phone src={M(p.phone)} alt="TradeFlow app clock-in screen" width={130} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ═══ IPAD ═══ */}
      <section id="ipad" style={{ padding: "90px 24px", backgroundColor: "#fff", scrollMarginTop: 64 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Eyebrow>📲 TradeFlow on iPad</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 14px 0", lineHeight: 1.15 }}>Not a bigger phone app. Your whole office.</h2>
            <p style={{ fontSize: 17, color: BRAND.textLight, maxWidth: 680, margin: "0 auto", lineHeight: 1.7 }}>
              On an iPad, an owner or office admin gets the full office layout: the same sidebar, dashboard and pages as the web portal, built for the screen and your finger. Take it to the kitchen table, the truck or the customer's driveway.
            </p>
          </div>

          <div className="feature-grid" style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 56, alignItems: "center" }}>
            <div className="feature-copy">
              <CheckList items={[
                ["Same dashboard as the web.", "Money owed, overdue invoices, estimates waiting on customers, and who is on the clock right now."],
                ["Build estimates and invoices.", "Customer, job, lines, tax, scope and terms, then Email or Text the proposal for the customer to sign."],
                ["Run the office.", "Projects, customers, employees, timesheets, payroll and GPS, all in the sidebar."],
                ["One account, every device.", "Change something on the iPad and it's already there on the web and on the crew's phones."],
              ]} />
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                <button onClick={() => goPlan()} style={{ ...orangeBtn, borderRadius: 10, padding: "11px 20px", fontSize: 15 }}>Try it free →</button>
              </div>
            </div>

            <div className="feature-media">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                {ipadTabs.map((t, i) => (
                  <button key={t.label} onClick={() => setIpadTab(i)} style={{
                    padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", border: "2px solid",
                    borderColor: ipadTab === i ? BRAND.blue : "#e2e8f0",
                    background: ipadTab === i ? BRAND.blue : "#fff",
                    color: ipadTab === i ? "#fff" : BRAND.textMid,
                  }}>
                    {t.label}
                  </button>
                ))}
              </div>
              <Tablet src={M(ipadTabs[ipadTab].img)} alt={`TradeFlow iPad ${ipadTabs[ipadTab].label} screen`} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginTop: 64 }}>
            {devices.map((d) => (
              <div key={d.name} style={{
                borderRadius: 16, padding: "22px 22px 24px",
                border: d.highlight ? `2px solid ${BRAND.blue}` : "1px solid #e5e7eb",
                background: d.highlight ? "rgba(11,62,168,0.04)" : "#fff",
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{d.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: BRAND.textDark }}>{d.name}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.orange, textTransform: "uppercase", letterSpacing: 1, margin: "4px 0 10px" }}>{d.who}</div>
                <div style={{ fontSize: 14, color: BRAND.textMid, lineHeight: 1.6 }}>{d.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ VIDEOS ═══ */}
      <section id="videos" style={{ padding: "90px 24px", background: `linear-gradient(180deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`, scrollMarginTop: 64 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <Eyebrow light>See it in action</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 12px 0", color: "#fff" }}>Short videos. Real screens.</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
              Each one is about a minute, narrated, and walks through the real app with a sample plumbing company. Turn your sound on.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 22 }}>
            {videos.map((x, i) => (
              <button key={x.key} onClick={() => setVideo(i)} style={{
                padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 800, cursor: "pointer",
                border: "2px solid", borderColor: video === i ? BRAND.orange : "rgba(255,255,255,0.3)",
                background: video === i ? BRAND.orange : "rgba(255,255,255,0.08)", color: "#fff",
              }}>
                {x.label} <span style={{ fontWeight: 600, opacity: 0.8 }}>· {x.length}</span>
              </button>
            ))}
          </div>

          <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.4)", background: "#000", aspectRatio: "16 / 9" }}>
            <video key={v.key} controls playsInline preload="metadata" poster={M(v.poster)} style={{ display: "block", width: "100%", height: "100%" }}>
              <source src={M(v.src)} type="video/mp4" />
              Your browser can't play this video.
            </video>
          </div>
          <p style={{ textAlign: "center", color: "rgba(255,255,255,0.8)", fontSize: 15, marginTop: 16 }}>{v.desc}</p>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how-it-works" style={{ padding: "90px 24px", backgroundColor: BRAND.gray }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <Eyebrow>How it works</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 14px 0" }}>Up and running in 3 steps</h2>
            <p style={{ fontSize: 17, color: BRAND.textLight, maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
              No IT department required. If you can send a text, you can set up TradeFlow.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
            {steps.map((step) => (
              <div key={step.num} style={{ textAlign: "center" }}>
                <div style={{ width: 84, height: 84, borderRadius: "50%", backgroundColor: BRAND.blue, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", fontSize: 34, boxShadow: "0 4px 20px rgba(11,62,168,0.3)" }}>
                  {step.icon}
                </div>
                <div style={{ display: "inline-block", backgroundColor: BRAND.orange, color: "#fff", fontSize: 11, fontWeight: 900, padding: "3px 12px", borderRadius: 20, marginBottom: 12, letterSpacing: 1 }}>
                  STEP {step.num}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 10px 0" }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: BRAND.textLight, lineHeight: 1.7, maxWidth: 290, margin: "0 auto" }}>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Bring your data: TradeFlow imports it for the customer (no self-serve importer for these yet). */}
          <div id="import" className="import-card" style={{ marginTop: 64, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 20, padding: "34px 34px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 36, alignItems: "center", scrollMarginTop: 80 }}>
            <div>
              <Eyebrow>📦 Switching is easy</Eyebrow>
              <h3 style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900, margin: "0 0 12px 0", lineHeight: 1.2 }}>Bring your customers, estimates and invoices with you.</h3>
              <p style={{ fontSize: 16, color: BRAND.textLight, lineHeight: 1.7, margin: 0 }}>
                Coming from QuickBooks, another app or a spreadsheet? Send us an export of your customer list, open estimates and invoices, and we'll import them into your TradeFlow account, so you don't start from scratch.
              </p>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Importing my data into TradeFlow")}`} style={{ ...orangeBtn, display: "inline-block", textDecoration: "none", borderRadius: 10, padding: "12px 24px", fontSize: 15, marginTop: 22 }}>
                Ask about importing →
              </a>
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[["👥", "Customers", "Names, contacts, phone, email and addresses"], ["📝", "Estimates", "Open proposals and their line items"], ["🧾", "Invoices", "Open and paid invoices, with what's still owed"]].map(([icon, title, desc]) => (
                <li key={title} style={{ display: "flex", gap: 14, alignItems: "center", background: BRAND.gray, borderRadius: 14, padding: "12px 16px" }}>
                  <span style={{ fontSize: 22 }}>{icon}</span>
                  <span style={{ fontSize: 14, color: BRAND.textMid, lineHeight: 1.5 }}><strong style={{ color: BRAND.textDark }}>{title}</strong><br />{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      {/* Prices: keep in step with PLANS in GetStarted.jsx and web/supabase/functions/_shared/pricing.ts in tradeflow-public. */}
      <section id="pricing" style={{ padding: "90px 24px", backgroundColor: "#fff", scrollMarginTop: 64 }}>
        <div style={{ maxWidth: 1150, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <Eyebrow>Pricing</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, margin: "0 0 14px 0" }}>Simple, flat pricing. Unlimited employees.</h2>
            <p style={{ fontSize: 17, color: BRAND.textLight, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              Pick what you need now and add the rest anytime. Every plan starts with a 14-day free trial.
            </p>
          </div>

          <div className="price-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, alignItems: "stretch" }}>
            {plans.map((p) => (
              <div key={p.key} style={{
                position: "relative", borderRadius: 22, padding: "34px 28px 30px", display: "flex", flexDirection: "column",
                border: p.popular ? `3px solid ${BRAND.orange}` : "1px solid #e5e7eb",
                boxShadow: p.popular ? "0 12px 44px rgba(252,107,4,0.18)" : "0 4px 20px rgba(0,0,0,0.05)",
                background: "#fff",
              }}>
                {p.popular && (
                  <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: BRAND.orange, color: "#fff", fontSize: 12, fontWeight: 900, letterSpacing: 1, padding: "5px 16px", borderRadius: 20, whiteSpace: "nowrap" }}>
                    BEST VALUE
                  </div>
                )}
                <div style={{ fontSize: 34, marginBottom: 6 }}>{p.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 900, margin: "0 0 4px" }}>{p.name}</h3>
                <p style={{ fontSize: 14, color: BRAND.textLight, margin: "0 0 18px" }}>{p.blurb}</p>
                <div style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 52, fontWeight: 900, color: BRAND.blue }}>${p.price}</span>
                  <span style={{ fontSize: 17, color: BRAND.textLight, fontWeight: 600 }}>/month</span>
                </div>
                <p style={{ fontSize: 13, color: BRAND.orange, fontWeight: 800, margin: "0 0 20px" }}>Unlimited employees · one flat price</p>
                <div style={{ flex: 1 }}>
                  {p.items.map((item, i) => (
                    <div key={item} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < p.items.length - 1 ? "1px solid #f1f5f9" : "none", fontSize: 14, fontWeight: 600, color: BRAND.textMid }}>
                      <span style={{ color: "#16a34a" }}>✓</span> {item}
                    </div>
                  ))}
                </div>
                <button onClick={() => goPlan(p.key)} style={{
                  marginTop: 24, width: "100%", padding: "14px", borderRadius: 12, fontSize: 16, fontWeight: 900, cursor: "pointer",
                  ...(p.popular ? { ...orangeBtn } : { background: "#fff", color: BRAND.blue, border: `2px solid ${BRAND.blue}` }),
                }}>
                  Start free trial →
                </button>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 14, color: BRAND.textLight, marginTop: 22 }}>
            Already on Timeclock? Add Estimates &amp; Invoices for $39/mo. 14-day free trial · $0 today · Cancel anytime.
          </p>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section style={{ padding: "80px 24px", backgroundColor: BRAND.gray }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <Eyebrow>Questions</Eyebrow>
            <h2 style={{ fontSize: "clamp(26px, 3.6vw, 38px)", fontWeight: 900 }}>Good to know</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map(([q, a], i) => (
              <div key={q} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, overflow: "hidden" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} style={{
                  width: "100%", textAlign: "left", background: "none", border: "none", padding: "18px 22px", fontSize: 16, fontWeight: 800,
                  color: BRAND.textDark, cursor: "pointer", display: "flex", justifyContent: "space-between", gap: 16,
                }}>
                  {q} <span style={{ color: BRAND.blue }}>{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <p style={{ padding: "0 22px 18px", fontSize: 15, color: BRAND.textMid, lineHeight: 1.7 }}>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" style={{ padding: "80px 24px", backgroundColor: "#fff", scrollMarginTop: 64 }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <Eyebrow>✉️ Contact us</Eyebrow>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, margin: "0 0 14px 0" }}>Questions? Talk to a real person.</h2>
          <p style={{ fontSize: 17, color: BRAND.textLight, lineHeight: 1.7, margin: "0 auto 30px", maxWidth: 580 }}>
            Want a walkthrough, help getting your crew set up, or to ask whether TradeFlow fits your trade? Send us an email and we'll get back to you.
          </p>
          <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 14, background: BRAND.gray, border: "1px solid #e5e7eb", borderRadius: 18, padding: "28px 36px", maxWidth: "100%" }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: BRAND.textLight, textTransform: "uppercase", letterSpacing: 1 }}>Email</div>
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 900, color: BRAND.blue, textDecoration: "none", wordBreak: "break-all" }}>
              {CONTACT_EMAIL}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Question about TradeFlow")}`} style={{ ...orangeBtn, display: "inline-block", textDecoration: "none", borderRadius: 10, padding: "12px 26px", fontSize: 15 }}>
              Email us →
            </a>
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section style={{ padding: "90px 24px", background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`, textAlign: "center" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}><TFLogo size={64} /></div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, color: "#fff", margin: "0 0 16px 0" }}>
            Spend less time on paperwork and more time on the job.
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.75)", marginBottom: 36, lineHeight: 1.7 }}>
            Track time, send estimates, and get paid, all from one app built for trade contractors.
          </p>
          <button onClick={() => goPlan()} style={{ ...orangeBtn, padding: "17px 48px", fontSize: 18 }}>Create Your Free Account →</button>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginTop: 20 }}>14-day free trial · No contract · Cancel anytime</p>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ backgroundColor: "#060c1a", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 24, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <TFLogo size={44} />
            <div>
              <div style={{ color: BRAND.orange, fontSize: 22, fontWeight: 900, fontStyle: "italic" }}>TradeFlow</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>Built For The Trades</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              ...navItems.map(([id, label]) => [label, () => scrollTo(id)]),
              ["Get Started", () => goPlan()],
              ["Sign In", () => window.location.assign(`${APP_URL}/login`)],
            ].map(([label, action]) => (
              <button key={label} onClick={action} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: 0 }}>
                {label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
            {[["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Delete Account", "/data-deletion"]].map(([label, path]) => (
              <button key={label} onClick={() => navigate(path)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 600, cursor: "pointer", padding: 0 }}>
                {label}
              </button>
            ))}
          </div>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>{CONTACT_EMAIL}</a>
            <br /><br />
            © {new Date().getFullYear()} TradeFlow LLC · tradeflowllc.com
            <br />
            <span style={{ fontSize: 11 }}>Timeclock, estimates and invoices for trade contractors.</span>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid, .feature-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .price-grid { grid-template-columns: 1fr !important; max-width: 460px; margin: 0 auto; }
          .import-card { grid-template-columns: 1fr !important; padding: 26px 22px !important; gap: 24px !important; }
        }
        @media (min-width: 961px) {
          .feature-grid.flip .feature-copy { order: 2; }
          .feature-grid.flip .feature-media { order: 1; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
          .hero-phone { display: none; }
        }
      `}</style>
    </div>
  );
}
