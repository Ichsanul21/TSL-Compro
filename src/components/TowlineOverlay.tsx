/** One continuous red towline running down the whole page near the right edge. Decorative. */
export function TowlineOverlay() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 1000"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    >
      <path
        className="towline-draw"
        d="M98.6 0 C97.2 75 99.6 140 98 220 C96.6 300 99.2 340 98.2 420 C97.2 500 99.4 560 98.4 640 C97.4 720 99.2 760 98.2 840 C97.4 910 98.8 950 98.4 1000"
        fill="none"
        stroke="#5cc4ec"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
