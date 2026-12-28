import React from 'react';
import { SkuId } from '../game/types';

interface ItemArtworkProps {
  sku: SkuId;
  className?: string;
}

/**
 * Hand-inked cozy cartoon illustrations for Indonesian warung kelontong SKUs.
 * Designed with thick warm-brown outlines (#472A15) and bold silhouettes so
 * items remain effortlessly readable even on small mobile screens.
 */
export const ItemArtwork: React.FC<ItemArtworkProps> = ({
  sku,
  className = 'w-full h-full',
}) => {
  switch (sku) {
    case 'mie_merah':
      return (
        <svg viewBox="5 7 54 53" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mieRedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E63932" />
              <stop offset="100%" stopColor="#B8211C" />
            </linearGradient>
          </defs>
          {/* Soft drop shadow */}
          <ellipse cx="32" cy="57" rx="22" ry="3.5" fill="#472A15" opacity="0.22" />
          {/* Crinkled packet body */}
          <path
            d="M11 10 L53 10 Q56 10 56 13 L56 51 Q56 54 53 54 L11 54 Q8 54 8 51 L8 13 Q8 10 11 10 Z"
            fill="url(#mieRedGrad)"
            stroke="#472A15"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Top & bottom seal crimps */}
          <path
            d="M8 14 L56 14 M8 50 L56 50"
            stroke="#8B1814"
            strokeWidth="1.8"
          />
          {/* Green & gold accent ribbon */}
          <path
            d="M9.5 34 Q32 29 54.5 34 L54.5 48 L9.5 48 Z"
            fill="#F4C03E"
          />
          <path
            d="M9.5 32 Q32 27 54.5 32 L54.5 36 Q32 31 9.5 36 Z"
            fill="#2E8B4B"
          />
          {/* Specular gloss streak */}
          <path
            d="M14 17 Q17 28 14 45"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.32"
            fill="none"
          />
          {/* Bold MIE label */}
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="14.5"
            fill="#FFFDF5"
            stroke="#472A15"
            strokeWidth="0.9"
            paintOrder="stroke"
          >
            MIE
          </text>
          {/* Noodle bowl illustration */}
          <circle cx="38" cy="41.5" r="8.5" fill="#FFF7E2" stroke="#472A15" strokeWidth="1.8" />
          <path d="M31.5 40.5 Q35 37 38 40.5 Q41 37 44.5 40.5" fill="none" stroke="#E08E1E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 43.5 Q36 41 40 43.5 Q42.5 42 44 43.5" fill="none" stroke="#F5B727" strokeWidth="2" strokeLinecap="round" />
          {/* Cute fried egg garnish */}
          <circle cx="35.5" cy="39.5" r="2.6" fill="#FFFFFF" stroke="#472A15" strokeWidth="0.8" />
          <circle cx="35.5" cy="39.5" r="1.2" fill="#F59F00" />
          {/* Spicy chili dot */}
          <circle cx="19" cy="41.5" r="2.2" fill="#D62828" stroke="#472A15" strokeWidth="1" />
          <circle cx="24" cy="43" r="1.6" fill="#2E8B4B" />
        </svg>
      );

    case 'mie_kuning':
      return (
        <svg viewBox="5 7 54 53" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="mieYellowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD447" />
              <stop offset="100%" stopColor="#E69E14" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="22" ry="3.5" fill="#472A15" opacity="0.22" />
          <path
            d="M11 10 L53 10 Q56 10 56 13 L56 51 Q56 54 53 54 L11 54 Q8 54 8 51 L8 13 Q8 10 11 10 Z"
            fill="url(#mieYellowGrad)"
            stroke="#472A15"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M8 14 L56 14 M8 50 L56 50" stroke="#B37408" strokeWidth="1.8" />
          <path
            d="M9.5 34 Q32 29 54.5 34 L54.5 48 L9.5 48 Z"
            fill="#FFF3C7"
          />
          <path
            d="M9.5 32 Q32 27 54.5 32 L54.5 36 Q32 31 9.5 36 Z"
            fill="#D95328"
          />
          <path
            d="M14 17 Q17 28 14 45"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
            fill="none"
          />
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="14.5"
            fill="#C92A2A"
            stroke="#FFFDF5"
            strokeWidth="1.2"
            paintOrder="stroke"
          >
            MIE
          </text>
          {/* Soup bowl */}
          <circle cx="38" cy="41.5" r="8.5" fill="#E87D20" stroke="#472A15" strokeWidth="1.8" />
          <circle cx="38" cy="41.5" r="6.3" fill="#FFD166" />
          <path d="M33 41 Q38 38 43 41" fill="none" stroke="#B55B10" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="35.5" cy="40" r="1.4" fill="#2E8B4B" />
          <circle cx="40.5" cy="43" r="1.3" fill="#D62828" />
          {/* Lime leaf accent */}
          <path d="M16 42 Q20 37 25 41 Q21 46 16 42 Z" fill="#419D4B" stroke="#472A15" strokeWidth="1" />
        </svg>
      );

    case 'kopi_cokelat':
      return (
        <svg viewBox="9 5 46 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="kopiBrownGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#85512B" />
              <stop offset="100%" stopColor="#563118" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="58" rx="18" ry="3" fill="#472A15" opacity="0.22" />
          {/* Tall sachet packet */}
          <rect
            x="12"
            y="8"
            width="40"
            height="48"
            rx="4"
            fill="url(#kopiBrownGrad)"
            stroke="#472A15"
            strokeWidth="2.6"
          />
          {/* Top tear notch */}
          <path d="M12 13 L52 13 M12 51 L52 51" stroke="#3F210E" strokeWidth="1.6" />
          <path
            d="M17 16 L17 47"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.2"
          />
          {/* Gold band */}
          <rect x="13.5" y="15" width="37" height="14" fill="#6F4121" />
          <text
            x="32"
            y="26.5"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="12"
            fill="#FFF3D4"
            letterSpacing="0.4"
          >
            KOPI
          </text>
          {/* Warm saucer & white cup */}
          <ellipse cx="32" cy="45.5" rx="12" ry="3.2" fill="#EBD5B3" stroke="#472A15" strokeWidth="1.6" />
          <path
            d="M24 34 L40 34 L38.5 43.5 Q38 45.5 32 45.5 Q26 45.5 25.5 43.5 Z"
            fill="#FFFDF7"
            stroke="#472A15"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Handle */}
          <path
            d="M39.5 36.5 Q44 36.5 43.5 40 Q43 42.5 39 42"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="2.5"
          />
          <path
            d="M39.5 36.5 Q44 36.5 43.5 40 Q43 42.5 39 42"
            fill="none"
            stroke="#472A15"
            strokeWidth="1.6"
          />
          {/* Coffee surface */}
          <ellipse cx="32" cy="34.8" rx="6.6" ry="2" fill="#4E2A14" />
          {/* Steam wisps */}
          <path d="M29 31 Q28 29 30 28" fill="none" stroke="#FFF4DC" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
          <path d="M34 31 Q35.5 29 34 27.5" fill="none" stroke="#FFF4DC" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'kopi_hijau':
      return (
        <svg viewBox="9 5 46 56" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="kopiGreenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B9C5C" />
              <stop offset="100%" stopColor="#22683B" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="58" rx="18" ry="3" fill="#472A15" opacity="0.22" />
          <rect
            x="12"
            y="8"
            width="40"
            height="48"
            rx="4"
            fill="url(#kopiGreenGrad)"
            stroke="#472A15"
            strokeWidth="2.6"
          />
          <path d="M12 13 L52 13 M12 51 L52 51" stroke="#184C2B" strokeWidth="1.6" />
          <path
            d="M17 16 L17 47"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.22"
          />
          <rect x="13.5" y="15" width="37" height="14" fill="#2E7D49" />
          <text
            x="32"
            y="26.5"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="12"
            fill="#FFFDF5"
            letterSpacing="0.4"
          >
            KOPI
          </text>
          <ellipse cx="32" cy="45.5" rx="12" ry="3.2" fill="#E3F2D9" stroke="#472A15" strokeWidth="1.6" />
          <path
            d="M24 34 L40 34 L38.5 43.5 Q38 45.5 32 45.5 Q26 45.5 25.5 43.5 Z"
            fill="#FFFDF7"
            stroke="#472A15"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M39.5 36.5 Q44 36.5 43.5 40 Q43 42.5 39 42"
            fill="none"
            stroke="#472A15"
            strokeWidth="1.8"
          />
          <ellipse cx="32" cy="34.8" rx="6.6" ry="2" fill="#70A354" />
          {/* Little pandan leaf badge */}
          <path d="M21 31 Q24 27 27 31 Q24 33 21 31 Z" fill="#C2F08C" stroke="#472A15" strokeWidth="0.9" />
        </svg>
      );

    case 'air_mineral':
      return (
        <svg viewBox="14 4 36 57" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9EDBFF" />
              <stop offset="45%" stopColor="#D7F2FF" />
              <stop offset="100%" stopColor="#65B6E8" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="58" rx="13" ry="3" fill="#472A15" opacity="0.22" />
          {/* Blue bottle cap */}
          <rect
            x="25.5"
            y="6"
            width="13"
            height="7"
            rx="2"
            fill="#1D72C2"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          {/* Bottle body */}
          <path
            d="M27 13 L37 13 L37 16 Q44 21 44 28 L44 52 Q44 57 38 57 L26 57 Q20 57 20 52 L20 28 Q20 21 27 16 Z"
            fill="url(#waterGrad)"
            stroke="#472A15"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Horizontal bottle ribs */}
          <path d="M21 28 Q32 30 43 28" stroke="#539EC9" strokeWidth="1.3" fill="none" />
          <path d="M21 49 Q32 51 43 49" stroke="#539EC9" strokeWidth="1.3" fill="none" />
          {/* Blue label wrapper */}
          <rect
            x="20.5"
            y="32"
            width="23"
            height="13"
            fill="#1D72C2"
            stroke="#472A15"
            strokeWidth="1.6"
          />
          {/* White water wave on label */}
          <path
            d="M21.5 39 Q27 36 32 39 Q37 42 42.5 39 L42.5 44 L21.5 44 Z"
            fill="#FFFFFF"
            opacity="0.92"
          />
          {/* Droplet icon */}
          <path
            d="M32 33.5 C30 36 29.5 37.5 32 38.5 C34.5 37.5 34 36 32 33.5 Z"
            fill="#B7E4FF"
          />
          {/* Glass shine */}
          <path
            d="M24.5 23 L24.5 50"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      );

    case 'soda_merah':
      return (
        <svg viewBox="14 4 36 57" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sodaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9E1E1E" />
              <stop offset="45%" stopColor="#E03E36" />
              <stop offset="100%" stopColor="#7C1414" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="58" rx="13" ry="3" fill="#472A15" opacity="0.24" />
          {/* Red cap */}
          <rect
            x="25.5"
            y="6"
            width="13"
            height="6.5"
            rx="1.8"
            fill="#D62828"
            stroke="#472A15"
            strokeWidth="2.3"
          />
          {/* Curved glass soda bottle */}
          <path
            d="M27.5 12.5 L36.5 12.5 L37.5 18 Q43.5 24 43 32 Q42 38 43 44 Q43.8 51 42 54.5 Q40 57 32 57 Q24 57 22 54.5 Q20.2 51 21 44 Q22 38 21 32 Q20.5 24 26.5 18 Z"
            fill="url(#sodaGrad)"
            stroke="#472A15"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Fizz highlight */}
          <path
            d="M25.5 24 Q24 34 25 49"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.38"
            fill="none"
          />
          {/* Cream/red iconic wave label */}
          <rect
            x="21.5"
            y="30"
            width="21"
            height="12"
            fill="#C92222"
            stroke="#472A15"
            strokeWidth="1.5"
          />
          <path
            d="M22 36 Q27 32 32 36 Q37 40 42 36"
            fill="none"
            stroke="#FFFDF5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="24" r="1.4" fill="#FFD9D9" opacity="0.7" />
          <circle cx="35.5" cy="27" r="1.1" fill="#FFD9D9" opacity="0.7" />
        </svg>
      );

    case 'keripik':
      return (
        <svg viewBox="9 6 46 55" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="chipBagGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE173" />
              <stop offset="100%" stopColor="#E6A117" />
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="58" rx="19" ry="3.2" fill="#472A15" opacity="0.22" />
          {/* Slightly puffed snack bag */}
          <path
            d="M14 9 L50 9 Q52 9 51 12 L48 16 Q52 32 48 48 L51 52 Q52 55 50 55 L14 55 Q12 55 13 52 L16 48 Q12 32 16 16 L13 12 Q12 9 14 9 Z"
            fill="url(#chipBagGrad)"
            stroke="#472A15"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Red banner strip */}
          <path
            d="M14.5 18 Q32 14 49.5 18 L49 27 Q32 23 15 27 Z"
            fill="#D93B26"
            stroke="#472A15"
            strokeWidth="1.2"
          />
          <text
            x="32"
            y="24"
            textAnchor="middle"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="8.8"
            fill="#FFFDF2"
          >
            KERIPIK
          </text>
          {/* Shiny bag edge */}
          <path
            d="M19 29 Q17 37 19 46"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.45"
            fill="none"
          />
          {/* Crispy potato chips */}
          <ellipse
            cx="28"
            cy="39.5"
            rx="8"
            ry="5.5"
            transform="rotate(-18 28 39.5)"
            fill="#F9C74F"
            stroke="#472A15"
            strokeWidth="1.7"
          />
          <ellipse
            cx="37"
            cy="41.5"
            rx="7.5"
            ry="5.2"
            transform="rotate(20 37 41.5)"
            fill="#FFDC73"
            stroke="#472A15"
            strokeWidth="1.7"
          />
          {/* Crisp seasoning dots */}
          <circle cx="27" cy="39" r="0.9" fill="#B5651D" />
          <circle cx="30" cy="41" r="0.9" fill="#B5651D" />
          <circle cx="36" cy="40" r="0.9" fill="#B5651D" />
          <circle cx="39" cy="43" r="0.9" fill="#B5651D" />
        </svg>
      );
  }
};
