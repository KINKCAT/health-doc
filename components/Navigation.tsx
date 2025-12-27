import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  activeView: AppView;
  navigateTo: (view: AppView) => void;
  role: 'patient' | 'doctor';
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, navigateTo, role }) => {
  if (role === 'patient') {
    return (
      <div class="fixed bottom-0 left-0 right-0 z-50 flex h-20 w-full items-start justify-around border-t border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-2 pb-6 pt-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => navigateTo(AppView.PATIENT_DASHBOARD)}
          class={`group flex flex-col items-center gap-1 ${activeView === AppView.PATIENT_DASHBOARD ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.PATIENT_DASHBOARD ? 'filled' : ''}`}>home</span>
          <span class="text-[10px] font-medium">Home</span>
        </button>
        <button 
          onClick={() => navigateTo(AppView.PATIENT_MEDICATIONS)}
          class={`group flex flex-col items-center gap-1 ${activeView === AppView.PATIENT_MEDICATIONS ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.PATIENT_MEDICATIONS ? 'filled' : ''}`}>pill</span>
          <span class="text-[10px] font-medium">Meds</span>
        </button>
        <button 
          onClick={() => navigateTo(AppView.PATIENT_REPORTS)}
          class={`group flex flex-col items-center gap-1 ${activeView === AppView.PATIENT_REPORTS || activeView === AppView.PATIENT_REPORT_DETAIL ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.PATIENT_REPORTS ? 'filled' : ''}`}>analytics</span>
          <span class="text-[10px] font-medium">Reports</span>
        </button>
        <button 
          onClick={() => navigateTo(AppView.FIND_DOCTOR)}
          class={`group flex flex-col items-center gap-1 ${activeView === AppView.FIND_DOCTOR ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
        >
          <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.FIND_DOCTOR ? 'filled' : ''}`}>search</span>
          <span class="text-[10px] font-medium">Find Doc</span>
        </button>
      </div>
    );
  }

  // Doctor Nav
  return (
    <div class="fixed bottom-0 left-0 right-0 z-50 flex h-20 w-full items-start justify-around border-t border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-2 pb-6 pt-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => navigateTo(AppView.DOCTOR_DASHBOARD)}
        class={`group flex flex-col items-center gap-1 ${activeView === AppView.DOCTOR_DASHBOARD ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
      >
        <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.DOCTOR_DASHBOARD ? 'filled' : ''}`}>grid_view</span>
        <span class="text-[10px] font-medium">Dash</span>
      </button>
      <button 
        onClick={() => navigateTo(AppView.DOCTOR_PATIENT_QUEUE)}
        class={`group flex flex-col items-center gap-1 ${activeView === AppView.DOCTOR_PATIENT_QUEUE ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
      >
        <span class={`material-symbols-outlined text-[24px] ${activeView === AppView.DOCTOR_PATIENT_QUEUE ? 'filled' : ''}`}>groups</span>
        <span class="text-[10px] font-medium">Queue</span>
      </button>
      <button 
        class={`group flex flex-col items-center gap-1 text-gray-400 dark:text-gray-500`}
      >
        <span class="material-symbols-outlined text-[24px]">calendar_today</span>
        <span class="text-[10px] font-medium">Schedule</span>
      </button>
    </div>
  );
};
