import * as React from 'react';
import {
  Employee,
  DocumentTypeDefinition,
} from '../types';
import {
  mockEmployees,
  mockDocumentTypes
} from '../data/mockData';
import { initialTranslations } from '../i18n/translations';

interface AppContextType {
  employees: Employee[];
  addEmployee: (employeeData: Omit<Employee, 'id' | 'careerHistory'>) => void;
  updateEmployee: (employeeData: Employee) => void;
  deleteEmployee: (employeeId: number) => void;
  
  documentTypes: DocumentTypeDefinition[];
  addDocumentType: (docTypeData: Omit<DocumentTypeDefinition, 'id'>) => void;
  updateDocumentType: (docTypeData: DocumentTypeDefinition) => void;
  deleteDocumentType: (docTypeId: string) => void;

  translations: typeof initialTranslations;
  updateTranslation: (lang: 'en' | 'ar', key: string, value: string) => void;
}

const AppContext = React.createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = React.useState<Employee[]>(mockEmployees);
  const [documentTypes, setDocumentTypes] = React.useState<DocumentTypeDefinition[]>(mockDocumentTypes);
  const [translations, setTranslations] = React.useState(initialTranslations);

  // Employee CRUD
  const addEmployee = (employeeData: Omit<Employee, 'id' | 'careerHistory'>) => {
    const newEmployee: Employee = {
      ...employeeData,
      id: Date.now(),
      careerHistory: [{
          id: Date.now(),
          employeeId: Date.now(),
          type: 'Hired',
          date: employeeData.hireDate,
          notes: 'Employee hired.'
      } as any]
    };
    setEmployees(prev => [...prev, newEmployee]);
  };

  const updateEmployee = (employeeData: Employee) => {
    setEmployees(prev => prev.map(emp => (emp.id === employeeData.id ? employeeData : emp)));
  };

  const deleteEmployee = (employeeId: number) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
  };
  
  // Document Type CRUD
  const addDocumentType = (docTypeData: Omit<DocumentTypeDefinition, 'id'>) => {
      const newDocType: DocumentTypeDefinition = {
          ...docTypeData,
          id: docTypeData.nameKey.toLowerCase().replace(/ /g, '_'),
      };
      setDocumentTypes(prev => [...prev, newDocType]);
  };
  
  const updateDocumentType = (docTypeData: DocumentTypeDefinition) => {
      setDocumentTypes(prev => prev.map(dt => dt.id === docTypeData.id ? docTypeData : dt));
  };

  const deleteDocumentType = (docTypeId: string) => {
      setDocumentTypes(prev => prev.filter(dt => dt.id !== docTypeId));
  };

  // Translations
  const updateTranslation = (lang: 'en' | 'ar', key: string, value: string) => {
      setTranslations(prev => ({
          ...prev,
          [lang]: {
              ...prev[lang],
              [key]: value
          }
      }));
  };


  return (
    <AppContext.Provider value={{ 
        employees, addEmployee, updateEmployee, deleteEmployee,
        documentTypes, addDocumentType, updateDocumentType, deleteDocumentType,
        translations, updateTranslation
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
