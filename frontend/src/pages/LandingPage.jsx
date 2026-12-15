import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  ArrowRight,
  Sparkles,
  Sun,
  Wind,
  Droplets,
  SunDim,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import About from "../components/About";
import Footer from "../components/Footer";

function LandingPage() {
const { currentUser, loading } = useAuth();
  const weatherData = [
    {
      icon: Sun,
      value: "32°C",
      label: "Temperature",
      color: "text-orange-500",
      background: "bg-orange-50",
    },
    {
      icon: Wind,
      value: "142",
      label: "Air Quality Index",
      color: "text-purple-500",
      background: "bg-purple-50",
    },
    {
      icon: Droplets,
      value: "68%",
      label: "Humidity",
      color: "text-blue-500",
      background: "bg-blue-50",
    },
    {
      icon: SunDim,
      value: "6",
      label: "UV Index",
      color: "text-yellow-600",
      background: "bg-yellow-50",
    },
  ];

  return (
    <div className="min-h-screen bg-white">

      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-br from-emerald-50 via-white to-teal-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              Your intelligent climate health companion
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Your Health,
              <span className="block text-emerald-600">
                Beyond the Forecast.
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Anticipate climate-related health risks,
              monitor your environment and discover
              personalized preventive care and home
              remedies for suitable mild symptoms.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

             
<Link
  to={loading ? "/" : currentUser ? "/dashboard" : "/register"}
  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg"
>
  {loading
    ? "Please wait..."
    : currentUser
      ? "Go to Dashboard"
      : "Get Started"}

  <ArrowRight size={20} />
</Link>


              <a
                href="#features"
                className="border border-emerald-600 text-emerald-700 hover:bg-emerald-50 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Features
              </a>

            </div>

            <p className="mt-6 text-sm text-slate-500">
              Climate awareness. Personalized guidance.
              Healthier living.
            </p>

          </motion.div>

          {/* Right Side - Environmental Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-6 md:p-8"
          >

            <div className="flex flex-wrap justify-between items-start gap-3 mb-8">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Environmental Overview
                </h2>

                <p className="flex items-center gap-1 text-slate-500 text-sm mt-2">
                  <MapPin size={16} />
                  New Delhi, India
                </p>
              </div>

              <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">
                Demo Data
              </span>

            </div>

            {/* Weather Cards */}
            <div className="grid grid-cols-2 gap-4">

              {weatherData.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className={`${item.background} rounded-2xl p-5`}
                  >
                    <Icon
                      className={item.color}
                      size={28}
                    />

                    <h3 className="text-3xl font-bold text-slate-800 mt-4">
                      {item.value}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {item.label}
                    </p>
                  </div>
                );
              })}

            </div>

            {/* Health Information */}
            <div className="mt-6 bg-emerald-50 rounded-2xl p-5 flex items-center gap-4">

              <ShieldCheck
                size={36}
                className="text-emerald-600 shrink-0"
              />

              <div>
                <h3 className="font-semibold text-emerald-800">
                  Personalized Health Insights
                </h3>

                <p className="text-sm text-slate-600 mt-1">
                  Understand how your environment
                  may affect your health.
                </p>
              </div>

            </div>

          </motion.div>

        </div>
      </section>
      
      <Features />
      <HowItWorks />
       <About />
       <Footer />

    </div>
  );
}

export default LandingPage;
