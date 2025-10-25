import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
import { WrenchScrewdriverIcon } from '../components/icons/Icons';

const WorkflowSetup: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Card>
            <div className="text-center py-20">
                <WrenchScrewdriverIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h2 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">{t('workflow_setup')}</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    This is where you will configure approval chains and customize document workflows. This feature is coming soon.
                </p>
            </div>
        </Card>
    );
};

export default WorkflowSetup;