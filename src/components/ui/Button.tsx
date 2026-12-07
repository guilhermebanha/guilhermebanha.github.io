import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'pill-compact';
  icon?: React.ReactNode;
  iconPosition?: 'right' | 'left';
  children: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon,
  iconPosition = 'right',
  children,
  className = '',
  as = 'button',
  href,
  target,
  rel,
  download,
  ...props
}) => {
  const baseClasses =
    'group relative inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#1F2226] dark:focus-visible:outline-[#F3F4F6] focus-visible:outline-offset-2';

  const variantClasses = {
    primary:
      'bg-[#1F2226] dark:bg-[#F3F4F6] text-white dark:text-[#11141A] hover:bg-[#2E3339] dark:hover:bg-white shadow-sm rounded-full px-5 py-2.5 text-sm tracking-tight',
    secondary:
      'bg-white dark:bg-[#12151B] text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35] hover:border-[#D0D5DD] dark:hover:border-[#3D4554] hover:bg-[#F9FAFB] dark:hover:bg-[#181C24] shadow-sm rounded-full px-5 py-2.5 text-sm tracking-tight',
    ghost:
      'text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2226] dark:hover:text-[#F3F4F6] hover:bg-[#F2F4F7] dark:hover:bg-[#181C24] rounded-full px-4 py-2 text-sm tracking-tight',
    'pill-compact':
      'bg-white/90 dark:bg-[#12151B]/90 backdrop-blur-md text-[#1F2226] dark:text-[#F3F4F6] border border-[#EAECEF] dark:border-[#262B35] hover:border-[#1F2226] dark:hover:border-[#F3F4F6] rounded-full px-3.5 py-1.5 text-xs font-mono tracking-tight',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="mr-2 flex items-center justify-center transition-transform duration-200 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span
          className={`ml-2.5 flex items-center justify-center w-6 h-6 rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            variant === 'primary'
              ? 'bg-white/15 dark:bg-black/15 text-white dark:text-[#11141A]'
              : 'bg-[#F2F4F7] dark:bg-[#1E232F] text-[#1F2226] dark:text-[#F3F4F6]'
          }`}
        >
          {icon}
        </span>
      )}
    </>
  );

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={combinedClasses}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
};
