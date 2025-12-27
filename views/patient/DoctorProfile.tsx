import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface DoctorProfileData {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviewCount: number;
  languages: string;
  imageUrl: string;
  isVerified: boolean;
  about: string;
  specializations: string[];
  consultationFee: number;
  sharedData: {
    name: string;
    detail: string;
    icon: string;
    bgClass: string;
    iconColorClass: string;
  }[];
  availableDates: {
    label: string;
    day: number;
    weekday: string;
    isActive?: boolean;
  }[];
  morningSlots: string[];
  afternoonSlots: string[];
}

const mockDoctorProfile: DoctorProfileData = {
  id: "1",
  name: "Dr. Emily Chen, MD",
  specialty: "Cardiologist",
  experience: "12 Yrs Exp",
  rating: 4.9,
  reviewCount: 120,
  languages: "English, Mandarin",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCCjbLWJliXbbfdTpQzv9cSLgmkKXLDubW-Jn5e10nNhCEo6-MT2L62zqgUm1m82VZF0llnrpEVDxN07MC-ikRO93xMy8Q3pOC8SCz25ddwD0GJo2jNTKQ5zdtMmSzJ127vgssYsaaQXmzt03UCrODK5VoKfCXzQ8tHv8wrs26zWxs-hu22eTehZKkKBLni7kfMLzkv1d90mSqEPsHpJ_LfGX5Ghzh5UXgWhDURLHkmO144zuGWWg3sJrF1xdeKkEauxmW7WjX6HIY",
  isVerified: true,
  about:
    "Dr. Chen is a board-certified cardiologist specializing in preventative care and heart failure management. She believes in a data-driven approach to helping patients maintain optimal heart health through lifestyle changes and early intervention.",
  specializations: [
    "Hypertension",
    "Heart Failure",
    "Preventative Care",
    "Lipidology",
  ],
  consultationFee: 120,
  sharedData: [
    {
      name: "Active Meds",
      detail: "4 Items",
      icon: "medication",
      bgClass: "bg-purple-100 dark:bg-purple-900/40",
      iconColorClass: "text-purple-600 dark:text-purple-300",
    },
    {
      name: "Reports",
      detail: "Last 3 labs",
      icon: "description",
      bgClass: "bg-orange-100 dark:bg-orange-900/40",
      iconColorClass: "text-orange-600 dark:text-orange-300",
    },
    {
      name: "Trends",
      detail: "BP & HR",
      icon: "vital_signs",
      bgClass: "bg-red-100 dark:bg-red-900/40",
      iconColorClass: "text-red-600 dark:text-red-300",
    },
    {
      name: "AI Summary",
      detail: "Generated",
      icon: "psychology",
      bgClass: "bg-teal-100 dark:bg-teal-900/40",
      iconColorClass: "text-teal-600 dark:text-teal-300",
    },
  ],
  availableDates: [
    { label: "Today", day: 12, weekday: "Mon", isActive: true },
    { label: "Tomorrow", day: 13, weekday: "Tue" },
    { label: "Nov", day: 14, weekday: "Wed" },
    { label: "Nov", day: 15, weekday: "Thu" },
  ],
  morningSlots: ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM"],
  afternoonSlots: ["02:00 PM", "02:30 PM", "04:00 PM", "04:30 PM"],
};

export const DoctorProfile: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const doctor = mockDoctorProfile;
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display">
      <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden pb-28">
        {/* Top App Bar */}
        <div className="flex items-center bg-white dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={goBack}
            className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer"
          >
            <span className="material-symbols-outlined text-2xl">
              arrow_back
            </span>
          </button>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Doctor Profile
          </h2>
          <div className="flex w-12 items-center justify-end absolute right-4">
            <button className="flex cursor-pointer items-center justify-center bg-transparent text-[#111418] dark:text-white p-2">
              <span className="material-symbols-outlined text-2xl">share</span>
            </button>
          </div>
        </div>

        {/* Profile Header */}
        <div className="bg-white dark:bg-background-dark p-4">
          <div className="flex gap-4 w-full">
            <div className="relative shrink-0">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full h-24 w-24 border-2 border-gray-100 dark:border-gray-700 shadow-sm"
                style={{ backgroundImage: `url("${doctor.imageUrl}")` }}
              />
              {doctor.isVerified && (
                <div className="absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-1 border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">
                    verified
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center flex-1">
              <div className="flex justify-between items-start">
                <h1 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">
                  {doctor.name}
                </h1>
                <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded text-xs font-medium text-yellow-700 dark:text-yellow-400">
                  <span
                    className="material-symbols-outlined text-sm text-yellow-500"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  {doctor.rating}
                </div>
              </div>
              <p className="text-[#617289] dark:text-gray-400 text-sm font-medium leading-normal mt-1">
                {doctor.specialty} • {doctor.experience}
              </p>
              <p className="text-[#617289] dark:text-gray-400 text-xs mt-1">
                {doctor.reviewCount} reviews • {doctor.languages}
              </p>
            </div>
          </div>
        </div>

        <div className="h-2 bg-background-light dark:bg-[#1e2936]" />

        {/* About Section */}
        <div className="bg-white dark:bg-background-dark p-4">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-2">
            About
          </h3>
          <p className="text-[#617289] dark:text-gray-300 text-base font-normal leading-relaxed">
            {doctor.about}
            <span className="text-primary font-medium cursor-pointer ml-1">
              Read more
            </span>
          </p>
        </div>

        {/* Specializations */}
        <div className="bg-white dark:bg-background-dark px-4 pb-4">
          <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-3">
            Specializations
          </h3>
          <div className="flex flex-wrap gap-2">
            {doctor.specializations.map((spec) => (
              <span
                key={spec}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="h-2 bg-background-light dark:bg-[#1e2936]" />

        {/* Data Sharing Preview */}
        <div className="bg-white dark:bg-background-dark p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              What data they'll see
            </h3>
            <span
              className="material-symbols-outlined text-green-600 dark:text-green-400"
              title="Secure Connection"
            >
              lock
            </span>
          </div>
          <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">info</span>
              Shared securely from your profile for this visit
            </p>
            <div className="grid grid-cols-2 gap-3">
              {doctor.sharedData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm"
                >
                  <div
                    className={`size-10 rounded-full ${item.bgClass} flex items-center justify-center shrink-0 ${item.iconColorClass}`}
                  >
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-500">{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-2 bg-background-light dark:bg-[#1e2936]" />

        {/* Available Slots */}
        <div className="bg-white dark:bg-background-dark pt-4 pb-8">
          <div className="px-4 flex justify-between items-center mb-4">
            <h3 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Available Slots
            </h3>
            <button className="text-primary text-sm font-medium">
              See Calendar
            </button>
          </div>

          {/* Date Strip */}
          <div className="flex overflow-x-auto no-scrollbar gap-3 px-4 mb-6">
            {doctor.availableDates.map((date, index) => (
              <button
                key={index}
                onClick={() => setSelectedDate(index)}
                className={`flex flex-col items-center justify-center min-w-[4.5rem] h-20 rounded-xl cursor-pointer transition-colors ${
                  selectedDate === index
                    ? "bg-primary text-white shadow-md ring-2 ring-offset-2 ring-primary dark:ring-offset-background-dark"
                    : "bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <span
                  className={`text-xs font-medium ${
                    selectedDate === index ? "opacity-90" : ""
                  }`}
                >
                  {date.label}
                </span>
                <span
                  className={`text-xl font-bold ${
                    selectedDate !== index
                      ? "text-gray-900 dark:text-gray-200"
                      : ""
                  }`}
                >
                  {date.day}
                </span>
                <span
                  className={`text-xs font-medium ${
                    selectedDate === index ? "opacity-90" : ""
                  }`}
                >
                  {date.weekday}
                </span>
              </button>
            ))}
          </div>

          {/* Time Slots */}
          <div className="px-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Morning
            </p>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {doctor.morningSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 px-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedSlot === slot
                      ? "bg-primary/10 border border-primary text-primary font-semibold"
                      : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Afternoon
            </p>
            <div className="grid grid-cols-4 gap-3">
              {doctor.afternoonSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 px-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedSlot === slot
                      ? "bg-primary/10 border border-primary text-primary font-semibold"
                      : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
          <div className="flex items-center justify-between gap-4 max-w-2xl mx-auto">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Consultation Fee
              </span>
              <span className="text-xl font-bold text-[#111418] dark:text-white">
                ${doctor.consultationFee}{" "}
                <span className="text-sm font-normal text-gray-400">
                  / session
                </span>
              </span>
            </div>
            <button className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2">
              Book Appointment
              <span className="material-symbols-outlined text-xl">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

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
