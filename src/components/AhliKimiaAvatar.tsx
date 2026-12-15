import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { ASSETS, LEARNING_CONFIG } from '../data/learningConfig';

interface AhliKimiaAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AhliKimiaAvatar: React.FC<AhliKimiaAvatarProps> = ({ size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }[size];

  if (imgError) {
    return (
      <div
        className={`${sizeClasses} rounded-full bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 shrink-0 ${className}`}
        aria-label={LEARNING_CONFIG.mascotName}
      >
        <FlaskConical className="w-1/2 h-1/2" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses} rounded-full overflow-hidden border-2 border-amber-400 bg-slate-100 shrink-0 shadow-sm ${className}`}
    >
      <img
        src={ASSETS.ahliKimiaPhoto}
        alt={`Ikon ${LEARNING_CONFIG.mascotName} — ${LEARNING_CONFIG.school}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-[64%_31%] scale-125"
      />
    </div>
  );
};
