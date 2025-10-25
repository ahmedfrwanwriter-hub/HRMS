import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { useAppContext } from '../contexts/AppContext';
// FIX: Changed import path to be relative.
import { Employee } from '../types';
import { MagnifyingGlassIcon, PlusIcon, ArrowUpTrayIcon, ArrowDownTrayIcon, ChevronUpDownIcon, PencilIcon, TrashIcon, EyeIcon } from '../components/icons/Icons';
import EmployeeDetailsModal from '../components/employee/EmployeeDetailsModal';
import EmployeeForm from '../components/employee/EmployeeForm';
import Modal from '../components/common/Modal';
import ConfirmationModal from '../components/common/ConfirmationModal';

type SortKey = keyof Employee;

const getStatusClass = (status: Employee['status']) => {
    switch (status) {
        case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        case 'On Leave': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        case 'Terminated': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    }
};
const getSalaryStatusClass = (status: Employee['salaryStatus']) => {
    switch (status) {
        case 'Active': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
        case 'Suspended': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
        case 'Closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
};

const EmployeeList: React.FC = () => {
    const { t } = useLanguage();
    const { employees, addEmployee, updateEmployee, deleteEmployee } = useAppContext();
    
    const [searchTerm, setSearchTerm] = React.useState('');
    const [departmentFilter, setDepartmentFilter] = React.useState('All');
    const [statusFilter, setStatusFilter] = React.useState('All');
    const [sortConfig, setSortConfig] = React.useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>(null);

    const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);
    const [employeeToDelete, setEmployeeToDelete] = React.useState<Employee | null>(null);
    
    const [isDetailsModalOpen, setIsDetailsModalOpen] = React.useState(false);
    const [isFormModalOpen, setIsFormModalOpen] = React.useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);

    const departments = React.useMemo(() => ['All', ...Array.from(new Set(employees.map(e => e.department)))], [employees]);
    const statuses = ['All', 'Active', 'On Leave', 'Terminated'];
    
    const sortedAndFilteredEmployees = React.useMemo(() => {
        let filtered = employees
            .filter(emp =>
                (emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()))
            )
            .filter(emp => departmentFilter === 'All' || emp.department === departmentFilter)
            .filter(emp => statusFilter === 'All' || emp.status === statusFilter);

        if (sortConfig !== null) {
            filtered.sort((a, b) => {
                // FIX: Coerce sort values to string for safe comparison to resolve type error.
                if (String(a[sortConfig.key]) < String(b[sortConfig.key])) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (String(a[sortConfig.key]) > String(b[sortConfig.key])) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return filtered;
    }, [employees, searchTerm, departmentFilter, statusFilter, sortConfig]);
    
    const requestSort = (key: SortKey) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleViewDetails = (employee: Employee) => {
        setSelectedEmployee(employee);
        setIsDetailsModalOpen(true);
    };

    const handleEdit = (employee: Employee) => {
        setSelectedEmployee(employee);
        setIsFormModalOpen(true);
    };
    
    const handleAdd = () => {
        setSelectedEmployee(null);
        setIsFormModalOpen(true);
    }
    
    const handleDelete = (employee: Employee) => {
        setEmployeeToDelete(employee);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (employeeToDelete) {
            deleteEmployee(employeeToDelete.id);
            setIsDeleteModalOpen(false);
            setEmployeeToDelete(null);
        }
    };

    const handleSave = (employeeData: Omit<Employee, 'id'>) => {
        if (selectedEmployee) {
            updateEmployee({ ...employeeData, id: selectedEmployee.id });
        } else {
            addEmployee(employeeData);
        }
        setIsFormModalOpen(false);
    };
    
     const exportToCSV = () => {
        const headers = ['ID', 'Name', 'Job Title', 'Department', 'Status', 'Hire Date', 'Email'];
        const rows = sortedAndFilteredEmployees.map(emp => [emp.employeeId, emp.name, emp.jobTitle, emp.department, emp.status, emp.hireDate, emp.email].join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "employees.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const SortableHeader: React.FC<{ sortKey: SortKey, label: string }> = ({ sortKey, label }) => (
         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400 cursor-pointer" onClick={() => requestSort(sortKey)}>
            <div className="flex items-center">
                {label}
                <ChevronUpDownIcon className="w-4 h-4 ml-2" />
            </div>
        </th>
    );

    return (
        <>
            <Card>
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('employee_list')}</h1>
                        <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                             <button className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700">
                                <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
                                {t('import_data')}
                            </button>
                             <button onClick={exportToCSV} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700">
                                <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
                                {t('export_data')}
                            </button>
                            <button onClick={handleAdd} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                                <PlusIcon className="w-5 h-5 mr-2" />
                                {t('add_employee')}
                            </button>
                        </div>
                    </div>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
                            </span>
                            <input
                                type="text"
                                placeholder={t('search_employees')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 focus:border-primary-500 dark:focus:border-primary-500 focus:outline-none focus:ring focus:ring-opacity-40 focus:ring-primary-300"
                            />
                        </div>
                        <div>
                             <select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)} className="w-full py-2 px-4 text-gray-700 bg-white border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 focus:border-primary-500 focus:outline-none">
                                {departments.map(dep => <option key={dep} value={dep}>{dep === 'All' ? t('all_departments') : dep}</option>)}
                            </select>
                        </div>
                         <div>
                             <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-full py-2 px-4 text-gray-700 bg-white border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 focus:border-primary-500 focus:outline-none">
                                {statuses.map(stat => <option key={stat} value={stat}>{stat === 'All' ? t('all_statuses') : stat}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto mt-6">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <SortableHeader sortKey="name" label={t('employee_name')} />
                                <SortableHeader sortKey="jobTitle" label={t('job_title')} />
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('status')}</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('salary_status')}</th>
                                <SortableHeader sortKey="hireDate" label={t('hire_date')} />
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {sortedAndFilteredEmployees.map((emp) => (
                                <tr key={emp.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <img className="h-10 w-10 rounded-full" src={emp.avatar} alt={emp.name} />
                                            <div className="ml-4 rtl:mr-4">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{emp.name}</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">{emp.employeeId}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                       <div className="text-sm text-gray-900 dark:text-white">{emp.jobTitle}</div>
                                       <div className="text-sm text-gray-500 dark:text-gray-400">{emp.department}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(emp.status)}`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                     <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getSalaryStatusClass(emp.salaryStatus)}`}>
                                            {emp.salaryStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{emp.hireDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                        <button onClick={() => handleViewDetails(emp)} className="text-primary-600 hover:text-primary-800" title={t('view')}><EyeIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleEdit(emp)} className="text-blue-600 hover:text-blue-800" title={t('edit')}><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDelete(emp)} className="text-red-600 hover:text-red-800" title={t('delete')}><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            <EmployeeDetailsModal 
                isOpen={isDetailsModalOpen} 
                onClose={() => setIsDetailsModalOpen(false)} 
                employee={selectedEmployee} 
            />

            <Modal 
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                title={selectedEmployee ? t('edit_employee') : t('add_new_employee')}
            >
                <EmployeeForm 
                    employee={selectedEmployee}
                    onSave={handleSave}
                    onCancel={() => setIsFormModalOpen(false)}
                />
            </Modal>
            
            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title={t('delete_employee')}
                message={t('delete_employee_confirm')}
            />
        </>
    );
};

export default EmployeeList;
