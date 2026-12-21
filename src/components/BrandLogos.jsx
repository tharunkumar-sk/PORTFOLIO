import React from 'react';
import { FaMicrosoft, FaGoogle } from 'react-icons/fa';
import { SiOpenai } from 'react-icons/si';

export const MicrosoftLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2" y="2" width="9" height="9" fill="#F25022" />
    <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
    <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
    <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
  </svg>
);

export const GoogleLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.5v2.9h3.8c2.2-2.1 3.6-5.1 3.6-8.5z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-2.9c-1.1.7-2.5 1.2-4.2 1.2-3.2 0-5.9-2.2-6.9-5.1H1.2v3c2 3.9 6.1 6.7 10.8 6.7z"
    />
    <path
      fill="#FBBC05"
      d="M5.1 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3v-3H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l3.9-3z"
    />
    <path
      fill="#EA4335"
      d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.2 15.2 0 12 0 7.3 0 3.2 2.8 1.2 6.7l3.9 3c1-2.9 3.7-4.9 6.9-4.9z"
    />
  </svg>
);

export const MathWorksLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M2 15.5c3-1 5-6.5 8-9.5 1.7-1.7 3.4-.5 5 2 1.5 2.4 3.4 4.5 7 5.5-3.3 1.4-5.2 3.5-7.4 5.8-1.3 1.3-2.9 1.6-4.4-.2C8.4 17 5.6 15.8 2 15.5z"
      fill="url(#mwGrad)"
    />
    <defs>
      <linearGradient id="mwGrad" x1="2" y1="5" x2="22" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F97316" />
        <stop offset="0.55" stopColor="#EF4444" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
  </svg>
);

export const CelonisLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="#22D3EE" strokeWidth="2.5" strokeDasharray="36 10" />
    <circle cx="12" cy="12" r="4" fill="#8B5CF6" />
  </svg>
);

export const InfosysLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#007CC3" />
    <text
      x="12"
      y="15.5"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="9.5"
      fontWeight="800"
      fontFamily="Inter, sans-serif"
    >
      IN
    </text>
  </svg>
);

export const CognizantLogo = ({ className = 'h-6' }) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 28 24" className="w-6 h-5 shrink-0" aria-hidden="true">
      <polygon points="10,2 2,12 10,22 15,22 7,12 15,2" fill="#0033A0" />
      <polygon points="18,2 10,12 18,22 25,22 17,12 25,2" fill="#26EFE9" />
    </svg>
    <span className="font-heading font-bold tracking-tight text-sm text-cyan-200">
      Cognizant
    </span>
  </span>
);

export const EconomicTimesLogo = ({ className = 'h-6' }) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-rose-600 text-white font-serif font-extrabold text-xs tracking-wider shadow">
      ET
    </span>
    <span className="font-heading font-bold tracking-tight text-sm text-rose-200">
      The Economic Times
    </span>
  </span>
);

export const NotionLogo = ({ className = 'h-6' }) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M4.5 5.2L15.8 4.3c.7-.1 1.1.1 1.5.4l2.7 2c.4.3.5.5.5 1v11.5c0 .7-.3 1.1-1.1 1.2l-12 .7c-.7 0-1.1-.2-1.5-.7L4 17.6c-.3-.4-.4-.8-.4-1.3V6.3c0-.6.3-1 .9-1.1z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.4"
      />
      <path
        d="M8.5 9.2h2l3.8 5.8V9.2h1.7v8.2h-1.8l-4-6v6H8.5V9.2z"
        fill="#0F172A"
      />
    </svg>
    <span className="font-heading font-bold tracking-tight text-sm text-slate-100">
      Notion Workspace
    </span>
  </span>
);

export const OllamaLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M7 9.5C7 6.5 9.2 4 12 4s5 2.5 5 5.5v1.2c1.2.9 2 2.4 2 4.1 0 2.9-3.1 5.2-7 5.2s-7-2.3-7-5.2c0-1.7.8-3.2 2-4.1V9.5z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <circle cx="9.8" cy="12" r="1.1" fill="currentColor" />
    <circle cx="14.2" cy="12" r="1.1" fill="currentColor" />
    <path d="M10.8 14.8c.7.6 1.7.6 2.4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const N8nLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="5" cy="12" r="2.4" stroke="#FB7185" strokeWidth="1.9" />
    <circle cx="12" cy="7" r="2.4" stroke="#FB7185" strokeWidth="1.9" />
    <circle cx="12" cy="17" r="2.4" stroke="#FB7185" strokeWidth="1.9" />
    <circle cx="19" cy="12" r="2.4" stroke="#FB7185" strokeWidth="1.9" />
    <path d="M7.1 10.7l2.8-2.2M7.1 13.3l2.8 2.2M14.1 8.5l2.8 2.2M14.1 15.5l2.8-2.2" stroke="#FB7185" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const AntigravityLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 3L4.5 20h3.4l1.6-3.8h5L16.1 20h3.4L12 3zm0 5.6l1.7 4.4h-3.4L12 8.6z"
      fill="url(#agyGrad)"
    />
    <defs>
      <linearGradient id="agyGrad" x1="4" y1="3" x2="20" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" />
        <stop offset="1" stopColor="#A855F7" />
      </linearGradient>
    </defs>
  </svg>
);

export const OpenAILogo = ({ className = 'w-6 h-6' }) => (
  <SiOpenai className={className} aria-hidden="true" />
);

export const CERT_BRAND_ICON = {
  Microsoft: MicrosoftLogo,
  Google: GoogleLogo,
  MathWorks: MathWorksLogo,
  Celonis: CelonisLogo,
  Infosys: InfosysLogo,
};

export { FaMicrosoft, FaGoogle };
