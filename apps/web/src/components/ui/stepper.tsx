import React from "react";
import { Check } from "lucide-react";

interface StepperProps {
  currentStep: number;
  steps: string[];
}

export const Stepper: React.FC<StepperProps> = ({ currentStep, steps }) => {
  return (
    <nav
      aria-label="Progresso das etapas"
      className="w-full py-3 sm:py-4 mb-5 sm:mb-8"
    >
      <div className="flex items-start justify-between w-full min-w-0">
        {steps.map((stepLabel, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <React.Fragment key={`${stepLabel}-${index}`}>
              <div className="flex flex-col items-center shrink-0 min-w-0 group">
                <div
                  aria-current={isCurrent ? "step" : undefined}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-300 ${
                    isCompleted
                      ? "bg-[#43B02A] text-white shadow-sm"
                      : isCurrent
                      ? "bg-[#D72685] text-white ring-4 ring-[#D72685]/30 shadow-md"
                      : "bg-zinc-100 text-zinc-500 border border-zinc-200"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  ) : (
                    stepNumber
                  )}
                </div>

                <span
                  title={stepLabel}
                  className={`text-[11px] leading-tight sm:text-sm mt-2 font-semibold tracking-wide transition-colors duration-200 max-w-[68px] sm:max-w-[128px] text-center line-clamp-2 break-words ${
                    isCurrent
                      ? "text-zinc-900 font-bold"
                      : isCompleted
                      ? "text-zinc-700"
                      : "text-zinc-400"
                  }`}
                >
                  {stepLabel}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`flex-1 min-w-2 h-[2px] mt-[17px] sm:mt-[21px] mx-1.5 sm:mx-4 transition-colors duration-300 ${
                    currentStep > stepNumber ? "bg-[#43B02A]" : "bg-zinc-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};  