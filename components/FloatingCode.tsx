// symbol, left (%), size (rem), seconds for one trip up, head start (seconds)
const symbols: [string, number, number, number, number][] = [
  ['{ }', 4, 2.25, 26, 3],
  ['</>', 15, 1.25, 20, 12],
  [';', 25, 2, 23, 19],
  ['( )', 35, 1.5, 28, 8],
  ['=>', 46, 1.75, 22, 16],
  ['[ ]', 56, 1.25, 25, 2],
  ['&&', 66, 1.5, 21, 10],
  ['</>', 77, 2.25, 29, 22],
  ['{ }', 87, 1.5, 24, 6],
  ['#', 95, 1.75, 27, 15],
]

// Faint code symbols that drift up behind a section. The parent must be positioned.
export function FloatingCode() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden font-mono leading-none text-leaf select-none [container-type:size]">
      {symbols.map(([symbol, left, size, duration, headStart]) => (
        <span key={left} className="float-code" style={{ left: `${left}%`, fontSize: `${size}rem`, animationDuration: `${duration}s`, animationDelay: `-${headStart}s` }}>{symbol}</span>
      ))}
    </div>
  )
}
