import React, { useState } from "react";
import { AppView, NavigationProps } from "../../types";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  distance: string;
  imageUrl: string;
  isOnline: boolean;
  availability: string;
  availabilityType: "available" | "scheduled" | "booked";
  isSponsored?: boolean;
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    specialty: "Cardiologist",
    experience: "12 Yrs Exp",
    rating: 4.9,
    distance: "0.8 miles away",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuARiRgMYIfFj9YB9bUKNcfD0ZKidq78W_0M5xRWwlCag4w7_IltQ6mprBMb5EZRC1PqOo3kUwWWz5n9y_5Dv17qWuv0grnnTHvGcc_ucrJ4jr0Ed6u1cSzXrNvfD-pJiU2iFagpLutp0h4UWbpDIbrwsOR1KqwGbYoDGwuMinUHjbrtPMOKeCczQgIFqu9I3e-nVuaMU9CktIbJ6PNAB48klkZUBZ7PlWSJRVQ2qWB_6-RdK6Tc_UGa5PzXnui9p-i356CMYEpTlgc",
    isOnline: true,
    availability: "Available Today",
    availabilityType: "available",
    isSponsored: true,
  },
  {
    id: "2",
    name: "Dr. Mark Doe",
    specialty: "General Physician",
    experience: "8 Yrs Exp",
    rating: 4.7,
    distance: "2.3 miles away",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBvws8h3f3PC6NLsFSDfd8kTBN9DFC9srFrYhZ46D1LgEJASZIuUeppVzLBhQBcDsu8Cy61_g274-7wUPu8qIRGXQ64NUa721NOBI_IZk5xQqleJHPYLcsHrRbCJBT8_zyk-mYwhvZiCwhPd8n3fk6F9JoSzhA7V7XTBuZhcp4suKhztzABONuui5Ghto5POsS9jDGfBoWzn5HVkf229FKFTbYg_wJK3wlOET3eI8qzkkFrT9QAbaC-MqoBniGirF_AuNcfuJlQf8",
    isOnline: false,
    availability: "Next: Mon 10am",
    availabilityType: "scheduled",
  },
  {
    id: "3",
    name: "Dr. Emily Yu",
    specialty: "Dermatologist",
    experience: "15 Yrs Exp",
    rating: 4.9,
    distance: "5.1 miles away",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGucVBZqSA5lkBApQwfvXkVjL7HXo2_IxThdC-4s6P7n-LH472Wklr2pTORPIlf-RHNE_qdNXzirnYFtR4WLBqs_FoB-zN8DeIWeOrMO5QzoYa2u45sEG6LmhxnE9NCKZl0V-zBYMSx-5Y2Uo92VF0iurLFf6km_cRz8u6889jbGMHd_a3Uou6TNhN4KG3V5m0X1YHUKsbJWItSSo2e-STrCx3nyJ2JiQFvuWYk5RtEQpqemIvrdb1Lff6qrvs27Cd9xuNf3vwAm4",
    isOnline: true,
    availability: "Available Today",
    availabilityType: "available",
  },
  {
    id: "4",
    name: "Dr. John Smith",
    specialty: "Neurologist",
    experience: "20 Yrs Exp",
    rating: 4.5,
    distance: "10 miles away",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPh-94w4ZlhnbxN9iDBYBg8IHEeXB_Hsq-gKNUM35Waowa5XbMF_XHy9IYX1K8-0JSC2NYUZNi_aTs_bHEJyWhVbhADd2mDhlSs5OYMf7R-afufKYAK1P4bSVUiUlFtKthFqql8qki7ROYJa3Tjewq3LePgeYaCLy2_Bf1f6n0q9ozsyHdBD8DphsY9iP6JprhSzAI_rHIWa2FNsbKakSglGANLJLqe8ukTMVwI2hVzxxpsoMGx0GYJmrnnVAaej2tadfBV6JKJ3A",
    isOnline: false,
    availability: "Fully Booked",
    availabilityType: "booked",
  },
];

const filters = [
  "All",
  "Specialization",
  "Rating 4.5+",
  "Distance",
  "Availability",
];

export const FindDoctor: React.FC<NavigationProps> = ({
  navigateTo,
  goBack,
}) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen pb-24 font-display">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex items-center px-4 py-3 justify-between max-w-lg mx-auto w-full">
          <button
            onClick={goBack}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
            Find a Doctor
          </h2>
          <div className="size-10" />
        </div>
      </div>

      <div className="max-w-lg mx-auto w-full flex flex-col gap-4">
        {/* Search Bar */}
        <div className="px-4 pt-2">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-primary">
                auto_awesome
              </span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full rounded-xl border-none py-3.5 pl-10 pr-4 bg-white dark:bg-surface-dark shadow-sm ring-1 ring-inset ring-slate-200 dark:ring-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
              placeholder="Describe your issue (e.g. stomach pain)"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <button className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
                <span className="material-symbols-outlined">mic</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full pl-4 pr-3 transition-colors ${
                  activeFilter === filter
                    ? "bg-slate-900 dark:bg-white"
                    : "bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <span
                  className={`text-sm font-medium ${
                    activeFilter === filter
                      ? "text-white dark:text-slate-900"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {filter}
                </span>
                {filter !== "All" && activeFilter !== filter && (
                  <span className="material-symbols-outlined text-slate-500 text-[18px]">
                    expand_more
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Section Title */}
        <div className="px-4 pt-2 pb-0 flex justify-between items-end">
          <h3 className="text-slate-900 dark:text-white font-semibold text-base">
            Top Suggested Doctors
          </h3>
          <button className="text-primary text-sm font-medium hover:underline">
            View Map
          </button>
        </div>

        {/* Doctor List */}
        <div className="flex flex-col gap-4 px-4">
          {mockDoctors.map((doctor) => (
            <div
              key={doctor.id}
              onClick={() => navigateTo(AppView.DOCTOR_PROFILE)}
              className={`relative bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col gap-3 active:scale-[0.98] transition-transform duration-200 cursor-pointer ${
                doctor.availabilityType === "booked" ? "opacity-60" : ""
              }`}
            >
              <div className="flex gap-4 items-start">
                <div className="relative shrink-0">
                  <div
                    className={`h-16 w-16 rounded-full bg-slate-200 bg-cover bg-center ${
                      doctor.availabilityType === "booked" ? "grayscale" : ""
                    }`}
                    style={{ backgroundImage: `url('${doctor.imageUrl}')` }}
                  />
                  {doctor.isOnline && (
                    <div className="absolute -bottom-1 -right-1 bg-white dark:bg-surface-dark rounded-full p-1 border border-slate-100 dark:border-slate-700 shadow-sm">
                      <div className="bg-green-500 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-surface-dark" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white truncate">
                        {doctor.name}
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {doctor.specialty} • {doctor.experience}
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md border ${
                        doctor.rating >= 4.8
                          ? "bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800"
                          : "bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[14px] text-amber-500"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          doctor.rating >= 4.8
                            ? "text-amber-700 dark:text-amber-400"
                            : "text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {doctor.rating}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <div
                      className={`flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                        doctor.availabilityType === "available"
                          ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20"
                          : doctor.availabilityType === "scheduled"
                          ? "text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800"
                          : "text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {doctor.availabilityType === "available"
                          ? "calendar_today"
                          : doctor.availabilityType === "scheduled"
                          ? "schedule"
                          : "event_busy"}
                      </span>
                      {doctor.availability}
                    </div>
                    {doctor.isSponsored && (
                      <span className="text-[10px] font-medium tracking-wide uppercase text-slate-400 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded">
                        Sponsored
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-1 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    location_on
                  </span>
                  <span className="truncate max-w-[120px]">
                    {doctor.distance}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo(AppView.DOCTOR_PROFILE);
                  }}
                  className={`text-sm font-medium px-5 py-2 rounded-lg transition-colors shadow-sm ${
                    doctor.availabilityType === "available" &&
                    doctor.isSponsored
                      ? "bg-primary hover:bg-blue-600 text-white shadow-blue-200 dark:shadow-none"
                      : doctor.availabilityType === "available"
                      ? "bg-primary/10 hover:bg-primary/20 text-primary dark:text-blue-400"
                      : doctor.availabilityType === "booked"
                      ? "bg-slate-50 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                      : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                  }`}
                  disabled={doctor.availabilityType === "booked"}
                >
                  {doctor.availabilityType === "available"
                    ? "Book Now"
                    : "Book"}
                </button>
              </div>
            </div>
          ))}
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
