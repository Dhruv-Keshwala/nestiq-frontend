/**
 * NESTIQ — Protected Route
 *
 * Wraps any route that requires a logged-in user. While the initial
 * token check is in flight, shows nothing (avoids a flash of the
 * login redirect for users with a valid stored session).
 */

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}
