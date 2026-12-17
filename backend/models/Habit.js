const mongoose = require('mongoose');

const toDateKey = (dateInput = new Date()) => {
  const d = typeof dateInput === 'string' ? new Date(`${dateInput}T00:00:00`) : new Date(dateInput);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const computeStreakFromDates = (dateKeys = []) => {
  if (!dateKeys.length) {
    return { streak: 0, bestStreak: 0, lastCompleted: null };
  }

  const sortedAsc = [...new Set(dateKeys)].sort();
  let bestStreak = 0;
  let running = 0;
  let prevTime = null;

  for (const key of sortedAsc) {
    const current = new Date(`${key}T00:00:00Z`).getTime();
    if (prevTime !== null && current - prevTime === 86400000) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > bestStreak) {
      bestStreak = running;
    }
    prevTime = current;
  }

  const todayKey = toDateKey(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = toDateKey(yesterday);

  const dateSet = new Set(sortedAsc);
  let activeCursor = null;

  if (dateSet.has(todayKey)) {
    activeCursor = new Date(`${todayKey}T00:00:00Z`);
  } else if (dateSet.has(yesterdayKey)) {
    activeCursor = new Date(`${yesterdayKey}T00:00:00Z`);
  }

  let streak = 0;
  while (activeCursor) {
    const key = activeCursor.toISOString().slice(0, 10);
    if (!dateSet.has(key)) break;
    streak += 1;
    activeCursor.setUTCDate(activeCursor.getUTCDate() - 1);
  }

  return {
    streak,
    bestStreak,
    lastCompleted: sortedAsc[sortedAsc.length - 1],
  };
};

const habitSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
    category: {
      type: String,
      default: 'Focus',
      trim: true,
      maxlength: 60,
    },
    note: {
      type: String,
      default: '',
      trim: true,
      maxlength: 280,
    },
    completedDates: {
      type: [String],
      default: [],
    },
    streak: {
      type: Number,
      default: 0,
    },
    bestStreak: {
      type: Number,
      default: 0,
    },
    lastCompleted: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

const formatHabit = (doc) => {
  const todayKey = toDateKey(new Date());
  const recentDates = (doc.completedDates || []).slice(-30);
  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category || 'Focus',
    note: doc.note || '',
    streak: doc.streak || 0,
    bestStreak: doc.bestStreak || 0,
    lastCompleted: doc.lastCompleted || null,
    completedToday: recentDates.includes(todayKey),
    recentDates,
    createdAt: doc.createdAt,
  };
};

const Habit = mongoose.model('Habit', habitSchema);

module.exports = {
  Habit,
  toDateKey,
  computeStreakFromDates,
  formatHabit,
};
