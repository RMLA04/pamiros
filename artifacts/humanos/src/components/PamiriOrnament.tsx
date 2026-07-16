import React from 'react';

export function PamiriStar({ className = "", size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M50 0 L60 35 L95 20 L70 50 L95 80 L60 65 L50 100 L40 65 L5 80 L30 50 L5 20 L40 35 Z" />
    </svg>
  );
}

export function PamiriDiamond({ className = "", size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0L24 12L12 24L0 12L12 0Z" />
    </svg>
  );
}

export function PamiriDivider({ className = "", color = "text-primary" }) {
  return (
    <div className={`flex items-center justify-center w-full my-8 ${className}`}>
      <div className={`h-[1px] flex-grow bg-gradient-to-r from-transparent via-current to-transparent opacity-30`} />
      <PamiriStar size={24} className={`mx-4 ${color}`} />
      <div className={`h-[1px] flex-grow bg-gradient-to-r from-transparent via-current to-transparent opacity-30`} />
    </div>
  );
}

export function PamiriBorderPattern({ className = "", color = "currentColor" }) {
  return (
    <div className={`flex overflow-hidden w-full ${className}`}>
      {[...Array(40)].map((_, i) => (
        <svg key={i} width="40" height="20" viewBox="0 0 40 20" fill={color} xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
          <path d="M20 0L40 20L35 20L20 5L5 20L0 20L20 0Z" opacity="0.8"/>
          <path d="M20 8L32 20L28 20L20 12L12 20L8 20L20 8Z" opacity="0.6"/>
        </svg>
      ))}
    </div>
  );
}

export function ChorkhonaLogo({ className = "", size = 32, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none" stroke={color} strokeWidth="6" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="15" width="70" height="70" />
      <g transform="translate(50 50) rotate(45) translate(-50 -50)">
        <rect x="25" y="25" width="50" height="50" />
      </g>
      <rect x="35" y="35" width="30" height="30" />
    </svg>
  );
}
