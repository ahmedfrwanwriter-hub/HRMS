import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
// FIX: Changed import path to be relative for icons.
import { UserCircleIcon, ShieldCheckIcon, AdjustmentsHorizontalIcon, PaintBrushIcon } from '../components/icons/Icons';

const SettingsItem: React.FC<{icon: React.FC<any>, title: string, description: string}> = ({ icon: Icon, title, description}) => (
    <div className="flex items-start p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Icon className="w-8 h-8 text-primary-500 mt-1"/>
        <div className="ml-4 rtl:mr-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </div>
    </div>
);

const Settings: React.FC = () => {
    const { t } = useLanguage();
    const { login } = useAuth();
    
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{t('system_settings')}</h1>
            </header>

            <Card>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SettingsItem icon={UserCircleIcon} title={t('user_management')} description="Add, remove, or edit users in the system."/>
                    <SettingsItem icon={ShieldCheckIcon} title={t('roles_permissions')} description="Define roles and manage their access permissions."/>
                    <SettingsItem icon={AdjustmentsHorizontalIcon} title={t('workflow_configuration')} description="Customize document workflows and approval chains."/>
                    <SettingsItem icon={PaintBrushIcon} title={t('interface_customization')} description="Change themes, colors, and dashboard layouts."/>
                </div>
            </Card>

            <Card>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">{t('change_user_role')} (For Demo)</h2>
                <div className="flex flex-wrap gap-4">
                    <button onClick={() => login('admin')} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">{t('admin')}</button>
                    <button onClick={() => login('manager')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">{t('manager')}</button>
                    <button onClick={() => login('hr')} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">{t('hr_specialist')}</button>
                    <button onClick={() => login('employee')} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">{t('employee')}</button>
                </div>
            </Card>
        </div>
    );
};

export default Settings;