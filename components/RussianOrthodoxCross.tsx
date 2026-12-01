export default function RussianOrthodoxCross({ size = 48 }: { size?: number }) {
  // Drawn on a 234 x 380 grid; `size` sets the height, width follows the proportions.
  return (
    <svg
      width={(size * 234) / 380}
      height={size}
      viewBox="0 0 234 380"
      fill="#C9A84C"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Vertical beam */}
      <rect x="108" y="0" width="30" height="380" />
      {/* Crossbar */}
      <rect x="15" y="90" width="217" height="32" />
      {/* Slanted footrest */}
      <polygon points="48,228 200,290 198,324 45,262" />
    </svg>
  );
}
