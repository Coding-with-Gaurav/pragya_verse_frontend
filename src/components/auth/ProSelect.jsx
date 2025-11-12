// src/components/auth/ProSelect.jsx
import { Listbox } from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';

export function ProSelect({ label, options, value, onChange, error }) {
  const selected = options.find((o) => o.value === value) || options[0];

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-800">
        {label}
      </label>
      <Listbox value={value} onChange={onChange}>
        <div className="relative">
          <Listbox.Button
            className={clsx(
              'relative w-full rounded-xl bg-gray-50/70 px-4 py-3.5 text-left text-base text-gray-900',
              'flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all',
              error ? 'ring-2 ring-red-500' : 'ring-1 ring-gray-200'
            )}
          >
            <span className="block truncate">{selected.label}</span>
            <ChevronDownIcon className="h-5 w-5 text-gray-500" />
          </Listbox.Button>

          <Listbox.Options className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl bg-white py-1 shadow-lg ring-1 ring-gray-200 focus:outline-none">
            {options.map((opt) => (
              <Listbox.Option
                key={opt.value}
                className={({ active }) =>
                  clsx(
                    'relative cursor-pointer select-none py-2.5 pl-10 pr-4 text-gray-900',
                    active && 'bg-emerald-50'
                  )
                }
                value={opt.value}
              >
                {({ selected }) => (
                  <>
                    <span
                      className={clsx(
                        'block truncate',
                        selected && 'font-semibold'
                      )}
                    >
                      {opt.label}
                    </span>
                    {selected && (
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-600">
                        <CheckIcon className="h-5 w-5" />
                      </span>
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>

      {error && (
        <p className="flex items-center gap-1 text-sm text-red-600 mt-1">
          <ExclamationCircleIcon className="h-4 w-4" />
          {error}
        </p>
      )}
    </div>
  );
}