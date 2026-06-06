import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const errorBorder = error ? 'border-bauhaus-red' : 'border-bauhaus-black';
    const errorFocus = error 
      ? 'focus:border-bauhaus-red focus:shadow-[3px_3px_0px_0px_#D02020]' 
      : 'focus:border-bauhaus-blue focus:shadow-[3px_3px_0px_0px_#1040C0]';

    return (
      <div className="w-full flex flex-col mb-4">
        {label && (
          <label className="text-xs font-bold uppercase tracking-widest mb-2 text-bauhaus-black block">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full border-2 rounded-none px-4 py-3 font-medium text-base bg-white focus:outline-none transition-all duration-150 ${errorBorder} ${errorFocus} ${className}`}
          {...props}
        />
        {error && (
          <span className="text-xs font-bold uppercase tracking-wider text-bauhaus-red mt-1">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
