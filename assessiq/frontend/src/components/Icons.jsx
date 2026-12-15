import React from 'react';

/* Codio-inspired Brand Wordmark with signature Sky Blue / Cyan Toggle Pill */
export function BrandWordmark({ dark = false, size = 'sm' }) {
  const textColor = dark ? '#ffffff' : '#000000';
  const pillColor = '#2baeff';
  const h = size === 'lg' ? 42 : 26;
  const fz = size === 'lg' ? 30 : 21;
  const pillW = size === 'lg' ? 50 : 34;
  const pillH = size === 'lg' ? 24 : 16;
  const knob = size === 'lg' ? 18 : 12;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'lg' ? 8 : 5,
        fontWeight: 700,
        fontSize: fz,
        letterSpacing: '-0.04em',
        color: textColor,
        lineHeight: 1,
        height: h,
      }}
    >
      <span>ASSESS</span>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          width: pillW,
          height: pillH,
          borderRadius: 100,
          background: pillColor,
          padding: 2,
        }}
      >
        <span
          style={{
            width: knob,
            height: knob,
            borderRadius: '50%',
            background: '#ffffff',
          }}
        />
      </span>
      <span>IQ</span>
    </span>
  );
}

/* Giant Full-Width Footer Graphic Wordmark matching Codio's footer */
export function GiantFooterWordmark({ dark = false }) {
  const textColor = dark ? '#ffffff' : '#000000';
  return (
    <svg
      viewBox="0 0 1200 170"
      width="100%"
      aria-label="Edvora"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <text
        x="0"
        y="138"
        fill={textColor}
        fontFamily="Plus Jakarta Sans, Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="152"
        letterSpacing="-6"
      >
        ASSESS
      </text>
      {/* Signature Cyan Toggle Pill replacing the middle divider / O */}
      <rect x="572" y="28" width="235" height="114" rx="57" fill="#00ece5" />
      <circle cx="749" cy="85" r="44" fill="#ffffff" />
      {/* Subtle pointer glyph inside white circle */}
      <path d="M741 72l20 12-9 3-4 9z" fill="#000000" />
      <text
        x="828"
        y="138"
        fill={textColor}
        fontFamily="Plus Jakarta Sans, Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="152"
        letterSpacing="-6"
      >
        IQ
      </text>
    </svg>
  );
}

/* Codio-style 4-Lobe Organic Clover Icon Badge */
export function CloverBadge({ color = 'purple', icon = 'spark', size = 56 }) {
  const palette = {
    purple: { bg: '#9747ff', fg: '#ffffff' },
    black: { bg: '#000000', fg: '#ffffff' },
    cyan: { bg: '#00ece5', fg: '#000000' },
    mid: { bg: '#434343', fg: '#ffffff' },
    white: { bg: '#ffffff', fg: '#000000' },
    sky: { bg: '#2baeff', fg: '#000000' },
  };
  const { bg, fg } = palette[color] || palette.purple;

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="23" cy="23" r="15" fill={bg} />
      <circle cx="41" cy="23" r="15" fill={bg} />
      <circle cx="23" cy="41" r="15" fill={bg} />
      <circle cx="41" cy="41" r="15" fill={bg} />
      <rect x="20" y="20" width="24" height="24" fill={bg} />
      {icon === 'codeClover' ? (
        <text
          x="32"
          y="37"
          textAnchor="middle"
          fill={fg}
          fontFamily="Fira Code, monospace"
          fontSize="15"
          fontWeight="600"
        >
          {'{/}'}
        </text>
      ) : icon === 'scanClover' ? (
        <path
          d="M24 26v-3h3M40 26v-3h-3M24 38v3h3M40 38v3h-3M25 32h14"
          stroke={fg}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : icon === 'shieldClover' ? (
        <path
          d="M32 21l9 3.5v6.5c0 5.5-3.8 9.2-9 11-5.2-1.8-9-5.5-9-11v-6.5L32 21z"
          stroke={fg}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M32 22v20M22 32h20M25 25l14 14M39 25L25 39"
          stroke={fg}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/* Signature Toggle-Pill Checkmark used in Educators (purple) & Students (white) cards */
export function ToggleCheck({ variant = 'purple' }) {
  const isPurple = variant === 'purple';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: 46,
        height: 26,
        borderRadius: 100,
        background: isPurple ? '#9747ff' : '#ffffff',
        padding: 3,
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: isPurple ? '#ffffff' : '#000000',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={isPurple ? '#9747ff' : '#ffffff'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5 9-10" />
        </svg>
      </span>
    </span>
  );
}

/* Standard UI & Dashboard SVG Icons */
const PATHS = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  upload: 'M12 16V4m0 0l-4 4m4-4l4 4M4 20h16',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  chart: 'M4 20V10m6 10V4m6 16v-7m5 7H3',
  plus: 'M12 5v14M5 12h14',
  inbox: 'M4 13l2-8h12l2 8M4 13v6h16v-6M4 13h5l1 2h4l1-2h5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  clock: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z',
  users: 'M16 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 15c2.5 0 4 1.5 4 4',
  check: 'M5 12l5 5 9-10',
  logout: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
  bell: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 18L18 6M6 6l12 12',
  student: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
  teacher: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  ai: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1',
  flag: 'M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9',
  tip: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  export: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4',
  eye: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  scan: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  type: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  approve: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  warn: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
  trash: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  drag: 'M4 8h16M4 16h16',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  chevDown: 'M6 9l6 6 6-6',
  arrowLeft: 'M19 12H5M12 19l-7-7 7-7',
  arrowRight: 'M5 12h14M12 5l7 7-7 7',
};

export function Ic({ n, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[n] || PATHS.info} />
    </svg>
  );
}
