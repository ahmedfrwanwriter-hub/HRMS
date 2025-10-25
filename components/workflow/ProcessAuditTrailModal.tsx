

import * as React from 'react';
// FIX: Changed import path to be relative.
import { WorkflowRequest } from '../../types';
import Modal from '../common/Modal';

interface ProcessAuditTrailModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: WorkflowRequest | null;
}

const ProcessAuditTrailModal: React.FC<ProcessAuditTrailModalProps> = ({ isOpen, onClose, request }) => {
  if (!request) return null;

  // Mock audit trail data
  const auditTrail = [
    { timestamp: '2023-10-26 09:00:15', user: request.employeeName, action: 'Request Submitted' },
    { timestamp: '2023-10-26 09:05:22', user: 'Manager User', action: 'Approved' },
    { timestamp: '2023-10-26 11:30:00', user: 'HR Specialist', action: 'Pending Review' },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Audit Trail for Request #${request.id}`}>
      <div className="space-y-4">
        <div>
            <h3 className="font-semibold text-lg dark:text-white">{request.type} for {request.employeeName}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Status: {request.status}</p>
        </div>
        <div className="border-t dark:border-gray-700 pt-4">
            <h4 className="font-medium dark:text-gray-200 mb-2">History:</h4>
            <ul className="space-y-2">
                {auditTrail.map((item, index) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-300">
                       <span className="font-mono text-xs bg-gray-100 dark:bg-gray-700 p-1 rounded">{item.timestamp}</span> - <strong>{item.user}</strong>: {item.action}
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </Modal>
  );
};

export default ProcessAuditTrailModal;
