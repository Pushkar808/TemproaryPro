'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';
import { EnvelopeBunnyMascot } from './CuteIllustrations';
import { soundEngine } from '@/lib/sound';

interface ChapterEnvelopeProps {
  onNext: () => void;
  onOpenEnvelope?: () => void;
}

export function ChapterEnvelope({ onNext, onOpenEnvelope }: ChapterEnvelopeProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenSeal = () => {
    if (isOpened) return;
    soundEngine.playEnvelopeOpen();
    setIsOpened(true);
    onOpenEnvelope?.();
  };

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-xs font-medium tracking-wide text-[#92717e] mb-2">
        Chapter 01 · A Private Note For Aachu
      </p>

      <EnvelopeBunnyMascot opened={isOpened} />

      <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2d1b22] mt-2 leading-tight max-w-md">
        {isOpened
          ? 'A little universe handcrafted just for you, Aachu'
          : 'You have an unopened letter waiting, Aachu'}
      </h1>

      {/* Interactive 3D Envelope */}
      <div className="w-full max-w-sm mt-6 mb-5">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              className="relative"
            >
              <button
                type="button"
                onClick={handleOpenSeal}
                className="group relative w-full rounded-2xl bg-[#fff5f7] border border-[#ebd2d8] p-6 pt-12 pb-8 text-center transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c] cursor-pointer overflow-hidden"
                aria-label="Break the wax seal and open Aachu's letter"
              >
                {/* Decorative envelope flap lines */}
                <svg
                  viewBox="0 0 320 90"
                  className="absolute top-0 left-0 w-full h-20 pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L160 72 L320 0"
                    fill="#ffe8ed"
                    stroke="#e7c6cf"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Interactive Crimson Wax Seal */}
                <motion.div
                  className="relative z-10 mx-auto w-16 h-16 rounded-full bg-[#be123c] text-white flex items-center justify-center shadow-md shadow-rose-900/20 border-2 border-rose-200/70"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.93 }}
                >
                  <Heart className="w-7 h-7 fill-rose-100 text-rose-100" />
                </motion.div>

                <p className="mt-5 font-editorial italic text-lg text-[#2d1b22]">
                  To: Dearest Aachu
                </p>
                <p className="mt-1.5 text-sm text-[#684955]">
                  Tap the crimson wax seal to break it open
                </p>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="w-full rounded-2xl bg-[#fff8f9] border border-[#f0d9df] p-6 text-left"
            >
              <p className="text-xs font-medium text-[#be123c] mb-3">
                From &quot;Yhan bhi AI&quot; to right here
              </p>

              <p className="text-[15px] leading-relaxed text-[#422a33]">
                Who would have guessed that matching on a dating app and sending a
                goofy opener like{' '}
                <span className="font-semibold text-[#be123c]">
                  &quot;Yhan bhi AI&quot;
                </span>{' '}
                would quietly turn into the favorite chapter of my entire life?
              </p>

              <p className="mt-3 text-[15px] leading-relaxed text-[#422a33]">
                I made this little keepsake so I can tell you properly—without
                rushing—how deeply special you are to me, and ask you something my
                heart has been holding onto.
              </p>

              <div className="mt-4 pt-3 border-t border-[#f1dfe3] flex items-center justify-between text-xs text-[#92717e]">
                <span>Take your time, tap everything</span>
                <span className="font-editorial italic text-[#be123c] text-sm">
                  Every word is true
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Primary Thumb-Friendly Action */}
      <div className="w-full max-w-sm">
        {!isOpened ? (
          <button
            type="button"
            onClick={handleOpenSeal}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Open My Letter</span>
            <Heart className="w-4 h-4 fill-current" />
          </button>
        ) : (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => {
              soundEngine.playChime(659.25);
              onNext();
            }}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Begin Our Story</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
