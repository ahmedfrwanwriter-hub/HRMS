import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { mockRequests } from '../data/mockData';
// FIX: Changed import path to be relative.
import { WorkflowRequest } from '../types';
import WorkflowTracker from '../components/workflow/WorkflowTracker';
// FIX: Changed import path to be relative for icons.
import { PlusIcon } from '../components/icons/Icons';

const getStatusClass = (status: WorkflowRequest['status']) => {
    switch (status) {
        case 'Approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    }
};

const Requests: React.FC = () => {
    const { t } = useLanguage();
    
    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('requests')}</h1>
                <button className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    {t('create_request')}
                </button>
            </div>

            <div className="space-y-6">
                {mockRequests.map(request => (
                    <div key={request.id} className="p-4 border rounded-lg dark:border-gray-700">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{request.type}</h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {t('employee_name')}: {request.employeeName} | Submitted: {request.dateSubmitted}
                                </p>
                            </div>
                            <span className={`mt-2 sm:mt-0 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(request.status)}`}>
                                {request.status}
                            </span>
                        </div>
                        <WorkflowTracker request={request} />
                         <div className="flex justify-end space-x-3 mt-4">
                            <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">{t('approve')}</button>
                            <button className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700">{t('reject')}</button>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default Requests;