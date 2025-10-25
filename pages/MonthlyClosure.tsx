// FIX: Replaced placeholder content with a functional component.
import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
import { WalletIcon } from '../components/icons/Icons';

const MonthlyClosure: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Card>
            <div className="text-center py-20">
                <WalletIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white mt-4 mb-2">{t('monthly_closure')}</h1>
                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                    Process payroll, finalize attendance records, and close the financial period for the current month.
                </p>
                <button className="mt-6 px-6 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                    Start Monthly Closure Process
                </button>
            </div>
        </Card>
    );
};

export default MonthlyClosure;