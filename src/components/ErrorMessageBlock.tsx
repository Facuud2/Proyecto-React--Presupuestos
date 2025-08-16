import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import type { PropsWithChildren } from 'react';


const ErrorMessageBlock = ( {children} : PropsWithChildren ) => {
  return (
    <div className="flex items-center gap-3 bg-red-100 border border-red-400 text-red-800 rounded-xl px-5 py-3 shadow-lg animate-shake">
      <ExclamationTriangleIcon className="w-7 h-7 text-red-500 flex-shrink-0" />
      <span className="font-semibold text-base md:text-lg tracking-wide">{children}</span>
    </div>
  );
};

export default ErrorMessageBlock;