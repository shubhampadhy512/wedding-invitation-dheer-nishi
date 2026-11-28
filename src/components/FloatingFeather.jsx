import { useEffect, useRef } from "react";
import featherImg from "../assets/feather.webp";

// Waypoints the feather glides through while you scroll.
// [section index (-1 = page bottom), offset in screens, x, y, scale, rotation°, opacity]
const WAYPOINTS = [
  [0, 0, 0.88, 0.16, 0.72, 14, 1],
  [1, -0.5, 0.9, 0.3, 0.6, 32, 1],
  [1, 0, 0.5, 0.5, 1.55, -8, 0.55],
  [2, 0, 0.1, 0.28, 0.85, -26, 1],
  [3, 0, 0.95, 0.12, 0.55, 28, 1],
  [4, 0, 0.95, 0.6, 0.5, 22, 0.8],
  [5, 0, 0.13, 0.76, 0.65, -16, 0.9],
  [-1, 0, 0.13, 0.76, 0.65, -16, 0.9],
];
const INTRO = [0.5, 0.4, 2.2, 0]; // x, y, scale, rotation at the moment of opening
const smooth = (t) => t * t * (3 - 2 * t);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const SPARKLES = [[18, 22, 0], [78, 10, 0.9], [88, 46, 1.7], [8, 58, 2.4], [62, 70, 0.5], [30, 8, 2.9]];

export default function FloatingFeather({ show }) {
  const ref = useRef();
  const startedAt = useRef(0);

  useEffect(() => {
    let raf;
    let alive = true;
    if (show) startedAt.current = performance.now();

    const update = () => {
      const sy = scrollY;
      const maxScroll = document.documentElement.scrollHeight - innerHeight;
      const tops = [...document.querySelectorAll("#root > main,#root > section")].map(
        (el) => el.getBoundingClientRect().top + sy
      );
      const pts = WAYPOINTS.map((p) => {
        const y = p[0] < 0 ? maxScroll : tops[p[0]];
        return y == null ? null : [y + p[1] * innerHeight, ...p.slice(2)];
      })
        .filter(Boolean)
        .sort((a, b) => a[0] - b[0]);

      let i = 0;
      while (i < pts.length - 2 && sy > pts[i + 1][0]) i++;
      const a = pts[i];
      const b = pts[i + 1];
      const t = smooth(Math.min(1, Math.max(0, (sy - a[0]) / Math.max(1, b[0] - a[0]))));
      const v = [0, ...a.slice(1).map((n, k) => n + (b[k + 1] - n) * t)];

      let animating = false;
      if (show) {
        const p = Math.min(1, Math.max(0, (performance.now() - startedAt.current - 3000) / 1700));
        const e = easeInOut(p);
        animating = p < 1;
        for (let k = 0; k < 4; k++) v[k + 1] = INTRO[k] * (1 - e) + v[k + 1] * e;
      }

      const wrap = Math.min(innerWidth, 520);
      const height = Math.min(wrap * 0.55, 270);
      const width = height * 0.601;
      const left = (innerWidth - wrap) / 2;
      const el = ref.current;
      el.style.width = width + "px";
      el.style.height = height + "px";
      el.style.transform = `translate(${left + v[1] * wrap - width / 2}px,${
        v[2] * innerHeight - height / 2
      }px) rotate(${v[4]}deg) scale(${v[3]})`;
      el.style.opacity = v[5];
      if (animating && alive) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [show]);

  return (
    <div className="fth" ref={ref} aria-hidden="true">
      <div className={"fi" + (show ? " in" : "")}>
        <i className="fg" />
        <div className="fs">
          <img src={featherImg} alt="" width={481} height={800} />
        </div>
      </div>
      {SPARKLES.map((s, i) => (
        <i key={i} className="fk" style={{ "--x": s[0] + "%", "--y": s[1] + "%", "--d": s[2] + "s" }} />
      ))}
    </div>
  );
}
