
import { useState, useEffect, useRef } from "react";

import {
  Search,
  MapPin,
  Globe,
  X,
  LoaderCircle,
  AlertCircle,
  ChevronRight,
  CheckCircle,
} from "lucide-react";

import {
  searchLocations,
  formatLocationName,
} from "../../services/geocodingService";

import { useWeather } from "../../context/WeatherContext";

function CitySearch() {
  const {
    selectedLocation,
    changeLocation,
  } = useWeather();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Search for matching cities
  useEffect(() => {
    const searchQuery = query.trim();

    if (!isOpen || searchQuery.length < 2) {
      return;
    }

    const controller = new AbortController();
    let isActive = true;

    // Wait before sending the API request
    const timeout = setTimeout(async () => {
      try {
        const locations = await searchLocations(
          searchQuery,
          controller.signal
        );

        if (!isActive) return;

        setResults(locations);
        setError("");

      } catch (err) {
        if (
          err.name === "AbortError" ||
          !isActive
        ) {
          return;
        }

        setResults([]);

        setError(
          err.message ||
          "Unable to search for locations."
        );

      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }, 500);

    // Cancel previous searches
    return () => {
      isActive = false;
      clearTimeout(timeout);
      controller.abort();
    };

  }, [query, isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setLoading(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  // Handle search input
  function handleInputChange(event) {
    const value = event.target.value;

    setQuery(value);
    setResults([]);
    setError("");
    setIsOpen(true);
    setLoading(value.trim().length >= 2);
  }

  // Reopen search when the input receives focus
  function handleFocus() {
    if (!isOpen) {
      setResults([]);
      setError("");
      setLoading(query.trim().length >= 2);
      setIsOpen(true);
    }
  }

  // Select a location
  function handleSelectLocation(location) {
    const success = changeLocation(location);

    if (!success) {
      setError("Unable to select this location.");
      return;
    }

    setQuery("");
    setResults([]);
    setError("");
    setLoading(false);
    setIsOpen(false);
  }

  // Clear the search input
  function handleClearSearch() {
    setQuery("");
    setResults([]);
    setError("");
    setLoading(false);
    setIsOpen(true);

    inputRef.current?.focus();
  }

  // Close dropdown using Escape
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      setLoading(false);
    }
  }

  return (
    <section className="space-y-4">

      {/* Section Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Globe
            size={24}
            className="text-emerald-600"
          />

          <h2 className="text-xl font-bold text-gray-900">
            Select Your Location
          </h2>
        </div>

        <p className="text-sm text-gray-500">
          Search for a city to explore its current
          weather and environmental conditions.
        </p>
      </div>

      {/* Main Search Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

        {/* Current Selected Location */}
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
            <MapPin
              size={23}
              className="text-emerald-600"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-emerald-600">
              Currently Selected Location
            </p>

            <p className="mt-1 break-words font-bold text-emerald-900">
              {formatLocationName(selectedLocation)}
            </p>
          </div>

          <CheckCircle
            size={21}
            className="shrink-0 text-emerald-600"
          />

        </div>

        {/* Search Container */}
        <div
          ref={searchRef}
          className="relative"
          onKeyDown={handleKeyDown}
        >

          <label
            htmlFor="city-search"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Search City
          </label>

          {/* Search Input */}
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100">

            <Search
              size={21}
              className="shrink-0 text-gray-400"
            />

            <input
              ref={inputRef}
              id="city-search"
              type="text"
              value={query}
              onChange={handleInputChange}
              onFocus={handleFocus}
              placeholder="Search Chennai, Delhi, London..."
              autoComplete="off"
              maxLength={100}
              aria-expanded={isOpen}
              aria-controls="city-search-results"
              className="w-full min-w-0 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />

            {loading && isOpen && (
              <LoaderCircle
                size={20}
                className="shrink-0 animate-spin text-emerald-600"
              />
            )}

            {query && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear city search"
                className="rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={18} />
              </button>
            )}

          </div>

          {/* Search Results */}
          {isOpen && (
            <div
              id="city-search-results"
              className="absolute left-0 right-0 top-full z-40 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl"
            >

              {/* Initial Search Message */}
              {query.trim().length < 2 && (
                <div className="p-5 text-center">
                  <Search
                    size={25}
                    className="mx-auto mb-2 text-gray-300"
                  />

                  <p className="text-sm text-gray-500">
                    Enter at least two characters
                    to search for a city.
                  </p>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div
                  role="status"
                  className="flex items-center justify-center gap-3 p-5"
                >
                  <LoaderCircle
                    size={21}
                    className="animate-spin text-emerald-600"
                  />

                  <p className="text-sm text-gray-500">
                    Searching locations...
                  </p>
                </div>
              )}

              {/* Error State */}
              {!loading && error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4"
                >
                  <AlertCircle
                    size={21}
                    className="shrink-0 text-red-500"
                  />

                  <div>
                    <p className="text-sm font-semibold text-red-700">
                      Search Failed
                    </p>

                    <p className="mt-1 text-xs text-red-600">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              {/* No Results */}
              {!loading &&
                !error &&
                query.trim().length >= 2 &&
                results.length === 0 && (
                  <div className="p-5 text-center">

                    <MapPin
                      size={28}
                      className="mx-auto mb-2 text-gray-300"
                    />

                    <p className="text-sm font-medium text-gray-600">
                      No locations found
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Try searching with a different
                      city name.
                    </p>

                  </div>
                )}

              {/* Location Results */}
              {!loading &&
                !error &&
                results.length > 0 && (
                  <div>

                    <div className="border-b border-gray-100 bg-gray-50 px-4 py-2">
                      <p className="text-xs font-medium text-gray-500">
                        {results.length} matching locations
                      </p>
                    </div>

                    {results.map((location) => (
                      <button
                        key={location.id}
                        type="button"
                        onClick={() =>
                          handleSelectLocation(location)
                        }
                        className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition last:border-b-0 hover:bg-emerald-50 focus:bg-emerald-50"
                      >

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                          <MapPin
                            size={20}
                            className="text-emerald-600"
                          />
                        </div>

                        <div className="min-w-0 flex-1">

                          <p className="text-sm font-semibold text-gray-800">
                            {location.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {[
                              location.state,
                              location.country,
                            ]
                              .filter(Boolean)
                              .join(", ")}
                          </p>

                        </div>

                        <ChevronRight
                          size={18}
                          className="shrink-0 text-gray-400"
                        />

                      </button>
                    ))}

                  </div>
                )}

            </div>
          )}

        </div>

        {/* Search Information */}
        <div className="mt-4 flex items-center gap-2">
          <Globe
            size={15}
            className="text-gray-400"
          />

          <p className="text-xs text-gray-400">
            Location data powered by{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:underline"
            >
              Open-Meteo
            </a>
          </p>
        </div>

      </div>

    </section>
  );
}

export default CitySearch;
