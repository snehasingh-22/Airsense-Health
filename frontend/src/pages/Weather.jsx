
import { useState, useEffect } from "react";

import {
  CloudSun,
  HeartPulse,
  Info,
  ShieldCheck,
} from "lucide-react";

// Dashboard Components
import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";

// Weather Components
import CitySearch from "../components/weather/CitySearch";
import CurrentWeather from "../components/weather/CurrentWeather";
import WeatherDetails from "../components/weather/WeatherDetails";
import HourlyForecast from "../components/weather/HourlyForecast";
import DailyForecast from "../components/weather/DailyForecast";

function Weather() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close mobile sidebar using Escape
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="min-w-0 lg:ml-72">

        {/* Dashboard Header */}
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
          title
        />

        <main className="mx-auto max-w-[1600px] space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

          {/* Weather Page Heading */}
          <section className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100">

                <CloudSun
                  size={30}
                  className="text-emerald-600"
                />

              </div>

              <div>

                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Weather Overview
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Stay informed about the environment
                  around you.
                </p>

              </div>

            </div>

            <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">
              API-Powered Weather
            </span>

          </section>

          {/* Weather Information Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">

            <Info
              size={21}
              className="mt-0.5 shrink-0 text-blue-600"
            />

            <div>

              <h3 className="text-sm font-semibold text-blue-800">
                Your Environment, Better Understood
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-blue-700">
                Explore current weather conditions,
                hourly predictions and seven-day forecasts
                for your selected location. Weather data
                is provided by Open-Meteo.
              </p>

            </div>

          </div>

          {/* City Search */}
          <section id="city-search-section">
            <CitySearch />
          </section>

          {/* Current Weather */}
          <section id="current-weather">
            <CurrentWeather />
          </section>

          {/* Detailed Weather Conditions */}
          <section id="weather-details">
            <WeatherDetails />
          </section>

          {/* Hourly Forecast */}
          <section id="hourly-forecast">
            <HourlyForecast />
          </section>

          {/* Seven-Day Forecast */}
          <section id="daily-forecast">
            <DailyForecast />
          </section>

          {/* Health and Safety Disclaimer */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100">

                <ShieldCheck
                  size={25}
                  className="text-emerald-600"
                />

              </div>

              <div>

                <h3 className="font-bold text-gray-900">
                  Your Health and Safety Matter
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Weather information is provided for
                  general awareness and preventive planning.
                  Forecasts may change and actual local
                  conditions may vary. This information
                  does not replace professional medical
                  advice or official severe weather warnings.
                </p>

              </div>

            </div>

          </section>

        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white px-4 py-5 sm:px-6 lg:px-8">

          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-2">

              <HeartPulse
                size={21}
                className="text-emerald-600"
              />

              <span className="text-sm font-semibold text-gray-700">
                Airsense Health
              </span>

            </div>

            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Airsense Health.
              All rights reserved.
            </p>

            <p className="text-xs text-gray-400">
              Version 1.0 • Development Preview
            </p>

          </div>

        </footer>

      </div>

    </div>
  );
}

export default Weather;
