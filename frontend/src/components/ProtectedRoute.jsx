
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HeartPulse, LoaderCircle } from "lucide-react";

function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  // Step 1: Wait for Firebase authentication
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-emerald-50">

        <div className="bg-emerald-600 text-white p-5 rounded-2xl shadow-lg mb-6">
          <HeartPulse size={45} />
        </div>

        <h2 className="text-2xl font-bold text-slate-900">
          Airsense Health
        </h2>

        <LoaderCircle
          size={32}
          className="animate-spin text-emerald-600 mt-6"
        />

        <p
          role="status"
          className="mt-4 text-slate-500"
        >
          Checking your session...
        </p>

      </div>
    );
  }

  // Step 2: Check if the user is logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Step 3: Check if the email is verified
  if (!currentUser.emailVerified) {
    return <Navigate to="/verify-email" replace />;
  }

  // Step 4: Allow access to protected pages
  return children;
}

export default ProtectedRoute;
