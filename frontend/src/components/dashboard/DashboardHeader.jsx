
import {
  Menu,
  Bell,
  CalendarDays,
  ShieldCheck,
  Sun,
  Sunrise,
  Moon,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function DashboardHeader({
  onMenuClick,
  title = "Dashboard",
}) {
  const { currentUser } = useAuth();

  const fullName = currentUser?.displayName || "User";

  const firstName =
    fullName.trim().split(/\s+/)[0] || "User";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  // Dynamic greeting based on local time
  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
      return {
        text: "Good morning",
        icon: Sunrise,
      };
    }

    if (hour < 17) {
      return {
        text: "Good afternoon",
        icon: Sun,
      };
    }

    return {
      text: "Good evening",
      icon: Moon,
    };
  };

  const greeting = getGreeting();
  const GreetingIcon = greeting.icon;

  // Format the current date
  const currentDate = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur-md">

      {/* Top Navigation */}
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

        <div className="flex min-w-0 items-center gap-3">

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100 lg:hidden"
          >
            <Menu size={23} />
          </button>

          {/* Dashboard Title */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
              {title}
            </h2>

            <div className="mt-1 hidden items-center gap-2 text-xs text-gray-500 sm:flex">
              <CalendarDays size={14} />
              {currentDate}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Notification Button */}
          <button
            type="button"
            disabled
            title="Notifications coming soon"
            aria-label="Notifications coming soon"
            className="relative cursor-not-allowed rounded-xl border border-gray-200 p-2.5 text-gray-400"
          >
            <Bell size={22} />
          </button>

          <div className="hidden h-9 w-px bg-gray-200 sm:block" />

          {/* User Account */}
          <div className="flex items-center gap-3">

            {/* User Avatar */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 font-bold text-white shadow-sm">
              {initials || "U"}
            </div>

            {/* User Details */}
            <div className="hidden max-w-40 sm:block">
              <p className="truncate text-sm font-semibold text-gray-800">
                {fullName}
              </p>

              {currentUser?.emailVerified ? (
                <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
                  <ShieldCheck size={13} />
                  Verified Account
                </div>
              ) : (
                <p className="mt-1 text-xs text-gray-500">
                  User Account
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="border-t border-gray-100 bg-gradient-to-r from-emerald-50 via-white to-teal-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <GreetingIcon
                size={23}
                className="shrink-0 text-amber-500"
              />

              <span className="text-sm font-medium text-emerald-700">
                Your Climate Health Overview
              </span>
            </div>

            <h1 className="break-words text-2xl font-bold text-gray-900 sm:text-3xl">
              {greeting.text}, {firstName}!
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Stay informed, understand your environment,
              and take proactive steps towards better health.
            </p>

            {/* Date for Mobile Screens */}
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500 sm:hidden">
              <CalendarDays size={14} />
              {currentDate}
            </div>
          </div>

          {/* Decorative Health Icon */}
          <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-emerald-100 bg-emerald-100/70 md:flex">
            <ShieldCheck
              size={42}
              className="text-emerald-600"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
