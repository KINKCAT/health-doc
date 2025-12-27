import React, { useState } from 'react';
import { AppView, NavigationProps } from '../../types';

export const PatientOnboarding: React.FC<NavigationProps> = ({ navigateTo }) => {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      navigateTo(AppView.PATIENT_DASHBOARD);
    }
  };

  const content = [
    {
      title: "All your health.\nOne place.",
      desc: "Track medications, understand lab reports, and share everything with your doctor—instantly.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnHJ35aEO3_OChm0zJwX7OI4532ix98WHOJwnv0_tAlqKUJnxRFL9hH20QStEDPl85w3oJAI0Wu8H6Ax-FTVH-VJhuDFt6cSuIFw6RksIAxGII2F7-Zz1F3QPQazcFiul5zy8xPF9XJ9o3xrvT6tdpKtymEWhnieyhq3s2MDYU4Tea_R3rCPWU0KgkZIUwFSwxmS-3vygzzb3CGowWhuREhZHvGgykOJ9RmV4tS-ZFVhSVgIt0KAyq6O1R8VZwhgnXlxT-BNMbpfs"
    },
    {
      title: "Clear explanations,\nnot medical jargon.",
      desc: "Upload blood tests and reports. Get easy-to-read summaries, trends, and questions to ask your doctor.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDw7y8_yqV4Gz7y7z7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y7y" // Abstract representation or reuse safe image
    },
    {
      title: "Your doctor sees the full picture.",
      desc: "Doctors can review your prescriptions, reports, and trends before you walk in.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUpA06J2d6maYsVUzVEwrthVAJDm2MZdQHEhEXCTKrI0i9XwaEH5kigHTuA4T4MaubuHILXl3IFdRT_Hs9k5hbM7FYb-JcfCDAX0--LE_yrp5HcjbLhTmYBAHINY3QZ6Zho46_qfm_Ho9VpJsY16Z0a7sX55tDxobHWzGs98HM_LTFyl9AO7X110E7cMN4AZV3VMxwkzIVDjiUstU2MoxlJVSv36ThEN8u8KSco0o30eegOrIcG4-ivgBilr82zhiJPM7xaWMXbZY"
    }
  ];

  return (
    <div class="relative flex h-full min-h-screen w-full flex-col justify-between bg-background-light dark:bg-background-dark max-w-md mx-auto">
      {/* Top Navigation */}
      <div class="flex items-center p-4 pt-12 pb-2 justify-end w-full">
        <button onClick={() => navigateTo(AppView.PATIENT_DASHBOARD)} class="flex items-center justify-end px-2 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <p class="text-[#617289] dark:text-[#9ca3af] text-base font-bold leading-normal tracking-[0.015em]">Skip</p>
        </button>
      </div>

      {/* Main Content Wrapper */}
      <div class="flex flex-col flex-1 items-center justify-center w-full px-6">
        {/* Hero Illustration */}
        <div class="w-full flex-1 min-h-[320px] max-h-[50vh] flex flex-col justify-center py-4 relative">
           {/* Step 2 specific mockup if active, else simple image */}
           {step === 1 ? (
             <div class="relative w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden p-4">
                <div class="flex items-center justify-between mb-4 border-b border-gray-100 pb-2">
                    <div class="flex items-center gap-2">
                        <div class="bg-blue-100 p-1.5 rounded text-primary"><span class="material-symbols-outlined text-lg">description</span></div>
                        <span class="text-xs font-bold uppercase">Metabolic Panel</span>
                    </div>
                    <div class="h-2 w-2 rounded-full bg-green-500"></div>
                </div>
                <div class="space-y-4">
                    <div class="relative rounded-lg bg-primary/5 p-3 ring-1 ring-primary/20">
                        <div class="flex justify-between items-center mb-1">
                            <span class="text-xs font-bold">Vitamin D</span>
                            <span class="text-xs font-bold text-primary">52 ng/mL</span>
                        </div>
                        <div class="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div class="h-full w-[85%] bg-primary rounded-full"></div>
                        </div>
                        <p class="text-[10px] text-gray-500 mt-1">Levels are optimal.</p>
                    </div>
                </div>
             </div>
           ) : (
            <div 
                class="w-full h-full bg-center bg-contain bg-no-repeat rounded-xl overflow-hidden transition-all duration-500" 
                style={{ backgroundImage: `url("${content[step].img}")`, borderRadius: '1rem' }}
            ></div>
           )}
        </div>

        {/* Indicators */}
        <div class="flex w-full flex-row items-center justify-center gap-3 py-6">
          {[0, 1, 2].map((i) => (
            <div 
                key={i} 
                class={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${i === step ? 'bg-primary shadow-sm shadow-primary/50 scale-110' : 'bg-[#dbe0e6] dark:bg-gray-700'}`}
            ></div>
          ))}
        </div>

        {/* Text Content */}
        <div class="flex flex-col items-center text-center pb-6 min-h-[140px]">
          <h1 class="text-[#111418] dark:text-white tracking-tight text-[32px] font-extrabold leading-tight pb-3 whitespace-pre-line">
            {content[step].title}
          </h1>
          <p class="text-[#4B5563] dark:text-[#9ca3af] text-base font-normal leading-relaxed max-w-[320px]">
            {content[step].desc}
          </p>
        </div>
      </div>

      {/* Bottom Action */}
      <div class="w-full p-6 pb-10 bg-transparent">
        <button 
            onClick={handleNext}
            class="flex w-full items-center justify-center rounded-xl bg-primary px-4 py-4 text-white shadow-lg shadow-primary/30 transition-all active:scale-[0.98] hover:bg-blue-600 hover:shadow-primary/50"
        >
          <span class="text-base font-bold leading-normal tracking-[0.015em]">{step === 2 ? 'Get Started' : 'Continue'}</span>
        </button>
      </div>
    </div>
  );
};
