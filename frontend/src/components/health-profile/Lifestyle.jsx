
import {
  Activity,
  Briefcase,
  Sun,
  Dumbbell,
  Droplets,
  Wind,
  ShieldCheck,
} from "lucide-react";

const lifestyleFields = [
  {
    id: "occupation",
    label: "Occupation",
    icon: Briefcase,
    placeholder: "Select your occupation",
    options: [
      ["student", "Student"],
      ["office-worker", "Office Worker"],
      ["outdoor-worker", "Outdoor Worker"],
      ["healthcare-worker", "Healthcare Worker"],
      ["self-employed", "Self Employed"],
      ["homemaker", "Homemaker"],
      ["retired", "Retired"],
      ["other", "Other"],
    ],
  },
  {
    id: "outdoorExposure",
    label: "Daily Outdoor Exposure",
    icon: Sun,
    placeholder: "Select outdoor exposure",
    options: [
      ["under-1", "Less than 1 hour"],
      ["1-3", "1 - 3 hours"],
      ["3-5", "3 - 5 hours"],
      ["over-5", "More than 5 hours"],
    ],
  },
  {
    id: "activityLevel",
    label: "Physical Activity Level",
    icon: Activity,
    placeholder: "Select activity level",
    options: [
      ["sedentary", "Sedentary - Mostly sitting"],
      ["light", "Lightly Active"],
      ["moderate", "Moderately Active"],
      ["high", "Highly Active"],
    ],
  },
  {
    id: "exerciseEnvironment",
    label: "Preferred Exercise Environment",
    icon: Dumbbell,
    placeholder: "Select exercise environment",
    options: [
      ["indoor", "Indoor"],
      ["outdoor", "Outdoor"],
      ["both", "Both Indoor and Outdoor"],
      ["none", "I do not exercise regularly"],
    ],
  },
  {
    id: "waterIntake",
    label: "Approximate Daily Water Intake",
    icon: Droplets,
    placeholder: "Select daily water intake",
    options: [
      ["under-1", "Less than 1 litre"],
      ["1-2", "1 - 2 litres"],
      ["2-3", "2 - 3 litres"],
      ["over-3", "More than 3 litres"],
      ["not-sure", "Not Sure"],
    ],
  },
  {
    id: "smokeExposure",
    label: "Smoking or Smoke Exposure",
    icon: Wind,
    placeholder: "Select an option",
    options: [
      ["none", "No Regular Exposure"],
      ["smoker", "Current Smoker"],
      ["passive", "Regular Secondhand Smoke Exposure"],
      ["both", "Smoking and Secondhand Exposure"],
      ["former", "Former Smoker"],
      ["prefer-not-to-say", "Prefer Not to Say"],
    ],
  },
];

function Lifestyle({ formData, updateFormData }) {
  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <Activity className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Lifestyle Information
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Tell us about your daily routine and lifestyle
          so we can personalize your environmental
          health insights. All fields are optional.
        </p>
      </div>

      {/* Lifestyle Fields */}
      <div className="grid gap-5 sm:grid-cols-2">
        {lifestyleFields.map((field) => {
          const Icon = field.icon;

          return (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <Icon
                  size={17}
                  className="shrink-0"
                />

                {field.label}
              </label>

              <select
                id={field.id}
                value={formData[field.id] || ""}
                onChange={(e) =>
                  updateFormData(
                    field.id,
                    e.target.value
                  )
                }
                className={inputStyle}
              >
                <option value="">
                  {field.placeholder}
                </option>

                {field.options.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      {/* Information Box */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <ShieldCheck
          size={22}
          className="mt-1 shrink-0 text-emerald-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-emerald-800">
            Why is lifestyle information important?
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-emerald-700">
            Your daily routine can influence your
            exposure to heat, air pollution, pollen
            and other environmental factors.
            Understanding your lifestyle helps us
            provide more relevant preventive guidance.
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-xs leading-relaxed text-gray-500">
        Please use sample information during development.
        Individual hydration and activity needs may vary.
        Airsense Health does not replace professional
        medical advice.
      </p>
    </div>
  );
}

export default Lifestyle;
