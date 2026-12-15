
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { getWeatherData } from "../services/weatherService";

import {
  getWeatherCondition,
  getCurrentUVIndex,
  getDailyForecast,
} from "../utils/weatherUtils";

// Create Weather Context
const WeatherContext = createContext(null);

// Default location for initial development
const DEFAULT_LOCATION = {
  id: 1264527,
  name: "Chennai",
  state: "Tamil Nadu",
  country: "India",
  countryCode: "IN",
  latitude: 13.08784,
  longitude: 80.27847,
  timezone: "Asia/Kolkata",
};

// Custom hook for accessing weather context
export function useWeather() {
  const context = useContext(WeatherContext);

  if (!context) {
    throw new Error(
      "useWeather must be used within WeatherProvider"
    );
  }

  return context;
}

// Weather Context Provider
export function WeatherProvider({ children }) {

  // Selected location
  const [selectedLocation, setSelectedLocation] =
    useState(DEFAULT_LOCATION);

  // Raw weather API response
  const [weatherData, setWeatherData] =
    useState(null);

  // Loading and error states
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Last successful update
  const [lastUpdated, setLastUpdated] =
    useState(null);

  // Trigger manual weather refresh
  const [refreshKey, setRefreshKey] =
    useState(0);

  // Fetch weather whenever the location changes
  // or a manual refresh is requested
  useEffect(() => {
    const controller = new AbortController();

    let isActive = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");
      setWeatherData(null);
      setLastUpdated(null);

      try {
        const data = await getWeatherData(
          selectedLocation.latitude,
          selectedLocation.longitude,
          controller.signal
        );

        if (!isActive) {
          return;
        }

        setWeatherData(data);
        setLastUpdated(new Date());

      } catch (err) {
        if (
          err.name === "AbortError" ||
          !isActive
        ) {
          return;
        }

        setError(
          err.message ||
          "Unable to retrieve weather information."
        );

      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    // Cancel outdated requests
    return () => {
      isActive = false;
      controller.abort();
    };

  }, [selectedLocation, refreshKey]);

  // Change the selected city
  const changeLocation = useCallback((location) => {

    if (
      !location ||
      !Number.isFinite(location.latitude) ||
      !Number.isFinite(location.longitude) ||
      location.latitude < -90 ||
      location.latitude > 90 ||
      location.longitude < -180 ||
      location.longitude > 180
    ) {
      return false;
    }

    setWeatherData(null);
    setLastUpdated(null);
    setError("");
    setLoading(true);

    setSelectedLocation({ ...location });

    return true;

  }, []);

  // Manually refresh weather information
  const refreshWeather = useCallback(() => {
    setRefreshKey((previous) => previous + 1);
  }, []);

  // Extract current weather information
  const currentWeather = weatherData?.current
    ? {
        temperature:
          weatherData.current.temperature_2m ?? null,

        feelsLike:
          weatherData.current.apparent_temperature ?? null,

        humidity:
          weatherData.current.relative_humidity_2m ?? null,

        windSpeed:
          weatherData.current.wind_speed_10m ?? null,

        windDirection:
          weatherData.current.wind_direction_10m ?? null,

        precipitation:
          weatherData.current.precipitation ?? null,

        rain:
          weatherData.current.rain ?? null,

        pressure:
          weatherData.current.pressure_msl ?? null,

        cloudCover:
          weatherData.current.cloud_cover ?? null,

        weatherCode:
          weatherData.current.weather_code ?? null,

        isDay:
          weatherData.current.is_day ?? null,

        condition: getWeatherCondition(
          weatherData.current.weather_code,
          weatherData.current.is_day
        ),

        uvIndex: getCurrentUVIndex(weatherData),

        time:
          weatherData.current.time ?? null,

        timezone:
          weatherData.timezone ?? null,
      }
    : null;

  // Extract seven-day forecast
  const dailyForecast = getDailyForecast(weatherData);

  // Extract hourly forecast
  const hourlyForecast =
    weatherData?.hourly ?? null;

  // Shared context values
  const value = {
    selectedLocation,
    weatherData,
    currentWeather,
    dailyForecast,
    hourlyForecast,
    loading,
    error,
    lastUpdated,
    changeLocation,
    refreshWeather,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
}

export default WeatherContext;
