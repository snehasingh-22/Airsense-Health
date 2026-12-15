
import { useState } from "react";
import {
  TrendingUp,
  Thermometer,
  Wind,
  Droplets,
  CalendarDays,
  Info,
} from "lucide-react";

// Temporary seven-day sample dataset
const environmentalData = [
  { day: "Mon", temperature: 29, aqi: 110, humidity: 65 },
  { day: "Tue", temperature: 31, aqi: 125, humidity: 70 },
  { day: "Wed", temperature: 30, aqi: 118, humidity: 66 },
  { day: "Thu", temperature: 33, aqi: 150, humidity: 75 },
  { day: "Fri", temperature: 34, aqi: 165, humidity: 72 },
  { day: "Sat", temperature: 31, aqi: 138, humidity: 64 },
  { day: "Sun", temperature: 32, aqi: 142, humidity: 68 },
];

const chartOptions = [
  {
    id: "temperature",
    label: "Temperature",
    icon: Thermometer,
    color: "#f97316",
    unit: "°C",
    activeStyle: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    id: "aqi",
    label: "Air Quality",
    icon: Wind,
    color: "#10b981",
    unit: "",
    activeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "humidity",
    label: "Humidity",
    icon: Droplets,
    color: "#3b82f6",
    unit: "%",
    activeStyle: "bg-blue-50 text-blue-700 border-blue-200",
  },
];

function EnvironmentalChart() {
  const [selectedMetric, setSelectedMetric] =
    useState("temperature");

  const [activePoint, setActivePoint] = useState(null);

  const selectedOption = chartOptions.find(
    (option) => option.id === selectedMetric
  );

  const values = environmentalData.map(
    (item) => item[selectedMetric]
  );

  const average =
    values.reduce((sum, value) => sum + value, 0) /
    values.length;

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  // Chart dimensions
  const width = 700;
  const height = 300;

  const padding = {
    top: 30,
    right: 30,
    bottom: 45,
    left: 55,
  };

  const chartWidth =
    width - padding.left - padding.right;

  const chartHeight =
    height - padding.top - padding.bottom;

  const interval =
    selectedMetric === "temperature" ? 5 : 10;

  const yMax =
    Math.ceil(maximum / (interval * 4)) *
    interval * 4;

  const getX = (index) =>
    padding.left +
    (index / (environmentalData.length - 1)) *
      chartWidth;

  const getY = (value) =>
    padding.top +
    chartHeight -
    (value / yMax) * chartHeight;

  const points = values.map((value, index) => ({
    x: getX(index),
    y: getY(value),
    value,
    day: environmentalData[index].day,
  }));

  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const areaPath = `
    ${linePath}
    L ${points[points.length - 1].x} ${height - padding.bottom}
    L ${points[0].x} ${height - padding.bottom}
    Z
  `;

  const gridValues = Array.from(
    { length: 5 },
    (_, index) => (yMax / 4) * index
  );

  const handleMetricChange = (metric) => {
    setSelectedMetric(metric);
    setActivePoint(null);
  };

  return (
    <section className="space-y-5">

      {/* Section Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp
              size={24}
              className="text-emerald-600"
            />

            <h2 className="text-xl font-bold text-gray-900">
              Environmental Analytics
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            Explore environmental patterns and
            seven-day sample trends.
          </p>
        </div>

        <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
          Demo Data
        </span>
      </div>

      {/* Main Chart Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

        {/* Chart Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h3 className="font-bold text-gray-800">
              Weekly Environmental Trends
            </h3>

            <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
              <CalendarDays size={15} />
              Sample 7-Day Period
            </div>
          </div>

          <div className="rounded-lg bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600">
            Chennai, India — Demo
          </div>

        </div>

        {/* Metric Selection Buttons */}
        <div className="mb-6 flex flex-wrap gap-2">

          {chartOptions.map((option) => {
            const Icon = option.icon;
            const isSelected =
              selectedMetric === option.id;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  handleMetricChange(option.id)
                }
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  isSelected
                    ? option.activeStyle
                    : "border-gray-200 text-gray-500 hover:bg-gray-50"
                }`}
              >
                <Icon size={17} />
                {option.label}
              </button>
            );
          })}

        </div>

        {/* Summary Statistics */}
        <div className="mb-6 grid grid-cols-3 gap-3">

          {[
            {
              label: "Average",
              value: average.toFixed(1),
            },
            {
              label: "Minimum",
              value: minimum,
            },
            {
              label: "Maximum",
              value: maximum,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-100 bg-gray-50 p-3 sm:p-4"
            >
              <p className="text-xs text-gray-500">
                {stat.label}
              </p>

              <p
                className="mt-2 text-lg font-bold sm:text-2xl"
                style={{
                  color: selectedOption.color,
                }}
              >
                {stat.value}
                {selectedOption.unit}
              </p>
            </div>
          ))}

        </div>

        {/* SVG Chart */}
        <div className="overflow-x-auto">

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[400px]"
            role="group"
            aria-label={`Sample weekly ${selectedOption.label} trend`}
          >

            {/* Gradient Definition */}
            <defs>
              <linearGradient
                id="environmentGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={selectedOption.color}
                  stopOpacity="0.25"
                />

                <stop
                  offset="100%"
                  stopColor={selectedOption.color}
                  stopOpacity="0.02"
                />
              </linearGradient>
            </defs>

            {/* Horizontal Grid Lines */}
            {gridValues.map((value) => (
              <g key={value}>

                <line
                  x1={padding.left}
                  y1={getY(value)}
                  x2={width - padding.right}
                  y2={getY(value)}
                  stroke="#e5e7eb"
                  strokeDasharray="5 5"
                />

                <text
                  x={padding.left - 12}
                  y={getY(value) + 4}
                  textAnchor="end"
                  fontSize="12"
                  fill="#9ca3af"
                >
                  {value}
                  {selectedOption.unit}
                </text>

              </g>
            ))}

            {/* Area Under the Line */}
            <path
              d={areaPath}
              fill="url(#environmentGradient)"
            />

            {/* Main Trend Line */}
            <path
              d={linePath}
              fill="none"
              stroke={selectedOption.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Data Points */}
            {points.map((point, index) => (
              <g key={point.day}>

                <circle
                  cx={point.x}
                  cy={point.y}
                  r={activePoint === index ? 7 : 5}
                  fill="white"
                  stroke={selectedOption.color}
                  strokeWidth="3"
                />

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="16"
                  fill="transparent"
                  tabIndex={0}
                  role="button"
                  aria-label={`${point.day}: ${point.value}${selectedOption.unit}`}
                  className="cursor-pointer"
                  onMouseEnter={() =>
                    setActivePoint(index)
                  }
                  onMouseLeave={() =>
                    setActivePoint(null)
                  }
                  onFocus={() =>
                    setActivePoint(index)
                  }
                  onBlur={() =>
                    setActivePoint(null)
                  }
                  onClick={() =>
                    setActivePoint(index)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      setActivePoint(index);
                    }
                  }}
                />

                <text
                  x={point.x}
                  y={height - 15}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#6b7280"
                >
                  {point.day}
                </text>

              </g>
            ))}

            {/* Interactive Tooltip */}
            {activePoint !== null && (
              <g pointerEvents="none">

                <rect
                  x={Math.max(
                    5,
                    Math.min(
                      points[activePoint].x - 45,
                      width - 95
                    )
                  )}
                  y={Math.max(
                    5,
                    points[activePoint].y - 45
                  )}
                  width="90"
                  height="30"
                  rx="8"
                  fill="#111827"
                />

                <text
                  x={Math.max(
                    50,
                    Math.min(
                      points[activePoint].x,
                      width - 50
                    )
                  )}
                  y={Math.max(
                    5,
                    points[activePoint].y - 45
                  ) + 19}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="white"
                >
                  {points[activePoint].value}
                  {selectedOption.unit}
                </text>

              </g>
            )}

          </svg>

        </div>

        {/* Selected Reading */}
        <p
          aria-live="polite"
          className="mt-2 text-center text-sm text-gray-500"
        >
          {activePoint !== null
            ? `${points[activePoint].day}: ${points[activePoint].value}${selectedOption.unit}`
            : "Select or hover over a point to view its value."}
        </p>

        {/* Chart Legend */}
        <div className="mt-4 flex items-center justify-center gap-2 border-t border-gray-100 pt-4">

          <span
            className="h-3 w-3 rounded-full"
            style={{
              backgroundColor: selectedOption.color,
            }}
          />

          <span className="text-sm font-medium text-gray-600">
            {selectedOption.label} — Sample Trend
          </span>

        </div>

      </div>

      {/* Development Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={21}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-blue-800">
            Environmental History Preview
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-blue-700">
            This chart uses illustrative environmental
            data. Actual historical trends will become
            available after environmental API and
            database integration. These values do not
            represent real historical measurements.
          </p>
        </div>

      </div>

    </section>
  );
}

export default EnvironmentalChart;
