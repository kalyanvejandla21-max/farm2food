import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Badge = ({
    children,
    variant = 'neutral',
    className,
    icon: Icon,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-200';

    const variants = {
        primary: 'bg-primary-100 text-primary-700',
        accent: 'bg-accent-100 text-accent-700',
        success: 'bg-blue-100 text-blue-700', // Replacing green with blue for success/fresh
        warning: 'bg-yellow-100 text-yellow-700',
        danger: 'bg-red-100 text-red-700',
        neutral: 'bg-neutral-100 text-neutral-600',
        outline: 'bg-transparent border border-neutral-200 text-neutral-500',
    };

    return (
        <span
            className={twMerge(clsx(baseStyles, variants[variant], className))}
            {...props}
        >
            {Icon && <Icon className="w-3 h-3" />}
            {children}
        </span>
    );
};

export default Badge;
