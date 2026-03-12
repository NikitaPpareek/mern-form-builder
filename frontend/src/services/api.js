// services/api.js - Centralized Axios API calls
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001/api',
});

// ─── FORMS ───────────────────────────────────────────────────────────────────

/** Fetch all forms */
export const getForms = () => API.get('/forms');

/** Fetch a single form by ID */
export const getFormById = (id) => API.get(`/forms/${id}`);

/** Create a new form */
export const createForm = (data) => API.post('/forms', data);

/** Update a form by ID */
export const updateForm = (id, data) => API.put(`/forms/${id}`, data);

/** Delete a form by ID */
export const deleteForm = (id) => API.delete(`/forms/${id}`);

/** Duplicate a form by ID */
export const duplicateForm = (id) => API.post(`/forms/${id}/duplicate`);

// ─── RESPONSES ───────────────────────────────────────────────────────────────

/** Submit answers to a form */
export const submitResponse = (formId, answers) =>
  API.post('/responses', { formId, answers });

/** Get all responses for a form */
export const getResponses = (formId) => API.get(`/responses/${formId}`);
