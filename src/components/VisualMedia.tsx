import React, { useState } from 'react';
import { SceneKey } from '../types';

export function SGMonogram({ size = 36 }: { size?: number }) {
  const gradId = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#${gradId})`} />
      <path
        d="M19.5 16.5C17 16.5 15 18 15 20.2C15 22.5 17.2 23.4 19.6 24C22 24.6 23.5 25.5 23.5 27.6C23.5 29.8 21.6 31.5 18.8 31.5C16.6 31.5 15 30.5 14 29.2"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M33.5 19.5C32.4 17.7 30.5 16.5 28.2 16.5C24.8 16.5 22.5 19.3 22.5 24C22.5 28.7 24.8 31.5 28.2 31.5C31.2 31.5 33.5 29.5 33.5 26.5V24.5H28.8"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SmartAvatarProps {
  src?: string;
  name: string;
  sizeClass?: string;
  online?: boolean;
  ringClass?: string;
}

export function SmartAvatar({
  src,
  name,
  sizeClass = 'w-10 h-10',
  online,
  ringClass = '',
}: SmartAvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`relative shrink-0 ${sizeClass}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full rounded-full object-cover ${ringClass}`}
        />
      ) : (
        <div
          aria-label={name}
          className={`w-full h-full rounded-full bg-gradient-to-br from-primary-solid to-secondary-accent flex items-center justify-center font-headline font-semibold text-white text-sm ${ringClass}`}
        >
          {initials}
        </div>
      )}
      {online && (
        <span
          title="Online"
          className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-card-bg"
        />
      )}
    </div>
  );
}

interface SmartImageProps {
  src?: string;
  sceneKey?: SceneKey;
  alt: string;
  className?: string;
}

export function SmartImage({ src, sceneKey = 'riverside', alt, className = '' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return <SceneArtwork sceneKey={sceneKey} label={alt} className={className} />;
}

export function SceneArtwork({
  sceneKey,
  label,
  className = '',
}: {
  sceneKey: SceneKey;
  label?: string;
  className?: string;
}) {
  const configs: Record<
    SceneKey,
    { bg: string; orb1: string; orb2: string; accent: string; subtitle: string }
  > = {
    riverside: {
      bg: 'from-[#0E172E] via-[#1B1F44] to-[#0B1120]',
      orb1: '#8B5CF6',
      orb2: '#3B82F6',
      accent: '#A78BFA',
      subtitle: 'Sahwajpur Riverside Ghat',
    },
    chai_night: {
      bg: 'from-[#1B122A] via-[#261838] to-[#0E111D]',
      orb1: '#F59E0B',
      orb2: '#8B5CF6',
      accent: '#FBBF24',
      subtitle: 'Late Night Chai Adda',
    },
    cricket_stadium: {
      bg: 'from-[#0B1E28] via-[#13294B] to-[#090F1D]',
      orb1: '#22C55E',
      orb2: '#3B82F6',
      accent: '#60A5FA',
      subtitle: 'Sahwajpur Premier Turf',
    },
    lantern_fest: {
      bg: 'from-[#1F122B] via-[#341642] to-[#0C101E]',
      orb1: '#F59E0B',
      orb2: '#EC4899',
      accent: '#FDE68A',
      subtitle: 'Winter Lantern Festival',
    },
    monsoon_jam: {
      bg: 'from-[#0E1A2E] via-[#1A2342] to-[#080B14]',
      orb1: '#3B82F6',
      orb2: '#8B5CF6',
      accent: '#93C5FD',
      subtitle: 'Acoustic Terrace Jam',
    },
    sahwajpur_dawn: {
      bg: 'from-[#181632] via-[#2A1E4D] to-[#0D1323]',
      orb1: '#A78BFA',
      orb2: '#3B82F6',
      accent: '#C4B5FD',
      subtitle: 'Morning Walk Memories',
    },
  };

  const c = configs[sceneKey] || configs.riverside;

  return (
    <div
      role="img"
      aria-label={label || c.subtitle}
      className={`relative overflow-hidden bg-gradient-to-br ${c.bg} flex items-end p-4 select-none ${className}`}
    >
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-90 pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`g1-${sceneKey}`} cx="72%" cy="28%" r="55%">
            <stop offset="0%" stopColor={c.orb1} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c.orb1} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`g2-${sceneKey}`} cx="22%" cy="75%" r="55%">
            <stop offset="0%" stopColor={c.orb2} stopOpacity="0.45" />
            <stop offset="100%" stopColor={c.orb2} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#g1-${sceneKey})`} />
        <rect width="400" height="240" fill={`url(#g2-${sceneKey})`} />
        {sceneKey === 'riverside' && (
          <>
            <path d="M0 168 Q110 152 210 166 T400 162 L400 240 L0 240 Z" fill="#080B14" fillOpacity="0.55" />
            <circle cx="300" cy="64" r="24" fill={c.accent} fillOpacity="0.25" />
            <line x1="40" y1="184" x2="180" y2="184" stroke={c.accent} strokeOpacity="0.35" strokeWidth="2" />
            <line x1="220" y1="196" x2="350" y2="196" stroke={c.orb2} strokeOpacity="0.3" strokeWidth="2" />
          </>
        )}
        {sceneKey === 'chai_night' && (
          <>
            <circle cx="290" cy="70" r="32" fill={c.orb1} fillOpacity="0.22" />
            <path d="M150 155 h100 l-10 42 h-80 z" fill="#151B2B" stroke={c.accent} strokeOpacity="0.45" strokeWidth="2" />
            <path d="M185 110 q8 -16 0 -30 M210 112 q-8 -18 2 -32" stroke={c.accent} strokeOpacity="0.45" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )}
        {sceneKey === 'cricket_stadium' && (
          <>
            <ellipse cx="200" cy="185" rx="165" ry="38" fill="#14532D" fillOpacity="0.45" stroke={c.orb1} strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x="65" y="45" width="4" height="75" fill={c.accent} fillOpacity="0.4" />
            <rect x="330" y="45" width="4" height="75" fill={c.accent} fillOpacity="0.4" />
            <circle cx="67" cy="45" r="10" fill="#FFFFFF" fillOpacity="0.3" />
            <circle cx="332" cy="45" r="10" fill="#FFFFFF" fillOpacity="0.3" />
          </>
        )}
        {sceneKey === 'lantern_fest' && (
          <>
            <circle cx="110" cy="75" r="14" fill={c.orb1} fillOpacity="0.5" />
            <circle cx="215" cy="52" r="18" fill={c.accent} fillOpacity="0.45" />
            <circle cx="305" cy="88" r="12" fill={c.orb2} fillOpacity="0.5" />
            <circle cx="165" cy="120" r="9" fill={c.orb1} fillOpacity="0.4" />
            <path d="M0 185 Q200 155 400 185 L400 240 L0 240 Z" fill="#080B14" fillOpacity="0.6" />
          </>
        )}
        {sceneKey === 'monsoon_jam' && (
          <>
            <path d="M20 140 Q100 80 180 140 T340 130" stroke={c.accent} strokeOpacity="0.45" strokeWidth="2.5" fill="none" />
            <path d="M40 160 Q120 105 200 160 T370 150" stroke={c.orb2} strokeOpacity="0.35" strokeWidth="2" fill="none" />
            <circle cx="275" cy="80" r="28" fill={c.orb2} fillOpacity="0.22" />
          </>
        )}
        {sceneKey === 'sahwajpur_dawn' && (
          <>
            <path d="M0 165 L95 120 L185 158 L280 112 L400 165 L400 240 L0 240 Z" fill="#080B14" fillOpacity="0.55" />
            <circle cx="200" cy="90" r="34" fill={c.accent} fillOpacity="0.24" />
          </>
        )}
      </svg>
      <div className="relative z-10 w-full flex items-end justify-between gap-2">
        <span className="font-mono text-[11px] text-white/80 tracking-wide bg-main-bg/60 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10 truncate">
          {c.subtitle}
        </span>
      </div>
    </div>
  );
}
