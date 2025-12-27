import React from "react";
import { AppView, NavigationProps } from "../../types";

const mockMedications = [
  {
    id: "1",
    name: "Lisinopril 10mg",
    dosage: "1 tablet daily (Chronic)",
    prescriber: "Dr. S. Smith",
    icon: "pill",
    iconBgClass: "bg-blue-50 dark:bg-primary/20",
    iconColorClass: "text-primary",
    warning: null,
  },
  {
    id: "2",
    name: "Ibuprofen 400mg",
    dosage: "As needed for pain",
    prescriber: "Dr. J. Doe",
    icon: "warning",
    iconBgClass: "bg-amber-50 dark:bg-amber-900/20",
    iconColorClass: "text-amber-600 dark:text-amber-400",
    warning: {
      type: "interaction",
      title: "Potential Interaction",
      message: "May increase blood pressure effects of Lisinopril.",
    },
  },
  {
    id: "3",
    name: "Warfarin 5mg",
    dosage: "1 tablet daily",
    prescriber: "Dr. S. Smith",
    icon: "pill",
    iconBgClass: "bg-blue-50 dark:bg-primary/20",
    iconColorClass: "text-primary",
    warning: {
      type: "info",
      title: null,
      message: "INR Monitoring recommended within 3 days.",
    },
  },
  {
    id: "4",
    name: "Amoxicillin 500mg",
    dosage: "3 times daily for 7 days",
    prescriber: "Dr. A. Taylor",
    icon: "pill",
    iconBgClass: "bg-blue-50 dark:bg-primary/20",
    iconColorClass: "text-primary",
    warning: null,
  },
];

export const DoctorPatientMedications: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white overflow-x-hidden pb-24">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-[#111418] p-4 pb-2 justify-between shadow-sm border-b border-gray-100 dark:border-gray-800">
        <button
          onClick={goBack}
          className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]">
            arrow_back
          </span>
        </button>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Patient Overview
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-[#111418] dark:text-white">
            <span className="material-symbols-outlined text-[24px]">
              more_vert
            </span>
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="flex p-4 bg-white dark:bg-[#111418]">
        <div className="flex w-full flex-row gap-4 items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-16 w-16 shrink-0 border-2 border-primary/20"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAzEQyDmR9B-C6Gl7_vXYcxPNH_4LwTPAQBRLgYwntcN9WnCu_MDEKGGVXxQd3EX6ZI0n6Emhwog0VzT18B8xrkKTEo9WAWOLAnP739czlcV1Oxq2LfQ_ZqHBDT9_FKL0tVoLUqMCIAgmlP3KayV__TrvbTDYP3ZUbo2AdT9g_4HX65MvbUxaHinhQ1iDP1In3-JN_H8xY9DeRu80Xf-1Z22HAzwBRFM7JQbkokAW5m0TmqImb_Lh7TxUnJDbn-AG-V3ojh95dPwHM")',
            }}
          />
          <div className="flex flex-col justify-center flex-1">
            <p className="text-[#111418] dark:text-white text-[20px] font-bold leading-tight tracking-[-0.015em]">
              Jane Doe (54F)
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[#617289] dark:text-gray-400 text-sm font-medium leading-normal">
                ID #99281
              </span>
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <span className="text-red-600 dark:text-red-400 text-sm font-medium leading-normal flex items-center gap-1">
                Allergies: Penicillin
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Segmented Buttons (Tabs) */}
      <div className="flex px-4 py-2 bg-white dark:bg-[#111418] pb-4 sticky top-[65px] z-40 border-b border-gray-100 dark:border-gray-800">
        <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-[#f0f2f4] dark:bg-gray-800 p-1">
          <button
            onClick={goBack}
            className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-[6px] px-2 text-[#617289] dark:text-gray-400 text-sm font-medium leading-normal transition-all hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <span className="truncate">Overview</span>
          </button>
          <button className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-[6px] px-2 bg-white dark:bg-primary shadow-sm text-[#111418] dark:text-white text-sm font-bold leading-normal">
            <span className="truncate">Medications</span>
          </button>
          <button
            onClick={() => navigateTo(AppView.DOCTOR_PATIENT_REPORTS)}
            className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-[6px] px-2 text-[#617289] dark:text-gray-400 text-sm font-medium leading-normal transition-all hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <span className="truncate">Labs</span>
          </button>
        </div>
      </div>

      {/* Headline */}
      <h3 className="text-[#111418] dark:text-white tracking-light text-xl font-bold leading-tight px-4 text-left pb-2 pt-6">
        Active Prescriptions ({mockMedications.length})
      </h3>

      {/* Medication List */}
      <div className="flex flex-col px-4 gap-3">
        {mockMedications.map((med) => (
          <div
            key={med.id}
            className={`flex flex-col bg-white dark:bg-[#1e2732] p-4 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)] border ${
              med.warning?.type === "interaction"
                ? "border-amber-200 dark:border-amber-800/50"
                : "border-gray-100 dark:border-gray-700"
            }`}
          >
            <div className="flex justify-between items-start gap-3">
              <div className="flex items-start gap-4 flex-1">
                <div
                  className={`${med.iconColorClass} ${med.iconBgClass} flex items-center justify-center rounded-lg shrink-0 size-12`}
                >
                  <span className="material-symbols-outlined text-[24px]">
                    {med.icon}
                  </span>
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">
                    {med.name}
                  </p>
                  <p className="text-[#617289] dark:text-gray-400 text-sm font-normal leading-normal mt-0.5">
                    {med.dosage}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-[14px] text-gray-400">
                      person
                    </span>
                    <p className="text-xs text-gray-400">{med.prescriber}</p>
                  </div>
                </div>
              </div>
              <button className="shrink-0 text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[24px]">
                  more_horiz
                </span>
              </button>
            </div>

            {/* AI Warning Badge */}
            {med.warning && (
              <div
                className={`mt-3 flex gap-2 items-start p-2.5 rounded-lg border ${
                  med.warning.type === "interaction"
                    ? "bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800/30"
                    : "bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800/30"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                    med.warning.type === "interaction"
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-blue-600 dark:text-blue-400"
                  }`}
                >
                  {med.warning.type === "interaction"
                    ? "medication_liquid"
                    : "info"}
                </span>
                <div className="flex flex-col">
                  {med.warning.title && (
                    <span
                      className={`text-xs font-bold ${
                        med.warning.type === "interaction"
                          ? "text-amber-800 dark:text-amber-300"
                          : "text-blue-800 dark:text-blue-300"
                      }`}
                    >
                      {med.warning.title}
                    </span>
                  )}
                  <span
                    className={`text-xs ${
                      med.warning.type === "interaction"
                        ? "text-amber-700 dark:text-amber-400/80"
                        : "text-blue-700 dark:text-blue-300"
                    }`}
                  >
                    {med.warning.message}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-[#111418] border-t border-gray-200 dark:border-gray-700 p-4 pb-6 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50">
        <button className="flex-1 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-white dark:bg-gray-800 text-[#111418] dark:text-white border border-[#e5e7eb] dark:border-gray-600 text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[20px] mr-2">
            print
          </span>
          <span className="truncate">Summary</span>
        </button>
        <button className="flex-[2] flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] shadow-md hover:bg-blue-600 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-[20px] mr-2">
            add
          </span>
          <span className="truncate">Add Prescription</span>
        </button>
      </div>
    </div>
  );
};
