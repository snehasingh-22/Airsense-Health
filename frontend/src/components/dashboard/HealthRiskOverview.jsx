
import {
  ThermometerSun,
  Wind,
  Flower2,
  Sun,
  Snowflake,
  Droplets,
  ShieldAlert,
  ShieldCheck,
  Info,
} from "lucide-react";

// Temporary demonstration risk values
const healthRisks = [
  {
    id: "heat-stress",
    title: "Heat Stress Risk",
    score: 65,
    icon: ThermometerSun,
    description:
      "Potential effects of high temperature and humidity.",
  },
  {
    id: "respiratory",
    title: "Respiratory Health Risk",
    score: 75,
    icon: Wind,
    description:
      "Potential respiratory effects of poor air quality.",
  },
  {
    id: "allergy",
    title: "Allergy Risk",
    score: 45,
    icon: Flower2,
    description:
      "Potential exposure to environmental allergens.",
  },
  {
    id: "uv-exposure",
    title: "UV Exposure Risk",
    score: 70,
    icon: Sun,
    description:
      "Potential effects of ultraviolet radiation.",
  },
  {
    id: "cold-exposure",
    title: "Cold Exposure Risk",
    score: 15,
    icon: Snowflake,
    description:
      "Potential effects of low temperatures.",
  },
  {
    id: "dehydration",
    title: "Dehydration Risk",
    score: 55,
    icon: Droplets,
    description:
      "Potential fluid loss associated with heat and activity.",
  },
];

// Temporary risk classification for UI demonstration
function getRiskLevel(score) {
  if (score >= 80) {
    return {
      label: "Very High",
      textColor: "text-red-700",
      background: "bg-red-50",
      progressColor: "bg-red-500",
      iconStyle: "bg-red-100 text-red-600",
    };
  }

  if (score >= 60) {
    return {
      label: "High",
      textColor: "text-orange-700",
      background: "bg-orange-50",
      progressColor: "bg-orange-500",
      iconStyle: "bg-orange-100 text-orange-600",
    };
  }

  if (score >= 30) {
    return {
      label: "Moderate",
      textColor: "text-amber-700",
      background: "bg-amber-50",
      progressColor: "bg-amber-500",
      iconStyle: "bg-amber-100 text-amber-600",
    };
  }

  return {
    label: "Low",
    textColor: "text-emerald-700",
    background: "bg-emerald-50",
    progressColor: "bg-emerald-500",
    iconStyle: "bg-emerald-100 text-emerald-600",
  };
}

function HealthRiskOverview() {
  const highestRisk = healthRisks.reduce(
    (highest, current) =>
      current.score > highest.score ? current : highest
  );

  const highestRiskLevel = getRiskLevel(
    highestRisk.score
  );

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Health Risk Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Explore potential climate-related health
            risks and environmental exposures.
          </p>
        </div>

        <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
          Demo Assessment
        </span>
      </div>

      {/* Highest Risk Summary */}
      <div
        className={`flex items-start gap-4 rounded-2xl border border-orange-200 p-5 ${highestRiskLevel.background}`}
      >
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${highestRiskLevel.iconStyle}`}
        >
          <ShieldAlert size={27} />
        </div>

        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
            Highest Sample Risk
          </p>

          <h3 className="mt-1 text-lg font-bold text-gray-900">
            {highestRisk.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            This category has the highest illustrative
            score in our demonstration dataset.
            It is not a personal medical assessment.
          </p>
        </div>

        <span
          className={`rounded-lg bg-white px-3 py-2 text-sm font-bold ${highestRiskLevel.textColor}`}
        >
          {highestRiskLevel.label}
        </span>
      </div>

      {/* Risk Cards */}
      <div className="grid gap-4 sm:grid-cols-2">

        {healthRisks.map((risk) => {
          const Icon = risk.icon;
          const riskLevel = getRiskLevel(risk.score);

          return (
            <article
              key={risk.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >

              {/* Risk Card Header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${riskLevel.iconStyle}`}
                >
                  <Icon size={23} />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-800">
                    {risk.title}
                  </h3>

                  <p
                    className={`mt-1 text-xs font-semibold ${riskLevel.textColor}`}
                  >
                    {riskLevel.label} Risk
                  </p>
                </div>
              </div>

              {/* Risk Score */}
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  Sample Risk Score
                </span>

                <span
                  className={`text-sm font-bold ${riskLevel.textColor}`}
                >
                  {risk.score}/100
                </span>
              </div>

              {/* Risk Progress Bar */}
              <div
                role="progressbar"
                aria-label={`${risk.title} sample score`}
                aria-valuenow={risk.score}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 overflow-hidden rounded-full bg-gray-100"
              >
                <div
                  className={`h-full rounded-full transition-all duration-700 ${riskLevel.progressColor}`}
                  style={{
                    width: `${risk.score}%`,
                  }}
                />
              </div>

              {/* Risk Description */}
              <p className="mt-4 text-xs leading-relaxed text-gray-500">
                {risk.description}
              </p>

            </article>
          );
        })}
      </div>

      {/* Risk Classification Legend */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck
            size={20}
            className="text-emerald-600"
          />

          <h3 className="text-sm font-semibold text-gray-800">
            Sample Risk Classification
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

          {[
            {
              label: "Low",
              range: "0 - 29",
              color: "bg-emerald-500",
            },
            {
              label: "Moderate",
              range: "30 - 59",
              color: "bg-amber-500",
            },
            {
              label: "High",
              range: "60 - 79",
              color: "bg-orange-500",
            },
            {
              label: "Very High",
              range: "80 - 100",
              color: "bg-red-500",
            },
          ].map((level) => (
            <div
              key={level.label}
              className="flex items-center gap-2 rounded-xl bg-gray-50 p-3"
            >
              <span
                className={`h-3 w-3 shrink-0 rounded-full ${level.color}`}
              />

              <div>
                <p className="text-xs font-semibold text-gray-700">
                  {level.label}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {level.range}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={21}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-blue-800">
            Understanding Your Risk Scores
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-blue-700">
            These scores and classification thresholds
            are illustrative development values, not
            clinically validated measurements or
            probabilities of illness. Personalized
            assessments will be introduced when the
            risk prediction engine is implemented.
            Do not use these sample scores for medical
            decisions.
          </p>
        </div>
      </div>

    </section>
  );
}

export default HealthRiskOverview;
