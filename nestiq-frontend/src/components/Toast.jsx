/**
 * NESTIQ — Toast
 * Small floating confirmation message, matching the original
 * showToast() behavior. Pair with the useToast hook from
 * ../hooks/useToast for state management.
 */

export default function Toast({ message }) {
  return (
    <div className={`toast ${message ? "toast-visible" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
