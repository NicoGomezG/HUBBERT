/** Bandera de EE.UU. en SVG (los emojis de bandera no se ven en Windows). Simplificada para tamaños chicos. */
export function UsaFlag({ className = "h-3.5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={`${className} rounded-[2px] shadow-sm ring-1 ring-black/10`} role="img" aria-label="Bandera de Estados Unidos">
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(7 * 20) / 13} fill="#3C3B6E" />
      {[
        [2, 1.8], [5, 1.8], [8, 1.8], [10.5, 1.8],
        [3.5, 4.2], [6.5, 4.2], [9.5, 4.2],
        [2, 6.6], [5, 6.6], [8, 6.6], [10.5, 6.6],
        [3.5, 9], [6.5, 9], [9.5, 9],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" fill="#fff" />
      ))}
    </svg>
  );
}
