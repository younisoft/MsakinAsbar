import React from 'react';
export function ServiceCheck({ label, checked, defaultChecked, onChange, name = 'service' }) {
  return <label className="ma-service-check"><input type="checkbox" name={name} value={label} checked={checked} defaultChecked={defaultChecked} onChange={onChange} /> {label}</label>;
}
