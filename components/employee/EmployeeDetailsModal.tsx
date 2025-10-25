import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';
import Modal from '../common/Modal';
// FIX: Changed import path to be relative for CareerHistory component.
import CareerHistory from './CareerHistory';
import { useLanguage } from '../../contexts/LanguageContext';

interface EmployeeDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  employee: Employee | null;
}

const EmployeeDetailsModal: React.FC<EmployeeDetailsModalProps> = ({ isOpen, onClose, employee }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = React.useState<'personal' | 'job' | 'history' | 'docs'>('personal');

  if (!employee) return null;
  
  const InfoField: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900 dark:text-white">{value}</dd>
    </div>
  );

  const TabButton: React.FC<{tabId: 'personal' | 'job' | 'history' | 'docs', label: string}> = ({ tabId, label }) => (
    <button
        onClick={() => setActiveTab(tabId)}
        className={`${
            activeTab === tabId
            ? 'border-primary-500 text-primary-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
    >
       {label}
    </button>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('employee_list')}>
        <div className="max-h-[80vh] overflow-y-auto">
            <div className="flex items-center space-x-4 mb-6">
                <img className="h-20 w-20 rounded-full" src={employee.avatar} alt={employee.name} />
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{employee.name}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{employee.jobTitle}</p>
                </div>
            </div>

            <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <TabButton tabId="personal" label={t('personal_information')} />
                    <TabButton tabId="job" label={t('job_information')} />
                    <TabButton tabId="history" label={t('career_history')} />
                    <TabButton tabId="docs" label={t('documents')} />
                </nav>
            </div>
            
            <div className="mt-6">
                {activeTab === 'personal' && (
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                        <InfoField label="Full Name" value={employee.name} />
                        <InfoField label="Email Address" value={employee.email} />
                        <InfoField label="Phone Number" value={employee.phone} />
                    </dl>
                )}
                 {activeTab === 'job' && (
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                        <InfoField label="Employee ID" value={employee.employeeId} />
                        <InfoField label="Department" value={employee.department} />
                        <InfoField label="Job Title" value={employee.jobTitle} />
                        <InfoField label="Employment Type" value={employee.employmentType} />
                        <InfoField label="Hire Date" value={employee.hireDate} />
                        <InfoField label="Employment Status" value={employee.status} />
                        <InfoField label="Base Salary" value={`$${employee.baseSalary.toLocaleString()}`} />
                        <InfoField label="Salary Status" value={employee.salaryStatus} />
                    </dl>
                )}
                 {activeTab === 'history' && (
                    <CareerHistory employeeId={employee.id} />
                )}
                 {activeTab === 'docs' && (
                    <div className="text-center py-8">
                         <p className="text-gray-500 dark:text-gray-400">No documents archived for this employee yet.</p>
                    </div>
                )}
            </div>
        </div>
    </Modal>
  );
};

export default EmployeeDetailsModal;