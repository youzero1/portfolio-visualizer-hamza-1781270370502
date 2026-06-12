import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      aria-hidden
    >
      <div
        className="absolute w-[480px] h-[480px] rounded-full blur-3xl opacity-30 transition-transform duration-150"
        style={{
          left: pos.x - 240,
          top: pos.y - 240,
          background: 'radial-gradient(circle, rgba(56,189,248,0.45), rgba(129,140,248,0.18) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}
