import { load, save } from './storage';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayISO() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function updateStreakOnNewEntry() {
  const data = load('streak', { current: 0, best: 0, lastEntryISO: '' });
  const today = todayISO();
  const yesterday = yesterdayISO();

  if (data.lastEntryISO === today) {
    return data;
  }

  let current = data.current;
  if (data.lastEntryISO === yesterday) {
    current += 1;
  } else if (data.lastEntryISO !== today) {
    current = 1;
  }

  const best = Math.max(data.best || 0, current);
  const next = {
    current,
    best,
    lastEntryISO: today,
  };
  save('streak', next);
  return next;
}

export function getStreak() {
  return load('streak', { current: 0, best: 0, lastEntryISO: '' });
}
