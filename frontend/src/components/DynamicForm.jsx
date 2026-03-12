// components/DynamicForm.jsx
// Renders form fields dynamically based on the form schema from DB
import React from 'react';

const DynamicForm = ({ form, answers, onChange, onSubmit, submitting }) => {
  const { customization = {} } = form;
  const alignment = customization.fieldAlignment === 'center' ? 'text-center items-center' : '';

  // Handle answer changes for different field types
  const handleChange = (label, value) => {
    onChange({ ...answers, [label]: value });
  };

  // Handle checkbox arrays (multiple values possible)
  const handleCheckbox = (label, option, checked) => {
    const current = answers[label] || [];
    const updated = checked
      ? [...current, option]
      : current.filter((v) => v !== option);
    onChange({ ...answers, [label]: updated });
  };

  const inputBase =
    'w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      style={{
        backgroundColor: customization.backgroundColor || '#ffffff',
        fontFamily: undefined, // Tailwind handles font
      }}
      className={`${customization.fontStyle || 'font-sans'} space-y-6`}
    >
      {form.fields.map((field, i) => (
        <div
          key={i}
          className={`flex flex-col ${alignment}`}
        >
          {/* Field Label */}
          <label
            className="block text-sm font-semibold text-slate-700 mb-2"
            style={{ color: undefined }}
          >
            {field.label}
            {field.required && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>

          {/* ── Text Input ──────────────────────────────────── */}
          {field.type === 'text' && (
            <input
              type="text"
              placeholder={field.placeholder || ''}
              required={field.required}
              value={answers[field.label] || ''}
              onChange={(e) => handleChange(field.label, e.target.value)}
              className={inputBase}
              style={{
                '--tw-ring-color': customization.primaryColor || '#6366f1',
              }}
            />
          )}

          {/* ── Dropdown ────────────────────────────────────── */}
          {field.type === 'dropdown' && (
            <select
              required={field.required}
              value={answers[field.label] || ''}
              onChange={(e) => handleChange(field.label, e.target.value)}
              className={`${inputBase} bg-white`}
            >
              <option value="">-- Select an option --</option>
              {(field.options || []).map((opt, j) => (
                <option key={j} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}

          {/* ── Checkbox (multi-select) ──────────────────────── */}
          {field.type === 'checkbox' && (
            <div className="space-y-2">
              {(field.options || []).map((opt, j) => {
                const checked = (answers[field.label] || []).includes(opt);
                return (
                  <label
                    key={j}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        handleCheckbox(field.label, opt, e.target.checked)
                      }
                      className="w-4 h-4 rounded border-slate-300 accent-indigo-600"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-slate-800">
                      {opt}
                    </span>
                  </label>
                );
              })}
            </div>
          )}

          {/* ── Radio Buttons ───────────────────────────────── */}
          {field.type === 'radio' && (
            <div className="space-y-2">
              {(field.options || []).map((opt, j) => (
                <label
                  key={j}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="radio"
                    name={`field-${i}`}
                    value={opt}
                    required={field.required}
                    checked={answers[field.label] === opt}
                    onChange={() => handleChange(field.label, opt)}
                    className="w-4 h-4 accent-indigo-600"
                  />
                  <span className="text-sm text-slate-600 group-hover:text-slate-800">
                    {opt}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={submitting}
        style={{ backgroundColor: customization.primaryColor || '#6366f1' }}
        className="w-full py-3 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60 text-sm"
      >
        {submitting ? 'Submitting...' : 'Submit Response'}
      </button>
    </form>
  );
};

export default DynamicForm;
