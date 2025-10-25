import * as React from 'react';
import { DocumentTypeDefinition, Role } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { TranslationKey } from '../../i18n/translations';

interface DocumentTypeFormProps {
  documentType: DocumentTypeDefinition | null;
  onSave: (data: Omit<DocumentTypeDefinition, 'id'>) => void;
  onCancel: () => void;
}

const allRoles: Role[] = ['admin', 'manager', 'hr', 'employee'];

const DocumentTypeForm: React.FC<DocumentTypeFormProps> = ({ documentType, onSave, onCancel }) => {
  const { t } = useLanguage();
  const [nameKey, setNameKey] = React.useState<TranslationKey>('document_type');
  const [requiresExpiry, setRequiresExpiry] = React.useState(false);
  const [defaultAccessRoles, setDefaultAccessRoles] = React.useState<Role[]>(['admin', 'hr']);

  React.useEffect(() => {
    if (documentType) {
      setNameKey(documentType.nameKey);
      setRequiresExpiry(documentType.requiresExpiry);
      setDefaultAccessRoles(documentType.defaultAccessRoles);
    } else {
        setNameKey('document_type');
        setRequiresExpiry(false);
        setDefaultAccessRoles(['admin', 'hr']);
    }
  }, [documentType]);

  const handleRoleChange = (role: Role) => {
    setDefaultAccessRoles(prev => 
        prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ nameKey, requiresExpiry, defaultAccessRoles });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Document Type Name (Translation Key)
        </label>
        <input 
          type="text" 
          value={nameKey}
          onChange={(e) => setNameKey(e.target.value as TranslationKey)} 
          required 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="e.g., employment_contract"
        />
        <p className="text-xs text-gray-500 mt-1">This is a key from the translation file. The displayed name will be: <strong>{t(nameKey)}</strong></p>
      </div>

      <div className="flex items-center">
        <input 
          id="requiresExpiry"
          type="checkbox" 
          checked={requiresExpiry}
          onChange={(e) => setRequiresExpiry(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
        <label htmlFor="requiresExpiry" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
          Requires Expiry Date
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Default Access Roles
        </label>
        <div className="mt-2 space-y-2">
            {allRoles.map(role => (
                <div key={role} className="flex items-center">
                    <input 
                        id={`role-${role}`}
                        type="checkbox"
                        checked={defaultAccessRoles.includes(role)}
                        onChange={() => handleRoleChange(role)}
                        className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor={`role-${role}`} className="ml-2 block text-sm text-gray-900 dark:text-gray-300 capitalize">
                        {t(role as any)}
                    </label>
                </div>
            ))}
        </div>
      </div>

      <div className="flex justify-end space-x-4 pt-4 border-t dark:border-gray-700">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
          Save
        </button>
      </div>
    </form>
  );
};

export default DocumentTypeForm;
