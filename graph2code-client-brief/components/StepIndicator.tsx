import React from 'react';
import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStepIndex: number;
  totalSteps: number;
  stepTitles: string[];
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStepIndex, totalSteps, stepTitles }) => {
  return (
    <div className="w-full py-4 px-6 bg-white border-b border-gray-100 sticky top-0 z-10 hidden md:block">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {stepTitles.map((title, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;
          
          return (
            <div key={index} className="flex flex-col items-center relative z-10 w-full">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300
                  ${isCompleted ? 'bg-green-500 text-white' : isCurrent ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-gray-200 text-gray-500'}
                `}
              >
                {isCompleted ? <Check size={14} /> : index + 1}
              </div>
              <span className={`text-[10px] mt-2 uppercase tracking-wide font-medium ${isCurrent ? 'text-blue-600' : 'text-gray-400'}`}>
                {title}
              </span>
              
              {/* Connector Line */}
              {index !== totalSteps - 1 && (
                <div className={`absolute top-4 left-1/2 w-full h-[2px] -z-10 
                  ${index < currentStepIndex ? 'bg-green-500' : 'bg-gray-200'}`} 
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
