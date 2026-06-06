import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  cornerShape?: 'circle' | 'square' | 'rotated-square' | 'none';
  cornerColor?: 'red' | 'blue' | 'yellow' | 'black';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  cornerShape = 'circle',
  cornerColor = 'red',
  hoverEffect = true,
  className = '',
  ...props
}) => {
  const baseClasses = "bg-white border-4 border-bauhaus-black shadow-hard-lg p-6 rounded-none relative";
  const hoverClass = hoverEffect ? "hover:-translate-y-1 transition-transform duration-200" : "";

  // Render top right shape
  const renderCornerShape = () => {
    if (cornerShape === 'none') return null;

    const colorMap = {
      red: 'bg-bauhaus-red',
      blue: 'bg-bauhaus-blue',
      yellow: 'bg-bauhaus-yellow',
      black: 'bg-bauhaus-black',
    };

    const shapeClasses = {
      circle: 'rounded-full',
      square: 'rounded-none',
      'rotated-square': 'rounded-none rotate-45',
    };

    const bgColor = colorMap[cornerColor] || 'bg-bauhaus-red';
    const shape = shapeClasses[cornerShape] || 'rounded-full';

    return (
      <div 
        className={`absolute top-3 right-3 w-3.5 h-3.5 border border-bauhaus-black ${bgColor} ${shape}`}
        aria-hidden="true"
      />
    );
  };

  return (
    <div className={`${baseClasses} ${hoverClass} ${className}`} {...props}>
      {renderCornerShape()}
      {children}
    </div>
  );
};
