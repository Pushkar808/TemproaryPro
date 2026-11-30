'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { MEMORY_DECK } from '@/data/storyData';
import { MemoryIllustration } from './CuteIllustrations';
import { soundEngine } from '@/lib/sound';

interface ChapterMemoriesProps {
  onBack: () => void;
  onNext: () => void;
}

export function ChapterMemories({ onBack, onNext }: ChapterMemoriesProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [stampedIds, setStampedIds] = useState<Record<string, boolean>>({});
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);

  const current = MEMORY_DECK[index];
  const isStamped = Boolean(stampedIds[current.id]);

  const goTo = (nextIndex: number, dir: number) => {
    const wrapped = (nextIndex + MEMORY_DECK.length) % MEMORY_DECK.length;
    setDirection(dir);
    setIndex(wrapped);
    setVisitedIndices((prev) => (prev.includes(wrapped) ? prev : [...prev, wrapped]));
    soundEngine.playChime(523.25 + wrapped * 55);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55) {
      goTo(index + 1, 1);
    } else if (info.offset.x > 55) {
      goTo(index - 1, -1);
    }
  };

  const toggleHeartStamp = () => {
    soundEngine.playHeartPop();
    setStampedIds((prev) => ({
      ...prev,
      [current.id]: !prev[current.id],
    }));
  };

  const allSeen = visitedIndices.length === MEMORY_DECK.length;

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex items-center justify-between text-xs text-[#92717e] mb-2">
        <span>Chapter 02 · Our Story</span>
        <span className="tabular-nums font-medium">
          {index + 1} / {MEMORY_DECK.length}
        </span>
      </div>

      <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#2d1b22] text-center leading-tight mb-1">
        Moments that quietly stole my heart
      </h2>
      <p className="text-xs text-[#684955] text-center mb-5">
        Swipe the polaroid left or right, or tap the heart to stamp your favorites
      </p>

      {/* Interactive Swipeable Polaroid Stage */}
      <div className="relative w-full max-w-sm min-h-[370px] flex items-center justify-center touch-pan-y">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.article
            key={current.id}
            custom={direction}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.28}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: direction * 46, rotate: direction * 2.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -direction * 46, rotate: -direction * 2.5 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full rounded-2xl bg-white border border-[#eed8de] p-4 pb-5 shadow-sm select-none cursor-grab active:cursor-grabbing"
          >
            {/* Polaroid Illustration Window */}
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#fff4f6]">
              <MemoryIllustration variant={current.illustrationKey} />

              {/* Heart Stamp Button (44x44 touch target) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleHeartStamp();
                }}
                aria-label={
                  isStamped
                    ? `Remove heart stamp from ${current.title}`
                    : `Stamp ${current.title} as a favorite memory`
                }
                className="absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] rounded-full bg-white/90 backdrop-blur-sm border border-[#f1dfe3] flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isStamped
                      ? 'fill-[#e11d48] text-[#e11d48]'
                      : 'text-[#92717e] hover:text-[#be123c]'
                  }`}
                />
              </button>

              {/* Stamped Overlay Note */}
              <AnimatePresence>
                {isStamped && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
                    animate={{ opacity: 1, scale: 1, rotate: -8 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="absolute bottom-2.5 left-3 px-2.5 py-1 rounded-md bg-[#be123c]/92 text-white text-[11px] font-medium tracking-wide"
                  >
                    {current.stampText}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Polaroid Editorial Copy */}
            <div className="mt-4 px-1">
              <div className="flex items-center gap-2 text-xs text-[#92717e]">
                <span className="font-medium text-[#be123c]">{current.chapterTag}</span>
                <span aria-hidden="true">·</span>
                <span>{current.caption}</span>
              </div>

              <h3 className="font-editorial text-xl font-semibold text-[#2d1b22] mt-1">
                {current.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#4f3540]">
                {current.story}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Polaroid Deck Controls */}
      <div className="w-full max-w-sm flex items-center justify-between mt-4">
        <button
          type="button"
          onClick={() => goTo(index - 1, -1)}
          aria-label="Previous memory"
          className="min-w-[44px] min-h-[44px] rounded-xl border border-[#ebd7dc] bg-white hover:bg-[#fff6f8] text-[#684955] flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Interactive Dot Stepper */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Memory cards">
          {MEMORY_DECK.map((mem, idx) => (
            <button
              key={mem.id}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`View ${mem.title}`}
              onClick={() => goTo(idx, idx > index ? 1 : -1)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === index
                  ? 'w-7 bg-[#be123c]'
                  : visitedIndices.includes(idx)
                  ? 'w-2.5 bg-[#f4a9ba]'
                  : 'w-2.5 bg-[#e6cfd5]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1, 1)}
          aria-label="Next memory"
          className="min-w-[44px] min-h-[44px] rounded-xl border border-[#ebd7dc] bg-white hover:bg-[#fff6f8] text-[#684955] flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Chapter Actions */}
      <div className="w-full max-w-sm mt-6 flex items-center gap-3">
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
            soundEngine.playChime(698.46);
            onNext();
          }}
          className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>{allSeen ? 'Why You Feel So Special' : 'Next: Why You'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
