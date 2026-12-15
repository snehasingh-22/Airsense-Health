
// Open-Meteo Geocoding API
const GEOCODING_API_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

// Search for cities and locations
export async function searchLocations(
  query,
  signal
) {
  // Validate search input
  if (
    typeof query !== "string" ||
    query.trim().length < 2
  ) {
    return [];
  }

  try {
    // Configure API request parameters
    const params = new URLSearchParams({
      name: query.trim(),
      count: "10",
      language: "en",
      format: "json",
    });

    // Send request to the Geocoding API
    const response = await fetch(
      `${GEOCODING_API_URL}?${params.toString()}`,
      { signal }
    );

    // Handle API errors
    if (!response.ok) {
      if (response.status === 429) {
        throw new Error(
          "Too many location searches. Please try again later."
        );
      }

      throw new Error(
        `Location search failed: ${response.status}`
      );
    }

    // Convert response into JavaScript object
    const data = await response.json();

    if (data.error) {
      throw new Error(
        data.reason || "Location search failed."
      );
    }

    // Return an empty array if no locations are found
    if (!Array.isArray(data.results)) {
      return [];
    }

    // Format location results
    return data.results
      .filter(
        (location) =>
          Number.isFinite(location.latitude) &&
          Number.isFinite(location.longitude)
      )
      .map((location) => ({
        id: location.id,
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        country: location.country || "",
        countryCode: location.country_code || "",
        state: location.admin1 || "",
        district: location.admin2 || "",
        timezone: location.timezone || "",
        elevation: location.elevation ?? null,
        population: location.population ?? null,
      }));

  } catch (error) {
    // Handle cancelled requests separately
    if (error.name === "AbortError") {
      throw error;
    }

    console.error(
      "Geocoding API Error:",
      error.message
    );

    throw new Error(
      error.message ||
      "Unable to search for locations."
    );
  }
}

// Create a readable location name
export function formatLocationName(location) {
  if (!location) {
    return "";
  }

  const parts = [
    location.name,
    location.state,
    location.country,
  ].filter(Boolean);

  // Remove duplicate location names
  return [...new Set(parts)].join(", ");
}
