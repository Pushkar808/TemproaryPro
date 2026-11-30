'use client';

export type StoryEventType =
  | 'opened_app'
  | 'opened_envelope'
  | 'viewed_chapter'
  | 'dodged_no'
  | 'said_yes'
  | 'updated_note'
  | 'left_page';

export interface StoryEventPayload {
  sessionId: string;
  event: StoryEventType;
  chapterLabel?: string;
  dodgeCount?: number;
  stamp?: string;
  note?: string;
}

export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'server';
  try {
    const existing = window.sessionStorage.getItem('aachu_story_session');
    if (existing) return existing;
    const created = `aachu_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    window.sessionStorage.setItem('aachu_story_session', created);
    return created;
  } catch {
    return `aachu_${Date.now().toString(36)}`;
  }
}

export function sendStoryEvent(payload: StoryEventPayload): void {
  if (typeof window === 'undefined') return;
  try {
    void fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Silent best-effort notification
  }
}

export function sendLeaveBeacon(payload: StoryEventPayload): void {
  if (typeof window === 'undefined') return;
  try {
    const body = JSON.stringify(payload);
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon('/api/notify', blob);
    } else {
      void fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      });
    }
  } catch {
    // Silent
  }
}
