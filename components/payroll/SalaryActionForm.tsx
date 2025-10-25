import * as React from 'react';
import { Employee } from '../../types';
import EmployeeSelector from '../employee/EmployeeSelector';

interface SalaryActionFormProps {
  employees: Employee[];
  onSave: (data: { employeeId: number, actionType: string, amount: number, effectiveDate: string }) => void;
  onCancel: () => void;
}

const SalaryActionForm: React.FC<SalaryActionFormProps> = ({ employees, onSave, onCancel }) => {
  const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
  const [actionType, setActionType] = React.useState('Salary Increase');
  const [amount, setAmount] = React.useState<number | string>('');
  const [effectiveDate, setEffectiveDate] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEmployee) {
      onSave({
        employeeId: selectedEmployee.id,
        actionType,
        amount: Number(amount),
        effectiveDate,
      });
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
        <select value={actionType} onChange={(e) => setActionType(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option>Salary Increase</option>
            <option>Bonus</option>
            <option>Deduction</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Effective Date</label>
        <input type="date" value={effectiveDate} onChange={(e) => setEffectiveDate(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div className="flex justify-end space-x-4 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Submit Action</button>
      </div>
    </form>
  );
};

export default SalaryActionForm;
