export interface BrandMonogramProps {
  className?: string;
  size?: number;
}

export const BrandMonogram = ({ className, size = 40 }: BrandMonogramProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VedVibes Monogram"
      role="img"
    >
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="2"
        fill="none"
        stroke="rgba(28, 25, 23, 0.28)"
        strokeWidth="1"
      />
      <text
        x="50%"
        y="53%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#1C1917"
        style={{
          fontFamily: 'var(--font-display, "Instrument Serif", Georgia, serif)',
          fontSize: '22px',
          fontWeight: 400,
          letterSpacing: '-0.06em',
        }}
      >
        VV
      </text>
      <circle cx="31.5" cy="10.5" r="1.5" fill="#590907" />
    </svg>
  );
};
