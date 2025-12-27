import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface RelatedReport {
  id: string;
  name: string;
  lastUpdated: string;
  icon: string;
  iconBgClass: string;
  iconColorClass: string;
}

interface MedicationDetailData {
  id: string;
  name: string;
  dosage: string;
  form: string;
  frequency: string;
  scheduleTime: string;
  startDate: string;
  startDateRelative: string;
  indication: string;
  indicationDetail: string;
  isActive: boolean;
  imageUrl: string;
  relatedReports: RelatedReport[];
  commonSideEffects: string[];
  seriousSideEffects: string[];
}

const mockMedicationDetail: MedicationDetailData = {
  id: "1",
  name: "Lisinopril",
  dosage: "10mg",
  form: "Oral Tablet",
  frequency: "Daily",
  scheduleTime: "Every morning (8:00 AM)",
  startDate: "Oct 12, 2023",
  startDateRelative: "2 months ago",
  indication: "hypertension management",
  indicationDetail:
    "to help lower blood pressure and reduce strain on the heart. It works by relaxing blood vessels so blood can flow more easily.",
  isActive: true,
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCirqjJHGfgIU1qRPfne3ieejgdYsLYa7jO2vEoVIHNQHrV8OucMxSXP9AW873W0TIvh61RELJ8w8CHq5K9paSKzvFUSK4V5hq-rV8TJpVZnwhV8CAbmtRZwuQUsB-zBbSdAzoTQYzavHLJFaN5IhrbfQihcmRAENpeitozYXrY0l7sgXmWUGX3JlCcoUFqCYv2Y44NPQ73u8YUo5iiUNMq6yowy82WEMemQ35pmo6otSEkfnX3IdacUBPoDLeSd8uqF9SWgDtvihw",
  relatedReports: [
    {
      id: "1",
      name: "Blood Pressure Log",
      lastUpdated: "Last updated today",
      icon: "monitor_heart",
      iconBgClass: "bg-red-50 dark:bg-red-900/20",
      iconColorClass: "text-red-600 dark:text-red-400",
    },
    {
      id: "2",
      name: "Kidney Function Panel",
      lastUpdated: "Last updated Nov 01",
      icon: "science",
      iconBgClass: "bg-purple-50 dark:bg-purple-900/20",
      iconColorClass: "text-purple-600 dark:text-purple-400",
    },
  ],
  commonSideEffects: [
    "Dizziness or lightheadedness",
    "Dry, tickly cough",
    "Headache",
    "Fatigue",
  ],
  seriousSideEffects: [
    "Fainting",
    "Signs of kidney problems (change in amount of urine)",
    "Symptoms of high potassium (muscle weakness, slow heartbeat)",
  ],
};

export const MedicationDetail: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const medication = mockMedicationDetail;
  const [commonExpanded, setCommonExpanded] = useState(false);
  const [seriousExpanded, setSeriousExpanded] = useState(false);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-[#111418] dark:text-white overflow-x-hidden font-display antialiased">
      {/* Top App Bar */}
      <div className="sticky top-0 z-20 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between border-b border-transparent dark:border-gray-800">
        <button
          onClick={goBack}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Medication Details
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-[#111418] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined">edit</span>
          </button>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 flex flex-col gap-4 p-4 pb-28">
        {/* Medication Header */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col gap-4">
            <div className="flex gap-5 items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl h-24 w-24 shadow-inner ring-1 ring-black/5 dark:ring-white/10"
                style={{ backgroundImage: `url("${medication.imageUrl}")` }}
              />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                      medication.isActive
                        ? "bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {medication.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <h1 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight tracking-tight">
                  {medication.name}
                </h1>
                <p className="text-[#617289] dark:text-gray-400 text-base font-medium">
                  {medication.dosage} • {medication.form}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[#617289] dark:text-gray-400">
              <span className="material-symbols-outlined text-[20px]">
                event_repeat
              </span>
              <p className="text-sm font-medium">Frequency</p>
            </div>
            <p className="text-[#111418] dark:text-white text-lg font-bold">
              {medication.frequency}
            </p>
            <p className="text-xs text-[#617289] dark:text-gray-500">
              {medication.scheduleTime}
            </p>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[#617289] dark:text-gray-400">
              <span className="material-symbols-outlined text-[20px]">
                calendar_today
              </span>
              <p className="text-sm font-medium">Started On</p>
            </div>
            <p className="text-[#111418] dark:text-white text-lg font-bold">
              {medication.startDate}
            </p>
            <p className="text-xs text-[#617289] dark:text-gray-500">
              {medication.startDateRelative}
            </p>
          </div>
        </div>

        {/* Why you're taking it */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
              <span className="material-symbols-outlined">
                medical_services
              </span>
            </div>
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight">
              Why you're taking it
            </h3>
          </div>
          <p className="text-[#111418] dark:text-gray-300 text-base font-normal leading-relaxed">
            Prescribed for{" "}
            <span className="font-medium text-primary dark:text-blue-400">
              {medication.indication}
            </span>{" "}
            {medication.indicationDetail}
          </p>
        </div>

        {/* Related Reports */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight px-1">
            Related Reports
          </h3>
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            {medication.relatedReports.map((report, index) => (
              <button
                key={report.id}
                onClick={() => navigateTo(AppView.PATIENT_REPORT_DETAIL)}
                className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors ${
                  index < medication.relatedReports.length - 1
                    ? "border-b border-gray-100 dark:border-gray-700"
                    : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex items-center justify-center size-10 rounded-full ${report.iconBgClass} ${report.iconColorClass}`}
                  >
                    <span className="material-symbols-outlined">
                      {report.icon}
                    </span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-[#111418] dark:text-white font-semibold">
                      {report.name}
                    </span>
                    <span className="text-sm text-[#617289] dark:text-gray-400">
                      {report.lastUpdated}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400">
                  chevron_right
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Side-effects info */}
        <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <h3 className="text-[#111418] dark:text-white text-lg font-bold">
                Side Effects Info
              </h3>
            </div>
          </div>

          {/* Educational Disclaimer */}
          <div className="bg-primary/5 dark:bg-primary/10 border border-primary/10 rounded-lg p-3 mb-4 flex gap-3 items-start">
            <span className="material-symbols-outlined text-primary text-sm mt-0.5">
              info
            </span>
            <p className="text-xs text-[#111418] dark:text-blue-100 leading-tight">
              <span className="font-bold text-primary dark:text-blue-300">
                Educational only.
              </span>{" "}
              This list is not exhaustive. Consult your doctor if you experience
              severe symptoms.
            </p>
          </div>

          <div className="space-y-3">
            {/* Common Side Effects Accordion */}
            <div>
              <button
                onClick={() => setCommonExpanded(!commonExpanded)}
                className="flex w-full cursor-pointer items-center justify-between font-medium text-[#111418] dark:text-white"
              >
                <span>Common Side Effects</span>
                <span
                  className={`transition-transform ${
                    commonExpanded ? "rotate-180" : ""
                  }`}
                >
                  <span className="material-symbols-outlined">expand_more</span>
                </span>
              </button>
              {commonExpanded && (
                <div className="text-[#617289] dark:text-gray-400 mt-2 text-sm leading-relaxed pl-2 border-l-2 border-gray-200 dark:border-gray-700 ml-1">
                  <ul className="list-disc pl-4 space-y-1">
                    {medication.commonSideEffects.map((effect, i) => (
                      <li key={i}>{effect}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="h-px bg-gray-100 dark:bg-gray-700 w-full" />

            {/* Serious Side Effects Accordion */}
            <div>
              <button
                onClick={() => setSeriousExpanded(!seriousExpanded)}
                className="flex w-full cursor-pointer items-center justify-between font-medium text-[#111418] dark:text-white"
              >
                <span>Serious Side Effects</span>
                <span
                  className={`transition-transform ${
                    seriousExpanded ? "rotate-180" : ""
                  }`}
                >
                  <span className="material-symbols-outlined">expand_more</span>
                </span>
              </button>
              {seriousExpanded && (
                <div className="text-[#617289] dark:text-gray-400 mt-2 text-sm leading-relaxed pl-2 border-l-2 border-gray-200 dark:border-gray-700 ml-1">
                  <ul className="list-disc pl-4 space-y-1">
                    {medication.seriousSideEffects.map((effect, i) => (
                      <li key={i}>{effect}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 z-30">
        <div className="max-w-3xl mx-auto flex gap-3">
          <button className="flex-1 bg-white dark:bg-surface-dark text-[#111418] dark:text-white border border-gray-200 dark:border-gray-700 h-12 rounded-xl font-bold text-base hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Skip
          </button>
          <button className="flex-[2] bg-primary text-white h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/30 hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[20px]">check</span>
            Log Dose
          </button>
        </div>
      </div>
    </div>
  );
};
