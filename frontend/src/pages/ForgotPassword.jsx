
import { useState } from "react";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";

import { auth } from "../services/firebase";

import {
  HeartPulse,
  KeyRound,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    const successMessage =
      "If an account exists with this email address, a password reset link will be sent. Please check your inbox and spam folder.";

    try {
      await sendPasswordResetEmail(
        auth,
        email.trim()
      );

      setSuccess(successMessage);

    } catch (err) {
      switch (err.code) {
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/user-not-found":
          setSuccess(successMessage);
          break;

        case "auth/too-many-requests":
          setError(
            "Too many requests. Please try again later."
          );
          break;

        case "auth/network-request-failed":
          setError(
            "Network error. Check your internet connection."
          );
          break;

        default:
          setError(
            "Unable to process your request. Please try again."
          );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 flex flex-col items-center justify-center px-6 py-12">

      {/* Branding */}
      <Link
        to="/"
        className="flex items-center gap-3 mb-8"
      >
        <div className="bg-emerald-600 text-white p-3 rounded-xl shadow-md">
          <HeartPulse size={28} />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          Airsense
          <span className="text-emerald-600">
            {" "}Health
          </span>
        </h1>
      </Link>

      {/* Password Reset Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-emerald-100 p-8">

        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 mb-8 text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        {/* Heading */}
        <div className="text-center">

          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <KeyRound size={38} />
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            Forgot your password?
          </h2>

          <p className="mt-4 text-slate-500 leading-relaxed">
            Enter your registered email address
            and we'll send you a password reset link.
          </p>

        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mt-6 flex items-center gap-3 bg-red-50 text-red-600 border border-red-200 rounded-xl p-4 text-sm"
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
            className="mt-6 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">

              <CheckCircle
                size={24}
                className="shrink-0"
              />

              <div>
                <h3 className="font-semibold">
                  Request received!
                </h3>

                <p className="mt-2 text-sm leading-relaxed">
                  {success}
                </p>
              </div>

            </div>

            <Link
              to="/login"
              className="block mt-5 text-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-3 font-semibold transition"
            >
              Return to Login
            </Link>

            <button
              type="button"
              onClick={() => {
                setSuccess("");
                setEmail("");
              }}
              className="block mx-auto mt-4 text-sm font-medium text-emerald-600 hover:underline"
            >
              Try another email
            </button>

          </div>
        )}

        {/* Password Reset Form */}
        {!success && (
          <form
            onSubmit={handleResetPassword}
            className="mt-8 space-y-6"
          >

            <div>

              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                  className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition"
            >

              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Sending Request...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>
        )}

        <p className="mt-8 text-center text-sm text-slate-600">
          Remember your password?{" "}

          <Link
            to="/login"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>

      </div>

      <p className="mt-8 text-sm text-slate-500">
        Airsense Health — Your Health, Beyond the Forecast.
      </p>

    </div>
  );
}

export default ForgotPassword;
