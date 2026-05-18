'use client';

interface ConfettiProps {
  seed?: number;
  count?: number;
}

export function Confetti({ seed = 1, count = 14 }: ConfettiProps) {
  const rand = (i: number, s: number) => {
    const x = Math.sin(i * 9301 + s * 49297) * 233280;
    return x - Math.floor(x);
  };
  const colors = ['#B8462A', '#C99A4A', '#6F7A52', '#1F1611', '#E8C9BC'];
  return (
    <div className="mg-confetti" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const x = rand(i, seed) * 100;
        const y = rand(i + 100, seed) * 100;
        const size = 4 + rand(i + 200, seed) * 6;
        const c = colors[i % colors.length];
        const rot = rand(i + 300, seed) * 360;
        const shape = i % 3;
        return (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: shape === 2 ? size * 0.4 : size,
              height: size,
              background: c,
              borderRadius: shape === 0 ? '999px' : shape === 1 ? '2px' : '0',
              transform: `rotate(${rot}deg)`,
              opacity: 0.85,
            }}
          />
        );
      })}
    </div>
  );
}
