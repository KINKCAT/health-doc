import React from 'react';
import { AppView, NavigationProps } from '../../types';

export const ReportDetail: React.FC<NavigationProps> = ({ navigateTo, goBack }) => {
  return (
    <div class="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header class="sticky top-0 z-20 flex items-center justify-between bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 border-b border-gray-200 dark:border-gray-800">
        <button onClick={goBack} class="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-[#111418] dark:text-white">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 class="text-lg font-bold leading-tight tracking-tight flex-1 text-center truncate px-2 dark:text-white">
          Metabolic Panel - Oct 24
        </h1>
        <button class="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-primary">
          <span class="material-symbols-outlined">download</span>
        </button>
      </header>

      <main class="flex-1 flex flex-col gap-6 p-4 pb-28">
        {/* AI Summary Section */}
        <section class="flex flex-col gap-3">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
            <h2 class="text-base font-bold text-[#111418] dark:text-white">AI Analysis</h2>
          </div>
          <div class="rounded-xl border border-primary/20 bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-800 dark:to-gray-800/50 p-5 shadow-sm">
            <div class="flex flex-col gap-4">
              {/* Normal Findings */}
              <div class="flex gap-3 items-start">
                <div class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                  <span class="material-symbols-outlined text-[16px] font-bold">check</span>
                </div>
                <div>
                  <p class="text-sm font-medium leading-normal text-[#111418] dark:text-white">Healthy Levels</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    Your <strong class="text-gray-900 dark:text-gray-200">Cholesterol</strong> and <strong class="text-gray-900 dark:text-gray-200">Sodium</strong> are within the optimal range. Keep up the good hydration!
                  </p>
                </div>
              </div>
              {/* Attention Findings */}
              <div class="flex gap-3 items-start">
                <div class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                  <span class="material-symbols-outlined text-[16px] font-bold">priority_high</span>
                </div>
                <div>
                  <p class="text-sm font-medium leading-normal text-[#111418] dark:text-white">Needs Attention</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    <strong class="text-gray-900 dark:text-gray-200">Vitamin D</strong> is 15% lower than last month. Consider increasing sun exposure or supplements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Section */}
        <section>
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-lg font-bold text-[#111418] dark:text-white">Key Metrics</h2>
            <button class="text-sm font-medium text-primary hover:text-blue-600 transition-colors">See All</button>
          </div>
          <div class="grid grid-cols-2 gap-3">
            {/* Metric Card: Glucose (Normal) */}
            <div class="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
              <div class="flex justify-between items-start">
                <div class="flex flex-col">
                  <span class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Glucose</span>
                  <span class="text-2xl font-bold text-gray-900 dark:text-white mt-1">98</span>
                  <span class="text-xs text-gray-400 dark:text-gray-500">mg/dL</span>
                </div>
                <span class="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">show_chart</span>
              </div>
              <div class="flex items-center gap-1.5 self-start rounded-full bg-green-50 dark:bg-green-900/20 px-2 py-0.5">
                <span class="size-1.5 rounded-full bg-green-500"></span>
                <span class="text-xs font-bold text-green-700 dark:text-green-400">Normal</span>
              </div>
            </div>
            {/* Metric Card: Vitamin D (Low) */}
            <div class="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm hover:border-amber-500/30 transition-colors cursor-pointer group">
              <div class="flex justify-between items-start">
                <div class="flex flex-col">
                  <span class="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Vitamin D</span>
                  <span class="text-2xl font-bold text-amber-600 dark:text-amber-500 mt-1">18</span>
                  <span class="text-xs text-gray-400 dark:text-gray-500">ng/mL</span>
                </div>
                <span class="material-symbols-outlined text-gray-300 group-hover:text-amber-500 transition-colors">show_chart</span>
              </div>
              <div class="flex items-center gap-1.5 self-start rounded-full bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5">
                <span class="size-1.5 rounded-full bg-amber-500"></span>
                <span class="text-xs font-bold text-amber-700 dark:text-amber-400">Low</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trends Section */}
        <section class="flex flex-col gap-3">
          <h2 class="text-lg font-bold text-[#111418] dark:text-white">Trends (Last 3 Reports)</h2>
          <div class="flex flex-col rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
            {/* Trend Item 1 */}
            <div class="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700/50">
              <div class="flex flex-col flex-1">
                <span class="text-sm font-bold text-gray-900 dark:text-white">Glucose</span>
                <span class="text-xs text-gray-500 dark:text-gray-400">Stable</span>
              </div>
              <div class="flex items-end gap-1 h-8 w-16 mx-4">
                <div class="w-1/3 bg-blue-200 dark:bg-blue-900 rounded-t-sm h-[80%]"></div>
                <div class="w-1/3 bg-blue-300 dark:bg-blue-800 rounded-t-sm h-[85%]"></div>
                <div class="w-1/3 bg-primary rounded-t-sm h-[82%]"></div>
              </div>
              <div class="flex flex-col items-end w-16">
                <span class="text-sm font-bold text-gray-900 dark:text-white">98</span>
                <span class="text-xs text-green-600 dark:text-green-400 font-medium flex items-center">-2%</span>
              </div>
            </div>
            {/* Trend Item 2 */}
            <div class="flex items-center justify-between p-4">
              <div class="flex flex-col flex-1">
                <span class="text-sm font-bold text-gray-900 dark:text-white">Vitamin D</span>
                <span class="text-xs text-amber-600 dark:text-amber-500">Declining</span>
              </div>
              <div class="flex items-end gap-1 h-8 w-16 mx-4">
                <div class="w-1/3 bg-blue-200 dark:bg-blue-900 rounded-t-sm h-[90%]"></div>
                <div class="w-1/3 bg-blue-300 dark:bg-blue-800 rounded-t-sm h-[60%]"></div>
                <div class="w-1/3 bg-amber-500 rounded-t-sm h-[40%]"></div>
              </div>
              <div class="flex flex-col items-end w-16">
                <span class="text-sm font-bold text-amber-600 dark:text-amber-500">18</span>
                <span class="text-xs text-red-500 font-medium flex items-center">-15%</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div class="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#101822] border-t border-gray-200 dark:border-gray-800 p-4 max-w-md mx-auto">
        <button class="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-bold text-white shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all hover:bg-blue-600">
          <span class="material-symbols-outlined">share</span>
          Share with Doctor
        </button>
      </div>
    </div>
  );
};
