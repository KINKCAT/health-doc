import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface Patient {
  id: string;
  name: string;
  visitReason: string;
  arrivalTime: string;
  imageUrl: string;
  status: "on-time" | "late" | "new";
  lateMinutes?: number;
  isUrgent?: boolean;
}

const mockPatients: {
  waiting: Patient[];
  consultation: Patient[];
  completed: Patient[];
} = {
  waiting: [
    {
      id: "1",
      name: "John Doe",
      visitReason: "Annual Checkup",
      arrivalTime: "09:00 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9XdwGMZDfQ2wabW6Fk_LRmpSc-tcYR2-qTw2acJ9VkSgJ6bva7CkAcYJkRgRxj3Qgd-PQ4DhKM72wNIVWv5OVC2tMyTy5BKEdgF-k5jGuKZZmwvF01XoXFWt9Nh02iFxC0qGev9QIWWpPNcJ3ciS9L7iHGIsEfW4xoX2dZ39J7jjhUac1YPM_vcPiEKayURQzxRBLo8ouEfK8GAxlIb86Kx5qvwVzXt_ssbGhC2mYzwEvmNlzIRRtgUZPr222vvLNze5FwO2VVyg",
      status: "late",
      lateMinutes: 15,
      isUrgent: true,
    },
    {
      id: "2",
      name: "Sarah Smith",
      visitReason: "Lab Results Review",
      arrivalTime: "09:15 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDNK9m_AATwM8oWzYjwNY-mM8HYWY8UVjdk8Y_P4jyTDeJNxxfWb5wxARMs7Yp04R7ZxqBQ_4AV9CTvTa5GYs5D2mHmuVpMQcQANQM4dpK2491pmckeSaSyVSmCTkCA3xUBhz1xKFemneb-k3Pie40THVYrGKN7XVfYq1khxYyP7skZ2ZGsz-FeWaWQRQFzB5QcqSbZ9iEDZDn3reBfSrk-7hmt5aCOtQ6EqpYtcgUKoi5ladwgbTrHEwvXL13-KVtF6zum-smfMfk",
      status: "on-time",
    },
    {
      id: "3",
      name: "Michael Brown",
      visitReason: "Follow-up",
      arrivalTime: "09:30 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDzLhdVg9Clf6_cH447EmgORkQkAjtKX6F7Xp3TCYMWWlVVKg7oUPfvQGAPAMtl0hvBIVwvhZC7WCFLiC4PlYl8HD-B_y9_05c25jFZMXKFKaoQb-qLH6ymKrp363k-r04e6C3y6FCdxiYsfdvrnkTEj6cchJNovNlLLcPEGbzRM9-QYj8Y44tEJQquw1o-kjYJ_AsuEMsJrH3CfxU3Ofxt8RWO6kva0BRt7YItZKSCJDr3hPqbS6Caz6qeSSDM24MYPa7LU8zBbyY",
      status: "on-time",
    },
    {
      id: "4",
      name: "Emily Davis",
      visitReason: "Initial Consultation",
      arrivalTime: "09:45 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDZp8yso17mn_xH5w7Rux0z9fAYH9_2kpLn2SCIISf7eDnpyTYvzarSCUDeggU7WR3KUdTEJCLmexRWJVzCvTBXv2vkYXIJj6-ysk-sVRQNJ5R_umMEgE0Z2UnLNxr1e25odlvlslGKmcCNJSy3Rks9eJUJOb615jG83jj-QvgOPty-tSi4x7ab2buYUOgSyfDfHws2hY1Ayr7-1MZOzNtGK5sPm1iwEkf8D1F7_N9UDEIDtTeVMUIS-RH-m9gHlwncB18Ow4TYhec",
      status: "new",
    },
  ],
  consultation: [
    {
      id: "5",
      name: "Jane Doe",
      visitReason: "Routine Follow-up",
      arrivalTime: "08:30 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBlN4m3ctmDLaVfFF6gKtU1fnAqTnAkDIkK4jpVDoMkqvQyoyQCbSPAgkSciXqM6EutUa2OiqkSrho17BGrn1fDLwqBVlLvZOsND0TQk2sTkaEnPuUfUCc0m7StpQHjeyQ1VZwSFYJ_SGVKft78-rFHyrL12Qtxjc5Ogtg-Wy0f0dge8mRPiBAe3nXgwxrzfYOQHeVRK_Xz42e1SytHoAet86zuuk5-qPYcz24gntUriLWcgsxC2O0xkQATVx9szZLARbd_sP0x_rY",
      status: "on-time",
    },
  ],
  completed: [
    {
      id: "6",
      name: "Robert Wilson",
      visitReason: "Blood Pressure Check",
      arrivalTime: "08:00 AM",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCPh-94w4ZlhnbxN9iDBYBg8IHEeXB_Hsq-gKNUM35Waowa5XbMF_XHy9IYX1K8-0JSC2NYUZNi_aTs_bHEJyWhVbhADd2mDhlSs5OYMf7R-afufKYAK1P4bSVUiUlFtKthFqql8qki7ROYJa3Tjewq3LePgeYaCLy2_Bf1f6n0q9ozsyHdBD8DphsY9iP6JprhSzAI_rHIWa2FNsbKakSglGANLJLqe8ukTMVwI2hVzxxpsoMGx0GYJmrnnVAaej2tadfBV6JKJ3A",
      status: "on-time",
    },
  ],
};

export const PatientQueue: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const [activeTab, setActiveTab] = useState<
    "waiting" | "consultation" | "completed"
  >("waiting");

  const patients = mockPatients[activeTab];

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto bg-white dark:bg-slate-900 shadow-2xl font-display text-slate-900 dark:text-white antialiased">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shrink-0 z-20">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Patient Queue
        </h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
          <span className="material-symbols-outlined">add</span>
        </button>
      </header>

      {/* Segmented Control */}
      <div className="px-4 py-4 bg-white dark:bg-slate-900 shrink-0">
        <div className="flex h-10 w-full items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-1 relative">
          <button
            onClick={() => setActiveTab("waiting")}
            className={`relative flex-1 h-full flex items-center justify-center rounded-md text-xs font-semibold transition-all duration-200 ${
              activeTab === "waiting"
                ? "bg-white dark:bg-slate-700 text-primary dark:text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Waiting
          </button>
          <button
            onClick={() => setActiveTab("consultation")}
            className={`relative flex-1 h-full flex items-center justify-center rounded-md text-xs font-semibold transition-all duration-200 ${
              activeTab === "consultation"
                ? "bg-white dark:bg-slate-700 text-primary dark:text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            In Consultation
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`relative flex-1 h-full flex items-center justify-center rounded-md text-xs font-semibold transition-all duration-200 ${
              activeTab === "completed"
                ? "bg-white dark:bg-slate-700 text-primary dark:text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Scrollable List Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 space-y-3 bg-white dark:bg-slate-900">
        {/* List Section Header */}
        <div className="flex items-center justify-between py-2">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {activeTab === "waiting"
              ? `Current Queue (${patients.length})`
              : activeTab === "consultation"
              ? `In Progress (${patients.length})`
              : `Completed Today (${patients.length})`}
          </span>
          <span className="text-xs text-primary font-medium cursor-pointer">
            Sort by time
          </span>
        </div>

        {patients.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-5xl">
                check_circle
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              All caught up!
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
              {activeTab === "waiting"
                ? "No patients currently waiting."
                : activeTab === "consultation"
                ? "No active consultations."
                : "No completed visits today."}
            </p>
          </div>
        ) : (
          patients.map((patient) => (
            <div
              key={patient.id}
              onClick={() => navigateTo(AppView.DOCTOR_PATIENT_OVERVIEW)}
              className={`group relative flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                patient.isUrgent
                  ? "bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 hover:shadow-md"
                  : "bg-slate-50 dark:bg-slate-800 border border-transparent hover:border-primary/20 hover:bg-white dark:hover:bg-slate-700 hover:shadow-md"
              } active:scale-[0.99]`}
            >
              <div className="relative shrink-0">
                <div
                  className="h-14 w-14 rounded-full bg-cover bg-center border-2 border-white dark:border-slate-800 shadow-sm"
                  style={{ backgroundImage: `url("${patient.imageUrl}")` }}
                />
                {patient.isUrgent && (
                  <div className="absolute -bottom-1 -right-1 flex items-center justify-center h-6 w-6 rounded-full bg-red-500 text-white shadow-sm ring-2 ring-white dark:ring-slate-900">
                    <span className="material-symbols-outlined text-[14px]">
                      priority_high
                    </span>
                  </div>
                )}
                {patient.status === "new" && (
                  <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-primary border-2 border-white dark:border-slate-800" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                    {patient.name}
                  </h3>
                  {patient.status === "late" && patient.lateMinutes && (
                    <div className="flex items-center gap-1 text-red-600 dark:text-red-400 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-full shadow-sm text-xs font-semibold whitespace-nowrap">
                      <span className="material-symbols-outlined text-[14px]">
                        timer
                      </span>
                      <span>{patient.lateMinutes}m late</span>
                    </div>
                  )}
                  {patient.status === "on-time" && (
                    <span className="text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap">
                      On time
                    </span>
                  )}
                  {patient.status === "new" && (
                    <span className="text-slate-500 text-xs font-medium whitespace-nowrap">
                      Just now
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {patient.visitReason}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    Arrived {patient.arrivalTime}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
