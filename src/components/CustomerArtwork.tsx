import React from 'react';
import { CustomerArchetype, CustomerMood } from '../game/types';

interface CustomerArtworkProps {
  archetype: CustomerArchetype;
  mood: CustomerMood;
  className?: string;
}

/**
 * Friendly hand-inked Indonesian warung customers matching the warm storybook mockup.
 */
export const CustomerArtwork: React.FC<CustomerArtworkProps> = ({
  archetype,
  mood,
  className = 'w-16 h-16',
}) => {
  const isHappy = mood === 'happy' || mood === 'leaving';

  const Eyes = ({ cxLeft = 26, cxRight = 38, cy = 28 }: { cxLeft?: number; cxRight?: number; cy?: number }) =>
    isHappy ? (
      <>
        <path
          d={`M${cxLeft - 3} ${cy} Q${cxLeft} ${cy - 4} ${cxLeft + 3} ${cy}`}
          fill="none"
          stroke="#472A15"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d={`M${cxRight - 3} ${cy} Q${cxRight} ${cy - 4} ${cxRight + 3} ${cy}`}
          fill="none"
          stroke="#472A15"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </>
    ) : (
      <>
        <circle cx={cxLeft} cy={cy} r="2.1" fill="#472A15" />
        <circle cx={cxRight} cy={cy} r="2.1" fill="#472A15" />
      </>
    );

  const Mouth = ({ cy = 34.5 }: { cy?: number }) =>
    isHappy ? (
      <path
        d={`M27 ${cy} Q32 ${cy + 6} 37 ${cy} Z`}
        fill="#E56B6F"
        stroke="#472A15"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d={`M28 ${cy} Q32 ${cy + 3.5} 36 ${cy}`}
        fill="none"
        stroke="#472A15"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    );

  switch (archetype) {
    case 'ibu_ani':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Bob hair behind */}
          <path
            d="M17 24 Q17 10 32 10 Q47 10 47 24 L48 39 Q46 43 41 42 L23 42 Q18 43 16 39 Z"
            fill="#563626"
            stroke="#472A15"
            strokeWidth="2.2"
          />
          {/* Body / apron */}
          <path
            d="M16 62 Q17 44 32 44 Q47 44 48 62 Z"
            fill="#E06D4C"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          <rect x="24" y="45" width="16" height="17" fill="#FDE68A" stroke="#472A15" strokeWidth="1.8" />
          {/* Neck & Head */}
          <rect x="28" y="38" width="8" height="8" rx="3" fill="#F5C9A3" stroke="#472A15" strokeWidth="1.8" />
          <circle cx="32" cy="27" r="13.5" fill="#F9D2B0" stroke="#472A15" strokeWidth="2.2" />
          {/* Side bangs */}
          <path
            d="M18.5 25 Q24 17 31 19 Q39 14 45.5 25 Q45 12 32 12 Q19 12 18.5 25 Z"
            fill="#563626"
            stroke="#472A15"
            strokeWidth="1.8"
          />
          {/* Blush */}
          <circle cx="22.5" cy="31.5" r="2.6" fill="#F08A7B" opacity="0.45" />
          <circle cx="41.5" cy="31.5" r="2.6" fill="#F08A7B" opacity="0.45" />
          <Eyes cy={27.5} />
          <Mouth cy={33.5} />
          {/* Little shopping notepad */}
          <rect
            x="38"
            y="47"
            width="13"
            height="15"
            rx="1.5"
            transform="rotate(-8 44 54)"
            fill="#FFFDF5"
            stroke="#472A15"
            strokeWidth="1.7"
          />
          <path d="M41 51 L48 50 M41.5 54.5 L48.5 53.5 M42 58 L46 57.5" stroke="#8C6D53" strokeWidth="1.2" />
        </svg>
      );

    case 'pak_budi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Shirt body */}
          <path
            d="M15 62 Q16 44 32 44 Q48 44 49 62 Z"
            fill="#9B8E60"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          <path d="M27 44 L32 51 L37 44" fill="#B5A777" stroke="#472A15" strokeWidth="1.6" />
          <line x1="32" y1="51" x2="32" y2="62" stroke="#472A15" strokeWidth="1.4" />
          {/* Ears */}
          <circle cx="17.5" cy="27.5" r="3.4" fill="#ECC09B" stroke="#472A15" strokeWidth="1.9" />
          <circle cx="46.5" cy="27.5" r="3.4" fill="#ECC09B" stroke="#472A15" strokeWidth="1.9" />
          {/* Neck & friendly bald head */}
          <rect x="27.5" y="39" width="9" height="8" rx="3" fill="#ECC09B" stroke="#472A15" strokeWidth="1.8" />
          <circle cx="32" cy="26.5" r="14" fill="#F6CAA6" stroke="#472A15" strokeWidth="2.2" />
          {/* White side hair tufts */}
          <path
            d="M17.5 26 Q15.5 20 20 18 Q21 22 19.5 26 Z"
            fill="#EAE6DF"
            stroke="#472A15"
            strokeWidth="1.6"
          />
          <path
            d="M46.5 26 Q48.5 20 44 18 Q43 22 44.5 26 Z"
            fill="#EAE6DF"
            stroke="#472A15"
            strokeWidth="1.6"
          />
          {/* Bushy eyebrows */}
          <path d="M23 23.5 Q26 21.8 29 23.5" fill="none" stroke="#DFDBD2" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M35 23.5 Q38 21.8 41 23.5" fill="none" stroke="#DFDBD2" strokeWidth="2.2" strokeLinecap="round" />
          <Eyes cy={27} />
          {/* Cute white mustache */}
          <path
            d="M25 33 Q28.5 31 32 33 Q35.5 31 39 33 Q36 35.5 32 34.5 Q28 35.5 25 33 Z"
            fill="#ECEAE4"
            stroke="#472A15"
            strokeWidth="1.4"
          />
          <Mouth cy={35.8} />
          <circle cx="22.5" cy="31" r="2.2" fill="#E89284" opacity="0.35" />
          <circle cx="41.5" cy="31" r="2.2" fill="#E89284" opacity="0.35" />
        </svg>
      );

    case 'mbak_sari':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Hijab drape */}
          <path
            d="M13 62 Q12 40 20 28 Q20 10 32 10 Q44 10 44 28 Q52 40 51 62 Z"
            fill="#4B9DA6"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          {/* Inner face circle */}
          <ellipse cx="32" cy="27.5" rx="11.5" ry="12.5" fill="#F6CCA8" stroke="#472A15" strokeWidth="2" />
          {/* Hijab chin fold */}
          <path
            d="M20 35 Q32 45 44 35"
            fill="none"
            stroke="#2E6F78"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Small floral pin */}
          <circle cx="24" cy="40" r="2.2" fill="#FDE047" stroke="#472A15" strokeWidth="1.2" />
          <circle cx="23.5" cy="31" r="2.3" fill="#F08A7B" opacity="0.4" />
          <circle cx="40.5" cy="31" r="2.3" fill="#F08A7B" opacity="0.4" />
          <Eyes cxLeft={27} cxRight={37} cy={27} />
          <Mouth cy={33} />
        </svg>
      );

    case 'mas_raka':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Body */}
          <path
            d="M15 62 Q17 44 32 44 Q47 44 49 62 Z"
            fill="#E09F3E"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          {/* Jacket collar */}
          <path d="M25 44 L32 52 L39 44" fill="#FFF3D4" stroke="#472A15" strokeWidth="1.6" />
          <rect x="28" y="38" width="8" height="8" rx="3" fill="#E8B890" stroke="#472A15" strokeWidth="1.8" />
          {/* Head */}
          <circle cx="32" cy="27" r="13.5" fill="#F2C39C" stroke="#472A15" strokeWidth="2.2" />
          {/* Spiky casual hair */}
          <path
            d="M18 25 Q18 11 32 10 Q46 11 46 25 Q42 18 35 19 Q31 15 26 20 Q21 18 18 25 Z"
            fill="#3B2518"
            stroke="#472A15"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <Eyes cy={27.5} />
          <Mouth cy={33.5} />
        </svg>
      );

    case 'dek_tio':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Cute red tee */}
          <path
            d="M17 62 Q19 46 32 46 Q45 46 47 62 Z"
            fill="#3A86C8"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          <path d="M26 46 Q32 51 38 46" fill="#FFFFFF" stroke="#472A15" strokeWidth="1.5" />
          <rect x="28.5" y="40" width="7" height="7" rx="3" fill="#F7CFA8" stroke="#472A15" strokeWidth="1.7" />
          {/* Bigger cheerful kid head */}
          <circle cx="32" cy="28.5" r="14" fill="#F9D5B4" stroke="#472A15" strokeWidth="2.2" />
          {/* Baseball cap */}
          <path
            d="M18 23 Q19 10 32 10 Q45 10 46 23 Z"
            fill="#D9483B"
            stroke="#472A15"
            strokeWidth="2.1"
          />
          <path
            d="M18 22 L48 22 Q50 23.5 47 25 L18 25 Z"
            fill="#B83227"
            stroke="#472A15"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="33" r="2.5" fill="#F08A7B" opacity="0.45" />
          <circle cx="41" cy="33" r="2.5" fill="#F08A7B" opacity="0.45" />
          <Eyes cy={29.5} />
          <Mouth cy={35} />
        </svg>
      );
  }
};
