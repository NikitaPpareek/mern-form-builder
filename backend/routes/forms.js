// routes/forms.js - CRUD routes for forms
const express = require('express');
const router = express.Router();
const Form = require('../models/Form');

// POST /api/forms - Create a new form
router.post('/', async (req, res) => {
  try {
    const form = new Form(req.body);
    const saved = await form.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/forms - Get all forms (sorted newest first)
router.get('/', async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/forms/:id - Get a single form by ID
router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/forms/:id - Update a form
router.put('/:id', async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/forms/:id - Delete a form and its responses
router.delete('/:id', async (req, res) => {
  try {
    const Response = require('../models/Response');
    await Form.findByIdAndDelete(req.params.id);
    // Also delete all responses for this form
    await Response.deleteMany({ formId: req.params.id });
    res.json({ message: 'Form and responses deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/forms/:id/duplicate - Duplicate a form
router.post('/:id/duplicate', async (req, res) => {
  try {
    const original = await Form.findById(req.params.id);
    if (!original) return res.status(404).json({ error: 'Form not found' });

    const duplicate = new Form({
      ...original.toObject(),
      _id: undefined, // let Mongo generate new ID
      title: `${original.title} (Copy)`,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const saved = await duplicate.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
