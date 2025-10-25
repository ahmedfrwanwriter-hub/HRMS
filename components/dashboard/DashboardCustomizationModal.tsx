// FIX: Create a placeholder `DashboardCustomizationModal.tsx` component.
import * as React from 'react';
import Modal from '../common/Modal';

interface DashboardCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DashboardCustomizationModal: React.FC<DashboardCustomizationModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Customize Dashboard">
      <div className="p-4">
        <p className="text-gray-600 dark:text-gray-300">
          Dashboard customization options will be available here.
        </p>
        <div className="mt-6 flex justify-end">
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

export default DashboardCustomizationModal;
