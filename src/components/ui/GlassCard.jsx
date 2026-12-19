import React from 'react';
import { cn } from '../../lib/utils';

const GlassCard = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        "glass-card group transition-all duration-300 hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
