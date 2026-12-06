import React from 'react';
export function Field({ label, optional, optionalLabel = '(اختياري)', multiline, rows = 2, ...input }) {
  return (
    <label className="ma-field">{label}{optional && <span className="ma-optional"> {optionalLabel}</span>}
      {multiline ? <textarea rows={rows} {...input}></textarea> : <input {...input} />}
    </label>
  );
}
