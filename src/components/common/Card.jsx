import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Card = ({
    children,
    className,
    hover = true,
    padding = true,
    ...props
}) => {
    return (
        <div
            className={twMerge(
                clsx(
                    'bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-premium transition-all duration-300',
                    hover && 'hover:shadow-premium-hover hover:-translate-y-1',
                    padding && 'p-4',
                    className
                )
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
