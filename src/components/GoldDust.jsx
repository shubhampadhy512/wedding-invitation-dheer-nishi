import { useEffect, useRef } from "react";

/** Slowly rising golden specks drawn on a full-screen canvas. */
export default function GoldDust() {
  const ref = useRef();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const specks = [];
    const resize = () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
    };
    resize();
    addEventListener("resize", resize);
    for (let i = 0; i < 38; i++) {
      specks.push({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 0.6 + Math.random() * 1.8,
        s: 0.15 + Math.random() * 0.4,
        ph: Math.random() * 6,
        tw: 0.02 + Math.random() * 0.03,
      });
    }
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.shadowColor = "rgba(255,200,90,.9)";
      ctx.shadowBlur = 8;
      specks.forEach((p) => {
        p.y -= p.s;
        p.x += Math.sin(p.ph) * 0.15;
        p.ph += p.tw;
        if (p.y < -5) {
          p.y = h + 5;
          p.x = Math.random() * w;
        }
        ctx.fillStyle = `rgba(255,214,120,${0.25 + 0.5 * Math.abs(Math.sin(p.ph * 2))})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    };
    frame();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="gld" aria-hidden="true" />;
}
