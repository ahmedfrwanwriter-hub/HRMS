// FIX: Create mock data for the application.

import {
  Employee,
  WorkflowRequest,
  ArchivedDocument,
  OpenPosition,
  Mission,
  DisciplinaryAction,
  AttendanceRecord,
  LeaveRequest,
  HealthRecord,
  SystemUser,
  SystemRole,
  DocumentTypeDefinition,
  Role
} from './types';

export const mockEmployees: Employee[] = [
  {
    id: 1,
    name: 'Ahmed Ali',
    employeeId: 'EMP001',
    jobTitle: 'Senior Software Engineer',
    department: 'Engineering',
    status: 'Active',
    employmentType: 'Full-time',
    email: 'ahmed.ali@example.com',
    phone: '123-456-7890',
    hireDate: '2020-01-15',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    baseSalary: 120000,
    salaryStatus: 'Active',
    careerHistory: [],
  },
  {
    id: 2,
    name: 'Fatima Omar',
    employeeId: 'EMP002',
    jobTitle: 'Marketing Manager',
    department: 'Marketing',
    status: 'Active',
    employmentType: 'Full-time',
    email: 'fatima.omar@example.com',
    phone: '123-456-7891',
    hireDate: '2019-03-20',
    avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
    baseSalary: 95000,
    salaryStatus: 'Active',
    careerHistory: [],
  },
   {
    id: 3,
    name: 'Yusuf Ibrahim',
    employeeId: 'EMP003',
    jobTitle: 'IT Specialist',
    department: 'IT',
    status: 'On Leave',
    employmentType: 'Full-time',
    email: 'yusuf.i@example.com',
    phone: '123-456-7892',
    hireDate: '2021-07-11',
    avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
    baseSalary: 80000,
    salaryStatus: 'Active',
    careerHistory: [],
  },
   {
    id: 4,
    name: 'Layla Hassan',
    employeeId: 'EMP004',
    jobTitle: 'Sales Representative',
    department: 'Sales',
    status: 'Terminated',
    employmentType: 'Full-time',
    email: 'layla.h@example.com',
    phone: '123-456-7893',
    hireDate: '2022-02-01',
    avatar: 'https://randomuser.me/api/portraits/women/8.jpg',
    baseSalary: 70000,
    salaryStatus: 'Closed',
    careerHistory: [],
  }
];

export const mockRequests: WorkflowRequest[] = [
  { id: 1, type: 'Leave Request', employeeName: 'Ahmed Ali', dateSubmitted: '2023-10-26', status: 'Pending', currentApprover: 'manager', details: {} },
  { id: 2, type: 'Expense Claim', employeeName: 'Fatima Omar', dateSubmitted: '2023-10-25', status: 'Approved', currentApprover: 'hr', details: {} },
  { id: 3, type: 'Leave Request', employeeName: 'Yusuf Ibrahim', dateSubmitted: '2023-10-27', status: 'Rejected', currentApprover: 'manager', details: {} },
];

export const mockArchivedDocuments: ArchivedDocument[] = [
  { id: 1, name: 'Contract_AhmedAli.pdf', type: 'Employment Contract', employeeName: 'Ahmed Ali', dateArchived: '2020-01-15' },
  { id: 2, name: 'Marketing_Plan_Q4.docx', type: 'Work Document', employeeName: 'Fatima Omar', dateArchived: '2023-09-30' },
];

export const mockCareerHistory = [
    { id: 1, employeeId: 1, event: 'Hired', date: '2020-01-15', details: 'Joined as Software Engineer' },
    { id: 2, employeeId: 1, event: 'Promotion', date: '2022-03-01', details: 'Promoted to Senior Software Engineer' },
];

export const mockOpenPositions: OpenPosition[] = [
    { id: 1, title: 'Frontend Developer', department: 'Engineering', postedDate: '2023-10-15', applicants: 25, status: 'Open' },
    { id: 2, title: 'Product Marketing Manager', department: 'Marketing', postedDate: '2023-10-10', applicants: 12, status: 'On Hold' },
    { id: 3, title: 'DevOps Engineer', department: 'IT', postedDate: '2023-09-20', applicants: 30, status: 'Closed' },
];

export const mockMissions: Mission[] = [
    { id: 1, employeeName: 'Ahmed Ali', destination: 'Client Site A', startDate: '2023-11-05', endDate: '2023-11-07', status: 'Approved' },
];

export const mockDisciplinaryActions: DisciplinaryAction[] = [
    { id: 1, employeeName: 'Layla Hassan', actionType: 'Written Warning', date: '2022-08-15', reason: 'Repeated tardiness' }
];

export const mockAttendanceRecords: AttendanceRecord[] = [
    { id: 1, employeeName: 'Ahmed Ali', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'Present' },
    { id: 2, employeeName: 'Fatima Omar', checkIn: '09:15 AM', checkOut: '05:00 PM', status: 'Late' },
];

export const mockLeaveRequests: LeaveRequest[] = [
    { id: 1, employeeName: 'Yusuf Ibrahim', leaveType: 'Sick Leave', startDate: '2023-10-27', endDate: '2023-10-28', status: 'Approved' }
];

export const mockHealthRecords: HealthRecord[] = [
    // FIX: Changed 'Annual Check-up' to 'Check-up' to match the allowed types.
    { id: 1, employeeName: 'Ahmed Ali', recordType: 'Check-up', date: '2023-05-20', notes: 'Routine annual physical exam. All clear.' }
];

export const mockSystemUsers: SystemUser[] = [
    { id: 1, name: 'Admin User', email: 'admin@system.com', role: 'admin', status: 'Active', lastLogin: '2023-10-27 10:00 AM' },
    { id: 2, name: 'Manager User', email: 'manager@system.com', role: 'manager', status: 'Active', lastLogin: '2023-10-27 09:30 AM' },
    { id: 3, name: 'HR Specialist', email: 'hr@system.com', role: 'hr', status: 'Active', lastLogin: '2023-10-27 09:45 AM' },
    { id: 4, name: 'Employee User', email: 'employee@system.com', role: 'employee', status: 'Inactive', lastLogin: '2023-09-15 02:00 PM' },
];

export const mockRoles: SystemRole[] = [
    { name: 'admin', description: 'Full access to all system features and settings.', permissions: ['manage_users', 'configure_system', 'view_all_data'] },
    { name: 'manager', description: 'Can manage their team, approve requests, and view department reports.', permissions: ['manage_team', 'approve_requests'] },
    { name: 'hr', description: 'Manages employee data, payroll, and HR-related processes.', permissions: ['manage_employees', 'process_payroll'] },
    { name: 'employee', description: 'Access to self-service portal, can submit requests.', permissions: ['view_own_data', 'submit_requests'] },
];

export const mockDocumentTypes: DocumentTypeDefinition[] = [
    { id: 'employment_contract', nameKey: 'document_type', requiresExpiry: false, defaultAccessRoles: ['admin', 'hr'] },
    { id: 'national_id', nameKey: 'document_name', requiresExpiry: true, defaultAccessRoles: ['admin', 'hr'] },
];
