
import { Link } from "react-router-dom";
import {
  UserRound,
  HeartPulse,
  MapPin,
  Flower2,
  Activity,
  Bell,
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Info,
} from "lucide-react";

const profileSections = [
  {
    title: "Personal Information",
    icon: UserRound,
  },
  {
    title: "Location Details",
    icon: MapPin,
  },
  {
    title: "Medical Conditions",
    icon: HeartPulse,
  },
  {
    title: "Allergies",
    icon: Flower2,
  },
  {
    title: "Lifestyle",
    icon: Activity,
  },
  {
    title: "Alert Preferences",
    icon: Bell,
  },
];

function HealthProfileCard() {
  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Your Health Profile
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Build a more personalized climate health
          experience.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">

        {/* Profile Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white sm:p-8">

          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />

          <div className="pointer-events-none absolute -bottom-16 right-20 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative z-10">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <ClipboardList size={30} />
            </div>

            <h3 className="text-2xl font-bold">
              Your Health, Your Way
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50">
              Your health profile is designed to help
              Airsense Health understand your lifestyle,
              environmental sensitivities, and individual
              health needs.
            </p>

            <Link
              to="/health-profile"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-700 shadow-sm transition hover:bg-emerald-50"
            >
              Open Health Profile
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

        {/* Profile Information */}
        <div className="p-5 sm:p-6">

          <div className="mb-5 flex items-center gap-2">
            <ClipboardList
              size={20}
              className="text-emerald-600"
            />

            <h3 className="font-semibold text-gray-800">
              What Your Profile Includes
            </h3>
          </div>

          {/* Profile Sections */}
          <div className="grid gap-3 sm:grid-cols-2">

            {profileSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.title}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                    <Icon
                      size={20}
                      className="text-emerald-600"
                    />
                  </div>

                  <span className="text-sm font-medium text-gray-700">
                    {section.title}
                  </span>
                </div>
              );
            })}

          </div>

          {/* Planned Benefits */}
          <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 p-4">

            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck
                size={21}
                className="text-emerald-600"
              />

              <h4 className="text-sm font-semibold text-emerald-800">
                Planned Personalization Benefits
              </h4>
            </div>

            <ul className="space-y-2 pl-5 text-sm leading-relaxed text-emerald-700 list-disc">
              <li>Personalized environmental health insights</li>
              <li>Climate-related health risk estimates</li>
              <li>Relevant preventive recommendations</li>
              <li>Customized environmental health alerts</li>
            </ul>

          </div>

          {/* Development Notice */}
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">

            <Info
              size={20}
              className="mt-0.5 shrink-0 text-amber-600"
            />

            <div>
              <h4 className="text-sm font-semibold text-amber-800">
                Local Profile Storage
              </h4>

              <p className="mt-1 text-xs leading-relaxed text-amber-700">
                Profile saving requires the local backend and SQLite service. Use sample information only.
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default HealthProfileCard;
