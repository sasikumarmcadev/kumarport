import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorNotification = ({ message, title = "Error", show = false }) => {
  if (!show) return null;

  return (
    <div className="fixed z-50 p-4 w-full sm:max-w-sm">
      <div className="relative top-0 right-0 sm:absolute sm:top-4 sm:right-4">
        <div className="w-full bg-red-100 border border-red-400 text-red-700 rounded-lg shadow-lg overflow-hidden">
          <div className="px-3 py-2 sm:px-4 sm:py-3">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm sm:text-base">{title}</div>
                <div className="text-xs sm:text-sm mt-0.5 break-words">
                  {message}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorNotification;