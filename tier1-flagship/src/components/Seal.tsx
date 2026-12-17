interface SealProps {
  initials: string;
  size?: number;
  className?: string;
  /** Decorative by default; pass a label to expose it to assistive tech. */
  label?: string;
}

/**
 * Engraved chamber seal: the site's monogram, used in the header,
 * the profile portrait plate and the disclaimer. Pure SVG, no assets.
 */
export function Seal({ initials, size = 44, className, label }: SealProps) {
  const ticks = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.8" />
      {ticks.map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="3.5"
          x2="50"
          y2="8.5"
          stroke="currentColor"
          strokeWidth="0.8"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <text
        x="50"
        y="51"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="'Big Shoulders Display Variable', 'Arial Narrow', sans-serif"
        fontWeight="800"
        fontSize="38"
        letterSpacing="1"
      >
        {initials}
      </text>
    </svg>
  );
}
