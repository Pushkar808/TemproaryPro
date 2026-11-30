import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';

type StoryEventType =
  | 'opened_app'
  | 'opened_envelope'
  | 'viewed_chapter'
  | 'dodged_no'
  | 'said_yes'
  | 'updated_note'
  | 'left_page';

const ALLOWED_EVENTS = new Set<StoryEventType>([
  'opened_app',
  'opened_envelope',
  'viewed_chapter',
  'dodged_no',
  'said_yes',
  'updated_note',
  'left_page',
]);

export interface RecordedEvent {
  id: string;
  timestamp: string;
  sessionId: string;
  event: StoryEventType;
  chapterLabel?: string;
  dodgeCount?: number;
  stamp?: string;
  note?: string;
}

const STORAGE_PATH = path.join('/tmp', 'aachu-confession-events.json');
let memoryFallback: RecordedEvent[] = [];

async function readEvents(): Promise<RecordedEvent[]> {
  try {
    const raw = await fs.readFile(STORAGE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryFallback = parsed;
      return parsed;
    }
  } catch {
    // File may not exist yet
  }
  return memoryFallback;
}

async function writeEvents(events: RecordedEvent[]): Promise<void> {
  const capped = events.slice(-200);
  memoryFallback = capped;
  try {
    await fs.writeFile(STORAGE_PATH, JSON.stringify(capped, null, 2), 'utf8');
  } catch {
    // Fall back to memory only if /tmp write fails
  }
}

function cleanString(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : undefined;
}

function formatAlertMessage(rec: RecordedEvent): { subject: string; text: string } {
  const timeStr = new Date(rec.timestamp).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  switch (rec.event) {
    case 'said_yes':
      return {
        subject: 'Aachu SAID YES! 💖',
        text: `Aachu just tapped YES at ${timeStr}!${
          rec.dodgeCount ? ` (She playfully tried dodging No ${rec.dodgeCount} times first!)` : ''
        }`,
      };
    case 'updated_note':
      return {
        subject: 'Aachu left a note on her Yes keepsake 💌',
        text: `At ${timeStr}, Aachu picked stamp "${rec.stamp || '—'}" and wrote: "${
          rec.note || '(no text note)'
        }"`,
      };
    case 'opened_envelope':
      return {
        subject: 'Aachu broke the wax seal & opened your letter 💌',
        text: `Aachu opened your sealed letter at ${timeStr}.`,
      };
    case 'viewed_chapter':
      return {
        subject: `Aachu reached: ${rec.chapterLabel || 'next chapter'}`,
        text: `At ${timeStr}, Aachu moved to "${rec.chapterLabel || 'a chapter'}".`,
      };
    case 'dodged_no':
      return {
        subject: 'Aachu tapped the No button (it dodged!) 🙈',
        text: `At ${timeStr}, Aachu playfully tapped No (attempt #${rec.dodgeCount ?? 1}).`,
      };
    case 'left_page':
      return {
        subject: 'Aachu left the page before answering',
        text: `At ${timeStr}, Aachu closed or left the page while on "${
          rec.chapterLabel || 'the storybook'
        }".`,
      };
    default:
      return {
        subject: 'Aachu opened your storybook link ✨',
        text: `Aachu just opened the page at ${timeStr}.`,
      };
  }
}

async function dispatchExternalAlerts(rec: RecordedEvent): Promise<void> {
  // Only push external notifications on meaningful moments so inbox stays clean
  const notifyWorthy =
    rec.event === 'opened_envelope' ||
    rec.event === 'said_yes' ||
    rec.event === 'updated_note' ||
    rec.event === 'left_page' ||
    (rec.event === 'viewed_chapter' &&
      rec.chapterLabel?.toLowerCase().includes('question'));

  if (!notifyWorthy) return;

  const { subject, text } = formatAlertMessage(rec);
  const recipientEmail =
    process.env.NOTIFY_EMAIL?.trim() || 'pushkargupta808@gmail.com';
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const ntfyTopic = process.env.NTFY_TOPIC?.trim();
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL?.trim();

  const tasks: Promise<unknown>[] = [];

  if (resendKey) {
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'For Aachu <onboarding@resend.dev>',
          to: [recipientEmail],
          subject,
          text,
        }),
      }).catch(() => null)
    );
  }

  if (ntfyTopic) {
    tasks.push(
      fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: 'POST',
        headers: {
          Title: subject,
        },
        body: text,
      }).catch(() => null)
    );
  }

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**${subject}**\n${text}`,
          text: `${subject}\n${text}`,
        }),
      }).catch(() => null)
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const rawEvent = body?.event;
    if (typeof rawEvent !== 'string' || !ALLOWED_EVENTS.has(rawEvent as StoryEventType)) {
      return NextResponse.json({ error: 'Invalid event' }, { status: 400 });
    }

    const sessionId = cleanString(body.sessionId, 64) || 'anonymous';
    const chapterLabel = cleanString(body.chapterLabel, 80);
    const stamp = cleanString(body.stamp, 80);
    const note = cleanString(body.note, 200);
    const dodgeCount =
      typeof body.dodgeCount === 'number' && Number.isFinite(body.dodgeCount)
        ? Math.max(0, Math.min(99, Math.floor(body.dodgeCount)))
        : undefined;

    const record: RecordedEvent = {
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      sessionId,
      event: rawEvent as StoryEventType,
      chapterLabel,
      dodgeCount,
      stamp,
      note,
    };

    const existing = await readEvents();
    await writeEvents([...existing, record]);
    await dispatchExternalAlerts(record);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}

export async function GET() {
  const events = await readEvents();

  const saidYesEvent = [...events].reverse().find((e) => e.event === 'said_yes');
  const latestNoteEvent = [...events]
    .reverse()
    .find((e) => e.event === 'updated_note');
  const leftEvent = [...events].reverse().find((e) => e.event === 'left_page');
  const latestEvent = events[events.length - 1] ?? null;

  let status: 'answered_yes' | 'left_before_answering' | 'in_progress' | 'waiting' =
    'waiting';

  if (saidYesEvent) {
    status = 'answered_yes';
  } else if (
    leftEvent &&
    latestEvent &&
    leftEvent.id === latestEvent.id
  ) {
    status = 'left_before_answering';
  } else if (events.length > 0) {
    status = 'in_progress';
  }

  return NextResponse.json({
    status,
    saidYesAt: saidYesEvent?.timestamp ?? null,
    selectedStamp: latestNoteEvent?.stamp ?? null,
    customNote: latestNoteEvent?.note ?? null,
    maxDodgeCount: events.reduce(
      (max, e) => (e.dodgeCount && e.dodgeCount > max ? e.dodgeCount : max),
      0
    ),
    lastChapter:
      [...events].reverse().find((e) => e.chapterLabel)?.chapterLabel ?? null,
    channelsConfigured: {
      email: Boolean(process.env.RESEND_API_KEY?.trim()),
      ntfyPush: Boolean(process.env.NTFY_TOPIC?.trim()),
      webhook: Boolean(process.env.NOTIFY_WEBHOOK_URL?.trim()),
      recipientEmail:
        process.env.NOTIFY_EMAIL?.trim() || 'pushkargupta808@gmail.com',
    },
    events: [...events].reverse().slice(0, 50),
  });
}

export async function DELETE() {
  await writeEvents([]);
  return NextResponse.json({ ok: true });
}
