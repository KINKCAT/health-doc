import React from "react";
import { AppView, NavigationProps } from "../../types";

const mockAIData = {
  keyObservations: [
    {
      text: "Blood pressure trends show a 10% increase over the last month.",
      color: "red" as const,
      link: "View Log",
    },
    {
      text: "Patient reported dizziness 3x this week, correlating with BP spikes.",
      color: "red" as const,
    },
    {
      text: "Medication adherence dropped to 80% (Lisinopril).",
      color: "orange" as const,
    },
  ],
  questionsToAsk: [
    '"Have you been taking your Lisinopril at the same time every day?"',
    '"How is your sodium intake recently? Have there been diet changes?"',
  ],
  suggestedFollowups: [
    "Consider repeating metabolic panel to check electrolytes.",
  ],
};

export const DoctorAISummary: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-gray-100 overflow-x-hidden min-h-screen flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 bg-white dark:bg-[#1a222c] border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center p-4 justify-between">
          <button
            onClick={goBack}
            className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-white transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex-1 flex flex-col items-center">
            <h2 className="text-base font-bold leading-tight tracking-[-0.015em] text-center">
              Jane Doe (54F)
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Last visit: Oct 12
            </p>
          </div>
          <button
            onClick={() => navigateTo(AppView.DOCTOR_REPORT_DETAIL)}
            className="flex items-center justify-center text-primary text-sm font-semibold hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors"
          >
            Raw Data
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto p-4 flex flex-col gap-5">
        {/* Header Card */}
        <div className="bg-white dark:bg-[#1a222c] rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                stars
              </span>
              <h3 className="text-lg font-bold">AI Summary</h3>
            </div>
            <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded">
              Beta
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Generated from recent labs & patient logs.
          </p>
        </div>

        {/* Disclaimer Banner */}
        <div className="bg-blue-50 dark:bg-primary/20 border border-blue-100 dark:border-primary/30 rounded-lg p-3 flex gap-3 items-start">
          <span className="material-symbols-outlined text-primary shrink-0 mt-0.5 text-[20px]">
            info
          </span>
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Clinical Judgment Required
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              AI insights are informational only and should not replace
              professional medical advice. Please verify with raw data.
            </p>
          </div>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {/* Key Observations */}
          <div className="bg-white dark:bg-[#1a222c] rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
              <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-full flex items-center justify-center text-red-600 dark:text-red-400">
                <span className="material-symbols-outlined text-[20px]">
                  vital_signs
                </span>
              </div>
              <h4 className="font-semibold text-base flex-1">
                Key Observations
              </h4>
            </div>
            <div className="p-4 pt-2">
              <ul className="flex flex-col gap-3">
                {mockAIData.keyObservations.map((obs, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    <span
                      className={`mt-1 ${
                        obs.color === "red" ? "text-red-500" : "text-orange-500"
                      }`}
                    >
                      •
                    </span>
                    <span>
                      {obs.text}
                      {obs.link && (
                        <button className="text-primary text-xs font-medium ml-1 underline decoration-primary/30 hover:decoration-primary">
                          {obs.link}
                        </button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Questions to Ask */}
          <div className="bg-white dark:bg-[#1a222c] rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
              <div className="bg-blue-50 dark:bg-primary/20 p-2 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">
                  forum
                </span>
              </div>
              <h4 className="font-semibold text-base flex-1">
                Questions to Ask Patient
              </h4>
            </div>
            <div className="p-4 pt-2">
              <ul className="flex flex-col gap-3">
                {mockAIData.questionsToAsk.map((question, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    <span className="text-primary mt-1 material-symbols-outlined text-[16px]">
                      help
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Suggested Follow-ups */}
          <div className="bg-white dark:bg-[#1a222c] rounded-lg shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
              <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined text-[20px]">
                  assignment_add
                </span>
              </div>
              <h4 className="font-semibold text-base flex-1">
                Suggested Follow-ups
              </h4>
            </div>
            <div className="p-4 pt-2">
              <div className="flex flex-col gap-3">
                {mockAIData.suggestedFollowups.map((followup, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px] mt-0.5">
                      check_circle
                    </span>
                    <span>{followup}</span>
                  </div>
                ))}
                <button className="mt-1 text-primary text-sm font-medium text-left pl-7 hover:underline">
                  + Add to Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feedback Footer */}
      <footer className="sticky bottom-0 z-10 bg-white dark:bg-[#1a222c] border-t border-gray-200 dark:border-gray-800 p-4 pb-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Was this summary helpful?
          </span>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group">
              <span className="material-symbols-outlined text-[18px] text-gray-500 group-hover:text-green-600 dark:text-gray-400 dark:group-hover:text-green-400">
                thumb_up
              </span>
              <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white">
                Useful
              </span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group">
              <span className="material-symbols-outlined text-[18px] text-gray-500 group-hover:text-red-600 dark:text-gray-400 dark:group-hover:text-red-400">
                thumb_down
              </span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
