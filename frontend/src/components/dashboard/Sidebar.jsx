
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  UserRound,
  CloudSun,
  Wind,
  Activity,
  Stethoscope,
  Leaf,
  Globe,
  Bell,
  History,
  Settings,
  LogOut,
  X,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const navigationItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    available: true,
  },
  {
    name: "Health Profile",
    path: "/health-profile",
    icon: UserRound,
    available: true,
  },
  {
    name: "Weather",
    path: "/weather",
    icon: CloudSun,
    available: true,
  },
  {
    name: "Air Quality",
    path: "/air-quality",
    icon: Wind,
    available: true,
  },
  {
    name: "Risk Analysis",
    path: "/risk-analysis",
    icon: Activity,
    available: true,
  },
  {
    name: "Symptom Checker",
    path: "/symptom-checker",
    icon: Stethoscope,
    available: true,
  },
  {
    name: "Home Remedies",
    path: "/home-remedies",
    icon: Leaf,
    available: true,
  },
  {
    name: "Climate Adaptation",
    path: "/climate-adaptation",
    icon: Globe,
    available: true,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: Bell,
    available: true,
  },
  {
    name: "Health History",
    path: "/health-history",
    icon: History,
    available: true,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
    available: true,
  },
];

function Sidebar({ isOpen = false, onClose }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const fullName = currentUser?.displayName || "User";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      setError("");

      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch {
      setError("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full invisible lg:visible"
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-6">
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 shadow-sm">
              <HeartPulse
                size={26}
                className="text-white"
              />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Airsense{" "}
                <span className="text-emerald-600">
                  Health
                </span>
              </h1>

              <p className="text-[11px] text-gray-500">
                Climate Health Assistant
              </p>
            </div>
          </NavLink>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation Section */}
        <nav
          aria-label="Dashboard navigation"
          className="flex-1 overflow-y-auto px-4 py-6"
        >
          <p className="mb-4 px-3 text-xs font-semibold tracking-wider text-gray-400">
            WORKSPACE
          </p>

          <div className="space-y-1.5">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              if (!item.available) {
                return (
                  <div
                    key={item.path}
                    aria-disabled="true"
                    title="Coming soon"
                    className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-gray-400"
                  >
                    <Icon
                      size={20}
                      className="shrink-0"
                    />

                    <span className="flex-1 text-sm font-medium">
                      {item.name}
                    </span>

                    <span className="rounded-md bg-gray-100 px-1.5 py-1 text-[9px] font-medium text-gray-500">
                      Soon
                    </span>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-emerald-600"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={20}
                        className="shrink-0"
                      />

                      <span className="flex-1">
                        {item.name}
                      </span>

                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* User Account Section */}
        <div className="border-t border-gray-100 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
              {initials || "U"}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-800">
                {fullName}
              </p>

              <p className="truncate text-xs text-gray-500">
                {currentUser?.email}
              </p>
            </div>
          </div>

          {/* Logout Error */}
          {error && (
            <p
              role="alert"
              className="mb-3 text-xs text-red-600"
            >
              {error}
            </p>
          )}

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            {loggingOut ? (
              <LoaderCircle
                size={20}
                className="animate-spin"
              />
            ) : (
              <LogOut size={20} />
            )}

            {loggingOut ? "Logging out..." : "Logout"}
          </button>

          <p className="mt-4 text-center text-[10px] text-gray-400">
            Airsense Health • Version 1.0
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
