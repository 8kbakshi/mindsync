const express = require('express');
const mongoose = require('mongoose');
const { Note, formatNote } = require('../models/Note');
const { toDateKey } = require('../models/Habit');

const router = express.Router();

// READ all headspace notes
router.get('/', async (req, res, next) => {
  try {
    const notes = await Note.find({}).sort({ createdAt: -1 });
    res.json(notes.map(formatNote));
  } catch (error) {
    next(error);
  }
});

// CREATE headspace note
router.post('/', async (req, res, next) => {
  try {
    const { mood, title, content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Note content is required' });
    }

    const created = await Note.create({
      mood: mood?.trim() || 'Calm',
      title: title?.trim() || '',
      content: content.trim(),
      noteDate: toDateKey(new Date()),
    });

    res.status(201).json(formatNote(created));
  } catch (error) {
    next(error);
  }
});

// UPDATE headspace note
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid note id' });
    }

    const { mood, title, content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Note content is required' });
    }

    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      {
        mood: mood?.trim() || 'Calm',
        title: title?.trim() || '',
        content: content.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(formatNote(updated));
  } catch (error) {
    next(error);
  }
});

// DELETE headspace note
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid note id' });
    }

    const deleted = await Note.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json({ message: 'Note deleted', id: req.params.id });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
