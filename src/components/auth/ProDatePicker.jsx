// src/components/auth/ProDatePicker.jsx
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { CalendarIcon, ExclamationCircleIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';

export function ProDatePicker({ label, selected, onChange, error }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-800">
        {label}
      </label>
      <div className="relative">
        <DatePicker
          selected={selected}
          onChange={onChange}
          dateFormat="dd MMMM yyyy"
          showPopperArrow={false}
          className={clsx(
            'w-full rounded-xl bg-gray-50/70 px-4 py-3.5 pr-12 text-base text-gray-900 placeholder-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all',
            error ? 'ring-2 ring-red-500' : 'ring-1 ring-gray-200'
          )}
          wrapperClassName="w-full"
          popperClassName="z-30"
        />
        <CalendarIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
      </div>
      {error && (
        <p className="flex items-center gap-1 text-sm text-red-600 mt-1">
          <ExclamationCircleIcon className="h-4 w-4" />
          {error}
        </p>
      )}
    </div>
  );
}