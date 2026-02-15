import React from "react";

const sedanPath =
  "M 30 70 Q 30 55 50 50 L 80 50 Q 95 50 105 35 L 130 35 Q 155 35 165 50 L 210 50 Q 230 52 235 65 L 235 72 Q 235 75 232 75 L 225 75 Q 220 60 210 60 Q 200 60 195 75 L 75 75 Q 70 60 60 60 Q 50 60 45 75 L 38 75 Q 30 75 30 70 Z";

const coupePath =
  "M 30 70 Q 30 55 50 50 L 90 50 Q 100 50 110 30 L 145 28 Q 170 30 175 50 L 210 50 Q 230 52 235 65 L 235 72 Q 235 75 232 75 L 225 75 Q 220 60 210 60 Q 200 60 195 75 L 75 75 Q 70 60 60 60 Q 50 60 45 75 L 38 75 Q 30 75 30 70 Z";

// Brand-themed accent colors
const brandColors = {
  Honda: { primary: "#E40521", secondary: "#cc0000" },
  Infiniti: { primary: "#1C1C1C", secondary: "#444444" },
  Ford: { primary: "#003478", secondary: "#1560BD" },
  Mazda: { primary: "#910a1d", secondary: "#b01030" },
  Volkswagen: { primary: "#001E50", secondary: "#003882" },
  Hyundai: { primary: "#002C5F", secondary: "#0047AB" },
};

const CarIllustration = ({ brand, bodyStyle, name }) => {
  const colors = brandColors[brand] || { primary: "#6a0dad", secondary: "#8b5cf6" };
  const path = bodyStyle === "Coupe" ? coupePath : sedanPath;

  return (
    <svg
      viewBox="0 0 260 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", maxHeight: "150px" }}
      aria-label={`${name} illustration`}
    >
      <defs>
        <linearGradient id={`grad-${brand}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.primary} stopOpacity="0.9" />
          <stop offset="100%" stopColor={colors.secondary} stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`glass-${brand}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b8d4f0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7ab0e0" stopOpacity="0.7" />
        </linearGradient>
        <filter id={`shadow-${brand}`}>
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Ground reflection */}
      <ellipse cx="132" cy="82" rx="100" ry="6" fill="#e0e0e0" opacity="0.4" />

      {/* Car body */}
      <path
        d={path}
        fill={`url(#grad-${brand})`}
        stroke={colors.primary}
        strokeWidth="1"
        filter={`url(#shadow-${brand})`}
      />

      {/* Windows */}
      {bodyStyle === "Coupe" ? (
        <path
          d="M 95 49 Q 102 49 112 31 L 143 29 Q 162 30 168 49 L 95 49 Z"
          fill={`url(#glass-${brand})`}
          stroke={colors.primary}
          strokeWidth="0.5"
        />
      ) : (
        <>
          <path
            d="M 85 49 Q 98 49 107 36 L 128 36 L 128 49 Z"
            fill={`url(#glass-${brand})`}
            stroke={colors.primary}
            strokeWidth="0.5"
          />
          <path
            d="M 131 36 L 160 36 Q 158 49 160 49 L 131 49 Z"
            fill={`url(#glass-${brand})`}
            stroke={colors.primary}
            strokeWidth="0.5"
          />
        </>
      )}

      {/* Headlight */}
      <ellipse cx="230" cy="62" rx="4" ry="5" fill="#ffffcc" stroke="#ccc" strokeWidth="0.5" />

      {/* Taillight */}
      <rect x="31" y="58" width="4" height="8" rx="1" fill="#ff3333" opacity="0.9" />

      {/* Front wheel */}
      <circle cx="210" cy="72" r="13" fill="#333" stroke="#222" strokeWidth="1.5" />
      <circle cx="210" cy="72" r="8" fill="#555" />
      <circle cx="210" cy="72" r="3" fill="#888" />

      {/* Rear wheel */}
      <circle cx="60" cy="72" r="13" fill="#333" stroke="#222" strokeWidth="1.5" />
      <circle cx="60" cy="72" r="8" fill="#555" />
      <circle cx="60" cy="72" r="3" fill="#888" />

      {/* Door handle */}
      <rect x="120" y="48" width="12" height="2" rx="1" fill="rgba(255,255,255,0.3)" />

      {/* Side mirror */}
      <rect x="83" y="46" width="5" height="4" rx="1" fill={colors.primary} stroke={colors.primary} strokeWidth="0.5" />

      {/* Brand name under car */}
      <text
        x="132"
        y="96"
        textAnchor="middle"
        fontFamily="'Open Sans', sans-serif"
        fontSize="9"
        fontWeight="700"
        fill={colors.primary}
        opacity="0.7"
      >
        {name}
      </text>
    </svg>
  );
};

export default CarIllustration;
