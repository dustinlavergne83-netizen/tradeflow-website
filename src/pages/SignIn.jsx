import { useEffect } from "react";

const APP_URL = import.meta.env.VITE_APP_URL || "https://app.tradeflowllc.com";

// The marketing site used to have its own sign-in form here. Its session
// never carried over to app.tradeflowllc.com (different origin, different
// localStorage), so customers had to sign in a second time on the app's own
// login page. All "Sign In" buttons now go straight to the app's login; this
// route only exists so old links and bookmarks to /signin still work.
export default function SignIn() {
  useEffect(() => {
    window.location.replace(`${APP_URL}/login`);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "system-ui, sans-serif", color: "#374151",
    }}>
      <p>
        Taking you to sign in…{" "}
        <a href={`${APP_URL}/login`} style={{ color: "#0b3ea8", fontWeight: 700 }}>Continue</a>
      </p>
    </div>
  );
}
