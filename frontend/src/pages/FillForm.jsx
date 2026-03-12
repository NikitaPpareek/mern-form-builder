// pages/FillForm.jsx
// Public page where users fill in and submit a form via shared URL
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DynamicForm from '../components/DynamicForm';
import { getFormById, submitResponse } from '../services/api';

const FillForm = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Load form data from DB by ID
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getFormById(id);
        setForm(data);
      } catch {
        setError('Form not found or unavailable.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      await submitResponse(id, answers);
      setSubmitted(true);
    } catch {
      setError('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center text-slate-400">
          <div className="text-3xl mb-2 animate-pulse">⏳</div>
          <p>Loading form...</p>
        </div>
      </div>
    );
  }

  // Form not found
  if (error && !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-5xl mb-3">🔍</div>
          <h2 className="text-xl font-bold text-slate-700 mb-1">Form Not Found</h2>
          <p className="text-slate-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  // Thank-you screen after submission
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Thank you!</h2>
          <p className="text-slate-500 text-sm">
            Your response has been submitted successfully.
          </p>
        </div>
      </div>
    );
  }

  const bgColor = form.customization?.backgroundColor || '#ffffff';

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-xl">
        {/* Form Card */}
        <div
          className="rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
          style={{ backgroundColor: bgColor }}
        >
          {/* Top accent bar */}
          <div
            className="h-2"
            style={{ backgroundColor: form.customization?.primaryColor || '#6366f1' }}
          />

          <div className="p-8">
            {/* Title & description */}
            <h1 className="text-2xl font-bold text-slate-800 mb-1">{form.title}</h1>
            {form.description && (
              <p className="text-slate-500 text-sm mb-6">{form.description}</p>
            )}

            {/* Error message */}
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">
                {error}
              </div>
            )}

            {/* Dynamic form fields */}
            {form.fields?.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-8">
                This form has no fields yet.
              </p>
            ) : (
              <DynamicForm
                form={form}
                answers={answers}
                onChange={setAnswers}
                onSubmit={handleSubmit}
                submitting={submitting}
              />
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-300 mt-4">
          Powered by Form Builder
        </p>
      </div>
    </div>
  );
};

export default FillForm;
