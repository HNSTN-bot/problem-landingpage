import { useEffect, useRef, useCallback } from "react";

function createNoise() {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  const grad = (hash: number, x: number, y: number) => {
    const h = hash & 3;
    const u = h < 2 ? x : y;
    const v = h < 2 ? y : x;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  };
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + t * (b - a);

  return (x: number, y: number) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf);
    const v = fade(yf);
    const aa = perm[perm[X] + Y];
    const ab = perm[perm[X] + Y + 1];
    const ba = perm[perm[X + 1] + Y];
    const bb = perm[perm[X + 1] + Y + 1];
    return lerp(
      lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u),
      lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u),
      v
    );
  };
}

export function FlowSimulation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animFrameRef = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const noise = createNoise();
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    const animate = () => {
      time += 0.006;

      // Full clear each frame for clean lines
      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mouseActive = mx > -500 && my > -500;

      // ── Flowing streamlines from left to right ──
      const lineCount = 40;
      const spacing = h / (lineCount + 1);

      for (let i = 0; i < lineCount; i++) {
        const baseY = spacing * (i + 1);
        const isRed = i % 5 === 0;

        ctx.beginPath();

        const step = 4;
        for (let px = -20; px <= w + 20; px += step) {
          // Noise-driven vertical offset — scrolls left-to-right via time
          const n1 = noise((px * 0.004) + time * 1.2, i * 0.8 + time * 0.3);
          const n2 = noise((px * 0.002) + time * 0.6 + 100, i * 0.4);
          const offsetY = n1 * 30 + n2 * 18 + Math.sin(px * 0.006 - time * 3 + i * 0.5) * 10;

          let finalY = baseY + offsetY;

          // Mouse interaction: waves bend around cursor
          if (mouseActive) {
            const dx = mx - px;
            const dy = my - finalY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const radius = 160;
            if (dist < radius) {
              const strength = (1 - dist / radius) ** 2;
              // Push wave away from cursor
              finalY += (dy < 0 ? -1 : 1) * strength * 45;
              // Add a slight horizontal ripple
              finalY += Math.sin(dist * 0.08 - time * 8) * strength * 12;
            }
          }

          if (px <= -20) ctx.moveTo(px, finalY);
          else ctx.lineTo(px, finalY);
        }

        // Glow near mouse
        let mouseGlow = 0;
        if (mouseActive) {
          const dy = Math.abs(my - baseY);
          mouseGlow = Math.max(0, 1 - dy / 120);
        }

        const baseAlpha = 0.12 + mouseGlow * 0.25;

        if (isRed) {
          ctx.strokeStyle = `rgba(227,6,19,${baseAlpha + 0.1})`;
          ctx.lineWidth = 1.5 + mouseGlow * 2;
        } else {
          const grey = Math.round(170 - mouseGlow * 70);
          ctx.strokeStyle = `rgba(${grey},${grey},${grey + 8},${baseAlpha})`;
          ctx.lineWidth = 0.8 + mouseGlow * 1.2;
        }

        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // ── Secondary fine wave layer (faster, thinner) ──
      const fineCount = 20;
      const fineSpacing = h / (fineCount + 1);

      for (let i = 0; i < fineCount; i++) {
        const baseY = fineSpacing * (i + 0.5) + fineSpacing * 0.5;

        ctx.beginPath();

        for (let px = -10; px <= w + 10; px += 5) {
          const n = noise((px * 0.006) + time * 2, i * 1.3 + 50);
          const offsetY = n * 15 + Math.sin(px * 0.01 - time * 5 + i * 0.9) * 6;

          let finalY = baseY + offsetY;

          if (mouseActive) {
            const dx = mx - px;
            const dy = my - finalY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              const strength = (1 - dist / 120) ** 2;
              finalY += (dy < 0 ? -1 : 1) * strength * 25;
            }
          }

          if (px <= -10) ctx.moveTo(px, finalY);
          else ctx.lineTo(px, finalY);
        }

        ctx.strokeStyle = `rgba(200,200,205,0.07)`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "auto" }}
    />
  );
}