import * as React from 'react';
import Card from '../../components/common/Card';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAppContext } from '../../contexts/AppContext';
import { DocumentTypeDefinition, Role } from '../../types';
import { PlusIcon, PencilIcon, TrashIcon, ArrowDownTrayIcon } from '../../components/icons/Icons';
import Modal from '../../components/common/Modal';
import DocumentTypeForm from '../../components/admin/DocumentTypeForm';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import { useAuth } from '../../contexts/AuthContext';
import UnauthorizedPage from '../../components/common/UnauthorizedPage';

const DocumentTypes: React.FC = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const { documentTypes, addDocumentType, updateDocumentType, deleteDocumentType } = useAppContext();
    
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const [selectedDocType, setSelectedDocType] = React.useState<DocumentTypeDefinition | null>(null);
    const [docTypeToDelete, setDocTypeToDelete] = React.useState<DocumentTypeDefinition | null>(null);

    if (user?.role !== 'admin') {
        return <UnauthorizedPage />;
    }

    const handleSave = (data: Omit<DocumentTypeDefinition, 'id'>) => {
        if (selectedDocType) {
            updateDocumentType({ ...data, id: selectedDocType.id });
        } else {
            addDocumentType(data);
        }
        setIsModalOpen(false);
        setSelectedDocType(null);
    };

    const openAddModal = () => {
        setSelectedDocType(null);
        setIsModalOpen(true);
    };

    const openEditModal = (docType: DocumentTypeDefinition) => {
        setSelectedDocType(docType);
        setIsModalOpen(true);
    };

    const openDeleteModal = (docType: DocumentTypeDefinition) => {
        setDocTypeToDelete(docType);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (docTypeToDelete) {
            deleteDocumentType(docTypeToDelete.id);
            setIsDeleteModalOpen(false);
            setDocTypeToDelete(null);
        }
    };
    
     const exportToCSV = () => {
        const headers = ['ID', 'Name Key', 'Requires Expiry', 'Default Access Roles'];
        const rows = documentTypes.map(dt => [dt.id, dt.nameKey, dt.requiresExpiry, dt.defaultAccessRoles.join(';')].join(','));
        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "document_types.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <Card>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('document_types')}</h1>
                    <div className="flex items-center space-x-2">
                        <button onClick={exportToCSV} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700">
                            <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
                            {t('export_data')}
                        </button>
                        <button onClick={openAddModal} className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                            <PlusIcon className="w-5 h-5 mr-2" />
                            {t('add_new_employee')}
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('document_type')}</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requires Expiry</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Default Access</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('actions')}</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                            {documentTypes.map((docType) => (
                                <tr key={docType.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{t(docType.nameKey)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                        {docType.requiresExpiry ? 'Yes' : 'No'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                                        {docType.defaultAccessRoles.map(role => t(role as any)).join(', ')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                        <button onClick={() => openEditModal(docType)} className="text-blue-600 hover:text-blue-800" title={t('edit')}><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => openDeleteModal(docType)} className="text-red-600 hover:text-red-800" title={t('delete')}><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={selectedDocType ? "Edit Document Type" : "Add Document Type"}>
                <DocumentTypeForm
                    documentType={selectedDocType}
                    onSave={handleSave}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
            
             <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Document Type"
                message="Are you sure you want to delete this document type? This action cannot be undone."
            />
        </>
    );
};

export default DocumentTypes;
