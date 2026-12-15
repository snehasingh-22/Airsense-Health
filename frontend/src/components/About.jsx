
import {
  HeartPulse,
  Globe,
  ShieldCheck,
  Leaf,
  CheckCircle,
} from "lucide-react";

import { motion } from "framer-motion";

function About() {
  const benefits = [
    "Personalized climate-related risk assessment",
    "Proactive preventive healthcare guidance",
    "Responsible home remedies for mild symptoms",
    "Regional climate adaptation support",
    "Timely environmental and health alerts",
  ];

  return (
    <section
      id="about"
      className="bg-emerald-50 py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side - Visual Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-emerald-900 rounded-3xl p-10 md:p-14 text-white shadow-xl"
        >

          <div className="flex justify-center mb-10">
            <div className="w-36 h-36 bg-emerald-700 rounded-full flex items-center justify-center ring-8 ring-emerald-800">
              <HeartPulse size={75} />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center">
            Connecting Climate and Healthcare
          </h2>

          <p className="mt-4 text-emerald-200 text-center leading-relaxed">
            Technology for a healthier tomorrow.
            Understand your surroundings and make
            informed decisions about your well-being.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-10">

            <div className="bg-white/10 rounded-xl p-4 flex flex-col items-center gap-3">
              <Globe size={30} />
              <span className="text-xs">Climate</span>
            </div>

            <div className="bg-white/10 rounded-xl p-4 flex flex-col items-center gap-3">
              <ShieldCheck size={30} />
              <span className="text-xs">Prevention</span>
            </div>

            <div className="bg-white/10 rounded-xl p-4 flex flex-col items-center gap-3">
              <Leaf size={30} />
              <span className="text-xs">Wellness</span>
            </div>

          </div>

        </motion.div>

        {/* Right Side - About Information */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <p className="text-emerald-600 font-semibold tracking-widest text-sm">
            ABOUT AIRSENSE HEALTH
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Because your environment
            <span className="text-emerald-600">
              {" "}affects your health.
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Climate change, increasing air pollution
            and extreme weather conditions pose
            significant challenges to human health.
            These conditions can particularly affect
            children, older adults, outdoor workers
            and individuals with existing health conditions.
          </p>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Airsense Health aims to bridge the gap
            between environmental awareness and
            personalized preventive healthcare by
            combining environmental information,
            personal health profiles and intelligent
            risk assessment.
          </p>

          {/* Benefits */}
          <div className="mt-8 space-y-4">

            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3"
              >
                <CheckCircle
                  size={22}
                  className="text-emerald-600 shrink-0"
                />

                <span className="text-slate-700">
                  {benefit}
                </span>
              </div>
            ))}

          </div>

          <p className="mt-8 text-sm text-slate-500">
            Our mission is to support informed health
            decisions, not replace professional
            medical care.
          </p>

        </motion.div>

      </div>
    </section>
  );
}

export default About;
