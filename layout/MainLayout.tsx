import * as React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
// FIX: The Page type is defined in `../types`, not `../App`.
import { Page } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface MainLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, currentPage, setCurrentPage }) => {
  const { dir } = useLanguage();

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 min-h-screen flex ${dir === 'rtl' ? 'font-cairo' : 'font-sans'}`}>
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className={`flex-1 flex flex-col transition-all duration-300 lg:ml-64 ${dir === 'rtl' ? 'lg:mr-64 lg:ml-0' : 'lg:ml-64'}`}>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto pt-24 lg:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;