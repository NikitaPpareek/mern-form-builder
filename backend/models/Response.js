// models/Response.js - Mongoose schema for form responses
const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  // Reference to the parent form
  formId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Form',
    required: true,
  },
  // answers is a flexible object: { fieldLabel: value }
  answers: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  submittedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Response', responseSchema);
