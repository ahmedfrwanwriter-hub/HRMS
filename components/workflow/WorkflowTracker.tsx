import * as React from 'react';
// FIX: Changed import path to be relative.
import { WorkflowRequest, Role } from '../../types';
// FIX: Changed import path to be relative for icons.
import { CheckCircleIcon } from '../icons/Icons';
import { useLanguage } from '../../contexts/LanguageContext';

interface WorkflowTrackerProps {
  request: WorkflowRequest;
}

const workflowSteps: Role[] = ['employee', 'manager', 'hr'];

const WorkflowTracker: React.FC<WorkflowTrackerProps> = ({ request }) => {
  const { t } = useLanguage();
  const currentIndex = workflowSteps.indexOf(request.currentApprover);

  const getStepStatus = (stepIndex: number) => {
    if (request.status === 'Approved') return 'completed';
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex && request.status === 'Pending') return 'current';
    if (request.status === 'Rejected' && stepIndex === currentIndex) return 'rejected';
    return 'upcoming';
  };

  return (
    <div className="w-full">
      <ol className="flex items-center w-full">
        {workflowSteps.map((step, index) => {
          const status = getStepStatus(index);
          const isLast = index === workflowSteps.length - 1;

          let colorClasses = 'text-gray-400 dark:text-gray-500';
          if (status === 'completed') colorClasses = 'text-green-600 dark:text-green-500';
          if (status === 'current') colorClasses = 'text-blue-600 dark:text-blue-500';
          if (status === 'rejected') colorClasses = 'text-red-600 dark:text-red-500';

          return (
            <React.Fragment key={step}>
              <li className={`flex items-center ${colorClasses}`}>
                {status === 'completed' ? (
                  <CheckCircleIcon className="w-5 h-5 mr-2" />
                ) : (
                  <span className={`flex items-center justify-center w-5 h-5 mr-2 text-xs border rounded-full shrink-0 ${
                    status === 'current' ? 'border-blue-600 dark:border-blue-500' : 
                    status === 'rejected' ? 'border-red-600 dark:border-red-500' : 
                    'border-gray-500 dark:border-gray-400'}`
                  }>
                    {index + 1}
                  </span>
                )}
                <span className="text-sm font-medium hidden sm:inline-flex">{t(step === 'hr' ? 'hr_specialist' : step)}</span>
              </li>
              {!isLast && (
                <li className={`flex-auto border-t-2 transition duration-500 mx-4 ${
                    status === 'completed' ? 'border-green-600' : 'border-gray-200 dark:border-gray-700'
                }`}></li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </div>
  );
};

export default WorkflowTracker;