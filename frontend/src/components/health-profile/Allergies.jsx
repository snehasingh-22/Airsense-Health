
import {
  Flower2,
  Wind,
  Cloud,
  Trees,
  Bug,
  Droplets,
  PlusCircle,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

const allergies = [
  {
    id: "pollen",
    name: "Pollen Allergy",
    description: "Grass, flowers and seasonal pollen",
    icon: Flower2,
  },
  {
    id: "dust",
    name: "Dust Allergy",
    description: "Dust particles and dust mites",
    icon: Wind,
  },
  {
    id: "mold",
    name: "Mold Allergy",
    description: "Mold spores and damp environments",
    icon: Droplets,
  },
  {
    id: "pollution",
    name: "Air Pollution Sensitivity",
    description: "Smoke, smog and airborne pollutants",
    icon: Cloud,
  },
  {
    id: "tree-pollen",
    name: "Tree Pollen Allergy",
    description: "Pollen released by trees",
    icon: Trees,
  },
  {
    id: "insect",
    name: "Insect Allergy",
    description: "Allergic reactions to insect bites or stings",
    icon: Bug,
  },
  {
    id: "other",
    name: "Other Allergies",
    description: "Other known environmental triggers",
    icon: PlusCircle,
  },
  {
    id: "none",
    name: "No Known Allergies",
    description: "No currently known allergies",
    icon: CheckCircle,
  },
  {
    id: "prefer-not-to-say",
    name: "Prefer Not to Say",
    description: "Skip sharing allergy information",
    icon: ShieldCheck,
  },
];

function Allergies({ formData, updateFormData }) {
  const selectedAllergies = formData.allergies || [];

  const toggleAllergy = (allergyId) => {
    let updatedAllergies;

    if (selectedAllergies.includes(allergyId)) {
      updatedAllergies = selectedAllergies.filter(
        (item) => item !== allergyId
      );
    } else if (
      allergyId === "none" ||
      allergyId === "prefer-not-to-say"
    ) {
      updatedAllergies = [allergyId];
    } else {
      updatedAllergies = [
        ...selectedAllergies.filter(
          (item) =>
            item !== "none" &&
            item !== "prefer-not-to-say"
        ),
        allergyId,
      ];
    }

    updateFormData("allergies", updatedAllergies);

    if (!updatedAllergies.includes("other")) {
      updateFormData("otherAllergy", "");
    }
  };

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <Flower2 className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Allergies and Sensitivities
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Tell us about any known allergies or
          environmental sensitivities. This information
          is optional and helps personalize your insights.
        </p>
      </div>

      {/* Selection Counter */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-600">
          Select all that apply
        </p>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {selectedAllergies.length} selected
        </span>
      </div>

      {/* Allergy Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {allergies.map((allergy) => {
          const Icon = allergy.icon;

          const isSelected =
            selectedAllergies.includes(allergy.id);

          return (
            <button
              key={allergy.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggleAllergy(allergy.id)}
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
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

              <div className="flex-1">
                <h3
                  className={`text-sm font-semibold ${
                    isSelected
                      ? "text-emerald-800"
                      : "text-gray-700"
                  }`}
                >
                  {allergy.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  {allergy.description}
                </p>
              </div>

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

      {/* Other Allergies */}
      {selectedAllergies.includes("other") && (
        <div>
          <label
            htmlFor="otherAllergy"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Specify Other Allergies (Optional)
          </label>

          <textarea
            id="otherAllergy"
            rows={3}
            maxLength={500}
            placeholder="Enter other known allergies or sensitivities..."
            value={formData.otherAllergy || ""}
            onChange={(e) =>
              updateFormData(
                "otherAllergy",
                e.target.value
              )
            }
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>
      )}

      {/* Information Box */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <ShieldCheck
          size={22}
          className="mt-1 shrink-0 text-emerald-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-emerald-800">
            Why do we ask about allergies?
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-emerald-700">
            Environmental factors such as pollen,
            humidity and air pollution may trigger
            symptoms in sensitive individuals.
            This information can help us personalize
            environmental alerts and preventive guidance.
          </p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-gray-500">
        Please use sample allergy information during
        development. Airsense Health does not diagnose
        allergies or replace professional medical advice.
      </p>
    </div>
  );
}

export default Allergies;
