import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function ResidentCard({ tone = 'locker', icon = 'locker', index, title, children }) {
  return (
    <article className={'ma-resident-card ma-resident-card--' + tone}>
      <div className="ma-resident-card__top"><span className="ma-resident-card__icon"><Icon name={icon} strokeWidth={1.5} /></span>{index && <small dir="ltr">{index}</small>}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
