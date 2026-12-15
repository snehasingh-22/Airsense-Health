import {RiskSummary} from "./HealthModules";

import { useState, useEffect } from "react";
import {
  HeartPulse,
  ShieldCheck,
  Info,
} from "lucide-react";

// Dashboard Components
import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import EnvironmentalOverview from "../components/dashboard/EnvironmentalOverview";

import HealthRecommendations from "../components/dashboard/HealthRecommendations";
import QuickActions from "../components/dashboard/QuickActions";
import HealthProfileCard from "../components/dashboard/HealthProfileCard";
import EnvironmentalChart from "../components/dashboard/EnvironmentalChart";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close the mobile sidebar when Escape is pressed
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Dashboard Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Dashboard Area */}
      <div className="min-w-0 lg:ml-72">

        {/* Dashboard Header */}
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Main Dashboard Content */}
        <main className="mx-auto max-w-[1600px] space-y-10 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

          {/* Development Mode Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">

            <Info
              size={22}
              className="mt-0.5 shrink-0 text-amber-600"
            />

            <div>
              <h2 className="text-sm font-bold text-amber-900">
                Airsense Health — Development Preview
              </h2>

              <p className="mt-1 text-sm leading-relaxed text-amber-800">
               Current weather and air quality are model estimates. Health guidance uses educational rules; historical environmental charts remain demonstration data. Use sample health information only.
              </p>
            </div>

          </div>

          {/* Environmental Overview */}
          <div id="environmental-overview">
            <EnvironmentalOverview />
          </div>

          {/* Health Risk Overview */}
          <div id="health-risk-overview">
            <RiskSummary />
          </div>

          {/* Environmental Analytics */}
          <div id="environmental-analytics">
            <EnvironmentalChart />
          </div>

          {/* Quick Actions */}
          <div id="quick-actions">
            <QuickActions />
          </div>

          {/* Health Profile */}
          <div id="health-profile-section">
            <HealthProfileCard />
          </div>

          {/* Health Recommendations */}
          <div id="health-recommendations">
            <HealthRecommendations />
          </div>

          {/* Medical Disclaimer */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
                <ShieldCheck
                  size={26}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <h2 className="font-bold text-gray-800">
                  Your Health and Safety Matter
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Airsense Health is designed to provide
                  environmental awareness and general
                  preventive health information. It is
                  not a medical diagnostic tool and does
                  not replace professional medical advice,
                  diagnosis, or treatment.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Always consult a qualified healthcare
                  professional for individual medical
                  concerns. In a medical emergency,
                  contact your local emergency services.
                </p>
              </div>

            </div>

          </section>

        </main>

        {/* Dashboard Footer */}
        <footer className="border-t border-gray-200 bg-white px-4 py-6 sm:px-6 lg:px-8">

          <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 sm:flex-row">

            <div className="flex items-center gap-2">

              <HeartPulse
                size={23}
                className="text-emerald-600"
              />

              <span className="font-bold text-gray-800">
                Airsense{" "}
                <span className="text-emerald-600">
                  Health
                </span>
              </span>

            </div>

            <p className="text-center text-xs text-gray-500">
              © {new Date().getFullYear()} Airsense Health.
              All rights reserved.
            </p>

            <p className="text-xs font-medium text-gray-400">
              Version 1.0 • Development Preview
            </p>

          </div>

        </footer>

      </div>

    </div>
  );
}

export default Dashboard;
