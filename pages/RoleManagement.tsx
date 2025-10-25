import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { mockRoles } from '../data/mockData';
// FIX: Changed import path to be relative.
import { SystemRole } from '../types';
import RoleDetailsModal from '../components/roles/RoleDetailsModal';

const RoleManagement: React.FC = () => {
    const { t } = useLanguage();
    const [roles] = React.useState<SystemRole[]>(mockRoles);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [selectedRole, setSelectedRole] = React.useState<SystemRole | null>(null);

    const viewDetails = (role: SystemRole) => {
        setSelectedRole(role);
        setIsModalOpen(true);
    };

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('role_management')}</h1>
                    {/* Add Role button could go here */}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role) => (
                        <Card key={role.name} className="flex flex-col">
                            {/* FIX: Map 'hr' role to 'hr_specialist' translation key to avoid type error. */}
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white capitalize">{t(role.name === 'hr' ? 'hr_specialist' : role.name)}</h2>
                            <p className="text-gray-600 dark:text-gray-400 mt-2 flex-grow">{role.description}</p>
                            <div className="mt-4">
                                <button
                                    onClick={() => viewDetails(role)}
                                    className="text-sm font-medium text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-200"
                                >
                                    View Permissions ({role.permissions.length})
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            </Card>
            <RoleDetailsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                role={selectedRole}
            />
        </>
    );
};

export default RoleManagement;
