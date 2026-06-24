/**
 * NESTIQ — Auth Page
 *
 * Sign up / log in screen, ported from the original nestiq-auth.html.
 * Visual design is unchanged; form state, validation, and submission
 * are now handled by React + AuthContext instead of inline DOM scripts.
 */

import { useState, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { api, ApiError } from "../api/client";
import PasswordInput from "../components/PasswordInput";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import "./AuthPage.css";

const GOOGLE_ICON = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-1 7.28-2.69l-3.57-2.77c-.99.67-2.26 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C4 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.67-.35-1.38-.35-2.09s.13-1.42.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.46 2.09 14.97 1 12 1 7.7 1 4 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const APPLE_ICON = (
  <svg viewBox="0 0 24 24" fill="var(--text-primary)" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.39-1.93 2.77-3.48 2.79-1.52.03-2.01-.89-3.75-.89-1.74 0-2.29.86-3.73.92-1.5.06-2.64-1.5-3.6-2.88-1.94-2.82-3.45-7.95-1.44-11.42.99-1.71 2.76-2.8 4.68-2.83 1.47-.03 2.39.99 3.6.99 1.21 0 1.96-.99 3.73-.99 1.71 0 2.83.96 3.74 2.6-3.29 1.8-2.75 6.51.99 7.6-.13.33-.26.65-.4.96-.18.41-.39.81-.62 1.2z" />
  </svg>
);

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("signup");
  const { register, login } = useAuth();
  const { message, showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTarget = location.state?.from?.pathname || "/dashboard";

  const handleAuthSuccess = useCallback(
    (toastMessage) => {
      showToast(toastMessage);
      setTimeout(() => navigate(redirectTarget, { replace: true }), 900);
    },
    [navigate, redirectTarget, showToast]
  );

  return (
    <div className="auth-page">
      <div className="shell">
        <BrandPanel showToast={showToast} />
        <div className="form-panel">
          <div className="tab-row">
            <button
              className={`tab ${activeTab === "signup" ? "active" : ""}`}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
            <button
              className={`tab ${activeTab === "login" ? "active" : ""}`}
              onClick={() => setActiveTab("login")}
            >
              Log In
            </button>
          </div>

          {activeTab === "signup" ? (
            <SignupForm
              onSuccess={handleAuthSuccess}
              onSwitchTab={() => setActiveTab("login")}
              registerFn={register}
              showToast={showToast}
            />
          ) : (
            <LoginForm
              onSuccess={handleAuthSuccess}
              onSwitchTab={() => setActiveTab("signup")}
              loginFn={login}
              showToast={showToast}
            />
          )}
        </div>
      </div>

      <Toast message={message} />
    </div>
  );
}

function BrandPanel({ showToast }) {
  return (
    <div className="brand-panel">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="grain-overlay" />

      <div className="brand-content">
        <div className="brand-row">
          <div className="brand-mark">
            <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10.5L10 4l7 6.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 9.5V16h10V9.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="brand-wordmark">NESTIQ</span>
        </div>

        <h1>
          Find your <span>next nest</span>,<br />
          intelligently.
        </h1>
        <p>AI-matched homes, verified listings, and a smarter way to move — built for the Indian market.</p>

        <div className="stat-row">
          <div className="stat-item">
            <div className="num">12K+</div>
            <div className="lbl">Verified listings</div>
          </div>
          <div className="stat-item">
            <div className="num">94%</div>
            <div className="lbl">Match accuracy</div>
          </div>
        </div>

        <div className="social-stack">
          <SocialButton provider="Google" icon={GOOGLE_ICON} onClick={showToast} />
          <SocialButton provider="Apple" icon={APPLE_ICON} onClick={showToast} />
        </div>
      </div>
    </div>
  );
}

function SocialButton({ provider, icon, onClick }) {
  return (
    <button className="social-stack-btn" onClick={() => onClick(`Redirecting to ${provider} login…`)}>
      {icon}
      <span>Continue with {provider}</span>
    </button>
  );
}

function IconSocialRow({ onSocialClick }) {
  return (
    <div className="icon-social-row">
      <button className="icon-social-btn" onClick={() => onSocialClick("Redirecting to Google login…")} aria-label="Continue with Google">
        {GOOGLE_ICON}
      </button>
      <button className="icon-social-btn" onClick={() => onSocialClick("Redirecting to Apple login…")} aria-label="Continue with Apple">
        {APPLE_ICON}
      </button>
    </div>
  );
}

function SignupForm({ onSuccess, onSwitchTab, registerFn, showToast }) {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailCheckTimer = useRef(null);

  const validate = () => {
    const next = {};
    if (!fname.trim()) next.fname = true;
    if (!lname.trim()) next.lname = true;
    if (!isValidEmail(email)) next.email = true;
    if (password.length < 8) next.password = true;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // Live "this email is taken" check, mirrors the original page's
  // onblur behavior, debounced so it doesn't fire on every keystroke.
  const checkEmailAvailability = () => {
    if (!isValidEmail(email)) return;
    clearTimeout(emailCheckTimer.current);
    emailCheckTimer.current = setTimeout(async () => {
      try {
        const data = await api.checkEmail(email.trim());
        if (data.available === false) {
          setErrors((prev) => ({ ...prev, email: true }));
          setServerError("An account with this email already exists.");
        }
      } catch {
        // Backend unreachable — submit-time validation will catch it
      }
    }, 300);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await registerFn({
        name: `${fname.trim()} ${lname.trim()}`.trim(),
        email: email.trim(),
        password,
      });
      onSuccess("🎉 Account created successfully!");
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        setErrors((prev) => ({
          ...prev,
          fname: !!err.errors.name || prev.fname,
          lname: !!err.errors.name || prev.lname,
          email: !!err.errors.email || prev.email,
          password: !!err.errors.password || prev.password,
        }));
      }
      setServerError(err.message || "Could not create your account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="form-head">
        <h2>Create your account</h2>
        <p>Tell us a few details to start matching.</p>
      </div>

      <IconSocialRow onSocialClick={showToast} />

      <div className="divider">or continue with email</div>

      <form noValidate onSubmit={handleSubmit}>
        {serverError && <div className="server-error-banner show">{serverError}</div>}

        <div className="row-2">
          <div className={`field ${errors.fname ? "error" : ""}`}>
            <label htmlFor="fname">First Name</label>
            <div className="input-wrap">
              <input
                id="fname"
                type="text"
                placeholder="eg. Aditya"
                autoComplete="given-name"
                value={fname}
                onChange={(e) => setFname(e.target.value)}
              />
            </div>
            <div className="error-msg">First name is required.</div>
          </div>
          <div className={`field ${errors.lname ? "error" : ""}`}>
            <label htmlFor="lname">Last Name</label>
            <div className="input-wrap">
              <input
                id="lname"
                type="text"
                placeholder="eg. Sharma"
                autoComplete="family-name"
                value={lname}
                onChange={(e) => setLname(e.target.value)}
              />
            </div>
            <div className="error-msg">Last name is required.</div>
          </div>
        </div>

        <div className={`field ${errors.email ? "error" : ""}`}>
          <label htmlFor="email">Email</label>
          <div className="input-wrap">
            <input
              id="email"
              type="email"
              placeholder="eg. aditya@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={checkEmailAvailability}
            />
          </div>
          <div className="error-msg">Enter a valid email address.</div>
        </div>

        <div className={`field ${errors.password ? "error" : ""}`}>
          <label htmlFor="password">Password</label>
          <PasswordInput
            id="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="hint">Must be at least 8 characters.</div>
          <div className="error-msg">Password must be at least 8 characters.</div>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Sign Up"}
        </button>
      </form>

      <div className="footer-text">
        Already have an account?{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSwitchTab();
          }}
        >
          Log in
        </a>
      </div>
    </>
  );
}

function LoginForm({ onSuccess, onSwitchTab, loginFn, showToast }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!isValidEmail(email)) next.email = true;
    if (!password) next.password = true;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await loginFn({ email: email.trim(), password });
      onSuccess("✅ Logged in successfully!");
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        setErrors((prev) => ({
          ...prev,
          email: !!err.errors.email || prev.email,
          password: !!err.errors.password || prev.password,
        }));
      }
      setServerError(err.message || "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="form-head">
        <h2>Welcome back</h2>
        <p>Log in to continue your search.</p>
      </div>

      <IconSocialRow onSocialClick={showToast} />

      <div className="divider">or continue with email</div>

      <form noValidate onSubmit={handleSubmit}>
        {serverError && <div className="server-error-banner show">{serverError}</div>}

        <div className={`field ${errors.email ? "error" : ""}`}>
          <label htmlFor="lemail">Email</label>
          <div className="input-wrap">
            <input
              id="lemail"
              type="email"
              placeholder="eg. aditya@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="error-msg">Enter a valid email address.</div>
        </div>

        <div className={`field ${errors.password ? "error" : ""}`}>
          <label htmlFor="lpassword">Password</label>
          <PasswordInput
            id="lpassword"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="error-msg">Password is required.</div>
        </div>

        <div style={{ textAlign: "right", marginBottom: "18px", marginTop: "-8px" }}>
          <a href="#" style={{ fontSize: "12.5px", color: "var(--accent2)", textDecoration: "none" }}>
            Forgot password?
          </a>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log In"}
        </button>
      </form>

      <div className="footer-text">
        Don't have an account?{" "}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSwitchTab();
          }}
        >
          Sign up
        </a>
      </div>
    </>
  );
}
