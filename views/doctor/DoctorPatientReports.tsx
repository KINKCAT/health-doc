import React from "react";
import { AppView, NavigationProps } from "../../types";

const mockReports = {
  october: [
    {
      id: "1",
      name: "Lipid Panel",
      date: "Oct 24",
      source: "LabCorp",
      icon: "science",
      iconBgClass: "bg-blue-100 dark:bg-blue-900/30",
      iconColorClass: "text-primary",
      hasAISummary: true,
    },
    {
      id: "2",
      name: "MRI Lumbar Spine",
      date: "Oct 20",
      source: "Radiology Dept.",
      icon: "radiology",
      iconBgClass: "bg-purple-100 dark:bg-purple-900/30",
      iconColorClass: "text-purple-600 dark:text-purple-400",
      hasAISummary: true,
    },
  ],
  september: [
    {
      id: "3",
      name: "General Checkup Notes",
      date: "Sep 15",
      source: "Dr. Smith",
      icon: "stethoscope",
      iconBgClass: "bg-emerald-100 dark:bg-emerald-900/30",
      iconColorClass: "text-emerald-600 dark:text-emerald-400",
      hasAISummary: false,
    },
  ],
};

export const DoctorPatientReports: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  return (
    <div className="relative flex flex-col w-full max-w-md mx-auto min-h-screen overflow-x-hidden bg-background-light dark:bg-background-dark shadow-xl font-display">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={goBack}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-[#111418] dark:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">
              arrow_back
            </span>
          </button>
          <h2 className="text-lg font-bold text-[#111418] dark:text-white">
            Jane Doe
          </h2>
          <button className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
            <img
              alt="Patient"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwB_claqmLDR69fHBKldWDdTd480yao_IHPjfgpSKIbyQ9OTtOsupMap5b1dX5RCFCd8SQ238sKY-I2Cu5TbBj-jLc-XIAtCNBId_luIsXA0m5Uxw20ssWBWGWPsX0-5TbqU4QOx8OX8oPmVhFvoO1sN0L9C9zf-ZR6qwqElbNRpA7xCUeO1HlJg4kiYzVwnfZnDA7l5xk6IMtbtxDDf-LfKMfSGqmWp31WqE_ZqeG1aKkbHGzyd38LHoJG-swWL0Jwi332hHpFUU"
            />
          </button>
        </div>
        {/* Tabs */}
        <nav className="flex px-4 gap-6 overflow-x-auto no-scrollbar">
          <button
            onClick={goBack}
            className="flex-shrink-0 pb-3 pt-1 border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
          >
            <span className="text-sm font-semibold">Overview</span>
          </button>
          <button
            onClick={() => navigateTo(AppView.DOCTOR_PATIENT_MEDICATIONS)}
            className="flex-shrink-0 pb-3 pt-1 border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
          >
            <span className="text-sm font-semibold">Medications</span>
          </button>
          <button className="flex-shrink-0 pb-3 pt-1 border-b-[3px] border-primary text-primary">
            <span className="text-sm font-bold">Reports</span>
          </button>
          <button
            onClick={() => navigateTo(AppView.CONSULTATION_NOTES)}
            className="flex-shrink-0 pb-3 pt-1 border-b-[3px] border-transparent text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
          >
            <span className="text-sm font-semibold">Notes</span>
          </button>
        </nav>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-background-light dark:bg-background-dark sticky top-[108px] z-10 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
        <div className="relative flex items-center w-full h-12 rounded-xl bg-white dark:bg-surface-dark shadow-sm ring-1 ring-gray-200 dark:ring-gray-800">
          <div className="grid place-items-center h-full w-12 text-gray-500 dark:text-gray-400">
            <span className="material-symbols-outlined text-xl">search</span>
          </div>
          <input
            className="peer h-full w-full outline-none text-sm text-[#111418] dark:text-white bg-transparent pr-4 placeholder-gray-400 font-medium"
            placeholder="Search by report type..."
            type="text"
          />
        </div>
      </div>

      {/* Scrollable Content */}
      <main className="flex-1 px-4 pb-24">
        {/* October 2023 */}
        <div className="mb-2">
          <h3 className="text-lg font-bold text-[#111418] dark:text-white py-4 sticky top-[168px] z-0 bg-background-light dark:bg-background-dark">
            October 2023
          </h3>
          <div className="flex flex-col gap-0">
            {mockReports.october.map((report, index) => (
              <div
                key={report.id}
                onClick={() => navigateTo(AppView.DOCTOR_REPORT_DETAIL)}
                className="grid grid-cols-[48px_1fr] group cursor-pointer"
              >
                <div className="flex flex-col items-center h-full">
                  <div
                    className={`w-10 h-10 rounded-full ${report.iconBgClass} flex items-center justify-center z-10 shadow-sm ring-2 ring-background-light dark:ring-background-dark`}
                  >
                    <span
                      className={`material-symbols-outlined ${report.iconColorClass} text-xl`}
                    >
                      {report.icon}
                    </span>
                  </div>
                  {index < mockReports.october.length - 1 && (
                    <div className="w-0.5 bg-gray-200 dark:bg-gray-800 h-full -mt-2" />
                  )}
                </div>
                <div className="pb-6 pl-1 pt-1">
                  <div className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.98] transition-transform duration-100">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-base font-bold text-[#111418] dark:text-white leading-tight">
                        {report.name}
                      </h4>
                      <span className="material-symbols-outlined text-gray-400 text-xl">
                        chevron_right
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {report.date} • {report.source}
                    </p>
                    {report.hasAISummary && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
                        <span
                          className="material-symbols-outlined text-primary text-sm"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          auto_awesome
                        </span>
                        <span className="text-xs font-semibold text-primary">
                          AI Summary Available
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* September 2023 */}
        <div className="mb-2">
          <h3 className="text-lg font-bold text-[#111418] dark:text-white py-4 sticky top-[168px] z-0 bg-background-light dark:bg-background-dark">
            September 2023
          </h3>
          <div className="flex flex-col gap-0">
            {mockReports.september.map((report) => (
              <div
                key={report.id}
                onClick={() => navigateTo(AppView.DOCTOR_REPORT_DETAIL)}
                className="grid grid-cols-[48px_1fr] group cursor-pointer"
              >
                <div className="flex flex-col items-center h-full">
                  <div
                    className={`w-10 h-10 rounded-full ${report.iconBgClass} flex items-center justify-center z-10 shadow-sm ring-2 ring-background-light dark:ring-background-dark`}
                  >
                    <span
                      className={`material-symbols-outlined ${report.iconColorClass} text-xl`}
                    >
                      {report.icon}
                    </span>
                  </div>
                </div>
                <div className="pb-6 pl-1 pt-1">
                  <div className="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.98] transition-transform duration-100">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-base font-bold text-[#111418] dark:text-white leading-tight">
                        {report.name}
                      </h4>
                      <span className="material-symbols-outlined text-gray-400 text-xl">
                        chevron_right
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {report.date} • {report.source}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* FAB */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center transition-all active:scale-95 z-30 group">
        <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform">
          add
        </span>
      </button>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};
