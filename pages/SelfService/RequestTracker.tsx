import * as React from 'react';
import Card from '../../components/common/Card';
import { useLanguage } from '../../contexts/LanguageContext';

const RequestTracker: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Card>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                My Requests
            </h1>
            <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                    You have not submitted any requests yet.
                </p>
            </div>
        </Card>
    );
};

export default RequestTracker;
