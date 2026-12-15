
import {
  Sunrise,
  Sunset,
  Gauge,
  Compass,
  CloudRain,
  Cloud,
  Droplets,
  Wind,
  Info,
  LoaderCircle,
} from "lucide-react";

import { useWeather } from "../../context/WeatherContext";

import {
  formatHumidity,
  formatWindSpeed,
  formatPrecipitation,
  getWindDirection,
} from "../../utils/weatherUtils";

function WeatherDetails() {
  const {
    currentWeather,
    dailyForecast,
    loading,
    error,
  } = useWeather();

  // Loading state
  if (loading) {
    return (
      <section className="space-y-4">

        <h2 className="text-xl font-bold text-gray-900">
          Detailed Weather Conditions
        </h2>

        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-xl bg-emerald-50 p-4"
        >
          <LoaderCircle
            size={20}
            className="animate-spin text-emerald-600"
          />

          <p className="text-sm text-emerald-700">
            Loading weather details...
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="mb-4 h-12 w-12 rounded-xl bg-gray-200" />

              <div className="mb-3 h-4 w-24 rounded bg-gray-200" />

              <div className="mb-3 h-7 w-20 rounded bg-gray-200" />

              <div className="h-3 w-full rounded bg-gray-100" />
            </div>
          ))}

        </div>

      </section>
    );
  }

  // Hide details if weather data is unavailable
  if (error || !currentWeather) {
    return null;
  }

  // Today's forecast information
  const today = dailyForecast[0];

  // Format atmospheric pressure
  const pressure = Number.isFinite(
    currentWeather.pressure
  )
    ? `${Math.round(currentWeather.pressure)} hPa`
    : "N/A";

  // Format cloud cover
  const cloudCover = Number.isFinite(
    currentWeather.cloudCover
  )
    ? `${Math.round(currentWeather.cloudCover)}%`
    : "N/A";

  // Detailed weather cards
  const weatherDetails = [
    {
      title: "Sunrise",
      value: today?.sunrise || "N/A",
      description: "Today's sunrise in local time",
      icon: Sunrise,
      iconStyle: "bg-orange-100 text-orange-600",
    },

    {
      title: "Sunset",
      value: today?.sunset || "N/A",
      description: "Today's sunset in local time",
      icon: Sunset,
      iconStyle: "bg-purple-100 text-purple-600",
    },

    {
      title: "Atmospheric Pressure",
      value: pressure,
      description: "Pressure at mean sea level",
      icon: Gauge,
      iconStyle: "bg-blue-100 text-blue-600",
    },

    {
      title: "Wind Direction",
      value: getWindDirection(
        currentWeather.windDirection
      ),
      description: Number.isFinite(
        currentWeather.windDirection
      )
        ? `Wind coming from ${Math.round(
            currentWeather.windDirection
          )}°`
        : "Wind direction unavailable",
      icon: Compass,
      iconStyle: "bg-cyan-100 text-cyan-600",
    },

    {
      title: "Precipitation",
      value: formatPrecipitation(
        currentWeather.precipitation
      ),
      description: "Recent total precipitation",
      icon: CloudRain,
      iconStyle: "bg-indigo-100 text-indigo-600",
    },

    {
      title: "Cloud Cover",
      value: cloudCover,
      description: "Percentage of sky covered by clouds",
      icon: Cloud,
      iconStyle: "bg-slate-100 text-slate-600",
    },

    {
      title: "Relative Humidity",
      value: formatHumidity(
        currentWeather.humidity
      ),
      description: "Moisture content relative to saturation",
      icon: Droplets,
      iconStyle: "bg-sky-100 text-sky-600",
    },

    {
      title: "Wind Speed",
      value: formatWindSpeed(
        currentWeather.windSpeed
      ),
      description: "Wind speed at 10 metres above ground",
      icon: Wind,
      iconStyle: "bg-teal-100 text-teal-600",
    },
  ];

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Detailed Weather Conditions
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Explore additional environmental conditions
          for your selected location.
        </p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {weatherDetails.map((detail) => {
          const Icon = detail.icon;

          return (
            <div
              key={detail.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              {/* Weather Icon */}
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${detail.iconStyle}`}
              >
                <Icon size={25} />
              </div>

              {/* Parameter Name */}
              <p className="text-sm font-medium text-gray-500">
                {detail.title}
              </p>

              {/* Parameter Value */}
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {detail.value}
              </h3>

              {/* Description */}
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                {detail.description}
              </p>

            </div>
          );
        })}

      </div>

      {/* Information Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={20}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>

          <p className="text-sm font-semibold text-blue-800">
            Understanding Weather Conditions
          </p>

          <p className="mt-1 text-xs leading-relaxed text-blue-700">
            These environmental parameters provide
            additional context about local weather.
            Sunrise and sunset are displayed in the
            selected location's local time. Weather
            information is provided by Open-Meteo
            and represents model-based estimates,
            not medical assessments.
          </p>

        </div>

      </div>

    </section>
  );
}

export default WeatherDetails;
