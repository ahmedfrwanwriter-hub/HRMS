import * as React from 'react';
// FIX: Changed import path to be relative.
import { SystemRole } from '../../types';
import Modal from '../common/Modal';
import { ShieldCheckIcon } from '../icons/Icons';

interface RoleDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: SystemRole | null;
}

const RoleDetailsModal: React.FC<RoleDetailsModalProps> = ({ isOpen, onClose, role }) => {
  if (!role) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Permissions for ${role.name.charAt(0).toUpperCase() + role.name.slice(1)}`}>
        <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">{role.description}</p>
            <div>
                <h4 className="font-medium text-gray-800 dark:text-white mb-2">Permissions:</h4>
                <ul className="space-y-2">
                    {role.permissions.map((permission) => (
                        <li key={permission} className="flex items-center">
                            <ShieldCheckIcon className="w-5 h-5 text-green-500 mr-2" />
                            <span className="text-gray-700 dark:text-gray-300">{permission.replace(/_/g, ' ')}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex justify-end pt-2">
                <button
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700"
                >
                    Close
                </button>
            </div>
        </div>
    </Modal>
  );
};

export default RoleDetailsModal;
