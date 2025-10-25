import * as React from 'react';
// FIX: Changed import path to be relative.
import { WorkflowRequest } from '../../types';
import Modal from '../common/Modal';

interface ProcessDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: WorkflowRequest | null;
}

const ProcessDetailsModal: React.FC<ProcessDetailsModalProps> = ({ isOpen, onClose, request }) => {
  if (!request) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Details for Request #${request.id}`}>
      <div>
        <h3 className="font-semibold text-lg dark:text-white">{request.type}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Employee: {request.employeeName}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Status: {request.status}</p>
        <div className="mt-4">
            <h4 className="font-medium dark:text-gray-200">Approval History:</h4>
            {/* A more detailed history could be rendered here */}
            <p className="text-gray-600 dark:text-gray-300 mt-2">
                Currently waiting for approval from: {request.currentApprover}.
            </p>
        </div>
      </div>
    </Modal>
  );
};

export default ProcessDetailsModal;
