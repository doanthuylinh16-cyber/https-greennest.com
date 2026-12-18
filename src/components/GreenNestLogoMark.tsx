import React from 'react';

interface GreenNestLogoMarkProps {
  className?: string;
  primaryColor?: string;
  accentColor?: string;
}

export const GreenNestLogoMark: React.FC<GreenNestLogoMarkProps> = ({
  className = 'w-6 h-6',
  primaryColor = 'currentColor',
  accentColor = '#C8A97E',
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left Bamboo Leaf */}
      <path
        d="M58 64C42 54 30 37 26 20C43 24 58 37 61 56L58 64Z"
        fill={primaryColor}
      />
      <path
        d="M33 27L55 56"
        stroke="#F5F2EB"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Right Bamboo Leaf */}
      <path
        d="M62 64C78 54 90 37 94 20C77 24 62 37 59 56L62 64Z"
        fill={primaryColor}
      />
      <path
        d="M87 27L65 56"
        stroke="#F5F2EB"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      {/* Crossed Leaf Stems */}
      <path
        d="M57 59L49 74M63 59L71 74"
        stroke={primaryColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Inner Bamboo Gold Nest Arc */}
      <path
        d="M34 69C45 81 75 81 86 69C77 88 43 88 34 69Z"
        fill={accentColor}
      />
      {/* Outer Forest Nest Cradle */}
      <path
        d="M24 57C23 84 41 101 60 101C79 101 97 84 96 57C93 80 77 93 60 93C43 93 27 80 24 57Z"
        fill={primaryColor}
      />
    </svg>
  );
};

export function buildGreenNestSvgString(
  variant: 'cream' | 'forest' | 'laser',
): string {
  const bg =
    variant === 'cream'
      ? '#F5F2EB'
      : variant === 'forest'
        ? '#2D4739'
        : '#E3C79E';
  const primary =
    variant === 'cream'
      ? '#2D4739'
      : variant === 'forest'
        ? '#F5F2EB'
        : '#56381A';
  const accent =
    variant === 'cream'
      ? '#C8A97E'
      : variant === 'forest'
        ? '#C8A97E'
        : '#734E29';
  const vein =
    variant === 'cream'
      ? '#F5F2EB'
      : variant === 'forest'
        ? '#2D4739'
        : '#E3C79E';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <rect width="400" height="400" rx="48" fill="${bg}"/>
  <g transform="translate(80, 42) scale(2)">
    <path d="M58 64C42 54 30 37 26 20C43 24 58 37 61 56L58 64Z" fill="${primary}"/>
    <path d="M33 27L55 56" stroke="${vein}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M62 64C78 54 90 37 94 20C77 24 62 37 59 56L62 64Z" fill="${primary}"/>
    <path d="M87 27L65 56" stroke="${vein}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M57 59L49 74M63 59L71 74" stroke="${primary}" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M34 69C45 81 75 81 86 69C77 88 43 88 34 69Z" fill="${accent}"/>
    <path d="M24 57C23 84 41 101 60 101C79 101 97 84 96 57C93 80 77 93 60 93C43 93 27 80 24 57Z" fill="${primary}"/>
  </g>
  <text x="200" y="332" text-anchor="middle" fill="${primary}" font-family="Georgia, serif" font-size="36" font-weight="700" letter-spacing="3">GREENNEST</text>
</svg>`;
}
