import React from 'react';

interface PackingBoxProps {
  boxesSold: number;
  targetBoxes: number;
  isPulsing: boolean;
}

/**
 * Illustrated corrugated cardboard packing box inside the dedicated shelf bay,
 * matching the mockup's glowing golden "+150" box aesthetic.
 */
export const PackingBox: React.FC<PackingBoxProps> = ({
  boxesSold,
  targetBoxes,
  isPulsing,
}) => {
  const pct = Math.min(100, Math.round((boxesSold / Math.max(1, targetBoxes)) * 100));

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-between pt-1 pb-1 px-1 select-none ${
        isPulsing ? 'animate-box-bounce' : ''
      }`}
    >
      {/* Subtle golden glow burst when packing completes */}
      {isPulsing && (
        <div
          className="absolute inset-0 pointer-events-none rounded-md"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(255, 224, 102, 0.85) 0%, rgba(255, 196, 61, 0.35) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Progress readout neatly tucked inside the top of the bay */}
      <div className="relative z-10 text-center leading-none shrink-0 bg-[#472A15]/60 rounded px-1.5 py-[1px]">
        <span className="text-[10px] font-extrabold tracking-tight tabular-nums text-[#FFF8E7]">
          {boxesSold}/{targetBoxes}
        </span>
      </div>

      {/* Cardboard Box SVG */}
      <div className="relative z-10 w-[82%] max-w-[74px] flex-1 min-h-0 flex items-end justify-center">
        <svg
          viewBox="0 0 88 74"
          className="w-full h-auto max-h-full overflow-visible"
          aria-label={`Kardus terjual ${boxesSold} dari ${targetBoxes}`}
        >
          {/* Warm glow peeking out of open flaps */}
          <ellipse
            cx="44"
            cy="24"
            rx="23"
            ry="10"
            fill={isPulsing ? '#FFF3A1' : '#FDE68A'}
            opacity={isPulsing ? 0.95 : 0.45}
          />
          {/* Ground shadow */}
          <ellipse cx="44" cy="68" rx="31" ry="4.5" fill="#472A15" opacity="0.28" />

          {/* Back inner flap */}
          <polygon
            points="19,26 44,18 69,26 44,35"
            fill="#9E6E42"
            stroke="#472A15"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Front left face */}
          <polygon
            points="19,27 44,36 44,67 19,58"
            fill="#DFB684"
            stroke="#472A15"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Front right face */}
          <polygon
            points="69,27 44,36 44,67 69,58"
            fill="#C79862"
            stroke="#472A15"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Packing tape accent */}
          <polygon
            points="29,31 35,33 35,44 29,42"
            fill="#F7E5C4"
            opacity="0.7"
          />

          {/* Shipping barcode mark on right side */}
          <rect
            x="50"
            y="46"
            width="11"
            height="9"
            rx="1"
            transform="skewY(-18) translate(0,18)"
            fill="#FFF8E7"
            stroke="#472A15"
            strokeWidth="1.2"
            opacity="0.9"
          />

          {/* Open left flap */}
          <polygon
            points="19,27 44,36 33,44 7,34"
            fill="#EAC697"
            stroke="#472A15"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Open right flap */}
          <polygon
            points="69,27 44,36 55,44 81,34"
            fill="#D6A975"
            stroke="#472A15"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Sparkle stars during pack */}
          {isPulsing && (
            <>
              <path d="M22 14 L24 9 L26 14 L31 16 L26 18 L24 23 L22 18 L17 16 Z" fill="#FFF7A8" stroke="#D97706" strokeWidth="1" />
              <path d="M64 12 L65.5 8 L67 12 L71 13.5 L67 15 L65.5 19 L64 15 L60 13.5 Z" fill="#FFF7A8" stroke="#D97706" strokeWidth="1" />
            </>
          )}
        </svg>

        {/* Printed GECCKO GAME box stamp */}
        <img
          src="/assets/aistudio/1798442280631_317b8e9d.png"
          alt="GECCKO GAME"
          draggable={false}
          className="absolute left-[20%] bottom-[13%] w-[32%] h-auto object-contain pointer-events-none select-none opacity-95 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
          style={{ transform: 'skewY(18deg)' }}
        />
      </div>

      {/* Tiny clean progress bar underneath */}
      <div className="relative z-10 w-[80%] h-1.5 rounded-full bg-[#472A15]/45 overflow-hidden mt-0.5">
        <div
          className="h-full bg-[#F5B727] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
