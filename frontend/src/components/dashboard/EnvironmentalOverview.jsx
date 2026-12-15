import {useAir} from "../../context/AirContext";

import {
  Thermometer,
  Wind,
  Droplets,
  Sun,
  Flower2,
  MapPin,
  RefreshCw,
  Info,
  LoaderCircle,
  AlertCircle,
  Clock,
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

import CitySearch from "../weather/CitySearch";

function EnvironmentalOverview() {
  const {
    selectedLocation,
    currentWeather,
    loading,
    error,
    lastUpdated,
    refreshWeather,
  } = useWeather();

  const air = useAir();
  const pollen = Object.values(air.data?.pollen || {}).filter(Number.isFinite);
  const uvLevel = getUVLevel(
    currentWeather?.uvIndex
  );

  const environmentalCards = [
    {
      title: "Temperature",
      value: formatTemperature(
        currentWeather?.temperature
      ),
      status:
        currentWeather?.condition?.label ||
        "Unavailable",
      description: `Feels like ${formatTemperature(
        currentWeather?.feelsLike
      )}`,
      icon: Thermometer,
      iconStyle: "bg-orange-100 text-orange-600",
      statusStyle: "bg-orange-50 text-orange-700",
    },

    {
      title: "Air Quality Index",
      value: air.data?.us_aqi ?? "N/A",
      status: air.loading ? "Loading" : air.error ? "Unavailable" : "US AQI",
      description: "Open-Meteo model estimate",
      icon: Wind,
      iconStyle: "bg-amber-100 text-amber-600",
      statusStyle: "bg-gray-100 text-gray-600",
    },

    {
      title: "Humidity",
      value: formatHumidity(
        currentWeather?.humidity
      ),
      status: "Relative Humidity",
      description: "Atmospheric moisture level",
      icon: Droplets,
      iconStyle: "bg-blue-100 text-blue-600",
      statusStyle: "bg-blue-50 text-blue-700",
    },

    {
      title: "UV Index",
      value: Number.isFinite(
        currentWeather?.uvIndex
      )
        ? currentWeather.uvIndex.toFixed(1)
        : "N/A",
      status: uvLevel.label,
      description: "Current hourly UV estimate",
      icon: Sun,
      iconStyle: "bg-yellow-100 text-yellow-600",
      statusStyle: `${uvLevel.background} ${uvLevel.color}`,
    },

    {
      title: "Wind Speed",
      value: formatWindSpeed(
        currentWeather?.windSpeed
      ),
      status: "Wind Conditions",
      description: "Wind speed at 10 metres",
      icon: Wind,
      iconStyle: "bg-cyan-100 text-cyan-600",
      statusStyle: "bg-cyan-50 text-cyan-700",
    },

    {
      title: "Pollen Level",
      value: pollen.length ? `${Math.max(...pollen).toFixed(1)}` : "N/A",
      status: pollen.length ? "Maximum species reading" : "Unavailable",
      description: "Grains/m³; regional coverage",
      icon: Flower2,
      iconStyle: "bg-purple-100 text-purple-600",
      statusStyle: "bg-gray-100 text-gray-600",
    },
  ];

  return (
    <section className="space-y-6">

      {/* City Search Component */}
      <CitySearch />

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Environmental Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Understand the environmental conditions
            that may affect your health.
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            loading
              ? "bg-blue-100 text-blue-700"
              : error || !currentWeather
              ? "bg-gray-100 text-gray-600"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {loading
            ? "Updating"
            : error || !currentWeather
            ? "Data Unavailable"
            : "Current Weather"}
        </span>

      </div>

      {/* Location and Refresh Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100">

            <MapPin
              size={23}
              className="text-emerald-600"
            />

          </div>

          <div className="min-w-0">

            <p className="text-xs text-gray-500">
              Selected Location
            </p>

            <p className="mt-1 break-words font-semibold text-gray-900">
              {formatLocationName(selectedLocation)}
            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={refreshWeather}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
        >

          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />

          {loading ? "Refreshing..." : "Refresh Data"}

        </button>

      </div>

      {/* Loading State */}
      {loading && (
        <div role="status" className="space-y-4">

          <div className="flex items-center justify-center gap-3 rounded-xl bg-emerald-50 p-4">

            <LoaderCircle
              size={21}
              className="animate-spin text-emerald-600"
            />

            <p className="text-sm font-medium text-emerald-700">
              Fetching weather information...
            </p>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (

              <div
                key={index}
                className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5"
              >

                <div className="mb-5 flex items-center justify-between">

                  <div className="h-12 w-12 rounded-xl bg-gray-200" />

                  <div className="h-4 w-24 rounded bg-gray-200" />

                </div>

                <div className="mb-3 h-8 w-24 rounded bg-gray-200" />

                <div className="mb-3 h-5 w-28 rounded-full bg-gray-100" />

                <div className="h-3 w-full rounded bg-gray-100" />

              </div>

            ))}

          </div>

        </div>
      )}

      {/* Error State */}
      {!loading && (error || !currentWeather) && (

        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-8 text-center"
        >

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

            <AlertCircle
              size={32}
              className="text-red-500"
            />

          </div>

          <h3 className="text-lg font-bold text-gray-900">
            Unable to Retrieve Weather
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
            {error ||
              "Weather information is currently unavailable."}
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

      )}

      {/* Environmental Cards */}
      {!loading && !error && currentWeather && (

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {environmentalCards.map((card) => {

            const Icon = card.icon;

            return (

              <div
                key={card.title}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                <div className="mb-5 flex items-center justify-between gap-3">

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
                  >

                    <Icon size={25} />

                  </div>

                  <p className="text-right text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                </div>

                <h3 className="text-3xl font-bold text-gray-900">
                  {card.value}
                </h3>

                <span
                  className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${card.statusStyle}`}
                >
                  {card.status}
                </span>

                <p className="mt-3 text-xs leading-relaxed text-gray-500">
                  {card.description}
                </p>

              </div>

            );

          })}

        </div>

      )}

      {/* Last Updated Information */}
      {!loading && !error && currentWeather && lastUpdated && (

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">

          <div className="flex items-center gap-2">

            <Clock size={15} />

            <span>
              Last fetched:{" "}
              {lastUpdated.toLocaleTimeString("en-IN")}
              {" "}(device time)
            </span>

          </div>

          <span>
            Weather data time:{" "}
            {formatWeatherTime(currentWeather.time)}
            {" "}({currentWeather.timezone || "Local time"})
          </span>

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-600 hover:underline"
          >
            Powered by Open-Meteo
          </a>

        </div>

      )}

      {/* Data Information Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={20}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>

          <p className="text-sm font-semibold text-blue-800">
            About Environmental Data
          </p>

          <p className="mt-1 text-xs leading-relaxed text-blue-700">
            Weather readings are model-based estimates
            provided by Open-Meteo. Actual local conditions
            may vary. Air quality and pollen are model estimates; pollen coverage varies by region. Historical charts remain demonstration data.
          </p>

        </div>

      </div>

    </section>
  );
}

export default EnvironmentalOverview;
