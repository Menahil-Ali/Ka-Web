"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  fullHeight?: boolean;
  overlay?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  description,
  image,
  children,
  align = 'left',
  fullHeight = true,
  overlay = true,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay to trigger animation after component mounts
    const timer = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      className={cn(
        "relative w-full overflow-hidden",
        fullHeight ? "min-h-screen" : "py-32",
        { "bg-black/40": !image && overlay }
      )}
    >
      {/* Background Image */}
      {image && (
        <>
          <img 
            src={image} 
            alt="Background" 
            className="parallax-bg"
          />
          {overlay && <div className="absolute inset-0 bg-black/40 z-0"></div>}
        </>
      )}

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 h-full flex flex-col justify-center">
        <div 
          className={cn(
            "max-w-4xl space-y-6 py-20 stagger-animation",
            {
              "text-left": align === 'left',
              "text-center mx-auto": align === 'center',
              "text-right ml-auto": align === 'right'
            },
            visible ? "opacity-100" : "opacity-0"
          )}
        >
          {subtitle && (
            <div className="inline-block text-sm font-semibold tracking-wide uppercase py-1 px-3 bg-primary/10 text-primary rounded-full">
              {subtitle}
            </div>
          )}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            {title}
          </h1>

          {description && (
            <p className="text-lg md:text-xl text-white font-medium max-w-3xl drop-shadow-md">
              {description}
            </p>
          )}

          {children && (
            <div className="flex flex-wrap gap-4 pt-4">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
