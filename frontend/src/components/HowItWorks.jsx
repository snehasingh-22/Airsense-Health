
import {
  UserRound,
  CloudSun,
  Brain,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create Your Profile",
    description:
      "Enter your location, allergies, existing medical conditions and other relevant health information.",
  },
  {
    number: "02",
    icon: CloudSun,
    title: "Monitor Your Environment",
    description:
      "Airsense collects weather, air quality, humidity and UV data to understand your surroundings.",
  },
  {
    number: "03",
    icon: Brain,
    title: "Analyze Health Risks",
    description:
      "Our risk assessment engine combines environmental data with your health profile to estimate potential risks.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Receive Personalized Guidance",
    description:
      "Get preventive recommendations, suitable home remedies for mild symptoms and guidance on when to seek medical care.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <p className="text-emerald-600 font-semibold tracking-widest text-sm">
            HOW IT WORKS
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Your journey to
            <span className="text-emerald-600">
              {" "}healthier living
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Four simple steps to understand your
            environment and make informed health decisions.
          </p>

        </div>

        {/* Workflow Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="relative bg-emerald-50 rounded-3xl p-7 border border-emerald-100"
              >

                <span className="absolute top-5 right-5 text-4xl font-bold text-emerald-200">
                  {step.number}
                </span>

                <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-md">

                  <Icon
                    size={30}
                    className="text-white"
                  />

                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-800">
                  {step.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  {step.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
