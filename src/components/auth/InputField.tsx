// src/components/auth/InputField.tsx
import { InputHTMLAttributes, forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  icon?: LucideIcon;
  label: string;
};

export const InputField = forwardRef<HTMLInputElement, Props>(({ icon: Icon, label, ...rest }, ref) => (
  <div>
    <label className="form-label">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />}
      <input
        ref={ref}
        className={`input-field ${Icon ? 'pl-10' : ''} ${rest.type === 'password' ? 'pr-12' : ''}`}
        {...rest}
      />
    </div>
  </div>
));
InputField.displayName = 'InputField';