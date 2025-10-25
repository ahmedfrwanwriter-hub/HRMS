// FIX: Create the `Dashboard.tsx` page component.
import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
// FIX: Changed UsersIcon to UserGroupIcon as it is the correct exported icon.
import { UserGroupIcon, DocumentTextIcon, ArrowTrendingUpIcon } from '../components/icons/Icons';
import BarChart from '../components/dashboard/BarChart';
import PieChart from '../components/dashboard/PieChart';

const StatCard: React.FC<{ title: string; value: string; icon: React.FC<any> }> = ({ title, value, icon: Icon }) => (
  <Card className="flex items-center p-4">
    <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-800">
      <Icon className="w-6 h-6 text-primary-600 dark:text-primary-300" />
    </div>
    <div className="ml-4">
      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-semibold text-gray-800 dark:text-white">{value}</p>
    </div>
  </Card>
);

const Dashboard: React.FC = () => {
    const { t } = useLanguage();
    
    // Mock data for charts
    const headcountData = {
        labels: ['Engineering', 'Marketing', 'Sales', 'HR', 'IT'],
        datasets: [{
            label: 'Headcount by Department',
            data: [15, 8, 12, 4, 6],
            backgroundColor: 'rgba(79, 70, 229, 0.8)',
        }]
    };

    const employeeStatusData = {
        labels: ['Active', 'On Leave', 'Terminated'],
        datasets: [{
            data: [35, 2, 3],
            backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
        }]
    };

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{t('dashboard')}</h1>
            </header>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Employees" value="40" icon={UserGroupIcon} />
                <StatCard title="Open Requests" value="8" icon={DocumentTextIcon} />
                <StatCard title="New Hires (Month)" value="3" icon={ArrowTrendingUpIcon} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Headcount by Department</h2>
                    <BarChart data={headcountData} />
                </Card>
                 <Card>
                    <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Employee Status</h2>
                    <PieChart data={employeeStatusData} />
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;