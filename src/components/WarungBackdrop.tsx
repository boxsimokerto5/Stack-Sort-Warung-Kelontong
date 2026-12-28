import React from 'react';

/**
 * Cozy illustrated interior warung backdrop behind the counter:
 * glass-door chiller fridge on the left, framed print in center wall,
 * hanging snack/coffee sachet strips on the right, and red/green plastic baskets.
 */
export const WarungBackdrop: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* Warm cream painted plaster wall */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #E8D2A9 0%, #F5E5C5 34%, #EAD4AF 100%)',
        }}
      />

      {/* Left vertical wood post */}
      <div className="absolute top-0 bottom-0 left-0 w-2 bg-[#A67042] border-r border-[#5C3419]/40" />
      {/* Right vertical wood post */}
      <div className="absolute top-0 bottom-0 right-0 w-2 bg-[#A67042] border-l border-[#5C3419]/40" />

      {/* Center framed painting */}
      <svg
        viewBox="0 0 60 44"
        className="absolute left-[38%] top-2 w-14 h-10 opacity-65"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="56" height="40" rx="2" fill="#FFF7E2" stroke="#9E6334" strokeWidth="3.5" />
        <rect x="8" y="8" width="44" height="28" fill="#B7D9CF" />
        <path d="M8 29 Q22 18 34 27 Q44 20 52 28 L52 36 L8 36 Z" fill="#8BB883" />
        <circle cx="40" cy="16" r="4.5" fill="#FDE68A" />
      </svg>

      {/* Left: Glass mini chiller fridge */}
      <svg
        viewBox="0 0 58 98"
        className="absolute left-1 bottom-0 w-12 h-[82px] opacity-95"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="52" height="92" rx="4" fill="#6D9DC5" stroke="#472A15" strokeWidth="2.5" />
        <rect x="8" y="10" width="42" height="74" rx="2" fill="#D5ECF8" stroke="#472A15" strokeWidth="1.6" />
        {/* Shelves & mini drink bottles */}
        <line x1="8" y1="30" x2="50" y2="30" stroke="#7A9CB5" strokeWidth="2" />
        <line x1="8" y1="52" x2="50" y2="52" stroke="#7A9CB5" strokeWidth="2" />
        <line x1="8" y1="70" x2="50" y2="70" stroke="#7A9CB5" strokeWidth="2" />
        <rect x="13" y="17" width="6" height="12" rx="2" fill="#E05252" opacity="0.8" />
        <rect x="22" y="17" width="6" height="12" rx="2" fill="#4BA356" opacity="0.8" />
        <rect x="31" y="17" width="6" height="12" rx="2" fill="#F2B84B" opacity="0.8" />
        <rect x="40" y="17" width="6" height="12" rx="2" fill="#4B89DC" opacity="0.8" />
        <rect x="14" y="38" width="7" height="13" rx="2" fill="#5DA9E9" opacity="0.8" />
        <rect x="25" y="39" width="7" height="12" rx="2" fill="#F29F3D" opacity="0.8" />
        <rect x="36" y="38" width="7" height="13" rx="2" fill="#E05252" opacity="0.8" />
        <rect x="13" y="59" width="14" height="9" rx="2" fill="#F5DE93" stroke="#8C6B32" strokeWidth="1" />
        <rect x="31" y="59" width="14" height="9" rx="2" fill="#F0B5A5" stroke="#8C5345" strokeWidth="1" />
        {/* Glass reflection */}
        <path d="M12 14 L26 80 L33 80 L19 14 Z" fill="#FFFFFF" opacity="0.22" />
      </svg>

      {/* Right: Hanging sachet strips */}
      <svg
        viewBox="0 0 54 96"
        className="absolute right-1.5 top-0 w-12 h-[78px] opacity-95"
        aria-hidden="true"
      >
        <line x1="16" y1="0" x2="16" y2="82" stroke="#472A15" strokeWidth="1.8" />
        <line x1="36" y1="0" x2="36" y2="76" stroke="#472A15" strokeWidth="1.8" />
        {/* Strip 1 */}
        {[8, 25, 42, 59].map((y, idx) => (
          <rect
            key={`s1-${y}`}
            x="6"
            y={y}
            width="20"
            height="14"
            rx="2"
            fill={idx % 2 === 0 ? '#E85349' : '#4E8F5B'}
            stroke="#472A15"
            strokeWidth="1.6"
          />
        ))}
        {/* Strip 2 */}
        {[12, 29, 46].map((y, idx) => (
          <rect
            key={`s2-${y}`}
            x="27"
            y={y}
            width="20"
            height="14"
            rx="2"
            fill={idx % 2 === 0 ? '#F2B944' : '#3C85C4'}
            stroke="#472A15"
            strokeWidth="1.6"
          />
        ))}
      </svg>

      {/* Tiny green & red plastic baskets sitting on right edge of counter */}
      <svg
        viewBox="0 0 82 28"
        className="absolute right-1 bottom-[1px] w-16 h-6 opacity-95"
        aria-hidden="true"
      >
        <polygon points="4,10 38,10 35,26 7,26" fill="#439E5C" stroke="#472A15" strokeWidth="2" strokeLinejoin="round" />
        <line x1="10" y1="15" x2="32" y2="15" stroke="#2D6E3E" strokeWidth="1.5" />
        <line x1="12" y1="20" x2="30" y2="20" stroke="#2D6E3E" strokeWidth="1.5" />
        <polygon points="44,10 78,10 75,26 47,26" fill="#D9534F" stroke="#472A15" strokeWidth="2" strokeLinejoin="round" />
        <rect x="52" y="3" width="6" height="8" rx="1.5" fill="#F2B944" stroke="#472A15" strokeWidth="1.2" />
        <rect x="61" y="2" width="6" height="9" rx="1.5" fill="#4B89DC" stroke="#472A15" strokeWidth="1.2" />
      </svg>
    </div>
  );
};
