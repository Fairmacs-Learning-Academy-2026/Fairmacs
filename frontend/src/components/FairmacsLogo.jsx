import React from 'react';

export default function FairmacsLogo({ height, className = '', style = {} }) {
  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', ...style }}
    >
      <img
        src="/fairmacs-header-logo.png"
        alt="FAIRMACS"
        className={height ? 'w-auto object-contain block' : 'h-8 sm:h-10 w-auto object-contain block'}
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
