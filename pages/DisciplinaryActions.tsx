// FIX: Replaced placeholder content with a functional DisciplinaryActions page component.
import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { mockDisciplinaryActions, mockEmployees } from '../data/mockData';
// FIX: Changed import path to be relative.
import { DisciplinaryAction } from '../types';
// FIX: Changed import path to be relative for icons.
import { PlusIcon } from '../components/icons/Icons';
import Modal from '../components/common/Modal';
import DisciplinaryActionForm from '../components/disciplinary/DisciplinaryActionForm';

const DisciplinaryActions: React.FC = () => {
    const { t } = useLanguage();
    const [actions, setActions] = React.useState<DisciplinaryAction[]>(mockDisciplinaryActions);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    const handleSave = (data: any) => {
        console.log("Saving disciplinary action:", data);
        setIsModalOpen(false);
    }

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('disciplinary_actions')}</h1>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        New Action
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {actions.map((action) => (
                                <tr key={action.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{action.employeeName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{action.actionType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{action.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{action.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Disciplinary Action">
                <DisciplinaryActionForm employees={mockEmployees} onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
            </Modal>
        </>
    )
};

export default DisciplinaryActions;