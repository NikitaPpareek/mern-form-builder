// pages/CreateForm.jsx
// Handles both creating new forms and editing existing ones
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import FormBuilder from '../components/FormBuilder';
import DynamicForm from '../components/DynamicForm';
import { createForm, getFormById, updateForm } from '../services/api';

// Default empty form state
const defaultForm = {
  title: '',
  description: '',
  fields: [],
  customization: {
    primaryColor: '#6366f1',
    backgroundColor: '#ffffff',
    fontStyle: 'font-sans',
    fieldAlignment: 'left',
  },
};

const CreateForm = () => {
  const { id } = useParams(); // if editing, `id` will be present
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(false); // toggle preview mode
  const [previewAnswers, setPreviewAnswers] = useState({});

  // If editing, load the existing form data
  useEffect(() => {
    if (!isEditing) return;
    const load = async () => {
      try {
        const { data } = await getFormById(id);
        setForm(data);
      } catch {
        setError('Failed to load form.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEditing]);

  const handleSave = async () => {
    // Basic validation
    if (!form.title.trim()) {
      setError('Please add a form title.');
      return;
    }
    if (form.fields.length === 0) {
      setError('Please add at least one field.');
      return;
    }
    // Validate each field has a label
    for (const f of form.fields) {
      if (!f.label.trim()) {
        setError('All fields must have a label.');
        return;
      }
    }

    setError('');
    setSaving(true);
    try {
      if (isEditing) {
        await updateForm(id, form);
      } else {
        await createForm(form);
      }
      navigate('/');
    } catch {
      setError('Failed to save form. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Loading form...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-400 hover:text-slate-600 text-sm">
              ← Dashboard
            </Link>
            <span className="text-slate-200">|</span>
            <h1 className="text-base font-bold text-slate-800">
              {isEditing ? 'Edit Form' : 'Create New Form'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Preview Toggle */}
            <button
              onClick={() => {
                setPreview(!preview);
                setPreviewAnswers({});
              }}
              className={`text-sm font-medium px-4 py-2 rounded-xl border transition-colors ${
                preview
                  ? 'bg-slate-800 text-white border-slate-800'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {preview ? '← Builder' : '👁 Preview'}
            </button>

            {/* Save */}
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-colors"
            >
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Save Form'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {preview ? (
          /* ── Preview Mode ── */
          <div className="max-w-xl mx-auto">
            <div className="mb-4 text-center">
              <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-3 py-1 rounded-full">
                PREVIEW MODE — this is how users will see your form
              </span>
            </div>
            <div
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8"
              style={{ backgroundColor: form.customization?.backgroundColor }}
            >
              <h2 className="text-xl font-bold text-slate-800 mb-1">{form.title || 'Untitled Form'}</h2>
              {form.description && (
                <p className="text-slate-500 text-sm mb-6">{form.description}</p>
              )}
              {form.fields.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-6">No fields added yet.</p>
              ) : (
                <DynamicForm
                  form={form}
                  answers={previewAnswers}
                  onChange={setPreviewAnswers}
                  onSubmit={() => alert('This is a preview — no responses are saved.')}
                  submitting={false}
                />
              )}
            </div>
          </div>
        ) : (
          /* ── Builder Mode ── */
          <FormBuilder form={form} onChange={setForm} />
        )}
      </main>
    </div>
  );
};

export default CreateForm;
