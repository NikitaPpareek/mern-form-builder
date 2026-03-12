// pages/Responses.jsx
// Displays all responses for a form with table view, analytics, and CSV download
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getFormById, getResponses } from '../services/api';

const Responses = () => {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [formRes, responsesRes] = await Promise.all([
          getFormById(id),
          getResponses(id),
        ]);
        setForm(formRes.data);
        setResponses(responsesRes.data);
      } catch {
        setError('Failed to load data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  // ── CSV Export ───────────────────────────────────────────────────────────
  const downloadCSV = () => {
    if (!form || responses.length === 0) return;

    // Build header row from field labels
    const headers = ['Submitted At', ...form.fields.map((f) => f.label)];
    const rows = responses.map((r) => {
      const row = [new Date(r.submittedAt).toLocaleString()];
      form.fields.forEach((f) => {
        const val = r.answers[f.label];
        row.push(Array.isArray(val) ? val.join('; ') : val ?? '');
      });
      return row;
    });

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${form.title.replace(/\s+/g, '_')}_responses.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );

  // ── Simple analytics: count how many times each option was picked ────────
  const getFieldAnalytics = (fieldLabel, fieldType) => {
    const counts = {};
    responses.forEach((r) => {
      const val = r.answers[fieldLabel];
      if (fieldType === 'checkbox' && Array.isArray(val)) {
        val.forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
      } else if (val) {
        counts[val] = (counts[val] || 0) + 1;
      }
    });
    return counts;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-400 hover:text-slate-600 text-sm">
              ← Dashboard
            </Link>
            <span className="text-slate-200">|</span>
            <div>
              <h1 className="text-base font-bold text-slate-800">
                Responses: {form?.title}
              </h1>
              <p className="text-xs text-slate-400">{responses.length} total responses</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={downloadCSV}
              disabled={responses.length === 0}
              className="bg-green-600 hover:bg-green-700 disabled:opacity-40 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
            >
              ⬇ Download CSV
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* ── Analytics Summary ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-2xl font-bold text-indigo-600">{responses.length}</p>
            <p className="text-xs text-slate-400">Total Responses</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-2xl font-bold text-slate-700">{form?.fields?.length || 0}</p>
            <p className="text-xs text-slate-400">Fields in Form</p>
          </div>
          {responses.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-700">
                {formatDate(responses[responses.length - 1]?.submittedAt)}
              </p>
              <p className="text-xs text-slate-400">First Response</p>
            </div>
          )}
          {responses.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-slate-700">
                {formatDate(responses[0]?.submittedAt)}
              </p>
              <p className="text-xs text-slate-400">Latest Response</p>
            </div>
          )}
        </div>

        {/* ── Per-Field Analytics (for choice fields) ── */}
        {responses.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
              Answer Breakdown
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {form.fields
                .filter((f) => ['dropdown', 'checkbox', 'radio'].includes(f.type))
                .map((field) => {
                  const counts = getFieldAnalytics(field.label, field.type);
                  const total = Object.values(counts).reduce((a, b) => a + b, 0);
                  return (
                    <div
                      key={field.label}
                      className="bg-white border border-slate-200 rounded-xl p-5"
                    >
                      <h3 className="font-semibold text-slate-700 text-sm mb-3">
                        {field.label}
                      </h3>
                      <div className="space-y-2">
                        {Object.entries(counts).map(([opt, count]) => (
                          <div key={opt}>
                            <div className="flex justify-between text-xs text-slate-500 mb-0.5">
                              <span>{opt}</span>
                              <span>{count} ({Math.round((count / total) * 100)}%)</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${(count / total) * 100}%`,
                                  backgroundColor: form.customization?.primaryColor || '#6366f1',
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ── Responses Table ── */}
        <div>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
            All Responses
          </h2>
          {responses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
              <div className="text-4xl mb-3">📭</div>
              <p className="text-slate-400 text-sm">No responses yet. Share your form to collect answers.</p>
              <button
                onClick={() => {
                  const url = `${window.location.origin}/form/${id}`;
                  navigator.clipboard.writeText(url);
                  alert('Share link copied!');
                }}
                className="mt-4 text-sm bg-indigo-50 text-indigo-600 font-medium px-5 py-2.5 rounded-xl hover:bg-indigo-100"
              >
                🔗 Copy Share Link
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-100 text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        #
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                        Submitted
                      </th>
                      {form.fields.map((f) => (
                        <th
                          key={f.label}
                          className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide"
                        >
                          {f.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {responses.map((r, i) => (
                      <tr key={r._id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 text-slate-400 text-xs">{i + 1}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">
                          {formatDate(r.submittedAt)}
                        </td>
                        {form.fields.map((f) => {
                          const val = r.answers[f.label];
                          const display = Array.isArray(val)
                            ? val.join(', ')
                            : val ?? '—';
                          return (
                            <td key={f.label} className="px-4 py-3 text-slate-700">
                              {display}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Responses;
