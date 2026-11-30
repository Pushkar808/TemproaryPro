'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Heart, Flower2, BookOpen, PawPrint } from 'lucide-react';
import { STORY_CHAPTERS } from '@/data/storyData';
import { AmbientPetals } from './AmbientPetals';
import { ChapterEnvelope } from './ChapterEnvelope';
import { ChapterMemories } from './ChapterMemories';
import { ChapterSpecialJar } from './ChapterSpecialJar';
import { ChapterForeverLetter } from './ChapterForeverLetter';
import { ChapterProposal } from './ChapterProposal';
import { ChapterCelebration } from './ChapterCelebration';
import { soundEngine } from '@/lib/sound';
import {
  getOrCreateSessionId,
  sendLeaveBeacon,
  sendStoryEvent,
} from '@/lib/notifyClient';

export function ConfessionExperience() {
  const [chapter, setChapter] = useState<number>(0);
  const [hasAccepted, setHasAccepted] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [hugCount, setHugCount] = useState<number>(0);
  const sessionIdRef = useRef<string>('session');
  const didMountRef = useRef<boolean>(false);

  useEffect(() => {
    const sid = getOrCreateSessionId();
    sessionIdRef.current = sid;
    sendStoryEvent({
      sessionId: sid,
      event: 'opened_app',
      chapterLabel: STORY_CHAPTERS[0]?.title,
    });
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const meta = STORY_CHAPTERS[chapter];
    if (meta && chapter < 5) {
      sendStoryEvent({
        sessionId: sessionIdRef.current,
        event: 'viewed_chapter',
        chapterLabel: `${meta.title} (${meta.subtitle})`,
      });
    }
  }, [chapter]);

  useEffect(() => {
    const handlePageHide = () => {
      if (!hasAccepted) {
        const meta = STORY_CHAPTERS[chapter];
        sendLeaveBeacon({
          sessionId: sessionIdRef.current,
          event: 'left_page',
          chapterLabel: meta ? `${meta.title} (${meta.subtitle})` : 'Storybook',
        });
      }
    };
    window.addEventListener('pagehide', handlePageHide);
    return () => window.removeEventListener('pagehide', handlePageHide);
  }, [chapter, hasAccepted]);

  const handleToggleSound = () => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  };

  const navigateTo = (target: number) => {
    if (target === 5 && !hasAccepted) return;
    soundEngine.playChime(523.25 + target * 45);
    setChapter(target);
  };

  const handleAcceptProposal = (dodgeCount: number) => {
    setHasAccepted(true);
    setChapter(5);
    sendStoryEvent({
      sessionId: sessionIdRef.current,
      event: 'said_yes',
      dodgeCount,
      chapterLabel: 'Ask You Properly',
    });
  };

  const handleSendPocketHug = () => {
    soundEngine.playHeartPop();
    setHugCount((prev) => prev + 1);
  };

  const visibleSteps = hasAccepted ? STORY_CHAPTERS : STORY_CHAPTERS.slice(0, 5);
  const activeStep = STORY_CHAPTERS[chapter] ?? STORY_CHAPTERS[0];

  return (
    <div className="min-h-screen stationery-bg relative flex flex-col text-[#2d1b22]">
      <AmbientPetals />

      {/* Compact Sticky Top Bar (56px, well within 15% mobile sticky cap) */}
      <header className="sticky top-0 z-30 h-14 bg-[#fdf7f8]/92 backdrop-blur-md border-b border-[#f1dfe3]">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 text-[#be123c] shrink-0" />
            <span className="font-editorial text-lg font-semibold text-[#2d1b22] whitespace-nowrap truncate">
              For Aachu
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleSendPocketHug}
              aria-label="Send a puppy hug"
              className="min-h-[40px] px-2.5 rounded-xl bg-[#fff0f3] hover:bg-[#ffe3e9] border border-[#f2cbd5] text-[#be123c] text-xs font-semibold transition-transform active:scale-95 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <PawPrint className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {hugCount === 0 ? 'Puppy Hug' : `Hugs · ${hugCount}`}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={muted ? 'Turn sound on' : 'Mute sound'}
              className="min-h-[40px] min-w-[40px] px-2.5 rounded-xl text-xs font-medium text-[#684955] hover:text-[#2d1b22] hover:bg-white/80 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              {muted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#92717e]" />
                  <span className="hidden xs:inline sm:inline">Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#be123c]" />
                  <span className="hidden xs:inline sm:inline">Sound</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Mobile-First SPA Container (Clean 2-col spread on desktop, full interactive mobile stack on phones) */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-3 pb-8 lg:py-10 flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
        {/* Mobile Intro Strip & Chapter Stepper (100% visible on mobile, zero hidden features) */}
        <div className="lg:hidden w-full max-w-md mx-auto mb-3.5">
          <div className="flex items-center justify-between text-xs text-[#684955] mb-2 px-0.5">
            <span className="font-medium text-[#be123c]">
              {activeStep.title} · {activeStep.subtitle}
            </span>
            <span className="tabular-nums text-[#92717e]">
              {chapter + 1}/{visibleSteps.length}
            </span>
          </div>

          <div
            className="grid grid-cols-5 gap-1.5 bg-white/85 border border-[#f0dce1] rounded-2xl p-1.5"
            style={
              hasAccepted
                ? { gridTemplateColumns: 'repeat(6, minmax(0, 1fr))' }
                : undefined
            }
            role="tablist"
            aria-label="Story chapters"
          >
            {visibleSteps.map((step) => {
              const active = chapter === step.id;
              const passed = chapter > step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => navigateTo(step.id)}
                  className={`min-h-[44px] px-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#be123c] text-white'
                      : passed
                      ? 'bg-[#fff2f4] text-[#be123c]'
                      : 'text-[#7c5c68] hover:bg-[#fff7f9]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold tabular-nums leading-none ${
                      active ? 'text-rose-100' : 'text-[#a38490]'
                    }`}
                  >
                    0{step.id + 1}
                  </span>
                  <span className="text-[11px] font-medium leading-none truncate max-w-full">
                    {step.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Editorial Index Rail (Visible on lg+) */}
        <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between sticky top-24 pr-4">
          <div>
            <p className="text-xs font-medium text-[#be123c] tracking-wide mb-2 flex items-center gap-1.5">
              <Flower2 className="w-3.5 h-3.5" />
              <span>A Storybook of Paws, Pages &amp; Petals</span>
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#2d1b22] leading-[1.15]">
              Every little reason I want to spend my life with you, Aachu.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#684955] max-w-md">
              Break the wax seal, turn through our favorite chapters from
              &quot;Yhan bhi AI&quot; onward, unfold the flower notes in the jar,
              feel my heartbeat, and meet me at the final question.
            </p>

            <nav aria-label="Storybook chapters" className="mt-8 divide-y divide-[#f1dfe3]">
              {visibleSteps.map((step, idx) => {
                const isActive = chapter === step.id;
                const isCompleted = chapter > step.id || (step.id === 5 && hasAccepted);

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => navigateTo(step.id)}
                    className={`w-full py-3.5 px-2 flex items-center justify-between text-left transition-colors rounded-lg cursor-pointer ${
                      isActive ? 'bg-white/80' : 'hover:bg-white/45'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`text-xs font-semibold tabular-nums w-6 ${
                          isActive
                            ? 'text-[#be123c]'
                            : isCompleted
                            ? 'text-[#c27387]'
                            : 'text-[#a38490]'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      <div>
                        <span
                          className={`block text-sm font-semibold ${
                            isActive ? 'text-[#2d1b22]' : 'text-[#5b3d49]'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="block text-xs text-[#92717e]">
                          {step.subtitle}
                        </span>
                      </div>
                    </div>

                    {isActive && (
                      <Heart className="w-4 h-4 fill-[#be123c] text-[#be123c] shrink-0" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <p className="mt-8 text-xs text-[#92717e]">
            Tap anywhere on the page for little flowers, puppy paws &amp; hearts.
          </p>
        </aside>

        {/* Interactive Storybook Card Stage */}
        <section
          aria-live="polite"
          className="w-full max-w-md mx-auto lg:max-w-none lg:col-span-7 bg-white border border-[#f0dce1] rounded-3xl p-5 sm:p-8 shadow-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {chapter === 0 && (
                <ChapterEnvelope
                  onNext={() => setChapter(1)}
                  onOpenEnvelope={() =>
                    sendStoryEvent({
                      sessionId: sessionIdRef.current,
                      event: 'opened_envelope',
                      chapterLabel: 'A Sealed Note',
                    })
                  }
                />
              )}
              {chapter === 1 && (
                <ChapterMemories
                  onBack={() => setChapter(0)}
                  onNext={() => setChapter(2)}
                />
              )}
              {chapter === 2 && (
                <ChapterSpecialJar
                  onBack={() => setChapter(1)}
                  onNext={() => setChapter(3)}
                />
              )}
              {chapter === 3 && (
                <ChapterForeverLetter
                  onBack={() => setChapter(2)}
                  onNext={() => setChapter(4)}
                />
              )}
              {chapter === 4 && (
                <ChapterProposal
                  onBack={() => setChapter(3)}
                  onAccept={handleAcceptProposal}
                  onDodgeNo={(count) =>
                    sendStoryEvent({
                      sessionId: sessionIdRef.current,
                      event: 'dodged_no',
                      dodgeCount: count,
                      chapterLabel: 'Ask You Properly',
                    })
                  }
                />
              )}
              {chapter === 5 && (
                <ChapterCelebration
                  onRevisitStart={() => setChapter(0)}
                  onSaveNote={(stamp, note) =>
                    sendStoryEvent({
                      sessionId: sessionIdRef.current,
                      event: 'updated_note',
                      stamp,
                      note,
                    })
                  }
                />
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <footer className="relative z-10 py-4 px-4 text-center text-xs text-[#92717e]">
        From &quot;Yhan bhi AI&quot; to a whole lifetime · Tap anywhere for flowers &amp; paws
      </footer>
    </div>
  );
}
