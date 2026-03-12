// models/Form.js - Mongoose schema for forms
const mongoose = require('mongoose');

// Schema for individual form fields
const fieldSchema = new mongoose.Schema({
  label: { type: String, required: true },
  type: {
    type: String,
    enum: ['text', 'dropdown', 'checkbox', 'radio'],
    required: true,
  },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
  // Options array used by dropdown, checkbox, radio types
  options: [{ type: String }],
});

// Schema for the form itself
const formSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  fields: [fieldSchema],
  // Customization options
  customization: {
    primaryColor: { type: String, default: '#6366f1' },
    backgroundColor: { type: String, default: '#ffffff' },
    fontStyle: { type: String, default: 'font-sans' },
    fieldAlignment: { type: String, default: 'left' },
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update `updatedAt` on save
formSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Form', formSchema);
