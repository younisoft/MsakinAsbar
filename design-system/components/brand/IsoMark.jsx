import React from 'react';
export function IsoMark({ standard, label }) {
  return (
    <div className="ma-iso" aria-label={label ? 'ISO ' + standard + ' — ' + label : 'ISO ' + standard}>
      <div className="ma-iso__mark" aria-hidden="true"><span>ISO</span></div>
      <b dir="ltr">{standard}</b>
    </div>
  );
}
