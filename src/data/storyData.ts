export interface StoryChapterMeta {
  id: number;
  shortLabel: string;
  title: string;
  subtitle: string;
}

export interface MemoryCard {
  id: string;
  chapterTag: string;
  illustrationKey: 'robot' | 'coffee' | 'sakura' | 'umbrella' | 'compass';
  title: string;
  caption: string;
  story: string;
  stampText: string;
}

export interface SpecialReason {
  id: string;
  label: string;
  title: string;
  note: string;
  footer: string;
}

export interface LifetimePromise {
  id: string;
  title: string;
  detail: string;
}

export const STORY_CHAPTERS: StoryChapterMeta[] = [
  {
    id: 0,
    shortLabel: 'Letter',
    title: 'A Sealed Note',
    subtitle: 'For Aachu only',
  },
  {
    id: 1,
    shortLabel: 'Memories',
    title: 'How It Started',
    subtitle: 'From "Yhan bhi AI"',
  },
  {
    id: 2,
    shortLabel: 'Special',
    title: 'Why You',
    subtitle: 'Six reasons you shine',
  },
  {
    id: 3,
    shortLabel: 'Forever',
    title: 'My Confession',
    subtitle: 'A promise for life',
  },
  {
    id: 4,
    shortLabel: 'Question',
    title: 'Ask You Properly',
    subtitle: 'One big question',
  },
  {
    id: 5,
    shortLabel: 'Keepsake',
    title: 'Always Ours',
    subtitle: 'Forever starts today',
  },
];

export const MEMORY_DECK: MemoryCard[] = [
  {
    id: 'yhan-bhi-ai',
    chapterTag: 'Memory 01',
    illustrationKey: 'robot',
    title: 'The First Text: "Yhan bhi AI"',
    caption: 'The goofiest opener that changed everything',
    story:
      'Out of all the smooth lines in the world, I walked into your inbox with "Yhan bhi AI". You laughed, matched my energy without missing a beat, and turned a quirky dating-app hello into my favorite story.',
    stampText: 'Best opener ever',
  },
  {
    id: 'hours-like-minutes',
    chapterTag: 'Memory 02',
    illustrationKey: 'coffee',
    title: 'When Hours Felt Like Minutes',
    caption: 'Late-night talks & effortless hangs',
    story:
      'Normal chats during your exam time slowly turned into those *kabhi kabhi wale calls*, sharing little stories about how our day went, and talking about everything and nothing until neither of us wanted to look at the clock. Somewhere along the way, even the smallest conversations became my favourite part of the day. ❤️',
    stampText: 'Zero awkwardness',
  },
  {
    id: 'little-things',
    chapterTag: 'Memory 03',
    illustrationKey: 'sakura',
    title: 'The Magic In Your Little Details',
    caption: 'Things you do without even realizing',
    story:
      "The way your eyes light up when you get excited while telling a story, your sudden infectious laughter, and the genuine gentleness you carry everywhere. Whether it's the way you take care of your doggies or how thoughtfully you look after the people around you, there's just something really special about the way you care. ❤️",
    stampText: 'Heart stolen',
  },
  {
    id: 'safe-place',
    chapterTag: 'Memory 04',
    illustrationKey: 'umbrella',
    title: 'My Calmest, Safest Place',
    caption: 'Home is a person, and it is you',
    story:
      `On noisy or exhausting days, just seeing your name light up on my phone somehow makes everything slow down. Sometimes your yapping makes me feel like, "Apna sir phod loon," and other times I'm just sitting there thinking, "Yeh kitni cute baatein karti hai!" Honestly, I wouldn't have it any other way. ❤️`,
    stampText: 'Feels like home',
  },
  {
    id: 'whole-life-realization',
    chapterTag: 'Memory 05',
    illustrationKey: 'compass',
    title: 'When I Knew It Was Forever',
    caption: 'Not just a chapter—the whole book',
    story:
      'Somewhere along the way, I stopped imagining just our next date and started picturing every season ahead—rainy drives, silly arguments over dessert, growing older together—and every version had you in it.',
    stampText: 'Always you, Aachu',
  },
];

export const SPECIAL_REASONS: SpecialReason[] = [
  {
    id: 'laugh',
    label: 'Note 01',
    title: 'Your Laugh Resets My World',
    note: 'Hearing you genuinely laugh is my favorite sound alive. Even on my heaviest days, one smile from you makes everything lighter.',
    footer: 'Pure sunshine',
  },
  {
    id: 'warmth',
    label: 'Note 02',
    title: 'Your Rare, Gentle Heart',
    note: 'The kindness and thoughtfulness you show to people or animals around you makes me admire you more every single day. You are deeply, effortlessly good.',
    footer: 'One in a billion',
  },
  {
    id: 'wavelength',
    label: 'Note 03',
    title: 'Our Unmatched Wavelength',
    note: 'From "Yhan bhi AI" to our dumbest inside jokes—around you, I never have to pretend or filter myself. You get me in a way nobody else does.',
    footer: 'My favorite weirdo',
  },
  {
    id: 'eyes',
    label: 'Note 04',
    title: 'The Way You Light Up A Room',
    note: 'It is genuinely unfair how effortlessly you steal my entire attention just by walking in and smiling. I still get butterflies every time I see you.',
    footer: 'Still blushing',
  },
  {
    id: 'presence',
    label: 'Note 05',
    title: 'Quiet Moments Feel Extraordinary',
    note: 'We do not need grand plans to have the best time. Even doing absolutely nothing next to you beats doing anything anywhere else.',
    footer: 'Favorite company',
  },
  {
    id: 'future',
    label: 'Note 06',
    title: 'Every Future Plan Has You In It',
    note: 'Every trip I dream of, every cozy Sunday morning, every milestone I want to celebrate—the first person I want to turn to is always you, Aachu ji.',
    footer: 'My whole life',
  },
];

export const LIFETIME_PROMISES: LifetimePromise[] = [
  {
    id: 'choose-you',
    title: 'To choose you every single day',
    detail: 'Not only asan or ache dino mai . But to choose you in any rainy season as well.',
  },
  {
    id: 'listen',
    title: 'To always truly listen to you',
    detail: 'Every tiny update, every 2 AM thought, every dream you want to chase.',
  },
  {
    id: 'smile',
    title: 'To never stop trying to make you smile',
    detail: 'With bad jokes, surprise dessert runs, and endless reminders of how adored you are.',
  },
  {
    id: 'peace',
    title: 'To protect your peace and cheer you loudest',
    detail: 'Being your softest safe space and your proudest fan through every season.',
  },
  {
    id: 'lifetime',
    title: 'To walk through this whole life hand in hand',
    detail: 'Growing wiser, sillier, and more in love with you year after year, Aachu.',
  },
];

export const DODGE_PHRASES: string[] = [
  'Sahi mai Aachu 🥹?',
  'Madammmmmmmm esa ni karte 😕',
  'Nice try, catch kar phle!',
  'Chlo mai isko apki Haan man leta hu 😏',
  'Error 404: "No" not found',
  'Mujhe toh "Haan" dikhayi dera hai 😏',
  'Okay fine, just tap Yes already!',
];

export const CELEBRATION_STAMPS: string[] = [
  'Smiling so hard right now 🫣',
  'About time you asked!',
  'Yes, for the whole life',
  'From "Yhan bhi AI" to forever',
];
