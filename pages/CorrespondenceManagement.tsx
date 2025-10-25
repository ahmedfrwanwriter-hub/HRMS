import * as React from 'react';
import Card from '../components/common/Card';
import { useLanguage } from '../contexts/LanguageContext';
// FIX: Changed import path to be relative for icons.
import { PlusIcon, InboxIcon, PaperAirplaneIcon } from '../components/icons/Icons';

type Mailbox = 'inbox' | 'sent';

const CorrespondenceManagement: React.FC = () => {
    const { t } = useLanguage();
    const [activeMailbox, setActiveMailbox] = React.useState<Mailbox>('inbox');

    const renderContent = () => {
        // Mock data would be fetched based on the activeMailbox
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                    {activeMailbox === 'inbox' ? 'Your inbox is empty.' : 'You have not sent any correspondence.'}
                </p>
            </div>
        );
    };

    return (
        <Card>
             <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('correspondence_management')}</h1>
                <button className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 mt-4 sm:mt-0">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    New Correspondence
                </button>
            </div>
            
            <div className="flex">
                {/* Sidebar for mailboxes */}
                <div className="w-1/4 pr-8">
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveMailbox('inbox')}
                            className={`w-full flex items-center p-3 rounded-lg text-left ${activeMailbox === 'inbox' ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <InboxIcon className="w-5 h-5 mr-3" />
                            Inbox
                        </button>
                         <button
                            onClick={() => setActiveMailbox('sent')}
                            className={`w-full flex items-center p-3 rounded-lg text-left ${activeMailbox === 'sent' ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <PaperAirplaneIcon className="w-5 h-5 mr-3" />
                            Sent
                        </button>
                    </nav>
                </div>

                {/* Main content area */}
                <div className="w-3/4">
                    {renderContent()}
                </div>
            </div>
        </Card>
    );
};

export default CorrespondenceManagement;