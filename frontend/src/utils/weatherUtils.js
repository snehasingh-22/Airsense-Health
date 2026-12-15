
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudLightning,
  CloudSunRain,
  CloudMoonRain,
  CloudHail,
  CloudOff,
} from "lucide-react";

// Open-Meteo weather interpretation codes
const weatherCodes = {
  0: { label: "Clear Sky", icon: Sun },
  1: { label: "Mainly Clear", icon: Sun },
  2: { label: "Partly Cloudy", icon: CloudSun },
  3: { label: "Overcast", icon: Cloud },

  45: { label: "Foggy", icon: CloudFog },
  48: { label: "Freezing Fog", icon: CloudFog },

  51: { label: "Light Drizzle", icon: CloudDrizzle },
  53: { label: "Moderate Drizzle", icon: CloudDrizzle },
  55: { label: "Dense Drizzle", icon: CloudDrizzle },

  56: { label: "Light Freezing Drizzle", icon: CloudDrizzle },
  57: { label: "Dense Freezing Drizzle", icon: CloudDrizzle },

  61: { label: "Light Rain", icon: CloudRain },
  63: { label: "Moderate Rain", icon: CloudRain },
  65: { label: "Heavy Rain", icon: CloudRainWind },

  66: { label: "Light Freezing Rain", icon: CloudRain },
  67: { label: "Heavy Freezing Rain", icon: CloudRain },

  71: { label: "Light Snowfall", icon: CloudSnow },
  73: { label: "Moderate Snowfall", icon: CloudSnow },
  75: { label: "Heavy Snowfall", icon: CloudSnow },
  77: { label: "Snow Grains", icon: CloudSnow },

  80: { label: "Light Rain Showers", icon: CloudSunRain },
  81: { label: "Moderate Rain Showers", icon: CloudRain },
  82: { label: "Violent Rain Showers", icon: CloudRainWind },

  85: { label: "Light Snow Showers", icon: CloudSnow },
  86: { label: "Heavy Snow Showers", icon: CloudSnow },

  95: { label: "Thunderstorm", icon: CloudLightning },
  96: { label: "Thunderstorm with Slight Hail", icon: CloudHail },
  99: { label: "Thunderstorm with Heavy Hail", icon: CloudHail },
};

// Get readable weather information
export function getWeatherCondition(code, isDay = 1) {
  const condition = weatherCodes[code];

  if (!condition) {
    return {
      label: "Weather Unavailable",
      icon: CloudOff,
    };
  }

  // Use nighttime icons when appropriate
  if (isDay === 0) {
    if (code === 0 || code === 1) {
      return {
        label: condition.label,
        icon: Moon,
      };
    }

    if (code === 2) {
      return {
        label: condition.label,
        icon: CloudMoon,
      };
    }

    if (code === 80) {
      return {
        label: condition.label,
        icon: CloudMoonRain,
      };
    }
  }

  return condition;
}

// Format temperature
export function formatTemperature(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }

  return `${Math.round(value)}°C`;
}

// Format humidity
export function formatHumidity(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }

  return `${Math.round(value)}%`;
}

// Format wind speed
export function formatWindSpeed(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }

  return `${Math.round(value)} km/h`;
}

// Format precipitation
export function formatPrecipitation(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }

  return `${value.toFixed(1)} mm`;
}

// Get descriptive UV index category
export function getUVLevel(value) {
  if (!Number.isFinite(value) || value < 0) {
    return {
      label: "Unavailable",
      color: "text-gray-500",
      background: "bg-gray-100",
    };
  }

  if (value < 3) {
    return {
      label: "Low",
      color: "text-green-700",
      background: "bg-green-100",
    };
  }

  if (value < 6) {
    return {
      label: "Moderate",
      color: "text-yellow-700",
      background: "bg-yellow-100",
    };
  }

  if (value < 8) {
    return {
      label: "High",
      color: "text-orange-700",
      background: "bg-orange-100",
    };
  }

  if (value < 11) {
    return {
      label: "Very High",
      color: "text-red-700",
      background: "bg-red-100",
    };
  }

  return {
    label: "Extreme",
    color: "text-purple-700",
    background: "bg-purple-100",
  };
}

// Convert wind direction degrees into compass directions
export function getWindDirection(degrees) {
  if (!Number.isFinite(degrees)) {
    return "N/A";
  }

  const directions = [
    "N", "NNE", "NE", "ENE",
    "E", "ESE", "SE", "SSE",
    "S", "SSW", "SW", "WSW",
    "W", "WNW", "NW", "NNW",
  ];

  const normalized = ((degrees % 360) + 360) % 360;

  const index =
    Math.round(normalized / 22.5) % 16;

  return directions[index];
}

// Format forecast dates without timezone shifting
export function formatWeatherDate(dateString) {
  if (!dateString) {
    return "N/A";
  }

  const date = new Date(
    `${dateString.slice(0, 10)}T12:00:00Z`
  );

  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// Format location-local time returned by Open-Meteo
export function formatWeatherTime(dateTimeString) {
  if (typeof dateTimeString !== "string") {
    return "N/A";
  }

  const match = dateTimeString.match(
    /T(\d{2}):(\d{2})/
  );

  if (!match) {
    return "N/A";
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) {
    return "N/A";
  }

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
}

// Retrieve UV estimate for the current weather hour
export function getCurrentUVIndex(weatherData) {
  const currentTime = weatherData?.current?.time;
  const hourlyTimes = weatherData?.hourly?.time;
  const uvValues = weatherData?.hourly?.uv_index;

  if (
    !currentTime ||
    !Array.isArray(hourlyTimes) ||
    !Array.isArray(uvValues)
  ) {
    return null;
  }

  const currentHour =
    currentTime.slice(0, 13) + ":00";

  const index = hourlyTimes.indexOf(currentHour);

  if (index === -1) {
    return null;
  }

  const value = uvValues[index];

  return Number.isFinite(value) ? value : null;
}

// Format the seven-day weather forecast
export function getDailyForecast(weatherData) {
  const daily = weatherData?.daily;

  if (!Array.isArray(daily?.time)) {
    return [];
  }

  return daily.time.map((date, index) => ({
    date,
    formattedDate: formatWeatherDate(date),

    weatherCode:
      daily.weather_code?.[index] ?? null,

    condition: getWeatherCondition(
      daily.weather_code?.[index]
    ),

    maxTemperature:
      daily.temperature_2m_max?.[index] ?? null,

    minTemperature:
      daily.temperature_2m_min?.[index] ?? null,

    uvIndex:
      daily.uv_index_max?.[index] ?? null,

    precipitation:
      daily.precipitation_sum?.[index] ?? null,

    precipitationProbability:
      daily.precipitation_probability_max?.[index] ?? null,

    windSpeed:
      daily.wind_speed_10m_max?.[index] ?? null,

    sunrise: formatWeatherTime(
      daily.sunrise?.[index]
    ),

    sunset: formatWeatherTime(
      daily.sunset?.[index]
    ),
  }));
}
