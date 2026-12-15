
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";

import { auth } from "../services/firebase";

import {
  HeartPulse,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

      const user = userCredential.user;

      try {
        await updateProfile(user, {
          displayName: fullName.trim(),
        });

        await sendEmailVerification(user);

        setSuccess(
          "Account created! Please check your email for a verification link."
        );
      } catch {
        setSuccess(
          "Account created. You can complete your profile and request email verification later."
        );
      }

    } catch (err) {
      switch (err.code) {
        case "auth/email-already-in-use":
          setError(
            "An account with this email already exists. Please sign in."
          );
          break;

        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/weak-password":
          setError("Please choose a stronger password.");
          break;

        case "auth/network-request-failed":
          setError(
            "Network error. Check your internet connection."
          );
          break;

        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later.");
          break;

        default:
          setError(
            "Unable to create your account. Please try again."
          );
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full border border-slate-300 rounded-xl pl-12 pr-12 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500";

  const iconStyle =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side - Branding */}
      <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-emerald-900 to-emerald-600 text-white p-16">

        <div className="flex items-center gap-3 mb-12">

          <div className="bg-white/20 p-3 rounded-xl">
            <HeartPulse size={32} />
          </div>

          <h1 className="text-3xl font-bold">
            Airsense Health
          </h1>

        </div>

        <div className="w-36 h-36 rounded-full bg-white/10 flex items-center justify-center mb-10 ring-8 ring-white/5">
          <ShieldCheck size={75} />
        </div>

        <h2 className="text-5xl font-bold leading-tight">
          Take the first step towards healthier living.
        </h2>

        <p className="mt-6 text-lg text-emerald-100 leading-relaxed">
          Join Airsense Health and discover personalized
          climate-related health insights and preventive
          care guidance.
        </p>

        <div className="mt-10 space-y-5">

          {[
            "Personalized health profile",
            "Climate risk awareness",
            "Preventive health recommendations",
            "Smart environmental alerts",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >
              <CheckCircle
                size={22}
                className="text-emerald-300"
              />
              <span>{item}</span>
            </div>
          ))}

        </div>

      </div>

      {/* Right Side - Registration Form */}
      <div className="flex items-center justify-center bg-white px-6 py-12">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-6 text-emerald-600">
            <HeartPulse size={32} />
            <h2 className="text-2xl font-bold">
              Airsense Health
            </h2>
          </div>

          <h2 className="text-4xl font-bold text-slate-900">
            Create your account
          </h2>

          <p className="mt-3 text-slate-500">
            Begin your journey towards healthier living.
          </p>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-3 bg-red-50 text-red-600 border border-red-200 rounded-xl p-4 text-sm"
            >
              <AlertCircle size={20} className="shrink-0" />
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="mt-6 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <CheckCircle size={22} className="shrink-0" />
                <p className="text-sm">{success}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard", { replace: true })
                }
                className="mt-4 w-full bg-emerald-600 text-white rounded-lg py-3 font-semibold"
              >
                Continue to Dashboard
              </button>
            </div>
          )}

          {!success && (
            <form
              onSubmit={handleRegister}
              className="mt-8 space-y-5"
            >

              {/* Full Name */}
              <div>

                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Full Name
                </label>

                <div className="relative">

                  <UserRound
                    size={20}
                    className={iconStyle}
                  />

                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    required
                    className={inputStyle}
                  />

                </div>

              </div>

              {/* Email Address */}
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
                    className={iconStyle}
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
                    className={inputStyle}
                  />

                </div>

              </div>

              {/* Password */}
              <div>

                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={20}
                    className={iconStyle}
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                    minLength={8}
                    className={inputStyle}
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword
                      ? <EyeOff size={20} />
                      : <Eye size={20} />}
                  </button>

                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Use at least 8 characters.
                </p>

              </div>

              {/* Confirm Password */}
              <div>

                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Confirm Password
                </label>

                <div className="relative">

                  <Lock
                    size={20}
                    className={iconStyle}
                  />

                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    required
                    className={inputStyle}
                  />

                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showConfirmPassword
                      ? <EyeOff size={20} />
                      : <Eye size={20} />}
                  </button>

                </div>

              </div>

              {/* Register Button */}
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={20} />
                  </>
                )}

              </button>

            </form>
          )}

          <p className="mt-8 text-center text-slate-600">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-emerald-600 font-semibold hover:underline"
            >
              Sign in
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;
