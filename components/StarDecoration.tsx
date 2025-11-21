import React from 'react';

interface StarDecorationProps {
  size?: number;
}

export default function StarDecoration({ size = 80 }: StarDecorationProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="animate-pulse"
    >
      {/* Main star shape */}
      <g opacity="0.6">
        {/* Center circle */}
        <circle cx="50" cy="50" r="4" fill="currentColor" className="text-purple-300" />

        {/* 8-pointed star rays */}
        {/* North */}
        <line x1="50" y1="50" x2="50" y2="10" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="48" y1="20" x2="52" y2="20" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* Northeast */}
        <line x1="50" y1="50" x2="75" y2="25" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="68" y1="28" x2="72" y2="32" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* East */}
        <line x1="50" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="80" y1="48" x2="80" y2="52" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* Southeast */}
        <line x1="50" y1="50" x2="75" y2="75" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="68" y1="72" x2="72" y2="68" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* South */}
        <line x1="50" y1="50" x2="50" y2="90" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="48" y1="80" x2="52" y2="80" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* Southwest */}
        <line x1="50" y1="50" x2="25" y2="75" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="28" y1="68" x2="32" y2="72" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* West */}
        <line x1="50" y1="50" x2="10" y2="50" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="20" y1="48" x2="20" y2="52" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* Northwest */}
        <line x1="50" y1="50" x2="25" y2="25" stroke="currentColor" strokeWidth="1" className="text-purple-300" />
        <line x1="28" y1="32" x2="32" y2="28" stroke="currentColor" strokeWidth="0.5" className="text-purple-300" />

        {/* Outer diamond points */}
        <circle cx="50" cy="10" r="2" fill="currentColor" className="text-purple-300" />
        <circle cx="75" cy="25" r="1.5" fill="currentColor" className="text-purple-300" />
        <circle cx="90" cy="50" r="2" fill="currentColor" className="text-purple-300" />
        <circle cx="75" cy="75" r="1.5" fill="currentColor" className="text-purple-300" />
        <circle cx="50" cy="90" r="2" fill="currentColor" className="text-purple-300" />
        <circle cx="25" cy="75" r="1.5" fill="currentColor" className="text-purple-300" />
        <circle cx="10" cy="50" r="2" fill="currentColor" className="text-purple-300" />
        <circle cx="25" cy="25" r="1.5" fill="currentColor" className="text-purple-300" />
      </g>
    </svg>
  );
}
