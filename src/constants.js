export const MOODS = [
  'anxious', 'excited', 'numb', 'hopeful', 'overwhelmed', 'calm',
];

export const CHAPTER_COLORS = [
  '#E4D0CF', '#FAF0EF', '#F897A8', '#CD2A2B', '#c48b8c', '#e8a0a8',
];

export const STREAK_MILESTONES = [3, 7, 14];

export const DEFAULT_PHOTO_STYLE = {
  tint: '#F897A8',
  tintOpacity: 0.3,
  brightness: 100,
  contrast: 100,
  saturation: 100,
  duotone: { enabled: false, color1: '#E4D0CF', color2: '#CD2A2B' },
};

export const PLACEHOLDER_PHOTOS = [
  { id: 'blush', label: 'Blush', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23F897A8"/><stop offset="100%" style="stop-color:%23E4D0CF"/></linearGradient></defs><rect width="200" height="200" fill="url(%23g)"/><circle cx="100" cy="80" r="40" fill="%23FAF0EF" opacity="0.6"/></svg>') },
  { id: 'paper', label: 'Paper', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23FAF0EF"/><rect x="20" y="20" width="160" height="160" fill="%23E4D0CF" opacity="0.5"/></svg>') },
  { id: 'sunset', label: 'Sunset', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="s" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" style="stop-color:%23CD2A2B"/><stop offset="50%" style="stop-color:%23F897A8"/><stop offset="100%" style="stop-color:%23E4D0CF"/></linearGradient></defs><rect width="200" height="200" fill="url(%23s)"/></svg>') },
  { id: 'mint', label: 'Mint', src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23E4D0CF"/><ellipse cx="100" cy="100" rx="60" ry="80" fill="%23FAF0EF" opacity="0.7"/></svg>') },
];

export const ACTIVITY_CATEGORIES = [
  'Waiting Room',
  'First Day',
  'Uncertainty',
  'Move',
  'Quick Reset (2 min)',
];

export const ACTIVITIES = [
  { id: 'see5', title: 'Name 5 things you can see', category: 'Waiting Room', duration: '1 min', icon: 'eye', steps: ['Look around. Name one thing you see.', 'Name a second thing.', 'A third.', 'Fourth.', 'Fifth. Notice how you feel now.'] },
  { id: 'control', title: 'One thing in your control (10 min)', category: 'Uncertainty', duration: '2 min', icon: 'target', steps: ['What is one thing you can control in the next 10 minutes?', 'Write it down or say it out loud.', 'That\'s your anchor.'] },
  { id: 'permission', title: 'Permission slip', category: 'First Day', duration: '2 min', icon: 'heart', steps: ['Write one sentence: "I give myself permission to feel..."', 'Write a second: "And that\'s okay because..."', 'Read them back.'] },
  { id: 'tinywins', title: '3 tiny wins from today', category: 'Move', duration: '2 min', icon: 'star', steps: ['Name one small thing that went okay today.', 'Name a second.', 'Name a third.'] },
  { id: 'breathing', title: '30-second breathing', category: 'Quick Reset (2 min)', duration: '30 sec', icon: 'wind', steps: ['Breathe in slowly for 4 counts.', 'Hold for 2. Breathe out for 6.', 'Repeat until 30 seconds.'] },
  { id: 'grounding', title: '4 things you can touch', category: 'Waiting Room', duration: '1 min', icon: 'hand', steps: ['Touch one thing. Name it.', 'Touch another. Name it.', 'A third.', 'A fourth.'] },
  { id: 'onekind', title: 'One kind thing today', category: 'First Day', duration: '1 min', icon: 'sun', steps: ['What is one kind thing you did for yourself or someone today?', 'Write or say it.'] },
  { id: 'anchor', title: 'One stable thing', category: 'Uncertainty', duration: '1 min', icon: 'anchor', steps: ['What is one thing that felt stable today?', 'Hold that thought for a moment.'] },
  { id: 'gratitude', title: '3 things you\'re grateful for', category: 'Move', duration: '2 min', icon: 'leaf', steps: ['Name one thing you\'re grateful for right now.', 'A second.', 'A third.'] },
  { id: 'nextstep', title: 'The very next step', category: 'Uncertainty', duration: '1 min', icon: 'arrow-right', steps: ['What is the very next small step?', 'Just one. Write it.'] },
  { id: 'breathing60', title: '1-minute calm breathing', category: 'Quick Reset (2 min)', duration: '1 min', icon: 'wind', steps: ['Breathe in 4, hold 2, out 6.', 'Repeat for 1 minute.'] },
  { id: 'senses', title: '5-4-3-2-1 senses', category: 'Quick Reset (2 min)', duration: '2 min', icon: 'layers', steps: ['Name 5 things you see.', '4 you hear.', '3 you can touch.', '2 you smell.', '1 you taste.'] },
  { id: 'pause', title: 'One word: what do you need?', category: 'Waiting Room', duration: '1 min', icon: 'pause', steps: ['Pause. What do you need most right now?', 'One word.'] },
  { id: 'today', title: 'One thing that went okay', category: 'First Day', duration: '1 min', icon: 'check', steps: ['What is one thing that went okay today?', 'Say or write it.'] },
  { id: 'selfcompassion', title: 'What would you tell a friend?', category: 'Uncertainty', duration: '2 min', icon: 'message-circle', steps: ['If a friend were in your situation, what would you say?', 'Write one sentence to yourself.'] },
];

export const GROUND_ACTIVITIES = ACTIVITIES;
