// FIX: Replaced placeholder content with a functional DisciplinaryActionForm component.
import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';
import EmployeeSelector from '../employee/EmployeeSelector';

interface DisciplinaryActionFormProps {
    employees: Employee[];
    onSave: (data: any) => void;
    onCancel: () => void;
}

const DisciplinaryActionForm: React.FC<DisciplinaryActionFormProps> = ({ employees, onSave, onCancel }) => {
    const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
    const [actionType, setActionType] = React.useState<'Verbal Warning' | 'Written Warning' | 'Suspension'>('Verbal Warning');
    const [date, setDate] = React.useState('');
    const [reason, setReason] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedEmployee) {
            onSave({ employeeId: selectedEmployee.id, actionType, date, reason });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee</label>
                <EmployeeSelector employees={employees} selectedEmployee={selectedEmployee} onSelectEmployee={setSelectedEmployee} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Action Type</label>
                <select value={actionType} onChange={(e) => setActionType(e.target.value as any)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    <option>Verbal Warning</option>
                    <option>Written Warning</option>
                    <option>Suspension</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} required rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Save Action</button>
            </div>
        </form>
    );
};

export default DisciplinaryActionForm;