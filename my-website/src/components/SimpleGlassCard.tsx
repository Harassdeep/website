import { ReactNode } from "react";

interface SimpleGlassCardProps {
  children: ReactNode;
  className?: string;
}

export function SimpleGlassCard({ children, className = "" }: SimpleGlassCardProps) {
  return (
    <div className={`glass-card p-6 shadow-xl hover:bg-white/15 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}