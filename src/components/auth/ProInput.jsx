// src/components/auth/ProInput.jsx
import { forwardRef } from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';

export const ProInput = forwardRef((props, ref) => {
  const { label, error, className, ...rest } = props;

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-800">
        {label}
      </label>
      <input
        ref={ref}
        className={clsx(
          'block w-full rounded-xl border-0 bg-gray-50/70 px-4 py-3.5 text-base text-gray-900 placeholder-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all',
          error ? 'ring-2 ring-red-500' : 'ring-1 ring-gray-200',
          className
        )}
        {...rest}
      />
      {error && (
        <p className="flex items-center gap-1 text-sm text-red-600 mt-1">
          <ExclamationCircleIcon className="h-4 w-4" />
          {error}
        </p>
      )}
    </div>
  );
});
ProInput.displayName = 'ProInput';