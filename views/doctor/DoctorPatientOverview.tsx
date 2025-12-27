import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface AIInsight {
  text: string;
  color: "orange" | "green" | "gray";
  highlight?: string;
}

const mockPatientData = {
  name: "Jane Doe",
  age: 34,
  gender: "Female",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBlN4m3ctmDLaVfFF6gKtU1fnAqTnAkDIkK4jpVDoMkqvQyoyQCbSPAgkSciXqM6EutUa2OiqkSrho17BGrn1fDLwqBVlLvZOsND0TQk2sTkaEnPuUfUCc0m7StpQHjeyQ1VZwSFYJ_SGVKft78-rFHyrL12Qtxjc5Ogtg-Wy0f0dge8mRPiBAe3nXgwxrzfYOQHeVRK_Xz42e1SytHoAet86zuuk5-qPYcz24gntUriLWcgsxC2O0xkQATVx9szZLARbd_sP0x_rY",
  visitType: "Routine",
  visitReason: "Routine Follow-up",
  isOnline: true,
  aiInsights: [
    { text: "On Accutane for 3 months (Dermatology)", color: "gray" as const },
    {
      text: "Recent liver enzymes slightly elevated",
      color: "orange" as const,
      highlight: "slightly elevated",
    },
    { text: "No critical alerts in last 7 days", color: "green" as const },
  ],
  recentLabs: [
    {
      id: "1",
      name: "Comp. Metabolic Panel",
      date: "Oct 24, 2023",
      source: "LabCorp",
      icon: "hematology",
      iconBgClass: "bg-blue-50 dark:bg-blue-900/30",
      iconColorClass: "text-primary",
      hasAlert: true,
    },
    {
      id: "2",
      name: "Lipid Panel",
      date: "Sep 12, 2023",
      source: "Quest Diag",
      icon: "water_drop",
      iconBgClass: "bg-purple-50 dark:bg-purple-900/30",
      iconColorClass: "text-purple-600 dark:text-purple-400",
      hasAlert: false,
    },
    {
      id: "3",
      name: "Cardiac Risk Assessment",
      date: "Aug 30, 2023",
      source: "In-Clinic",
      icon: "monitor_heart",
      iconBgClass: "bg-green-50 dark:bg-green-900/30",
      iconColorClass: "text-green-600 dark:text-green-400",
      hasAlert: false,
    },
  ],
};

type TabType = "reports" | "meds" | "trends" | "summary";

export const DoctorPatientOverview: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("reports");
  const patient = mockPatientData;

  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab);
    if (tab === "reports") {
      // stays on this page
    } else if (tab === "meds") {
      navigateTo(AppView.DOCTOR_PATIENT_MEDICATIONS);
    } else if (tab === "trends") {
      navigateTo(AppView.DOCTOR_PATIENT_TRENDS);
    } else if (tab === "summary") {
      navigateTo(AppView.DOCTOR_AI_SUMMARY);
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-x-hidden max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-xl font-display text-[#111418] dark:text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 justify-between h-16">
          <button
            onClick={goBack}
            className="text-[#111418] dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined">
              arrow_back_ios_new
            </span>
          </button>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center truncate px-2">
            Patient Overview
          </h2>
          <button className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-primary">
            <span className="material-symbols-outlined">ios_share</span>
          </button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Combined Profile & AI Card */}
          <div className="flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Profile Section */}
            <div className="p-5 flex gap-4 items-start">
              <div className="relative shrink-0">
                <div
                  className="bg-center bg-no-repeat bg-cover rounded-full h-16 w-16 shadow-inner"
                  style={{ backgroundImage: `url("${patient.imageUrl}")` }}
                />
                {patient.isOnline && (
                  <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full" />
                )}
              </div>
              <div className="flex flex-col justify-center flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-tight">
                      {patient.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mt-1">
                      {patient.age} yrs, {patient.gender}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    {patient.visitType}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    medical_services
                  </span>
                  <p className="text-primary text-sm font-medium leading-normal truncate">
                    Reason: {patient.visitReason}
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gray-100 dark:bg-gray-700" />

            {/* AI Snapshot Section */}
            <div className="bg-blue-50/50 dark:bg-blue-900/10 p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-[16px]">
                    auto_awesome
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  AI Assistive Snapshot
                </span>
              </div>
              <ul className="space-y-2.5">
                {patient.aiInsights.map((insight, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      className={`material-symbols-outlined text-[8px] mt-[7px] ${
                        insight.color === "orange"
                          ? "text-orange-500"
                          : insight.color === "green"
                          ? "text-green-500"
                          : "text-gray-400 dark:text-gray-500"
                      }`}
                    >
                      circle
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {insight.highlight ? (
                        <>
                          {insight.text.replace(insight.highlight, "")}
                          <span
                            className={`font-semibold ${
                              insight.color === "orange"
                                ? "text-orange-600 dark:text-orange-400"
                                : "text-gray-900 dark:text-white"
                            }`}
                          >
                            {insight.highlight}
                          </span>
                        </>
                      ) : (
                        insight.text
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tabs */}
          <div className="sticky top-0 bg-background-light dark:bg-background-dark z-10 pt-2">
            <div className="flex border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab("reports")}
                className={`relative flex-1 pb-3 pt-2 text-sm font-semibold focus:outline-none ${
                  activeTab === "reports"
                    ? "text-primary"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                Reports
                {activeTab === "reports" && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
              <button
                onClick={() => handleTabClick("meds")}
                className="relative flex-1 pb-3 pt-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none transition-colors"
              >
                Meds
              </button>
              <button
                onClick={() => handleTabClick("trends")}
                className="relative flex-1 pb-3 pt-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none transition-colors"
              >
                Trends
              </button>
              <button
                onClick={() => handleTabClick("summary")}
                className="relative flex-1 pb-3 pt-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none transition-colors"
              >
                Summary
              </button>
            </div>
          </div>

          {/* Tab Content: Reports List */}
          <div className="flex flex-col gap-3 pb-8">
            <div className="flex items-center justify-between py-1">
              <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Recent Labs
              </h4>
              <button
                onClick={() => navigateTo(AppView.DOCTOR_PATIENT_REPORTS)}
                className="text-primary text-sm font-semibold"
              >
                View All
              </button>
            </div>

            {patient.recentLabs.map((lab) => (
              <div
                key={lab.id}
                onClick={() => navigateTo(AppView.DOCTOR_REPORT_DETAIL)}
                className="group flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 active:scale-[0.99] transition-transform cursor-pointer"
              >
                <div
                  className={`flex items-center justify-center rounded-lg ${lab.iconBgClass} ${lab.iconColorClass} shrink-0 size-12`}
                >
                  <span className="material-symbols-outlined">{lab.icon}</span>
                </div>
                <div className="flex flex-col justify-center flex-1 min-w-0">
                  <p className="text-[#111418] dark:text-white text-base font-semibold leading-normal truncate">
                    {lab.name}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal truncate">
                    {lab.date} • {lab.source}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  {lab.hasAlert && (
                    <span className="px-2 py-1 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-bold">
                      Alert
                    </span>
                  )}
                  <span className="material-symbols-outlined text-gray-400">
                    chevron_right
                  </span>
                </div>
              </div>
            ))}

            {/* Insight Card */}
            <div
              onClick={() => navigateTo(AppView.DOCTOR_PATIENT_TRENDS)}
              className="mt-2 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-700 rounded-xl p-4 flex items-center justify-between text-white shadow-md cursor-pointer"
            >
              <div className="flex gap-3 items-center">
                <span className="material-symbols-outlined text-yellow-400">
                  lightbulb
                </span>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">View Trend Analysis</span>
                  <span className="text-xs text-gray-300">
                    LDL has improved by 12% since last visit
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
