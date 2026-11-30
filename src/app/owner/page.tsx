'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Clock,
  Heart,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';

interface RecordedEvent {
  id: string;
  timestamp: string;
  sessionId: string;
  event: string;
  chapterLabel?: string;
  dodgeCount?: number;
  stamp?: string;
  note?: string;
}

interface StatusPayload {
  status: 'answered_yes' | 'left_before_answering' | 'in_progress' | 'waiting';
  saidYesAt: string | null;
  selectedStamp: string | null;
  customNote: string | null;
  maxDodgeCount: number;
  lastChapter: string | null;
  channelsConfigured: {
    email: boolean;
    ntfyPush: boolean;
    webhook: boolean;
    recipientEmail: string;
  };
  events: RecordedEvent[];
}

function formatLocalTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function describeEvent(ev: RecordedEvent): string {
  switch (ev.event) {
    case 'said_yes':
      return 'Tapped YES! 🎉';
    case 'updated_note':
      return `Saved keepsake note${ev.stamp ? ` · "${ev.stamp}"` : ''}`;
    case 'opened_envelope':
      return 'Broke the wax seal & opened the letter';
    case 'viewed_chapter':
      return `Viewed chapter: ${ev.chapterLabel || 'Unknown'}`;
    case 'dodged_no':
      return `Tried tapping No (dodged #${ev.dodgeCount ?? 1})`;
    case 'left_page':
      return `Left page while on: ${ev.chapterLabel || 'Storybook'}`;
    default:
      return 'Opened your storybook link';
  }
}

export default function OwnerStatusPage() {
  const [data, setData] = useState<StatusPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/notify', { cache: 'no-store' });
      if (res.ok) {
        const json = (await res.json()) as StatusPayload;
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleClearLogs = async () => {
    setClearing(true);
    try {
      await fetch('/api/notify', { method: 'DELETE' });
      await loadStatus();
    } finally {
      setClearing(false);
    }
  };

  const statusMeta = {
    answered_yes: {
      title: 'She Said YES!',
      subtitle: data?.saidYesAt
        ? `Confirmed at ${formatLocalTime(data.saidYesAt)}`
        : 'Answer recorded',
      tone: 'bg-[#fff0f3] border-[#f2cbd5] text-[#be123c]',
      icon: Heart,
    },
    left_before_answering: {
      title: 'Left Before Answering',
      subtitle: data?.lastChapter
        ? `Last seen at: ${data.lastChapter}`
        : 'Closed tab before tapping Yes',
      tone: 'bg-amber-50 border-amber-200 text-amber-800',
      icon: Clock,
    },
    in_progress: {
      title: 'Currently Reading',
      subtitle: data?.lastChapter
        ? `Active around: ${data.lastChapter}`
        : 'Browsing your storybook',
      tone: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      icon: CheckCircle2,
    },
    waiting: {
      title: 'Waiting For Aachu To Open',
      subtitle: 'No visits recorded yet (or logs cleared before sending).',
      tone: 'bg-white border-[#ead6dc] text-[#684955]',
      icon: Clock,
    },
  }[data?.status ?? 'waiting'];

  const StatusIcon = statusMeta.icon;

  return (
    <div className="min-h-screen stationery-bg text-[#2d1b22] px-4 py-6 sm:py-10">
      <div className="max-w-xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="min-h-[44px] px-3 rounded-xl bg-white border border-[#ebd7dc] text-xs font-semibold text-[#684955] hover:text-[#2d1b22] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Story</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadStatus()}
              disabled={loading}
              className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#ebd7dc] text-xs font-semibold text-[#2d1b22] hover:bg-[#fff6f8] flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => void handleClearLogs()}
              disabled={clearing}
              className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#ebd7dc] text-xs font-semibold text-[#92717e] hover:text-[#be123c] flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main Answer Summary Card */}
        <section className={`rounded-3xl border p-6 shadow-sm ${statusMeta.tone}`}>
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center shrink-0">
              <StatusIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium opacity-80">
                Private Answer Tracker (Only visible at /owner)
              </p>
              <h1 className="font-editorial text-2xl font-semibold mt-0.5">
                {statusMeta.title}
              </h1>
              <p className="text-xs mt-1 opacity-90">{statusMeta.subtitle}</p>
            </div>
          </div>

          {data && (data.selectedStamp || data.customNote || data.maxDodgeCount > 0) && (
            <div className="mt-5 pt-4 border-t border-black/10 space-y-2 text-xs">
              {data.selectedStamp && (
                <p>
                  <span className="font-semibold">Stamp picked:</span>{' '}
                  {data.selectedStamp}
                </p>
              )}
              {data.customNote && (
                <p>
                  <span className="font-semibold">Her note:</span> &ldquo;
                  {data.customNote}&rdquo;
                </p>
              )}
              {data.maxDodgeCount > 0 && (
                <p>
                  <span className="font-semibold">Playful &quot;No&quot; taps:</span>{' '}
                  {data.maxDodgeCount}
                </p>
              )}
            </div>
          )}
        </section>

        {/* Alert Channels Status */}
        <section className="rounded-3xl bg-white border border-[#f0dce1] p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#2d1b22] mb-2">
            <Bell className="w-4 h-4 text-[#be123c]" />
            <span>Instant Alert Channels</span>
          </div>
          <p className="text-xs text-[#684955] leading-relaxed">
            Every interaction is saved here automatically. To also receive an
            automatic email or phone push notification the second Aachu opens the
            letter or says Yes, add any of these in your AI Studio Secrets:
          </p>

          <div className="mt-3 divide-y divide-[#f3e3e7] text-xs">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-medium text-[#2d1b22]">
                <Mail className="w-3.5 h-3.5 text-[#be123c]" />
                <span>
                  Email via Resend (<code>RESEND_API_KEY</code>)
                </span>
              </span>
              <span
                className={
                  data?.channelsConfigured.email
                    ? 'font-semibold text-emerald-700'
                    : 'text-[#92717e]'
                }
              >
                {data?.channelsConfigured.email
                  ? `Active (${data.channelsConfigured.recipientEmail})`
                  : 'Optional'}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-medium text-[#2d1b22]">
                Free Phone Push (<code>NTFY_TOPIC</code> via ntfy.sh)
              </span>
              <span
                className={
                  data?.channelsConfigured.ntfyPush
                    ? 'font-semibold text-emerald-700'
                    : 'text-[#92717e]'
                }
              >
                {data?.channelsConfigured.ntfyPush ? 'Active' : 'Optional'}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <span className="font-medium text-[#2d1b22]">
                Webhook Alert (<code>NOTIFY_WEBHOOK_URL</code>)
              </span>
              <span
                className={
                  data?.channelsConfigured.webhook
                    ? 'font-semibold text-emerald-700'
                    : 'text-[#92717e]'
                }
              >
                {data?.channelsConfigured.webhook ? 'Active' : 'Optional'}
              </span>
            </div>
          </div>
        </section>

        {/* Activity Timeline */}
        <section className="rounded-3xl bg-white border border-[#f0dce1] p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-[#2d1b22] mb-3">
            Live Activity Timeline
          </h2>

          {!data || data.events.length === 0 ? (
            <p className="text-xs text-[#92717e] py-4 text-center">
              No activity yet. Tap &quot;Reset&quot; after testing before sending
              the link to Aachu.
            </p>
          ) : (
            <ul className="divide-y divide-[#f3e3e7] text-xs">
              {data.events.map((ev) => (
                <li key={ev.id} className="py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#2d1b22]">{describeEvent(ev)}</p>
                    {ev.note && (
                      <p className="text-[#be123c] mt-0.5">&ldquo;{ev.note}&rdquo;</p>
                    )}
                  </div>
                  <span className="text-[11px] text-[#92717e] whitespace-nowrap shrink-0 tabular-nums">
                    {formatLocalTime(ev.timestamp)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
