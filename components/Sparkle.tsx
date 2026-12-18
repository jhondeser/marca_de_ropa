/** Destello de cuatro puntas: el ornamento recurrente de la marca. */
export default function Sparkle({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 0 L12.9 10.6 L24 12 L12.9 13.4 L12 24 L11.1 13.4 L0 12 L11.1 10.6 Z" />
    </svg>
  );
}
