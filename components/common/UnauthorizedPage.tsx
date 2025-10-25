import * as React from 'react';
import { ShieldExclamationIcon } from '../icons/Icons';
import Card from './Card';

const UnauthorizedPage: React.FC = () => {
  return (
    <Card>
      <div className="text-center py-20">
        <ShieldExclamationIcon className="mx-auto h-16 w-16 text-red-400" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">Access Denied</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          You do not have the necessary permissions to view this page.
        </p>
      </div>
    </Card>
  );
};

export default UnauthorizedPage;
