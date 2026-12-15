
// Open-Meteo Weather API
const WEATHER_API_URL =
  "https://api.open-meteo.com/v1/forecast";

// Fetch current weather and seven-day forecast
export async function getWeatherData(
  latitude,
  longitude,
  signal
) {
  // Validate coordinates
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    throw new Error("Invalid location coordinates.");
  }

  try {
    // Configure API request parameters
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),

      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "precipitation",
        "rain",
        "weather_code",
        "cloud_cover",
        "pressure_msl",
        "wind_speed_10m",
        "wind_direction_10m",
      ].join(","),

      hourly: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "precipitation_probability",
        "weather_code",
        "uv_index",
        "wind_speed_10m",
      ].join(","),

      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "apparent_temperature_max",
        "apparent_temperature_min",
        "sunrise",
        "sunset",
        "uv_index_max",
        "precipitation_sum",
        "precipitation_probability_max",
        "wind_speed_10m_max",
      ].join(","),

      temperature_unit: "celsius",
      wind_speed_unit: "kmh",
      precipitation_unit: "mm",
      timezone: "auto",
      forecast_days: "7",
    });

    // Send request to Open-Meteo
    const response = await fetch(
      `${WEATHER_API_URL}?${params.toString()}`,
      { signal }
    );

    // Handle API errors
    if (!response.ok) {
      if (response.status === 429) {
        throw new Error(
          "Too many weather requests. Please try again later."
        );
      }

      throw new Error(
        `Weather request failed: ${response.status}`
      );
    }

    // Convert response into JavaScript object
    const data = await response.json();

    // Validate API response
    if (
      data.error ||
      !data.current ||
      !data.hourly ||
      !data.daily
    ) {
      throw new Error(
        "Incomplete weather data received."
      );
    }

    return data;

  } catch (error) {
    // Allow cancelled requests to be handled separately
    if (error.name === "AbortError") {
      throw error;
    }

    console.error("Weather API Error:", error.message);

    throw new Error(
      error.message ||
      "Unable to retrieve weather information."
    );
  }
}
