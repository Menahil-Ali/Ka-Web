"use client";

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  link?: string;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  link,
  className,
}) => {
  const CardContent = () => (
    <div className="group p-6 h-full flex flex-col">
      {icon && (
        <div className="mb-4 p-3 bg-primary/10 rounded-lg inline-block">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-foreground/70 flex-grow">{description}</p>
      
      {link && (
        <div className="mt-4 flex items-center font-medium text-primary">
          <span className="animated-link">Learn more</span>
          <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      )}
    </div>
  );

  return (
    <div className={cn(
      "bg-card hover:bg-accent/50 border rounded-lg transition-colors",
      className
    )}>
      {link ? (
        <Link href={link} className="block h-full">
          <CardContent />
        </Link>
      ) : (
        <CardContent />
      )}
    </div>
  );
};

export default ServiceCard;
