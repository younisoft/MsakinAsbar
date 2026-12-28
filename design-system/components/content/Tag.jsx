import React from 'react';
export function Tag({ children, variant = 'soft' }) {
  return <span className={'ma-tag' + (variant === 'outline' ? ' ma-tag--outline' : '')}>{children}</span>;
}
export function StepPill({ children }) {
  return <span className="ma-step-pill">{children}</span>;
}
