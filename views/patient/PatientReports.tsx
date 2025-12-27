import React from 'react';
import { AppView, NavigationProps } from '../../types';

export const PatientReports: React.FC<NavigationProps> = ({ navigateTo }) => {
  return (
    <div class="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark pb-24">
      {/* Header */}
      <div class="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div class="flex items-center px-4 py-3 justify-between">
          <h2 class="text-2xl font-bold leading-tight tracking-tight flex-1 dark:text-white">Reports</h2>
          <div class="flex items-center justify-end gap-3">
            <button class="flex items-center justify-center rounded-full w-10 h-10 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
              <span class="material-symbols-outlined">filter_list</span>
            </button>
            <button class="flex items-center justify-center rounded-full w-10 h-10 bg-primary text-white shadow-lg shadow-primary/30 active:scale-95 transition-transform">
              <span class="material-symbols-outlined">add</span>
            </button>
          </div>
        </div>
        <div class="px-4 pb-3">
          <div class="relative flex items-center w-full h-11 rounded-xl bg-white dark:bg-surface-dark shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <div class="text-gray-400 dark:text-gray-500 flex items-center justify-center pl-3">
              <span class="material-symbols-outlined">search</span>
            </div>
            <input class="flex-1 bg-transparent border-none text-base text-gray-900 dark:text-white placeholder:text-gray-400 px-3 focus:outline-none focus:ring-0" placeholder="Search reports, labs or doctors" />
          </div>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto pt-4">
        {/* November 2023 */}
        <div class="relative grid grid-cols-[48px_1fr] gap-x-2 px-4">
          <div class="flex flex-col items-center"><div class="w-[2px] bg-gray-200 dark:bg-gray-700 h-full"></div></div>
          <div class="pb-4 pt-2">
            <h3 class="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">November 2023</h3>
          </div>

          {/* Item 1 */}
          <div class="flex flex-col items-center h-full relative">
            <div class="absolute top-6 w-3 h-3 rounded-full bg-primary border-2 border-white dark:border-background-dark ring-4 ring-primary/20 z-10"></div>
            <div class="w-[2px] bg-gray-200 dark:bg-gray-700 h-full"></div>
          </div>
          <div class="pb-6" onClick={() => navigateTo(AppView.PATIENT_REPORT_DETAIL)}>
            <div class="group relative flex flex-col bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div class="p-4 flex gap-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
                    <span class="material-symbols-outlined text-[28px]">hematology</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-start">
                    <h4 class="text-base font-bold text-gray-900 dark:text-white truncate pr-2">Complete Blood Count</h4>
                    <span class="text-xs font-medium text-gray-400 whitespace-nowrap">Nov 14</span>
                  </div>
                  <p class="text-sm text-gray-500 dark:text-gray-400 mb-2 truncate">Quest Diagnostics</p>
                  <div class="flex items-center gap-2">
                    <span class="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      <span class="material-symbols-outlined text-[14px] leading-none">auto_awesome</span> AI Summarized
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div class="flex flex-col items-center h-full relative">
            <div class="absolute top-6 w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 border-2 border-white dark:border-background-dark z-10"></div>
            <div class="w-[2px] bg-gray-200 dark:bg-gray-700 h-full"></div>
          </div>
          <div class="pb-6">
            <div class="group relative flex flex-col bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div class="p-4 flex gap-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-500">
                    <span class="material-symbols-outlined text-[28px]">science</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-start">
                    <h4 class="text-base font-bold text-gray-900 dark:text-white truncate pr-2">Lipid Panel</h4>
                    <span class="text-xs font-medium text-gray-400 whitespace-nowrap">Nov 02</span>
                  </div>
                  <p class="text-sm text-gray-500 dark:text-gray-400 mb-2 truncate">City Hospital Lab</p>
                  <div class="flex items-center gap-2">
                    <span class="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                      <span class="material-symbols-outlined text-[14px] leading-none animate-spin">progress_activity</span> Processing...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* October 2023 */}
        <div class="relative grid grid-cols-[48px_1fr] gap-x-2 px-4">
          <div class="flex flex-col items-center"><div class="w-[2px] bg-gray-200 dark:bg-gray-700 h-full"></div></div>
          <div class="pb-4 pt-2">
            <h3 class="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">October 2023</h3>
          </div>

          <div class="flex flex-col items-center h-full relative">
            <div class="absolute top-6 w-3 h-3 rounded-full bg-primary border-2 border-white dark:border-background-dark ring-4 ring-primary/20 z-10"></div>
            <div class="w-[2px] bg-gray-200 dark:bg-gray-700 h-full bg-gradient-to-b from-gray-200 dark:from-gray-700 to-transparent"></div>
          </div>
          <div class="pb-6" onClick={() => navigateTo(AppView.PATIENT_REPORT_DETAIL)}>
            <div class="group relative flex flex-col bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div class="p-4 flex gap-4">
                <div class="flex-shrink-0">
                  <div class="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <span class="material-symbols-outlined text-[28px]">prescriptions</span>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-start">
                    <h4 class="text-base font-bold text-gray-900 dark:text-white truncate pr-2">Metabolic Panel</h4>
                    <span class="text-xs font-medium text-gray-400 whitespace-nowrap">Oct 28</span>
                  </div>
                  <p class="text-sm text-gray-500 dark:text-gray-400 mb-2 truncate">LabCorp Downtown</p>
                  <div class="flex items-center gap-2">
                    <span class="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      <span class="material-symbols-outlined text-[14px] leading-none">auto_awesome</span> AI Summarized
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
