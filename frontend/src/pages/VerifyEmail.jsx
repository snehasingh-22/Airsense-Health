
import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  sendEmailVerification,
  reload,
  getIdToken,
} from "firebase/auth";

import { useAuth } from "../context/AuthContext";

import {
  HeartPulse,
  MailCheck,
  CheckCircle,
  RefreshCw,
  LogOut,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function VerifyEmail() {
  const navigate = useNavigate();

  const {
    currentUser,
    loading: authLoading,
    logout,
  } = useAuth();

  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cooldown, setCooldown] = useState(0);

  // Countdown for resending verification email
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  // Check whether email has been verified
  const handleCheckVerification = async () => {
    if (!currentUser) return;

    setError("");
    setSuccess("");
    setBusy("checking");

    try {
      await reload(currentUser);

      if (currentUser.emailVerified) {
        await getIdToken(currentUser, true);

        navigate("/dashboard", {
          replace: true,
        });
      } else {
        setError(
          "Your email is not verified yet. Please open the verification link in your inbox."
        );
      }
    } catch {
      setError(
        "Unable to check verification status. Please try again."
      );
    } finally {
      setBusy("");
    }
  };

  // Resend verification email
  const handleResendEmail = async () => {
    if (!currentUser || cooldown > 0) return;

    setError("");
    setSuccess("");
    setBusy("resending");

    try {
      await sendEmailVerification(currentUser);

      setSuccess(
        "Verification email sent successfully. Please check your inbox."
      );

      setCooldown(60);

    } catch (err) {
      if (err.code === "auth/too-many-requests") {
        setError(
          "Too many requests. Please wait before trying again."
        );

        setCooldown(60);
      } else {
        setError(
          "Unable to send verification email. Please try again."
        );
      }
    } finally {
      setBusy("");
    }
  };

  // Sign out
  const handleLogout = async () => {
    setError("");
    setSuccess("");
    setBusy("logout");

    try {
      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch {
      setError(
        "Unable to sign out. Please try again."
      );
    } finally {
      setBusy("");
    }
  };

  // Wait for authentication to initialize
  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-emerald-50">
        <LoaderCircle
          size={36}
          className="animate-spin text-emerald-600"
        />

        <p className="mt-4 text-slate-500">
          Checking your session...
        </p>
      </div>
    );
  }

  // Redirect users who are not logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex flex-col items-center justify-center px-6 py-12">

      {/* Branding */}
      <div className="flex items-center gap-3 mb-8">

        <div className="bg-emerald-600 text-white p-3 rounded-xl shadow-md">
          <HeartPulse size={28} />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Airsense
          <span className="text-emerald-600">
            {" "}Health
          </span>
        </h1>

      </div>

      {/* Verification Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-emerald-100 p-8">

        <div className="text-center">

          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MailCheck size={48} />
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Verify your email
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Please check your inbox for a verification
            link. Verify your email address to continue
            to your health dashboard.
          </p>

        </div>

        {/* User Email */}
        <div className="mt-6 bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center">

          <p className="text-xs text-slate-500 mb-1">
            Registered Email Address
          </p>

          <p className="font-semibold text-emerald-700 break-all">
            {currentUser.email}
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 bg-red-50 text-red-600 border border-red-200 rounded-xl p-4 text-sm"
          >
            <AlertCircle
              size={22}
              className="shrink-0"
            />
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl p-4 text-sm"
          >
            <CheckCircle
              size={22}
              className="shrink-0"
            />
            {success}
          </div>
        )}

        {/* Verification Buttons */}
        <div className="mt-8 space-y-4">

          <button
            type="button"
            onClick={handleCheckVerification}
            disabled={Boolean(busy)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
          >

            {busy === "checking" ? (
              <>
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />
                Checking Verification...
              </>
            ) : (
              <>
                <CheckCircle size={20} />
                I've Verified My Email
              </>
            )}

          </button>

          <button
            type="button"
            onClick={handleResendEmail}
            disabled={Boolean(busy) || cooldown > 0}
            className="w-full border border-emerald-600 text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 disabled:cursor-not-allowed font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
          >

            {busy === "resending" ? (
              <>
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />
                Sending Email...
              </>
            ) : cooldown > 0 ? (
              <>
                <RefreshCw size={18} />
                Resend in {cooldown}s
              </>
            ) : (
              <>
                <RefreshCw size={18} />
                Resend Verification Email
              </>
            )}

          </button>

        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Can't find the email? Check your spam
          or junk folder.
        </p>

        {/* Logout */}
        <div className="mt-8 pt-6 border-t border-slate-200">

          <button
            type="button"
            onClick={handleLogout}
            disabled={Boolean(busy)}
            className="w-full flex items-center justify-center gap-2 text-slate-600 hover:text-red-600 disabled:opacity-50 transition font-medium"
          >
            <LogOut size={18} />
            {busy === "logout" ? "Signing out..." : "Sign Out"}
          </button>

        </div>

      </div>

      <p className="mt-8 text-sm text-slate-500 text-center">
        Airsense Health — Your Health, Beyond the Forecast.
      </p>

    </div>
  );
}

export default VerifyEmail;
