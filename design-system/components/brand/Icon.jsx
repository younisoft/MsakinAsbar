import React from 'react';
// Stroke icons copied verbatim from the MsakinAsbar site markup (24×24, stroke 1.6, round caps).
const P = {
  'arrow-left': ['M20 12H4m7-7-7 7 7 7'],
  'arrow-right': ['M4 12h16m-7-7 7 7-7 7'],
  'home': ['m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7'],
  'shield-check': ['m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z','m8 12 3 3 5-6'],
  'meal': ['M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10 7h4M5 21h14'],
  'check': ['m5 12 4 4L19 6'],
  'expand': ['M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'],
  'close': ['m6 6 12 12M6 18 18 6'],
  'bed': ['M3 18V7m18 11v-7H3M3 17h18M5 11V7h5a3 3 0 0 1 3 3v1m0-2h5a3 3 0 0 1 3 3M3 21v-3m18 3v-3'],
  'sofa': ['M5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 12a2 2 0 0 0-2 2v4h18v-4a2 2 0 0 0-4 0v1H7v-1a2 2 0 0 0-2-2Zm0 6v3m14-3v3'],
  'x': ['M4 3h4l12 18h-4L4 3Zm16 0L4 21'],
  'tiktok': ['M14 3h3c.5 2.5 2 4 4 4v3a8 8 0 0 1-4-1v7a5 5 0 1 1-5-5v3a2 2 0 1 0 2 2V3Z'],
};
function Shapes({ name }) {
  if (name === 'bus') return <><rect x="4" y="3" width="16" height="16" rx="4"/><path d="M4 11h16M8 3v8M16 3v8M7 19v2M17 19v2M7 15h2M15 15h2"/></>;
  if (name === 'locker') return <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18M8 8h1M15 8h1M9 12v3M15 12v3"/></>;
  if (name === 'linkedin') return <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m4 0v-7m0 3a3 3 0 0 1 6 0v4"/><circle cx="7" cy="7" r=".7" fill="currentColor" stroke="none"/></>;
  if (name === 'instagram') return <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></>;
  return (P[name] || []).map((d, i) => <path key={i} d={d}/>);
}
export function Icon({ name, size, strokeWidth = 1.6, className = '', style }) {
  const s = size ? { width: size, height: size, ...style } : style;
  return (
    <svg className={'ma-icon ' + className} style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <Shapes name={name}/>
    </svg>
  );
}
export const ICON_NAMES = ['arrow-left','arrow-right','home','bus','meal','shield-check','check','expand','close','locker','bed','sofa','linkedin','x','instagram','tiktok'];
