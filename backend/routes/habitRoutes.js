const express = require('express');
const mongoose = require('mongoose');
const {
  Habit,
  toDateKey,
  computeStreakFromDates,
  formatHabit,
} = require('../models/Habit');

const router = express.Router();

// READ all habits
router.get('/', async (req, res, next) => {
  try {
    const habits = await Habit.find({}).sort({ createdAt: -1 });
    res.json(habits.map(formatHabit));
  } catch (error) {
    next(error);
  }
});

// READ summary statistics
router.get('/stats', async (req, res, next) => {
  try {
    const habits = await Habit.find({});
    const todayKey = toDateKey(new Date());

    const last7Keys = new Set();
    for (let i = 0; i < 7; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7Keys.add(toDateKey(d));
    }

    let completedToday = 0;
    let activeStreaks = 0;
    let longestStreak = 0;
    let weekCheckins = 0;

    for (const h of habits) {
      const dates = h.completedDates || [];
      if (dates.includes(todayKey)) completedToday += 1;
      if ((h.streak || 0) > 0) activeStreaks += 1;
      if ((h.bestStreak || 0) > longestStreak) longestStreak = h.bestStreak;
      for (const d of dates) {
        if (last7Keys.has(d)) weekCheckins += 1;
      }
    }

    const totalHabits = habits.length;
    const weeklyPossible = totalHabits * 7;
    const weeklyRate = weeklyPossible > 0
      ? Math.min(100, Math.round((weekCheckins / weeklyPossible) * 100))
      : 0;

    res.json({
      totalHabits,
      completedToday,
      activeStreaks,
      longestStreak,
      weeklyRate,
    });
  } catch (error) {
    next(error);
  }
});

// CREATE habit
router.post('/', async (req, res, next) => {
  try {
    const { title, category, note } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Habit title is required' });
    }

    const habit = await Habit.create({
      title: title.trim(),
      category: category?.trim() || 'Focus',
      note: note?.trim() || '',
    });

    res.status(201).json(formatHabit(habit));
  } catch (error) {
    next(error);
  }
});

// UPDATE habit (title, category, note)
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid habit id' });
    }

    const { title, category, note } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Habit title is required' });
    }

    const updated = await Habit.findByIdAndUpdate(
      req.params.id,
      {
        title: title.trim(),
        category: category?.trim() || 'Focus',
        note: note?.trim() || '',
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    res.json(formatHabit(updated));
  } catch (error) {
    next(error);
  }
});

// UPDATE (toggle today's completion)
router.put('/:id/toggle', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid habit id' });
    }

    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    const todayKey = toDateKey(new Date());
    const dateSet = new Set(habit.completedDates || []);

    if (dateSet.has(todayKey)) {
      dateSet.delete(todayKey);
    } else {
      dateSet.add(todayKey);
    }

    const updatedDates = [...dateSet].sort();
    const { streak, bestStreak, lastCompleted } = computeStreakFromDates(updatedDates);

    habit.completedDates = updatedDates;
    habit.streak = streak;
    habit.bestStreak = Math.max(habit.bestStreak || 0, bestStreak);
    habit.lastCompleted = lastCompleted;
    await habit.save();

    res.json(formatHabit(habit));
  } catch (error) {
    next(error);
  }
});

// DELETE habit
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid habit id' });
    }

    const deleted = await Habit.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Habit not found' });
    }

    res.json({ message: 'Habit deleted', id: req.params.id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
