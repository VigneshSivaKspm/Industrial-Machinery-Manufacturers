import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  surface = 'light',
  href,
  onClick,
  icon = 'arrow-right',
  type = 'button',
  className = '',
  ariaLabel,
  disabled = false,
}) {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[5px] font-display font-semibold text-[14px] md:text-[15px] tracking-[-0.01em] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

  const variantClasses = {
    primary:
      'bg-[#FF6B24] text-[#101418] hover:bg-[#e85d19] active:bg-[#C74712] active:text-white shadow-sm',
    secondary:
      surface === 'dark'
        ? 'bg-transparent border border-[#B8C2CC]/45 text-[#FFFFFF] hover:border-[#FF6B24] hover:bg-[#1C232B]'
        : 'bg-transparent border border-[#343E48]/40 text-[#18212A] hover:border-[#101418] hover:bg-[#E9EDF1]',
    ghostDark:
      'bg-[#1C232B] border border-[#343E48] text-[#F5F7F9] hover:border-[#FF6B24] hover:text-[#FFFFFF]',
  };

  const IconComponent =
    icon === 'up-right' ? ArrowUpRight : icon === 'right' ? ArrowRight : null;
  const iconClass =
    icon === 'up-right'
      ? 'w-4 h-4 shrink-0 arrow-nudge'
      : 'w-4 h-4 shrink-0 arrow-nudge-right';

  const combined = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={combined} aria-label={ariaLabel}>
        <span>{children}</span>
        {IconComponent && <IconComponent className={iconClass} strokeWidth={2} aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      {IconComponent && <IconComponent className={iconClass} strokeWidth={2} aria-hidden="true" />}
    </button>
  );
}
