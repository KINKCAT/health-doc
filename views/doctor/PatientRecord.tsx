import React from 'react';
import { AppView, NavigationProps } from '../../types';

export const PatientRecord: React.FC<NavigationProps> = ({ navigateTo, goBack }) => {
  return (
    <div class="relative flex flex-col min-h-screen w-full bg-background-light dark:bg-background-dark pb-20 overflow-x-hidden">
      {/* Sticky Top App Bar */}
      <div class="sticky top-0 z-20 flex items-center justify-between bg-surface-light dark:bg-surface-dark p-4 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div class="flex items-center gap-4">
          <button onClick={goBack} class="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-[#111418] dark:text-white transition-colors">
            <span class="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h2 class="text-lg font-bold leading-tight tracking-[-0.015em] text-[#111418] dark:text-white">Patient Record</h2>
        </div>
        <div class="flex items-center gap-2">
          <button class="flex items-center justify-center p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            <span class="material-symbols-outlined text-[24px]">chat_bubble</span>
          </button>
          <button class="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-[#111418] dark:text-white transition-colors">
            <span class="material-symbols-outlined text-[24px]">more_vert</span>
          </button>
        </div>
      </div>

      <main class="flex flex-col w-full pb-6">
        {/* Action Buttons */}
        <div class="flex w-full gap-3 px-4 pt-6 pb-2">
          <button class="flex-1 flex items-center justify-center h-12 gap-2 px-4 bg-primary text-white rounded-lg shadow-md hover:bg-blue-600 active:bg-blue-700 transition-colors">
            <span class="material-symbols-outlined text-[20px]">check_circle</span>
            <span class="text-sm font-bold truncate">Approve Appt</span>
          </button>
          <button class="flex-1 flex items-center justify-center h-12 gap-2 px-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <span class="material-symbols-outlined text-[20px]">calendar_clock</span>
            <span class="text-sm font-bold truncate">Reschedule</span>
          </button>
        </div>

        {/* Profile Header */}
        <div class="px-4 py-4">
          <div class="flex flex-col gap-4 p-5 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
            <div class="flex items-center gap-4">
              <div class="relative shrink-0">
                <div class="bg-center bg-no-repeat bg-cover rounded-full h-20 w-20 ring-4 ring-gray-50 dark:ring-gray-800" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEVRZyp45dOjyt3y1qp6ZUC1LE0kpB5t6y95ClTTKCfB4MidDIp4LqD4rP9gFYQNBauazRJCpzyl5iFARVJpYIdti0hXKxl3eoo8P5p20k9_yCW_IB79CMAO8dOLP6zX6RxKd8uLBhzWmWhoekmRxby2jI2im1svFtuL4ufgSPILpq5ZyuVLoJYd4sX8RQZ9zC0r8lDpmmONEHc0OlgDWlsYLYmyvjW3XLdBQOgvYQ8-WzesAmrZa4XM-0mYSFtX_-biGalrdpYGk")'}}></div>
                <div class="absolute bottom-0 right-0 h-5 w-5 bg-green-500 rounded-full border-2 border-white dark:border-surface-dark"></div>
              </div>
              <div class="flex flex-col">
                <h1 class="text-xl font-bold text-[#111418] dark:text-white">Jane Doe</h1>
                <p class="text-sm text-[#617289] dark:text-gray-400 mt-1">34 Yrs • Female • ID: #84920</p>
                <div class="flex items-center gap-1 mt-1 text-sm text-[#617289] dark:text-gray-400">
                  <span class="material-symbols-outlined text-[16px]">event</span>
                  <span>Last Visit: Oct 12, 2023</span>
                </div>
              </div>
            </div>
            {/* Quick Vitals */}
            <div class="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 dark:border-gray-700 mt-1">
              <div class="flex flex-col items-center justify-center p-2 rounded-lg bg-background-light dark:bg-gray-800/50">
                <span class="text-xs text-[#617289] dark:text-gray-400 uppercase font-semibold">Weight</span>
                <span class="text-sm font-bold text-[#111418] dark:text-white">142 lbs</span>
              </div>
              <div class="flex flex-col items-center justify-center p-2 rounded-lg bg-background-light dark:bg-gray-800/50">
                <span class="text-xs text-[#617289] dark:text-gray-400 uppercase font-semibold">Height</span>
                <span class="text-sm font-bold text-[#111418] dark:text-white">5'7"</span>
              </div>
              <div class="flex flex-col items-center justify-center p-2 rounded-lg bg-background-light dark:bg-gray-800/50">
                <span class="text-xs text-[#617289] dark:text-gray-400 uppercase font-semibold">Blood</span>
                <span class="text-sm font-bold text-[#111418] dark:text-white">A+</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insight */}
        <div class="px-4 pb-2">
          <div class="relative overflow-hidden p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-100 dark:border-blue-800 shadow-sm">
            <div class="absolute top-0 right-0 p-3 opacity-10">
              <span class="material-symbols-outlined text-[64px] text-primary">auto_awesome</span>
            </div>
            <div class="flex gap-3 relative z-10">
              <div class="shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-blue-900 text-primary shadow-sm">
                <span class="material-symbols-outlined text-[20px]">auto_awesome</span>
              </div>
              <div class="flex flex-col gap-1">
                <h3 class="text-sm font-bold text-[#111418] dark:text-white">AI Health Insight</h3>
                <p class="text-sm leading-relaxed text-[#111418] dark:text-gray-200">
                  Patient's iron levels have <span class="text-green-600 dark:text-green-400 font-medium">improved by 15%</span> since last month. Cholesterol remains slightly elevated compared to baseline.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Medications */}
        <div class="px-4 py-4">
          <div class="flex items-center justify-between mb-3 px-1">
            <h3 class="text-lg font-bold text-[#111418] dark:text-white">Current Medications</h3>
            <button class="text-sm font-medium text-primary hover:text-blue-700">See All</button>
          </div>
          <div class="flex flex-col gap-3">
            <div class="flex items-center p-4 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div class="flex items-center justify-center h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary shrink-0">
                <span class="material-symbols-outlined">medication</span>
              </div>
              <div class="ml-4 flex-1">
                <div class="flex justify-between items-start">
                  <h4 class="font-bold text-[#111418] dark:text-white">Lisinopril</h4>
                  <span class="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">Taken Today</span>
                </div>
                <p class="text-sm text-[#617289] dark:text-gray-400">10mg • Daily</p>
              </div>
            </div>
          </div>
        </div>

        {/* Doctor's Notes */}
        <div class="px-4 pb-6">
          <div class="flex items-center justify-between mb-3 px-1">
            <h3 class="text-lg font-bold text-[#111418] dark:text-white">Doctor's Notes</h3>
            <button onClick={() => navigateTo(AppView.CONSULTATION_NOTES)} class="flex items-center gap-1 text-sm font-medium text-primary hover:text-blue-700">
              <span class="material-symbols-outlined text-[18px]">edit_note</span> Edit
            </button>
          </div>
          <div class="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-xl border border-yellow-100 dark:border-yellow-900/30">
            <p class="text-sm text-[#111418] dark:text-gray-200 leading-relaxed">
              Patient complains of mild fatigue in the mornings. Advised to increase hydration and monitor sleep schedule. We will review the dosage of Metformin in the next visit if symptoms persist.
            </p>
            <div class="mt-3 text-xs text-gray-500 flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px]">lock</span> Private Note • Last edited 2 days ago
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
