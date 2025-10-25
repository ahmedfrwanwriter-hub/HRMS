import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
import { PlusIcon } from '../components/icons/Icons';
import Modal from '../components/common/Modal';
import TransferForm from '../components/employee/TransferForm';
// FIX: Changed import path to be relative.
import { useAppContext } from '../contexts/AppContext';

// Mock data for transfers
const mockTransfers = [
    { id: 1, employeeName: 'Alice Johnson', fromDept: 'Sales', toDept: 'Marketing', date: '2023-11-15', status: 'Completed' },
    { id: 2, employeeName: 'Charlie Brown', fromDept: 'IT', toDept: 'Engineering', date: '2023-12-01', status: 'Pending' },
];

const Transfers: React.FC = () => {
    const { t } = useLanguage();
    const { employees } = useAppContext();
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleSave = (data: any) => {
        console.log('Saving transfer:', data);
        setIsModalOpen(false);
    };

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('transfers')}</h1>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Initiate Transfer
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">To Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                           {mockTransfers.map((transfer) => (
                                <tr key={transfer.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{transfer.employeeName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{transfer.fromDept}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{transfer.toDept}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{transfer.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{transfer.status}</td>
                                </tr>
                           ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Initiate Employee Transfer">
                <TransferForm employees={employees} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </>
    );
};

export default Transfers;