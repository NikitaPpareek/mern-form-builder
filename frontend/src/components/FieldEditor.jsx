// components/FieldEditor.jsx
// Renders a single field configuration panel in the form builder
import React from 'react';

const FIELD_TYPES = [
  { value: 'text', label: 'Text Input' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'radio', label: 'Radio Buttons' },
];

const FieldEditor = ({ field, index, onChange, onRemove, onMoveUp, onMoveDown, isFirst, isLast }) => {
  // Update a specific property of this field
  const handleChange = (key, value) => {
    onChange(index, { ...field, [key]: value });
  };

  // Add a new option to dropdown/checkbox/radio fields
  const addOption = () => {
    const options = [...(field.options || []), ''];
    handleChange('options', options);
  };

  // Update a specific option string
  const updateOption = (optIdx, value) => {
    const options = field.options.map((o, i) => (i === optIdx ? value : o));
    handleChange('options', options);
  };

  // Remove an option
  const removeOption = (optIdx) => {
    const options = field.options.filter((_, i) => i !== optIdx);
    handleChange('options', options);
  };

  const needsOptions = ['dropdown', 'checkbox', 'radio'].includes(field.type);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      {/* Field Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wide">
          Field {index + 1}
        </span>
        <div className="flex items-center gap-1">
          {/* Move up/down buttons */}
          <button
            onClick={() => onMoveUp(index)}
            disabled={isFirst}
            className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 rounded-lg hover:bg-slate-100"
            title="Move up"
          >
            ↑
          </button>
          <button
            onClick={() => onMoveDown(index)}
            disabled={isLast}
            className="p-1.5 text-slate-400 hover:text-slate-600 disabled:opacity-30 rounded-lg hover:bg-slate-100"
            title="Move down"
          >
            ↓
          </button>
          <button
            onClick={() => onRemove(index)}
            className="p-1.5 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50"
            title="Remove field"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Label */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Field Label <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => handleChange('label', e.target.value)}
            placeholder="e.g. Full Name"
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
          />
        </div>

        {/* Field Type */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1.5">
            Field Type
          </label>
          <select
            value={field.type}
            onChange={(e) => {
              // Reset options when type changes
              handleChange('type', e.target.value);
              if (!needsOptions) handleChange('options', []);
            }}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 bg-white"
          >
            {FIELD_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Placeholder (only for text) */}
        {field.type === 'text' && (
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Placeholder
            </label>
            <input
              type="text"
              value={field.placeholder || ''}
              onChange={(e) => handleChange('placeholder', e.target.value)}
              placeholder="Hint text for the user"
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
            />
          </div>
        )}

        {/* Required toggle */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={field.required}
                onChange={(e) => handleChange('required', e.target.checked)}
                className="sr-only"
              />
              <div
                className={`w-10 h-5 rounded-full transition-colors ${
                  field.required ? 'bg-indigo-500' : 'bg-slate-200'
                }`}
              />
              <div
                className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  field.required ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
            <span className="text-sm font-medium text-slate-600">Required</span>
          </label>
        </div>
      </div>

      {/* Options editor for dropdown / checkbox / radio */}
      {needsOptions && (
        <div className="mt-4">
          <label className="block text-xs font-medium text-slate-500 mb-2">
            Options
          </label>
          <div className="space-y-2">
            {(field.options || []).map((opt, optIdx) => (
              <div key={optIdx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => updateOption(optIdx, e.target.value)}
                  placeholder={`Option ${optIdx + 1}`}
                  className="flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
                <button
                  onClick={() => removeOption(optIdx)}
                  className="text-red-400 hover:text-red-600 text-xs px-2 py-1.5 rounded-lg hover:bg-red-50"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={addOption}
            className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
          >
            + Add Option
          </button>
        </div>
      )}
    </div>
  );
};

export default FieldEditor;
