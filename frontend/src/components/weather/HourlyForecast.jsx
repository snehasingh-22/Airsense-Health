
import {
  Clock,
  Droplets,
  Wind,
  Sun,
  CloudRain,
  Info,
  LoaderCircle,
} from "lucide-react";

import { useWeather } from "../../context/WeatherContext";

import {
  getWeatherCondition,
  formatTemperature,
  formatWeatherTime,
  formatHumidity,
  formatWindSpeed,
  formatWeatherDate,
} from "../../utils/weatherUtils";

function HourlyForecast() {
  const {
    hourlyForecast,
    currentWeather,
    weatherData,
    loading,
    error,
  } = useWeather();

  // Loading state
  if (loading) {
    return (
      <section className="space-y-4">

        <h2 className="text-xl font-bold text-gray-900">
          Hourly Forecast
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
            Loading hourly forecast...
          </p>
        </div>

      </section>
    );
  }

  // Hide forecast when the weather request fails
  if (error || !currentWeather) {
    return null;
  }

  // Handle unavailable hourly data
  if (!Array.isArray(hourlyForecast?.time)) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">
          Hourly forecast is currently unavailable.
        </p>
      </div>
    );
  }

  // Find the current hour in the forecast
  const currentHour = currentWeather.time
    ? currentWeather.time.slice(0, 13) + ":00"
    : null;

  const startIndex = currentHour
    ? hourlyForecast.time.indexOf(currentHour)
    : -1;

  if (startIndex === -1) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">
          Unable to match the current forecast hour.
        </p>
      </div>
    );
  }

  // Determine daytime using sunrise and sunset
  function getIsDay(time) {
    const date = time.slice(0, 10);

    const daily = weatherData?.daily;

    const dayIndex = daily?.time?.indexOf(date) ?? -1;

    if (dayIndex === -1) {
      return undefined;
    }

    const sunrise = daily.sunrise?.[dayIndex];
    const sunset = daily.sunset?.[dayIndex];

    if (!sunrise || !sunset) {
      return undefined;
    }

    return time >= sunrise && time < sunset ? 1 : 0;
  }

  // Extract up to 24 hourly forecast entries
  const forecast = hourlyForecast.time
    .slice(startIndex, startIndex + 24)
    .map((time, index) => {

      const dataIndex = startIndex + index;

      const weatherCode =
        hourlyForecast.weather_code?.[dataIndex];

      const isDay = getIsDay(time);

      return {
        time,

        label:
          index === 0
            ? "Current Hour"
            : formatWeatherTime(time),

        date: formatWeatherDate(time),

        temperature:
          hourlyForecast.temperature_2m?.[dataIndex] ?? null,

        feelsLike:
          hourlyForecast.apparent_temperature?.[dataIndex] ?? null,

        humidity:
          hourlyForecast.relative_humidity_2m?.[dataIndex] ?? null,

        precipitationProbability:
          hourlyForecast.precipitation_probability?.[dataIndex] ?? null,

        windSpeed:
          hourlyForecast.wind_speed_10m?.[dataIndex] ?? null,

        uvIndex:
          hourlyForecast.uv_index?.[dataIndex] ?? null,

        condition: getWeatherCondition(
          weatherCode,
          isDay
        ),

        isDay,
      };
    });

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <div className="flex items-center gap-2">

            <Clock
              size={24}
              className="text-emerald-600"
            />

            <h2 className="text-xl font-bold text-gray-900">
              Hourly Forecast
            </h2>

          </div>

          <p className="mt-2 text-sm text-gray-500">
            Explore expected weather conditions over
            the next 24 hours.
          </p>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {forecast.length} Hourly Readings
        </span>

      </div>

      {/* Forecast Container */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

        <p className="mb-4 text-xs text-gray-500">
          Scroll horizontally to explore the forecast.
          All times are local to the selected city.
        </p>

        {/* Horizontally Scrollable Cards */}
        <div
          tabIndex={0}
          aria-label="Hourly weather forecast"
          className="flex gap-3 overflow-x-auto pb-4"
        >

          {forecast.map((hour, index) => {

            const WeatherIcon = hour.condition.icon;

            return (
              <div
                key={`${hour.time}-${index}`}
                className={`min-w-[155px] shrink-0 rounded-2xl border p-4 text-center transition hover:shadow-md ${
                  index === 0
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-gray-100 bg-gray-50"
                }`}
              >

                {/* Forecast Time */}
                <p className={`text-sm font-semibold ${
                  index === 0
                    ? "text-emerald-700"
                    : "text-gray-700"
                }`}>
                  {hour.label}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {hour.date}
                </p>

                {/* Weather Icon */}
                <div className="my-5 flex justify-center">

                  <WeatherIcon
                    size={40}
                    strokeWidth={1.7}
                    className={
                      hour.isDay === 0
                        ? "text-indigo-500"
                        : "text-amber-500"
                    }
                  />

                </div>

                {/* Temperature */}
                <h3 className="text-2xl font-bold text-gray-900">
                  {formatTemperature(hour.temperature)}
                </h3>

                <p className="mt-2 min-h-8 text-xs text-gray-500">
                  {hour.condition.label}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Feels like{" "}
                  {formatTemperature(hour.feelsLike)}
                </p>

                {/* Additional Weather Parameters */}
                <div className="mt-4 space-y-3 border-t border-gray-200 pt-4">

                  {/* Precipitation Probability */}
                  <div className="flex items-center justify-between gap-2">

                    <div className="flex items-center gap-1">
                      <CloudRain
                        size={15}
                        className="text-blue-500"
                      />

                      <span className="text-xs text-gray-500">
                        Rain
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-gray-700">
                      {Number.isFinite(
                        hour.precipitationProbability
                      )
                        ? `${hour.precipitationProbability}%`
                        : "N/A"}
                    </span>

                  </div>

                  {/* Humidity */}
                  <div className="flex items-center justify-between gap-2">

                    <div className="flex items-center gap-1">
                      <Droplets
                        size={15}
                        className="text-cyan-500"
                      />

                      <span className="text-xs text-gray-500">
                        Humidity
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-gray-700">
                      {formatHumidity(hour.humidity)}
                    </span>

                  </div>

                  {/* Wind Speed */}
                  <div className="flex items-center justify-between gap-2">

                    <div className="flex items-center gap-1">
                      <Wind
                        size={15}
                        className="text-teal-500"
                      />

                      <span className="text-xs text-gray-500">
                        Wind
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-gray-700">
                      {formatWindSpeed(hour.windSpeed)}
                    </span>

                  </div>

                  {/* UV Index */}
                  <div className="flex items-center justify-between gap-2">

                    <div className="flex items-center gap-1">
                      <Sun
                        size={15}
                        className="text-amber-500"
                      />

                      <span className="text-xs text-gray-500">
                        UV
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-gray-700">
                      {Number.isFinite(hour.uvIndex)
                        ? hour.uvIndex.toFixed(1)
                        : "N/A"}
                    </span>

                  </div>

                </div>

              </div>
            );
          })}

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
            About Hourly Forecasts
          </p>

          <p className="mt-1 text-xs leading-relaxed text-blue-700">
            Hourly forecasts are model-based predictions
            provided by Open-Meteo and may change as
            weather conditions evolve. Rain probability
            represents the likelihood of precipitation,
            not the expected amount of rainfall.
          </p>

        </div>

      </div>

    </section>
  );
}

export default HourlyForecast;
