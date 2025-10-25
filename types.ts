import { TranslationKey } from "./i18n/translations";

// FIX: Create all necessary types for the application.

export type Page = 
  | 'dashboard' | 'employee_list' | 'requests' | 'archive' | 'settings'
  | 'transfers' | 'promotions' | 'positions' | 'salary_actions' | 'monthly_closure'
  | 'missions' | 'disciplinary_actions' | 'time_attendance' | 'health_records'
  | 'correspondence_management' | 'inbox' | 'workflow_setup' | 'workflow_monitor'
  | 'user_management' | 'role_management' | 'ui_permissions_setup' | 'report_builder'
  | 'saved_reports' | 'my_requests' | 'workflow_performance' | 'document_types'
  | 'localization_manager';

export type Role = 'admin' | 'manager' | 'hr' | 'employee';

export interface User {
  name: string;
  role: Role;
  avatar: string;
}

export interface Employee {
  id: number;
  name: string;
  employeeId: string;
  jobTitle: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Terminated';
  employmentType: 'Full-time' | 'Part-time' | 'Contract';
  email: string;
  phone: string;
  hireDate: string;
  avatar: string;
  baseSalary: number;
  salaryStatus: 'Active' | 'Suspended' | 'Closed';
  careerHistory: CareerEvent[];
}

export type CareerEventType = 'Hired' | 'Promotion' | 'Transfer' | 'PositionAssignment';

export interface BaseCareerEvent {
  id: number;
  employeeId: number;
  type: CareerEventType;
  date: string;
  notes?: string;
}
export interface PromotionEvent extends BaseCareerEvent {
    type: 'Promotion';
    oldValue: string; // old job title
    newValue: string; // new job title
}
export interface TransferEvent extends BaseCareerEvent {
    type: 'Transfer';
    oldValue: string; // old department
    newValue: string; // new department
}
export interface PositionAssignmentEvent extends BaseCareerEvent {
    type: 'PositionAssignment';
    position: string;
    decisionNumber: string;
    endDate?: string;
}

export type CareerEvent = PromotionEvent | TransferEvent | PositionAssignmentEvent;


export interface WorkflowRequest {
  id: number;
  type: string;
  employeeName: string;
  dateSubmitted: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  currentApprover: Role;
  details: Record<string, any>;
}

export interface ArchivedDocument {
  id: number;
  name: string;
  type: string;
  employeeName: string;
  dateArchived: string;
}

export interface OpenPosition {
    id: number;
    title: string;
    department: string;
    postedDate: string;
    applicants: number;
    status: 'Open' | 'On Hold' | 'Closed';
}

export interface Mission {
    id: number,
    employeeName: string,
    destination: string,
    startDate: string,
    endDate: string,
    status: 'Pending' | 'Approved' | 'Completed'
}

export interface DisciplinaryAction {
    id: number,
    employeeName: string,
    actionType: 'Verbal Warning' | 'Written Warning' | 'Suspension',
    date: string,
    reason: string,
}

export interface AttendanceRecord {
    id: number,
    employeeName: string,
    checkIn: string,
    checkOut: string,
    status: 'Present' | 'Late' | 'Absent'
}

export interface LeaveRequest {
    id: number,
    employeeName: string,
    leaveType: 'Vacation' | 'Sick Leave' | 'Personal',
    startDate: string,
    endDate: string,
    status: 'Pending' | 'Approved' | 'Rejected'
}

export interface HealthRecord {
    id: number,
    employeeName: string,
    recordType: 'Check-up' | 'Vaccination' | 'Medical Leave Document',
    date: string,
    notes: string,
}

export interface SystemUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

export interface SystemRole {
  name: Role;
  description: string;
  permissions: string[];
}


export interface DocumentTypeDefinition {
  id: string; // e.g., 'employment_contract'
  nameKey: TranslationKey; // To get the display name
  requiresExpiry: boolean;
  defaultAccessRoles: Role[];
}

// FIX: Export CareerHistoryEvent type to match mock data shape.
export interface CareerHistoryEvent {
  id: number;
  employeeId: number;
  event: string;
  date: string;
  details: string;
}