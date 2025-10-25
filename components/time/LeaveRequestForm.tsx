// FIX: Replaced placeholder content with a functional LeaveRequestForm component.
import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';
import EmployeeSelector from '../employee/EmployeeSelector';

interface LeaveRequestFormProps {
    employees: Employee[];
    onSave: (data: any) => void;
    onCancel: () => void;
}

const LeaveRequestForm: React.FC<LeaveRequestFormProps> = ({ employees, onSave, onCancel }) => {
    const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
    const [leaveType, setLeaveType] = React.useState<'Vacation' | 'Sick Leave' | 'Personal'>('Vacation');
    const [startDate, setStartDate] = React.useState('');
    const [endDate, setEndDate] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedEmployee) {
            onSave({ employeeId: selectedEmployee.id, leaveType, startDate, endDate });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee</label>
                <EmployeeSelector employees={employees} selectedEmployee={selectedEmployee} onSelectEmployee={setSelectedEmployee} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Leave Type</label>
                <select value={leaveType} onChange={(e) => setLeaveType(e.target.value as any)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    <option>Vacation</option>
                    <option>Sick Leave</option>
                    <option>Personal</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
                <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Submit Request</button>
            </div>
        </form>
    );
};

export default LeaveRequestForm;