import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function PlanChoice({ icon, label, checked, defaultChecked, onChange, name = 'service', value }) {
  return (
    <label className="ma-plan-choice">
      <input type="checkbox" name={name} value={value || label} checked={checked} defaultChecked={defaultChecked} onChange={onChange} />
      <span><Icon name={icon} />{label}</span>
    </label>
  );
}
