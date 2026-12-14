import React from 'react';

export default function FairmacsLogo({ height, className = '', style = {} }) {
  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        ...style,
      }}
    >
      <img
        src="/fairmacs-header-logo.png"
        alt="FAIRMACS"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className={height ? 'w-auto object-contain block pointer-events-none select-none' : 'h-8 sm:h-10 w-auto object-contain block pointer-events-none select-none'}
        style={
          height
            ? {
                height,
                width: 'auto',
                maxHeight: '100%',
                objectFit: 'contain',
                display: 'block',
                pointerEvents: 'none',
                WebkitTouchCallout: 'none',
              }
            : { pointerEvents: 'none', WebkitTouchCallout: 'none' }
        }
      />
    </div>
  );
}
