import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'soft' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled,
  type = 'button',
  onClick,
}: ButtonProps) {
  const sizes = {
    sm: 'min-h-[40px] px-3 py-2 text-sm',
    md: 'min-h-[44px] px-4 py-2.5 sm:px-5',
    lg: 'min-h-[48px] px-5 py-3 text-base sm:px-6 sm:text-lg',
  };
  const variants = {
    primary: 'gradient-primary text-white shadow-lg shadow-rose-primary/25 hover:opacity-95 active:opacity-90',
    soft: 'bg-rose-accent/40 text-rose-primary hover:bg-rose-accent/60 active:bg-rose-accent/70',
    ghost: 'bg-transparent text-rose-primary hover:bg-rose-accent/30 active:bg-rose-accent/40',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`inline-flex touch-manipulation items-center justify-center rounded-2xl font-medium transition-all ${sizes[size]} ${variants[variant]} ${className} disabled:opacity-50`}
    >
      {children}
    </motion.button>
  );
}
