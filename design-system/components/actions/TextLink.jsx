import React from 'react';
import { Icon } from '../brand/Icon.jsx';
export function TextLink({ children, href, onClick, trailing = 'line', tone = 'ink' }) {
  const cls = 'ma-text-link' + (tone === 'red' ? ' ma-text-link--red' : '');
  const tail = trailing === 'line' ? <span className="ma-link-line"></span> : trailing === 'arrow' ? <Icon name="arrow-left" /> : null;
  return <a className={cls} href={href} onClick={onClick}>{children}{tail}</a>;
}
