import * as React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
// FIX: Import Page and Role types from `../types` instead of `../App`.
import { Page, Role } from '../types';
import {
  HomeIcon, UserGroupIcon, DocumentTextIcon, ArchiveBoxIcon, Cog6ToothIcon,
  ChevronDownIcon, ChevronUpIcon, ArrowsRightLeftIcon, ArrowUpCircleIcon, StarIcon,
  CreditCardIcon, CalendarDaysIcon, ClipboardDocumentListIcon, ShieldExclamationIcon,
  ClockIcon, HeartIcon, InboxArrowDownIcon, PaperAirplaneIcon, FolderOpenIcon,
  InboxStackIcon, WrenchScrewdriverIcon, EyeIcon, DocumentChartBarIcon, KeyIcon,
  GlobeAltIcon, DocumentDuplicateIcon,
  // FIX: Import missing ShieldCheckIcon.
  ShieldCheckIcon,
} from '../components/icons/Icons';
import { TranslationKey } from '../i18n/translations';

interface NavItem {
  label: TranslationKey;
  page: Page;
  icon: React.FC<any>;
  children?: NavItem[];
  roles: Role[];
}

const navItems: NavItem[] = [
  { label: 'dashboard', page: 'dashboard', icon: HomeIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
  { label: 'inbox', page: 'inbox', icon: InboxStackIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
  {
    label: 'employee_management', page: 'employee_list', icon: UserGroupIcon, roles: ['admin', 'manager', 'hr'],
    children: [
        { label: 'employee_list', page: 'employee_list', icon: UserGroupIcon, roles: ['admin', 'manager', 'hr'] },
        { label: 'transfers', page: 'transfers', icon: ArrowsRightLeftIcon, roles: ['admin', 'hr'] },
        { label: 'promotions', page: 'promotions', icon: ArrowUpCircleIcon, roles: ['admin', 'hr'] },
        { label: 'positions', page: 'positions', icon: StarIcon, roles: ['admin', 'hr'] },
    ]
  },
  { 
    label: 'daily_operations', page: 'missions', icon: ClipboardDocumentListIcon, roles: ['admin', 'manager', 'hr'],
    children: [
      { label: 'missions', page: 'missions', icon: ClipboardDocumentListIcon, roles: ['admin', 'manager', 'hr'] },
      { label: 'disciplinary_actions', page: 'disciplinary_actions', icon: ShieldExclamationIcon, roles: ['admin', 'manager', 'hr'] },
      { label: 'time_attendance', page: 'time_attendance', icon: ClockIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
      { label: 'health_records', page: 'health_records', icon: HeartIcon, roles: ['admin', 'hr'] },
    ]
  },
  { 
    label: 'payroll', page: 'salary_actions', icon: CreditCardIcon, roles: ['admin', 'hr'],
    children: [
      { label: 'salary_actions', page: 'salary_actions', icon: CreditCardIcon, roles: ['admin', 'hr'] },
      { label: 'monthly_closure', page: 'monthly_closure', icon: CalendarDaysIcon, roles: ['admin', 'hr'] },
    ]
  },
  { 
    label: 'archiving_secretariat', page: 'archive', icon: ArchiveBoxIcon, roles: ['admin', 'manager', 'hr', 'employee'],
    children: [
      { label: 'archive', page: 'archive', icon: FolderOpenIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
      { label: 'correspondence_management', page: 'correspondence_management', icon: InboxArrowDownIcon, roles: ['admin', 'hr'] },
    ]
  },
  { 
    label: 'workflow_management', page: 'workflow_monitor', icon: EyeIcon, roles: ['admin', 'manager', 'hr'],
    children: [
      { label: 'workflow_monitor', page: 'workflow_monitor', icon: EyeIcon, roles: ['admin', 'manager', 'hr'] },
      { label: 'workflow_setup', page: 'workflow_setup', icon: WrenchScrewdriverIcon, roles: ['admin'] },
    ]
  },
   { 
    label: 'analytics_reporting', page: 'saved_reports', icon: DocumentChartBarIcon, roles: ['admin', 'manager', 'hr', 'employee'],
    children: [
        { label: 'saved_reports', page: 'saved_reports', icon: DocumentChartBarIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
        { label: 'report_builder', page: 'report_builder', icon: DocumentChartBarIcon, roles: ['admin', 'manager'] },
        { label: 'workflow_performance', page: 'workflow_performance', icon: DocumentChartBarIcon, roles: ['admin', 'hr'] },
    ]
  },
   { 
    label: 'self_service', page: 'my_requests', icon: ClipboardDocumentListIcon, roles: ['admin', 'manager', 'hr', 'employee'],
     children: [
        { label: 'my_requests', page: 'my_requests', icon: ClipboardDocumentListIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
    ]
  },
  { 
    label: 'advanced_settings', page: 'user_management', icon: Cog6ToothIcon, roles: ['admin'],
    children: [
        { label: 'user_management', page: 'user_management', icon: UserGroupIcon, roles: ['admin'] },
        { label: 'role_management', page: 'role_management', icon: KeyIcon, roles: ['admin'] },
        { label: 'ui_permissions_setup', page: 'ui_permissions_setup', icon: ShieldCheckIcon, roles: ['admin'] },
        { label: 'document_types', page: 'document_types', icon: DocumentDuplicateIcon, roles: ['admin'] },
        { label: 'localization_manager', page: 'localization_manager', icon: GlobeAltIcon, roles: ['admin'] },
    ]
  },
  { label: 'settings', page: 'settings', icon: Cog6ToothIcon, roles: ['admin', 'manager', 'hr', 'employee'] },
];

const Sidebar: React.FC<{ currentPage: Page; setCurrentPage: (page: Page) => void }> = ({ currentPage, setCurrentPage }) => {
  const { t, dir } = useLanguage();
  const { user } = useAuth();
  const [openMenus, setOpenMenus] = React.useState<Record<string, boolean>>({
      employee_management: true,
  });

  const toggleMenu = (label: TranslationKey) => {
    setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const renderNavItem = (item: NavItem) => {
    if (!user || !item.roles.includes(user.role)) {
      return null;
    }

    const isActive = currentPage === item.page;

    if (item.children) {
      const isMenuOpen = openMenus[item.label] ?? false;
      return (
        <div key={item.label}>
          <button
            onClick={() => toggleMenu(item.label)}
            className="w-full flex justify-between items-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 p-3 rounded-lg"
          >
            <div className="flex items-center">
              <item.icon className="w-6 h-6" />
              <span className={`mx-4 font-medium`}>{t(item.label)}</span>
            </div>
            {isMenuOpen ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
          </button>
          {isMenuOpen && (
            <div className={`mt-2 space-y-2 ${dir === 'rtl' ? 'mr-4' : 'ml-4'}`}>
              {item.children.map(child => renderNavItem(child))}
            </div>
          )}
        </div>
      );
    }

    return (
      <a
        key={item.page}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setCurrentPage(item.page);
        }}
        className={`flex items-center p-3 rounded-lg ${
          isActive
            ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-200'
            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        <item.icon className="w-6 h-6" />
        <span className="mx-4 font-medium">{t(item.label)}</span>
      </a>
    );
  };

  return (
    <aside className={`fixed top-0 ${dir === 'rtl' ? 'right-0' : 'left-0'} z-40 w-64 h-screen transition-transform lg:translate-x-0 ${dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'} bg-white dark:bg-gray-800 border-l dark:border-gray-700`}>
        <div className="flex items-center justify-center h-20 border-b dark:border-gray-700">
            <h1 className="text-2xl font-bold text-primary-600 dark:text-primary-300">{t('dashboard')}</h1>
        </div>
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-5rem)]">
            {navItems.map(renderNavItem)}
        </nav>
    </aside>
  );
};

export default Sidebar;