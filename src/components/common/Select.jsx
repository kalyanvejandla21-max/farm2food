import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown } from 'lucide-react';

const Select = ({
    label,
    error,
    className,
    options = [],
    ...props
}) => {
    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label className="text-sm font-bold text-neutral-700 ml-1 uppercase tracking-wider">
                    {label}
                </label>
            )}
            <div className="relative group">
                <select
                    className={twMerge(
                        clsx(
                            'w-full bg-white border border-neutral-200 text-neutral-900 rounded-xl px-4 py-3 transition-all duration-200 outline-none appearance-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/30',
                            error && 'border-red-500 focus:ring-red-100 focus:border-red-500',
                            className
                        )
                    )}
                    {...props}
                >
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                    <ChevronDown className="w-4 h-4" />
                </div>
            </div>
            {error && <p className="text-xs text-red-500 mt-1 ml-1 font-medium">{error}</p>}
        </div>
    );
};

export default Select;
