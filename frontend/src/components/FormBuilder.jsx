// components/FormBuilder.jsx
// The main form builder canvas: manages fields list and customization
import React from 'react';
import FieldEditor from './FieldEditor';

const FONT_OPTIONS = [
  { value: 'font-sans', label: 'Sans Serif (Default)' },
  { value: 'font-serif', label: 'Serif' },
  { value: 'font-mono', label: 'Monospace' },
];

const ALIGNMENT_OPTIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
];

// Default structure for a new blank field
const newField = () => ({
  label: '',
  type: 'text',
  placeholder: '',
  required: false,
  options: [],
});

const FormBuilder = ({ form, onChange }) => {
  // Add a new blank field
  const addField = () => {
    onChange({ ...form, fields: [...form.fields, newField()] });
  };

  // Update a field at a given index
  const updateField = (index, updated) => {
    const fields = form.fields.map((f, i) => (i === index ? updated : f));
    onChange({ ...form, fields });
  };

  // Remove a field
  const removeField = (index) => {
    const fields = form.fields.filter((_, i) => i !== index);
    onChange({ ...form, fields });
  };

  // Move field up in order
  const moveUp = (index) => {
    if (index === 0) return;
    const fields = [...form.fields];
    [fields[index - 1], fields[index]] = [fields[index], fields[index - 1]];
    onChange({ ...form, fields });
  };

  // Move field down in order
  const moveDown = (index) => {
    if (index === form.fields.length - 1) return;
    const fields = [...form.fields];
    [fields[index], fields[index + 1]] = [fields[index + 1], fields[index]];
    onChange({ ...form, fields });
  };

  // Update a customization property
  const setCustom = (key, value) => {
    onChange({ ...form, customization: { ...form.customization, [key]: value } });
  };

  return (
    <div className="space-y-6">
      {/* ── Form Info ─────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Form Details
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Form Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => onChange({ ...form, title: e.target.value })}
              placeholder="My Awesome Form"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => onChange({ ...form, description: e.target.value })}
              placeholder="What is this form about?"
              rows={3}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 resize-none"
            />
          </div>
        </div>
      </div>

      {/* ── Customization ─────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Appearance
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Primary Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.customization?.primaryColor || '#6366f1'}
                onChange={(e) => setCustom('primaryColor', e.target.value)}
                className="w-10 h-9 rounded border border-slate-200 cursor-pointer p-0.5"
              />
              <span className="text-xs text-slate-400 font-mono">
                {form.customization?.primaryColor || '#6366f1'}
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Background
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.customization?.backgroundColor || '#ffffff'}
                onChange={(e) => setCustom('backgroundColor', e.target.value)}
                className="w-10 h-9 rounded border border-slate-200 cursor-pointer p-0.5"
              />
              <span className="text-xs text-slate-400 font-mono">
                {form.customization?.backgroundColor || '#ffffff'}
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Font Style
            </label>
            <select
              value={form.customization?.fontStyle || 'font-sans'}
              onChange={(e) => setCustom('fontStyle', e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Alignment
            </label>
            <select
              value={form.customization?.fieldAlignment || 'left'}
              onChange={(e) => setCustom('fieldAlignment', e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
            >
              {ALIGNMENT_OPTIONS.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Fields ────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
            Fields ({form.fields.length})
          </h2>
        </div>

        {form.fields.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-slate-400 text-sm">No fields yet. Click "Add Field" to start building.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {form.fields.map((field, i) => (
              <FieldEditor
                key={i}
                field={field}
                index={i}
                onChange={updateField}
                onRemove={removeField}
                onMoveUp={moveUp}
                onMoveDown={moveDown}
                isFirst={i === 0}
                isLast={i === form.fields.length - 1}
              />
            ))}
          </div>
        )}

        <button
          onClick={addField}
          className="mt-4 w-full py-3 border-2 border-dashed border-indigo-200 text-indigo-500 hover:border-indigo-400 hover:text-indigo-700 rounded-xl text-sm font-semibold transition-colors"
        >
          + Add Field
        </button>
      </div>
    </div>
  );
};

export default FormBuilder;
