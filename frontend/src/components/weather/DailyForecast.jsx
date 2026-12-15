
import {
  CalendarDays,
  Thermometer,
  CloudRain,
  Droplets,
  Wind,
  Sun,
  Info,
  LoaderCircle,
} from "lucide-react";

import { useWeather } from "../../context/WeatherContext";

import {
  formatTemperature,
  formatWindSpeed,
  formatPrecipitation,
  getUVLevel,
} from "../../utils/weatherUtils";

function DailyForecast() {
  const {
    dailyForecast,
    loading,
    error,
  } = useWeather();

  // Loading state
  if (loading) {
    return (
      <section className="space-y-4">

        <h2 className="text-xl font-bold text-gray-900">
          7-Day Weather Forecast
        </h2>

        <div
          role="status"
          className="flex items-center justify-center gap-3 rounded-xl bg-emerald-50 p-5"
        >
          <LoaderCircle
            size={21}
            className="animate-spin text-emerald-600"
          />

          <p className="text-sm text-emerald-700">
            Loading daily forecast...
          </p>
        </div>

      </section>
    );
  }

  // Hide forecast when API request fails
  if (error) {
    return null;
  }

  // Handle unavailable forecast data
  if (
    !Array.isArray(dailyForecast) ||
    dailyForecast.length === 0
  ) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">
          Daily weather forecast is currently unavailable.
        </p>
      </div>
    );
  }

  const forecast = dailyForecast.slice(0, 7);

  // Calculate overall temperature range
  const temperatures = forecast
    .flatMap((day) => [
      day.minTemperature,
      day.maxTemperature,
    ])
    .filter(Number.isFinite);

  const overallMin = temperatures.length
    ? Math.min(...temperatures)
    : 0;

  const overallMax = temperatures.length
    ? Math.max(...temperatures)
    : 0;

  const temperatureRange = Math.max(
    overallMax - overallMin,
    1
  );

  // Calculate temperature bar position
  function getTemperatureBar(min, max) {
    if (
      !Number.isFinite(min) ||
      !Number.isFinite(max) ||
      max < min
    ) {
      return null;
    }

    return {
      left: `${
        ((min - overallMin) / temperatureRange) * 100
      }%`,

      width: `${
        ((max - min) / temperatureRange) * 100
      }%`,
    };
  }

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>

          <div className="flex items-center gap-2">

            <CalendarDays
              size={24}
              className="text-emerald-600"
            />

            <h2 className="text-xl font-bold text-gray-900">
              7-Day Weather Forecast
            </h2>

          </div>

          <p className="mt-2 text-sm text-gray-500">
            Plan ahead with upcoming weather
            and environmental conditions.
          </p>

        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {forecast.length}-Day Outlook
        </span>

      </div>

      {/* Temperature Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">

            <Thermometer
              size={25}
              className="text-blue-600"
            />

          </div>

          <div>

            <p className="text-sm text-blue-700">
              Lowest Forecast Temperature
            </p>

            <h3 className="mt-1 text-2xl font-bold text-blue-900">
              {formatTemperature(
                temperatures.length
                  ? overallMin
                  : null
              )}
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100">

            <Thermometer
              size={25}
              className="text-orange-600"
            />

          </div>

          <div>

            <p className="text-sm text-orange-700">
              Highest Forecast Temperature
            </p>

            <h3 className="mt-1 text-2xl font-bold text-orange-900">
              {formatTemperature(
                temperatures.length
                  ? overallMax
                  : null
              )}
            </h3>

          </div>

        </div>

      </div>

      {/* Daily Forecast Container */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {forecast.map((day, index) => {

          const WeatherIcon = day.condition.icon;

          const uvLevel = getUVLevel(day.uvIndex);

          const temperatureBar = getTemperatureBar(
            day.minTemperature,
            day.maxTemperature
          );

          return (
            <div
              key={day.date}
              className={`border-b border-gray-100 p-5 transition last:border-b-0 hover:bg-gray-50 ${
                index === 0 ? "bg-emerald-50/40" : ""
              }`}
            >

              {/* Main Daily Forecast Row */}
              <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">

                {/* Date */}
                <div>

                  <h3 className={`font-semibold ${
                    index === 0
                      ? "text-emerald-700"
                      : "text-gray-900"
                  }`}>
                    {index === 0
                      ? "Today"
                      : index === 1
                      ? "Tomorrow"
                      : day.formattedDate}
                  </h3>

                  {index < 2 && (
                    <p className="mt-1 text-xs text-gray-500">
                      {day.formattedDate}
                    </p>
                  )}

                </div>

                {/* Weather Condition */}
                <div className="flex items-center gap-3">

                  <WeatherIcon
                    size={34}
                    strokeWidth={1.7}
                    className="shrink-0 text-amber-500"
                  />

                  <p className="text-sm text-gray-600">
                    {day.condition.label}
                  </p>

                </div>

                {/* Temperature Range */}
                <div className="flex items-center gap-3">

                  <span className="min-w-12 text-sm font-medium text-blue-600">
                    {formatTemperature(
                      day.minTemperature
                    )}
                  </span>

                  <div
                    className="relative h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
                    aria-hidden="true"
                  >

                    {temperatureBar && (
                      <div
                        className="absolute top-0 h-full rounded-full bg-gradient-to-r from-blue-400 via-emerald-400 to-orange-400"
                        style={temperatureBar}
                      />
                    )}

                  </div>

                  <span className="min-w-12 text-right text-sm font-semibold text-orange-600">
                    {formatTemperature(
                      day.maxTemperature
                    )}
                  </span>

                </div>

              </div>

              {/* Additional Daily Parameters */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 sm:grid-cols-4">

                {/* Precipitation Probability */}
                <div className="rounded-xl bg-gray-50 p-3">

                  <div className="flex items-center gap-2">

                    <CloudRain
                      size={17}
                      className="text-blue-500"
                    />

                    <p className="text-xs text-gray-500">
                      Precipitation Chance
                    </p>

                  </div>

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    {Number.isFinite(
                      day.precipitationProbability
                    )
                      ? `${day.precipitationProbability}%`
                      : "N/A"}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Daily maximum probability
                  </p>

                </div>

                {/* Precipitation Amount */}
                <div className="rounded-xl bg-gray-50 p-3">

                  <div className="flex items-center gap-2">

                    <Droplets
                      size={17}
                      className="text-cyan-500"
                    />

                    <p className="text-xs text-gray-500">
                      Precipitation
                    </p>

                  </div>

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    {formatPrecipitation(
                      day.precipitation
                    )}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Daily total
                  </p>

                </div>

                {/* Maximum Wind Speed */}
                <div className="rounded-xl bg-gray-50 p-3">

                  <div className="flex items-center gap-2">

                    <Wind
                      size={17}
                      className="text-teal-500"
                    />

                    <p className="text-xs text-gray-500">
                      Max Wind Speed
                    </p>

                  </div>

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    {formatWindSpeed(day.windSpeed)}
                  </p>

                </div>

                {/* Maximum UV Index */}
                <div className="rounded-xl bg-gray-50 p-3">

                  <div className="flex items-center gap-2">

                    <Sun
                      size={17}
                      className="text-amber-500"
                    />

                    <p className="text-xs text-gray-500">
                      Max UV Index
                    </p>

                  </div>

                  <p className="mt-2 text-sm font-bold text-gray-800">
                    {Number.isFinite(day.uvIndex)
                      ? day.uvIndex.toFixed(1)
                      : "N/A"}
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-medium ${uvLevel.background} ${uvLevel.color}`}
                  >
                    {uvLevel.label}
                  </span>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* Temperature Legend */}
      <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500">

        <div className="flex items-center gap-2">

          <div className="h-3 w-3 rounded-full bg-blue-400" />

          Minimum Temperature

        </div>

        <div className="flex items-center gap-2">

          <div className="h-3 w-3 rounded-full bg-orange-400" />

          Maximum Temperature

        </div>

      </div>

      {/* Forecast Information */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={20}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>

          <p className="text-sm font-semibold text-blue-800">
            About the 7-Day Forecast
          </p>

          <p className="mt-1 text-xs leading-relaxed text-blue-700">
            Weather forecasts are model-based predictions
            provided by Open-Meteo. Forecast accuracy
            generally decreases further into the future.
            Temperature bars represent each day's minimum
            and maximum temperatures relative to the
            overall forecast range. These forecasts are
            environmental information, not personalized
            medical risk assessments.
          </p>

        </div>

      </div>

    </section>
  );
}

export default DailyForecast;
