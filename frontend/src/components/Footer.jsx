
import {
  HeartPulse,
  Heart,
  ShieldCheck,
} from "lucide-react";

function Footer() {
  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "Features", link: "#features" },
    { name: "How It Works", link: "#how-it-works" },
    { name: "About Us", link: "#about" },
  ];

  const features = [
    "Health Risk Prediction",
    "Environmental Monitoring",
    "Personalized Health Guidance",
    "Symptom Checker",
    "Home Remedies",
    "Smart Health Alerts",
  ];

  return (
    <footer className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand Information */}
          <div>

            <div className="flex items-center gap-3">

              <div className="bg-emerald-600 p-3 rounded-xl">
                <HeartPulse size={28} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  Airsense
                </h2>

                <p className="text-xs tracking-widest text-emerald-400">
                  HEALTH
                </p>
              </div>

            </div>

            <p className="mt-6 text-slate-400 leading-relaxed">
              Your intelligent climate health companion.
              Connecting environmental awareness with
              personalized preventive healthcare for
              a healthier tomorrow.
            </p>

            <p className="mt-5 text-sm text-emerald-400">
              Climate Awareness. Healthier Living.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <div className="space-y-4">

              {quickLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="block text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {item.name}
                </a>
              ))}

            </div>

          </div>

          {/* Features */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Our Features
            </h3>

            <div className="space-y-4">

              {features.map((feature) => (
                <a
                  key={feature}
                  href="#features"
                  className="block text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {feature}
                </a>
              ))}

            </div>

          </div>

        </div>

        {/* Medical Disclaimer */}
        <div className="mt-12 bg-slate-800 rounded-2xl p-6 flex items-start gap-4">

          <ShieldCheck
            size={30}
            className="text-emerald-400 shrink-0"
          />

          <div>

            <h3 className="font-semibold text-white">
              Medical Disclaimer
            </h3>

            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Airsense Health is an educational and
              informational platform. It does not provide
              medical diagnoses or replace professional
              medical advice or treatment. Always consult
              a qualified healthcare professional for
              medical concerns. In an emergency, contact
              your local emergency services.
            </p>

          </div>

        </div>

        {/* Copyright Section */}
        <div className="mt-10 pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Airsense Health.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-slate-400">
            Made with
            <Heart
              size={16}
              className="text-emerald-400 fill-emerald-400"
            />
            for a healthier planet.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
