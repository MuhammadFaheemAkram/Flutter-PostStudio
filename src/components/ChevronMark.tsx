interface ChevronMarkProps {
  size?: number;
  className?: string;
}

/**
 * The studio's mark: two slanted bars meeting in a chevron, in the two
 * Flutter blues. A nod to the framework's angular shapes, not its logo.
 */
export function ChevronMark({ size = 34, className = '' }: ChevronMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 2 L34 2 L14 22 L2 22 Z" fill="#13B9FD" />
      <path d="M14 22 L26 22 L38 38 L26 38 Z" fill="#0468D7" />
      <path d="M14 22 L26 22 L20 30 Z" fill="#042B59" opacity="0.55" />
    </svg>
  );
}
