import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
import { DocumentChartBarIcon } from '../components/icons/Icons';

const SavedReports: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Card>
            <div className="text-center py-20">
                <DocumentChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h2 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">{t('saved_reports')}</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Access and manage your saved reports. This feature is coming soon.
                </p>
            </div>
        </Card>
    );
};

export default SavedReports;
