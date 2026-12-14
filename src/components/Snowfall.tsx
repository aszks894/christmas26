import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  sway: number;
  phase: number;
  color: string;
}

export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let flakes: Flake[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const count = Math.min(70, Math.round(window.innerWidth / 18));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: (Math.random() * 1.8 + 0.8) * dpr,
        speed: (Math.random() * 0.5 + 0.3) * dpr,
        sway: Math.random() * 1.2 * dpr,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.5 ? "rgba(200,208,216,0.8)" : "rgba(168,213,229,0.8)",
      }));
    };

    const tick = () => {
      if (running) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const f of flakes) {
          f.y += f.speed;
          f.phase += 0.01;
          const x = f.x + Math.sin(f.phase) * f.sway;
          if (f.y > canvas.height + 4) {
            f.y = -4;
            f.x = Math.random() * canvas.width;
          }
          ctx.beginPath();
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.color;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      running = !document.hidden;
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
