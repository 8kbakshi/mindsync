const mongoose = require('mongoose');
const { toDateKey } = require('./Habit');

const noteSchema = new mongoose.Schema(
  {
    mood: {
      type: String,
      default: 'Calm',
      trim: true,
      maxlength: 40,
    },
    title: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    noteDate: {
      type: String,
      default: () => toDateKey(new Date()),
    },
  },
  { timestamps: true }
);

const formatNote = (doc) => ({
  id: String(doc._id),
  mood: doc.mood || 'Calm',
  title: doc.title || '',
  content: doc.content,
  noteDate: doc.noteDate,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

const Note = mongoose.model('Note', noteSchema);

module.exports = {
  Note,
  formatNote,
};
