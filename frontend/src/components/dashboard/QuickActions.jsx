
import { Link } from "react-router-dom";
import {
  Zap,
  UserRound,
  Stethoscope,
  Activity,
  Leaf,
  Globe,
  Bell,
  ArrowRight,
} from "lucide-react";

const quickActions = [
  {
    id: "health-profile",
    title: "Health Profile",
    description: "Complete or update your health information.",
    icon: UserRound,
    path: "/health-profile",
    iconStyle: "bg-emerald-100 text-emerald-600",
    available: true,
  },
  {
    id: "symptom-checker",
    title: "Symptom Checker",
    description: "Explore symptoms and appropriate next steps.",
    icon: Stethoscope,
    path: "/symptom-checker",
    iconStyle: "bg-blue-100 text-blue-600",
    available: true,
  },
  {
    id: "risk-analysis",
    title: "Risk Analysis",
    description: "Explore your climate-related health risks.",
    icon: Activity,
    path: "/risk-analysis",
    iconStyle: "bg-orange-100 text-orange-600",
    available: true,
  },
  {
    id: "home-remedies",
    title: "Home Remedies",
    description: "Explore supportive care for suitable mild symptoms.",
    icon: Leaf,
    path: "/home-remedies",
    iconStyle: "bg-green-100 text-green-600",
    available: true,
  },
  {
    id: "climate-adaptation",
    title: "Climate Adaptation",
    description: "Learn how to adapt to changing climates.",
    icon: Globe,
    path: "/climate-adaptation",
    iconStyle: "bg-cyan-100 text-cyan-600",
    available: true,
  },
  {
    id: "notifications",
    title: "Health Alerts",
    description: "View and manage your environmental alerts.",
    icon: Bell,
    path: "/notifications",
    iconStyle: "bg-purple-100 text-purple-600",
    available: true,
  },
];

function QuickActions() {
  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Zap
            size={24}
            className="text-emerald-600"
          />

          <h2 className="text-xl font-bold text-gray-900">
            Quick Actions
          </h2>
        </div>

        <p className="text-sm text-gray-500">
          Quickly access your essential health and
          environmental monitoring tools.
        </p>
      </div>

      {/* Quick Action Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <article
              key={action.id}
              className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition duration-300 ${
                action.available
                  ? "border-emerald-200 hover:-translate-y-1 hover:shadow-md"
                  : "border-gray-200"
              }`}
            >

              {/* Card Header */}
              <div className="mb-4 flex items-center justify-between gap-3">

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.iconStyle}`}
                >
                  <Icon size={25} />
                </div>

                {!action.available && (
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-500">
                    Coming Soon
                  </span>
                )}

              </div>

              {/* Action Title */}
              <h3 className="text-base font-bold text-gray-800">
                {action.title}
              </h3>

              {/* Action Description */}
              <p className="mb-5 mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                {action.description}
              </p>

              {/* Action Button */}
              {action.available ? (
                <Link
                  to={action.path}
                  className="flex items-center justify-between gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  Open Feature
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex w-full cursor-not-allowed items-center justify-between gap-2 rounded-xl bg-gray-50 px-4 py-3 text-sm font-medium text-gray-400"
                >
                  Coming Soon
                  <ArrowRight size={17} />
                </button>
              )}

            </article>
          );
        })}

      </div>

    </section>
  );
}

export default QuickActions;
