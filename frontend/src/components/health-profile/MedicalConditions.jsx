
import {
  HeartPulse,
  Wind,
  Heart,
  Activity,
  Droplets,
  Brain,
  PlusCircle,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

const conditions = [
  {
    id: "asthma",
    name: "Asthma",
    icon: Wind,
  },
  {
    id: "respiratory",
    name: "Other Respiratory Conditions",
    icon: Wind,
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular Conditions",
    icon: Heart,
  },
  {
    id: "diabetes",
    name: "Diabetes",
    icon: Droplets,
  },
  {
    id: "hypertension",
    name: "Hypertension",
    icon: Activity,
  },
  {
    id: "copd",
    name: "COPD",
    icon: Wind,
  },
  {
    id: "migraine",
    name: "Migraine",
    icon: Brain,
  },
  {
    id: "other",
    name: "Other Medical Conditions",
    icon: PlusCircle,
  },
  {
    id: "none",
    name: "No Known Medical Conditions",
    icon: CheckCircle,
  },
  {
    id: "prefer-not-to-say",
    name: "Prefer Not to Say",
    icon: ShieldCheck,
  },
];

function MedicalConditions({ formData, updateFormData }) {
  const selectedConditions =
    formData.medicalConditions || [];

  const toggleCondition = (conditionId) => {
    let updatedConditions;

    if (selectedConditions.includes(conditionId)) {
      updatedConditions = selectedConditions.filter(
        (item) => item !== conditionId
      );
    } else if (
      conditionId === "none" ||
      conditionId === "prefer-not-to-say"
    ) {
      updatedConditions = [conditionId];
    } else {
      updatedConditions = [
        ...selectedConditions.filter(
          (item) =>
            item !== "none" &&
            item !== "prefer-not-to-say"
        ),
        conditionId,
      ];
    }

    updateFormData(
      "medicalConditions",
      updatedConditions
    );

    if (!updatedConditions.includes("other")) {
      updateFormData("otherMedicalCondition", "");
    }
  };

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <HeartPulse className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Medical Conditions
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Select any existing medical conditions that
          may be relevant to your climate health insights.
          This section is optional.
        </p>
      </div>

      {/* Selection Counter */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-600">
          Select all that apply
        </p>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {selectedConditions.length} selected
        </span>
      </div>

      {/* Medical Condition Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {conditions.map((condition) => {
          const Icon = condition.icon;

          const isSelected =
            selectedConditions.includes(condition.id);

          return (
            <button
              key={condition.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                toggleCondition(condition.id)
              }
              className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                isSelected
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-gray-200 bg-white hover:border-emerald-300 hover:bg-gray-50"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  isSelected
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                <Icon size={20} />
              </div>

              <span
                className={`flex-1 text-sm font-medium ${
                  isSelected
                    ? "text-emerald-800"
                    : "text-gray-700"
                }`}
              >
                {condition.name}
              </span>

              {isSelected && (
                <CheckCircle
                  size={19}
                  className="shrink-0 text-emerald-600"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Other Medical Conditions */}
      {selectedConditions.includes("other") && (
        <div>
          <label
            htmlFor="otherMedicalCondition"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Specify Other Medical Conditions (Optional)
          </label>

          <textarea
            id="otherMedicalCondition"
            rows={3}
            maxLength={500}
            placeholder="Enter any other relevant medical conditions..."
            value={formData.otherMedicalCondition || ""}
            onChange={(e) =>
              updateFormData(
                "otherMedicalCondition",
                e.target.value
              )
            }
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>
      )}

      {/* Privacy Information */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <ShieldCheck
          size={22}
          className="mt-1 shrink-0 text-emerald-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-emerald-800">
            Your Health Information
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-emerald-700">
            Providing medical information is optional.
            During development, please enter only
            sample health information.
          </p>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <p className="text-xs leading-relaxed text-gray-500">
        Airsense Health provides informational climate
        health insights and does not diagnose, treat,
        or replace professional medical advice.
      </p>
    </div>
  );
}

export default MedicalConditions;
