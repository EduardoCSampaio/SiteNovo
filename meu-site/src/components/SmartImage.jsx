import React, { useEffect, useMemo, useState } from 'react';

export default function SmartImage({
  src,
  fallbacks = [],
  alt,
  className = ''
}) {
  const sources = useMemo(
    () => [src, ...fallbacks].filter(Boolean),
    [src, fallbacks]
  );
  const [idx, setIdx] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  useEffect(() => {
    setIdx(0);
    setAllFailed(false);
  }, [src]);

  if (allFailed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#0F2942] via-[#1B4965] to-[#133C3B] flex items-center justify-center overflow-hidden relative`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-90"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C243C" />
              <stop offset="55%" stopColor="#1E5F74" />
              <stop offset="100%" stopColor="#133B3A" />
            </linearGradient>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect width="1200" height="600" fill="url(#skyGrad)" />
          <path
            d="M0 240 Q300 200 600 230 T1200 210 L1200 600 L0 600 Z"
            fill="#0F3D3E"
          />
          <path
            d="M120 225 L260 225 L280 470 L100 470 Z M340 215 L520 215 L545 480 L315 480 Z M640 220 L820 220 L840 475 L620 475 Z M900 210 L1060 210 L1080 470 L880 470 Z"
            fill="url(#waterGrad)"
          />
          <ellipse
            cx="600"
            cy="495"
            rx="580"
            ry="85"
            fill="#E0F2FE"
            opacity="0.22"
          />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={sources[idx]}
      alt={alt}
      className={className}
      onError={() => {
        if (idx + 1 < sources.length) {
          setIdx((prev) => prev + 1);
        } else {
          setAllFailed(true);
        }
      }}
    />
  );
}