import * as React from 'react';
// FIX: Changed import path to be relative.
import { Employee } from '../../types';

interface EmployeeFormProps {
  employee: Employee | null;
  onSave: (employeeData: Omit<Employee, 'id'>) => void;
  onCancel: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onSave, onCancel }) => {
  // FIX: Added missing 'careerHistory' property to satisfy the Omit<Employee, 'id'> type.
  const [formData, setFormData] = React.useState<Omit<Employee, 'id'>>({
    name: '',
    employeeId: '',
    jobTitle: '',
    department: '',
    status: 'Active',
    salaryStatus: 'Active',
    employmentType: 'Full-time',
    baseSalary: 0,
    email: '',
    phone: '',
    hireDate: new Date().toISOString().split('T')[0],
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
    careerHistory: [],
  });
  
  const [errors, setErrors] = React.useState<Partial<Record<keyof typeof formData, string>>>({});

  React.useEffect(() => {
    if (employee) {
      setFormData({ ...employee });
    } else {
      // FIX: Added missing 'careerHistory' property to satisfy the Omit<Employee, 'id'> type.
       setFormData({
            name: '',
            employeeId: `E${Math.floor(10000 + Math.random() * 90000)}`,
            jobTitle: '',
            department: '',
            status: 'Active',
            salaryStatus: 'Active',
            employmentType: 'Full-time',
            baseSalary: 50000,
            email: '',
            phone: '',
            hireDate: new Date().toISOString().split('T')[0],
            avatar: `https://randomuser.me/api/portraits/women/${Math.floor(Math.random() * 20)}.jpg`,
            careerHistory: [],
       });
    }
  }, [employee]);
  
  const validate = (): boolean => {
      const newErrors: Partial<Record<keyof typeof formData, string>> = {};
      if (!formData.name) newErrors.name = "Full name is required";
      if (!formData.email) {
          newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = "Email address is invalid";
      }
      if (!formData.jobTitle) newErrors.jobTitle = "Job title is required";
      if (formData.baseSalary <= 0) newErrors.baseSalary = "Base salary must be greater than 0";
      
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ 
        ...prev, 
        [name]: type === 'number' ? parseFloat(value) : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
        onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
      <h4 className="text-md font-semibold text-gray-600 dark:text-gray-300 border-b pb-2">Personal Information</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
           {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
         <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
        </div>
      </div>

      <h4 className="text-md font-semibold text-gray-600 dark:text-gray-300 border-b pb-2 pt-4">Job & Salary</h4>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee ID</label>
          <input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Job Title</label>
          <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
           {errors.jobTitle && <p className="text-red-500 text-xs mt-1">{errors.jobTitle}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
          <input type="text" name="department" value={formData.department} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Hire Date</label>
            <input type="date" name="hireDate" value={formData.hireDate} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
        </div>
         <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employment Type</label>
          <select name="employmentType" value={formData.employmentType} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
          </select>
        </div>
         <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Base Salary (Annual)</label>
            <input type="number" name="baseSalary" value={formData.baseSalary} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            {errors.baseSalary && <p className="text-red-500 text-xs mt-1">{errors.baseSalary}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employment Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option>Active</option>
            <option>On Leave</option>
            <option>Terminated</option>
          </select>
        </div>
         <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Salary Status</label>
          <select name="salaryStatus" value={formData.salaryStatus} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white">
            <option>Active</option>
            <option>Suspended</option>
            <option>Closed</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end space-x-4 pt-4 border-t dark:border-gray-700">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Save Employee</button>
      </div>
    </form>
  );
};

export default EmployeeForm;