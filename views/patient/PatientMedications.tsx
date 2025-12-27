import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescriber?: string;
  icon: string;
  iconColorClass: string;
  bgColorClass: string;
  isActive: boolean;
}

const mockMedications: Medication[] = [
  {
    id: "1",
    name: "Lipitor",
    dosage: "20mg",
    frequency: "Once daily",
    prescriber: "Dr. Smith",
    icon: "pill",
    iconColorClass: "text-primary",
    bgColorClass: "bg-blue-50 dark:bg-blue-900/20",
    isActive: true,
  },
  {
    id: "2",
    name: "Metformin",
    dosage: "500mg",
    frequency: "With meals",
    prescriber: "Dr. Jones",
    icon: "medication_liquid",
    iconColorClass: "text-purple-600 dark:text-purple-400",
    bgColorClass: "bg-purple-50 dark:bg-purple-900/20",
    isActive: true,
  },
  {
    id: "3",
    name: "Amoxicillin",
    dosage: "250mg",
    frequency: "Every 8 hours",
    icon: "vaccines",
    iconColorClass: "text-green-600 dark:text-green-400",
    bgColorClass: "bg-green-50 dark:bg-green-900/20",
    isActive: true,
  },
  {
    id: "4",
    name: "Vitamin D3",
    dosage: "1000 IU",
    frequency: "Once daily",
    prescriber: "Over-the-counter",
    icon: "prescriptions",
    iconColorClass: "text-orange-600 dark:text-orange-400",
    bgColorClass: "bg-orange-50 dark:bg-orange-900/20",
    isActive: true,
  },
  {
    id: "5",
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    prescriber: "Dr. Wilson",
    icon: "pill",
    iconColorClass: "text-red-600 dark:text-red-400",
    bgColorClass: "bg-red-50 dark:bg-red-900/20",
    isActive: false,
  },
  {
    id: "6",
    name: "Prednisone",
    dosage: "5mg",
    frequency: "Twice daily",
    prescriber: "Dr. Brown",
    icon: "medication_liquid",
    iconColorClass: "text-indigo-600 dark:text-indigo-400",
    bgColorClass: "bg-indigo-50 dark:bg-indigo-900/20",
    isActive: false,
  },
];

export const PatientMedications: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const [activeTab, setActiveTab] = useState<"active" | "past">("active");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMedication, setSelectedMedication] =
    useState<Medication | null>(null);

  const filteredMedications = mockMedications.filter((med) =>
    activeTab === "active" ? med.isActive : !med.isActive
  );

  const handleMedicationClick = (medication: Medication) => {
    navigateTo(AppView.MEDICATION_DETAIL);
  };

  const closeDetailModal = () => {
    setSelectedMedication(null);
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header Section */}
      <header className="flex-none bg-white dark:bg-gray-900 shadow-sm z-10 sticky top-0">
        <div className="px-4 pt-12 pb-2 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Medications
          </h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-[28px]">add</span>
          </button>
        </div>

        {/* Segmented Control */}
        <div className="px-4 py-3 pb-4">
          <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg relative">
            <button
              onClick={() => setActiveTab("active")}
              className={`flex-1 py-1.5 text-sm font-medium rounded transition-all duration-200 ${
                activeTab === "active"
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`flex-1 py-1.5 text-sm font-medium rounded transition-all duration-200 ${
                activeTab === "past"
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Past
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Content List */}
      <main className="flex-1 overflow-y-auto pb-32">
        <div className="px-4 py-4 space-y-4">
          {filteredMedications.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-32 h-32 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-5xl text-gray-400">
                  medication
                </span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                {activeTab === "active"
                  ? "No active medications"
                  : "No past medications"}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xs">
                {activeTab === "active"
                  ? "Your active prescriptions will appear here. Tap the button below to add one."
                  : "Your discontinued medications will appear here."}
              </p>
            </div>
          ) : (
            // Medication List
            filteredMedications.map((medication) => (
              <div
                key={medication.id}
                onClick={() => handleMedicationClick(medication)}
                className="group bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-transparent dark:border-gray-800 hover:border-primary/20 transition-all active:scale-[0.99] cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full ${medication.bgColorClass} flex items-center justify-center ${medication.iconColorClass}`}
                  >
                    <span className="material-symbols-outlined">
                      {medication.icon}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">
                      {medication.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {medication.dosage} • {medication.frequency}
                    </p>
                    {medication.prescriber && (
                      <p className="text-xs text-primary mt-1 font-medium">
                        {medication.prescriber.startsWith("Dr.")
                          ? `Prescribed by ${medication.prescriber}`
                          : medication.prescriber}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-gray-400 dark:text-gray-600 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">
                      chevron_right
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Bottom Action Button Container */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pointer-events-none h-32 flex items-end justify-center pb-24">
        <button
          onClick={() => setShowAddModal(true)}
          className="pointer-events-auto w-full max-w-sm bg-primary hover:bg-primary-dark text-white font-semibold h-12 rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add Prescription
        </button>
      </div>

      {/* Medication Detail Modal */}
      {selectedMedication && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm"
          onClick={closeDetailModal}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-t-3xl p-6 pb-8 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>

            <div className="flex items-center gap-4 mb-6">
              <div
                className={`w-16 h-16 rounded-2xl ${selectedMedication.bgColorClass} flex items-center justify-center ${selectedMedication.iconColorClass}`}
              >
                <span className="material-symbols-outlined text-3xl">
                  {selectedMedication.icon}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedMedication.name}
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  {selectedMedication.dosage}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">
                  Frequency
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {selectedMedication.frequency}
                </span>
              </div>
              {selectedMedication.prescriber && (
                <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-500 dark:text-gray-400">
                    Prescriber
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {selectedMedication.prescriber}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                <span className="text-gray-500 dark:text-gray-400">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedMedication.isActive
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                  }`}
                >
                  {selectedMedication.isActive ? "Active" : "Discontinued"}
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Edit
              </button>
              <button className="flex-1 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors">
                Log Dose
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Medication Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-t-3xl p-6 pb-8 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Add Prescription
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Medication Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Aspirin"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Dosage
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 100mg"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Frequency
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Every 8 hours</option>
                    <option>With meals</option>
                    <option>As needed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Prescriber (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Dr. Smith"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
              >
                Add Medication
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
