// pages/AdminDashboard.jsx
// Shows all forms in a card grid with management actions
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getForms, deleteForm, duplicateForm } from '../services/api';

const AdminDashboard = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Load all forms on mount
  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = async () => {
    try {
      setLoading(true);
      const { data } = await getForms();
      setForms(data);
    } catch {
      setError('Failed to load forms. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This will also delete all responses.`)) return;
    try {
      await deleteForm(id);
      setForms((prev) => prev.filter((f) => f._id !== id));
    } catch {
      alert('Failed to delete form.');
    }
  };

  const handleDuplicate = async (id) => {
    try {
      const { data } = await duplicateForm(id);
      setForms((prev) => [data, ...prev]);
    } catch {
      alert('Failed to duplicate form.');
    }
  };

  // Copy the public share link to clipboard
  const copyLink = (id) => {
    const url = `${window.location.origin}/form/${id}`;
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Form Builder</h1>
            <p className="text-xs text-slate-400">Admin Dashboard</p>
          </div>
          <Link
            to="/create"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            + New Form
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats bar */}
        <div className="mb-6 flex items-center gap-3">
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-3">
            <p className="text-2xl font-bold text-indigo-600">{forms.length}</p>
            <p className="text-xs text-slate-400">Total Forms</p>
          </div>
        </div>

        {/* Loading / Error */}
        {loading && (
          <div className="text-center py-20 text-slate-400">
            <div className="text-4xl mb-3 animate-spin inline-block">⟳</div>
            <p>Loading forms...</p>
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-5 py-4 text-sm">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && forms.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-xl font-semibold text-slate-600 mb-2">No forms yet</h2>
            <p className="text-slate-400 text-sm mb-6">Create your first form to get started.</p>
            <Link
              to="/create"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Create a Form
            </Link>
          </div>
        )}

        {/* Forms grid */}
        {!loading && forms.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {forms.map((form) => (
              <div
                key={form._id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Color indicator */}
                <div
                  className="w-8 h-1.5 rounded-full mb-4"
                  style={{ backgroundColor: form.customization?.primaryColor || '#6366f1' }}
                />

                <h3 className="font-bold text-slate-800 text-base mb-1 truncate" title={form.title}>
                  {form.title}
                </h3>
                {form.description && (
                  <p className="text-slate-400 text-xs mb-3 line-clamp-2">{form.description}</p>
                )}

                <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                  <span>📅 {formatDate(form.createdAt)}</span>
                  <span>📝 {form.fields?.length || 0} fields</span>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate(`/edit/${form._id}`)}
                    className="text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg py-2 px-3 transition-colors"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => navigate(`/responses/${form._id}`)}
                    className="text-xs font-medium bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg py-2 px-3 transition-colors"
                  >
                    📊 Responses
                  </button>
                  <button
                    onClick={() => handleDuplicate(form._id)}
                    className="text-xs font-medium bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg py-2 px-3 transition-colors"
                  >
                    📋 Duplicate
                  </button>
                  <button
                    onClick={() => copyLink(form._id)}
                    className="text-xs font-medium bg-green-50 hover:bg-green-100 text-green-700 rounded-lg py-2 px-3 transition-colors"
                  >
                    🔗 Copy Link
                  </button>
                </div>
                <button
                  onClick={() => handleDelete(form._id, form.title)}
                  className="mt-2 w-full text-xs font-medium bg-red-50 hover:bg-red-100 text-red-600 rounded-lg py-2 px-3 transition-colors"
                >
                  🗑 Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
