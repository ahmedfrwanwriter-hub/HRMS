import * as React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import Requests from './pages/Requests';
import Archive from './pages/Archive';
import Settings from './pages/Settings';
import Transfers from './pages/Transfers';
import Promotions from './pages/Promotions';
import Positions from './pages/Positions';
import SalaryActions from './pages/SalaryActions';
import MonthlyClosure from './pages/MonthlyClosure';
import Missions from './pages/Missions';
import DisciplinaryActions from './pages/DisciplinaryActions';
import TimeAttendance from './pages/TimeAttendance';
import HealthRecords from './pages/HealthRecords';
import CorrespondenceManagement from './pages/CorrespondenceManagement';
import Inbox from './pages/Inbox';
import WorkflowSetup from './pages/WorkflowSetup';
import WorkflowMonitor from './pages/WorkflowMonitor';
import UserManagement from './pages/UserManagement';
import RoleManagement from './pages/RoleManagement';
import UIPermissionsSetup from './pages/UIPermissionsSetup';
import ReportBuilder from './pages/ReportBuilder';
import SavedReports from './pages/SavedReports';
import UnauthorizedPage from './components/common/UnauthorizedPage';
import RequestTracker from './pages/SelfService/RequestTracker';
import WorkflowPerformance from './pages/WorkflowPerformance';
import DocumentTypes from './pages/Admin/DocumentTypes';
import LocalizationManager from './pages/LocalizationManager';
import { Page, Role } from './types';


const pagePermissions: Record<Page, Role[]> = {
  dashboard: ['admin', 'manager', 'hr', 'employee'],
  employee_list: ['admin', 'manager', 'hr'],
  requests: ['admin', 'manager', 'hr'],
  transfers: ['admin', 'hr'],
  promotions: ['admin', 'hr'],
  positions: ['admin', 'hr'],
  salary_actions: ['admin', 'hr'],
  monthly_closure: ['admin', 'hr'],
  missions: ['admin', 'manager', 'hr'],
  disciplinary_actions: ['admin', 'manager', 'hr'],
  time_attendance: ['admin', 'manager', 'hr', 'employee'],
  health_records: ['admin', 'hr'],
  archive: ['admin', 'manager', 'hr', 'employee'],
  correspondence_management: ['admin', 'hr'],
  inbox: ['admin', 'manager', 'hr', 'employee'],
  workflow_setup: ['admin'],
  workflow_monitor: ['admin', 'manager', 'hr'],
  workflow_performance: ['admin', 'hr'],
  report_builder: ['admin', 'manager'],
  saved_reports: ['admin', 'manager', 'hr', 'employee'],
  user_management: ['admin'],
  role_management: ['admin'],
  ui_permissions_setup: ['admin'],
  localization_manager: ['admin'],
  document_types: ['admin'],
  my_requests: ['admin', 'manager', 'hr', 'employee'],
  settings: ['admin', 'manager', 'hr', 'employee'],
};


const PageRenderer: React.FC = () => {
    const { user } = useAuth();
    const [currentPage, setCurrentPage] = React.useState<Page>('dashboard');

    const hasAccess = user && pagePermissions[currentPage]?.includes(user.role);
    
    const pageMap: Record<Page, React.ReactNode> = {
        dashboard: <Dashboard />,
        employee_list: <EmployeeList />,
        requests: <Requests />,
        archive: <Archive />,
        settings: <Settings />,
        transfers: <Transfers />,
        promotions: <Promotions />,
        positions: <Positions/>,
        salary_actions: <SalaryActions />,
        monthly_closure: <MonthlyClosure />,
        missions: <Missions />,
        disciplinary_actions: <DisciplinaryActions />,
        time_attendance: <TimeAttendance />,
        health_records: <HealthRecords />,
        correspondence_management: <CorrespondenceManagement />,
        inbox: <Inbox />,
        workflow_setup: <WorkflowSetup />,
        workflow_monitor: <WorkflowMonitor />,
        user_management: <UserManagement />,
        role_management: <RoleManagement />,
        ui_permissions_setup: <UIPermissionsSetup />,
        report_builder: <ReportBuilder />,
        saved_reports: <SavedReports />,
        my_requests: <RequestTracker />,
        workflow_performance: <WorkflowPerformance />,
        document_types: <DocumentTypes />,
        localization_manager: <LocalizationManager />,
    };

    return (
        <MainLayout currentPage={currentPage} setCurrentPage={setCurrentPage}>
            {hasAccess ? pageMap[currentPage] : <UnauthorizedPage />}
        </MainLayout>
    );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
            <AppProvider>
                <PageRenderer />
            </AppProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
