// Nieve decorativa determinista (sin Math.random para evitar errores de hidratación).
// Dos capas: lejos (puntos pequeños) y cerca (copos y algún corazón).

export function Snow() {
  return (
    <div className="nieve" aria-hidden="true">
      {Array.from({ length: 34 }).map((_, i) => {
        const size = 2 + ((i * 7) % 4);
        return (
          <span
            key={`l${i}`}
            className="copo-lejos"
            style={{
              left: `${(i * 53) % 100}%`,
              width: size,
              height: size,
              opacity: 0.25 + ((i * 11) % 4) / 10,
              animationDuration: `${14 + ((i * 17) % 10)}s`,
              animationDelay: `-${(i * 23) % 24}s`,
            }}
          />
        );
      })}
      {Array.from({ length: 22 }).map((_, i) => {
        const corazon = i % 5 === 2;
        return (
          <span
            key={`c${i}`}
            className={corazon ? "copo-cerca corazon" : "copo-cerca"}
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              fontSize: `${(corazon ? 10 : 12) + ((i * 5) % 10)}px`,
              opacity: corazon ? 0.75 : 0.5 + ((i * 3) % 4) / 10,
              animationDuration: `${9 + ((i * 13) % 9)}s`,
              animationDelay: `-${(i * 19) % 18}s`,
            }}
          >
            {corazon ? "♥︎" : "❄︎"}
          </span>
        );
      })}
    </div>
  );
}
