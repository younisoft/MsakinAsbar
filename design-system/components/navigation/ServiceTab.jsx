import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function ServiceTab({ icon, label, index, active, onClick }) {
  return (
    <button type="button" role="tab" aria-selected={!!active} className={'ma-service-tab' + (active ? ' is-active' : '')} onClick={onClick}>
      <Icon name={icon} /><span>{label}</span>{index && <small dir="ltr">{index}</small>}
    </button>
  );
}
