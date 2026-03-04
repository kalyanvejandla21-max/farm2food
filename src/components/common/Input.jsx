import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({
    label,
    error,
    className,
    type = 'text',
    icon: Icon,
    ...props
}) => {
    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label className="text-sm font-medium text-neutral-700 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-primary-500 transition-colors">
                        <Icon className="w-5 h-5" />
                    </div>
                )}
                <input
                    type={type}
                    className={twMerge(
                        clsx(
                            'w-full bg-white border border-neutral-200 text-neutral-900 rounded-xl px-4 py-2.5 transition-all duration-200 outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-500',
                            Icon && 'pl-11',
                            error && 'border-red-500 focus:ring-red-100 focus:border-red-500',
                            className
                        )
                    )}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-red-500 mt-1 ml-1 font-medium">{error}</p>}
        </div>
    );
};

export default Input;
