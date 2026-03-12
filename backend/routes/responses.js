// routes/responses.js - Routes for form responses
const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const Form = require('../models/Form');

// POST /api/responses - Submit a form response
router.post('/', async (req, res) => {
  try {
    const { formId, answers } = req.body;

    // Verify the form exists
    const form = await Form.findById(formId);
    if (!form) return res.status(404).json({ error: 'Form not found' });

    const response = new Response({ formId, answers });
    const saved = await response.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/responses/:formId - Get all responses for a form
router.get('/:formId', async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId }).sort({
      submittedAt: -1,
    });
    res.json(responses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/responses/:id - Delete a single response
router.delete('/:id', async (req, res) => {
  try {
    await Response.findByIdAndDelete(req.params.id);
    res.json({ message: 'Response deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
