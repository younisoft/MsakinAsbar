import React from 'react';
export function LifeStop({ number, label, sub, active, onClick, arrow = '↖' }) {
  return (
    <button type="button" aria-pressed={!!active} className={'ma-life-stop' + (active ? ' is-active' : '')} onClick={onClick}>
      <span className="ma-life-stop__num" dir="ltr">{number}</span>
      <span className="ma-life-stop__label">{label}<small>{sub}</small></span>
      <span className="ma-life-stop__arrow" aria-hidden="true">{arrow}</span>
    </button>
  );
}
