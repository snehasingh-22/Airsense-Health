
import {
  Bell,
  Thermometer,
  Wind,
  Flower2,
  Sun,
  CloudLightning,
  HeartPulse,
  Globe,
  Clock,
  Mail,
  Smartphone,
  Info,
} from "lucide-react";

const alertTypes = [
  {
    id: "temperature",
    title: "Extreme Temperature Alerts",
    description: "Heatwaves, cold spells and extreme temperatures",
    icon: Thermometer,
  },
  {
    id: "air-quality",
    title: "Air Quality Alerts",
    description: "Poor AQI and increasing pollution levels",
    icon: Wind,
  },
  {
    id: "pollen",
    title: "Pollen and Allergy Alerts",
    description: "High pollen levels and environmental triggers",
    icon: Flower2,
  },
  {
    id: "uv",
    title: "UV Radiation Alerts",
    description: "High UV index and sun exposure warnings",
    icon: Sun,
  },
  {
    id: "severe-weather",
    title: "Severe Weather Alerts",
    description: "Storms, heavy rainfall and severe weather",
    icon: CloudLightning,
  },
  {
    id: "health-risk",
    title: "Personalized Health Risk Alerts",
    description: "Environmental risks based on your health profile",
    icon: HeartPulse,
  },
  {
    id: "climate-adaptation",
    title: "Climate Adaptation Tips",
    description: "Guidance for adapting to changing climates",
    icon: Globe,
  },
];

const deliveryMethods = [
  {
    id: "in-app",
    title: "In-App Notifications",
    icon: Bell,
  },
  {
    id: "email",
    title: "Email Notifications",
    icon: Mail,
  },
  {
    id: "push",
    title: "Push Notifications",
    icon: Smartphone,
  },
];

function AlertPreferences({ formData, updateFormData }) {
  const selectedAlerts = formData.alertTypes || [];
  const selectedMethods = formData.deliveryMethods || [];

  const toggleSelection = (field, selectedItems, id) => {
    const updatedItems = selectedItems.includes(id)
      ? selectedItems.filter((item) => item !== id)
      : [...selectedItems, id];

    updateFormData(field, updatedItems);
  };

  return (
    <div className="space-y-6">
      {/* Section Heading */}
      <div>
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
          <Bell className="h-7 w-7 text-emerald-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Alert Preferences
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Customize the environmental alerts and
          health insights you would like to receive.
        </p>
      </div>

      {/* Alert Types */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">
            Choose Your Alerts
          </h3>

          <button
            type="button"
            onClick={() =>
              updateFormData(
                "alertTypes",
                selectedAlerts.length === alertTypes.length
                  ? []
                  : alertTypes.map((alert) => alert.id)
              )
            }
            className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            {selectedAlerts.length === alertTypes.length
              ? "Deselect All"
              : "Select All"}
          </button>
        </div>

        <div className="space-y-3">
          {alertTypes.map((alert) => {
            const Icon = alert.icon;

            const isSelected =
              selectedAlerts.includes(alert.id);

            return (
              <button
                key={alert.id}
                type="button"
                role="switch"
                aria-checked={isSelected}
                aria-label={alert.title}
                onClick={() =>
                  toggleSelection(
                    "alertTypes",
                    selectedAlerts,
                    alert.id
                  )
                }
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-emerald-400 bg-emerald-50"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  <Icon size={22} />
                </div>

                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-800">
                    {alert.title}
                  </h4>

                  <p className="mt-1 text-xs text-gray-500">
                    {alert.description}
                  </p>
                </div>

                {/* Toggle Switch */}
                <div
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                    isSelected
                      ? "bg-emerald-500"
                      : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                      isSelected
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notification Frequency */}
      <div>
        <label
          htmlFor="notificationFrequency"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
        >
          <Clock size={17} />
          Notification Frequency
        </label>

        <select
          id="notificationFrequency"
          value={formData.notificationFrequency || ""}
          onChange={(e) =>
            updateFormData(
              "notificationFrequency",
              e.target.value
            )
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        >
          <option value="">Select frequency</option>
          <option value="real-time">
            Real-Time Alerts
          </option>
          <option value="daily">
            Daily Summary
          </option>
          <option value="weekly">
            Weekly Summary
          </option>
          <option value="critical-only">
            High-Risk Alerts Only
          </option>
        </select>
      </div>

      {/* Notification Delivery Methods */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">
          Preferred Notification Method
        </h3>

        <div className="grid gap-3 sm:grid-cols-3">
          {deliveryMethods.map((method) => {
            const Icon = method.icon;

            const isSelected =
              selectedMethods.includes(method.id);

            return (
              <button
                key={method.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  toggleSelection(
                    "deliveryMethods",
                    selectedMethods,
                    method.id
                  )
                }
                className={`flex flex-col items-center gap-3 rounded-xl border p-4 text-center transition ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-emerald-300"
                }`}
              >
                <Icon size={25} />

                <span className="text-sm font-medium">
                  {method.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Information Box */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
        <Info
          size={22}
          className="mt-1 shrink-0 text-emerald-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-emerald-800">
            Stay Informed, Stay Prepared
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-emerald-700">
            You can choose which environmental updates
            you want to receive. Notification preferences
            will be activated when our notification
            service is available.
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-xs leading-relaxed text-gray-500">
        Airsense Health alerts are informational and
        should not replace official emergency warnings
        or professional medical advice.
      </p>
    </div>
  );
}

export default AlertPreferences;
