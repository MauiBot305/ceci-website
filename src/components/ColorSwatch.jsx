
import React from 'react';
import { Check } from 'lucide-react';

const colorMap = {
  'Aqua': '#7FDAD3',
  'Deep Aqua': '#2AAFA8',
  'Pastel Pink': '#F6C6CF',
  'Ivory': '#FBF7F2',
  'Clear': '#FFFFFF',
  'Aqua Tinted': '#7FDAD3',
  'Natural': '#D4C5B0',
  'Pearl White': '#F8F6F0',
  'Black Pearl': '#2C2C2C',
  'Silver': '#C0C0C0',
  'Gold': '#FFD700',
  'White Pearl': '#FAF9F6',
  'Turquoise': '#40E0D0',
  'Rose Quartz': '#F6C6CF',
};

const ColorSwatch = ({ color, selected, onClick, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const bgColor = colorMap[color] || '#E9E2DA';

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]} rounded-full border-2 transition-all relative
        ${selected ? 'border-cece-deep-aqua ring-2 ring-cece-aqua ring-opacity-50' : 'border-cece-border hover:border-cece-aqua'}
      `}
      style={{ backgroundColor: bgColor }}
      title={color}
    >
      {selected && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Check className="w-4 h-4 text-white drop-shadow-md" strokeWidth={3} />
        </div>
      )}
    </button>
  );
};

export default ColorSwatch;
