'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Heart, MailOpen, Shuffle } from 'lucide-react';
import { SPECIAL_REASONS, type SpecialReason } from '@/data/storyData';
import { soundEngine } from '@/lib/sound';

interface ChapterSpecialJarProps {
  onBack: () => void;
  onNext: () => void;
}

export function ChapterSpecialJar({ onBack, onNext }: ChapterSpecialJarProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeNote, setActiveNote] = useState<SpecialReason | null>(null);
  const [jarShaking, setJarShaking] = useState(false);

  const openNote = (reason: SpecialReason) => {
    soundEngine.playChime(587.33 + SPECIAL_REASONS.indexOf(reason) * 42);
    setActiveNote(reason);
    setOpenedIds((prev) => (prev.includes(reason.id) ? prev : [...prev, reason.id]));
  };

  const pullRandomNote = () => {
    setJarShaking(true);
    window.setTimeout(() => setJarShaking(false), 420);

    const unopened = SPECIAL_REASONS.filter((r) => !openedIds.includes(r.id));
    const pool = unopened.length > 0 ? unopened : SPECIAL_REASONS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    openNote(chosen);
  };

  const progressRatio = openedIds.length / SPECIAL_REASONS.length;
  const bonusUnlocked = openedIds.length >= 3;

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex items-center justify-between text-xs text-[#92717e] mb-2">
        <span>Chapter 03 · Why You Are Special</span>
        <span className="tabular-nums font-medium">
          {openedIds.length} / {SPECIAL_REASONS.length} opened
        </span>
      </div>

      <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#2d1b22] text-center leading-tight">
        A jar of reasons you mean the world to me
      </h2>
      <p className="text-xs text-[#684955] text-center mt-1 mb-4">
        Tap any folded note below, or shake the jar to pull one at random
      </p>

      {/* Cute Interactive Shake-the-Jar Trigger & Warmth Bar */}
      <div className="w-full max-w-sm flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#f1dfe3]">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-[#684955] mb-1.5">
            <span>Heart notes unfolded</span>
            <span className="tabular-nums font-semibold text-[#be123c]">
              {Math.round(progressRatio * 100)}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#f5e1e6] overflow-hidden">
            <motion.div
              className="h-full bg-[#be123c] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(progressRatio * 100, 6)}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            />
          </div>
        </div>

        <motion.button
          type="button"
          onClick={pullRandomNote}
          animate={jarShaking ? { rotate: [-8, 8, -6, 6, 0] } : { rotate: 0 }}
          transition={{ duration: 0.4 }}
          className="min-h-[44px] px-3.5 rounded-xl bg-[#fff0f3] hover:bg-[#ffe3e9] border border-[#f0c8d2] text-[#be123c] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Pull Note</span>
        </motion.button>
      </div>

      {/* 6 Interactive Folded Origami Notes */}
      <div className="w-full max-w-sm grid grid-cols-2 gap-2.5 mb-4">
        {SPECIAL_REASONS.map((reason) => {
          const isOpened = openedIds.includes(reason.id);
          const isSelected = activeNote?.id === reason.id;

          return (
            <motion.button
              key={reason.id}
              type="button"
              onClick={() => openNote(reason)}
              whileTap={{ scale: 0.96 }}
              className={`min-h-[76px] p-3.5 rounded-xl text-left transition-all border cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#be123c] text-white border-[#be123c]'
                  : isOpened
                  ? 'bg-[#fff5f7] text-[#2d1b22] border-[#eabdc8]'
                  : 'bg-white text-[#2d1b22] border-[#eee0e4] hover:border-[#dfb5c0]'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`text-[11px] font-medium ${
                    isSelected ? 'text-rose-100' : 'text-[#92717e]'
                  }`}
                >
                  {reason.label}
                </span>
                {isOpened ? (
                  <MailOpen
                    className={`w-4 h-4 ${
                      isSelected ? 'text-rose-100' : 'text-[#be123c]'
                    }`}
                  />
                ) : (
                  <Heart className="w-4 h-4 text-[#d4a5b2]" />
                )}
              </div>

              <span
                className={`text-xs font-semibold leading-snug mt-1.5 line-clamp-2 ${
                  isSelected ? 'text-white' : 'text-[#2d1b22]'
                }`}
              >
                {isOpened ? reason.title : 'Tap to unfold'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Unfolded Note Reading Stage */}
      <div className="w-full max-w-sm min-h-[138px]">
        <AnimatePresence mode="wait">
          {activeNote ? (
            <motion.div
              key={activeNote.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-[#fff8f9] border border-[#f0d6dd] p-5 text-left"
            >
              <div className="flex items-center justify-between text-xs text-[#be123c] font-medium">
                <span>{activeNote.label}</span>
                <span className="font-editorial italic text-sm">
                  {activeNote.footer}
                </span>
              </div>
              <h3 className="font-editorial text-lg font-semibold text-[#2d1b22] mt-1">
                {activeNote.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b313c]">
                {activeNote.note}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-dashed border-[#e7cdd4] bg-[#fffbfc] p-5 text-center flex flex-col items-center justify-center min-h-[138px]"
            >
              <Heart className="w-5 h-5 text-[#d79aa9] mb-2" />
              <p className="text-sm font-medium text-[#684955]">
                Pick any little envelope above to read what makes you unforgettable
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bonus Secret Confession Unlocked at 3+ notes */}
      <AnimatePresence>
        {bonusUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm mt-3 px-4 py-3 rounded-xl bg-[#fff0f3] text-xs text-[#684955] text-center"
          >
            <span className="font-semibold text-[#be123c]">Secret P.S. unlocked:</span>{' '}
            Even if I filled a hundred jars, I would still find a new reason to adore you tomorrow, Aachu.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter Navigation */}
      <div className="w-full max-w-sm mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playChime(493.88);
            onBack();
          }}
          className="min-h-[48px] px-4 rounded-xl border border-[#e7d0d6] bg-white hover:bg-[#fff6f8] text-[#684955] text-sm font-medium transition-colors active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playChime(739.99);
            onNext();
          }}
          className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>Read My Confession</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
