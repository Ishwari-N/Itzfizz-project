"use client";

import React from "react";

interface MetricCardProps {
  percentage: string;
  description: string;
  className?: string;
  id?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ percentage, description, className = "", id }) => {
  return (
    <div
      id={id}
      className={`relative flex flex-col items-center text-center p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-0 translate-y-10 w-full hover:bg-white/[0.05] transition-colors duration-500 overflow-hidden ${className}`}
    >
      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <span className="text-4xl font-bold text-white mb-2">{percentage}</span>
      <p className="text-sm text-gray-400 leading-tight">{description}</p>

      {/* Decorative accent line */}
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l-2xl"></div>
    </div>
  );
};

export default MetricCard;
