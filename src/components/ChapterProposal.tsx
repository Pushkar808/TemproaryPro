'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Heart } from 'lucide-react';
import { DODGE_PHRASES } from '@/data/storyData';
import { ProposalMascotPair } from './CuteIllustrations';
import { soundEngine } from '@/lib/sound';

interface ChapterProposalProps {
  onBack: () => void;
  onAccept: (dodgeCount: number) => void;
  onDodgeNo?: (dodgeCount: number) => void;
}

export function ChapterProposal({
  onBack,
  onAccept,
  onDodgeNo,
}: ChapterProposalProps) {
  const [dodgeCount, setDodgeCount] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [hoveringYes, setHoveringYes] = useState(false);
  const [certaintyValue, setCertaintyValue] = useState(100);
  const [sliderTease, setSliderTease] = useState(false);

  const handleDodgeNo = () => {
    soundEngine.playDodgeBoop();
    const nextCount = dodgeCount + 1;
    setDodgeCount(nextCount);
    onDodgeNo?.(nextCount);

    // Keep within safe tactile bounds so it never clips off-screen or covers the YES CTA
    const nextX = (Math.random() - 0.5) * 110;
    const nextY = Math.random() * 28;
    setNoOffset({ x: nextX, y: nextY });
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCertaintyValue(val);
    if (val < 100) {
      setSliderTease(true);
    }
  };

  const snapSliderBack = () => {
    if (certaintyValue < 100) {
      soundEngine.playHeartPop();
      setCertaintyValue(100);
    }
  };

  const mascotMood = hoveringYes
    ? 'excited'
    : dodgeCount > 0
    ? 'pleading'
    : 'hopeful';

  const yesScale = Math.min(1.16, 1 + dodgeCount * 0.032);
  const noScale = Math.max(0.78, 1 - dodgeCount * 0.045);

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-xs font-medium tracking-wide text-[#92717e] mb-1">
        Chapter 05 · From The Bottom Of My Heart
      </p>

      {/* Reactive Cute Mascot Pair */}
      <ProposalMascotPair mood={mascotMood} />

      <h2 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#2d1b22] leading-tight mt-2 max-w-md">
        Toh Mem Shab ... can I officially claim the title of being your person, and can I call you mine? ❤️
      </h2>

      <p className="font-editorial italic text-base sm:text-lg text-[#9f1239] mt-3 max-w-sm leading-relaxed">
        &ldquo;From that goofy &lsquo;Yhan bhi AI&rsquo; text to every single
        sunrise ahead, I choose you—completely and always.&rdquo;
      </p>

      {/* Cheeky Interactive Certainty Slider (Always Springs Back To Forever) */}
      <div className="w-full max-w-sm mt-5 pt-4 pb-4 border-y border-[#f1dfe3] text-left">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-[#684955] font-medium">
            How sure am I about loving you?
          </span>
          <span className="font-semibold text-[#be123c] tabular-nums">
            {certaintyValue < 100 ? `${certaintyValue}% (wait...)` : '1000% · Always'}
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={certaintyValue}
          onChange={handleSliderChange}
          onPointerUp={snapSliderBack}
          onTouchEnd={snapSliderBack}
          aria-label="How sure am I about loving you"
          className="w-full accent-[#be123c] cursor-pointer h-2 bg-[#f5dce2] rounded-lg"
        />
        {sliderTease && (
          <p className="text-[11px] text-[#92717e] mt-1.5">
            Nice try dragging it down—my certainty about you always snaps right back to infinity.
          </p>
        )}
      </div>

      {/* Decision Zone */}
      <div className="w-full max-w-sm mt-6 flex flex-col items-center gap-3 min-h-[146px] justify-start">
        <motion.button
          type="button"
          onClick={() => {
            soundEngine.playCelebrationFanfare();
            onAccept(dodgeCount);
          }}
          onMouseEnter={() => setHoveringYes(true)}
          onMouseLeave={() => setHoveringYes(false)}
          animate={{ scale: yesScale }}
          whileHover={{ scale: yesScale * 1.02 }}
          whileTap={{ scale: yesScale * 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#be123c] hover:bg-[#9f1239] text-white text-base font-semibold shadow-lg shadow-rose-900/20 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
        >
          <Heart className="w-5 h-5 fill-rose-100 text-rose-100" />
          <span>Yes, A Thousand Times Yes</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleDodgeNo}
          onMouseEnter={handleDodgeNo}
          animate={{ x: noOffset.x, y: noOffset.y, scale: noScale }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#e7d0d6] bg-[#fff8f9] hover:bg-[#fff0f3] text-[#684955] text-xs font-medium whitespace-nowrap cursor-pointer select-none"
        >
          {dodgeCount === 0
            ? 'I need a minute to think...'
            : DODGE_PHRASES[(dodgeCount - 1) % DODGE_PHRASES.length]}
        </motion.button>
      </div>

      <p className="text-xs text-[#92717e] mt-1 min-h-[18px]">
        {dodgeCount >= 2
          ? 'Notice how the Yes button is patiently waiting for you, Aachu?'
          : 'Tap Yes whenever your heart is ready.'}
      </p>

      <div className="w-full max-w-sm mt-4 flex justify-start">
        <button
          type="button"
          onClick={() => {
            soundEngine.playChime(493.88);
            onBack();
          }}
          className="min-h-[44px] px-3 text-xs font-medium text-[#92717e] hover:text-[#2d1b22] flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Re-read my promises</span>
        </button>
      </div>
    </div>
  );
}
