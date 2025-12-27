import React from 'react';
import { AppView, NavigationProps } from '../../types';

export const PatientDashboard: React.FC<NavigationProps> = ({ navigateTo }) => {
  return (
    <div class="relative flex h-full min-h-screen w-full flex-col pb-24 overflow-x-hidden bg-background-light dark:bg-background-dark">
      {/* Header Section */}
      <div class="flex flex-col gap-4 bg-surface-light dark:bg-surface-dark p-4 pb-6 rounded-b-3xl shadow-sm border-b border-gray-100 dark:border-gray-800">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 ring-2 ring-primary/10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPionK_bIYhlPn_FSUeK_eVDNFjUHtzP1NgtkZh2N1Ezgo9xLHeNlNjEHnHX67bBAU4xjsRrh80-ThBnVHE6zYRg-LRIUxZBV8xgLTSDYV5Kig3LVPOqikTbrlDAdlflQ4NzZ6ffX-_eNOuNeUUe5cg9xkioGHDjRkdlSXK6FPNjUFPLWnGfiN2CBx5bcsb9rhgAwKSAYlsTHT4Bug24zFjANj9AuuGM4a4qtMJ0eCS4zbYO0QfBIhz1jd42g5CR3KOCKzcp7JsbM")' }}></div>
            <div>
              <p class="text-sm text-gray-500 dark:text-gray-400 font-medium">Welcome back,</p>
              <p class="text-xl font-bold leading-tight text-[#111418] dark:text-white">Saransh</p>
            </div>
          </div>
          <button class="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <span class="material-symbols-outlined filled">notifications</span>
          </button>
        </div>
        {/* Status Chip */}
        <div class="flex items-center gap-2 self-start rounded-full bg-green-50 dark:bg-green-900/20 py-1.5 px-3 border border-green-100 dark:border-green-800">
          <span class="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px]">sync</span>
          <p class="text-xs font-medium text-green-700 dark:text-green-300">Health data last updated: Today</p>
        </div>
      </div>

      {/* Active Medications Section */}
      <div class="mt-6 flex flex-col gap-3">
        <div class="flex items-center justify-between px-4">
          <h3 class="text-lg font-bold leading-tight dark:text-white">Active Medications</h3>
          <button onClick={() => navigateTo(AppView.PATIENT_MEDICATIONS)} class="text-sm font-medium text-primary hover:text-primary/80">See all</button>
        </div>
        {/* Horizontal Scroll Container */}
        <div class="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar snap-x">
          {/* Card 1 */}
          <div class="snap-start shrink-0 w-[240px] flex flex-col gap-3 rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-gray-800">
            <div class="flex items-start justify-between">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <span class="material-symbols-outlined">pill</span>
              </div>
              <span class="rounded-md bg-orange-50 dark:bg-orange-900/20 px-2 py-1 text-xs font-semibold text-orange-600 dark:text-orange-400">1 pill left</span>
            </div>
            <div>
              <p class="text-base font-bold text-[#111418] dark:text-white">Amoxicillin</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">500mg • Take with food</p>
            </div>
            <div class="mt-1 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
              <div class="h-1.5 w-[90%] rounded-full bg-primary"></div>
            </div>
          </div>
          {/* Card 2 */}
          <div class="snap-start shrink-0 w-[240px] flex flex-col gap-3 rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-transparent dark:border-gray-800">
            <div class="flex items-start justify-between">
              <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400">
                <span class="material-symbols-outlined">wb_sunny</span>
              </div>
              <span class="rounded-md bg-green-50 dark:bg-green-900/20 px-2 py-1 text-xs font-semibold text-green-600 dark:text-green-400">On track</span>
            </div>
            <div>
              <p class="text-base font-bold text-[#111418] dark:text-white">Vitamin D</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">1000IU • Daily Morning</p>
            </div>
            <div class="mt-1 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
              <div class="h-1.5 w-[40%] rounded-full bg-primary"></div>
            </div>
          </div>
        </div>
        <div class="px-4">
          <button class="flex w-full items-center justify-center gap-2 rounded-xl bg-primary/10 py-3 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors">
            <span class="material-symbols-outlined text-[20px]">medication</span>
            Log dosage for today
          </button>
        </div>
      </div>

      {/* Recent Reports Snapshot */}
      <div class="mt-8 flex flex-col px-4">
        <h3 class="mb-3 text-lg font-bold leading-tight dark:text-white">Recent Reports</h3>
        <div class="flex flex-col rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-transparent dark:border-gray-800">
          {/* Timeline Item 1 */}
          <div onClick={() => navigateTo(AppView.PATIENT_REPORT_DETAIL)} class="relative flex gap-4 pb-6 cursor-pointer group">
            <div class="absolute left-[19px] top-8 h-full w-0.5 bg-gray-200 dark:bg-gray-700 last:hidden"></div>
            <div class="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary ring-4 ring-white dark:ring-[#1a2634]">
              <span class="material-symbols-outlined text-[20px]">lab_panel</span>
            </div>
            <div class="flex flex-1 flex-col pt-1">
              <div class="flex justify-between items-start">
                <p class="font-semibold text-[#111418] dark:text-white group-hover:text-primary transition-colors">Blood Panel</p>
                <span class="text-xs text-gray-500">Oct 24</span>
              </div>
              <div class="mt-1 flex items-center gap-2">
                <span class="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
                  <span class="material-symbols-outlined text-[14px]">auto_awesome</span> Analyzed
                </span>
              </div>
            </div>
          </div>
          {/* Timeline Item 2 */}
          <div class="relative flex gap-4">
            <div class="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 ring-4 ring-white dark:ring-[#1a2634]">
              <span class="material-symbols-outlined text-[20px]">radiology</span>
            </div>
            <div class="flex flex-1 flex-col pt-1">
              <div class="flex justify-between items-start">
                <p class="font-semibold text-[#111418] dark:text-white">MRI Scan</p>
                <span class="text-xs text-gray-500">Sept 10</span>
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400">Shared with Dr. Smith</p>
            </div>
          </div>
          <div class="mt-6 border-t border-gray-100 dark:border-gray-700 pt-4">
            <button class="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent py-2.5 text-sm font-semibold text-[#111418] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <span class="material-symbols-outlined text-[20px]">upload_file</span>
              Upload report (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Health Trends Preview */}
      <div class="mt-8 flex flex-col px-4 mb-4">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-lg font-bold leading-tight dark:text-white">Health Trends</h3>
          <button class="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80">
            Full trends <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
        <div class="grid grid-cols-2 gap-3">
          {/* Trend Card 1 */}
          <div class="flex flex-col rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-transparent dark:border-gray-800">
            <div class="flex items-center gap-2 mb-2">
              <span class="material-symbols-outlined text-red-500 text-[20px]">favorite</span>
              <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">Heart Rate</p>
            </div>
            <p class="text-xl font-bold text-[#111418] dark:text-white">72 <span class="text-sm font-normal text-gray-500">bpm</span></p>
            {/* Mock Sparkline */}
            <div class="mt-3 h-10 w-full flex items-end justify-between gap-1">
              {[40, 60, 50, 70, 55, 65, 60].map((h, i) => (
                <div key={i} class={`w-[12%] rounded-t-sm ${i === 6 ? 'bg-red-500' : 'bg-red-100 dark:bg-red-900/20'}`} style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
          {/* Trend Card 2 */}
          <div class="flex flex-col rounded-2xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-transparent dark:border-gray-800">
            <div class="flex items-center gap-2 mb-2">
              <span class="material-symbols-outlined text-blue-500 text-[20px]">water_drop</span>
              <p class="text-xs font-semibold text-gray-500 dark:text-gray-400">Glucose</p>
            </div>
            <p class="text-xl font-bold text-[#111418] dark:text-white">98 <span class="text-sm font-normal text-gray-500">mg/dL</span></p>
            {/* Mock Sparkline */}
            <div class="mt-3 h-10 w-full flex items-end justify-between gap-1">
              {[60, 55, 65, 62, 58, 60, 59].map((h, i) => (
                <div key={i} class={`w-[12%] rounded-t-sm ${i === 6 ? 'bg-blue-500' : 'bg-blue-100 dark:bg-blue-900/20'}`} style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
