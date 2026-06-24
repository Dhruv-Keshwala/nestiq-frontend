/**
 * NESTIQ — Dashboard (placeholder shell)
 *
 * The protected home screen a user lands on after login. This is a
 * starting shell — swap the placeholder card for the real listings/
 * matching UI as those pages get built.
 */

import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Dashboard.css";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/auth", { replace: true });
  };

  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="dashboard-page">
      <header className="dashboard-topbar">
        <div className="dashboard-brand">
          <div className="dashboard-brand-mark">
            <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10.5L10 4l7 6.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 9.5V16h10V9.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="dashboard-brand-name">NESTIQ</span>
        </div>

        <div className="dashboard-user">
          <span className="dashboard-user-name">{user?.name}</span>
          <button className="dashboard-logout-btn" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>

      <main className="dashboard-body">
        <h1>
          Welcome back, <span>{firstName}</span>
        </h1>
        <p>Your matches, saved listings, and search preferences will live here.</p>

        <div className="dashboard-placeholder-card">
          <p>
            This is a placeholder dashboard shell. Build out listings, AI match
            scores, and saved searches here as those pages are ready.
          </p>
        </div>
      </main>
    </div>
  );
}
