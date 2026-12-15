
import {
  ShieldCheck,
  ThermometerSun,
  Wind,
  Droplets,
  Sun,
  Flower2,
  Activity,
  Info,
  CheckCircle,
} from "lucide-react";

// Temporary general preventive recommendations
const recommendations = [
  {
    id: "heat",
    title: "Protect Yourself from Heat",
    category: "Heat Protection",
    icon: ThermometerSun,
    iconStyle: "bg-orange-100 text-orange-600",
    categoryStyle: "bg-orange-50 text-orange-700",
    tips: [
      "Avoid strenuous outdoor activities during peak heat.",
      "Wear lightweight and breathable clothing.",
      "Take regular breaks in cool or shaded areas.",
    ],
  },
  {
    id: "respiratory",
    title: "Take Care of Your Respiratory Health",
    category: "Respiratory Care",
    icon: Wind,
    iconStyle: "bg-blue-100 text-blue-600",
    categoryStyle: "bg-blue-50 text-blue-700",
    tips: [
      "Check local air quality before going outdoors.",
      "Reduce strenuous outdoor activity when air quality is poor.",
      "Follow your prescribed respiratory care plan, if applicable.",
    ],
  },
  {
    id: "hydration",
    title: "Stay Hydrated",
    category: "Hydration",
    icon: Droplets,
    iconStyle: "bg-cyan-100 text-cyan-600",
    categoryStyle: "bg-cyan-50 text-cyan-700",
    tips: [
      "Drink water regularly throughout the day.",
      "Take hydration breaks during physical activity.",
      "Follow any fluid restrictions advised by your doctor.",
    ],
  },
  {
    id: "uv",
    title: "Protect Your Skin from UV Exposure",
    category: "Sun Protection",
    icon: Sun,
    iconStyle: "bg-yellow-100 text-yellow-600",
    categoryStyle: "bg-yellow-50 text-yellow-700",
    tips: [
      "Use broad-spectrum sunscreen with SPF 30 or higher.",
      "Wear sunglasses and protective clothing.",
      "Seek shade when UV levels are high.",
    ],
  },
  {
    id: "allergy",
    title: "Reduce Environmental Allergy Exposure",
    category: "Allergy Prevention",
    icon: Flower2,
    iconStyle: "bg-purple-100 text-purple-600",
    categoryStyle: "bg-purple-50 text-purple-700",
    tips: [
      "Check local pollen forecasts when available.",
      "Change clothes after prolonged outdoor exposure.",
      "Avoid known personal allergy triggers.",
    ],
  },
  {
    id: "activity",
    title: "Plan Your Outdoor Activities",
    category: "Lifestyle",
    icon: Activity,
    iconStyle: "bg-emerald-100 text-emerald-600",
    categoryStyle: "bg-emerald-50 text-emerald-700",
    tips: [
      "Choose activity times based on weather and air quality.",
      "Consider indoor exercise during unfavorable conditions.",
      "Stop exercising if you feel unwell.",
    ],
  },
];

function HealthRecommendations() {
  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <ShieldCheck
              size={24}
              className="text-emerald-600"
            />

            <h2 className="text-xl font-bold text-gray-900">
              Health Recommendations
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            Practical preventive guidance for managing
            environmental exposure and supporting
            everyday well-being.
          </p>
        </div>

        <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
          General Guidance
        </span>
      </div>

      {/* Recommendation Banner */}
      <div className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 p-5">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
          <ShieldCheck
            size={27}
            className="text-emerald-600"
          />
        </div>

        <div>
          <h3 className="font-bold text-emerald-900">
            Small Steps, Healthier Days
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-emerald-700">
            Understanding your environment and taking
            appropriate preventive measures can help
            reduce unnecessary environmental exposure.
          </p>
        </div>
      </div>

      {/* Recommendation Cards */}
      <div className="grid gap-4 sm:grid-cols-2">

        {recommendations.map((recommendation) => {
          const Icon = recommendation.icon;

          return (
            <article
              key={recommendation.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >

              {/* Card Header */}
              <div className="mb-4 flex items-start justify-between gap-3">

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${recommendation.iconStyle}`}
                >
                  <Icon size={25} />
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${recommendation.categoryStyle}`}
                >
                  {recommendation.category}
                </span>
              </div>

              {/* Recommendation Title */}
              <h3 className="mb-4 text-base font-bold text-gray-800">
                {recommendation.title}
              </h3>

              {/* Recommendation Tips */}
              <ul className="space-y-3">

                {recommendation.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />

                    <span className="text-sm leading-relaxed text-gray-600">
                      {tip}
                    </span>
                  </li>
                ))}

              </ul>

              {/* Card Footer */}
              <div className="mt-5 border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-400">
                  General preventive guidance
                </p>
              </div>

            </article>
          );
        })}

      </div>

      {/* Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={21}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-blue-800">
            Important Health Information
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-blue-700">
            These recommendations provide general
            preventive information and are not
            personalized medical advice. They are
            not generated from live environmental
            readings or your health profile yet.
            Consult a qualified healthcare professional
            for individual medical concerns.
          </p>

          <p className="mt-2 text-sm font-medium text-blue-800">
            Seek emergency medical assistance for
            severe breathing difficulties, chest pain,
            confusion, or loss of consciousness.
          </p>
        </div>
      </div>

    </section>
  );
}

export default HealthRecommendations;
