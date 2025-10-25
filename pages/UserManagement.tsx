import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative.
import { mockSystemUsers } from '../data/mockData';
// FIX: Changed import path to be relative.
import { SystemUser } from '../types';
import { PlusIcon } from '../components/icons/Icons';
import Modal from '../components/common/Modal';
import UserForm from '../components/users/UserForm';

const UserManagement: React.FC = () => {
    const { t } = useLanguage();
    const [users, setUsers] = React.useState<SystemUser[]>(mockSystemUsers);
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [selectedUser, setSelectedUser] = React.useState<SystemUser | null>(null);

    const handleSave = (user: Omit<SystemUser, 'id' | 'lastLogin'>) => {
        if (selectedUser) {
            setUsers(users.map(u => u.id === selectedUser.id ? { ...selectedUser, ...user } : u));
        } else {
            const newUser: SystemUser = {
                ...user,
                id: Date.now(),
                lastLogin: 'Never',
            };
            setUsers([...users, newUser]);
        }
        setIsModalOpen(false);
        setSelectedUser(null);
    };
    
    const openModal = (user: SystemUser | null) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };
    
    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('user_management')}</h1>
                    <button onClick={() => openModal(null)} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Add User
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Last Login</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300 capitalize">{user.role}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{user.lastLogin}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button onClick={() => openModal(user)} className="text-primary-600 hover:text-primary-900 dark:text-primary-400 dark:hover:text-primary-200">
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedUser ? 'Edit User' : 'Add User'}>
                <UserForm 
                    user={selectedUser} 
                    onSave={handleSave} 
                    onCancel={() => {
                        setIsModalOpen(false);
                        setSelectedUser(null);
                    }}
                />
            </Modal>
        </>
    );
};

export default UserManagement;
