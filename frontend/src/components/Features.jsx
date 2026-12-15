
import {
  Brain,
  CloudSun,
  HeartPulse,
  Stethoscope,
  Leaf,
  BellRing,
} from "lucide-react";

import { motion } from "framer-motion";

const features = [
  {
    icon: Brain,
    title: "Health Risk Prediction",
    description:
      "Estimate potential climate-related health risks using environmental conditions and your personal health profile.",
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  {
    icon: CloudSun,
    title: "Environmental Monitoring",
    description:
      "Monitor temperature, humidity, air quality and UV levels to stay informed about your surroundings.",
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  {
    icon: HeartPulse,
    title: "Personalized Health Guidance",
    description:
      "Receive preventive health recommendations based on your allergies, medical conditions and environmental exposure.",
    color: "text-pink-600",
    background: "bg-pink-100",
  },
  {
    icon: Stethoscope,
    title: "Symptom Checker",
    description:
      "Enter your symptoms to receive general health guidance and understand when to seek medical attention.",
    color: "text-orange-600",
    background: "bg-orange-100",
  },
  {
    icon: Leaf,
    title: "Home Remedies",
    description:
      "Discover evidence-based home remedies and self-care suggestions for suitable mild symptoms, with safety precautions.",
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
  {
    icon: BellRing,
    title: "Smart Health Alerts",
    description:
      "Receive timely environmental warnings, preventive reminders and guidance when potential health risks increase.",
    color: "text-yellow-600",
    background: "bg-yellow-100",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="bg-slate-50 py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <p className="text-emerald-600 font-semibold tracking-widest text-sm">
            OUR FEATURES
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Smarter care for a
            <span className="text-emerald-600">
              {" "}changing climate
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Everything you need to understand your
            environment and protect your health.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-shadow"
              >

                <div
                  className={`${feature.background} ${feature.color} w-14 h-14 rounded-xl flex items-center justify-center`}
                >
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-3 text-slate-600 leading-relaxed">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

        {/* Medical Safety Disclaimer */}
        <p className="mt-12 text-center text-sm text-slate-500 max-w-3xl mx-auto">
          Airsense Health provides informational guidance
          and is not a substitute for professional medical
          advice, diagnosis or treatment. Seek medical
          attention for severe or concerning symptoms.
        </p>

      </div>
    </section>
  );
}

export default Features;
