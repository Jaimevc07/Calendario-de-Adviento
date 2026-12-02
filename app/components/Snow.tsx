// Nieve decorativa determinista (sin Math.random para evitar errores de hidratación)
export function Snow() {
  return (
    <div className="nieve" aria-hidden="true">
      {Array.from({ length: 40 }).map((_, i) => {
        const size = 3 + ((i * 7) % 6);
        return (
          <span
            key={i}
            style={{
              left: `${(i * 53) % 100}%`,
              width: size,
              height: size,
              opacity: 0.35 + ((i * 11) % 5) / 10,
              animationDuration: `${9 + ((i * 17) % 12)}s`,
              animationDelay: `-${(i * 23) % 20}s`,
            }}
          />
        );
      })}
    </div>
  );
}
