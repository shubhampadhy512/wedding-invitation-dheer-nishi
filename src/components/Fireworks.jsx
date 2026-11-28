import { useEffect, useRef } from "react";

/** Fireworks that play when all three date hearts have been tapped. */
export default function Fireworks({ run }) {
  const ref = useRef();
  useEffect(() => {
    if (!run || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const w = Math.min(innerWidth, 520);
    const h = innerHeight;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    canvas.style.left = (innerWidth - w) / 2 + "px";

    let rockets = [];
    let sparks = [];
    let frameNo = 0;
    let raf;
    const hues = [345, 35, 300, 150, 205, 12];
    const timers = [];
    const t0 = performance.now();

    const launch = (left) =>
      rockets.push({
        x: w * (left ? 0.04 + Math.random() * 0.24 : 0.72 + Math.random() * 0.24),
        y: h,
        vy: -(h * 0.022 + Math.random() * 4),
        ty: h * (0.1 + Math.random() * 0.36),
        hue: hues[(Math.random() * 6) | 0],
      });
    const burst = (r) => {
      const n = 60 + ((Math.random() * 40) | 0);
      const big = Math.random() < 0.3;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const sp = (big ? 2.4 : 1.4) + Math.random() * (big ? 3.6 : 2.8);
        sparks.push({
          x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          l: 1, z: 2.6, hue: r.hue + Math.random() * 25,
        });
      }
    };
    for (let i = 0; i < 6; i++) timers.push(setTimeout(() => launch(i % 2 === 0), i * 90));

    const frame = () => {
      frameNo++;
      const launching = performance.now() - t0 < 800;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.25)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      if (launching && frameNo % 4 === 0) launch(frameNo % 8 === 0);

      rockets = rockets.filter((r) => {
        r.y += r.vy;
        r.vy *= 0.994;
        sparks.push({ x: r.x, y: r.y, vx: (Math.random() - 0.5) * 0.6, vy: 0.7, l: 0.45, z: 1.8, hue: 35 });
        if (r.y <= r.ty || r.vy > -2.4) {
          burst(r);
          return false;
        }
        return true;
      });
      sparks = sparks.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.985;
        p.l -= 0.024;
        ctx.fillStyle = `hsla(${p.hue},95%,52%,${Math.max(p.l, 0)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z, 0, 7);
        ctx.fill();
        return p.l > 0;
      });
      if (launching || rockets.length || sparks.length) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    };
    frame();
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      ctx.clearRect(0, 0, w, h);
    };
  }, [run]);
  return <canvas ref={ref} className="fw" aria-hidden="true" />;
}
