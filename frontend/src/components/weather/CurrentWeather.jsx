
import {
  MapPin,
  Droplets,
  Wind,
  Sun,
  RefreshCw,
  Clock,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useWeather } from "../../context/WeatherContext";

import {
  formatTemperature,
  formatHumidity,
  formatWindSpeed,
  formatWeatherTime,
  getUVLevel,
} from "../../utils/weatherUtils";

import {
  formatLocationName,
} from "../../services/geocodingService";

function CurrentWeather() {
  const {
    selectedLocation,
    currentWeather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
  } = useWeather();

  // Loading state
  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-72 flex-col items-center justify-center rounded-3xl bg-emerald-50 p-8"
      >
        <LoaderCircle
          size={40}
          className="mb-4 animate-spin text-emerald-600"
        />

        <h3 className="font-semibold text-emerald-800">
          Fetching Weather Information
        </h3>

        <p className="mt-2 text-sm text-emerald-600">
          Please wait while we retrieve the latest data.
        </p>
      </div>
    );
  }

  // Error state
  if (error || !currentWeather) {
    return (
      <div
        role="alert"
        className="rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm"
      >
        <AlertCircle
          size={40}
          className="mx-auto mb-4 text-red-500"
        />

        <h3 className="text-lg font-bold text-gray-900">
          Weather Information Unavailable
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {error || "Unable to retrieve weather data."}
        </p>

        <button
          type="button"
          onClick={refreshWeather}
          className="mx-auto mt-5 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
        >
          <RefreshCw size={17} />
          Try Again
        </button>
      </div>
    );
  }

  // Dynamic weather icon
  const WeatherIcon = currentWeather.condition.icon;

  // UV index category
  const uvLevel = getUVLevel(
    currentWeather.uvIndex
  );

  // Daytime and nighttime backgrounds
  const background =
    currentWeather.isDay === 0
      ? "from-slate-950 via-slate-800 to-indigo-900"
      : "from-emerald-700 via-emerald-600 to-teal-500";

  // Weather statistics
  const weatherStats = [
    {
      title: "Humidity",
      value: formatHumidity(
        currentWeather.humidity
      ),
      icon: Droplets,
      description: "Relative humidity",
    },
    {
      title: "Wind Speed",
      value: formatWindSpeed(
        currentWeather.windSpeed
      ),
      icon: Wind,
      description: "At 10 metres",
    },
    {
      title: "UV Index",
      value: Number.isFinite(
        currentWeather.uvIndex
      )
        ? currentWeather.uvIndex.toFixed(1)
        : "N/A",
      icon: Sun,
      description: uvLevel.label,
    },
  ];

  return (
    <section className="space-y-4">

      {/* Main Weather Card */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${background} p-6 text-white shadow-lg sm:p-8`}
      >

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative z-10">

          {/* Location and Refresh Button */}
          <div className="flex flex-wrap items-start justify-between gap-4">

            <div>
              <p className="text-sm font-medium text-white/70">
                Current Weather
              </p>

              <div className="mt-2 flex items-center gap-2">

                <MapPin
                  size={19}
                  className="shrink-0 text-white/80"
                />

                <h2 className="text-lg font-semibold">
                  {formatLocationName(selectedLocation)}
                </h2>

              </div>

              <div className="mt-2 flex items-center gap-2 text-xs text-white/70">

                <Clock size={14} />

                <span>
                  {formatWeatherTime(currentWeather.time)}
                  {" • "}
                  {currentWeather.timezone || "Local time"}
                </span>

              </div>
            </div>

            <button
              type="button"
              onClick={refreshWeather}
              aria-label="Refresh weather information"
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium transition hover:bg-white/20"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

          </div>

          {/* Main Temperature Display */}
          <div className="flex flex-wrap items-center justify-between gap-6 py-10">

            <div>

              <h1 className="text-6xl font-bold tracking-tight sm:text-8xl">
                {formatTemperature(
                  currentWeather.temperature
                )}
              </h1>

              <p className="mt-3 text-xl font-medium sm:text-2xl">
                {currentWeather.condition.label}
              </p>

              <p className="mt-2 text-sm text-white/80 sm:text-base">
                Feels like{" "}
                {formatTemperature(
                  currentWeather.feelsLike
                )}
              </p>

            </div>

            {/* Dynamic Weather Icon */}
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/10 sm:h-40 sm:w-40">

              <WeatherIcon
                className={`h-16 w-16 sm:h-24 sm:w-24 ${
                  currentWeather.isDay === 0
                    ? "text-blue-100"
                    : "text-yellow-200"
                }`}
                strokeWidth={1.5}
              />

            </div>

          </div>

          {/* Weather Statistics */}
          <div className="grid grid-cols-1 gap-4 border-t border-white/20 pt-6 sm:grid-cols-3">

            {weatherStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-white/10 bg-white/10 p-4"
                >

                  <div className="mb-3 flex items-center gap-2">

                    <Icon
                      size={20}
                      className="text-white/80"
                    />

                    <p className="text-sm text-white/80">
                      {stat.title}
                    </p>

                  </div>

                  <p className="text-2xl font-bold">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-white/70">
                    {stat.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* Data Source and Update Time */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-gray-500">

        <div className="flex items-center gap-2">

          <Clock size={15} />

          <span>
            Last fetched:{" "}
            {lastUpdated
              ? lastUpdated.toLocaleTimeString("en-IN")
              : "N/A"}
            {" "}(device time)
          </span>

        </div>

        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-emerald-600 hover:underline"
        >
          Weather data by Open-Meteo
        </a>

      </div>

      <p className="px-1 text-xs leading-relaxed text-gray-500">
        Current weather readings are model-based
        estimates. Actual local conditions may vary.
      </p>

    </section>
  );
}

export default CurrentWeather;
