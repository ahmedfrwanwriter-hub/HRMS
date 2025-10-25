// FIX: Replaced placeholder content with a functional HealthRecordForm component.
import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';
import EmployeeSelector from '../employee/EmployeeSelector';

interface HealthRecordFormProps {
    employees: Employee[];
    onSave: (data: any) => void;
    onCancel: () => void;
}

const HealthRecordForm: React.FC<HealthRecordFormProps> = ({ employees, onSave, onCancel }) => {
    const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
    const [recordType, setRecordType] = React.useState<'Check-up' | 'Vaccination' | 'Medical Leave Document'>('Check-up');
    const [date, setDate] = React.useState('');
    const [notes, setNotes] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedEmployee) {
            onSave({ employeeId: selectedEmployee.id, recordType, date, notes });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee</label>
                <EmployeeSelector employees={employees} selectedEmployee={selectedEmployee} onSelectEmployee={setSelectedEmployee} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Record Type</label>
                <select value={recordType} onChange={(e) => setRecordType(e.target.value as any)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    <option>Check-up</option>
                    <option>Vaccination</option>
                    <option>Medical Leave Document</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Save Record</button>
            </div>
        </form>
    );
};

export default HealthRecordForm;