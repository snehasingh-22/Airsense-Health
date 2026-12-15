
import { UserRound, CalendarDays, Users } from "lucide-react";

function PersonalInfo({ formData, updateFormData }) {
  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <UserRound className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Personal Information
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Tell us a little about yourself so we can
          personalize your climate health insights.
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label
          htmlFor="fullName"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
        >
          <UserRound size={17} />
          Full Name
          <span className="text-red-500">*</span>
        </label>

        <input
          id="fullName"
          type="text"
          placeholder="Enter your full name"
          value={formData.fullName || ""}
          onChange={(e) =>
            updateFormData("fullName", e.target.value)
          }
          className={inputStyle}
          required
        />
      </div>

      {/* Age Group */}
      <div>
        <label
          htmlFor="ageGroup"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
        >
          <CalendarDays size={17} />
          Age Group
          <span className="text-red-500">*</span>
        </label>

        <select
          id="ageGroup"
          value={formData.ageGroup || ""}
          onChange={(e) =>
            updateFormData("ageGroup", e.target.value)
          }
          className={inputStyle}
          required
        >
          <option value="" disabled>
            Select your age group
          </option>
          <option value="under-18">Under 18</option>
          <option value="18-24">18 - 24 years</option>
          <option value="25-34">25 - 34 years</option>
          <option value="35-44">35 - 44 years</option>
          <option value="45-54">45 - 54 years</option>
          <option value="55-64">55 - 64 years</option>
          <option value="65-plus">65 years and above</option>
        </select>
      </div>

      {/* Gender */}
      <div>
        <label
          htmlFor="gender"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
        >
          <Users size={17} />
          Gender (Optional)
        </label>

        <select
          id="gender"
          value={formData.gender || ""}
          onChange={(e) =>
            updateFormData("gender", e.target.value)
          }
          className={inputStyle}
        >
          <option value="">Select your gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="non-binary">Non-binary</option>
          <option value="other">Other</option>
          <option value="prefer-not-to-say">
            Prefer not to say
          </option>
        </select>
      </div>

      {/* Information Box */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <p className="text-sm leading-relaxed text-emerald-800">
          <strong>Why do we ask for your age group?</strong>
          <br />
          Different age groups may respond differently
          to extreme temperatures, air pollution and
          changing environmental conditions. This
          information helps us tailor your health insights.
        </p>
      </div>
    </div>
  );
}

export default PersonalInfo;
