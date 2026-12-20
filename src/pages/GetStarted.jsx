import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const BRAND = {
  blue: "#0b3ea8",
  darkBlue: "#092d7e",
  orange: "#fc6b04",
};

const APP_URL = import.meta.env.VITE_APP_URL || "https://app.tradeflowllc.com";
// TradeFlow on the App Store (App Store Connect app id 6819040835). Android is an
// APK download from the web portal's /download page until Google Play is ready.
const APP_STORE_URL = "https://apps.apple.com/app/id6819040835";
const ANDROID_DOWNLOAD_URL = `${APP_URL}/download`;
const UA = typeof navigator !== "undefined" ? navigator.userAgent : "";
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && typeof navigator !== "undefined" && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/i.test(UA);
const CLOVER_PUBLIC_KEY = import.meta.env.VITE_CLOVER_PUBLIC_KEY || "";

// Plans and prices. Keep in step with web/supabase/functions/_shared/pricing.ts
// in tradeflow-public (save-card-for-trial reads the plan key).
const PLANS = [
  { key: "timeclock", label: "Timeclock", price: 49, desc: "GPS clock-in, timesheets, payroll export" },
  { key: "estimates_invoices", label: "Estimates & Invoices", price: 49, desc: "Proposals customers sign online, deposits, invoices" },
  { key: "both", label: "Both", price: 88, desc: "Everything above, $10 off" },
];
function initialPlan() {
  const p = new URLSearchParams(window.location.search).get("plan");
  return PLANS.some(x => x.key === p) ? p : "timeclock";
}

const TRADE_TYPES = [
  "Electrical", "Plumbing", "HVAC", "Roofing", "Framing / Carpentry",
  "Painting", "Flooring", "Concrete / Masonry", "Landscaping",
  "Windows & Doors", "General Contractor", "Mechanical", "Other",
];

function TFLogo({ size = 36 }) {
  return (
    <div style={{
      width: size, height: size,
      background: BRAND.orange,
      borderRadius: size * 0.18,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 900, fontSize: size * 0.42,
      color: "#fff", fontStyle: "italic", letterSpacing: -1, flexShrink: 0,
    }}>
      TF
    </div>
  );
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);
}

export default function GetStarted() {
  const navigate = useNavigate();

  // ── Wizard state ──────────────────────────────────────────────────────────
  const [step, setStep] = useState(1);   // 1 = account info, 2 = payment, 3 = success
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── Account form ──────────────────────────────────────────────────────────
  const [form, setForm] = useState({
    companyName: "",
    slug: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    tradeType: "",
  });
  const [slugEdited, setSlugEdited] = useState(false);
  const [plan, setPlan] = useState(initialPlan);
  const planInfo = PLANS.find(x => x.key === plan) ?? PLANS[0];

  // ── Clover payment state ──────────────────────────────────────────────────
  const [sdkReady, setSdkReady] = useState(false);
  const [cloverObj, setCloverObj] = useState(null); // { instance }
  const [cardError, setCardError] = useState("");

  // ── Load Clover SDK when reaching step 2 ─────────────────────────────────
  useEffect(() => {
    if (step !== 2) return;
    if (window.Clover) { setSdkReady(true); return; }

    const existing = document.getElementById("clover-sdk");
    if (existing) return;

    const script = document.createElement("script");
    script.id = "clover-sdk";
    script.src = "https://checkout.clover.com/sdk.js";
    script.async = true;
    script.onload = () => setSdkReady(true);
    script.onerror = () => setError("Failed to load payment SDK. Please refresh and try again.");
    document.head.appendChild(script);
  }, [step]);

  // ── Mount Clover card element once SDK is ready ───────────────────────────
  useEffect(() => {
    if (!sdkReady || step !== 2) return;
    if (!CLOVER_PUBLIC_KEY) {
      setError("Payment system not configured. Please contact support.");
      return;
    }

    const tid = setTimeout(() => {
      if (cloverObj) return;
      try {
        // Four separate elements (CARD_NUMBER/DATE/CVV/POSTAL_CODE) instead
        // of one combined "CARD" element — this is the same pattern used by
        // the in-app CloverCardForm.tsx, which is confirmed (via DML
        // Electrical's live data) to return card.brand/card.last4 on
        // createToken(). The combined "CARD" element does not reliably
        // return those fields.
        const cloverInstance = new window.Clover(CLOVER_PUBLIC_KEY);
        const elements = cloverInstance.elements();
        elements.create("CARD_NUMBER").mount("#gs-card-number");
        elements.create("CARD_DATE").mount("#gs-card-date");
        elements.create("CARD_CVV").mount("#gs-card-cvv");
        elements.create("CARD_POSTAL_CODE").mount("#gs-card-postal");
        setCloverObj({ instance: cloverInstance });
      } catch (e) {
        console.error("Clover init error:", e);
        setError("Failed to initialize payment form. Please refresh and try again.");
      }
    }, 150);

    return () => clearTimeout(tid);
  }, [sdkReady, step]);

  // ── Form helpers ──────────────────────────────────────────────────────────
  function handleCompanyNameChange(e) {
    const name = e.target.value;
    const newSlug = slugEdited ? form.slug : slugify(name);
    setForm(f => ({ ...f, companyName: name, slug: newSlug }));
  }

  function handleSlugChange(e) {
    setSlugEdited(true);
    setForm(f => ({ ...f, slug: slugify(e.target.value) }));
  }

  function set(field) {
    return (e) => setForm(f => ({ ...f, [field]: e.target.value }));
  }

  // ── Step 1 → Step 2: validate account info ────────────────────────────────
  async function handleContinueToPayment(e) {
    e.preventDefault();
    setError("");

    if (!form.companyName.trim()) { setError("Company name is required."); return; }
    if (!form.slug.trim() || form.slug.length < 3) { setError("Portal URL must be at least 3 characters."); return; }
    if (!form.firstName.trim()) { setError("First name is required."); return; }
    if (!form.email.trim()) { setError("Email is required."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; }
    if (!form.tradeType) { setError("Please select your trade type."); return; }

    // Check slug availability early
    setLoading(true);
    try {
      const { data: existingCo } = await supabase
        .from("companies")
        .select("id")
        .eq("slug", form.slug)
        .maybeSingle();

      if (existingCo) {
        setError("That portal URL is already taken. Please choose a different one.");
        return;
      }
      // Check email not already in use
      setStep(2);
    } catch (err) {
      setError("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Step 2: tokenize card → edge function → create account ────────────────
  async function handleStartTrial(e) {
    e.preventDefault();
    setError("");
    setCardError("");

    if (!cloverObj) {
      setError("Payment form not ready. Please wait a moment and try again.");
      return;
    }

    setLoading(true);
    try {
      // 1. Tokenize card via Clover SDK.
      // isMultipayToken: true is required — without it, Clover issues a
      // single-use token that /v1/customers (card-on-file for later
      // recurring billing) rejects with a generic "Please provide a valid
      // source or token" error. Confirmed via Clover's own developer
      // community: https://community.clover.com/questions/34645
      const result = await cloverObj.instance.createToken({ isMultipayToken: true });

      if (result.errors && Object.keys(result.errors).length > 0) {
        const msgs = Object.values(result.errors).join(" · ");
        setCardError(msgs);
        setLoading(false);
        return;
      }

      // Extract token — Clover SDK returns token in different shapes
      const cardToken =
        result?.token?.token_value ||
        result?.token?.id ||
        result?.token;

      if (!cardToken) {
        setError("Card tokenization failed. Please check your card details and try again.");
        setLoading(false);
        return;
      }

      // Clover's ecommerce customer API does not return card brand/last4 on
      // the customer object, so the only place we can capture display info
      // is the tokenization result itself, here in the browser. Logged once
      // so the exact response shape is visible in prod if these ever come
      // back empty again.
      console.log("Clover createToken result:", JSON.stringify(result));
      const cardBrand = result?.card?.brand || result?.token?.card?.brand;
      const cardLast4 = result?.card?.last4 || result?.token?.card?.last4;

      // 2. Call Supabase Edge Function — creates account + stores card in Clover
      const { data, error: fnError } = await supabase.functions.invoke(
        "save-card-for-trial",
        {
          body: {
            cardToken,
            companyName: form.companyName.trim(),
            slug: form.slug,
            firstName: form.firstName.trim(),
            lastName: form.lastName.trim(),
            email: form.email.toLowerCase().trim(),
            password: form.password,
            phone: form.phone.trim() || null,
            tradeType: form.tradeType,
            plan,
            cardBrand,
            cardLast4,
          },
        }
      );

      if (fnError) {
        // supabase-js's FunctionsHttpError always carries the generic
        // message "Edge Function returned a non-2xx status code" — the
        // actual { success:false, error:"..." } body the function sent
        // back only lives on fnError.context (a Response object), and
        // must be parsed out explicitly or the real reason is hidden.
        let detail = "";
        try {
          const body = await fnError.context?.json?.();
          detail = body?.error || "";
        } catch (_) { /* context wasn't JSON — fall through to generic */ }
        throw new Error(detail || fnError.message || "Account creation failed.");
      }
      if (!data?.success) throw new Error(data?.error || "Account creation failed.");

      // 3. Sign in automatically so they have a session
      await supabase.auth.signInWithPassword({
        email: form.email.toLowerCase().trim(),
        password: form.password,
      });

      // 4. Show success — send them straight to the app's own login page
      // (not this marketing site's /signin) so the "Account created!"
      // welcome banner (Login.tsx's ?welcome=1 handling) actually fires.
      // The Supabase session created above lives on this site's origin and
      // does not carry over to app.tradeflowllc.com, so they still sign in
      // once more there — same as any returning user.
      setStep(3);
      // On a phone, stay on this screen so they can tap the app download.
      if (!IS_IOS && !IS_ANDROID) {
        setTimeout(() => {
          window.location.href = `${APP_URL}/login?welcome=1`;
        }, 8000);
      }

    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Shared styles
  // ─────────────────────────────────────────────────────────────────────────
  const inputStyle = {
    width: "100%", padding: "12px 14px",
    border: "1.5px solid #d1d5db", borderRadius: 10,
    fontSize: 15, color: "#111", outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s",
    WebkitAppearance: "none",
  };
  const labelStyle = {
    display: "block", fontSize: 13, fontWeight: 700,
    color: "#374151", marginBottom: 6,
  };
  const cloverFieldStyle = {
    border: "1.5px solid #d1d5db", borderRadius: 10,
    padding: "12px 14px", minHeight: 48,
    backgroundColor: "#fff", boxSizing: "border-box",
  };

  // ── STEP 3: Success ───────────────────────────────────────────────────────
  if (step === 3) {
    return (
      <div style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}>
        <div style={{
          backgroundColor: "#fff", borderRadius: 24,
          padding: "52px 40px", maxWidth: 520, width: "100%",
          textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#111", margin: "0 0 12px 0" }}>
            You're in! Free trial started.
          </h1>
          <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.7, margin: "0 0 24px 0" }}>
            Your 14-day free trial is active. {IS_IOS || IS_ANDROID ? "Get the app on this phone, or open your dashboard below." : "Taking you to your dashboard in a few seconds…"}
          </p>

          <div style={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
            <p style={{ fontSize: 14, color: "#1e3a8a", fontWeight: 800, margin: "0 0 4px 0" }}>📱 Get the TradeFlow app</p>
            <p style={{ fontSize: 13, color: "#1e40af", margin: "0 0 14px 0", lineHeight: 1.6 }}>
              Sign in with the same email and password. Your crew uses the same app.
            </p>
            <div style={{ display: "flex", flexDirection: IS_ANDROID ? "column-reverse" : "column", gap: 10 }}>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" style={{
                display: "block", padding: "13px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 800,
                background: IS_ANDROID ? "#fff" : "#111", color: IS_ANDROID ? "#111" : "#fff", border: "2px solid #111",
              }}>
                Download on the App Store (iPhone &amp; iPad)
              </a>
              <a href={ANDROID_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" style={{
                display: "block", padding: "13px", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 800,
                background: IS_ANDROID ? BRAND.blue : "#fff", color: IS_ANDROID ? "#fff" : BRAND.blue, border: `2px solid ${BRAND.blue}`,
              }}>
                🤖 Download for Android
              </a>
            </div>
          </div>

          <div style={{
            backgroundColor: "#f0fdf4", border: "2px solid #86efac",
            borderRadius: 14, padding: "18px 20px", marginBottom: 20,
          }}>
            <p style={{ fontSize: 13, color: "#166534", fontWeight: 700, margin: "0 0 4px 0" }}>
              ✅ Account created &amp; card saved
            </p>
            <p style={{ fontSize: 13, color: "#15803d", margin: 0 }}>
              Signed up as <strong>{form.email}</strong>
            </p>
          </div>

          <div style={{
            backgroundColor: "#fff7ed", border: "1px solid #fed7aa",
            borderRadius: 12, padding: "14px 18px", marginBottom: 24,
          }}>
            <p style={{ fontSize: 13, color: "#92400e", fontWeight: 700, margin: "0 0 4px 0" }}>
              💳 Billing info
            </p>
            <p style={{ fontSize: 13, color: "#b45309", margin: 0, lineHeight: 1.6 }}>
              No charge today. Your card will be billed <strong>${planInfo.price}/mo flat</strong> ({planInfo.label}) — any number of employees — when your 14-day trial ends.
            </p>
          </div>

          <a
            href={`${APP_URL}/login?welcome=1`}
            style={{
              display: "block", padding: "15px",
              background: BRAND.orange, color: "#fff",
              borderRadius: 12, fontSize: 16, fontWeight: 900,
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(252,107,4,0.4)",
            }}
          >
            Sign In to Your Dashboard →
          </a>
        </div>
      </div>
    );
  }

  // ── STEP 2: Payment ───────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <div style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`,
        display: "flex", flexDirection: "column",
      }}>
        {/* Nav */}
        <nav style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/")}>
            <TFLogo size={34} />
            <span style={{ color: BRAND.orange, fontSize: 18, fontWeight: 900, fontStyle: "italic" }}>TradeFlow</span>
          </div>
          <button
            onClick={() => { setStep(1); setError(""); setCloverObj(null); setSdkReady(false); }}
            style={{
              background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
              padding: "8px 20px", borderRadius: 8,
            }}
          >
            ← Back
          </button>
        </nav>

        {/* Progress steps */}
        <div style={{ display: "flex", justifyContent: "center", padding: "0 24px 24px", gap: 0 }}>
          <StepIndicator num={1} label="Your Info" active={false} done />
          <StepConnector done />
          <StepIndicator num={2} label="Payment" active done={false} />
        </div>

        {/* Card */}
        <div style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "0 24px 48px" }}>
          <div style={{
            backgroundColor: "#fff", borderRadius: 24,
            padding: "36px 32px", maxWidth: 520, width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>💳</div>
              <h1 style={{ fontSize: 22, fontWeight: 900, color: "#111", margin: "0 0 8px 0" }}>
                Start Your Free Trial
              </h1>
              <p style={{ fontSize: 14, color: "#6b7280", margin: 0, lineHeight: 1.6 }}>
                Enter your card to get started. <strong>No charge for 14 days.</strong>
              </p>
            </div>

            {/* Trial info banner */}
            <div style={{
              background: "#f0fdf4", border: "1.5px solid #86efac",
              borderRadius: 12, padding: "14px 16px", marginBottom: 24,
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "#374151", fontWeight: 600 }}>🆓 14-day free trial</span>
                  <span style={{ color: "#166534", fontWeight: 800 }}>$0.00 today</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "#374151", fontWeight: 600 }}>📅 After trial ends</span>
                  <span style={{ color: "#374151", fontWeight: 700 }}>{planInfo.label} · ${planInfo.price}/mo</span>
                </div>
                <div style={{ fontSize: 12, color: "#6b7280", paddingTop: 4, borderTop: "1px solid #d1fae5" }}>
                  Unlimited employees included · Cancel anytime
                </div>
              </div>
            </div>

            <form onSubmit={handleStartTrial} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Clover embedded card form — four separate elements (see
                  mount effect above for why, vs. one combined element) */}
              <div>
                <label style={labelStyle}>Card Number</label>
                <div id="gs-card-number" style={cloverFieldStyle} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div>
                    <label style={labelStyle}>Expiry</label>
                    <div id="gs-card-date" style={cloverFieldStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>CVV</label>
                    <div id="gs-card-cvv" style={cloverFieldStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Zip</label>
                    <div id="gs-card-postal" style={cloverFieldStyle} />
                  </div>
                </div>
                {!sdkReady && (
                  <p style={{ fontSize: 12, color: "#9ca3af", margin: "6px 0 0", textAlign: "center" }}>
                    ⏳ Loading secure payment form…
                  </p>
                )}
                {cardError && (
                  <p style={{ fontSize: 13, color: "#dc2626", margin: "6px 0 0", fontWeight: 600 }}>
                    ⚠️ {cardError}
                  </p>
                )}
              </div>

              {/* Trust badges */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 16, flexWrap: "wrap",
                fontSize: 12, color: "#9ca3af", fontWeight: 600,
              }}>
                <span>🔒 256-bit SSL</span>
                <span>🛡️ PCI Compliant</span>
                <span>💳 Clover Secure Payments</span>
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  padding: "12px 16px",
                  backgroundColor: "#fee2e2", border: "1px solid #fca5a5",
                  borderRadius: 10, color: "#dc2626", fontSize: 14, fontWeight: 600,
                }}>
                  ⚠️ {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !sdkReady}
                style={{
                  padding: "16px",
                  background: loading || !sdkReady ? "#9ca3af" : BRAND.orange,
                  color: "#fff", border: "none", borderRadius: 12,
                  fontSize: 17, fontWeight: 900,
                  cursor: loading || !sdkReady ? "default" : "pointer",
                  boxShadow: loading || !sdkReady ? "none" : "0 4px 20px rgba(252,107,4,0.4)",
                  transition: "all 0.2s",
                }}
              >
                {loading ? "⏳ Creating your account..." : "🚀 Start Free Trial — No Charge Today"}
              </button>

              <p style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", margin: 0 }}>
                By starting your trial you agree to be billed $49/mo after 14 days unless you cancel.
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ── STEP 1: Account Info ──────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${BRAND.darkBlue} 0%, ${BRAND.blue} 100%)`,
      display: "flex", flexDirection: "column",
    }}>
      {/* Nav */}
      <nav style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/")}>
          <TFLogo size={34} />
          <span style={{ color: BRAND.orange, fontSize: 18, fontWeight: 900, fontStyle: "italic" }}>TradeFlow</span>
        </div>
        <button onClick={() => window.location.assign(`${APP_URL}/login`)} style={{
          background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)",
          color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
          padding: "8px 20px", borderRadius: 8,
        }}>
          Sign In
        </button>
      </nav>

      {/* Progress steps */}
      <div style={{ display: "flex", justifyContent: "center", padding: "0 24px 24px", gap: 0 }}>
        <StepIndicator num={1} label="Your Info" active done={false} />
        <StepConnector done={false} />
        <StepIndicator num={2} label="Payment" active={false} done={false} />
      </div>

      {/* Form */}
      <div style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "0 24px 48px" }}>
        <div style={{
          backgroundColor: "#fff", borderRadius: 24,
          padding: "36px 32px", maxWidth: 560, width: "100%",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: "#111", margin: "0 0 8px 0" }}>
              Create Your TradeFlow Account
            </h1>
            <p style={{ fontSize: 15, color: "#6b7280", margin: 0 }}>
              Up and running in minutes. 14-day free trial.
            </p>
          </div>

          <form onSubmit={handleContinueToPayment} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Plan */}
            <div>
              <label style={labelStyle}>Plan *</label>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {PLANS.map(p => {
                  const on = plan === p.key;
                  return (
                    <label key={p.key} style={{
                      display: "flex", alignItems: "center", gap: 12, cursor: "pointer",
                      padding: "10px 14px", borderRadius: 10,
                      border: `2px solid ${on ? BRAND.blue : "#e5e7eb"}`,
                      backgroundColor: on ? "#eff6ff" : "#fff",
                    }}>
                      <input type="radio" name="plan" value={p.key} checked={on} onChange={() => setPlan(p.key)} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 800, color: "#111" }}>{p.label}</div>
                        <div style={{ fontSize: 12, color: "#6b7280" }}>{p.desc}</div>
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 900, color: BRAND.blue, whiteSpace: "nowrap" }}>${p.price}/mo</div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label style={labelStyle}>Company Name *</label>
              <input
                type="text"
                value={form.companyName}
                onChange={handleCompanyNameChange}
                placeholder="Smith Plumbing LLC"
                required
                autoComplete="organization"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>

            {/* Portal URL */}
            <div>
              <label style={labelStyle}>Your Portal URL *</label>
              <div style={{
                display: "flex", alignItems: "center",
                border: "1.5px solid #d1d5db", borderRadius: 10, overflow: "hidden",
              }}>
                <span style={{
                  padding: "12px 10px 12px 14px",
                  backgroundColor: "#f3f4f6", color: "#6b7280",
                  fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
                  borderRight: "1px solid #d1d5db", flexShrink: 0,
                }}>
                  app.tradeflowllc.com/
                </span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={handleSlugChange}
                  placeholder="smith-plumbing"
                  required
                  style={{
                    flex: 1, padding: "12px 14px", border: "none",
                    fontSize: 15, color: BRAND.blue, fontWeight: 700, outline: "none",
                    minWidth: 0,
                  }}
                />
              </div>
              {form.slug && (
                <p style={{ fontSize: 12, color: "#6b7280", margin: "5px 0 0 2px" }}>
                  Your crew signs in at:{" "}
                  <strong style={{ color: BRAND.blue }}>app.tradeflowllc.com/{form.slug}</strong>
                </p>
              )}
            </div>

            {/* Owner Name */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={labelStyle}>First Name *</label>
                <input
                  type="text" value={form.firstName} onChange={set("firstName")}
                  placeholder="John" required autoComplete="given-name"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = BRAND.blue}
                  onBlur={e => e.target.style.borderColor = "#d1d5db"}
                />
              </div>
              <div>
                <label style={labelStyle}>Last Name</label>
                <input
                  type="text" value={form.lastName} onChange={set("lastName")}
                  placeholder="Smith" autoComplete="family-name"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = BRAND.blue}
                  onBlur={e => e.target.style.borderColor = "#d1d5db"}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>Work Email *</label>
              <input
                type="email" value={form.email} onChange={set("email")}
                placeholder="john@smithplumbing.com" required autoComplete="email"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>

            {/* Password */}
            <div>
              <label style={labelStyle}>Password *</label>
              <input
                type="password" value={form.password} onChange={set("password")}
                placeholder="At least 8 characters" required autoComplete="new-password"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label style={labelStyle}>Confirm Password *</label>
              <input
                type="password" value={form.confirmPassword} onChange={set("confirmPassword")}
                placeholder="Re-enter your password" required autoComplete="new-password"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>

            {/* Phone */}
            <div>
              <label style={labelStyle}>Phone Number</label>
              <input
                type="tel" value={form.phone} onChange={set("phone")}
                placeholder="(555) 555-5555" autoComplete="tel"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>

            {/* Trade Type */}
            <div>
              <label style={labelStyle}>Trade Type *</label>
              <select
                value={form.tradeType} onChange={set("tradeType")}
                required
                style={{ ...inputStyle, backgroundColor: "#fff" }}
                onFocus={e => e.target.style.borderColor = BRAND.blue}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              >
                <option value="">Select your trade...</option>
                {TRADE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                padding: "12px 16px",
                backgroundColor: "#fee2e2", border: "1px solid #fca5a5",
                borderRadius: 10, color: "#dc2626", fontSize: 14, fontWeight: 600,
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "16px",
                background: loading ? "#9ca3af" : BRAND.orange,
                color: "#fff", border: "none", borderRadius: 12,
                fontSize: 17, fontWeight: 900,
                cursor: loading ? "default" : "pointer",
                boxShadow: loading ? "none" : "0 4px 20px rgba(252,107,4,0.4)",
                transition: "all 0.2s",
              }}
            >
              {loading ? "⏳ Checking..." : "Continue to Payment →"}
            </button>

            <p style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", margin: 0 }}>
              No charge for 14 days · Cancel anytime
            </p>
          </form>

          <div style={{ borderTop: "1px solid #f3f4f6", marginTop: 20, paddingTop: 16, textAlign: "center" }}>
            <p style={{ fontSize: 14, color: "#6b7280" }}>
              Already have an account?{" "}
              <button onClick={() => window.location.assign(`${APP_URL}/login`)} style={{
                background: "none", border: "none",
                color: BRAND.blue, fontWeight: 700, cursor: "pointer", fontSize: 14,
              }}>
                Sign In →
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step indicator components ─────────────────────────────────────────────────
function StepIndicator({ num, label, active, done }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{
        width: 32, height: 32, borderRadius: "50%",
        backgroundColor: done ? "#16a34a" : active ? BRAND.orange : "rgba(255,255,255,0.25)",
        border: `2px solid ${done ? "#16a34a" : active ? BRAND.orange : "rgba(255,255,255,0.4)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, fontWeight: 900, color: "#fff",
      }}>
        {done ? "✓" : num}
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color: active ? "#fff" : "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: 0.5 }}>
        {label}
      </span>
    </div>
  );
}

function StepConnector({ done }) {
  return (
    <div style={{
      width: 60, height: 2, alignSelf: "flex-start", marginTop: 15,
      backgroundColor: done ? "#16a34a" : "rgba(255,255,255,0.25)",
    }} />
  );
}
