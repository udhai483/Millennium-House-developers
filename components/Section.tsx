'use client';

import { ReactNode } from 'react';

/**
 * Section Component
 * Reusable section wrapper with consistent spacing and backgrounds
 */

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'primary' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  id?: string;
  title?: string;
  subtitle?: string;
}

const Section = ({
  children,
  className = '',
  background = 'white',
  padding = 'md',
  id,
  title,
  subtitle,
}: SectionProps) => {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    primary: 'bg-primary-600 text-white',
    gradient: 'bg-gradient-to-br from-primary-600 to-primary-800 text-white',
  };

  const paddings = {
    none: '',
    sm: 'py-12',
    md: 'section-padding',
    lg: 'py-24 md:py-32',
  };

  return (
    <section
      id={id}
      className={`
        ${backgrounds[background]}
        ${paddings[padding]}
        ${className}
      `.trim()}
    >
      <div className="container-custom">
        {(title || subtitle) && (
          <div className="text-center mb-12 md:mb-16">
            {title && (
              <h2 className="section-title">{title}</h2>
            )}
            {subtitle && (
              <p className="section-subtitle">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
