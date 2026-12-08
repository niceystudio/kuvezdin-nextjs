export default function RussianOrthodoxCross({ size = 48 }: { size?: number }) {
  // Drawn on a 358 x 538 grid; `size` sets the height, width follows the proportions.
  return (
    <svg
      width={(size * 358) / 538}
      height={size}
      viewBox="16 16 358 538"
      fill="#C9A84C"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Vertical beam */}
      <rect x="171" y="18" width="48" height="534" rx="2" />
      {/* Title board */}
      <rect x="125" y="55" width="140" height="46" rx="2" />
      {/* Crossbar */}
      <rect x="18" y="141" width="354" height="48" rx="2" />
      {/* Slanted footrest */}
      <path d="m125,343 140,117v54l-140-117z" strokeLinejoin="round" />
    </svg>
  );
}
