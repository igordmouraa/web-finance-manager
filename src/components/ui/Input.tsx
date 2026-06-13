"use client";

import React, { forwardRef, ReactNode } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: string;
  rightNode?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, rightNode, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && <label className="font-label-md text-label-md text-on-surface block">{label}</label>}
        <div className="relative">
          {icon && (
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`w-full bg-[#f1f5f9] border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary rounded-lg py-3 font-body-md text-body-md text-on-surface transition-all outline-none placeholder:text-outline ${
              icon ? 'pl-10' : 'pl-4'
            } ${rightNode ? 'pr-10' : 'pr-4'} ${
              error ? '!border-error' : ''
            } ${className}`}
            {...props}
          />
          {rightNode && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
              {rightNode}
            </div>
          )}
        </div>
        {error && <span className="text-xs text-error">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
