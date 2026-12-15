
import { MapPin, Globe, Map, Plane } from "lucide-react";

function LocationInfo({ formData, updateFormData }) {
  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  const labelStyle =
    "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700";

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <MapPin className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Location Information
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Help us understand your current environment
          and the climate conditions you experience.
        </p>
      </div>

      {/* Current City */}
      <div>
        <label htmlFor="city" className={labelStyle}>
          <MapPin size={17} />
          Current City
          <span className="text-red-500">*</span>
        </label>

        <input
          id="city"
          type="text"
          placeholder="e.g. Chennai"
          value={formData.city || ""}
          onChange={(e) =>
            updateFormData("city", e.target.value)
          }
          className={inputStyle}
          required
        />
      </div>

      {/* State and Country */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="state" className={labelStyle}>
            <Map size={17} />
            State / Region
          </label>

          <input
            id="state"
            type="text"
            placeholder="e.g. Tamil Nadu"
            value={formData.state || ""}
            onChange={(e) =>
              updateFormData("state", e.target.value)
            }
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="country" className={labelStyle}>
            <Globe size={17} />
            Country
            <span className="text-red-500">*</span>
          </label>

          <input
            id="country"
            type="text"
            placeholder="e.g. India"
            value={formData.country || ""}
            onChange={(e) =>
              updateFormData("country", e.target.value)
            }
            className={inputStyle}
            required
          />
        </div>
      </div>

      {/* Recent Relocation */}
      <div>
        <label
          htmlFor="recentlyRelocated"
          className={labelStyle}
        >
          <Plane size={17} />
          Have you relocated in the past 6 months?
        </label>

        <select
          id="recentlyRelocated"
          value={formData.recentlyRelocated || ""}
          onChange={(e) => {
            updateFormData(
              "recentlyRelocated",
              e.target.value
            );

            if (e.target.value !== "yes") {
              updateFormData("previousCity", "");
              updateFormData("previousClimate", "");
            }
          }}
          className={inputStyle}
        >
          <option value="">Select an option</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Conditional Relocation Details */}
      {formData.recentlyRelocated === "yes" && (
        <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 className="font-semibold text-emerald-800">
            Previous Location Details
          </h3>

          <div>
            <label
              htmlFor="previousCity"
              className={labelStyle}
            >
              Previous City
            </label>

            <input
              id="previousCity"
              type="text"
              placeholder="e.g. New Delhi"
              value={formData.previousCity || ""}
              onChange={(e) =>
                updateFormData(
                  "previousCity",
                  e.target.value
                )
              }
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="previousClimate"
              className={labelStyle}
            >
              Previous Climate Type
            </label>

            <select
              id="previousClimate"
              value={formData.previousClimate || ""}
              onChange={(e) =>
                updateFormData(
                  "previousClimate",
                  e.target.value
                )
              }
              className={inputStyle}
            >
              <option value="">
                Select climate type
              </option>
              <option value="hot-dry">
                Hot and Dry
              </option>
              <option value="hot-humid">
                Hot and Humid
              </option>
              <option value="cold">Cold</option>
              <option value="temperate">
                Moderate / Temperate
              </option>
              <option value="tropical">
                Tropical
              </option>
              <option value="mountainous">
                Mountainous
              </option>
              <option value="not-sure">
                Not Sure
              </option>
            </select>
          </div>
        </div>
      )}

      {/* Information Box */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <p className="text-sm leading-relaxed text-emerald-800">
          <strong>Why is location important?</strong>
          <br />
          Changes in temperature, humidity, air quality
          and climate may affect your health. Your
          location helps us provide relevant environmental
          insights and climate adaptation guidance.
        </p>
      </div>
    </div>
  );
}

export default LocationInfo;
