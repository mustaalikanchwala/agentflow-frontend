import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses = 
    "border-2 border-bauhaus-black shadow-hard-sm rounded-none font-bold uppercase tracking-wider transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-none disabled:active:shadow-hard-sm";

  const variantClasses = {
    primary: "bg-bauhaus-red text-white hover:bg-[#b01818]",
    secondary: "bg-bauhaus-blue text-white hover:bg-[#0c3098]",
    accent: "bg-bauhaus-yellow text-bauhaus-black hover:bg-[#d8a810]",
    outline: "bg-bauhaus-white text-bauhaus-black hover:bg-[#e0e0e0]"
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
