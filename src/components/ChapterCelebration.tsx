'use client';

import React, { useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  Heart,
  Mail,
  MessageCircle,
  Music,
  RotateCcw,
} from 'lucide-react';
import { CELEBRATION_STAMPS } from '@/data/storyData';
import { downloadKeepsakeCard } from '@/lib/keepsakeCanvas';
import { soundEngine } from '@/lib/sound';

interface ChapterCelebrationProps {
  onRevisitStart: () => void;
  onSaveNote?: (stamp: string, note: string) => void;
}

export function ChapterCelebration({
  onRevisitStart,
  onSaveNote,
}: ChapterCelebrationProps) {
  const [selectedStamp, setSelectedStamp] = useState(CELEBRATION_STAMPS[0]);
  const [customNote, setCustomNote] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const fireCelebrationConfetti = useCallback(() => {
    const colors = ['#e11d48', '#fb7185', '#f472b6', '#f59e0b', '#ffe4e6'];

    void confetti({
      particleCount: 65,
      spread: 72,
      origin: { y: 0.62 },
      colors,
    });

    window.setTimeout(() => {
      void confetti({
        particleCount: 40,
        angle: 60,
        spread: 58,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      void confetti({
        particleCount: 40,
        angle: 120,
        spread: 58,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 260);
  }, []);

  useEffect(() => {
    fireCelebrationConfetti();
  }, [fireCelebrationConfetti]);

  const buildReplyText = () => {
    const replyParts = [
      `YES!! ${selectedStamp}.`,
      customNote.trim() ? `"${customNote.trim()}"` : '',
      `— Aachu (From "Yhan bhi AI" to forever)`,
    ].filter(Boolean);
    return replyParts.join(' ');
  };

  const handleSaveKeepsake = () => {
    soundEngine.playChime(783.99);
    onSaveNote?.(selectedStamp, customNote);
    downloadKeepsakeCard({
      dateLabel: todayLabel,
      selectedStamp,
      customNote,
    });
    showToast('Keepsake card saved to your device');
  };

  const handleCopyReply = async () => {
    onSaveNote?.(selectedStamp, customNote);
    const fullText = buildReplyText();

    try {
      await navigator.clipboard.writeText(fullText);
      soundEngine.playHeartPop();
      setCopied(true);
      showToast('Sweet reply copied — paste & send it to me!');
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      showToast('Take a screenshot of this keepsake & send it to me!');
    }
  };

  const handleReplayMusic = () => {
    soundEngine.playCelebrationFanfare();
    fireCelebrationConfetti();
  };

  const replyTextEncoded = encodeURIComponent(buildReplyText());
  const emailSubjectEncoded = encodeURIComponent('Aachu Said YES! 💖');
  const whatsappHref = `https://wa.me/?text=${replyTextEncoded}`;
  const mailtoHref = `mailto:pushkargupta808@gmail.com?subject=${emailSubjectEncoded}&body=${replyTextEncoded}`;

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-xs font-medium tracking-wide text-[#be123c] mb-3">
        She Said Yes · Forever Starts Today
      </p>

      {/* Wax Seal Emblem */}
      <motion.div
        initial={{ scale: 0.65, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="w-16 h-16 rounded-full bg-[#be123c] text-white flex items-center justify-center shadow-lg shadow-rose-900/20 mb-4"
      >
        <Heart className="w-8 h-8 fill-rose-100 text-rose-100" />
      </motion.div>

      <h2 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#2d1b22] leading-tight max-w-md">
        You just made me the happiest person alive, Aachu
      </h2>

      <p className="text-sm text-[#5b3d49] mt-2 leading-relaxed max-w-sm">
        From a goofy <span className="font-semibold text-[#be123c]">&quot;Yhan bhi AI&quot;</span>{' '}
        message on a dating app to promising you my whole life—best match in history.
      </p>

      {/* Official Keepsake Certificate Block */}
      <div className="w-full max-w-sm mt-5 pt-4 pb-4 border-y border-[#f0d8de] text-left">
        <div className="flex items-center justify-between text-xs text-[#92717e] mb-2">
          <span className="font-semibold text-[#2d1b22]">
            Official Keepsake · Aachu &amp; Me
          </span>
          <span className="tabular-nums">{todayLabel}</span>
        </div>

        <p className="text-xs leading-relaxed text-[#5b3d49]">
          Lifetime privileges unlocked: unlimited late-night dessert runs, someone
          who listens to every story with his whole heart, and daily reminders of
          how extraordinary you are.
        </p>

        {/* Interactive Mood Stamp Selector */}
        <div className="mt-4">
          <p className="text-xs font-medium text-[#684955] mb-2">
            Pick your official stamp for our keepsake:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {CELEBRATION_STAMPS.map((stamp) => {
              const active = selectedStamp === stamp;
              return (
                <button
                  key={stamp}
                  type="button"
                  onClick={() => {
                    soundEngine.playHeartPop();
                    setSelectedStamp(stamp);
                    onSaveNote?.(stamp, customNote);
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors border cursor-pointer ${
                    active
                      ? 'bg-[#be123c] text-white border-[#be123c]'
                      : 'bg-white text-[#4f3540] border-[#ebd7dc] hover:bg-[#fff6f8]'
                  }`}
                >
                  {stamp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Personal Reaction Input */}
        <div className="mt-3.5">
          <label
            htmlFor="aachu-note"
            className="block text-xs font-medium text-[#684955] mb-1.5"
          >
            Leave a tiny note for me on the card (optional):
          </label>
          <input
            id="aachu-note"
            type="text"
            maxLength={72}
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
            onBlur={() => {
              if (customNote.trim()) {
                onSaveNote?.(selectedStamp, customNote);
              }
            }}
            placeholder="Write your first message as my girlfriend..."
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#e7cdd4] text-sm text-[#2d1b22] placeholder:text-[#ad8d99] focus:outline-none focus:border-[#be123c]"
          />
        </div>
      </div>

      {/* Inline Toast Feedback (Never window.alert) */}
      {toastMessage && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="mt-3 text-xs font-semibold text-[#be123c]"
        >
          {toastMessage}
        </motion.p>
      )}

      {/* Keepsake & Direct Reply Actions */}
      <div className="w-full max-w-sm mt-4 space-y-2.5">
        <button
          type="button"
          onClick={handleSaveKeepsake}
          className="w-full min-h-[48px] px-5 rounded-xl bg-[#be123c] hover:bg-[#9f1239] text-white text-sm font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Save Keepsake Card (PNG)</span>
        </button>

        {/* Direct one-tap WhatsApp / Email buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onSaveNote?.(selectedStamp, customNote)}
            className="min-h-[44px] px-3 rounded-xl border border-[#e7d0d6] bg-[#fff5f7] hover:bg-[#ffe8ed] text-[#be123c] text-xs font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send on WhatsApp</span>
          </a>

          <a
            href={mailtoHref}
            onClick={() => onSaveNote?.(selectedStamp, customNote)}
            className="min-h-[44px] px-3 rounded-xl border border-[#e7d0d6] bg-[#fff5f7] hover:bg-[#ffe8ed] text-[#be123c] text-xs font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            <span>Email My Yes</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyReply}
            className="min-h-[44px] px-3 rounded-xl border border-[#e7d0d6] bg-white hover:bg-[#fff6f8] text-[#4f3540] text-xs font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#be123c]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Reply</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplayMusic}
            className="min-h-[44px] px-3 rounded-xl border border-[#e7d0d6] bg-white hover:bg-[#fff6f8] text-[#4f3540] text-xs font-semibold transition-colors active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Music className="w-4 h-4" />
            <span>Replay Music</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playChime(523.25);
            onRevisitStart();
          }}
          className="w-full min-h-[44px] text-xs font-medium text-[#92717e] hover:text-[#2d1b22] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Read our story again from the start</span>
        </button>
      </div>
    </div>
  );
}
