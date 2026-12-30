import React from 'react';

export default function WayfareLogo({ subtitle = 'AI TRIP PLANNER' }) {
  return (
    <span className="brand-lockup">
      <span className="brand-symbol-unique" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none" className="w-6 h-6">
          <defs>
            <linearGradient id="wfGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f0b37e" />
              <stop offset="50%" stopColor="#d9829b" />
              <stop offset="100%" stopColor="#7c5cff" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="14" stroke="url(#wfGrad)" strokeWidth="1.6" strokeDasharray="3.5 3" opacity="0.75" />
          <path
            d="M26.5 9.5L10.5 16.2L16.3 19.2L19.3 25L26.5 9.5Z"
            fill="url(#wfGrad)"
          />
          <path
            d="M16.3 19.2L26.5 9.5"
            stroke="#0b0c12"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="10.5" cy="25.5" r="2" fill="#58c7b6" />
        </svg>
      </span>
      <span className="brand-name-unique">
        <strong>wayfare<span className="brand-dot">.</span></strong>
        {subtitle && <small>{subtitle}</small>}
      </span>
    </span>
  );
}
