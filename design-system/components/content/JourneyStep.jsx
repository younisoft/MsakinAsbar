import React from 'react';
export function JourneyStep({ number, title, children, active = false }) {
  return (
    <li className={'ma-journey-step' + (active ? ' is-active' : '')}>
      <span className="ma-step-number">{number}</span>
      <h3>{title}</h3>
      <p>{children}</p>
    </li>
  );
}
