import React from 'react';
import { AppView, NavigationProps } from '../types';

export const RoleSelection: React.FC<NavigationProps> = ({ navigateTo }) => {
  return (
    <div class="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-background-dark shadow-xl">
      <div class="flex items-center p-4 pb-2 justify-between">
        <button class="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span class="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h2 class="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">HealthTrack</h2>
      </div>

      <div class="flex flex-col items-center justify-center pt-8 pb-4 px-6">
        <div class="size-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <span class="material-symbols-outlined text-primary text-[40px]">health_and_safety</span>
        </div>
        <h1 class="text-[#111418] dark:text-white tracking-tight text-[28px] font-bold leading-tight text-center mb-2">Welcome to HealthTrack</h1>
        <p class="text-[#617289] dark:text-gray-400 text-base font-normal leading-normal text-center max-w-[280px]">
          Manage your health journey or monitor your patients efficiently.
        </p>
      </div>

      <div class="w-full px-6 py-4">
        <p class="text-[#111418] dark:text-white text-lg font-semibold leading-normal text-center">Sign in as:</p>
      </div>

      <div class="flex flex-col gap-4 px-4 pb-8 flex-1">
        {/* Patient Card */}
        <button 
          onClick={() => navigateTo(AppView.PATIENT_ONBOARDING)}
          class="group relative flex flex-col w-full text-left transition-all hover:shadow-lg active:scale-[0.99] focus:outline-none ring-2 ring-transparent focus:ring-primary/50 rounded-xl overflow-hidden bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700"
        >
          <div class="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors"></div>
          <div class="flex items-stretch p-4 gap-4">
            <div class="flex items-center justify-center size-14 rounded-full bg-blue-50 dark:bg-primary/20 shrink-0">
              <span class="material-symbols-outlined text-primary text-[28px]">person</span>
            </div>
            <div class="flex flex-col justify-center flex-1 gap-1">
              <p class="text-[#111418] dark:text-white text-lg font-bold leading-tight">Patient</p>
              <p class="text-[#617289] dark:text-gray-400 text-sm font-normal leading-normal">Track medications & labs</p>
            </div>
            <div class="flex items-center justify-center pl-2">
              <div class="size-8 rounded-full bg-transparent group-hover:bg-primary group-hover:text-white text-[#617289] dark:text-gray-400 transition-all flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">arrow_forward_ios</span>
              </div>
            </div>
          </div>
        </button>

        {/* Doctor Card */}
        <button 
          onClick={() => navigateTo(AppView.DOCTOR_DASHBOARD)}
          class="group relative flex flex-col w-full text-left transition-all hover:shadow-lg active:scale-[0.99] focus:outline-none ring-2 ring-transparent focus:ring-primary/50 rounded-xl overflow-hidden bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700"
        >
          <div class="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors"></div>
          <div class="flex items-stretch p-4 gap-4">
            <div class="flex items-center justify-center size-14 rounded-full bg-blue-50 dark:bg-primary/20 shrink-0">
              <span class="material-symbols-outlined text-primary text-[28px]">stethoscope</span>
            </div>
            <div class="flex flex-col justify-center flex-1 gap-1">
              <p class="text-[#111418] dark:text-white text-lg font-bold leading-tight">Doctor</p>
              <p class="text-[#617289] dark:text-gray-400 text-sm font-normal leading-normal">View patient reports & data</p>
            </div>
            <div class="flex items-center justify-center pl-2">
              <div class="size-8 rounded-full bg-transparent group-hover:bg-primary group-hover:text-white text-[#617289] dark:text-gray-400 transition-all flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">arrow_forward_ios</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      <div class="p-4 mt-auto">
        <div class="flex flex-col items-center gap-4">
          <p class="text-[#617289] dark:text-gray-400 text-sm">
            New here? <a class="text-primary font-medium hover:underline" href="#">Create an account</a>
          </p>
          <div class="h-1 w-32 bg-gray-200 dark:bg-gray-700 rounded-full mt-2"></div>
        </div>
      </div>
    </div>
  );
};
