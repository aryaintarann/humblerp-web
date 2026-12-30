"use client";

import { useEffect, useRef } from "react";

const DURATION = 1600;
const STAGGER = 700;
const SETTLE = 500; // dots fade into the solid lettering
const FILL = "#211516";
const EDGE = "#b5121b";
const SWEEP = 1400; // one pass of light over the finished word, like the logo at the top

type Dot = { x: number; y: number; fromX: number; fromY: number; delay: number; edge: boolean };

// Dots fly in and lock into solid lettering; a light then passes over it, and again on hover.
export function ParticleWord({ text }: { text: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let gap = 4;
    let width = 0;
    let height = 0;
    let fontSize = 100;
    let family = "";
    let baseline = 0;
    let start = 0;
    let frame = 0;
    let visible = false;
    let sweepAt = 0;

    const lettering = (alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.font = `${fontSize}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = FILL;
      ctx.fillText(text, width / 2, baseline);
      ctx.strokeStyle = EDGE;
      ctx.lineWidth = 1.5;
      ctx.strokeText(text, width / 2, baseline);
    };

    const draw = (now: number) => {
      const elapsed = still ? Infinity : now - start;
      const solid = Math.min(1, Math.max(0, (elapsed - DURATION - STAGGER) / SETTLE));
      ctx.clearRect(0, 0, width, height);
      if (solid > 0) lettering(solid);

      if (solid < 1) {
        for (const d of dots) {
          const t = Math.min(1, Math.max(0, (elapsed - d.delay) / DURATION));
          const ease = 1 - (1 - t) ** 4;
          ctx.globalAlpha = ease * (1 - solid);
          ctx.fillStyle = d.edge || t < 1 ? EDGE : FILL;
          ctx.fillRect(d.fromX + (d.x - d.fromX) * ease, d.fromY + (d.y - d.fromY) * ease, gap - 1, gap - 1);
        }
      }

      const sweep = still ? 1 : (now - sweepAt) / SWEEP;
      if (solid === 1 && sweep > 0 && sweep < 1) {
        const band = width * 0.22;
        const x = -band + (width + band * 2) * (0.5 - Math.cos(Math.PI * sweep) / 2);
        const light = ctx.createLinearGradient(x - band, 0, x + band, height * 0.45);
        light.addColorStop(0, "rgba(255,255,255,0)");
        light.addColorStop(0.5, "rgba(255,255,255,0.28)");
        light.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalCompositeOperation = "source-atop"; // only the letters catch the light
        ctx.globalAlpha = 1;
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
      return solid < 1 || sweep < 1;
    };

    // one loop for entrance and light; it stops as soon as nothing is moving
    const run = () => {
      cancelAnimationFrame(frame);
      const step = (now: number) => {
        if (draw(now)) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const replay = () => {
      start = performance.now();
      sweepAt = start + DURATION + STAGGER + SETTLE;
      run();
    };

    const build = async () => {
      family = getComputedStyle(canvas).fontFamily;
      await document.fonts.load(`100px ${family}`);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.font = `100px ${family}`;
      // size from the real glyph box, so tall capitals are never cut off
      const box = ctx.measureText(text);
      const tall = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
      fontSize = Math.min((width * 0.96 * 100) / box.width, (height * 0.92 * 100) / tall);
      baseline = (height + ((box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) * fontSize) / 100) / 2;

      // draw the word once, read which pixels it covers, then keep one dot per grid cell
      ctx.clearRect(0, 0, width, height);
      lettering(1);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const covered = (x: number, y: number) =>
        x >= 0 && y >= 0 && x < width && y < height &&
        pixels[(Math.floor(y * ratio) * canvas.width + Math.floor(x * ratio)) * 4 + 3] > 127;
      gap = Math.max(3, Math.round(width / 220));
      dots = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (!covered(x, y)) continue;
          dots.push({
            x,
            y,
            fromX: Math.random() * width,
            fromY: Math.random() * height,
            delay: (x / width) * STAGGER * 0.6 + Math.random() * STAGGER * 0.4,
            edge: !covered(x - gap, y) || !covered(x + gap, y) || !covered(x, y - gap) || !covered(x, y + gap),
          });
        }
      }
      ctx.clearRect(0, 0, width, height);
      if (visible) replay();
    };

    const shine = () => {
      // ignore while the word is still assembling or a pass is running
      if (still || performance.now() < sweepAt + SWEEP) return;
      sweepAt = performance.now();
      run();
    };
    canvas.addEventListener("pointerenter", shine);

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && dots.length) replay();
      },
      { threshold: 0.6 },
    );
    const resized = new ResizeObserver(() => canvas.clientWidth !== width && build());
    seen.observe(canvas);
    resized.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      canvas.removeEventListener("pointerenter", shine);
    };
  }, [text]);

  return <canvas ref={ref} className="particle-word" role="img" aria-label={text} />;
}
