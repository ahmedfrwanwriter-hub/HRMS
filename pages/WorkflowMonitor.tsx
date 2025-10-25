
import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { mockRequests } from '../data/mockData';
// FIX: Changed import path to be relative.
import { WorkflowRequest } from '../types';
import WorkflowTracker from '../components/workflow/WorkflowTracker';
import ProcessDetailsModal from '../components/workflow/ProcessDetailsModal';
// FIX: Changed import path to be relative for icons.
import { EyeIcon } from '../components/icons/Icons';

const getStatusClass = (status: WorkflowRequest['status']) => {
    switch (status) {
        case 'Approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    }
};

const WorkflowMonitor: React.FC = () => {
    const { t } = useLanguage();
    const [requests] = React.useState<WorkflowRequest[]>(mockRequests);
    const [selectedRequest, setSelectedRequest] = React.useState<WorkflowRequest | null>(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const openDetails = (request: WorkflowRequest) => {
        setSelectedRequest(request);
        setIsModalOpen(true);
    };

    return (
        <>
            <Card>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('workflow_monitor')}</h1>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stage</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {requests.map((req) => (
                                <tr key={req.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{req.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{req.employeeName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(req.status)}`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300 capitalize">{t(req.currentApprover === 'hr' ? 'hr_specialist' : req.currentApprover)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onClick={() => openDetails(req)} className="text-primary-600 hover:text-primary-800" title={t('view')}>
                                            <EyeIcon className="w-5 h-5"/>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <ProcessDetailsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                request={selectedRequest}
            />
        </>
    );
};

export default WorkflowMonitor;
