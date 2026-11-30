'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Heart } from 'lucide-react';
import { LIFETIME_PROMISES } from '@/data/storyData';
import { soundEngine } from '@/lib/sound';

interface ChapterForeverLetterProps {
  onBack: () => void;
  onNext: () => void;
}

export function ChapterForeverLetter({ onBack, onNext }: ChapterForeverLetterProps) {
  const [sealedPromises, setSealedPromises] = useState<string[]>([
    LIFETIME_PROMISES[0].id,
  ]);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [heartbeatUnlocked, setHeartbeatUnlocked] = useState(false);

  const rafRef = useRef<number | null>(null);
  const beatIntervalRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);

  const togglePromise = (id: string) => {
    soundEngine.playHeartPop();
    setSealedPromises((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stopHolding = () => {
    setIsHolding(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (beatIntervalRef.current !== null) {
      window.clearInterval(beatIntervalRef.current);
      beatIntervalRef.current = null;
    }
    if (!heartbeatUnlocked) {
      setHoldProgress(0);
    }
  };

  const startHolding = () => {
    if (heartbeatUnlocked) {
      soundEngine.playChime(783.99);
      onNext();
      return;
    }

    setIsHolding(true);
    holdStartRef.current = performance.now();
    soundEngine.playHeartbeat();

    beatIntervalRef.current = window.setInterval(() => {
      soundEngine.playHeartbeat();
    }, 620);

    const durationMs = 1500;
    const tick = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setHoldProgress(pct);

      if (pct >= 100) {
        setHeartbeatUnlocked(true);
        setIsHolding(false);
        if (beatIntervalRef.current !== null) {
          window.clearInterval(beatIntervalRef.current);
          beatIntervalRef.current = null;
        }
        soundEngine.playEnvelopeOpen();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (beatIntervalRef.current !== null) {
        window.clearInterval(beatIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex items-center justify-between text-xs text-[#92717e] mb-2">
        <span>Chapter 04 · My Confession</span>
        <span className="tabular-nums font-medium">
          {sealedPromises.length} / {LIFETIME_PROMISES.length} promises sealed
        </span>
      </div>

      <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#2d1b22] text-center leading-tight">
        I do not just want a moment—I want a whole life with you
      </h2>

      {/* Sincere Confession Prose */}
      <div className="w-full max-w-sm mt-4 pb-4 border-b border-[#f1dfe3] text-left space-y-3 text-[14.5px] leading-relaxed text-[#422a33]">
        <p>
          Aachu, I wanted to stop hiding behind playful texts and tell you honestly
          how I feel. Being with you has quietly reshaped what happiness looks like
          to me.
        </p>
        <p>
          You make me feel seen, calm, and ridiculously lucky. I do not want to just
          pass time with you—I want to build a life with you, grow alongside you,
          and still be making you laugh decades from now.
        </p>
      </div>

      {/* Interactive Lifetime Promises Checklist */}
      <div className="w-full max-w-sm mt-4 text-left">
        <p className="text-xs font-medium text-[#92717e] mb-2.5">
          My promises to you · Tap each one to seal it
        </p>

        <div className="divide-y divide-[#f3e3e7]">
          {LIFETIME_PROMISES.map((promise) => {
            const sealed = sealedPromises.includes(promise.id);
            return (
              <button
                key={promise.id}
                type="button"
                onClick={() => togglePromise(promise.id)}
                className="w-full py-3 flex items-start gap-3 text-left transition-colors hover:bg-[#fff7f9] rounded-lg px-1.5 -mx-1.5 cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors border ${
                    sealed
                      ? 'bg-[#be123c] border-[#be123c] text-white'
                      : 'bg-white border-[#dcbdc6] text-transparent'
                  }`}
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold text-[#2d1b22] leading-snug">
                    {promise.title}
                  </span>
                  <span className="block text-xs text-[#684955] mt-0.5 leading-relaxed">
                    {promise.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Interactive Heartbeat Hold Widget */}
      <div className="w-full max-w-sm mt-5 pt-4 border-t border-[#f1dfe3] flex flex-col items-center">
        <motion.button
          type="button"
          onPointerDown={startHolding}
          onPointerUp={stopHolding}
          onPointerLeave={stopHolding}
          onPointerCancel={stopHolding}
          animate={
            isHolding
              ? { scale: [1, 1.07, 1] }
              : heartbeatUnlocked
              ? { scale: 1 }
              : { scale: [1, 1.02, 1] }
          }
          transition={{ duration: isHolding ? 0.55 : 2.2, repeat: heartbeatUnlocked ? 0 : Infinity }}
          className="relative w-full min-h-[56px] rounded-2xl overflow-hidden border border-[#e7c2cc] bg-[#fff5f7] px-4 py-3 flex items-center justify-center gap-2.5 select-none touch-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#be123c]"
        >
          {/* Progress Fill */}
          <div
            className="absolute inset-y-0 left-0 bg-[#be123c]/16 transition-none pointer-events-none"
            style={{ width: `${heartbeatUnlocked ? 100 : holdProgress}%` }}
          />
          <Heart
            className={`relative z-10 w-5 h-5 transition-colors ${
              heartbeatUnlocked || isHolding
                ? 'fill-[#be123c] text-[#be123c]'
                : 'text-[#be123c]'
            }`}
          />
          <span className="relative z-10 text-xs sm:text-sm font-semibold text-[#881337]">
            {heartbeatUnlocked
              ? 'My heart beats for you — ready for the question'
              : isHolding
              ? 'Keep holding... feel how fast it beats for you'
              : 'Press & hold here to feel my heartbeat'}
          </span>
        </motion.button>
      </div>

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
            soundEngine.playChime(783.99);
            onNext();
          }}
          className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>Ask Me The Question</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
