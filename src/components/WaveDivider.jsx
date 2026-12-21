import React from 'react';

/**
 * Curved SVG wave transition between Midnight Black and Crisp White sections.
 */
const WaveDivider = ({ from = '#050814', to = '#f8fafc', flip = false }) => {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: from }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={`w-full h-12 md:h-20 block ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,24 C320,96 640,-10 960,42 C1180,78 1320,54 1440,20 L1440,90 L0,90 Z"
          fill={to}
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
