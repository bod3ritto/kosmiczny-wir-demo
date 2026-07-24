
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";

const COLOR_PRESETS = [
  { name: "Fiolet", value: "#a78bfa" },
  { name: "Neon Błękit", value: "#38bdf8" },
  { name: "Fuksja", value: "#e879f9" },
  { name: "Złoto", value: "#fbbf24" },
  { name: "Zieleń", value: "#34d399" },
];

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState("#a78bfa");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let angle = 0;

    const render = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.15)";
      ctx.fillRect(0, 0, width, height);

      angle += 0.004;
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < 90; i++) {
        const r = i * 4.5;
        const a = angle + i * 0.1;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = 1 - i / 90;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color]);

  return (
    <div className="relative min-h-[calc(100dvh-72px)] w-full overflow-hidden bg-[#09090b]">
      <div className="absolute top-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-3 sm:top-6 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto">
          <a href="#" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-black/40 px-3.5 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm text-text-secondary backdrop-blur-md transition-colors hover:border-accent/40 hover:text-text-primary">
            <ArrowLeft size={16} /> Powrót do projektów
          </a>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-black/40 px-3.5 py-1.5 sm:px-4 sm:py-2 backdrop-blur-md">
          <span className="text-xs text-text-muted">Motyw:</span>
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setColor(preset.value)}
              style={{ backgroundColor: preset.value }}
              className={`h-4 w-4 sm:h-5 sm:w-5 rounded-full transition-transform hover:scale-125 ${
                color === preset.value
                  ? "ring-2 ring-white ring-offset-2 ring-offset-black"
                  : "opacity-70 hover:opacity-100"
              }`}
              title={preset.name}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 sm:bottom-12 left-1/2 z-10 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 text-center px-4">
        <h1 className="text-xl font-bold text-text-primary sm:text-3xl">
          Kosmiczny Wir (Vortex)
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-text-secondary">
          Subtelna spirala cząsteczek zbiegająca się do centrum.
        </p>
      </div>

      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
