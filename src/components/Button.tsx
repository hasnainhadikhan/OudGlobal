import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline';
};

export default function Button({ variant = 'solid', className = '', ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] transition focus:outline-none focus:ring-2 focus:ring-brand-gold/40';
  const styles =
    variant === 'outline'
      ? 'border border-brand-900 bg-white text-brand-900 hover:bg-brand-cream'
      : 'bg-brand-900 text-brand-cream hover:bg-brand-700';

  return <button className={`${base} ${styles} ${className}`.trim()} {...props} />;
}
