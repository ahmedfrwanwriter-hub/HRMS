import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';
import EmployeeSelector from './EmployeeSelector';

interface TransferFormProps {
  employees: Employee[];
  onSave: (data: { employeeId: number, newDepartment: string, newJobTitle: string, transferDate: string }) => void;
  onCancel: () => void;
}

const TransferForm: React.FC<TransferFormProps> = ({ employees, onSave, onCancel }) => {
  const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
  const [newDepartment, setNewDepartment] = React.useState('');
  const [newJobTitle, setNewJobTitle] = React.useState('');
  const [transferDate, setTransferDate] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEmployee) {
      onSave({ employeeId: selectedEmployee.id, newDepartment, newJobTitle, transferDate });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee</label>
        <EmployeeSelector employees={employees} selectedEmployee={selectedEmployee} onSelectEmployee={setSelectedEmployee} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Department</label>
        <input type="text" value={newDepartment} onChange={(e) => setNewDepartment(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Job Title</label>
        <input type="text" value={newJobTitle} onChange={(e) => setNewJobTitle(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Transfer Date</label>
        <input type="date" value={transferDate} onChange={(e) => setTransferDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div className="flex justify-end space-x-4 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Submit Transfer Request</button>
      </div>
    </form>
  );
};

export default TransferForm;