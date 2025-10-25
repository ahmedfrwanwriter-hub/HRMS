// FIX: Replaced placeholder content with a functional CareerHistory component.
import * as React from 'react';
import { mockCareerHistory } from '../../data/mockData';
import { CareerHistoryEvent } from '../../types';

interface CareerHistoryProps {
  employeeId: number;
}

const CareerHistory: React.FC<CareerHistoryProps> = ({ employeeId }) => {
  const history = mockCareerHistory.filter(event => event.employeeId === employeeId);

  return (
    <div>
      <ul className="space-y-4">
        {history.map((event: CareerHistoryEvent) => (
          <li key={event.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p className="font-semibold text-gray-800 dark:text-white">{event.event} - <span className="font-normal text-gray-600 dark:text-gray-400">{event.date}</span></p>
            <p className="text-sm text-gray-500 dark:text-gray-300">{event.details}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CareerHistory;
