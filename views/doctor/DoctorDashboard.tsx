import React from 'react';
import { AppView, NavigationProps } from '../../types';

export const DoctorDashboard: React.FC<NavigationProps> = ({ navigateTo }) => {
  return (
    <div class="relative flex flex-col h-full min-h-screen w-full overflow-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark pb-24">
      {/* Top App Bar */}
      <header class="flex items-center px-4 pt-8 pb-4 justify-between bg-surface-light dark:bg-surface-dark sticky top-0 z-20 shadow-sm dark:border-b dark:border-gray-800">
        <div class="flex flex-col">
          <span class="text-sm text-gray-500 dark:text-gray-400 font-medium">Good Morning,</span>
          <h2 class="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">Dr. Smith</h2>
        </div>
        <button class="relative flex items-center justify-center size-10 rounded-full bg-gray-100 dark:bg-gray-800 text-[#111418] dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <span class="material-symbols-outlined text-[24px]">notifications</span>
          <span class="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white dark:border-gray-800"></span>
        </button>
      </header>

      <main class="flex-1 overflow-y-auto scrollbar-hide pb-4">
        {/* Stats / Quick Access */}
        <section class="p-4">
          <div class="flex gap-4">
            <div class="flex flex-1 flex-col gap-3 rounded-2xl p-4 bg-primary text-white shadow-lg shadow-primary/20 cursor-pointer hover:shadow-primary/40 transition-shadow">
              <div class="flex items-start justify-between">
                <div class="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <span class="material-symbols-outlined text-[24px]">lab_profile</span>
                </div>
                <span class="text-2xl font-bold">3</span>
              </div>
              <div>
                <p class="text-white/90 text-sm font-medium leading-normal">New Reports</p>
                <p class="text-white/70 text-xs">Ready for review</p>
              </div>
            </div>
            <div class="flex flex-1 flex-col gap-3 rounded-2xl p-4 bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div class="flex items-start justify-between">
                <div class="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
                  <span class="material-symbols-outlined text-[24px]">mail</span>
                </div>
                <span class="text-2xl font-bold text-[#111418] dark:text-white">5</span>
              </div>
              <div>
                <p class="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Unread Msgs</p>
                <p class="text-gray-500 dark:text-gray-400 text-xs">2 urgent</p>
              </div>
            </div>
          </div>
        </section>

        {/* Date Picker / Chips */}
        <section class="flex gap-3 px-4 pb-2 overflow-x-auto no-scrollbar">
          <button class="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-[#111418] dark:bg-primary px-5 shadow-md">
            <span class="text-white text-sm font-semibold">Today</span>
          </button>
          <button class="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-5 text-gray-600 dark:text-gray-300">
            <span class="text-sm font-medium">Tomorrow</span>
          </button>
          <button class="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-5 text-gray-600 dark:text-gray-300">
            <span class="text-sm font-medium">Wed 24</span>
          </button>
        </section>

        {/* Section Header */}
        <div class="flex items-center justify-between px-4 pt-6 pb-2">
          <h3 class="text-[#111418] dark:text-white text-lg font-bold leading-tight">Upcoming Appointments</h3>
          <button class="text-primary text-sm font-medium">View All</button>
        </div>

        {/* Appointment List */}
        <section class="flex flex-col gap-4 px-4 pb-4">
          {/* Item 1: Status Reviewed */}
          <div onClick={() => navigateTo(AppView.DOCTOR_PATIENT_RECORD)} class="group relative flex flex-col gap-3 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800 cursor-pointer active:scale-[0.99] transition-transform">
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3">
                <div class="bg-gray-200 dark:bg-gray-700 bg-center bg-cover rounded-full h-12 w-12 shrink-0 border-2 border-white dark:border-gray-600 shadow-sm" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEVRZyp45dOjyt3y1qp6ZUC1LE0kpB5t6y95ClTTKCfB4MidDIp4LqD4rP9gFYQNBauazRJCpzyl5iFARVJpYIdti0hXKxl3eoo8P5p20k9_yCW_IB79CMAO8dOLP6zX6RxKd8uLBhzWmWhoekmRxby2jI2im1svFtuL4ufgSPILpq5ZyuVLoJYd4sX8RQZ9zC0r8lDpmmONEHc0OlgDWlsYLYmyvjW3XLdBQOgvYQ8-WzesAmrZa4XM-0mYSFtX_-biGalrdpYGk")'}}></div>
                <div class="flex flex-col justify-center">
                  <p class="text-[#111418] dark:text-white text-base font-semibold leading-tight">Jane Doe</p>
                  <p class="text-gray-500 dark:text-gray-400 text-sm font-medium">Check-up • Video Call</p>
                </div>
              </div>
              <div class="flex flex-col items-end gap-1">
                <p class="text-[#111418] dark:text-white font-bold text-sm">10:00 AM</p>
                <span class="material-symbols-outlined text-gray-400 text-[18px]">videocam</span>
              </div>
            </div>
            <div class="w-full h-px bg-gray-100 dark:bg-gray-800"></div>
            <div class="flex justify-between items-center">
              <div class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1">
                <span class="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[16px]">check_circle</span>
                <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Data Reviewed</span>
              </div>
              <button class="text-sm font-semibold text-primary hover:text-blue-700 dark:hover:text-blue-400">Join Call</button>
            </div>
          </div>

          {/* Item 2: Awaiting Data */}
          <div class="group relative flex flex-col gap-3 rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3">
                <div class="flex items-center justify-center bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-200 rounded-full h-12 w-12 shrink-0 border-2 border-white dark:border-gray-600 shadow-sm font-bold text-lg">JS</div>
                <div class="flex flex-col justify-center">
                  <p class="text-[#111418] dark:text-white text-base font-semibold leading-tight">John Smith</p>
                  <p class="text-gray-500 dark:text-gray-400 text-sm font-medium">Lab Review • In-person</p>
                </div>
              </div>
              <div class="flex flex-col items-end gap-1">
                <p class="text-[#111418] dark:text-white font-bold text-sm">11:30 AM</p>
                <span class="material-symbols-outlined text-gray-400 text-[18px]">location_on</span>
              </div>
            </div>
            <div class="w-full h-px bg-gray-100 dark:bg-gray-800"></div>
            <div class="flex justify-between items-center">
              <div class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 px-2.5 py-1">
                <span class="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[16px]">error</span>
                <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">Awaiting Data</span>
              </div>
              <button class="text-sm font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">Details</button>
            </div>
          </div>
        </section>
      </main>

      <div class="fixed bottom-24 right-4 z-30">
        <button class="flex items-center justify-center h-14 w-14 rounded-full bg-primary text-white shadow-lg hover:bg-blue-600 transition-all">
          <span class="material-symbols-outlined text-[28px]">add</span>
        </button>
      </div>
    </div>
  );
};
