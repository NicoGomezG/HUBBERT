/** Bandera de Chile en SVG (los emojis de bandera no se ven en Windows). */
export function ChileFlag({ className = "h-3.5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={`${className} rounded-[2px] shadow-sm ring-1 ring-black/10`} role="img" aria-label="Bandera de Chile">
      <rect width="30" height="10" fill="#fff" />
      <rect y="10" width="30" height="10" fill="#D52B1E" />
      <rect width="10" height="10" fill="#0039A6" />
      <polygon
        fill="#fff"
        points="5,2.4 5.58,4.2 7.47,4.2 5.94,5.31 6.53,7.1 5,5.99 3.47,7.1 4.06,5.31 2.53,4.2 4.42,4.2"
      />
    </svg>
  );
}
