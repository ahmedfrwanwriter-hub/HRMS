import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
import { mockEmployees } from '../data/mockData';
import { PlusIcon } from '../components/icons/Icons';
import Modal from '../components/common/Modal';
import SalaryActionForm from '../components/payroll/SalaryActionForm';


const SalaryActions: React.FC = () => {
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    
    // In a real app, this data would come from state/context
    const salaryActions = [
        { id: 1, employeeName: 'John Doe', action: 'Salary Increase', amount: 5000, effectiveDate: '2023-01-01' },
        { id: 2, employeeName: 'Jane Smith', action: 'Bonus', amount: 2500, effectiveDate: '2022-12-15' },
    ];
    
    const handleSave = (data: any) => {
        console.log('Saving salary action:', data);
        setIsModalOpen(false);
    };

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('salary_actions')}</h1>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        New Salary Action
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Effective Date</th>
                            </tr>
                        </thead>
                         <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {salaryActions.map(action => (
                                <tr key={action.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{action.employeeName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{action.action}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">${action.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{action.effectiveDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Salary Action">
                <SalaryActionForm employees={mockEmployees} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </>
    );
};

export default SalaryActions;
