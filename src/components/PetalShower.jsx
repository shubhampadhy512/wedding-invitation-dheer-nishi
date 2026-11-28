import { useEffect, useRef } from "react";

/** Rose petals falling for a few seconds after the invitation is opened. */
export default function PetalShower({ run }) {
  const ref = useRef();
  useEffect(() => {
    if (!run || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = innerWidth);
    const h = (canvas.height = innerHeight);
    let petals = [];
    let raf;
    const start = performance.now();

    const gradient = (c1, c2, y1, y2) => {
      const g = ctx.createLinearGradient(0, y1, 0, y2);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      return g;
    };
    const roundPetal = new Path2D("M0 -1C.9 -.9 1 .4 .2 1C.05 1.05 -.05 1.05 -.2 1C-1 .4 -.9 -.9 0 -1Z");
    const longPetal = new Path2D("M0 -1.3C.8 -.5 .7 .7 0 1.1C-.7 .7 -.8 -.5 0 -1.3Z");
    const styles = [
      [roundPetal, gradient("#ff5a85", "#a80f38", -1, 1)],
      [roundPetal, gradient("#ff9db8", "#e0457b", -1, 1)],
      [longPetal, gradient("#ff6fa5", "#fff", -1.3, 1.1)],
      [longPetal, gradient("#ffc4d8", "#fffaf5", -1.3, 1.1)],
    ];
    const spawn = () => {
      const k = (Math.random() * 4) | 0;
      petals.push({
        x: Math.random() * w,
        y: -20,
        s: (k < 2 ? 7 : 9) + Math.random() * 9,
        vy: 1.4 + Math.random() * 2.4,
        ph: Math.random() * 6,
        sw: 0.5 + Math.random() * 1.3,
        r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.08,
        f: styles[k],
      });
    };
    const frame = (now) => {
      ctx.clearRect(0, 0, w, h);
      if (now - start < 3500) for (let i = 0; i < 2; i++) spawn();
      petals = petals.filter((p) => {
        p.y += p.vy;
        p.ph += 0.03;
        p.x += Math.sin(p.ph) * p.sw;
        p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.scale(p.s, p.s * (0.55 + 0.45 * Math.cos(p.ph * 2)));
        ctx.fillStyle = p.f[1];
        ctx.fill(p.f[0]);
        ctx.restore();
        return p.y < h + 30;
      });
      if (now - start < 3500 || petals.length) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return <canvas ref={ref} />;
}
