import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', className = '', light = false }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-20 h-20'
  };

  const mainColor = light ? 'white' : '#3B82F6';
  const accentColor = light ? 'rgba(255,255,255,0.8)' : '#2563EB';

  return (
    <div className={`${sizeClasses[size]} ${className} relative group`} role="img" aria-label="PixelCraft Studio Logo">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform group-hover:scale-110 duration-300">
        <defs>
          <linearGradient id="logoGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor={light ? '#FFFFFF' : '#3B82F6'} />
            <stop offset="1" stopColor={light ? '#E2E8F0' : '#1D4ED8'} />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Base shape */}
        <rect x="10" y="10" width="80" height="80" rx="20" fill="url(#logoGradient)" opacity="0.1" className="animate-pulse-slow" />
        
        {/* Main Pixels */}
        <rect x="25" y="25" width="20" height="20" rx="4" fill="url(#logoGradient)" />
        <rect x="55" y="25" width="20" height="20" rx="4" fill="url(#logoGradient)" opacity="0.8" />
        <rect x="25" y="55" width="20" height="20" rx="4" fill="url(#logoGradient)" opacity="0.8" />
        <rect x="55" y="55" width="20" height="20" rx="4" fill="url(#logoGradient)" />
        
        {/* Floating Pixels */}
        <rect x="15" y="15" width="8" height="8" rx="2" fill={accentColor} className="animate-float" />
        <rect x="77" y="15" width="8" height="8" rx="2" fill={accentColor} className="animate-float-delayed" />
        <rect x="15" y="77" width="8" height="8" rx="2" fill={accentColor} className="animate-float-delayed" />
        <rect x="77" y="77" width="8" height="8" rx="2" fill={accentColor} className="animate-float" />
      </svg>
    </div>
  );
};

export default Logo;
