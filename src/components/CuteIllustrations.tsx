'use client';

import React from 'react';
import { motion } from 'motion/react';

/**
 * Hand-crafted cute storybook SVG illustrations celebrating Aachu's favorite things:
 * Dogs (adorable blushing puppies), Books (open storybooks & bookmarks), and Flowers (blossoms & bouquets).
 */

export function EnvelopePuppyMascot({ opened }: { opened: boolean }) {
  return (
    <motion.svg
      width="136"
      height="108"
      viewBox="0 0 160 124"
      className="w-34 h-27 mx-auto overflow-visible"
      initial={false}
      animate={opened ? { y: -4, scale: 1.04 } : { y: [0, -5, 0] }}
      transition={
        opened
          ? { type: 'spring', stiffness: 260, damping: 18 }
          : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
      }
      aria-hidden="true"
    >
      {/* Floating blossoms */}
      <g transform="translate(20, 28)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5"
            rx="3"
            ry="4.5"
            transform={`rotate(${deg})`}
            fill="#FBCFE8"
          />
        ))}
        <circle cx="0" cy="0" r="2.2" fill="#F59E0B" />
      </g>
      <g transform="translate(138, 26)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-4.5"
            rx="2.6"
            ry="4"
            transform={`rotate(${deg})`}
            fill="#FECDD3"
          />
        ))}
        <circle cx="0" cy="0" r="2" fill="#BE123C" />
      </g>

      {/* Open Storybook resting beneath puppy */}
      <path
        d="M26 106 Q53 96 80 103 Q107 96 134 106 L130 118 Q106 109 80 115 Q54 109 30 118 Z"
        fill="#FFF5F7"
        stroke="#C996A4"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 104 Q56 95 80 102 Q104 95 128 104"
        fill="none"
        stroke="#EAB8C4"
        strokeWidth="1.4"
      />
      <line x1="80" y1="102" x2="80" y2="115" stroke="#C996A4" strokeWidth="1.8" />
      {/* Tiny crimson ribbon bookmark */}
      <path d="M92 106 L92 121 L95.5 118 L99 121 L99 105" fill="#E11D48" />

      {/* Wagging puppy tail */}
      <motion.path
        d="M104 88 Q122 82 124 68"
        fill="none"
        stroke="#D8A986"
        strokeWidth="6"
        strokeLinecap="round"
        animate={{ rotate: [-8, 12, -8] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '104px 88px' }}
      />

      {/* Puppy cozy body */}
      <ellipse cx="80" cy="84" rx="26" ry="20" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2.2" />
      {/* Soft tummy patch */}
      <ellipse cx="80" cy="87" rx="14" ry="12" fill="#FFFDF9" />

      {/* Floppy puppy ears */}
      <ellipse
        cx="48"
        cy="54"
        rx="10"
        ry="21"
        transform="rotate(20 48 54)"
        fill="#E6BE9E"
        stroke="#C59373"
        strokeWidth="2.2"
      />
      <ellipse
        cx="112"
        cy="54"
        rx="10"
        ry="21"
        transform="rotate(-20 112 54)"
        fill="#E6BE9E"
        stroke="#C59373"
        strokeWidth="2.2"
      />

      {/* Puppy head */}
      <ellipse cx="80" cy="52" rx="29" ry="24" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2.2" />

      {/* Cute flower tucked behind right ear */}
      <g transform="translate(103, 33)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.5"
            rx="3.6"
            ry="5"
            transform={`rotate(${deg})`}
            fill="#FB7185"
          />
        ))}
        <circle cx="0" cy="0" r="3" fill="#FDE047" />
      </g>

      {/* Soft puppy snout & cheeks */}
      <ellipse cx="80" cy="58" rx="12" ry="9" fill="#FFFFFF" />
      <ellipse cx="59" cy="57" rx="6" ry="3.6" fill="#FDA4AF" opacity="0.68" />
      <ellipse cx="101" cy="57" rx="6" ry="3.6" fill="#FDA4AF" opacity="0.68" />

      {/* Eyes */}
      {opened ? (
        <>
          <path d="M63 48 Q67 43 71 48" fill="none" stroke="#3F242D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M89 48 Q93 43 97 48" fill="none" stroke="#3F242D" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="67" cy="47" r="3.5" fill="#3F242D" />
          <circle cx="65.8" cy="45.8" r="1.2" fill="#FFFFFF" />
          <circle cx="93" cy="47" r="3.5" fill="#3F242D" />
          <circle cx="91.8" cy="45.8" r="1.2" fill="#FFFFFF" />
        </>
      )}

      {/* Puppy button nose & happy mouth */}
      <ellipse cx="80" cy="54" rx="4.2" ry="3" fill="#3F242D" />
      <path d="M75 59 Q77.5 62 80 59 Q82.5 62 85 59" fill="none" stroke="#3F242D" strokeWidth="1.8" strokeLinecap="round" />

      {/* Little paws holding a crimson heart */}
      <motion.g
        animate={opened ? { scale: [1, 1.18, 1] } : { scale: [1, 1.06, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ transformOrigin: '80px 84px' }}
      >
        <path
          d="M80 94 C80 94 67 86 67 79 C67 75.5 70 73 73.5 73 C76 73 78.5 74.6 80 76.6 C81.5 74.6 84 73 86.5 73 C90 73 93 75.5 93 79 C93 86 80 94 80 94 Z"
          fill="#E11D48"
        />
      </motion.g>
      <circle cx="64" cy="84" r="6" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2" />
      <circle cx="96" cy="84" r="6" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2" />
    </motion.svg>
  );
}

export const EnvelopeBunnyMascot = EnvelopePuppyMascot;

export function MemoryIllustration({
  variant,
}: {
  variant: 'robot' | 'coffee' | 'sakura' | 'umbrella' | 'compass';
}) {
  if (variant === 'robot') {
    return (
      <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
        <rect width="240" height="150" rx="14" fill="#FFF3F5" />
        <circle cx="115" cy="82" r="54" fill="#FFE4E8" />

        {/* Chat bubble "Yhan bhi AI" */}
        <g transform="translate(122, 15)">
          <rect x="0" y="0" width="98" height="30" rx="12" fill="#FFFFFF" stroke="#F4B6C2" strokeWidth="1.8" />
          <path d="M12 30 L6 38 L22 30 Z" fill="#FFFFFF" stroke="#F4B6C2" strokeWidth="1.4" />
          <text
            x="49"
            y="19"
            textAnchor="middle"
            fill="#BE123C"
            fontSize="11"
            fontWeight="700"
            fontFamily="system-ui, sans-serif"
          >
            &quot;Yhan bhi AI&quot;
          </text>
        </g>

        {/* Cute blushing mini robot */}
        <line x1="92" y1="48" x2="92" y2="36" stroke="#BE123C" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="92" cy="33" r="4.5" fill="#F43F5E" />
        <rect x="66" y="48" width="52" height="38" rx="14" fill="#FFFFFF" stroke="#C996A4" strokeWidth="2.2" />
        <rect x="74" y="55" width="36" height="23" rx="8" fill="#3B1D27" />
        <path d="M82 66 Q85 62 88 66" fill="none" stroke="#FDA4AF" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M96 66 Q99 62 102 66" fill="none" stroke="#FDA4AF" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M88 72 Q92 75 96 72" fill="none" stroke="#FFE4E8" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="72" y="90" width="40" height="34" rx="10" fill="#FFFFFF" stroke="#C996A4" strokeWidth="2.2" />
        <path
          d="M92 114 C92 114 83 108 83 103 C83 100.5 85 99 87.5 99 C89.5 99 91 100.2 92 101.8 C93 100.2 94.5 99 96.5 99 C99 99 101 100.5 101 103 C101 108 92 114 92 114 Z"
          fill="#E11D48"
        />

        {/* Holding a blooming flower bouquet */}
        <line x1="112" y1="102" x2="146" y2="88" stroke="#C996A4" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="146" y1="88" x2="155" y2="68" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
        <g transform="translate(156, 65)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-6"
              rx="4"
              ry="5.5"
              transform={`rotate(${deg})`}
              fill="#FB7185"
            />
          ))}
          <circle cx="0" cy="0" r="3.2" fill="#FDE047" />
        </g>

        {/* Little open book + paw print sticker in corner */}
        <g transform="translate(158, 102)">
          <path d="M0 14 Q16 8 30 13 Q44 8 60 14 L58 28 Q43 22 30 27 Q17 22 2 28 Z" fill="#FFFFFF" stroke="#C996A4" strokeWidth="1.8" />
          <line x1="30" y1="13" x2="30" y2="27" stroke="#C996A4" strokeWidth="1.5" />
        </g>
        <g transform="translate(36, 106)" fill="#EAB8C4">
          <ellipse cx="10" cy="12" rx="5.5" ry="4.5" />
          <circle cx="4" cy="5" r="2.2" />
          <circle cx="10" cy="3" r="2.2" />
          <circle cx="16" cy="5" r="2.2" />
        </g>
      </svg>
    );
  }

  if (variant === 'coffee') {
    return (
      <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
        <rect width="240" height="150" rx="14" fill="#FFF5F3" />
        <circle cx="120" cy="86" r="56" fill="#FDE8EC" />

        {/* Open exam/study book in the middle */}
        <path
          d="M66 106 Q93 96 120 103 Q147 96 174 106 L170 124 Q145 114 120 121 Q95 114 70 124 Z"
          fill="#FFFFFF"
          stroke="#C996A4"
          strokeWidth="2"
        />
        <line x1="120" y1="103" x2="120" y2="121" stroke="#C996A4" strokeWidth="1.6" />
        <line x1="80" y1="108" x2="110" y2="106" stroke="#EAB8C4" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="130" y1="106" x2="160" y2="108" stroke="#EAB8C4" strokeWidth="1.4" strokeLinecap="round" />

        {/* Heart steam */}
        <path
          d="M120 46 C120 46 108 36 108 29 C108 25 111 22.5 114.5 22.5 C117 22.5 119 24 120 26 C121 24 123 22.5 125.5 22.5 C129 22.5 132 25 132 29 C132 36 120 46 120 46 Z"
          fill="#FB7185"
          opacity="0.75"
        />

        {/* Left cozy mug */}
        <rect x="44" y="68" width="38" height="36" rx="9" fill="#FFFFFF" stroke="#C996A4" strokeWidth="2" />
        <path d="M44 78 C36 78 36 94 44 94" fill="none" stroke="#C996A4" strokeWidth="2" />
        <circle cx="57" cy="85" r="2" fill="#3F242D" />
        <circle cx="69" cy="85" r="2" fill="#3F242D" />
        <path d="M60 91 Q63 94 66 91" fill="none" stroke="#BE123C" strokeWidth="1.6" strokeLinecap="round" />

        {/* Right cozy mug */}
        <rect x="158" y="68" width="38" height="36" rx="9" fill="#FFF0F3" stroke="#C996A4" strokeWidth="2" />
        <path d="M196 78 C204 78 204 94 196 94" fill="none" stroke="#C996A4" strokeWidth="2" />
        <circle cx="171" cy="85" r="2" fill="#3F242D" />
        <circle cx="183" cy="85" r="2" fill="#3F242D" />
        <path d="M174 91 Q177 94 180 91" fill="none" stroke="#BE123C" strokeWidth="1.6" strokeLinecap="round" />

        {/* Little flower vase in center behind book */}
        <path d="M111 76 L129 76 L126 96 L114 96 Z" fill="#FECDD3" stroke="#C996A4" strokeWidth="1.8" />
        <line x1="120" y1="76" x2="113" y2="59" stroke="#15803D" strokeWidth="1.8" />
        <line x1="120" y1="76" x2="128" y2="61" stroke="#15803D" strokeWidth="1.8" />
        <circle cx="113" cy="57" r="5" fill="#F43F5E" />
        <circle cx="128" cy="59" r="4.5" fill="#FB7185" />
        <circle cx="113" cy="57" r="1.8" fill="#FDE047" />
        <circle cx="128" cy="59" r="1.8" fill="#FDE047" />
      </svg>
    );
  }

  if (variant === 'sakura') {
    return (
      <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
        <rect width="240" height="150" rx="14" fill="#FFF3F7" />
        {/* Crescent moon */}
        <path
          d="M175 26 A28 28 0 1 0 198 76 A22 22 0 1 1 175 26 Z"
          fill="#FDE68A"
          stroke="#F59E0B"
          strokeWidth="1.3"
        />
        {/* Flowering branch */}
        <path
          d="M22 66 Q80 48 134 42 Q164 38 192 26"
          fill="none"
          stroke="#8B5A67"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          { x: 64, y: 52, s: 0.95 },
          { x: 108, y: 44, s: 1.1 },
          { x: 146, y: 38, s: 0.9 },
        ].map((b, idx) => (
          <g key={idx} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-8"
                rx="4.8"
                ry="7"
                transform={`rotate(${deg})`}
                fill="#FBCFE8"
                stroke="#F472B6"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="0" cy="0" r="3" fill="#BE123C" />
          </g>
        ))}

        {/* Cute puppy happily caring for a little bouquet & open book */}
        <g transform="translate(88, 92)">
          <ellipse cx="0" cy="18" rx="20" ry="14" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2" />
          <ellipse cx="-20" cy="0" rx="7" ry="14" transform="rotate(18 -20 0)" fill="#E6BE9E" stroke="#C59373" strokeWidth="1.8" />
          <ellipse cx="20" cy="0" rx="7" ry="14" transform="rotate(-18 20 0)" fill="#E6BE9E" stroke="#C59373" strokeWidth="1.8" />
          <ellipse cx="0" cy="-2" rx="20" ry="17" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2" />
          <circle cx="-7" cy="-4" r="2.5" fill="#3F242D" />
          <circle cx="7" cy="-4" r="2.5" fill="#3F242D" />
          <ellipse cx="0" cy="2" rx="3.2" ry="2.2" fill="#3F242D" />
          <path d="M-4 6 Q0 9 4 6" fill="none" stroke="#BE123C" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="-12" cy="2" rx="4" ry="2.4" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="12" cy="2" rx="4" ry="2.4" fill="#FDA4AF" opacity="0.7" />
        </g>

        {/* Open storybook next to the puppy */}
        <g transform="translate(136, 98)">
          <path d="M0 16 Q18 8 34 15 Q50 8 68 16 L64 32 Q48 24 34 30 Q20 24 4 32 Z" fill="#FFFFFF" stroke="#C996A4" strokeWidth="1.9" />
          <line x1="34" y1="15" x2="34" y2="30" stroke="#C996A4" strokeWidth="1.5" />
          <path d="M16 17 L24 15 M44 15 L52 17" stroke="#F472B6" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Drifting petals */}
        <ellipse cx="48" cy="84" rx="4.5" ry="2.8" transform="rotate(-24 48 84)" fill="#F9A8D4" />
        <ellipse cx="148" cy="74" rx="4.2" ry="2.5" transform="rotate(18 148 74)" fill="#FDA4AF" />
      </svg>
    );
  }

  if (variant === 'umbrella') {
    return (
      <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
        <rect width="240" height="150" rx="14" fill="#F8F3F7" />
        {/* Gentle rain streaks */}
        {[40, 68, 172, 198, 52, 186].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1={20 + (i % 3) * 18}
            x2={x - 6}
            y2={35 + (i % 3) * 18}
            stroke="#D8B4C6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        {/* Crimson umbrella */}
        <path
          d="M64 74 C64 36 176 36 176 74 Q157 66 138 74 Q120 66 102 74 Q83 66 64 74 Z"
          fill="#E11D48"
        />
        <line x1="120" y1="38" x2="120" y2="120" stroke="#881337" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M120 120 Q120 128 112 128 Q106 128 106 122" fill="none" stroke="#881337" strokeWidth="2.6" strokeLinecap="round" />

        {/* Two cozy puppies sheltering under the umbrella */}
        <g transform="translate(92, 102)">
          <ellipse cx="-13" cy="0" rx="5.5" ry="11" transform="rotate(15 -13 0)" fill="#E6BE9E" stroke="#C59373" strokeWidth="1.6" />
          <ellipse cx="13" cy="0" rx="5.5" ry="11" transform="rotate(-15 13 0)" fill="#E6BE9E" stroke="#C59373" strokeWidth="1.6" />
          <circle cx="0" cy="-2" r="14" fill="#FFF7EE" stroke="#CFA183" strokeWidth="1.8" />
          <circle cx="-4.5" cy="-4" r="1.9" fill="#3F242D" />
          <circle cx="4.5" cy="-4" r="1.9" fill="#3F242D" />
          <ellipse cx="0" cy="1" rx="2.4" ry="1.8" fill="#3F242D" />
          <path d="M-3 5 Q0 7.5 3 5" fill="none" stroke="#BE123C" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        <g transform="translate(148, 102)">
          <ellipse cx="-13" cy="0" rx="5.5" ry="11" transform="rotate(15 -13 0)" fill="#FBCFE8" stroke="#D18BA3" strokeWidth="1.6" />
          <ellipse cx="13" cy="0" rx="5.5" ry="11" transform="rotate(-15 13 0)" fill="#FBCFE8" stroke="#D18BA3" strokeWidth="1.6" />
          <circle cx="0" cy="-2" r="14" fill="#FFFDFD" stroke="#D9A7B3" strokeWidth="1.8" />
          {/* Little flower bow */}
          <circle cx="10" cy="-13" r="4" fill="#FB7185" />
          <circle cx="10" cy="-13" r="1.6" fill="#FDE047" />
          <circle cx="-4.5" cy="-4" r="1.9" fill="#3F242D" />
          <circle cx="4.5" cy="-4" r="1.9" fill="#3F242D" />
          <ellipse cx="0" cy="1" rx="2.4" ry="1.8" fill="#3F242D" />
          <path d="M-3 5 Q0 7.5 3 5" fill="none" stroke="#BE123C" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  // Compass with pressed flowers & tiny paw prints
  return (
    <svg viewBox="0 0 240 150" className="w-full h-full" aria-hidden="true">
      <rect width="240" height="150" rx="14" fill="#FFF4F6" />

      {/* Botanical floral corner sprigs */}
      <g transform="translate(42, 42)">
        <path d="M0 30 Q4 12 18 4" fill="none" stroke="#84A98C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="4" r="5" fill="#F9A8D4" />
        <circle cx="18" cy="4" r="2" fill="#BE123C" />
        <circle cx="6" cy="18" r="4" fill="#FECDD3" />
      </g>
      <g transform="translate(182, 92)">
        <path d="M16 0 Q10 18 -2 26" fill="none" stroke="#84A98C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="0" r="5" fill="#FB7185" />
        <circle cx="16" cy="0" r="2" fill="#FDE047" />
      </g>

      {/* Compass ring */}
      <circle cx="120" cy="76" r="46" fill="#FFFFFF" stroke="#E2B6C1" strokeWidth="2.5" />
      <circle cx="120" cy="76" r="38" fill="none" stroke="#F4D4DC" strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="120" y="48" textAnchor="middle" fill="#BE123C" fontSize="9" fontWeight="700">
        AACHU
      </text>
      <text x="120" y="110" textAnchor="middle" fill="#B58E9A" fontSize="8" fontWeight="600">
        FOREVER
      </text>
      <polygon points="120,52 126,76 120,82 114,76" fill="#E11D48" />
      <polygon points="120,100 126,76 120,70 114,76" fill="#FBCFE8" />
      <circle cx="120" cy="76" r="4.5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />

      {/* Tiny paw print */}
      <g transform="translate(46, 102)" fill="#EAB8C4">
        <ellipse cx="10" cy="12" rx="5" ry="4" />
        <circle cx="4.5" cy="5.5" r="2" />
        <circle cx="10" cy="3.5" r="2" />
        <circle cx="15.5" cy="5.5" r="2" />
      </g>
    </svg>
  );
}

export function ProposalMascotPair({
  mood,
}: {
  mood: 'hopeful' | 'pleading' | 'excited';
}) {
  return (
    <motion.svg
      width="176"
      height="104"
      viewBox="0 0 200 116"
      className="w-44 h-26 mx-auto overflow-visible"
      animate={
        mood === 'excited'
          ? { y: [0, -6, 0], scale: 1.05 }
          : mood === 'pleading'
          ? { x: [0, -3, 3, 0] }
          : { y: [0, -3, 0] }
      }
      transition={{ duration: mood === 'pleading' ? 0.45 : 2.6, repeat: mood === 'pleading' ? 0 : Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Floating heart between the two puppies */}
      <motion.path
        d="M100 34 C100 34 86 24 86 17 C86 13.5 89 11 92.8 11 C95.6 11 98.2 12.8 100 15.2 C101.8 12.8 104.4 11 107.2 11 C111 11 114 13.5 114 17 C114 24 100 34 100 34 Z"
        fill="#E11D48"
        animate={{ scale: mood === 'excited' ? [1, 1.24, 1] : [1, 1.1, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        style={{ transformOrigin: '100px 22px' }}
      />

      {/* Left cute puppy (with open storybook & ring box) */}
      <g transform="translate(50, 62)">
        <ellipse cx="-22" cy="4" rx="7.5" ry="16" transform="rotate(16 -22 4)" fill="#E6BE9E" stroke="#C59373" strokeWidth="2" />
        <ellipse cx="22" cy="4" rx="7.5" ry="16" transform="rotate(-16 22 4)" fill="#E6BE9E" stroke="#C59373" strokeWidth="2" />
        <ellipse cx="0" cy="0" rx="24" ry="21" fill="#FFF7EE" stroke="#CFA183" strokeWidth="2.2" />
        <ellipse cx="-11" cy="5" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.75" />
        <ellipse cx="11" cy="5" rx="4.5" ry="2.8" fill="#FDA4AF" opacity="0.75" />
        {mood === 'pleading' ? (
          <>
            <circle cx="-7.5" cy="-3" r="3.8" fill="#3F242D" />
            <circle cx="-8.7" cy="-4.3" r="1.4" fill="#FFFFFF" />
            <circle cx="7.5" cy="-3" r="3.8" fill="#3F242D" />
            <circle cx="6.3" cy="-4.3" r="1.4" fill="#FFFFFF" />
            <ellipse cx="0" cy="3" rx="3.4" ry="2.2" fill="#3F242D" />
            <path d="M-4 9 Q0 6 4 9" fill="none" stroke="#3F242D" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-7.5" cy="-3" r="2.8" fill="#3F242D" />
            <circle cx="7.5" cy="-3" r="2.8" fill="#3F242D" />
            <ellipse cx="0" cy="3" rx="3.4" ry="2.2" fill="#3F242D" />
            <path d="M-4 7 Q0 10.5 4 7" fill="none" stroke="#BE123C" strokeWidth="1.9" strokeLinecap="round" />
          </>
        )}
      </g>

      {/* Center: open miniature storybook + velvet ring box */}
      <g transform="translate(81, 70)">
        <path d="M0 24 Q10 19 19 23 Q28 19 38 24 L36 33 Q27 29 19 32 Q11 29 2 33 Z" fill="#FFFDFD" stroke="#C996A4" strokeWidth="1.6" />
        <rect x="9" y="8" width="20" height="13" rx="3.5" fill="#BE123C" />
        <rect x="11" y="1" width="16" height="8" rx="3" fill="#9F1239" />
        <circle cx="19" cy="8.5" r="3" fill="none" stroke="#FDE047" strokeWidth="1.9" />
      </g>

      {/* Right cute puppy (Aachu — wearing a little blossom flower crown!) */}
      <g transform="translate(150, 62)">
        <ellipse cx="-22" cy="4" rx="7.5" ry="16" transform="rotate(16 -22 4)" fill="#FBCFE8" stroke="#D18BA3" strokeWidth="2" />
        <ellipse cx="22" cy="4" rx="7.5" ry="16" transform="rotate(-16 22 4)" fill="#FBCFE8" stroke="#D18BA3" strokeWidth="2" />
        <ellipse cx="0" cy="0" rx="24" ry="21" fill="#FFF9FB" stroke="#D9A7B3" strokeWidth="2.2" />

        {/* Little flower crown */}
        <g transform="translate(0, -21)">
          <circle cx="-10" cy="2" r="4.5" fill="#FB7185" />
          <circle cx="-10" cy="2" r="1.8" fill="#FDE047" />
          <circle cx="0" cy="0" r="5" fill="#F43F5E" />
          <circle cx="0" cy="0" r="2" fill="#FEF08A" />
          <circle cx="10" cy="2" r="4.5" fill="#F9A8D4" />
          <circle cx="10" cy="2" r="1.8" fill="#BE123C" />
        </g>

        <ellipse cx="-11" cy="5" rx="4.8" ry="2.8" fill="#FDA4AF" opacity="0.8" />
        <ellipse cx="11" cy="5" rx="4.8" ry="2.8" fill="#FDA4AF" opacity="0.8" />
        {mood === 'excited' ? (
          <>
            <path d="M-10.5 -3 Q-7.5 -7 -4.5 -3" fill="none" stroke="#3F242D" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M4.5 -3 Q7.5 -7 10.5 -3" fill="none" stroke="#3F242D" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="0" cy="3" rx="3.4" ry="2.2" fill="#3F242D" />
            <path d="M-4.5 7 Q0 11 4.5 7" fill="none" stroke="#BE123C" strokeWidth="1.9" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="-7.5" cy="-3" r="2.8" fill="#3F242D" />
            <circle cx="7.5" cy="-3" r="2.8" fill="#3F242D" />
            <ellipse cx="0" cy="3" rx="3.4" ry="2.2" fill="#3F242D" />
            <path d="M-4 7 Q0 10 4 7" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
      </g>
    </motion.svg>
  );
}
