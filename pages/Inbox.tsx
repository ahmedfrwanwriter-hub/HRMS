import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
import { InboxIcon } from '../components/icons/Icons';

const Inbox: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Card>
            <div className="text-center py-20">
                <InboxIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h2 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">{t('inbox')}</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Your inbox is currently empty. Important notifications and tasks will appear here.
                </p>
            </div>
        </Card>
    );
};

export default Inbox;