/**
 * NESTIQ — Password Input
 * Text field with a show/hide eye-icon toggle, matching the
 * original HTML's togglePwd() behavior.
 */

import { useState } from "react";

const EYE_OPEN = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12S5 5 12 5s11 7 11 7-4 7-11 7S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EYE_CLOSED = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function PasswordInput({ id, value, onChange, onBlur, placeholder, autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="input-wrap">
      <input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <span
        className="input-icon"
        onClick={() => setVisible((v) => !v)}
        title="Show/hide password"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setVisible((v) => !v)}
      >
        {visible ? EYE_CLOSED : EYE_OPEN}
      </span>
    </div>
  );
}
