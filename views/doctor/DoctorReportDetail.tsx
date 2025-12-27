import React from "react";
import { AppView, NavigationProps } from "../../types";

const mockReportData = {
  patientName: "Jane Doe",
  patientId: "#839201",
  patientGender: "F",
  patientAge: 45,
  reportDate: "Oct 24, 2023",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCopInpmI5-ya3xPdDlsFXTB8Os5gWe02EoorT1RYdRLFmZaZmppm62rkmGjNGkaW1Spd4d6VC0UBaaMErPw1f5BJWwdQ76SUmMVTCK2lDN3OMATy-FQLSQKeEXr1td_ROX2ab8ncOUUbX2qbG8tzuXszmi-fALsGN1tmyUMR4XzWK2Zk9dLlsjDS0zfffPzjNgfxdQikzPNntVqAWVi7S-nKl8jEiGwCgnAZkyhEv3TvOC9Z-r6MXp8NIlcCqrfCkOPnbp8xn-MUw",
  summaryText: "3 values outside normal range.",
  overallStatus:
    "Overall health status is stable but requires attention on glucose levels.",
  criticalFindings: [
    {
      name: "Hemoglobin A1c",
      refRange: "4.0 - 5.6%",
      value: "6.8%",
      severity: "high",
      trend: "+0.4%",
    },
    {
      name: "LDL Cholesterol",
      refRange: "< 100 mg/dL",
      value: "145",
      severity: "medium",
      trend: "+12%",
    },
  ],
  changes: [
    {
      name: "Creatinine",
      change: "Increased by 15%",
      status: "improved",
      icon: "water_drop",
      iconBg: "bg-blue-50 dark:bg-blue-900/30",
      iconColor: "text-primary",
    },
    {
      name: "Potassium",
      change: "Decreased by 0.2 mmol/L",
      status: "neutral",
      icon: "vital_signs",
      iconBg: "bg-purple-50 dark:bg-purple-900/30",
      iconColor: "text-purple-600",
    },
  ],
  trends: [
    {
      name: "Total Cholesterol",
      value: "185",
      change: "-2%",
      isPositive: true,
      bars: [60, 75, 55],
    },
    {
      name: "Glucose",
      value: "95",
      change: "Stable",
      isPositive: null,
      bars: [40, 42, 45],
    },
    {
      name: "Vitamin D",
      value: "28",
      change: "Low",
      isPositive: false,
      bars: [80, 60, 30],
    },
  ],
  otherMeasurements: [
    { name: "Sodium", value: "140", reference: "135-145" },
    { name: "Calcium", value: "9.5", reference: "8.5-10.2" },
    { name: "Protein", value: "7.2", reference: "6.0-8.3" },
  ],
};

export const DoctorReportDetail: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const report = mockReportData;

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-gray-900 shadow-xl font-display">
      {/* TopAppBar */}
      <div className="flex items-center bg-white dark:bg-gray-900 p-4 pb-2 justify-between sticky top-0 z-20 border-b border-gray-100 dark:border-gray-800">
        <button
          onClick={goBack}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
          Metabolic Panel - Oct 24
        </h2>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Profile Header */}
        <div className="flex p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="flex w-full items-center gap-4">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12"
              style={{ backgroundImage: `url("${report.imageUrl}")` }}
            />
            <div className="flex flex-col justify-center">
              <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">
                {report.patientName}
              </p>
              <p className="text-[#617289] dark:text-gray-400 text-xs font-normal">
                {report.patientGender}, {report.patientAge} • ID:{" "}
                {report.patientId}
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">
                calendar_today
              </span>{" "}
              {report.reportDate}
            </div>
          </div>
        </div>

        {/* At a Glance Card */}
        <div className="p-4">
          <div className="flex flex-col gap-4 rounded-xl bg-white dark:bg-gray-800 p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div>
                <p className="text-[#111418] dark:text-white text-base font-bold leading-tight">
                  Report Summary
                </p>
                <p className="text-[#617289] dark:text-gray-400 text-sm font-normal">
                  {report.summaryText}
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <div className="h-1.5 flex-1 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                <div className="h-full bg-primary w-3/4" />
              </div>
            </div>
            <p className="text-[#617289] dark:text-gray-400 text-xs font-normal leading-normal">
              {report.overallStatus}
            </p>
          </div>
        </div>

        {/* Critical Findings Section */}
        <div>
          <div className="flex items-center justify-between px-4 pb-2 pt-2">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Critical Findings
            </h3>
            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
              Abnormal
            </span>
          </div>
          <div className="flex flex-col gap-3 px-4">
            {report.criticalFindings.map((finding, index) => (
              <div
                key={index}
                className={`flex flex-col gap-3 rounded-xl p-4 border ${
                  finding.severity === "high"
                    ? "border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-900/10"
                    : "border-orange-200 dark:border-orange-900/50 bg-orange-50/50 dark:bg-orange-900/10"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[#111418] dark:text-white text-base font-semibold">
                      {finding.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Ref: {finding.refRange}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-2xl font-bold leading-tight ${
                        finding.severity === "high"
                          ? "text-red-600 dark:text-red-400"
                          : "text-orange-600 dark:text-orange-400"
                      }`}
                    >
                      {finding.value}
                    </p>
                    <div
                      className={`flex items-center justify-end gap-1 text-xs font-medium ${
                        finding.severity === "high"
                          ? "text-red-700 dark:text-red-400"
                          : "text-orange-700 dark:text-orange-400"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        trending_up
                      </span>
                      High ({finding.trend})
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What Changed */}
        <div className="mt-6">
          <div className="px-4 pb-2">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              What Changed?
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Compared to visit on Aug 12, 2023
            </p>
          </div>
          <div className="mx-4 mb-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
            {report.changes.map((change, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 ${
                  index < report.changes.length - 1
                    ? "border-b border-gray-100 dark:border-gray-700"
                    : ""
                }`}
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${change.iconBg} ${change.iconColor}`}
                >
                  <span className="material-symbols-outlined">
                    {change.icon}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-[#111418] dark:text-white text-sm font-semibold">
                    {change.name}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    {change.change}
                  </p>
                </div>
                <div className="text-right">
                  {change.status === "improved" && (
                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400">
                      Improved
                    </span>
                  )}
                  {change.status === "neutral" && (
                    <span className="material-symbols-outlined text-gray-400">
                      expand_more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trend Analysis */}
        <div className="mt-2">
          <div className="flex items-center justify-between px-4 pb-2 pt-2">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Trend Analysis
            </h3>
            <button
              onClick={() => navigateTo(AppView.DOCTOR_PATIENT_TRENDS)}
              className="text-primary text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="flex overflow-x-auto gap-4 px-4 pb-4 no-scrollbar">
            {report.trends.map((trend, index) => (
              <div
                key={index}
                className="min-w-[200px] flex-1 rounded-xl bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700 shadow-sm"
              >
                <p className="text-gray-500 dark:text-gray-400 text-xs font-medium mb-1">
                  {trend.name}
                </p>
                <div className="flex items-end justify-between mb-2">
                  <p className="text-[#111418] dark:text-white text-xl font-bold">
                    {trend.value}
                  </p>
                  <span
                    className={`text-xs font-medium flex items-center ${
                      trend.isPositive === true
                        ? "text-green-600"
                        : trend.isPositive === false
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    {trend.isPositive === true && (
                      <span className="material-symbols-outlined text-[14px]">
                        arrow_downward
                      </span>
                    )}
                    {trend.isPositive === false && "Low"}
                    {trend.isPositive !== false && trend.change}
                  </span>
                </div>
                <div className="flex items-end gap-2 h-16 pt-2 border-t border-gray-100 dark:border-gray-700">
                  {trend.bars.map((height, i) => (
                    <div
                      key={i}
                      className={`w-1/3 rounded-t-sm ${
                        i === trend.bars.length - 1
                          ? trend.isPositive === false
                            ? "bg-red-500"
                            : "bg-primary"
                          : "bg-gray-200 dark:bg-gray-600"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <p className="text-[10px] text-gray-400 mt-2 text-center">
                  Aug • Sep • Oct
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Other Measurements */}
        <div className="px-4 mt-2">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-3">
            Other Measurements
          </h3>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="grid grid-cols-3 p-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              <div className="col-span-1">Test</div>
              <div className="col-span-1 text-center">Result</div>
              <div className="col-span-1 text-right">Reference</div>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {report.otherMeasurements.map((measurement, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 p-4 items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="col-span-1 text-sm font-medium text-gray-900 dark:text-white">
                    {measurement.name}
                  </div>
                  <div className="col-span-1 text-center text-sm font-bold text-gray-900 dark:text-white">
                    {measurement.value}
                  </div>
                  <div className="col-span-1 text-right text-xs text-gray-500">
                    {measurement.reference}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 text-center border-t border-gray-100 dark:border-gray-700">
              <button className="text-sm font-medium text-primary flex items-center justify-center gap-1 w-full">
                Show 8 more{" "}
                <span className="material-symbols-outlined text-[16px]">
                  expand_more
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="h-24" />
      </div>

      {/* Sticky Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent dark:from-gray-900 dark:via-gray-900 z-10 pointer-events-none">
        <div className="pointer-events-auto shadow-lg shadow-blue-500/20 rounded-lg">
          <button
            onClick={() => navigateTo(AppView.CONSULTATION_NOTES)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-white transition-colors hover:bg-blue-600 active:bg-blue-700"
          >
            <span className="material-symbols-outlined">edit_note</span>
            <span className="text-base font-bold leading-normal">
              Add Doctor Note
            </span>
          </button>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};
