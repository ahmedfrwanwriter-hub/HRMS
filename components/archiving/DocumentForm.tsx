import * as React from 'react';
// FIX: Changed import path to be relative.
import { ArchivedDocument } from '../../types';

interface DocumentFormProps {
  document: ArchivedDocument | null;
  onSave: (document: ArchivedDocument) => void;
  onCancel: () => void;
}

const DocumentForm: React.FC<DocumentFormProps> = ({ document, onSave, onCancel }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    type: '',
    employeeName: '',
    dateArchived: new Date().toISOString().split('T')[0],
  });

  React.useEffect(() => {
    if (document) {
      setFormData({
        name: document.name,
        type: document.type,
        employeeName: document.employeeName,
        dateArchived: document.dateArchived,
      });
    }
  }, [document]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: document?.id || Date.now(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Document Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Document Type</label>
        <input type="text" name="type" value={formData.type} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Employee Name</label>
        <input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
       <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date Archived</label>
        <input type="date" name="dateArchived" value={formData.dateArchived} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
      </div>
      <div className="flex justify-end space-x-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">Cancel</button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">Save Document</button>
      </div>
    </form>
  );
};

export default DocumentForm;