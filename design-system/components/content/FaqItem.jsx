import React from 'react';
export function FaqItem({ question, children, open }) {
  return <details className="ma-faq-item" open={open}><summary>{question}</summary><p>{children}</p></details>;
}
