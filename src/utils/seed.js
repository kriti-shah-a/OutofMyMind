import { uid } from './storage';
import { save } from './storage';

export function seedIfNeeded() {
  if (localStorage.getItem('oom_seeded') === 'true') return;
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  const chapterId = uid();
  const entry1 = uid();
  const entry2 = uid();
  const futureId = uid();

  save('chapters', [
    {
      id: chapterId,
      name: 'Current Chapter',
      startDate: yesterday.toISOString().slice(0, 10),
      endDate: null,
      color: '#F897A8',
    },
  ]);
  save('activeChapterId', chapterId);

  save('entries', [
    {
      id: entry1,
      title: 'First day thoughts',
      body: 'Today felt like a lot. I am trying to take it one step at a time and be kind to myself.',
      mood: 'hopeful',
      tags: ['transition', 'new start'],
      createdAt: yesterday.toISOString(),
      chapterId,
      highlighted: true,
    },
    {
      id: entry2,
      title: '',
      body: 'Small win: I made a list. Sometimes that\'s enough.',
      mood: 'calm',
      tags: ['wins'],
      createdAt: now.toISOString(),
      chapterId,
      highlighted: false,
    },
  ]);

  save('highlights', [entry1]);

  save('streak', {
    current: 2,
    best: 2,
    lastEntryISO: now.toISOString().slice(0, 10),
  });

  const deliverDate = new Date(now);
  deliverDate.setDate(deliverDate.getDate() + 7);
  save('futureMessages', [
    {
      id: futureId,
      title: 'A note for next week',
      body: 'You got through this week. Remember to breathe and be proud of the small steps.',
      deliverOn: deliverDate.toISOString().slice(0, 10),
      createdAt: now.toISOString(),
      opened: false,
    },
  ]);

  save('activityHistory', []);

  localStorage.setItem('oom_seeded', 'true');
}
