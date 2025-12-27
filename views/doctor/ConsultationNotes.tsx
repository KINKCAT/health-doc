import React from 'react';
import { NavigationProps } from '../../types';

export const ConsultationNotes: React.FC<NavigationProps> = ({ goBack }) => {
  return (
    <div class="relative flex h-full min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden">
      {/* TopAppBar */}
      <header class="sticky top-0 z-10 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 border-b border-slate-200 dark:border-slate-800 justify-between">
        <button onClick={goBack} class="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 class="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Consultation Notes</h2>
        <div class="flex size-10 shrink-0 items-center justify-center">
          <span class="text-xs font-medium text-slate-500 dark:text-slate-400">Saved</span>
        </div>
      </header>

      <main class="flex-1 flex flex-col pb-32">
        {/* Patient Context */}
        <div class="flex items-center gap-4 px-4 py-4 border-b border-slate-100 dark:border-slate-800/50">
          <div class="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12 border border-slate-200 dark:border-slate-700 shadow-sm" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEVRZyp45dOjyt3y1qp6ZUC1LE0kpB5t6y95ClTTKCfB4MidDIp4LqD4rP9gFYQNBauazRJCpzyl5iFARVJpYIdti0hXKxl3eoo8P5p20k9_yCW_IB79CMAO8dOLP6zX6RxKd8uLBhzWmWhoekmRxby2jI2im1svFtuL4ufgSPILpq5ZyuVLoJYd4sX8RQZ9zC0r8lDpmmONEHc0OlgDWlsYLYmyvjW3XLdBQOgvYQ8-WzesAmrZa4XM-0mYSFtX_-biGalrdpYGk")'}}></div>
          <div class="flex flex-col justify-center flex-1">
            <p class="text-base font-bold leading-normal line-clamp-1">Jane Doe</p>
            <p class="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">ID: 84920 • Oct 24, 2023</p>
          </div>
          <button class="text-primary font-medium text-sm">Details</button>
        </div>

        {/* Dictation Card */}
        <div class="px-4 py-4">
          <div class="flex flex-col gap-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
            <div class="flex items-center gap-4 overflow-hidden">
              <div class="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary">
                <span class="material-symbols-outlined">mic</span>
              </div>
              <div class="flex-1">
                <p class="text-sm font-bold leading-tight truncate">Dictation - 10:15 AM</p>
                <p class="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal truncate">Processing transcription...</p>
              </div>
              <button class="flex shrink-0 items-center justify-center rounded-full size-10 bg-primary text-white hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">
                <span class="material-symbols-outlined">play_arrow</span>
              </button>
            </div>
            <div class="pt-1">
              <div class="flex h-4 items-center justify-center">
                <div class="h-1 flex-1 rounded-full bg-slate-200 dark:bg-slate-600 overflow-hidden">
                  <div class="h-full w-1/3 bg-primary rounded-full"></div>
                </div>
              </div>
              <div class="flex items-center justify-between mt-1">
                <p class="text-slate-500 dark:text-slate-400 text-[10px] font-medium leading-normal tracking-[0.015em]">1:17</p>
                <p class="text-slate-500 dark:text-slate-400 text-[10px] font-medium leading-normal tracking-[0.015em]">2:14</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text Editor */}
        <div class="flex flex-col px-4 py-2 flex-1">
          <label class="flex flex-col flex-1 relative group">
            <span class="text-base font-bold pb-3">Clinical Notes</span>
            <div class="flex items-center gap-1 mb-2">
              <button class="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"><span class="material-symbols-outlined text-[20px]">format_bold</span></button>
              <button class="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"><span class="material-symbols-outlined text-[20px]">format_italic</span></button>
              <button class="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"><span class="material-symbols-outlined text-[20px]">format_list_bulleted</span></button>
              <div class="h-4 w-px bg-slate-300 dark:bg-slate-600 mx-1"></div>
              <button class="flex items-center gap-1 px-2 py-1.5 rounded bg-primary/10 hover:bg-primary/20 text-primary text-xs font-medium transition-colors">
                <span class="material-symbols-outlined text-[16px]">auto_fix_high</span> AI Assist
              </button>
            </div>
            <textarea class="form-input flex w-full flex-1 resize-none rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 placeholder:text-slate-400 p-4 text-base font-normal leading-relaxed min-h-[240px]" placeholder="Start typing consultation notes or use dictation..."></textarea>
            
            <div class="absolute bottom-4 right-4 flex gap-2">
              <button class="size-10 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                <span class="material-symbols-outlined">mic</span>
              </button>
              <button class="size-10 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                <span class="material-symbols-outlined">add_a_photo</span>
              </button>
            </div>
          </label>
        </div>
      </main>

      {/* Footer Action */}
      <div class="fixed bottom-0 left-0 w-full bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 p-4 pb-8 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] dark:shadow-none">
        <div class="flex flex-col gap-4 max-w-[640px] mx-auto">
          <div class="flex items-center justify-between px-1">
            <div class="flex flex-col">
              <span class="text-sm font-medium text-slate-900 dark:text-white">Share summary with patient</span>
              <span class="text-xs text-slate-500 dark:text-slate-400">Include summary in patient's app feed</span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input class="sr-only peer" type="checkbox" />
              <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          <button onClick={goBack} class="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-bold text-white hover:bg-primary/90 focus:ring-4 focus:ring-primary/30 transition-all shadow-lg shadow-primary/30">
            <span class="material-symbols-outlined text-[20px]">check_circle</span> Save & Close Visit
          </button>
        </div>
      </div>
    </div>
  );
};
