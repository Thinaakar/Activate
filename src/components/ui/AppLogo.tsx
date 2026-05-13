'use client';

import React from 'react';
import AppIcon from './AppIcon';
import AppImage from './AppImage';

interface AppLogoProps {
  src?: string;
  text?: string;
  iconName?: string;
  size?: number;
  className?: string;
  onClick?: () => void;
}

function AppLogo({
  src,
  text,
  iconName = 'Squares2X2Icon',
  size = 64,
  className = '',
  onClick,
}: AppLogoProps) {
  return (
    <div
      className={`flex items-center gap-2 ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity duration-200' : ''} ${className}`}
      onClick={onClick}
    >
      {src ? (
        <AppImage src={src} alt="" width={size} height={size} className="flex-shrink-0 rounded-md" />
      ) : (
        <AppIcon name={iconName} size={size} className="flex-shrink-0 text-accent" />
      )}

      {text && <span className="text-xl font-bold tracking-tight">{text}</span>}
    </div>
  );
}

export default AppLogo;
