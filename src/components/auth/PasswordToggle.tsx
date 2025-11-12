// src/components/auth/PasswordToggle.tsx
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

type Props = {
  onToggle: (show: boolean) => void;
};

export function PasswordToggle({ onToggle }: Props) {
  const [show, setShow] = useState(false);
  const toggle = () => {
    const newVal = !show;
    setShow(newVal);
    onToggle(newVal);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
      aria-label={show ? 'Hide password' : 'Show password'}
    >
      {show ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
  );
}