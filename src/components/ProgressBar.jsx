import { useEffect, useRef } from "react";

/** Thin bar at the top showing how far down the invitation you are. */
export default function ProgressBar() {
  const ref = useRef();
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);
  return <div className="prog" ref={ref} aria-hidden="true" />;
}
