'use client';

import { ReactNode } from 'react';

/**
 * Card Component
 * Versatile card component for properties, features, testimonials
 * Premium hover effects and animations
 */

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'md',
  shadow = 'md',
}: CardProps) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  return (
    <div
      className={`
        bg-white rounded-lg overflow-hidden
        ${paddingClasses[padding]}
        ${shadowClasses[shadow]}
        ${hover ? 'card-hover' : ''}
        ${className}
      `.trim()}
    >
      {children}
    </div>
  );
};

export default Card;
