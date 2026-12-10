import React from 'react';

export default function FairmacsLogo({ height, className = '', style = {} }) {
  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', ...style }}
    >
      <img
        src="/fairmacs-header-logo.png"
        alt="FAIRMACS — ACROSS ALL BOUNDARIES"
        className={height ? 'w-auto object-contain block' : 'h-9 sm:h-12 w-auto object-contain block'}
        style={
          height
            ? {
                height,
                width: 'auto',
                maxHeight: '100%',
                objectFit: 'contain',
                display: 'block',
              }
            : undefined
        }
      />
    </div>
  );
}
