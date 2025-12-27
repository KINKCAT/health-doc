import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

const mockTrends = [
  {
    id: "blood-sugar",
    name: "Blood Sugar (HbA1c)",
    value: "5.7%",
    target: "<5.7% (Pre-diabetes range)",
    change: "0.2%",
    isPositive: true,
    color: "primary",
  },
  {
    id: "liver",
    name: "Liver Enzymes (ALT)",
    value: "24 U/L",
    target: "Normal Range: 7-56 U/L",
    change: "Stable",
    isPositive: null,
    color: "green",
  },
  {
    id: "cholesterol",
    name: "Cholesterol (LDL)",
    value: "110",
    unit: "mg/dL",
    target: "Above Target (<100 mg/dL)",
    change: "+5",
    isPositive: false,
    color: "red",
  },
];

export const DoctorPatientTrends: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const [timePeriod, setTimePeriod] = useState<"3m" | "6m" | "1y">("6m");

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-20 bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white dark:bg-surface-dark shadow-sm border-b border-gray-200 dark:border-gray-800 transition-colors">
        <div className="flex items-center px-4 py-3 justify-between">
          <button
            onClick={goBack}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer text-primary"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex flex-col items-center">
            <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-tight">
              Jane Doe
            </h2>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              54 Years • Female
            </span>
          </div>
          <button className="flex size-10 items-center justify-end">
            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors">
              flag
            </span>
          </button>
        </div>
      </header>

      {/* Segmented Control */}
      <div className="px-4 py-4 bg-white dark:bg-surface-dark mb-2 transition-colors">
        <div className="flex h-10 w-full items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
          {(["3m", "6m", "1y"] as const).map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className={`flex-1 h-full flex items-center justify-center rounded-[4px] transition-all text-sm font-semibold ${
                timePeriod === period
                  ? "bg-primary text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {period === "3m"
                ? "3 Months"
                : period === "6m"
                ? "6 Months"
                : "1 Year"}
            </button>
          ))}
        </div>
      </div>

      {/* Headline */}
      <div className="px-4 pt-2 pb-2">
        <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight">
          Trends Overview
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Patient shows stable vitals with slight elevation in cholesterol.
        </p>
      </div>

      {/* Charts */}
      <div className="flex flex-col gap-4 px-4 py-4">
        {mockTrends.map((trend) => (
          <div
            key={trend.id}
            className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark p-5 shadow-sm transition-colors"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-wider">
                  {trend.name}
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <p className="text-[#111418] dark:text-white text-3xl font-bold tracking-tight">
                    {trend.value}
                    {trend.unit && (
                      <span className="text-base font-medium text-gray-500 dark:text-gray-400 ml-1">
                        {trend.unit}
                      </span>
                    )}
                  </p>
                  <span
                    className={`inline-flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${
                      trend.isPositive === true
                        ? "text-green-600 bg-green-100 dark:bg-green-900/30"
                        : trend.isPositive === false
                        ? "text-red-500 bg-red-100 dark:bg-red-900/30"
                        : "text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800"
                    }`}
                  >
                    {trend.isPositive === true && (
                      <span className="material-symbols-outlined text-[14px] mr-0.5">
                        trending_down
                      </span>
                    )}
                    {trend.isPositive === false && (
                      <span className="material-symbols-outlined text-[14px] mr-0.5">
                        trending_up
                      </span>
                    )}
                    {trend.isPositive === null && (
                      <span className="material-symbols-outlined text-[14px] mr-0.5">
                        remove
                      </span>
                    )}
                    {trend.change}
                  </span>
                </div>
                <p
                  className={`text-xs mt-1 ${
                    trend.isPositive === false
                      ? "text-red-500 font-medium flex items-center"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {trend.isPositive === false && (
                    <span className="material-symbols-outlined text-[14px] mr-1">
                      warning
                    </span>
                  )}
                  {trend.target}
                </p>
              </div>
              <button className="text-primary hover:bg-primary/10 rounded-full p-2 transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  edit_note
                </span>
              </button>
            </div>

            {/* Chart Visualization */}
            <div className="relative h-32 w-full mt-2">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id={`gradient-${trend.id}`}
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={
                        trend.color === "primary"
                          ? "#136dec"
                          : trend.color === "green"
                          ? "#22c55e"
                          : "#ef4444"
                      }
                      stopOpacity="0.2"
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        trend.color === "primary"
                          ? "#136dec"
                          : trend.color === "green"
                          ? "#22c55e"
                          : "#ef4444"
                      }
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                {/* Area */}
                <path
                  d={
                    trend.isPositive === false
                      ? "M0 90 C 100 90, 150 70, 250 50 C 300 40, 350 30, 400 20 V 120 H 0 Z"
                      : trend.isPositive === true
                      ? "M0 60 C 50 55, 100 70, 150 65 C 200 60, 250 40, 300 45 C 350 50, 400 80, 400 80 V 120 H 0 V 60 Z"
                      : "M0 60 Q 100 50, 200 60 T 400 60 V 120 H 0 Z"
                  }
                  fill={`url(#gradient-${trend.id})`}
                />
                {/* Line */}
                <path
                  d={
                    trend.isPositive === false
                      ? "M0 90 C 100 90, 150 70, 250 50 C 300 40, 350 30, 400 20"
                      : trend.isPositive === true
                      ? "M0 60 C 50 55, 100 70, 150 65 C 200 60, 250 40, 300 45 C 350 50, 400 80, 400 80"
                      : "M0 60 Q 100 50, 200 60 T 400 60"
                  }
                  stroke={
                    trend.color === "primary"
                      ? "#136dec"
                      : trend.color === "green"
                      ? "#22c55e"
                      : "#ef4444"
                  }
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* End dot */}
                <circle
                  cx="400"
                  cy={
                    trend.isPositive === false
                      ? "20"
                      : trend.isPositive === true
                      ? "80"
                      : "60"
                  }
                  r="4"
                  fill={
                    trend.color === "primary"
                      ? "#136dec"
                      : trend.color === "green"
                      ? "#22c55e"
                      : "#ef4444"
                  }
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Timeline labels */}
            <div className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-3 mt-2">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
                <span
                  key={month}
                  className="text-[11px] font-medium text-gray-500 dark:text-gray-400"
                >
                  {month}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Bottom Action */}
        <div className="mt-2 flex justify-center">
          <button
            onClick={() => navigateTo(AppView.CONSULTATION_NOTES)}
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-gray-100 dark:bg-gray-800 text-[#111418] dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add Clinical Note
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          <button className="flex flex-col items-center justify-center w-full h-full text-primary gap-1">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-[10px] font-medium">Trends</span>
          </button>
          <button
            onClick={() => navigateTo(AppView.DOCTOR_PATIENT_MEDICATIONS)}
            className="flex flex-col items-center justify-center w-full h-full text-gray-500 dark:text-gray-400 hover:text-primary gap-1"
          >
            <span className="material-symbols-outlined">pill</span>
            <span className="text-[10px] font-medium">Meds</span>
          </button>
          <button
            onClick={() => navigateTo(AppView.DOCTOR_PATIENT_REPORTS)}
            className="flex flex-col items-center justify-center w-full h-full text-gray-500 dark:text-gray-400 hover:text-primary gap-1"
          >
            <span className="material-symbols-outlined">science</span>
            <span className="text-[10px] font-medium">Labs</span>
          </button>
          <button
            onClick={goBack}
            className="flex flex-col items-center justify-center w-full h-full text-gray-500 dark:text-gray-400 hover:text-primary gap-1"
          >
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>

      <div className="h-20" />
    </div>
  );
};
