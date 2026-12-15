
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";

import {
  HeartPulse,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      navigate("/dashboard", { replace: true });

    } catch (err) {
      switch (err.code) {
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;

        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
          setError("Incorrect email or password.");
          break;

        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later.");
          break;

        case "auth/network-request-failed":
          setError("Network error. Check your internet connection.");
          break;

        default:
          setError("Unable to sign in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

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
          <HeartPulse size={75} />
        </div>

        <h2 className="text-5xl font-bold leading-tight">
          A healthier tomorrow starts today.
        </h2>

        <p className="mt-6 text-lg text-emerald-100 leading-relaxed">
          Understand your environment, anticipate
          potential health risks and take informed
          preventive steps.
        </p>

        <div className="mt-10 space-y-5">

          {[
            "Personalized health insights",
            "Environmental monitoring",
            "Preventive health guidance",
            "Climate adaptation support",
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

      {/* Right Side - Login Form */}
      <div className="flex items-center justify-center bg-white px-6 py-12">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 mb-10"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-8 text-emerald-600">
            <HeartPulse size={32} />
            <h2 className="text-2xl font-bold">
              Airsense Health
            </h2>
          </div>

          <h2 className="text-4xl font-bold text-slate-900">
            Welcome back!
          </h2>

          <p className="mt-3 text-slate-500">
            Sign in to your Airsense Health account.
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

          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-6"
          >

            {/* Email Input */}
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
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />

              </div>

            </div>

            {/* Password Input */}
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
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-xl pl-12 pr-12 py-4 outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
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

            </div>

            {/* Forgot Password */}
            <div className="text-right">

              <Link
                to="/forgot-password"
                className="text-sm font-medium text-emerald-600 hover:underline"
              >
                Forgot password?
              </Link>

            </div>

            {/* Login Button */}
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
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>

          <p className="mt-8 text-center text-slate-600">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-emerald-600 font-semibold hover:underline"
            >
              Sign up
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
